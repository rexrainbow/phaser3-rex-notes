import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webpack from 'webpack';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(testDirectory, '../..');
const temporary = await mkdtemp(path.join(os.tmpdir(), 'rex-phaser-4.3-'));
const chromePath = process.env.CHROME_PATH || [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
].find(existsSync);
assert.ok(chromePath, 'Set CHROME_PATH to a Chromium browser executable');

let browser;
let socket;
let server;
let compiler;
try {
    compiler = webpack({
        mode: 'development',
        context: root,
        entry: path.join(testDirectory, 'browser.js'),
        output: { path: temporary, filename: 'suite.js' },
        devtool: false,
        performance: false
    });
    await new Promise((resolve, reject) => {
        compiler.run((error, stats) => {
            if (error || stats.hasErrors()) {
                reject(error || new Error(stats.toString({ all: false, errors: true })));
            } else {
                resolve();
            }
        });
    });
    await new Promise((resolve, reject) => compiler.close(error => error ? reject(error) : resolve()));
    compiler = null;

    let retryRequests = 0;
    const requests = [];
    server = http.createServer(async (request, response) => {
        requests.push(request.url);
        if (request.url === '/suite.js') {
            response.setHeader('Content-Type', 'text/javascript');
            response.end(await readFile(path.join(temporary, 'suite.js')));
        } else if (request.url === '/base/fixture.yml') {
            response.end('answer: 43\n');
        } else if (request.url === '/retry.yml' && ++retryRequests < 3) {
            // Truncate a response to exercise XHR network errors, not HTTP status failures.
            response.writeHead(200, { 'Content-Length': 100, Connection: 'close' }).end('short');
        } else if (request.url === '/retry.yml') {
            response.end('answer: 43\n');
        } else if (request.url === '/abort.yml') {
            const timer = setTimeout(() => response.end('answer: 43\n'), 2000);
            request.on('close', () => clearTimeout(timer));
        } else if (request.url === '/') {
            response.setHeader('Content-Type', 'text/html');
            response.end('<!doctype html><html><body><script src="/suite.js"></script></body></html>');
        } else {
            response.writeHead(404).end();
        }
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const url = `http://127.0.0.1:${server.address().port}/`;

    browser = spawn(chromePath, [
        '--headless=new', '--remote-debugging-port=0',
        `--user-data-dir=${path.join(temporary, 'profile')}`,
        '--no-first-run', '--no-default-browser-check',
        '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
        '--disable-background-timer-throttling', 'about:blank'
    ], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });

    const debuggingURL = await new Promise((resolve, reject) => {
        let output = '';
        const timeout = setTimeout(() => reject(new Error('Browser startup timed out')), 20000);
        browser.once('error', reject);
        browser.stderr.on('data', chunk => {
            output += chunk;
            const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
            if (match) {
                clearTimeout(timeout);
                resolve(new URL(match[1]));
            }
        });
    });
    const pages = await fetch(`http://${debuggingURL.host}/json/list`).then(result => result.json());
    const page = pages.find(target => target.type === 'page');
    assert.ok(page, 'Test page opened');
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, { once: true });
        socket.addEventListener('error', reject, { once: true });
    });
    let nextID = 0;
    const pending = new Map();
    socket.addEventListener('message', event => {
        const message = JSON.parse(event.data);
        if (pending.has(message.id)) {
            const { resolve, reject, timer } = pending.get(message.id);
            clearTimeout(timer);
            pending.delete(message.id);
            if (message.error) {
                reject(new Error(JSON.stringify(message.error)));
            } else {
                resolve(message.result);
            }
        }
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
        const id = ++nextID;
        const timer = setTimeout(() => reject(new Error('Browser evaluation timed out')), 60000);
        pending.set(id, { resolve, reject, timer });
        socket.send(JSON.stringify({ id, method, params }));
    });
    await send('Page.enable');
    const loaded = new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Test page did not load')), 20000);
        const onMessage = event => {
            if (JSON.parse(event.data).method === 'Page.loadEventFired') {
                clearTimeout(timeout);
                socket.removeEventListener('message', onMessage);
                resolve();
            }
        };
        socket.addEventListener('message', onMessage);
    });
    await send('Page.navigate', { url });
    await loaded;
    const evaluate = expression => send('Runtime.evaluate', {
        expression, returnByValue: true, awaitPromise: true
    });
    const result = await evaluate(`new Promise(resolve => {
        const poll = () => {
            if (window.upgradeResults) { resolve(window.upgradeResults); }
            else { setTimeout(poll, 50); }
        };
        poll();
    })`);
    assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
    const report = result.result.value;
    report.requests = requests;
    console.log(JSON.stringify(report, null, 2));
    assert.equal(report.version, '4.3.0');
    assert.deepEqual(report.failures, []);
    assert.equal(report.passed.length, report.expected, 'All renderer configurations completed');
} finally {
    socket?.close();
    if (browser && browser.exitCode === null) {
        const stopped = once(browser, 'exit');
        browser.kill();
        await stopped;
    }
    if (server) {
        server.closeAllConnections();
        await new Promise(resolve => server.close(resolve));
    }
    if (compiler) {
        await new Promise(resolve => compiler.close(resolve));
    }
    assert.ok(temporary.startsWith(path.join(os.tmpdir(), 'rex-phaser-4.3-')));
    await rm(temporary, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 });
}
