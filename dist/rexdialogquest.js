(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('phaser')) :
    typeof define === 'function' && define.amd ? define(['phaser'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.rexdialogquest = factory(global.Phaser));
})(this, (function (phaser) { 'use strict';

    var EventEmitterMethods = {
        setEventEmitter(eventEmitter, EventEmitterClass) {
            if (EventEmitterClass === undefined) {
                EventEmitterClass = phaser.Events.EventEmitter; // Use built-in EventEmitter class by default
            }
            this._privateEE = (eventEmitter === true) || (eventEmitter === undefined);
            this._eventEmitter = (this._privateEE) ? (new EventEmitterClass()) : eventEmitter;
            return this;
        },

        destroyEventEmitter() {
            if (this._eventEmitter && this._privateEE) {
                this._eventEmitter.shutdown();
            }
            return this;
        },

        getEventEmitter() {
            return this._eventEmitter;
        },

        on() {
            if (this._eventEmitter) {
                this._eventEmitter.on.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        once() {
            if (this._eventEmitter) {
                this._eventEmitter.once.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        off() {
            if (this._eventEmitter) {
                this._eventEmitter.off.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        emit(event) {
            if (this._eventEmitter && event) {
                this._eventEmitter.emit.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        addListener() {
            if (this._eventEmitter) {
                this._eventEmitter.addListener.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        removeListener() {
            if (this._eventEmitter) {
                this._eventEmitter.removeListener.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        removeAllListeners() {
            if (this._eventEmitter) {
                this._eventEmitter.removeAllListeners.apply(this._eventEmitter, arguments);
            }
            return this;
        },

        listenerCount() {
            if (this._eventEmitter) {
                return this._eventEmitter.listenerCount.apply(this._eventEmitter, arguments);
            }
            return 0;
        },

        listeners() {
            if (this._eventEmitter) {
                return this._eventEmitter.listeners.apply(this._eventEmitter, arguments);
            }
            return [];
        },

        eventNames() {
            if (this._eventEmitter) {
                return this._eventEmitter.eventNames.apply(this._eventEmitter, arguments);
            }
            return [];
        },
    };

    var GetValue$1 = function (source, key, defaultValue, altSource) {
        var isValidSource = source && (typeof source === 'object' || typeof source === 'function');
        var isValidAltSource = altSource && (typeof altSource === 'object' || typeof altSource === 'function');

        if (!isValidSource && !isValidAltSource) {
            return defaultValue;
        }

        var keyPath = String(key);

        // Shortcut:
        // If obj[keyPath] can be read (including prototype chain), return it directly.
        // This also supports literal keys like "a.b".
        if (isValidSource && (keyPath in source)) {
            return source[keyPath];
        }
        if (isValidAltSource && (keyPath in altSource)) {
            return altSource[keyPath];
        }

        // If there is no dot, we already know it's missing.
        if (keyPath.indexOf('.') === -1) {
            return defaultValue;
        }

        var keys = keyPath.split('.');

        // 1) Try source path first
        if (isValidSource) {
            var sourceResult = WalkPath(source, keys, defaultValue);
            if (sourceResult.found) {
                return sourceResult.value;
            }
        }

        // 2) Then try altSource path
        if (isValidAltSource) {
            var altSourceResult = WalkPath(altSource, keys, defaultValue);
            if (altSourceResult.found) {
                return altSourceResult.value;
            }
        }

        return defaultValue;
    };


    var WalkPath = function (source, keys, defaultValue) {
        var parent = source;
        var value = defaultValue;

        var found;
        for (var index = 0, cnt = keys.length; index < cnt; index++) {
            var partKey = keys[index];

            if (parent && (typeof parent === 'object' || typeof parent === 'function')) {
                found = (partKey in parent);
            } else {
                found = false;
            }

            if (!found) {
                WalkPathResult.found = false;
                return WalkPathResult;
            }

            value = parent[partKey];
            parent = value;
        }

        WalkPathResult.found = true;
        WalkPathResult.value = value;
        return WalkPathResult;
    };

    var WalkPathResult = {};

    var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

    function getDefaultExportFromCjs (x) {
    	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
    }

    var papaparse_min = {exports: {}};

    /* @license
    Papa Parse
    v5.4.1
    https://github.com/mholt/PapaParse
    License: MIT
    */

    (function (module, exports) {
    	!function(e,t){module.exports=t();}(commonjsGlobal,function s(){var f="undefined"!=typeof self?self:"undefined"!=typeof window?window:void 0!==f?f:{};var n=!f.document&&!!f.postMessage,o=f.IS_PAPA_WORKER||!1,a={},u=0,b={parse:function(e,t){var r=(t=t||{}).dynamicTyping||!1;J(r)&&(t.dynamicTypingFunction=r,r={});if(t.dynamicTyping=r,t.transform=!!J(t.transform)&&t.transform,t.worker&&b.WORKERS_SUPPORTED){var i=function(){if(!b.WORKERS_SUPPORTED)return !1;var e=(r=f.URL||f.webkitURL||null,i=s.toString(),b.BLOB_URL||(b.BLOB_URL=r.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",i,")();"],{type:"text/javascript"})))),t=new f.Worker(e);var r,i;return t.onmessage=_,t.id=u++,a[t.id]=t}();return i.userStep=t.step,i.userChunk=t.chunk,i.userComplete=t.complete,i.userError=t.error,t.step=J(t.step),t.chunk=J(t.chunk),t.complete=J(t.complete),t.error=J(t.error),delete t.worker,void i.postMessage({input:e,config:t,workerId:i.id})}var n=null;b.NODE_STREAM_INPUT,"string"==typeof e?(e=function(e){if(65279===e.charCodeAt(0))return e.slice(1);return e}(e),n=t.download?new l(t):new p(t)):!0===e.readable&&J(e.read)&&J(e.on)?n=new g(t):(f.File&&e instanceof File||e instanceof Object)&&(n=new c(t));return n.stream(e)},unparse:function(e,t){var n=!1,_=!0,m=",",y="\r\n",s='"',a=s+s,r=!1,i=null,o=!1;!function(){if("object"!=typeof t)return;"string"!=typeof t.delimiter||b.BAD_DELIMITERS.filter(function(e){return -1!==t.delimiter.indexOf(e)}).length||(m=t.delimiter);("boolean"==typeof t.quotes||"function"==typeof t.quotes||Array.isArray(t.quotes))&&(n=t.quotes);"boolean"!=typeof t.skipEmptyLines&&"string"!=typeof t.skipEmptyLines||(r=t.skipEmptyLines);"string"==typeof t.newline&&(y=t.newline);"string"==typeof t.quoteChar&&(s=t.quoteChar);"boolean"==typeof t.header&&(_=t.header);if(Array.isArray(t.columns)){if(0===t.columns.length)throw new Error("Option columns is empty");i=t.columns;}void 0!==t.escapeChar&&(a=t.escapeChar+s);("boolean"==typeof t.escapeFormulae||t.escapeFormulae instanceof RegExp)&&(o=t.escapeFormulae instanceof RegExp?t.escapeFormulae:/^[=+\-@\t\r].*$/);}();var u=new RegExp(Q(s),"g");"string"==typeof e&&(e=JSON.parse(e));if(Array.isArray(e)){if(!e.length||Array.isArray(e[0]))return h(null,e,r);if("object"==typeof e[0])return h(i||Object.keys(e[0]),e,r)}else if("object"==typeof e)return "string"==typeof e.data&&(e.data=JSON.parse(e.data)),Array.isArray(e.data)&&(e.fields||(e.fields=e.meta&&e.meta.fields||i),e.fields||(e.fields=Array.isArray(e.data[0])?e.fields:"object"==typeof e.data[0]?Object.keys(e.data[0]):[]),Array.isArray(e.data[0])||"object"==typeof e.data[0]||(e.data=[e.data])),h(e.fields||[],e.data||[],r);throw new Error("Unable to serialize unrecognized input");function h(e,t,r){var i="";"string"==typeof e&&(e=JSON.parse(e)),"string"==typeof t&&(t=JSON.parse(t));var n=Array.isArray(e)&&0<e.length,s=!Array.isArray(t[0]);if(n&&_){for(var a=0;a<e.length;a++)0<a&&(i+=m),i+=v(e[a],a);0<t.length&&(i+=y);}for(var o=0;o<t.length;o++){var u=n?e.length:t[o].length,h=!1,f=n?0===Object.keys(t[o]).length:0===t[o].length;if(r&&!n&&(h="greedy"===r?""===t[o].join("").trim():1===t[o].length&&0===t[o][0].length),"greedy"===r&&n){for(var d=[],l=0;l<u;l++){var c=s?e[l]:l;d.push(t[o][c]);}h=""===d.join("").trim();}if(!h){for(var p=0;p<u;p++){0<p&&!f&&(i+=m);var g=n&&s?e[p]:p;i+=v(t[o][g],p);}o<t.length-1&&(!r||0<u&&!f)&&(i+=y);}}return i}function v(e,t){if(null==e)return "";if(e.constructor===Date)return JSON.stringify(e).slice(1,25);var r=!1;o&&"string"==typeof e&&o.test(e)&&(e="'"+e,r=!0);var i=e.toString().replace(u,a);return (r=r||!0===n||"function"==typeof n&&n(e,t)||Array.isArray(n)&&n[t]||function(e,t){for(var r=0;r<t.length;r++)if(-1<e.indexOf(t[r]))return !0;return !1}(i,b.BAD_DELIMITERS)||-1<i.indexOf(m)||" "===i.charAt(0)||" "===i.charAt(i.length-1))?s+i+s:i}}};if(b.RECORD_SEP=String.fromCharCode(30),b.UNIT_SEP=String.fromCharCode(31),b.BYTE_ORDER_MARK="\ufeff",b.BAD_DELIMITERS=["\r","\n",'"',b.BYTE_ORDER_MARK],b.WORKERS_SUPPORTED=!n&&!!f.Worker,b.NODE_STREAM_INPUT=1,b.LocalChunkSize=10485760,b.RemoteChunkSize=5242880,b.DefaultDelimiter=",",b.Parser=E,b.ParserHandle=r,b.NetworkStreamer=l,b.FileStreamer=c,b.StringStreamer=p,b.ReadableStreamStreamer=g,f.jQuery){var d=f.jQuery;d.fn.parse=function(o){var r=o.config||{},u=[];return this.each(function(e){if(!("INPUT"===d(this).prop("tagName").toUpperCase()&&"file"===d(this).attr("type").toLowerCase()&&f.FileReader)||!this.files||0===this.files.length)return !0;for(var t=0;t<this.files.length;t++)u.push({file:this.files[t],inputElem:this,instanceConfig:d.extend({},r)});}),e(),this;function e(){if(0!==u.length){var e,t,r,i,n=u[0];if(J(o.before)){var s=o.before(n.file,n.inputElem);if("object"==typeof s){if("abort"===s.action)return e="AbortError",t=n.file,r=n.inputElem,i=s.reason,void(J(o.error)&&o.error({name:e},t,r,i));if("skip"===s.action)return void h();"object"==typeof s.config&&(n.instanceConfig=d.extend(n.instanceConfig,s.config));}else if("skip"===s)return void h()}var a=n.instanceConfig.complete;n.instanceConfig.complete=function(e){J(a)&&a(e,n.file,n.inputElem),h();},b.parse(n.file,n.instanceConfig);}else J(o.complete)&&o.complete();}function h(){u.splice(0,1),e();}};}function h(e){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(e){var t=w(e);t.chunkSize=parseInt(t.chunkSize),e.step||e.chunk||(t.chunkSize=null);this._handle=new r(t),(this._handle.streamer=this)._config=t;}.call(this,e),this.parseChunk=function(e,t){if(this.isFirstChunk&&J(this._config.beforeFirstChunk)){var r=this._config.beforeFirstChunk(e);void 0!==r&&(e=r);}this.isFirstChunk=!1,this._halted=!1;var i=this._partialLine+e;this._partialLine="";var n=this._handle.parse(i,this._baseIndex,!this._finished);if(!this._handle.paused()&&!this._handle.aborted()){var s=n.meta.cursor;this._finished||(this._partialLine=i.substring(s-this._baseIndex),this._baseIndex=s),n&&n.data&&(this._rowCount+=n.data.length);var a=this._finished||this._config.preview&&this._rowCount>=this._config.preview;if(o)f.postMessage({results:n,workerId:b.WORKER_ID,finished:a});else if(J(this._config.chunk)&&!t){if(this._config.chunk(n,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);n=void 0,this._completeResults=void 0;}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(n.data),this._completeResults.errors=this._completeResults.errors.concat(n.errors),this._completeResults.meta=n.meta),this._completed||!a||!J(this._config.complete)||n&&n.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),a||n&&n.meta.paused||this._nextChunk(),n}this._halted=!0;},this._sendError=function(e){J(this._config.error)?this._config.error(e):o&&this._config.error&&f.postMessage({workerId:b.WORKER_ID,error:e,finished:!1});};}function l(e){var i;(e=e||{}).chunkSize||(e.chunkSize=b.RemoteChunkSize),h.call(this,e),this._nextChunk=n?function(){this._readChunk(),this._chunkLoaded();}:function(){this._readChunk();},this.stream=function(e){this._input=e,this._nextChunk();},this._readChunk=function(){if(this._finished)this._chunkLoaded();else {if(i=new XMLHttpRequest,this._config.withCredentials&&(i.withCredentials=this._config.withCredentials),n||(i.onload=v(this._chunkLoaded,this),i.onerror=v(this._chunkError,this)),i.open(this._config.downloadRequestBody?"POST":"GET",this._input,!n),this._config.downloadRequestHeaders){var e=this._config.downloadRequestHeaders;for(var t in e)i.setRequestHeader(t,e[t]);}if(this._config.chunkSize){var r=this._start+this._config.chunkSize-1;i.setRequestHeader("Range","bytes="+this._start+"-"+r);}try{i.send(this._config.downloadRequestBody);}catch(e){this._chunkError(e.message);}n&&0===i.status&&this._chunkError();}},this._chunkLoaded=function(){4===i.readyState&&(i.status<200||400<=i.status?this._chunkError():(this._start+=this._config.chunkSize?this._config.chunkSize:i.responseText.length,this._finished=!this._config.chunkSize||this._start>=function(e){var t=e.getResponseHeader("Content-Range");if(null===t)return -1;return parseInt(t.substring(t.lastIndexOf("/")+1))}(i),this.parseChunk(i.responseText)));},this._chunkError=function(e){var t=i.statusText||e;this._sendError(new Error(t));};}function c(e){var i,n;(e=e||{}).chunkSize||(e.chunkSize=b.LocalChunkSize),h.call(this,e);var s="undefined"!=typeof FileReader;this.stream=function(e){this._input=e,n=e.slice||e.webkitSlice||e.mozSlice,s?((i=new FileReader).onload=v(this._chunkLoaded,this),i.onerror=v(this._chunkError,this)):i=new FileReaderSync,this._nextChunk();},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk();},this._readChunk=function(){var e=this._input;if(this._config.chunkSize){var t=Math.min(this._start+this._config.chunkSize,this._input.size);e=n.call(e,this._start,t);}var r=i.readAsText(e,this._config.encoding);s||this._chunkLoaded({target:{result:r}});},this._chunkLoaded=function(e){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(e.target.result);},this._chunkError=function(){this._sendError(i.error);};}function p(e){var r;h.call(this,e=e||{}),this.stream=function(e){return r=e,this._nextChunk()},this._nextChunk=function(){if(!this._finished){var e,t=this._config.chunkSize;return t?(e=r.substring(0,t),r=r.substring(t)):(e=r,r=""),this._finished=!r,this.parseChunk(e)}};}function g(e){h.call(this,e=e||{});var t=[],r=!0,i=!1;this.pause=function(){h.prototype.pause.apply(this,arguments),this._input.pause();},this.resume=function(){h.prototype.resume.apply(this,arguments),this._input.resume();},this.stream=function(e){this._input=e,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError);},this._checkIsFinished=function(){i&&1===t.length&&(this._finished=!0);},this._nextChunk=function(){this._checkIsFinished(),t.length?this.parseChunk(t.shift()):r=!0;},this._streamData=v(function(e){try{t.push("string"==typeof e?e:e.toString(this._config.encoding)),r&&(r=!1,this._checkIsFinished(),this.parseChunk(t.shift()));}catch(e){this._streamError(e);}},this),this._streamError=v(function(e){this._streamCleanUp(),this._sendError(e);},this),this._streamEnd=v(function(){this._streamCleanUp(),i=!0,this._streamData("");},this),this._streamCleanUp=v(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError);},this);}function r(m){var a,o,u,i=Math.pow(2,53),n=-i,s=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,h=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,t=this,r=0,f=0,d=!1,e=!1,l=[],c={data:[],errors:[],meta:{}};if(J(m.step)){var p=m.step;m.step=function(e){if(c=e,_())g();else {if(g(),0===c.data.length)return;r+=e.data.length,m.preview&&r>m.preview?o.abort():(c.data=c.data[0],p(c,t));}};}function y(e){return "greedy"===m.skipEmptyLines?""===e.join("").trim():1===e.length&&0===e[0].length}function g(){return c&&u&&(k("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+b.DefaultDelimiter+"'"),u=!1),m.skipEmptyLines&&(c.data=c.data.filter(function(e){return !y(e)})),_()&&function(){if(!c)return;function e(e,t){J(m.transformHeader)&&(e=m.transformHeader(e,t)),l.push(e);}if(Array.isArray(c.data[0])){for(var t=0;_()&&t<c.data.length;t++)c.data[t].forEach(e);c.data.splice(0,1);}else c.data.forEach(e);}(),function(){if(!c||!m.header&&!m.dynamicTyping&&!m.transform)return c;function e(e,t){var r,i=m.header?{}:[];for(r=0;r<e.length;r++){var n=r,s=e[r];m.header&&(n=r>=l.length?"__parsed_extra":l[r]),m.transform&&(s=m.transform(s,n)),s=v(n,s),"__parsed_extra"===n?(i[n]=i[n]||[],i[n].push(s)):i[n]=s;}return m.header&&(r>l.length?k("FieldMismatch","TooManyFields","Too many fields: expected "+l.length+" fields but parsed "+r,f+t):r<l.length&&k("FieldMismatch","TooFewFields","Too few fields: expected "+l.length+" fields but parsed "+r,f+t)),i}var t=1;!c.data.length||Array.isArray(c.data[0])?(c.data=c.data.map(e),t=c.data.length):c.data=e(c.data,0);m.header&&c.meta&&(c.meta.fields=l);return f+=t,c}()}function _(){return m.header&&0===l.length}function v(e,t){return r=e,m.dynamicTypingFunction&&void 0===m.dynamicTyping[r]&&(m.dynamicTyping[r]=m.dynamicTypingFunction(r)),!0===(m.dynamicTyping[r]||m.dynamicTyping)?"true"===t||"TRUE"===t||"false"!==t&&"FALSE"!==t&&(function(e){if(s.test(e)){var t=parseFloat(e);if(n<t&&t<i)return !0}return !1}(t)?parseFloat(t):h.test(t)?new Date(t):""===t?null:t):t;var r;}function k(e,t,r,i){var n={type:e,code:t,message:r};void 0!==i&&(n.row=i),c.errors.push(n);}this.parse=function(e,t,r){var i=m.quoteChar||'"';if(m.newline||(m.newline=function(e,t){e=e.substring(0,1048576);var r=new RegExp(Q(t)+"([^]*?)"+Q(t),"gm"),i=(e=e.replace(r,"")).split("\r"),n=e.split("\n"),s=1<n.length&&n[0].length<i[0].length;if(1===i.length||s)return "\n";for(var a=0,o=0;o<i.length;o++)"\n"===i[o][0]&&a++;return a>=i.length/2?"\r\n":"\r"}(e,i)),u=!1,m.delimiter)J(m.delimiter)&&(m.delimiter=m.delimiter(e),c.meta.delimiter=m.delimiter);else {var n=function(e,t,r,i,n){var s,a,o,u;n=n||[",","\t","|",";",b.RECORD_SEP,b.UNIT_SEP];for(var h=0;h<n.length;h++){var f=n[h],d=0,l=0,c=0;o=void 0;for(var p=new E({comments:i,delimiter:f,newline:t,preview:10}).parse(e),g=0;g<p.data.length;g++)if(r&&y(p.data[g]))c++;else {var _=p.data[g].length;l+=_,void 0!==o?0<_&&(d+=Math.abs(_-o),o=_):o=_;}0<p.data.length&&(l/=p.data.length-c),(void 0===a||d<=a)&&(void 0===u||u<l)&&1.99<l&&(a=d,s=f,u=l);}return {successful:!!(m.delimiter=s),bestDelimiter:s}}(e,m.newline,m.skipEmptyLines,m.comments,m.delimitersToGuess);n.successful?m.delimiter=n.bestDelimiter:(u=!0,m.delimiter=b.DefaultDelimiter),c.meta.delimiter=m.delimiter;}var s=w(m);return m.preview&&m.header&&s.preview++,a=e,o=new E(s),c=o.parse(a,t,r),g(),d?{meta:{paused:!0}}:c||{meta:{paused:!1}}},this.paused=function(){return d},this.pause=function(){d=!0,o.abort(),a=J(m.chunk)?"":a.substring(o.getCharIndex());},this.resume=function(){t.streamer._halted?(d=!1,t.streamer.parseChunk(a,!0)):setTimeout(t.resume,3);},this.aborted=function(){return e},this.abort=function(){e=!0,o.abort(),c.meta.aborted=!0,J(m.complete)&&m.complete(c),a="";};}function Q(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function E(j){var z,M=(j=j||{}).delimiter,P=j.newline,U=j.comments,q=j.step,N=j.preview,B=j.fastMode,K=z=void 0===j.quoteChar||null===j.quoteChar?'"':j.quoteChar;if(void 0!==j.escapeChar&&(K=j.escapeChar),("string"!=typeof M||-1<b.BAD_DELIMITERS.indexOf(M))&&(M=","),U===M)throw new Error("Comment character same as delimiter");!0===U?U="#":("string"!=typeof U||-1<b.BAD_DELIMITERS.indexOf(U))&&(U=!1),"\n"!==P&&"\r"!==P&&"\r\n"!==P&&(P="\n");var W=0,H=!1;this.parse=function(i,t,r){if("string"!=typeof i)throw new Error("Input must be a string");var n=i.length,e=M.length,s=P.length,a=U.length,o=J(q),u=[],h=[],f=[],d=W=0;if(!i)return L();if(j.header&&!t){var l=i.split(P)[0].split(M),c=[],p={},g=!1;for(var _ in l){var m=l[_];J(j.transformHeader)&&(m=j.transformHeader(m,_));var y=m,v=p[m]||0;for(0<v&&(g=!0,y=m+"_"+v),p[m]=v+1;c.includes(y);)y=y+"_"+v;c.push(y);}if(g){var k=i.split(P);k[0]=c.join(M),i=k.join(P);}}if(B||!1!==B&&-1===i.indexOf(z)){for(var b=i.split(P),E=0;E<b.length;E++){if(f=b[E],W+=f.length,E!==b.length-1)W+=P.length;else if(r)return L();if(!U||f.substring(0,a)!==U){if(o){if(u=[],I(f.split(M)),F(),H)return L()}else I(f.split(M));if(N&&N<=E)return u=u.slice(0,N),L(!0)}}return L()}for(var w=i.indexOf(M,W),R=i.indexOf(P,W),C=new RegExp(Q(K)+Q(z),"g"),S=i.indexOf(z,W);;)if(i[W]!==z)if(U&&0===f.length&&i.substring(W,W+a)===U){if(-1===R)return L();W=R+s,R=i.indexOf(P,W),w=i.indexOf(M,W);}else if(-1!==w&&(w<R||-1===R))f.push(i.substring(W,w)),W=w+e,w=i.indexOf(M,W);else {if(-1===R)break;if(f.push(i.substring(W,R)),D(R+s),o&&(F(),H))return L();if(N&&u.length>=N)return L(!0)}else for(S=W,W++;;){if(-1===(S=i.indexOf(z,S+1)))return r||h.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:u.length,index:W}),T();if(S===n-1)return T(i.substring(W,S).replace(C,z));if(z!==K||i[S+1]!==K){if(z===K||0===S||i[S-1]!==K){-1!==w&&w<S+1&&(w=i.indexOf(M,S+1)),-1!==R&&R<S+1&&(R=i.indexOf(P,S+1));var O=A(-1===R?w:Math.min(w,R));if(i.substr(S+1+O,e)===M){f.push(i.substring(W,S).replace(C,z)),i[W=S+1+O+e]!==z&&(S=i.indexOf(z,W)),w=i.indexOf(M,W),R=i.indexOf(P,W);break}var x=A(R);if(i.substring(S+1+x,S+1+x+s)===P){if(f.push(i.substring(W,S).replace(C,z)),D(S+1+x+s),w=i.indexOf(M,W),S=i.indexOf(z,W),o&&(F(),H))return L();if(N&&u.length>=N)return L(!0);break}h.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:u.length,index:W}),S++;}}else S++;}return T();function I(e){u.push(e),d=W;}function A(e){var t=0;if(-1!==e){var r=i.substring(S+1,e);r&&""===r.trim()&&(t=r.length);}return t}function T(e){return r||(void 0===e&&(e=i.substring(W)),f.push(e),W=n,I(f),o&&F()),L()}function D(e){W=e,I(f),f=[],R=i.indexOf(P,W);}function L(e){return {data:u,errors:h,meta:{delimiter:M,linebreak:P,aborted:H,truncated:!!e,cursor:d+(t||0)}}}function F(){q(L()),u=[],h=[];}},this.abort=function(){H=!0;},this.getCharIndex=function(){return W};}function _(e){var t=e.data,r=a[t.workerId],i=!1;if(t.error)r.userError(t.error,t.file);else if(t.results&&t.results.data){var n={abort:function(){i=!0,m(t.workerId,{data:[],errors:[],meta:{aborted:!0}});},pause:y,resume:y};if(J(r.userStep)){for(var s=0;s<t.results.data.length&&(r.userStep({data:t.results.data[s],errors:t.results.errors,meta:t.results.meta},n),!i);s++);delete t.results;}else J(r.userChunk)&&(r.userChunk(t.results,n,t.file),delete t.results);}t.finished&&!i&&m(t.workerId,t.results);}function m(e,t){var r=a[e];J(r.userComplete)&&r.userComplete(t),r.terminate(),delete a[e];}function y(){throw new Error("Not implemented.")}function w(e){if("object"!=typeof e||null===e)return e;var t=Array.isArray(e)?[]:{};for(var r in e)t[r]=w(e[r]);return t}function v(e,t){return function(){e.apply(t,arguments);}}function J(e){return "function"==typeof e}return o&&(f.onmessage=function(e){var t=e.data;void 0===b.WORKER_ID&&t&&(b.WORKER_ID=t.workerId);if("string"==typeof t.input)f.postMessage({workerId:b.WORKER_ID,results:b.parse(t.input,t.config),finished:!0});else if(f.File&&t.input instanceof File||t.input instanceof Object){var r=b.parse(t.input,t.config);r&&f.postMessage({workerId:b.WORKER_ID,results:r,finished:!0});}}),(l.prototype=Object.create(h.prototype)).constructor=l,(c.prototype=Object.create(h.prototype)).constructor=c,(p.prototype=Object.create(p.prototype)).constructor=p,(g.prototype=Object.create(h.prototype)).constructor=g,b}); 
    } (papaparse_min));

    var papaparse_minExports = papaparse_min.exports;
    var CSVParser = /*@__PURE__*/getDefaultExportFromCjs(papaparse_minExports);

    var FLOAT = /^\s*-?(\d*\.?\d+|\d+\.?\d*)(e[-+]?\d+)?\s*$/i;
    var HEX = /^0x[0-9A-F]+$/i;

    var TypeConvert = function (s) {
        if (typeof (s) !== 'string') {
            return s;
        }

        if (s === '') {
            s = null;

        } else if (FLOAT.test(s)) {
            s = parseFloat(s);

        } else if (HEX.test(s)) {
            s = parseInt(s, 16);

        } else {
            switch (s) {
                case 'false': s = false; break;
                case 'true': s = true; break;
                case 'null': s = null; break;
                case 'undefined': s = undefined; break;
            }
        }

        return s;
    };

    var ParseCSV = function (csvString, config) {
        var delimiter = GetValue$1(config, 'delimiter', ',');
        var arr = CSVParser.parse(csvString, {
            header: true,
            delimiter: delimiter,
        }).data;

        var questionType = GetValue$1(config, 'types.question', 'q');
        var optionType = GetValue$1(config, 'types.option', '');
        var convertFn = GetValue$1(config, 'convert', true);
        if (convertFn === true) {
            convertFn = TypeConvert;
        }

        var items = [];
        var rowObj, rowType,
            item, option;
        for (var i = 0, cnt = arr.length; i < cnt; i++) {
            rowObj = arr[i];
            rowType = rowObj.type;
            delete rowObj.type;

            if (rowType === questionType) {
                item = rowObj;
                if (item.key === '') {
                    delete item.key;
                }

                convert(item, convertFn);

                item.options = [];
                items.push(item);
            } else if (rowType === optionType) {
                if (item) {
                    option = rowObj;
                    if (option.key === '') {
                        delete option.key;
                    }

                    convert(option, convertFn);
                    item.options.push(option);
                }
            }
        }

        return items;
    };

    var convert = function (item, convertFn) {
        if (!convertFn) {
            return item;
        }

        for (var key in item) {
            item[key] = convertFn(item[key], key);
        }
        return item;
    };

    /*! js-yaml 5.2.2 https://github.com/nodeca/js-yaml @license MIT */
    //#region src/tag.ts
    var NOT_RESOLVED = Symbol("NOT_RESOLVED");
    var MERGE_KEY = Symbol("MERGE_KEY");
    function defineScalarTag(tagName, options) {
    	return {
    		tagName,
    		nodeKind: "scalar",
    		implicit: options.implicit ?? false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		implicitFirstChars: options.implicitFirstChars ?? null,
    		resolve: options.resolve,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => String(data)),
    		representTagName: options.representTagName ?? null
    	};
    }
    function defineSequenceTag(tagName, options) {
    	const carrierIsResult = options.finalize === void 0;
    	return {
    		tagName,
    		nodeKind: "sequence",
    		implicit: false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		create: options.create,
    		addItem: options.addItem,
    		finalize: options.finalize ?? ((carrier) => carrier),
    		carrierIsResult,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => data),
    		representTagName: options.representTagName ?? null
    	};
    }
    function defineMappingTag(tagName, options) {
    	const carrierIsResult = options.finalize === void 0;
    	return {
    		tagName,
    		nodeKind: "mapping",
    		implicit: false,
    		matchByTagPrefix: options.matchByTagPrefix ?? false,
    		create: options.create,
    		addPair: options.addPair,
    		has: options.has,
    		keys: options.keys,
    		get: options.get,
    		finalize: options.finalize ?? ((carrier) => carrier),
    		carrierIsResult,
    		identify: options.identify ?? null,
    		represent: options.represent ?? ((data) => data),
    		representTagName: options.representTagName ?? null
    	};
    }
    //#endregion
    //#region src/tag/scalar/str.ts
    var strTag = defineScalarTag("tag:yaml.org,2002:str", {
    	resolve: (source) => source,
    	identify: (data) => typeof data === "string"
    });
    //#endregion
    //#region src/tag/scalar/null_core.ts
    var NULL_VALUES$1 = [
    	"",
    	"~",
    	"null",
    	"Null",
    	"NULL"
    ];
    var nullCoreTag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: [
    		"",
    		"~",
    		"n",
    		"N"
    	],
    	resolve: (source) => {
    		if (NULL_VALUES$1.indexOf(source) !== -1) return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/null_json.ts
    var nullJsonTag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: ["n"],
    	resolve: (source, isExplicit) => {
    		if (source === "null" || isExplicit && source === "") return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/null_yaml11.ts
    var NULL_VALUES = [
    	"",
    	"~",
    	"null",
    	"Null",
    	"NULL"
    ];
    var nullYaml11Tag = defineScalarTag("tag:yaml.org,2002:null", {
    	implicit: true,
    	implicitFirstChars: [
    		"",
    		"~",
    		"n",
    		"N"
    	],
    	resolve: (source) => {
    		if (NULL_VALUES.indexOf(source) !== -1) return null;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => object === null,
    	represent: () => "null"
    });
    //#endregion
    //#region src/tag/scalar/bool_core.ts
    var TRUE_VALUES$2 = [
    	"true",
    	"True",
    	"TRUE"
    ];
    var FALSE_VALUES$2 = [
    	"false",
    	"False",
    	"FALSE"
    ];
    var boolCoreTag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: [
    		"t",
    		"T",
    		"f",
    		"F"
    	],
    	resolve: (source) => {
    		if (TRUE_VALUES$2.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES$2.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/bool_json.ts
    var TRUE_VALUES$1 = ["true"];
    var FALSE_VALUES$1 = ["false"];
    var boolJsonTag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: ["t", "f"],
    	resolve: (source) => {
    		if (TRUE_VALUES$1.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES$1.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/bool_yaml11.ts
    var TRUE_VALUES = [
    	"true",
    	"True",
    	"TRUE",
    	"y",
    	"Y",
    	"yes",
    	"Yes",
    	"YES",
    	"on",
    	"On",
    	"ON"
    ];
    var FALSE_VALUES = [
    	"false",
    	"False",
    	"FALSE",
    	"n",
    	"N",
    	"no",
    	"No",
    	"NO",
    	"off",
    	"Off",
    	"OFF"
    ];
    var boolYaml11Tag = defineScalarTag("tag:yaml.org,2002:bool", {
    	implicit: true,
    	implicitFirstChars: [
    		"y",
    		"Y",
    		"n",
    		"N",
    		"t",
    		"T",
    		"f",
    		"F",
    		"o",
    		"O"
    	],
    	resolve: (source) => {
    		if (TRUE_VALUES.indexOf(source) !== -1) return true;
    		if (FALSE_VALUES.indexOf(source) !== -1) return false;
    		return NOT_RESOLVED;
    	},
    	identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    	represent: (object) => object ? "true" : "false"
    });
    //#endregion
    //#region src/tag/scalar/int_core.ts
    var YAML_INTEGER_IMPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    var YAML_INTEGER_EXPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    function parseYamlInteger$2(source) {
    	let value = source;
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger$2(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_INTEGER_EXPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	} else if (!YAML_INTEGER_IMPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger$2(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intCoreTag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		..."0123456789"
    	],
    	resolve: resolveYamlInteger$2,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/int_json.ts
    var YAML_INTEGER_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$");
    var YAML_INTEGER_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
    function parseYamlInteger$1(source) {
    	let value = source;
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger$1(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_INTEGER_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	} else if (!YAML_INTEGER_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger$1(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intJsonTag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: ["-", ..."0123456789"],
    	resolve: resolveYamlInteger$1,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/int_yaml11.ts
    var YAML_INTEGER_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
    function parseYamlInteger(source) {
    	let value = source.replace(/_/g, "");
    	let sign = 1;
    	if (value[0] === "-" || value[0] === "+") {
    		if (value[0] === "-") sign = -1;
    		value = value.slice(1);
    	}
    	if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    	if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    	if (value.includes(":")) {
    		let result = 0;
    		for (const part of value.split(":")) result = result * 60 + Number(part);
    		return sign * result;
    	}
    	if (value !== "0" && value[0] === "0") return sign * parseInt(value, 8);
    	return sign * parseInt(value, 10);
    }
    function resolveYamlInteger(source) {
    	if (!YAML_INTEGER_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = parseYamlInteger(source);
    	return Number.isFinite(result) ? result : NOT_RESOLVED;
    }
    var intYaml11Tag = defineScalarTag("tag:yaml.org,2002:int", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		..."0123456789"
    	],
    	resolve: resolveYamlInteger,
    	identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    	represent: (object) => object.toString(10)
    });
    //#endregion
    //#region src/tag/scalar/float_core.ts
    var YAML_FLOAT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    var YAML_FLOAT_SPECIAL_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat$2(source) {
    	if (!YAML_FLOAT_PATTERN$1.test(source)) return NOT_RESOLVED;
    	let value = source.toLowerCase();
    	const sign = value[0] === "-" ? -1 : 1;
    	if ("+-".includes(value[0])) value = value.slice(1);
    	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    	if (value === ".nan") return NaN;
    	const result = sign * parseFloat(value);
    	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN$1.test(source)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat$2(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatCoreTag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		".",
    		..."0123456789"
    	],
    	resolve: resolveYamlFloat$2,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat$2
    });
    //#endregion
    //#region src/tag/scalar/float_json.ts
    var YAML_FLOAT_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$");
    var YAML_FLOAT_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat$1(source, isExplicit) {
    	if (isExplicit) {
    		if (!YAML_FLOAT_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    		let value = source.toLowerCase();
    		const sign = value[0] === "-" ? -1 : 1;
    		if ("+-".includes(value[0])) value = value.slice(1);
    		if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    		if (value === ".nan") return NaN;
    		const result = sign * parseFloat(value);
    		return Number.isFinite(result) ? result : NOT_RESOLVED;
    	}
    	if (!YAML_FLOAT_IMPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    	const result = Number(source);
    	if (Number.isFinite(result)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat$1(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatJsonTag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: ["-", ..."0123456789"],
    	resolve: resolveYamlFloat$1,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat$1
    });
    //#endregion
    //#region src/tag/scalar/float_yaml11.ts
    var YAML_FLOAT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    var YAML_FLOAT_SPECIAL_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
    function resolveYamlFloat(source) {
    	if (!YAML_FLOAT_PATTERN.test(source)) return NOT_RESOLVED;
    	let value = source.toLowerCase().replace(/_/g, "");
    	const sign = value[0] === "-" ? -1 : 1;
    	if ("+-".includes(value[0])) value = value.slice(1);
    	if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    	if (value === ".nan") return NaN;
    	let result = 0;
    	if (value.includes(":")) {
    		for (const part of value.split(":")) result = result * 60 + Number(part);
    		result *= sign;
    	} else result = sign * parseFloat(value);
    	if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN.test(source)) return result;
    	return NOT_RESOLVED;
    }
    function representYamlFloat(object) {
    	if (isNaN(object)) return ".nan";
    	if (object === Number.POSITIVE_INFINITY) return ".inf";
    	if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    	if (Object.is(object, -0)) return "-0.0";
    	const result = object.toString(10);
    	return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
    }
    var floatYaml11Tag = defineScalarTag("tag:yaml.org,2002:float", {
    	implicit: true,
    	implicitFirstChars: [
    		"-",
    		"+",
    		".",
    		..."0123456789"
    	],
    	resolve: resolveYamlFloat,
    	identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    	represent: representYamlFloat
    });
    //#endregion
    //#region src/tag/scalar/merge.ts
    var mergeTag = defineScalarTag("tag:yaml.org,2002:merge", {
    	implicit: true,
    	implicitFirstChars: ["<"],
    	resolve: (source, isExplicit) => {
    		if (source === "<<" || isExplicit && source === "") return MERGE_KEY;
    		return NOT_RESOLVED;
    	}
    });
    //#endregion
    //#region src/tag/scalar/binary.ts
    var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
    function resolveYamlBinary(source) {
    	const input = source.replace(/\s/g, "");
    	if (input.length % 4 !== 0 || !BASE64_PATTERN.test(input)) return NOT_RESOLVED;
    	const binary = atob(input);
    	const result = new Uint8Array(binary.length);
    	for (let index = 0; index < binary.length; index++) result[index] = binary.charCodeAt(index);
    	return result;
    }
    function representYamlBinary(object) {
    	let binary = "";
    	for (let index = 0; index < object.length; index++) binary += String.fromCharCode(object[index]);
    	return btoa(binary);
    }
    var binaryTag = defineScalarTag("tag:yaml.org,2002:binary", {
    	resolve: resolveYamlBinary,
    	identify: (object) => Object.prototype.toString.call(object) === "[object Uint8Array]",
    	represent: representYamlBinary
    });
    //#endregion
    //#region src/tag/scalar/timestamp.ts
    var YAML_DATE_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$");
    var YAML_TIMESTAMP_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
    function resolveYamlTimestamp(source) {
    	let match = YAML_DATE_REGEXP.exec(source);
    	if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(source);
    	if (match === null) return NOT_RESOLVED;
    	const year = +match[1];
    	const month = +match[2] - 1;
    	const day = +match[3];
    	if (!match[4]) {
    		const date = new Date(Date.UTC(year, month, day));
    		if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
    		return date;
    	}
    	const hour = +match[4];
    	const minute = +match[5];
    	const second = +match[6];
    	let fraction = 0;
    	if (hour > 23 || minute > 59 || second > 59) return NOT_RESOLVED;
    	if (match[7]) {
    		let value = match[7].slice(0, 3);
    		while (value.length < 3) value += "0";
    		fraction = +value;
    	}
    	const date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
    	if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
    	if (match[9]) {
    		const offsetHour = +match[10];
    		const offsetMinute = +(match[11] || 0);
    		if (offsetHour > 23 || offsetMinute > 59) return NOT_RESOLVED;
    		const offset = (offsetHour * 60 + offsetMinute) * 6e4;
    		date.setTime(date.getTime() - (match[9] === "-" ? -offset : offset));
    	}
    	return date;
    }
    var timestampTag = defineScalarTag("tag:yaml.org,2002:timestamp", {
    	implicit: true,
    	implicitFirstChars: [..."0123456789"],
    	resolve: resolveYamlTimestamp,
    	identify: (object) => object instanceof Date,
    	represent: (object) => object.toISOString()
    });
    //#endregion
    //#region src/tag/sequence/seq.ts
    var seqTag = defineSequenceTag("tag:yaml.org,2002:seq", {
    	create: () => [],
    	addItem: (container, item) => {
    		container.push(item);
    	},
    	identify: Array.isArray
    });
    //#endregion
    //#region src/common/object.ts
    function isPlainObject(data) {
    	if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
    	const prototype = Object.getPrototypeOf(data);
    	return prototype === null || prototype === Object.prototype;
    }
    function pick(object, keys) {
    	const result = {};
    	for (const key of keys) if (object[key] !== void 0) result[key] = object[key];
    	return result;
    }
    //#endregion
    //#region src/tag/sequence/omap.ts
    var omapTag = defineSequenceTag("tag:yaml.org,2002:omap", {
    	create: () => ({
    		list: [],
    		seen: /* @__PURE__ */ new Set()
    	}),
    	addItem: (carrier, item) => {
    		let key;
    		if (item instanceof Map) {
    			if (item.size !== 1) return "cannot resolve an ordered map item";
    			key = item.keys().next().value;
    		} else if (isPlainObject(item)) {
    			const itemKeys = Object.keys(item);
    			if (itemKeys.length !== 1) return "cannot resolve an ordered map item";
    			key = itemKeys[0];
    		} else return "cannot resolve an ordered map item";
    		if (carrier.seen.has(key)) return "duplicate key in ordered map";
    		carrier.seen.add(key);
    		carrier.list.push(item);
    		return "";
    	},
    	finalize: (carrier) => carrier.list
    });
    //#endregion
    //#region src/tag/sequence/pairs.ts
    var pairsTag = defineSequenceTag("tag:yaml.org,2002:pairs", {
    	create: () => [],
    	addItem: (container, item) => {
    		if (item instanceof Map) {
    			if (item.size !== 1) return "cannot resolve a pairs item";
    			container.push(item.entries().next().value);
    			return "";
    		}
    		if (Object.prototype.toString.call(item) !== "[object Object]") return "cannot resolve a pairs item";
    		const object = item;
    		const keys = Object.keys(object);
    		if (keys.length !== 1) return "cannot resolve a pairs item";
    		container.push([keys[0], object[keys[0]]]);
    		return "";
    	}
    });
    //#endregion
    //#region src/tag/mapping/map.ts
    var mapTag = defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => ({}),
    	identify: isPlainObject,
    	represent: (o) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of Object.keys(o)) map.set(key, o[key]);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		if (key !== null && typeof key === "object") return "object-based map does not support complex keys";
    		const normalizedKey = String(key);
    		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
    			value,
    			enumerable: true,
    			configurable: true,
    			writable: true
    		});
    		else container[normalizedKey] = value;
    		return "";
    	},
    	has: (container, key) => {
    		if (key !== null && typeof key === "object") return false;
    		return Object.prototype.hasOwnProperty.call(container, String(key));
    	},
    	keys: (container) => Object.keys(container),
    	get: (container, key) => container[String(key)]
    });
    //#endregion
    //#region src/tag/mapping/set.ts
    var setTag = defineMappingTag("tag:yaml.org,2002:set", {
    	create: () => /* @__PURE__ */ new Set(),
    	identify: (data) => data instanceof Set,
    	represent: (data) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of data) map.set(key, null);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		if (value !== null) return "cannot resolve a set item";
    		container.add(key);
    		return "";
    	},
    	has: (container, key) => container.has(key),
    	keys: (container) => container.keys(),
    	get: () => null
    });
    //#endregion
    //#region src/schema.ts
    function createTagDefinitionMap() {
    	return {
    		scalar: {},
    		sequence: {},
    		mapping: {}
    	};
    }
    function createTagDefinitionListMap() {
    	return {
    		scalar: [],
    		sequence: [],
    		mapping: []
    	};
    }
    function compileTags(tags) {
    	const result = [];
    	for (const tag of tags) {
    		let index = result.length;
    		for (let previousIndex = 0; previousIndex < result.length; previousIndex++) {
    			const previous = result[previousIndex];
    			if (previous.nodeKind === tag.nodeKind && previous.tagName === tag.tagName && previous.matchByTagPrefix === tag.matchByTagPrefix) {
    				index = previousIndex;
    				break;
    			}
    		}
    		result[index] = tag;
    	}
    	return result;
    }
    var Schema = class Schema {
    	tags;
    	implicitScalarTags;
    	implicitScalarByFirstChar;
    	implicitScalarAnyFirstChar;
    	defaultScalarTag;
    	defaultSequenceTag;
    	defaultMappingTag;
    	exact;
    	prefix;
    	constructor(tags) {
    		const compiledTags = compileTags(tags);
    		const implicitScalarTags = [];
    		const exact = createTagDefinitionMap();
    		const prefix = createTagDefinitionListMap();
    		for (const tag of compiledTags) {
    			if (tag.nodeKind === "scalar" && tag.implicit) {
    				if (tag.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
    				implicitScalarTags.push(tag);
    			}
    			switch (tag.nodeKind) {
    				case "scalar":
    					if (tag.matchByTagPrefix) prefix.scalar.push(tag);
    					else exact.scalar[tag.tagName] = tag;
    					break;
    				case "sequence":
    					if (tag.matchByTagPrefix) prefix.sequence.push(tag);
    					else exact.sequence[tag.tagName] = tag;
    					break;
    				case "mapping":
    					if (tag.matchByTagPrefix) prefix.mapping.push(tag);
    					else exact.mapping[tag.tagName] = tag;
    					break;
    			}
    		}
    		const implicitScalarAnyFirstChar = implicitScalarTags.filter((tag) => tag.implicitFirstChars === null);
    		const keys = /* @__PURE__ */ new Set();
    		for (const tag of implicitScalarTags) if (tag.implicitFirstChars !== null) for (const key of tag.implicitFirstChars) keys.add(key);
    		const implicitScalarByFirstChar = /* @__PURE__ */ new Map();
    		for (const key of keys) implicitScalarByFirstChar.set(key, implicitScalarTags.filter((tag) => tag.implicitFirstChars === null || tag.implicitFirstChars.indexOf(key) !== -1));
    		const defaultScalarTag = exact.scalar["tag:yaml.org,2002:str"];
    		if (!defaultScalarTag) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
    		this.tags = compiledTags;
    		this.implicitScalarTags = implicitScalarTags;
    		this.implicitScalarByFirstChar = implicitScalarByFirstChar;
    		this.implicitScalarAnyFirstChar = implicitScalarAnyFirstChar;
    		this.defaultScalarTag = defaultScalarTag;
    		this.defaultSequenceTag = exact.sequence["tag:yaml.org,2002:seq"];
    		this.defaultMappingTag = exact.mapping["tag:yaml.org,2002:map"];
    		this.exact = exact;
    		this.prefix = prefix;
    	}
    	withTags(...tags) {
    		let flatTags = [];
    		for (const tag of tags) flatTags = flatTags.concat(tag);
    		return new Schema([...this.tags, ...flatTags]);
    	}
    };
    var FAILSAFE_SCHEMA = new Schema([
    	strTag,
    	seqTag,
    	mapTag
    ]);
    new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullJsonTag,
    	boolJsonTag,
    	intJsonTag,
    	floatJsonTag
    ]);
    var CORE_SCHEMA = new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullCoreTag,
    	boolCoreTag,
    	intCoreTag,
    	floatCoreTag
    ]);
    var YAML11_SCHEMA = new Schema([
    	...FAILSAFE_SCHEMA.tags,
    	nullYaml11Tag,
    	boolYaml11Tag,
    	intYaml11Tag,
    	floatYaml11Tag,
    	timestampTag,
    	mergeTag,
    	binaryTag,
    	omapTag,
    	pairsTag,
    	setTag
    ]);
    //#endregion
    //#region src/tag/mapping/real_map.ts
    defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => /* @__PURE__ */ new Map(),
    	addPair: (container, key, value) => {
    		container.set(key, value);
    		return "";
    	},
    	has: (container, key) => container.has(key),
    	keys: (container) => container.keys(),
    	get: (container, key) => container.get(key),
    	identify: (data) => data instanceof Map || isPlainObject(data),
    	represent: (data) => {
    		if (data instanceof Map) return data;
    		const map = /* @__PURE__ */ new Map();
    		const obj = data;
    		for (const key of Object.keys(obj)) map.set(key, obj[key]);
    		return map;
    	}
    });
    //#endregion
    //#region src/tag/mapping/legacy_map.ts
    function normalizeKey(key) {
    	if (Array.isArray(key)) {
    		const array = Array.prototype.slice.call(key);
    		for (let index = 0; index < array.length; index++) {
    			if (Array.isArray(array[index])) return null;
    			if (typeof array[index] === "object" && Object.prototype.toString.call(array[index]) === "[object Object]") array[index] = "[object Object]";
    		}
    		return String(array);
    	}
    	if (typeof key === "object" && Object.prototype.toString.call(key) === "[object Object]") return "[object Object]";
    	return String(key);
    }
    defineMappingTag("tag:yaml.org,2002:map", {
    	create: () => ({}),
    	identify: isPlainObject,
    	represent: (o) => {
    		const map = /* @__PURE__ */ new Map();
    		for (const key of Object.keys(o)) map.set(key, o[key]);
    		return map;
    	},
    	addPair: (container, key, value) => {
    		const normalizedKey = normalizeKey(key);
    		if (normalizedKey === null) return "nested arrays are not supported inside keys";
    		if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
    			value,
    			enumerable: true,
    			configurable: true,
    			writable: true
    		});
    		else container[normalizedKey] = value;
    		return "";
    	},
    	has: (container, key) => {
    		const normalizedKey = normalizeKey(key);
    		return normalizedKey !== null && Object.prototype.hasOwnProperty.call(container, normalizedKey);
    	},
    	keys: (container) => Object.keys(container),
    	get: (container, key) => container[String(key)]
    });
    //#endregion
    //#region src/common/snippet.ts
    var DEFAULT_SNIPPET_OPTIONS = {
    	maxLength: 79,
    	indent: 1,
    	linesBefore: 3,
    	linesAfter: 2
    };
    function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
    	let head = "";
    	let tail = "";
    	const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
    	if (position - lineStart > maxHalfLength) {
    		head = " ... ";
    		lineStart = position - maxHalfLength + head.length;
    	}
    	if (lineEnd - position > maxHalfLength) {
    		tail = " ...";
    		lineEnd = position + maxHalfLength - tail.length;
    	}
    	return {
    		str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "→") + tail,
    		pos: position - lineStart + head.length
    	};
    }
    function padStart(string, max) {
    	return " ".repeat(Math.max(max - string.length, 0)) + string;
    }
    function makeSnippet(mark, options) {
    	if (!mark.buffer) return null;
    	const opts = {
    		...DEFAULT_SNIPPET_OPTIONS,
    		...options
    	};
    	const re = /\r?\n|\r|\0/g;
    	const lineStarts = [0];
    	const lineEnds = [];
    	let match;
    	let foundLineNo = -1;
    	while (match = re.exec(mark.buffer)) {
    		lineEnds.push(match.index);
    		lineStarts.push(match.index + match[0].length);
    		if (mark.position <= match.index && foundLineNo < 0) foundLineNo = lineStarts.length - 2;
    	}
    	if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
    	let result = "";
    	const lineNoLength = Math.min(mark.line + opts.linesAfter, lineEnds.length).toString().length;
    	const maxLineLength = opts.maxLength - (opts.indent + lineNoLength + 3);
    	for (let i = 1; i <= opts.linesBefore; i++) {
    		if (foundLineNo - i < 0) break;
    		const line = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
    		result = `${" ".repeat(opts.indent)}${padStart((mark.line - i + 1).toString(), lineNoLength)} | ${line.str}\n${result}`;
    	}
    	const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
    	result += `${" ".repeat(opts.indent)}${padStart((mark.line + 1).toString(), lineNoLength)} | ${line.str}\n`;
    	result += `${"-".repeat(opts.indent + lineNoLength + 3 + line.pos)}^\n`;
    	for (let i = 1; i <= opts.linesAfter; i++) {
    		if (foundLineNo + i >= lineEnds.length) break;
    		const line = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
    		result += `${" ".repeat(opts.indent)}${padStart((mark.line + i + 1).toString(), lineNoLength)} | ${line.str}\n`;
    	}
    	return result.replace(/\n$/, "");
    }
    //#endregion
    //#region src/common/exception.ts
    function formatError(exception, compact) {
    	let where = "";
    	if (!exception.mark) return exception.reason;
    	if (exception.mark.name) where += `in "${exception.mark.name}" `;
    	where += `(${exception.mark.line + 1}:${exception.mark.column + 1})`;
    	if (!compact && exception.mark.snippet) where += `\n\n${exception.mark.snippet}`;
    	return `${exception.reason} ${where}`;
    }
    var YAMLException = class extends Error {
    	reason;
    	mark;
    	constructor(reason, mark) {
    		super();
    		this.name = "YAMLException";
    		this.reason = reason;
    		this.mark = mark;
    		this.message = formatError(this, false);
    		if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
    	}
    	toString(compact) {
    		return `${this.name}: ${formatError(this, compact)}`;
    	}
    };
    function throwErrorAt(source, position, message, filename = "") {
    	let line = 0;
    	let lineStart = 0;
    	for (let index = 0; index < position; index++) {
    		const ch = source.charCodeAt(index);
    		if (ch === 10) {
    			line++;
    			lineStart = index + 1;
    		} else if (ch === 13) {
    			line++;
    			if (source.charCodeAt(index + 1) === 10) index++;
    			lineStart = index + 1;
    		}
    	}
    	const mark = {
    		name: filename,
    		buffer: source,
    		position,
    		line,
    		column: position - lineStart
    	};
    	mark.snippet = makeSnippet(mark);
    	throw new YAMLException(message, mark);
    }
    //#endregion
    //#region src/parser/parser_scalar.ts
    var NO_RANGE$3 = -1;
    function simpleEscapeSequence(c) {
    	switch (c) {
    		case 48: return "\0";
    		case 97: return "\x07";
    		case 98: return "\b";
    		case 116: return "	";
    		case 9: return "	";
    		case 110: return "\n";
    		case 118: return "\v";
    		case 102: return "\f";
    		case 114: return "\r";
    		case 101: return "\x1B";
    		case 32: return " ";
    		case 34: return "\"";
    		case 47: return "/";
    		case 92: return "\\";
    		case 78: return "";
    		case 95: return "\xA0";
    		case 76: return "\u2028";
    		case 80: return "\u2029";
    		default: return "";
    	}
    }
    var simpleEscapeCheck = new Array(256);
    var simpleEscapeMap = new Array(256);
    for (let i = 0; i < 256; i++) {
    	simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
    	simpleEscapeMap[i] = simpleEscapeSequence(i);
    }
    function charFromCodepoint(c) {
    	if (c <= 65535) return String.fromCharCode(c);
    	return String.fromCharCode((c - 65536 >> 10) + 55296, (c - 65536 & 1023) + 56320);
    }
    function fromHexCode$1(c) {
    	if (c >= 48 && c <= 57) return c - 48;
    	return (c | 32) - 97 + 10;
    }
    function escapedHexLen$1(c) {
    	if (c === 120) return 2;
    	if (c === 117) return 4;
    	return 8;
    }
    function skipFoldedBreaks(input, position, end) {
    	let breaks = 0;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 10) {
    			breaks++;
    			position++;
    		} else if (ch === 13) {
    			breaks++;
    			position++;
    			if (input.charCodeAt(position) === 10) position++;
    		} else if (ch === 32 || ch === 9) position++;
    		else break;
    	}
    	return {
    		position,
    		breaks
    	};
    }
    function foldedBreaks(count) {
    	if (count === 1) return " ";
    	return "\n".repeat(count - 1);
    }
    function getPlainValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, captureEnd);
    }
    function getSingleQuotedValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 39) {
    			result += input.slice(captureStart, position) + "'";
    			position += 2;
    			captureStart = captureEnd = position;
    		} else if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, end);
    }
    function getDoubleQuotedValue(input, start, end) {
    	let result = "";
    	let position = start;
    	let captureStart = start;
    	let captureEnd = start;
    	while (position < end) {
    		const ch = input.charCodeAt(position);
    		if (ch === 92) {
    			result += input.slice(captureStart, position);
    			position++;
    			const escaped = input.charCodeAt(position);
    			if (escaped === 10 || escaped === 13) position = skipFoldedBreaks(input, position, end).position;
    			else if (escaped < 256 && simpleEscapeCheck[escaped]) {
    				result += simpleEscapeMap[escaped];
    				position++;
    			} else {
    				let hexLength = escapedHexLen$1(escaped);
    				let hexResult = 0;
    				for (; hexLength > 0; hexLength--) {
    					position++;
    					const digit = fromHexCode$1(input.charCodeAt(position));
    					hexResult = (hexResult << 4) + digit;
    				}
    				result += charFromCodepoint(hexResult);
    				position++;
    			}
    			captureStart = captureEnd = position;
    		} else if (ch === 10 || ch === 13) {
    			result += input.slice(captureStart, captureEnd);
    			const fold = skipFoldedBreaks(input, position, end);
    			result += foldedBreaks(fold.breaks);
    			position = captureStart = captureEnd = fold.position;
    		} else {
    			position++;
    			if (ch !== 32 && ch !== 9) captureEnd = position;
    		}
    	}
    	return result + input.slice(captureStart, end);
    }
    function getBlockValue(input, start, end, indent, chomping, folded) {
    	const textIndent = indent < 0 ? 0 : indent;
    	const region = input.slice(start, end).replace(/\r\n?/g, "\n");
    	const lines = region === "" ? [] : (region.endsWith("\n") ? region.slice(0, -1) : region).split("\n");
    	let result = "";
    	let didReadContent = false;
    	let emptyLines = 0;
    	let atMoreIndented = false;
    	for (const line of lines) {
    		let column = 0;
    		while (column < textIndent && line.charCodeAt(column) === 32) column++;
    		if (indent < 0 || column >= line.length) {
    			emptyLines++;
    			continue;
    		}
    		const content = line.slice(textIndent);
    		const first = content.charCodeAt(0);
    		if (folded) if (first === 32 || first === 9) {
    			atMoreIndented = true;
    			result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    		} else if (atMoreIndented) {
    			atMoreIndented = false;
    			result += "\n".repeat(emptyLines + 1);
    		} else if (emptyLines === 0) {
    			if (didReadContent) result += " ";
    		} else result += "\n".repeat(emptyLines);
    		else result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    		result += content;
    		didReadContent = true;
    		emptyLines = 0;
    	}
    	if (chomping === 3) result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    	else if (chomping !== 2) {
    		if (didReadContent) result += "\n";
    	}
    	return result;
    }
    function getScalarValue(input, scalar) {
    	if (scalar.valueStart === NO_RANGE$3) return "";
    	const { valueStart, valueEnd } = scalar;
    	if (scalar.fast) return input.slice(valueStart, valueEnd);
    	switch (scalar.style) {
    		case 2: return getSingleQuotedValue(input, valueStart, valueEnd);
    		case 3: return getDoubleQuotedValue(input, valueStart, valueEnd);
    		case 4: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, false);
    		case 5: return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, true);
    		default: return getPlainValue(input, valueStart, valueEnd);
    	}
    }
    //#endregion
    //#region src/common/tagname.ts
    var DEFAULT_TAG_HANDLERS = {
    	"!": "!",
    	"!!": "tag:yaml.org,2002:"
    };
    function tagNameFull(rawTag, tagHandlers) {
    	if (rawTag.startsWith("!<") && rawTag.endsWith(">")) return decodeURIComponent(rawTag.slice(2, -1));
    	const handleEnd = rawTag.indexOf("!", 1);
    	const handle = handleEnd === -1 ? "!" : rawTag.slice(0, handleEnd + 1);
    	const prefix = tagHandlers?.[handle] ?? DEFAULT_TAG_HANDLERS[handle] ?? handle;
    	return decodeURIComponent(prefix) + decodeURIComponent(rawTag.slice(handle.length));
    }
    //#endregion
    //#region src/parser/constructor.ts
    var NO_RANGE$2 = -1;
    var DEFAULT_CONSTRUCTOR_OPTIONS = {
    	filename: "",
    	schema: CORE_SCHEMA,
    	json: false,
    	maxTotalMergeKeys: 1e4,
    	maxAliases: -1
    };
    function eventPosition$1(event) {
    	if ("tagStart" in event && event.tagStart !== NO_RANGE$2) return event.tagStart;
    	if ("anchorStart" in event && event.anchorStart !== NO_RANGE$2) return event.anchorStart;
    	if ("valueStart" in event && event.valueStart !== NO_RANGE$2) return event.valueStart;
    	if ("start" in event) return event.start;
    	return 0;
    }
    function throwError$1(state, message) {
    	throwErrorAt(state.source, state.position, message, state.filename);
    }
    function finalizeCollection(state, position, tag, carrier) {
    	try {
    		return tag.finalize(carrier);
    	} catch (error) {
    		if (error instanceof YAMLException) throw error;
    		throwErrorAt(state.source, position, error instanceof Error ? error.message : String(error), state.filename);
    	}
    }
    function lookupTag(exact, prefix, tagName) {
    	const exactTag = exact[tagName];
    	if (exactTag) return exactTag;
    	for (const tag of prefix) if (tagName.startsWith(tag.tagName)) return tag;
    }
    function findExplicitTag(state, exact, prefix, tagName, nodeKind) {
    	const tag = lookupTag(exact, prefix, tagName);
    	if (tag) return tag;
    	throwError$1(state, `unknown ${nodeKind} tag !<${tagName}>`);
    }
    function constructScalar(state, event) {
    	const source = getScalarValue(state.source, event);
    	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    	const strTag = state.schema.defaultScalarTag;
    	if (rawTag !== "") {
    		if (rawTag === "!") return {
    			value: source,
    			tag: strTag
    		};
    		const tagName = tagNameFull(rawTag, state.tagHandlers);
    		const scalarTag = lookupTag(state.schema.exact.scalar, state.schema.prefix.scalar, tagName);
    		if (scalarTag) {
    			const result = scalarTag.resolve(source, true, tagName);
    			if (result === NOT_RESOLVED) throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
    			return {
    				value: result,
    				tag: scalarTag
    			};
    		}
    		const collectionTagDef = lookupTag(state.schema.exact.mapping, state.schema.prefix.mapping, tagName) ?? lookupTag(state.schema.exact.sequence, state.schema.prefix.sequence, tagName);
    		if (collectionTagDef) {
    			if (source !== "") throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
    			const carrier = collectionTagDef.create(tagName);
    			return {
    				value: collectionTagDef.carrierIsResult ? carrier : finalizeCollection(state, state.position, collectionTagDef, carrier),
    				tag: collectionTagDef
    			};
    		}
    		throwError$1(state, `unknown scalar tag !<${tagName}>`);
    	}
    	if (event.style === 1) {
    		const candidates = state.schema.implicitScalarByFirstChar.get(source.charAt(0)) ?? state.schema.implicitScalarAnyFirstChar;
    		for (const tag of candidates) {
    			const result = tag.resolve(source, false, tag.tagName);
    			if (result !== NOT_RESOLVED) return {
    				value: result,
    				tag
    			};
    		}
    	}
    	return {
    		value: strTag.resolve(source, false, strTag.tagName),
    		tag: strTag
    	};
    }
    function collectionTag(state, event, exact, prefix, defaultTagName, nodeKind) {
    	const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    	const tagName = rawTag === "" || rawTag === "!" ? defaultTagName : tagNameFull(rawTag, state.tagHandlers);
    	return {
    		tagName,
    		tag: findExplicitTag(state, exact, prefix, tagName, nodeKind)
    	};
    }
    function isMappingTag(tag) {
    	return tag.nodeKind === "mapping";
    }
    function mergeKeys(state, frame, source, sourceTag) {
    	for (const sourceKey of sourceTag.keys(source)) {
    		if (state.maxTotalMergeKeys !== -1 && ++state.totalMergeKeys > state.maxTotalMergeKeys) throwError$1(state, `merge keys exceeded maxTotalMergeKeys (${state.maxTotalMergeKeys})`);
    		if (frame.tag.has(frame.value, sourceKey)) continue;
    		const err = frame.tag.addPair(frame.value, sourceKey, sourceTag.get(source, sourceKey));
    		if (err) throwError$1(state, err);
    		(frame.overridable ??= /* @__PURE__ */ new Set()).add(sourceKey);
    	}
    }
    function mergeSource(state, frame, source, sourceTag) {
    	state.position = frame.keyPosition;
    	if (isMappingTag(sourceTag)) mergeKeys(state, frame, source, sourceTag);
    	else if (sourceTag.nodeKind === "sequence" && Array.isArray(source)) for (const element of source) mergeKeys(state, frame, element, frame.tag);
    	else throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
    }
    function addMappingValue(state, frame, key, value, tag) {
    	state.position = frame.keyPosition;
    	if (key === MERGE_KEY) {
    		mergeSource(state, frame, value, tag);
    		return;
    	}
    	if (!state.json && frame.tag.has(frame.value, key) && !frame.overridable?.has(key)) throwError$1(state, "duplicated mapping key");
    	const err = frame.tag.addPair(frame.value, key, value);
    	if (err) throwError$1(state, err);
    	frame.overridable?.delete(key);
    }
    function addValue(state, value, tag) {
    	const frame = state.frames[state.frames.length - 1];
    	if (frame.kind === "document") {
    		frame.value = value;
    		frame.hasValue = true;
    	} else if (frame.kind === "sequence") {
    		if (frame.merge) {
    			if (!isMappingTag(tag)) throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
    		}
    		const err = frame.tag.addItem(frame.value, value, frame.index++);
    		if (err) throwError$1(state, err);
    	} else if (frame.hasKey) {
    		const key = frame.key;
    		frame.key = void 0;
    		frame.hasKey = false;
    		addMappingValue(state, frame, key, value, tag);
    	} else {
    		frame.key = value;
    		frame.keyPosition = state.position;
    		frame.hasKey = true;
    	}
    }
    function storeAnchor(state, event, value, tag, isValueFinal) {
    	if (event.anchorStart !== NO_RANGE$2) {
    		const anchor = {
    			value,
    			tag,
    			isValueFinal
    		};
    		state.anchors.set(state.source.slice(event.anchorStart, event.anchorEnd), anchor);
    		return anchor;
    	}
    	return null;
    }
    function constructFromEvents(events, options) {
    	const state = {
    		...DEFAULT_CONSTRUCTOR_OPTIONS,
    		...options,
    		events,
    		documents: [],
    		eventIndex: 0,
    		position: 0,
    		frames: [],
    		anchors: /* @__PURE__ */ new Map(),
    		tagHandlers: Object.create(null),
    		totalMergeKeys: 0,
    		aliasCount: 0
    	};
    	while (state.eventIndex < state.events.length) {
    		const event = state.events[state.eventIndex++];
    		state.position = eventPosition$1(event);
    		switch (event.type) {
    			case 1:
    				state.anchors = /* @__PURE__ */ new Map();
    				state.aliasCount = 0;
    				state.tagHandlers = Object.create(null);
    				for (const directive of event.directives) if (directive.kind === "tag") state.tagHandlers[directive.handle] = directive.prefix;
    				state.frames.push({
    					kind: "document",
    					position: state.position,
    					value: void 0,
    					hasValue: false
    				});
    				break;
    			case 4: {
    				const { value, tag } = constructScalar(state, event);
    				storeAnchor(state, event, value, tag, true);
    				addValue(state, value, tag);
    				break;
    			}
    			case 2: {
    				const definition = collectionTag(state, event, state.schema.exact.sequence, state.schema.prefix.sequence, "tag:yaml.org,2002:seq", "sequence");
    				const value = definition.tag.create(definition.tagName);
    				const anchor = storeAnchor(state, event, value, definition.tag, definition.tag.carrierIsResult);
    				const parent = state.frames[state.frames.length - 1];
    				const merge = parent !== void 0 && parent.kind === "mapping" && parent.hasKey && parent.key === MERGE_KEY;
    				state.frames.push({
    					kind: "sequence",
    					position: state.position,
    					value,
    					tag: definition.tag,
    					anchor,
    					index: 0,
    					merge
    				});
    				break;
    			}
    			case 3: {
    				const definition = collectionTag(state, event, state.schema.exact.mapping, state.schema.prefix.mapping, "tag:yaml.org,2002:map", "mapping");
    				const value = definition.tag.create(definition.tagName);
    				const anchor = storeAnchor(state, event, value, definition.tag, definition.tag.carrierIsResult);
    				state.frames.push({
    					kind: "mapping",
    					position: state.position,
    					value,
    					tag: definition.tag,
    					anchor,
    					key: void 0,
    					keyPosition: state.position,
    					hasKey: false,
    					overridable: null
    				});
    				break;
    			}
    			case 5: {
    				if (state.maxAliases !== -1 && ++state.aliasCount > state.maxAliases) throwError$1(state, `aliases exceeded maxAliases (${state.maxAliases})`);
    				const name = state.source.slice(event.anchorStart, event.anchorEnd);
    				const anchor = state.anchors.get(name);
    				if (!anchor) throwError$1(state, `unidentified alias "${name}"`);
    				if (!anchor.isValueFinal) throwError$1(state, `recursive alias "${name}" is not supported for tag ${anchor.tag.tagName} because it uses finalize()`);
    				addValue(state, anchor.value, anchor.tag);
    				break;
    			}
    			case 6: {
    				const frame = state.frames.pop();
    				if (frame.kind === "document") state.documents.push(frame.value);
    				else {
    					const value = frame.tag.carrierIsResult ? frame.value : finalizeCollection(state, frame.position, frame.tag, frame.value);
    					if (frame.anchor) {
    						frame.anchor.value = value;
    						frame.anchor.isValueFinal = true;
    					}
    					addValue(state, value, frame.tag);
    				}
    				break;
    			}
    		}
    	}
    	return state.documents;
    }
    //#endregion
    //#region src/parser/parser.ts
    var NO_RANGE$1 = -1;
    var HAS_OWN = Object.prototype.hasOwnProperty;
    var CONTEXT_FLOW_IN = 1;
    var CONTEXT_FLOW_OUT = 2;
    var CONTEXT_BLOCK_IN = 3;
    var CONTEXT_BLOCK_OUT = 4;
    var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
    var PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
    var PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
    var NS_URI_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
    var NS_TAG_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
    var PATTERN_TAG_URI = new RegExp(`^(?:${NS_URI_CHAR})*$`);
    var PATTERN_TAG_SUFFIX = new RegExp(`^(?:${NS_TAG_CHAR})+$`);
    var PATTERN_TAG_PREFIX = new RegExp(`^(?:!(?:${NS_URI_CHAR})*|${NS_TAG_CHAR}(?:${NS_URI_CHAR})*)$`);
    var DEFAULT_PARSER_OPTIONS = {
    	filename: "",
    	maxDepth: 100
    };
    function addDocumentEvent(state, explicitStart, explicitEnd) {
    	state.events.push({
    		type: 1,
    		explicitStart,
    		explicitEnd,
    		directives: state.directives
    	});
    }
    function addSequenceEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    	state.events.push({
    		type: 2,
    		start,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style
    	});
    }
    function addMappingEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    	state.events.push({
    		type: 3,
    		start,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style
    	});
    }
    function insertFlowPairMappingEvent(state, snapshot) {
    	state.events.splice(snapshot.eventsLength, 0, {
    		type: 3,
    		start: snapshot.position,
    		anchorStart: NO_RANGE$1,
    		anchorEnd: NO_RANGE$1,
    		tagStart: NO_RANGE$1,
    		tagEnd: NO_RANGE$1,
    		style: 2
    	});
    }
    function addScalarEvent(state, valueStart, valueEnd, anchorStart, anchorEnd, tagStart, tagEnd, style, chomping = 1, indent = -1, fast = false) {
    	state.events.push({
    		type: 4,
    		valueStart,
    		valueEnd,
    		anchorStart,
    		anchorEnd,
    		tagStart,
    		tagEnd,
    		style,
    		chomping,
    		indent,
    		fast
    	});
    }
    function addAliasEvent(state, anchorStart, anchorEnd) {
    	state.events.push({
    		type: 5,
    		anchorStart,
    		anchorEnd
    	});
    }
    function addPopEvent(state) {
    	state.events.push({ type: 6 });
    }
    function addEmptyScalarEvent(state) {
    	addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, 1);
    }
    function emptyProperties() {
    	return {
    		anchorStart: NO_RANGE$1,
    		anchorEnd: NO_RANGE$1,
    		tagStart: NO_RANGE$1,
    		tagEnd: NO_RANGE$1
    	};
    }
    function snapshotState(state) {
    	return {
    		position: state.position,
    		line: state.line,
    		lineStart: state.lineStart,
    		lineIndent: state.lineIndent,
    		firstTabInLine: state.firstTabInLine,
    		eventsLength: state.events.length
    	};
    }
    function restoreState(state, snapshot) {
    	state.position = snapshot.position;
    	state.line = snapshot.line;
    	state.lineStart = snapshot.lineStart;
    	state.lineIndent = snapshot.lineIndent;
    	state.firstTabInLine = snapshot.firstTabInLine;
    	state.events.length = snapshot.eventsLength;
    }
    function throwError(state, message) {
    	throwErrorAt(state.input.slice(0, state.length), state.position, message, state.filename);
    }
    function isEol(c) {
    	return c === 10 || c === 13;
    }
    function isWhiteSpace(c) {
    	return c === 9 || c === 32;
    }
    function isWsOrEol(c) {
    	return isWhiteSpace(c) || isEol(c);
    }
    function isWsOrEolOrEnd(c) {
    	return c === 0 || isWsOrEol(c);
    }
    function isFlowIndicator(c) {
    	return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
    }
    function fromDecimalCode(c) {
    	return c >= 48 && c <= 57 ? c - 48 : -1;
    }
    function fromHexCode(c) {
    	if (c >= 48 && c <= 57) return c - 48;
    	const lc = c | 32;
    	if (lc >= 97 && lc <= 102) return lc - 97 + 10;
    	return -1;
    }
    function escapedHexLen(c) {
    	if (c === 120) return 2;
    	if (c === 117) return 4;
    	if (c === 85) return 8;
    	return 0;
    }
    function isSimpleEscape(c) {
    	return c === 48 || c === 97 || c === 98 || c === 116 || c === 9 || c === 110 || c === 118 || c === 102 || c === 114 || c === 101 || c === 32 || c === 34 || c === 47 || c === 92 || c === 78 || c === 95 || c === 76 || c === 80;
    }
    function consumeLineBreak(state) {
    	if (state.input.charCodeAt(state.position) === 10) state.position++;
    	else {
    		state.position++;
    		if (state.input.charCodeAt(state.position) === 10) state.position++;
    	}
    	state.line++;
    	state.lineStart = state.position;
    	state.lineIndent = 0;
    	state.firstTabInLine = -1;
    }
    function skipSeparationSpace(state, allowComments) {
    	let lineBreaks = 0;
    	let ch = state.input.charCodeAt(state.position);
    	let hasSeparation = state.position === state.lineStart || isWsOrEol(state.input.charCodeAt(state.position - 1));
    	while (ch !== 0) {
    		while (isWhiteSpace(ch)) {
    			hasSeparation = true;
    			if (ch === 9 && state.firstTabInLine === -1) state.firstTabInLine = state.position;
    			ch = state.input.charCodeAt(++state.position);
    		}
    		if (allowComments && hasSeparation && ch === 35) do
    			ch = state.input.charCodeAt(++state.position);
    		while (!isEol(ch) && ch !== 0);
    		if (!isEol(ch)) break;
    		consumeLineBreak(state);
    		lineBreaks++;
    		hasSeparation = true;
    		ch = state.input.charCodeAt(state.position);
    		while (ch === 32) {
    			state.lineIndent++;
    			ch = state.input.charCodeAt(++state.position);
    		}
    	}
    	return lineBreaks;
    }
    function testDocumentSeparator(state, position = state.position) {
    	const ch = state.input.charCodeAt(position);
    	if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(position + 1) && ch === state.input.charCodeAt(position + 2)) {
    		const following = state.input.charCodeAt(position + 3);
    		return following === 0 || isWsOrEol(following);
    	}
    	return false;
    }
    function skipUntilLineEnd(state) {
    	let ch = state.input.charCodeAt(state.position);
    	while (ch !== 0 && !isEol(ch)) ch = state.input.charCodeAt(++state.position);
    }
    function checkPrintable(state, start, end) {
    	if (PATTERN_NON_PRINTABLE.test(state.input.slice(start, end))) throwError(state, "the stream contains non-printable characters");
    }
    function readTagProperty(state, props, inFlow) {
    	if (state.input.charCodeAt(state.position) !== 33) return false;
    	if (props.tagStart !== NO_RANGE$1) throwError(state, "duplication of a tag property");
    	const start = state.position;
    	let isVerbatim = false;
    	let isNamed = false;
    	let tagHandle = "!";
    	let ch = state.input.charCodeAt(++state.position);
    	if (ch === 60) {
    		isVerbatim = true;
    		ch = state.input.charCodeAt(++state.position);
    	} else if (ch === 33) {
    		isNamed = true;
    		tagHandle = "!!";
    		ch = state.input.charCodeAt(++state.position);
    	}
    	let suffixStart = state.position;
    	let tagName;
    	if (isVerbatim) {
    		while (ch !== 0 && ch !== 62) ch = state.input.charCodeAt(++state.position);
    		if (ch !== 62) throwError(state, "unexpected end of the stream within a verbatim tag");
    		tagName = state.input.slice(suffixStart, state.position);
    		state.position++;
    	} else {
    		while (ch !== 0 && !isWsOrEol(ch) && !(inFlow && isFlowIndicator(ch))) {
    			if (ch === 33) if (!isNamed) {
    				tagHandle = state.input.slice(suffixStart - 1, state.position + 1);
    				if (!PATTERN_TAG_HANDLE.test(tagHandle)) throwError(state, "named tag handle cannot contain such characters");
    				isNamed = true;
    				suffixStart = state.position + 1;
    			} else throwError(state, "tag suffix cannot contain exclamation marks");
    			ch = state.input.charCodeAt(++state.position);
    		}
    		tagName = state.input.slice(suffixStart, state.position);
    		if (PATTERN_FLOW_INDICATORS.test(tagName)) throwError(state, "tag suffix cannot contain flow indicator characters");
    	}
    	if (tagName && !(isVerbatim ? PATTERN_TAG_URI.test(tagName) : PATTERN_TAG_SUFFIX.test(tagName))) throwError(state, `tag name cannot contain such characters: ${tagName}`);
    	if (!isVerbatim && tagHandle !== "!" && tagHandle !== "!!" && !HAS_OWN.call(state.tagHandlers, tagHandle)) throwError(state, `undeclared tag handle "${tagHandle}"`);
    	props.tagStart = start;
    	props.tagEnd = state.position;
    	return true;
    }
    function readAnchorProperty(state, props) {
    	if (state.input.charCodeAt(state.position) !== 38) return false;
    	if (props.anchorStart !== NO_RANGE$1) throwError(state, "duplication of an anchor property");
    	state.position++;
    	const start = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    	if (state.position === start) throwError(state, "name of an anchor node must contain at least one character");
    	props.anchorStart = start;
    	props.anchorEnd = state.position;
    	return true;
    }
    function readAlias(state, props) {
    	if (state.input.charCodeAt(state.position) !== 42) return false;
    	if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) throwError(state, "alias node should not have any properties");
    	state.position++;
    	const start = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    	if (state.position === start) throwError(state, "name of an alias node must contain at least one character");
    	addAliasEvent(state, start, state.position);
    	return true;
    }
    function readFlowScalarBreak(state, nodeIndent) {
    	skipSeparationSpace(state, false);
    	if (state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
    }
    function readSingleQuotedScalar(state, nodeIndent, props) {
    	if (state.input.charCodeAt(state.position) !== 39) return false;
    	state.position++;
    	const start = state.position;
    	let simple = true;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const ch = state.input.charCodeAt(state.position);
    		if (ch === 39) {
    			if (state.input.charCodeAt(state.position + 1) === 39) {
    				simple = false;
    				state.position += 2;
    				continue;
    			}
    			const end = state.position;
    			state.position++;
    			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2, 1, -1, simple);
    			return true;
    		}
    		if (isEol(ch)) {
    			simple = false;
    			readFlowScalarBreak(state, nodeIndent);
    		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a single quoted scalar");
    		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
    		else state.position++;
    	}
    	throwError(state, "unexpected end of the stream within a single quoted scalar");
    }
    function readDoubleQuotedScalar(state, nodeIndent, props) {
    	if (state.input.charCodeAt(state.position) !== 34) return false;
    	state.position++;
    	const start = state.position;
    	let simple = true;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const ch = state.input.charCodeAt(state.position);
    		if (ch === 34) {
    			const end = state.position;
    			state.position++;
    			addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 3, 1, -1, simple);
    			return true;
    		}
    		if (ch === 92) {
    			simple = false;
    			const escaped = state.input.charCodeAt(++state.position);
    			if (isEol(escaped)) readFlowScalarBreak(state, nodeIndent);
    			else if (isSimpleEscape(escaped)) state.position++;
    			else {
    				let hexLength = escapedHexLen(escaped);
    				if (hexLength === 0) throwError(state, "unknown escape sequence");
    				while (hexLength-- > 0) {
    					state.position++;
    					if (fromHexCode(state.input.charCodeAt(state.position)) < 0) throwError(state, "expected hexadecimal character");
    				}
    				state.position++;
    			}
    		} else if (isEol(ch)) {
    			simple = false;
    			readFlowScalarBreak(state, nodeIndent);
    		} else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a double quoted scalar");
    		else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
    		else state.position++;
    	}
    	throwError(state, "unexpected end of the stream within a double quoted scalar");
    }
    function readBlockScalar(state, parentIndent, props) {
    	const ch = state.input.charCodeAt(state.position);
    	let chomping = 1;
    	let indent = -1;
    	let detectedIndent = false;
    	if (ch !== 124 && ch !== 62) return false;
    	const style = ch === 124 ? 4 : 5;
    	state.position++;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const current = state.input.charCodeAt(state.position);
    		const digit = fromDecimalCode(current);
    		if (current === 43 || current === 45) {
    			if (chomping !== 1) throwError(state, "repeat of a chomping mode identifier");
    			chomping = current === 43 ? 3 : 2;
    			state.position++;
    		} else if (digit >= 0) {
    			if (digit === 0) throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
    			if (detectedIndent) throwError(state, "repeat of an indentation width identifier");
    			indent = parentIndent + digit - 1;
    			detectedIndent = true;
    			state.position++;
    		} else break;
    	}
    	let hadWhitespace = false;
    	while (isWhiteSpace(state.input.charCodeAt(state.position))) {
    		hadWhitespace = true;
    		state.position++;
    	}
    	if (hadWhitespace && state.input.charCodeAt(state.position) === 35) skipUntilLineEnd(state);
    	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    	else if (state.input.charCodeAt(state.position) !== 0) throwError(state, "a line break is expected");
    	let contentIndent = detectedIndent ? indent : -1;
    	let maxLeadingIndent = 0;
    	const valueStart = state.position;
    	let valueEnd = state.position;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		const linePosition = state.position;
    		let column = 0;
    		while (state.input.charCodeAt(linePosition + column) === 32) column++;
    		const first = state.input.charCodeAt(linePosition + column);
    		if (first === 0) {
    			if (contentIndent >= 0) {
    				if (column > contentIndent) valueEnd = linePosition + column;
    			} else if (column > 0) valueEnd = linePosition + column;
    			break;
    		}
    		if (linePosition === state.lineStart && testDocumentSeparator(state, linePosition)) break;
    		if (!detectedIndent && contentIndent === -1 && isEol(first)) maxLeadingIndent = Math.max(maxLeadingIndent, column);
    		if (!detectedIndent && contentIndent === -1 && !isEol(first)) {
    			if (first === 9 && column < parentIndent) {
    				state.position = linePosition + column;
    				throwError(state, "tab characters must not be used in indentation");
    			}
    			if (column < maxLeadingIndent) {
    				state.position = linePosition + column;
    				throwError(state, "bad indentation of a mapping entry");
    			}
    		}
    		if (contentIndent === -1 && first !== 0 && !isEol(first) && column < parentIndent) {
    			state.lineIndent = column;
    			state.position = linePosition + column;
    			break;
    		}
    		if (!detectedIndent && first !== 0 && !isEol(first) && contentIndent === -1) contentIndent = column;
    		const requiredIndent = contentIndent === -1 ? parentIndent + 1 : contentIndent;
    		if (first !== 0 && !isEol(first) && column < requiredIndent) {
    			state.lineIndent = column;
    			state.position = linePosition + column;
    			break;
    		}
    		skipUntilLineEnd(state);
    		valueEnd = state.position;
    		if (isEol(state.input.charCodeAt(state.position))) {
    			consumeLineBreak(state);
    			valueEnd = state.position;
    		}
    	}
    	checkPrintable(state, valueStart, valueEnd);
    	addScalarEvent(state, valueStart, valueEnd, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, style, chomping, contentIndent);
    	return true;
    }
    function canStartPlainScalar(state, nodeContext) {
    	const ch = state.input.charCodeAt(state.position);
    	const inFlow = nodeContext === CONTEXT_FLOW_IN;
    	if (ch === 0 || isWsOrEol(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96 || inFlow && isFlowIndicator(ch)) return false;
    	if (ch === 63 || ch === 45) {
    		const following = state.input.charCodeAt(state.position + 1);
    		if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) return false;
    	}
    	return true;
    }
    function readPlainScalar(state, nodeIndent, nodeContext, props) {
    	if (!canStartPlainScalar(state, nodeContext)) return false;
    	const start = state.position;
    	let end = state.position;
    	let ch = state.input.charCodeAt(state.position);
    	const inFlow = nodeContext === CONTEXT_FLOW_IN;
    	let multiline = false;
    	while (ch !== 0) {
    		if (state.position === state.lineStart && testDocumentSeparator(state)) break;
    		if (ch === 58) {
    			const following = state.input.charCodeAt(state.position + 1);
    			if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) break;
    		} else if (ch === 35) {
    			if (isWsOrEol(state.input.charCodeAt(state.position - 1))) break;
    		} else if (inFlow && isFlowIndicator(ch)) break;
    		else if (isEol(ch)) {
    			const savedPosition = state.position;
    			const savedLine = state.line;
    			const savedLineStart = state.lineStart;
    			const savedLineIndent = state.lineIndent;
    			skipSeparationSpace(state, false);
    			if (state.lineIndent >= nodeIndent) {
    				multiline = true;
    				ch = state.input.charCodeAt(state.position);
    				continue;
    			}
    			state.position = savedPosition;
    			state.line = savedLine;
    			state.lineStart = savedLineStart;
    			state.lineIndent = savedLineIndent;
    			break;
    		}
    		if (!isWhiteSpace(ch)) end = state.position + 1;
    		ch = state.input.charCodeAt(++state.position);
    	}
    	if (end === start) return false;
    	checkPrintable(state, start, end);
    	addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1, 1, -1, !multiline);
    	return true;
    }
    function skipFlowSeparationSpace(state, nodeIndent) {
    	const startLine = state.line;
    	skipSeparationSpace(state, true);
    	if (state.line > startLine && state.lineIndent < nodeIndent || state.firstTabInLine !== -1 && state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
    }
    function readFlowCollection(state, nodeIndent, props) {
    	const ch = state.input.charCodeAt(state.position);
    	const isMapping = ch === 123;
    	const start = state.position;
    	let readNext = true;
    	if (ch !== 91 && ch !== 123) return false;
    	const terminator = isMapping ? 125 : 93;
    	if (isMapping) addMappingEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2);
    	else addSequenceEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 2);
    	state.position++;
    	while (state.input.charCodeAt(state.position) !== 0) {
    		skipFlowSeparationSpace(state, nodeIndent);
    		let ch = state.input.charCodeAt(state.position);
    		if (ch === terminator) {
    			state.position++;
    			addPopEvent(state);
    			return true;
    		} else if (!readNext) throwError(state, "missed comma between flow collection entries");
    		else if (ch === 44) throwError(state, "expected the node content, but found ','");
    		let isPair = false;
    		let isExplicitPair = false;
    		if (ch === 63 && isWsOrEol(state.input.charCodeAt(state.position + 1))) {
    			isPair = isExplicitPair = true;
    			state.position += 1;
    			skipFlowSeparationSpace(state, nodeIndent);
    		}
    		const entryLine = state.line;
    		const entryStart = snapshotState(state);
    		const keyWasRead = parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
    		skipFlowSeparationSpace(state, nodeIndent);
    		ch = state.input.charCodeAt(state.position);
    		if ((isMapping || isExplicitPair || state.line === entryLine) && ch === 58) {
    			isPair = true;
    			state.position++;
    			skipFlowSeparationSpace(state, nodeIndent);
    			if (!isMapping) {
    				insertFlowPairMappingEvent(state, entryStart);
    				if (!keyWasRead) addEmptyScalarEvent(state);
    			} else if (!keyWasRead) addEmptyScalarEvent(state);
    			if (!parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true)) addEmptyScalarEvent(state);
    			skipFlowSeparationSpace(state, nodeIndent);
    			if (!isMapping) addPopEvent(state);
    		} else if (isMapping && isPair) {
    			if (!keyWasRead) addEmptyScalarEvent(state);
    			addEmptyScalarEvent(state);
    		} else if (isMapping) addEmptyScalarEvent(state);
    		else if (isPair) {
    			insertFlowPairMappingEvent(state, entryStart);
    			if (!keyWasRead) addEmptyScalarEvent(state);
    			addEmptyScalarEvent(state);
    			addPopEvent(state);
    		}
    		ch = state.input.charCodeAt(state.position);
    		if (ch === 44) {
    			readNext = true;
    			state.position++;
    		} else readNext = false;
    	}
    	throwError(state, "unexpected end of the stream within a flow collection");
    }
    function readBlockSequence(state, nodeIndent, props) {
    	if (state.firstTabInLine !== -1 || state.input.charCodeAt(state.position) !== 45 || !isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) return false;
    	addSequenceEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    	while (state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) {
    		if (state.firstTabInLine !== -1) {
    			state.position = state.firstTabInLine;
    			throwError(state, "tab characters must not be used in indentation");
    		}
    		const entryLine = state.line;
    		state.position++;
    		const hadBreak = skipSeparationSpace(state, true) > 0;
    		if (state.firstTabInLine !== -1 && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
    		if (hadBreak && state.lineIndent <= nodeIndent) addEmptyScalarEvent(state);
    		else parseNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
    		skipSeparationSpace(state, true);
    		if (state.lineIndent < nodeIndent || state.position >= state.length) break;
    		if (state.lineIndent > nodeIndent) throwError(state, "bad indentation of a sequence entry");
    		if (state.line === entryLine && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
    	}
    	addPopEvent(state);
    	return true;
    }
    function readBlockMapping(state, nodeIndent, flowIndent, props) {
    	let atExplicitKey = false;
    	let detected = false;
    	let mappingOpened = false;
    	let pendingExplicitKey = false;
    	if (state.firstTabInLine !== -1) return false;
    	let ch = state.input.charCodeAt(state.position);
    	while (ch !== 0) {
    		if (!atExplicitKey && state.firstTabInLine !== -1) {
    			state.position = state.firstTabInLine;
    			throwError(state, "tab characters must not be used in indentation");
    		}
    		const following = state.input.charCodeAt(state.position + 1);
    		const entryLine = state.line;
    		if ((ch === 63 || ch === 58) && isWsOrEolOrEnd(following)) {
    			if (!mappingOpened) {
    				addMappingEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    				mappingOpened = true;
    			}
    			if (ch === 63) {
    				if (atExplicitKey) addEmptyScalarEvent(state);
    				detected = true;
    				atExplicitKey = true;
    			} else if (atExplicitKey) atExplicitKey = false;
    			else {
    				addEmptyScalarEvent(state);
    				detected = true;
    				atExplicitKey = false;
    			}
    			state.position += 1;
    			pendingExplicitKey = true;
    		} else {
    			if (atExplicitKey) {
    				addEmptyScalarEvent(state);
    				atExplicitKey = false;
    			}
    			const beforeKey = snapshotState(state);
    			if (!parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) break;
    			if (state.line === entryLine) {
    				ch = state.input.charCodeAt(state.position);
    				while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
    				if (ch === 58) {
    					ch = state.input.charCodeAt(++state.position);
    					if (!isWsOrEolOrEnd(ch)) throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
    					if (!mappingOpened) {
    						restoreState(state, beforeKey);
    						addMappingEvent(state, beforeKey.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    						mappingOpened = true;
    						parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true);
    						ch = state.input.charCodeAt(state.position);
    						while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
    						state.position++;
    					}
    					detected = true;
    					atExplicitKey = false;
    					pendingExplicitKey = false;
    				} else if (detected) throwError(state, "expected ':' after a mapping key");
    				else {
    					if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
    						restoreState(state, beforeKey);
    						return false;
    					}
    					return true;
    				}
    			} else if (detected) throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
    			else {
    				if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
    					restoreState(state, beforeKey);
    					return false;
    				}
    				return true;
    			}
    		}
    		if (parseNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, pendingExplicitKey)) pendingExplicitKey = false;
    		if (!atExplicitKey) {
    			if (pendingExplicitKey) {
    				addEmptyScalarEvent(state);
    				pendingExplicitKey = false;
    			}
    		}
    		skipSeparationSpace(state, true);
    		ch = state.input.charCodeAt(state.position);
    		if ((state.line === entryLine || state.lineIndent > nodeIndent) && ch !== 0) throwError(state, "bad indentation of a mapping entry");
    		else if (state.lineIndent < nodeIndent) break;
    	}
    	if (!detected) return false;
    	if (atExplicitKey) addEmptyScalarEvent(state);
    	if (mappingOpened) addPopEvent(state);
    	return true;
    }
    function parseNode(state, parentIndent, nodeContext, allowToSeek, allowCompact, allowPropertyMapping = true) {
    	if (state.depth >= state.maxDepth) throwError(state, `nesting exceeded maxDepth (${state.maxDepth})`);
    	state.depth++;
    	let indentStatus = 1;
    	let atNewLine = false;
    	let hasContent = false;
    	let propertyStart = null;
    	const props = emptyProperties();
    	let allowBlockScalars = nodeContext === CONTEXT_BLOCK_OUT || nodeContext === CONTEXT_BLOCK_IN;
    	let allowBlockCollections = allowBlockScalars;
    	const allowBlockStyles = allowBlockScalars;
    	if (allowToSeek && skipSeparationSpace(state, true)) {
    		atNewLine = true;
    		if (state.lineIndent > parentIndent) indentStatus = 1;
    		else if (state.lineIndent === parentIndent) indentStatus = 0;
    		else indentStatus = -1;
    	}
    	if (state.position === state.lineStart && testDocumentSeparator(state)) {
    		state.depth--;
    		return false;
    	}
    	if (indentStatus === 1) while (true) {
    		const ch = state.input.charCodeAt(state.position);
    		const propertyState = snapshotState(state);
    		if (atNewLine && indentStatus !== 1 && (ch === 33 || ch === 38)) break;
    		if (atNewLine && allowBlockStyles && (props.tagStart !== NO_RANGE$1 || props.anchorStart !== NO_RANGE$1) && (ch === 33 || ch === 38)) {
    			const fallbackState = snapshotState(state);
    			const flowIndent = parentIndent + 1;
    			if (readBlockMapping(state, state.position - state.lineStart, flowIndent, props) && state.events[fallbackState.eventsLength]?.type === 3) {
    				state.depth--;
    				return true;
    			}
    			restoreState(state, fallbackState);
    		}
    		if (atNewLine && (ch === 33 && props.tagStart !== NO_RANGE$1 || ch === 38 && props.anchorStart !== NO_RANGE$1)) break;
    		if (!readTagProperty(state, props, nodeContext === CONTEXT_FLOW_IN) && !readAnchorProperty(state, props)) break;
    		if (propertyStart === null) propertyStart = propertyState;
    		if (skipSeparationSpace(state, true)) {
    			atNewLine = true;
    			allowBlockCollections = allowBlockStyles;
    			if (state.lineIndent > parentIndent) indentStatus = 1;
    			else if (state.lineIndent === parentIndent) indentStatus = 0;
    			else indentStatus = -1;
    		} else allowBlockCollections = false;
    	}
    	if (allowBlockCollections) allowBlockCollections = atNewLine || allowCompact;
    	if (indentStatus === 1 || nodeContext === CONTEXT_BLOCK_OUT) {
    		const flowIndent = nodeContext === CONTEXT_FLOW_IN || nodeContext === CONTEXT_FLOW_OUT ? parentIndent : parentIndent + 1;
    		const blockIndent = state.position - state.lineStart;
    		if (indentStatus === 1) if (allowBlockCollections && (readBlockSequence(state, blockIndent, props) || readBlockMapping(state, blockIndent, flowIndent, props)) || readFlowCollection(state, flowIndent, props)) hasContent = true;
    		else {
    			const ch = state.input.charCodeAt(state.position);
    			if (propertyStart !== null && allowPropertyMapping && allowBlockStyles && !allowBlockCollections && ch !== 124 && ch !== 62) {
    				const fallbackState = snapshotState(state);
    				const propertyIndent = propertyStart.position - propertyStart.lineStart;
    				restoreState(state, propertyStart);
    				if (readBlockMapping(state, propertyIndent, flowIndent, emptyProperties()) && state.events[fallbackState.eventsLength]?.type === 3) hasContent = true;
    				else restoreState(state, fallbackState);
    			}
    			if (!hasContent && (allowBlockScalars && readBlockScalar(state, flowIndent, props) || readSingleQuotedScalar(state, flowIndent, props) || readDoubleQuotedScalar(state, flowIndent, props) || readAlias(state, props) || readPlainScalar(state, flowIndent, nodeContext, props))) hasContent = true;
    		}
    		else if (indentStatus === 0) hasContent = allowBlockCollections && readBlockSequence(state, blockIndent, props);
    	}
    	allowBlockScalars = allowBlockScalars && !hasContent;
    	if (!hasContent && (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1 || allowBlockScalars)) {
    		addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, 1);
    		hasContent = true;
    	}
    	state.depth--;
    	return hasContent || props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1;
    }
    function readDirective(state) {
    	if (state.lineIndent > 0 || state.input.charCodeAt(state.position) !== 37) return false;
    	state.position++;
    	const nameStart = state.position;
    	while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
    	const name = state.input.slice(nameStart, state.position);
    	const args = [];
    	if (name.length === 0) throwError(state, "directive name must not be less than one character in length");
    	while (state.input.charCodeAt(state.position) !== 0 && !isEol(state.input.charCodeAt(state.position))) {
    		while (isWhiteSpace(state.input.charCodeAt(state.position))) state.position++;
    		if (state.input.charCodeAt(state.position) === 35 || isEol(state.input.charCodeAt(state.position)) || state.input.charCodeAt(state.position) === 0) break;
    		const start = state.position;
    		while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
    		args.push(state.input.slice(start, state.position));
    	}
    	if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    	if (name === "YAML") {
    		if (state.directives.some((directive) => directive.kind === "yaml")) throwError(state, "duplication of %YAML directive");
    		if (args.length !== 1) throwError(state, "YAML directive accepts exactly one argument");
    		const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
    		if (match === null) throwError(state, "ill-formed argument of the YAML directive");
    		if (parseInt(match[1], 10) !== 1) throwError(state, "unacceptable YAML version of the document");
    		state.directives.push({
    			kind: "yaml",
    			version: args[0]
    		});
    	} else if (name === "TAG") {
    		if (args.length !== 2) throwError(state, "TAG directive accepts exactly two arguments");
    		const [handle, prefix] = args;
    		if (!PATTERN_TAG_HANDLE.test(handle)) throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
    		if (HAS_OWN.call(state.tagHandlers, handle)) throwError(state, `there is a previously declared suffix for "${handle}" tag handle`);
    		if (!PATTERN_TAG_PREFIX.test(prefix)) throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
    		state.tagHandlers[handle] = prefix;
    		state.directives.push({
    			kind: "tag",
    			handle,
    			prefix
    		});
    	}
    	return true;
    }
    function readDocument(state) {
    	state.directives = [];
    	state.tagHandlers = Object.create(null);
    	let hasDirectives = false;
    	skipSeparationSpace(state, true);
    	while (readDirective(state)) {
    		hasDirectives = true;
    		skipSeparationSpace(state, true);
    	}
    	let explicitStart = false;
    	let explicitEnd = false;
    	let allowCompact = true;
    	if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 3))) {
    		explicitStart = true;
    		const markerLine = state.line;
    		state.position += 3;
    		skipSeparationSpace(state, true);
    		allowCompact = state.line > markerLine;
    	} else if (hasDirectives) throwError(state, "directives end mark is expected");
    	const documentEventIndex = state.events.length;
    	if (!explicitStart && state.position === state.lineStart && state.input.charCodeAt(state.position) === 46 && testDocumentSeparator(state)) {
    		state.position += 3;
    		skipSeparationSpace(state, true);
    		return;
    	}
    	addDocumentEvent(state, explicitStart, false);
    	if (!parseNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, allowCompact, allowCompact)) addEmptyScalarEvent(state);
    	skipSeparationSpace(state, true);
    	if (state.position === state.lineStart && testDocumentSeparator(state)) {
    		explicitEnd = state.input.charCodeAt(state.position) === 46;
    		if (explicitEnd) {
    			const markerLine = state.line;
    			state.position += 3;
    			skipSeparationSpace(state, true);
    			if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
    		}
    	}
    	const documentEvent = state.events[documentEventIndex];
    	if (documentEvent?.type === 1) documentEvent.explicitEnd = explicitEnd;
    	addPopEvent(state);
    	if (!explicitEnd && state.position < state.length && !(state.position === state.lineStart && testDocumentSeparator(state))) throwError(state, "end of the stream or a document separator is expected");
    }
    function parseEvents(input, options) {
    	const length = input.length;
    	const state = {
    		...DEFAULT_PARSER_OPTIONS,
    		...options,
    		input: `${input}\0`,
    		length,
    		position: 0,
    		line: 0,
    		lineStart: 0,
    		lineIndent: 0,
    		firstTabInLine: -1,
    		depth: 0,
    		directives: [],
    		tagHandlers: Object.create(null),
    		events: []
    	};
    	const nullpos = input.indexOf("\0");
    	if (nullpos !== -1) throwErrorAt(input, nullpos, "null byte is not allowed in input", state.filename);
    	if (state.input.charCodeAt(state.position) === 65279) state.position++;
    	while (state.position < state.length) {
    		skipSeparationSpace(state, true);
    		if (state.position >= state.length) break;
    		const documentStart = state.position;
    		readDocument(state);
    		if (state.position === documentStart)
     /* c8 ignore next */
    		throwError(state, "can not read a document");
    	}
    	return state.events;
    }
    //#endregion
    //#region src/load.ts
    var DEFAULT_LOAD_OPTIONS = {
    	...DEFAULT_PARSER_OPTIONS,
    	...DEFAULT_CONSTRUCTOR_OPTIONS
    };
    function loadDocuments(input, options = {}) {
    	const opts = {
    		...DEFAULT_LOAD_OPTIONS,
    		...options
    	};
    	const source = String(input);
    	const PARSER_OPT_KEYS = Object.keys(DEFAULT_PARSER_OPTIONS);
    	const CONSTRUCTOR_OPT_KEYS = Object.keys(DEFAULT_CONSTRUCTOR_OPTIONS);
    	return constructFromEvents(parseEvents(source, pick(opts, PARSER_OPT_KEYS)), {
    		...pick(opts, CONSTRUCTOR_OPT_KEYS),
    		source
    	});
    }
    function loadAll(input, iteratorOrOptions, options) {
    	let iterator = null;
    	if (typeof iteratorOrOptions === "function") iterator = iteratorOrOptions;
    	else if (iteratorOrOptions !== null && typeof iteratorOrOptions === "object") options = iteratorOrOptions;
    	const documents = loadDocuments(input, options);
    	if (iterator === null) return documents;
    	for (const document of documents) iterator(document);
    }
    function load(input, options) {
    	const documents = loadDocuments(input, options);
    	if (documents.length === 0) throw new YAMLException("expected a document, but the input is empty");
    	if (documents.length === 1) return documents[0];
    	throw new YAMLException("expected a single document in the stream, but found more");
    }
    //#endregion
    //#region src/dump.ts
    YAML11_SCHEMA.withTags({
    	...intYaml11Tag,
    	resolve: (source, isExplicit, tagName) => {
    		const result = intYaml11Tag.resolve(source, isExplicit, tagName);
    		return result === NOT_RESOLVED ? intCoreTag.resolve(source, isExplicit, tagName) : result;
    	}
    }, {
    	...floatYaml11Tag,
    	resolve: (source, isExplicit, tagName) => {
    		const result = floatYaml11Tag.resolve(source, isExplicit, tagName);
    		return result === NOT_RESOLVED ? floatCoreTag.resolve(source, isExplicit, tagName) : result;
    	}
    });

    var ParseYaml = function (yamlString, config) {
        var items = [];
        if (Array.isArray(yamlString)) {
            yamlString.forEach(function (s) {
                try {
                    items.push(load(s, config));
                } catch (e) {
                    console.log(e);
                }
            });

        } else {
            try {
                loadAll(yamlString, function (item) {
                    items.push(item);
                }, config);
            } catch (e) {
                console.log(e);
            }
        }

        return items;
    };

    var ParseInputData = function (inputData, config) {
        if (typeof (config) === 'string') {
            config = { format: config };
        }

        var inputType;
        if (typeof (inputData) === 'string') {
            inputType = GetValue$1(config, 'format', 'csv');
        } else {
            inputType = GetValue$1(config, 'format', undefined);
        }

        switch (inputType) {
            case 'csv':
                inputData = ParseCSV(inputData, config);
                break;

            case 'yaml':
                inputData = ParseYaml(inputData, config);
                break;

            case 'json':
                inputData = JSON.parse(inputData);
                break;
        }

        return inputData;
    };

    /**
     * @author       Richard Davey <rich@photonstorm.com>
     * @copyright    2018 Photon Storm Ltd.
     * @license      {@link https://github.com/photonstorm/phaser/blob/master/license.txt|MIT License}
     */

    /**
     * Removes a single item from an array and returns it without creating gc, like the native splice does.
     * Based on code by Mike Reinstein.
     *
     * @function Phaser.Utils.Array.SpliceOne
     * @since 3.0.0
     *
     * @param {array} array - The array to splice from.
     * @param {integer} index - The index of the item which should be spliced.
     *
     * @return {*} The item which was spliced (removed).
     */
    var SpliceOne = function (array, index)
    {
        if (index >= array.length)
        {
            return;
        }

        var len = array.length - 1;

        var item = array[index];

        for (var i = index; i < len; i++)
        {
            array[i] = array[i + 1];
        }

        array.length = len;

        return item;
    };

    /**
     * @author       Richard Davey <rich@photonstorm.com>
     * @copyright    2019 Photon Storm Ltd.
     * @license      {@link https://opensource.org/licenses/MIT|MIT License}
     */


    /**
     * Removes the given item, or array of items, from the array.
     * 
     * The array is modified in-place.
     * 
     * You can optionally specify a callback to be invoked for each item successfully removed from the array.
     *
     * @function Phaser.Utils.Array.Remove
     * @since 3.4.0
     *
     * @param {array} array - The array to be modified.
     * @param {*|Array.<*>} item - The item, or array of items, to be removed from the array.
     * @param {function} [callback] - A callback to be invoked for each item successfully removed from the array.
     * @param {object} [context] - The context in which the callback is invoked.
     *
     * @return {*|Array.<*>} The item, or array of items, that were successfully removed from the array.
     */
    var Remove = function (array, item, callback, context)
    {
        if (context === undefined) { context = array; }

        var index;

        //  Fast path to avoid array mutation and iteration
        if (!Array.isArray(item))
        {
            index = array.indexOf(item);

            if (index !== -1)
            {
                SpliceOne(array, index);

                if (callback)
                {
                    callback.call(context, item);
                }

                return item;
            }
            else
            {
                return null;
            }
        }

        //  If we got this far, we have an array of items to remove

        var itemLength = item.length - 1;

        while (itemLength >= 0)
        {
            var entry = item[itemLength];

            index = array.indexOf(entry);

            if (index !== -1)
            {
                SpliceOne(array, index);

                if (callback)
                {
                    callback.call(context, entry);
                }
            }
            else
            {
                //  Item wasn't found in the array, so remove it from our return results
                item.pop();
            }

            itemLength--;
        }

        return item;
    };

    var Clear = function (obj) {
        if ((typeof (obj) !== 'object') || (obj === null)) {
            return obj;
        }

        if (Array.isArray(obj)) {
            obj.length = 0;
        } else {
            for (var key in obj) {
                delete obj[key];
            }
        }

        return obj;
    };

    var AddQuestion = function (question) {
        Polyfills.call(this, question);

        // Remove duplicated question
        var key = question.key;
        if (this.questionMap.hasOwnProperty(key)) {
            this.remove(key);
        }

        // Add question
        this.questions.push(question);
        this.questionMap[key] = question;

        return this;
    };

    var Polyfills = function (question) {
        var options = question.options;
        if (options) {
            // Apply key via serial number        
            for (var i = 0, cnt = options.length; i < cnt; i++) {
                var option = options[i];
                if (!option.hasOwnProperty('key')) {
                    option.key = `_${i}`;
                }
            }
        }

        if (!question.hasOwnProperty('key')) {
            // Apply key via serial numbers
            question.key = `_${this.questions.length}`;
        }
    };

    var IsPlainObject = function (obj)
    {
        // Not plain objects:
        // - Any object or value whose internal [[Class]] property is not "[object Object]"
        // - DOM nodes
        // - window
        if (typeof(obj) !== 'object' || obj.nodeType || obj === obj.window)
        {
            return false;
        }

        // Support: Firefox <20
        // The try/catch suppresses exceptions thrown when attempting to access
        // the "constructor" property of certain host objects, ie. |window.location|
        // https://bugzilla.mozilla.org/show_bug.cgi?id=814622
        try
        {
            if (obj.constructor && !({}).hasOwnProperty.call(obj.constructor.prototype, 'isPrototypeOf'))
            {
                return false;
            }
        }
        catch (e)
        {
            return false;
        }

        // If the function hasn't returned already, we're confident that
        // |obj| is a plain object, created by {} or constructed with new Object
        return true;
    };

    /**
     * @author       Richard Davey <rich@photonstorm.com>
     * @copyright    2018 Photon Storm Ltd.
     * @license      {@link https://github.com/photonstorm/phaser/blob/master/license.txt|MIT License}
     */

    /**
     * Shuffles the contents of the given array using the Fisher-Yates implementation.
     *
     * The original array is modified directly and returned.
     *
     * @function Phaser.Utils.Array.Shuffle
     * @since 3.0.0
     *
     * @param {array} array - The array to shuffle. This array is modified in place.
     *
     * @return {array} The shuffled array.
     */
    var Shuffle = function (array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }

        return array;
    };

    var DataMethods$2 = {
        enableData() {
            if (this.data === undefined) {
                this.data = {};
            }
            return this;
        },

        setData(key, value) {
            this.enableData();
            if (arguments.length === 1) {
                var data = key;
                for (key in data) {
                    this.data[key] = data[key];
                }
            } else {
                this.data[key] = value;
            }
            return this;
        },

        getData(key, defaultValue) {
            this.enableData();
            return (key === undefined) ? this.data : GetValue$1(this.data, key, defaultValue);
        },

        incData(key, inc, defaultValue) {
            if (defaultValue === undefined) {
                defaultValue = 0;
            }
            this.enableData();
            this.setData(key, this.getData(key, defaultValue) + inc);
            return this;
        },

        mulData(key, mul, defaultValue) {
            if (defaultValue === undefined) {
                defaultValue = 0;
            }
            this.enableData();
            this.setData(key, this.getData(key, defaultValue) * mul);
            return this;
        },

        clearData() {
            if (this.data) {
                Clear(this.data);
            }
            return this;
        },
    };

    class Quest {
        constructor(questionsManager, config) {
            // Event emitter
            this.setEventEmitter(GetValue$1(config, 'eventEmitter', undefined));

            this.questionsManager = questionsManager;
            this.questionKeys = [];

            this.resetFromJSON(config);
            this.start();
        }

        resetFromJSON(o) {
            this.setShuffleQuestionsEnable(GetValue$1(o, 'shuffleQuestions', false));
            this.setShuffleOptionsEnable(GetValue$1(o, 'shuffleOptions', false));
            return this;
        }

        shutdown() {
            this.destroyEventEmitter();
            this.questionsManager = undefined;
        }

        destroy() {
            this.shutdown();
        }

        setShuffleQuestionsEnable(enabled) {
            if (enabled === undefined) {
                enabled = true;
            }
            this.shuffleQuestionsEnable = enabled;
            return this;
        }

        setShuffleOptionsEnable(enabled) {
            if (enabled === undefined) {
                enabled = true;
            }
            this.shuffleOptionsEnable = enabled;
            return this;
        }

        start() {
            // Reload keys
            this.questionKeys.length = 0;
            this.questionsManager.getKeys(this.questionKeys);
            if (this.shuffleQuestionsEnable) {
                Shuffle(this.questionKeys);
            }

            this.nextIndex = -1;
            this.nextKey = undefined;
            return this;
        }

        setNextKey(key) {
            if (key === undefined) {
                this.nextIndex++;
                this.nextKey = this.questionKeys[this.nextIndex];
            } else if (this.questionsManager.has(key)) {
                this.nextKey = key;
                this.nextIndex = this.questionKeys.indexOf(key);
            } else ;
            return this;
        }

        getQuestion() {
            var question = this.questionsManager.get(this.nextKey);
            if (this.shuffleOptionsEnable) {
                var options = question.options;
                if (options) {
                    Shuffle(options);
                }
            }
            this.emit('quest', question, this.questionsManager, this);
            return question;
        }

        getNextQuestion(key) {
            return this.setNextKey(key).getQuestion();
        }

        isLastQuestion() {
            return this.nextIndex === (this.questionKeys.length - 1);
        }

        getOption(question, optionKey) {
            if (optionKey === undefined) {
                optionKey = question;
                question = this.questionsManager.get(this.nextKey);
            }
            return this.questionsManager.getOption(question, optionKey);
        }
    }

    Object.assign(
        Quest.prototype,
        EventEmitterMethods,
        DataMethods$2
    );

    var QuestMethods$1 = {
        newQuest(config) {
            var quest = new Quest(this, config);
            return quest;
        },

        startQuest(config) {
            if (this._quest) {
                this._quest
                    .resetFromJSON(config)
                    .start();
            } else {
                if (!IsPlainObject(config)) {
                    config = {};
                }
                if (!config.hasOwnProperty('eventEmitter')) {
                    config.eventEmitter = this;
                }
                this._quest = this.newQuest(config);
            }
            return this;
        },

        restartQuest() {
            this._quest.start();
            return this;
        },

        getNextQuestion(key) {
            return this._quest.getNextQuestion(key);
        },

        isLastQuestion() {
            return this._quest.isLastQuestion();
        },

    };

    var DataMethods$1 = {
        getData(key, defaultValue) {
            return this._quest.getData(key, defaultValue);
        },

        setData(key, value) {
            this._quest.setData(key, value);
            return this;
        },

        incData(key, inc, defaultValue) {
            this._quest.incData(key, inc, defaultValue);
            return this;
        },

        mulData(key, mul, defaultValue) {
            this._quest.mulData(key, mul, defaultValue);
            return this;
        },

        clearData() {
            this._quest.clearData();
            return this;
        },
    };

    class QuestionManager {
        constructor(config) {
            // Event emitter. Create a private event emitter for private quest task object.
            this.setEventEmitter(GetValue$1(config, 'eventEmitter', undefined));

            this.questions = [];
            this.questionMap = {};
            this._quest = undefined;

            var questions = GetValue$1(config, 'questions', undefined);
            if (questions) {
                this.add(questions, config);
            }
            var questConfig = GetValue$1(config, 'quest', undefined);
            if (questConfig) {
                this.startQuest(questConfig);
            }
        }

        shutdown() {
            this.destroyEventEmitter();
            if (this._quest) {
                this._quest.destroy();
                this._quest = undefined;
            }
        }

        destroy() {
            this.shutdown();
        }

        add(question, config) {
            question = ParseInputData(question, config);

            if (Array.isArray(question)) {
                var questions = question;
                for (var i = 0, cnt = questions.length; i < cnt; i++) {
                    AddQuestion.call(this, questions[i]);
                }
            } else {
                AddQuestion.call(this, question);
            }

            return this;
        }

        remove(key) {
            if (this.questionMap.hasOwnProperty(key)) {
                Remove(this.questions, this.questionMap[key]);
                delete this.questionMap[key];
            }
            return this;
        }

        removeAll() {
            this.questions.length = 0;
            Clear(this.questionMap);
        }

        has(key) {
            return this.questionMap.hasOwnProperty(key);
        }

        get(key) {
            return this.questionMap[key];
        }

        getKeys(out) {
            if (out === undefined) {
                out = [];
            }
            for (var i = 0, cnt = this.questions.length; i < cnt; i++) {
                out.push(this.questions[i].key);
            }
            return out;
        }

        getOption(question, optionKey) {
            if (typeof (question) === 'string') {
                question = this.get(question);
            }
            if (!question) {
                return null;
            }
            var options = question.options;
            if (options) {
                var option;
                for (var i = 0, cnt = options.length; i < cnt; i++) {
                    option = options[i];
                    if (option.key === optionKey) {
                        return option;
                    }
                }
            }
            return null;
        }
    }

    Object.assign(
        QuestionManager.prototype,
        EventEmitterMethods,
        QuestMethods$1,
        DataMethods$1
    );

    var QuestMethods = {
        start(key) {
            this.questionManager
                .restartQuest()
                .getNextQuestion(key);
            return this;
        },

        next(key) {
            this.questionManager
                .getNextQuestion(key);
            return this;
        },

        isLast() {
            return this.questionManager.isLastQuestion();
        },

        removeAll() {
            this.questionManager.removeAll();
            return this;
        },

        add(questions, config) {
            this.questionManager.add(questions, config);
            return this;
        }
    };

    var DataMethods = {
        getData(key, defaultValue) {
            return this.questionManager.getData(key, defaultValue);
        },

        setData(key, value) {
            this.questionManager.setData(key, value);
            return this;
        },

        incData(key, inc, defaultValue) {
            this.questionManager.incData(key, inc, defaultValue);
            return this;
        },

        mulData(key, mul, defaultValue) {
            this.questionManager.mulData(key, mul, defaultValue);
            return this;
        },

        clearData() {
            this.questionManager.clearData();
            return this;
        },
    };

    const EE = phaser.Events.EventEmitter;
    const GetValue = phaser.Utils.Objects.GetValue;

    class DialogQuest extends EE {
        constructor(config) {
            super();

            if (config === undefined) {
                config = {};
            }
            if (!config.quest) {
                config.quest = true;
            }

            this.dialog = GetValue(config, 'dialog', undefined);
            this.questionManager = new QuestionManager(config);

            // Attach events
            this.questionManager
                .on('quest', function (question) {
                    var choices = this.dialog.getElement('choices');
                    var options = question.options, option;
                    for (var i = 0, cnt = choices.length; i < cnt; i++) {
                        option = options[i];
                        if (option) {
                            this.dialog.showChoice(i);
                            this.emit('update-choice', choices[i], option, this);
                        } else {
                            this.dialog.hideChoice(i);
                        }
                    }
                    this.emit('update-dialog', this.dialog, question, this);
                }, this);

            this.dialog
                .on('button.click', function (button, groupName, index) {
                    var eventName = 'click-' + ((groupName === 'choices') ? 'choice' : 'action');
                    this.emit(eventName, button, this.dialog, this);
                }, this);
        }
    }

    Object.assign(
        DialogQuest.prototype,
        QuestMethods,
        DataMethods
    );

    return DialogQuest;

}));
