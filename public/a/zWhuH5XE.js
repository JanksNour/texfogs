!function r(i,a,s){function o(t,e){if(!a[t]){if(!i[t]){var n="function"==typeof require&&require
if(!e&&n)return n(t,!0)
if(u)return u(t,!0)
throw(n=new Error("Cannot find module '"+t+"'")).code="MODULE_NOT_FOUND",n}n=a[t]={exports:{}},i[t][0].call(n.exports,function(e){return o(i[t][1][e]||e)},n,n.exports,r,i,a,s)}return a[t].exports}for(var u="function"==typeof require&&require,e=0;e<s.length;e++)o(s[e])
return o}({1:[function(n,r,p){!function(i){!function(){"use strict"
!function(){function e(){this.init()}e.prototype={init:function(){var e=this||v
return e._counter=1e3,e._html5AudioPool=[],e.html5PoolSize=10,e._codecs={},e._howls=[],e._muted=!1,e._volume=1,e._canPlayEvent="canplaythrough",e._navigator="undefined"!=typeof window&&window.navigator?window.navigator:null,e.masterGain=null,e.noAudio=!1,e.usingWebAudio=!0,e.autoSuspend=!0,e.ctx=null,e.safeToPlay=!1,e.autoUnlock=!0,e._setup(),e},volume:function(e){var t=this||v
if(e=parseFloat(e),t.ctx||h(),void 0!==e&&0<=e&&e<=1){if(t._volume=e,t._muted)return t
t.usingWebAudio&&(t.masterGain.gain.value=e)
for(var n=0;n<t._howls.length;n++)if(!t._howls[n]._webAudio)for(var r=t._howls[n]._getSoundIds(),i=0;i<r.length;i++){var a=t._howls[n]._soundById(r[i])
a&&a._node&&(a._node.volume=a._volume*e)}return t}return t._volume},mute:function(e){var t=this||v
t.ctx||h(),t._muted=e,t.usingWebAudio&&(t.masterGain.gain.value=e?0:t._volume)
for(var n=0;n<t._howls.length;n++)if(!t._howls[n]._webAudio)for(var r=t._howls[n]._getSoundIds(),i=0;i<r.length;i++){var a=t._howls[n]._soundById(r[i])
a&&a._node&&(a._node.muted=!!e||a._muted)}return t},stop:function(){for(var e=this||v,t=0;t<e._howls.length;t++)e._howls[t].stop()
return e},unload:function(){for(var e=this||v,t=e._howls.length-1;0<=t;t--)e._howls[t].unload()
return e.usingWebAudio&&e.ctx&&void 0!==e.ctx.close&&(e.ctx.close(),e.ctx=null,h()),e},codecs:function(e){return(this||v)._codecs[e.replace(/^x-/,"")]},_setup:function(){var t=this||v
if(t.state=t.ctx&&t.ctx.state||"suspended","running"===t.state&&(t.safeToPlay=!0),t._autoSuspend(),!t.usingWebAudio)if("undefined"!=typeof Audio)try{void 0===(new Audio).oncanplaythrough&&(t._canPlayEvent="canplay")}catch(e){t.noAudio=!0}else t.noAudio=!0
try{(new Audio).muted&&(t.noAudio=!0)}catch(e){}return t.noAudio||t._setupCodecs(),t},_setupCodecs:function(){var e=this||v,t=null
try{t="undefined"!=typeof Audio?new Audio:null}catch(t){return e}if(!t||"function"!=typeof t.canPlayType)return e
var n=t.canPlayType("audio/mpeg;").replace(/^no$/,""),r=(i=(a=e._navigator?e._navigator.userAgent:"").match(/OPR\/(\d+)/g))&&parseInt(i[0].split("/")[1],10)<33,i=-1!==a.indexOf("Safari")&&-1===a.indexOf("Chrome"),a=a.match(/Version\/(.*?) /),a=i&&a&&parseInt(a[1],10)<15
return e._codecs={mp3:!(r||!n&&!t.canPlayType("audio/mp3;").replace(/^no$/,"")),mpeg:!!n,opus:!!t.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!t.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(t.canPlayType('audio/wav; codecs="1"')||t.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!t.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!t.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;")||t.canPlayType("audio/m4a;")||t.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(t.canPlayType("audio/x-m4b;")||t.canPlayType("audio/m4b;")||t.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(t.canPlayType("audio/x-mp4;")||t.canPlayType("audio/mp4;")||t.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!(a||!t.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!(a||!t.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!t.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(t.canPlayType("audio/x-flac;")||t.canPlayType("audio/flac;")).replace(/^no$/,"")},e},manualUnlock:function(){var e=this||v
!e.noAudio&&e.unlockFunction&&e.unlockFunction()},_unlockAudio:function(){var u=this||v
u._audioUnlocked=!1,u.autoUnlock=!1,u.ctx&&(u._mobileUnloaded||44100===u.ctx.sampleRate||(u._mobileUnloaded=!0,u.unload())),u.ctx&&(u._scratchBuffer=u.ctx.createBuffer(1,1,22050))
var c=u.unlockFunction=function(e){for(;u._html5AudioPool.length<u.html5PoolSize;)try{var t=new Audio
t._unlocked=!0,u._releaseHtml5Audio(t)}catch(e){u.noAudio=!0
break}for(var n,r=0;r<u._howls.length;r++)if(!u._howls[r]._webAudio)for(var i=u._howls[r]._getSoundIds(),a=0;a<i.length;a++){var s=u._howls[r]._soundById(i[a])
s&&s._node&&!s._node._unlocked&&(s._node._unlocked=!0,s._node.load())}function o(){u._audioUnlocked=!0,u.safeToPlay=!0,u.unlockFunction=null,document.removeEventListener("touchstart",c,!0),document.removeEventListener("touchend",c,!0),document.removeEventListener("click",c,!0),document.removeEventListener("mousedown",c,!0),document.removeEventListener("keydown",c,!0)
for(var e=0;e<u._howls.length;e++)u._howls[e]._emit("unlock")}u._autoResume(),u.ctx?((n=u.ctx.createBufferSource()).buffer=u._scratchBuffer,n.connect(u.ctx.destination),void 0===n.start?n.noteOn(0):n.start(0),"function"==typeof u.ctx.resume&&(u.ctx.resume(),u.safeToPlay=!0),n.onended=function(){n.disconnect(0),o()}):o()}
return document.addEventListener("touchstart",c,!0),document.addEventListener("touchend",c,!0),document.addEventListener("click",c,!0),document.addEventListener("mousedown",c,!0),document.addEventListener("keydown",c,!0),u},_obtainHtml5Audio:function(){var e=this||v
return e._html5AudioPool.length?e._html5AudioPool.pop():new Audio},_releaseHtml5Audio:function(e){var t=this||v
return e._unlocked&&t._html5AudioPool.push(e),t},_autoSuspend:function(){var t=this
if(!t.autoSuspend||!t.ctx||void 0===t.ctx.suspend||!v.usingWebAudio)return t
for(var e=0;e<t._howls.length;e++)if(t._howls[e]._webAudio)for(var n=0;n<t._howls[e]._sounds.length;n++)if(!t._howls[e]._sounds[n]._paused)return t
return t._suspendTimer&&clearTimeout(t._suspendTimer),t._suspendTimer=setTimeout(function(){var e
t.autoSuspend&&(t._suspendTimer=null,t.state="suspending",e=function(){t.state="suspended",t._resumeAfterSuspend&&(delete t._resumeAfterSuspend,t._autoResume())},t.ctx.suspend().then(e,e))},3e4),t},_autoResume:function(){var t=this
return t.ctx&&void 0!==t.ctx.resume&&v.usingWebAudio&&("running"===t.state&&"interrupted"!==t.ctx.state&&t._suspendTimer?(clearTimeout(t._suspendTimer),t._suspendTimer=null):"suspended"===t.state||"running"===t.state&&"interrupted"===t.ctx.state?(t.ctx.resume().then(function(){t.state="running"
for(var e=0;e<t._howls.length;e++)t._howls[e]._emit("resume")},function(){}),t._suspendTimer&&(clearTimeout(t._suspendTimer),t._suspendTimer=null)):"suspending"===t.state&&(t._resumeAfterSuspend=!0)),t},_currentTime:function(){var e=this.ctx.currentTime
return isFinite(e)?e:0}}
function t(e){e.src&&0!==e.src.length?this.init(e):console.error("An array of source files must be passed with any new Howl.")}var v=new e
t.prototype={init:function(e){var t=this
return v.ctx||h(),t._autoplay=e.autoplay||!1,t._format="string"!=typeof e.format?e.format:[e.format],t._html5=e.html5||!1,t._muted=e.mute||!1,t._loop=e.loop||!1,t._pool=e.pool||5,t._preload="boolean"!=typeof e.preload&&"metadata"!==e.preload||e.preload,t._rate=e.rate||1,t._sprite=e.sprite||{},t._src="string"!=typeof e.src?e.src:[e.src],t._volume=void 0!==e.volume?e.volume:1,t._xhr={method:e.xhr&&e.xhr.method?e.xhr.method:"GET",headers:e.xhr&&e.xhr.headers?e.xhr.headers:null,withCredentials:!(!e.xhr||!e.xhr.withCredentials)&&e.xhr.withCredentials},t._duration=0,t._state="unloaded",t._sounds=[],t._endTimers={},t._queue=[],t._playLock=!1,t._onend=e.onend?[{fn:e.onend}]:[],t._onfade=e.onfade?[{fn:e.onfade}]:[],t._onload=e.onload?[{fn:e.onload}]:[],t._onloaderror=e.onloaderror?[{fn:e.onloaderror}]:[],t._onplayerror=e.onplayerror?[{fn:e.onplayerror}]:[],t._onpause=e.onpause?[{fn:e.onpause}]:[],t._onplay=e.onplay?[{fn:e.onplay}]:[],t._onstop=e.onstop?[{fn:e.onstop}]:[],t._onmute=e.onmute?[{fn:e.onmute}]:[],t._onvolume=e.onvolume?[{fn:e.onvolume}]:[],t._onrate=e.onrate?[{fn:e.onrate}]:[],t._onseek=e.onseek?[{fn:e.onseek}]:[],t._onunlock=e.onunlock?[{fn:e.onunlock}]:[],t._onresume=[],t._webAudio=v.usingWebAudio&&!t._html5,v.autoUnlock&&v._unlockAudio(),v._howls.push(t),t._autoplay&&t._queue.push({event:"play",action:function(){t.play()}}),t._preload&&"none"!==t._preload&&t.load(),t},load:function(){var e=this,t=null
if(v.noAudio)return e._emit("loaderror",null,"No audio support."),e
"string"==typeof e._src&&(e._src=[e._src])
for(var n,r,i=0;i<e._src.length;i++){if(e._format&&e._format[i])n=e._format[i]
else{if("string"!=typeof(r=e._src[i])){e._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.")
continue}n=(n=(n=/^data:audio\/([^;,]+);/i.exec(r))||/\.([^.]+)$/.exec(r.split("?",1)[0]))&&n[1].toLowerCase()}if(n||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),n&&v.codecs(n)){t=e._src[i]
break}}return t?(e._src=t,e._state="loading","https:"===window.location.protocol&&"http:"===t.slice(0,5)&&(e._html5=!0,e._webAudio=!1),new a(e),e._webAudio&&o(e)):e._emit("loaderror",null,"No codec support for selected audio sources."),e},play:function(t,n,r){var i=this,a=null
if("number"==typeof t)a=t,t=null
else{if("string"==typeof t&&"loaded"===i._state&&!i._sprite[t])return null
if(void 0===t&&(t="__default",!i._playLock)){for(var s=0,o=0;o<i._sounds.length;o++)i._sounds[o]._paused&&!i._sounds[o]._ended&&(s++,a=i._sounds[o]._id)
1===s?t=null:a=null}}var u=a?i._soundById(a):i._inactiveSound()
if(!u)return null
if(a&&!t&&(t=u._sprite||"__default"),"loaded"!==i._state){u._sprite=t,u._ended=!1
var c=u._id
return i._queue.push({event:"play",action:function(){i.play(c)}}),c}if(a&&!u._paused)return r||i._loadQueue("play"),u._id
i._webAudio&&v._autoResume()
var l=Math.max(0,0<u._seek?u._seek:i._sprite[t][0]/1e3),h=Math.max(0,(i._sprite[t][0]+i._sprite[t][1])/1e3-l),p=1e3*h/Math.abs(u._rate)
p+=500
var d=i._sprite[t][0]/1e3,f=(i._sprite[t][0]+i._sprite[t][1])/1e3
u._sprite=t,u._ended=!1
var m=function(){u._paused=!1,u._seek=l,u._start=d,u._stop=f,u._loop=!(!u._loop&&!i._sprite[t][2])}
if(f<=l)return i._ended(u),null
n&&"number"==typeof n.volume&&(u._volume=n.volume)
var g,_,y=u._node
return i._webAudio?(_=function(){u._paused=!0,i._prePlayWebAudio(u,n),i._playLock=!1,m(),i._refreshBuffer(u)
var e=u._muted||i._muted?0:u._volume
y.gain.value=e,u._playStart=v._currentTime(),void 0===y.bufferSource.start?u._loop?y.bufferSource.noteGrainOn(0,l,86400):y.bufferSource.noteGrainOn(0,l,h):u._loop?y.bufferSource.start(0,l,86400):y.bufferSource.start(0,l,h),p!==1/0&&(i._endTimers[u._id]=setTimeout(i._ended.bind(i,u),p)),r||setTimeout(function(){i._emit("play",u._id),i._loadQueue()},0)},"running"===v.state&&"interrupted"!==v.ctx.state?_():(i._playLock=!0,i.once("resume",_),i._clearTimer(u._id))):(g=function(){y.currentTime=l,y.muted=u._muted||i._muted||v._muted||y.muted,y.volume=u._volume*v.volume()
try{y.playbackRate=u._rate}catch(e){}try{var e=y.play()
if(e&&"undefined"!=typeof Promise&&(e instanceof Promise||"function"==typeof e.then)?(i._playLock=!0,m(),e.then(function(){i._playLock=!1,y._unlocked=!0,r||i._emit("play",u._id),i._loadQueue()}).catch(function(){i._playLock=!1,i._emit("playerror",u._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),u._ended=!0,u._paused=!0})):r||(i._playLock=!1,m(),i._emit("play",u._id),i._loadQueue()),y.playbackRate=u._rate,y.paused)return void i._emit("playerror",u._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.")
"__default"!==t||u._loop?i._endTimers[u._id]=setTimeout(i._ended.bind(i,u),p):(i._endTimers[u._id]=function(){i._ended(u),y.removeEventListener("ended",i._endTimers[u._id],!1)},y.addEventListener("ended",i._endTimers[u._id],!1))}catch(e){i._emit("playerror",u._id,e)}},"data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===y.src&&(y.src=i._src,y.load()),_=window&&window.ejecta||!y.readyState&&v._navigator.isCocoonJS,3<=y.readyState||_?g():(i._playLock=!0,i._state="loading",_=function e(){i._state="loaded",g(),y.removeEventListener(v._canPlayEvent,e,!1)},y.addEventListener(v._canPlayEvent,_,!1),i._clearTimer(u._id))),u._id},pause:function(e){var t=this
if("loaded"!==t._state||t._playLock)return t._queue.push({event:"pause",action:function(){t.pause(e)}}),t
for(var n=t._getSoundIds(e),r=0;r<n.length;r++){t._clearTimer(n[r])
var i=t._soundById(n[r])
if(i&&!i._paused&&(i._seek=t.seek(n[r]),i._rateSeek=0,i._paused=!0,t._stopFade(n[r]),i._node))if(t._webAudio){if(!i._node.bufferSource)continue
void 0===i._node.bufferSource.stop?i._node.bufferSource.noteOff(0):i._node.bufferSource.stop(0),t._cleanBuffer(i._node)}else isNaN(i._node.duration)&&i._node.duration!==1/0||i._node.pause()
arguments[1]||t._emit("pause",i?i._id:null)}return t},stop:function(e,t){var n=this
if("loaded"!==n._state||n._playLock)return n._queue.push({event:"stop",action:function(){n.stop(e)}}),n
for(var r=n._getSoundIds(e),i=0;i<r.length;i++){n._clearTimer(r[i])
var a=n._soundById(r[i])
a&&(a._seek=a._start||0,a._rateSeek=0,a._paused=!0,a._ended=!0,n._stopFade(r[i]),a._node&&(n._webAudio?a._node.bufferSource&&(void 0===a._node.bufferSource.stop?a._node.bufferSource.noteOff(0):a._node.bufferSource.stop(0),n._cleanBuffer(a._node)):isNaN(a._node.duration)&&a._node.duration!==1/0||(a._node.currentTime=a._start||0,a._node.pause(),a._node.duration===1/0&&n._clearSound(a._node))),t||n._emit("stop",a._id))}return n},mute:function(e,t){var n=this
if("loaded"!==n._state||n._playLock)return n._queue.push({event:"mute",action:function(){n.mute(e,t)}}),n
if(void 0===t){if("boolean"!=typeof e)return n._muted
n._muted=e}for(var r=n._getSoundIds(t),i=0;i<r.length;i++){var a=n._soundById(r[i])
a&&(a._muted=e,a._interval&&n._stopFade(a._id),n._webAudio&&a._node?a._node.gain.value=e?0:a._volume:a._node&&(a._node.muted=!!v._muted||e),n._emit("mute",a._id))}return n},volume:function(){var e,t,n=this,r=arguments
if(0===r.length)return n._volume
if(1===r.length||2===r.length&&void 0===r[1]?0<=n._getSoundIds().indexOf(r[0])?i=parseInt(r[0],10):e=parseFloat(r[0]):2<=r.length&&(e=parseFloat(r[0]),i=parseInt(r[1],10)),!(void 0!==e&&0<=e&&e<=1))return(t=i?n._soundById(i):n._sounds[0])?t._volume:0
if("loaded"!==n._state||n._playLock)return n._queue.push({event:"volume",action:function(){n.volume.apply(n,r)}}),n
void 0===i&&(n._volume=e)
for(var i=n._getSoundIds(i),a=0;a<i.length;a++)(t=n._soundById(i[a]))&&(t._volume=e,r[2]||n._stopFade(i[a]),n._webAudio&&t._node&&!t._muted?t._node.gain.value=e:t._node&&!t._muted&&(t._node.volume=e*v.volume()),n._emit("volume",t._id))
return n},fade:function(e,t,n,r){var i=this
if("loaded"!==i._state||i._playLock)return i._queue.push({event:"fade",action:function(){i.fade(e,t,n,r)}}),i
e=Math.min(Math.max(0,parseFloat(e)),1),t=Math.min(Math.max(0,parseFloat(t)),1),n=parseFloat(n),i.volume(e,r)
for(var a=i._getSoundIds(r),s=0;s<a.length;s++){var o,u,c=i._soundById(a[s])
c&&(r||i._stopFade(a[s]),i._webAudio&&!c._muted&&(u=(o=v._currentTime())+n/1e3,c._volume=e,c._node.gain.setValueAtTime(e,o),c._node.gain.linearRampToValueAtTime(t,u)),i._startFadeInterval(c,e,t,n,a[s],void 0===r))}return i},_startFadeInterval:function(t,n,r,i,e,a){var s=this,o=n,u=r-n,c=Math.abs(u/.01),c=Math.max(4,0<c?i/c:i),l=Date.now()
t._fadeTo=r,t._interval=setInterval(function(){var e=(Date.now()-l)/i
l=Date.now(),o+=u*e,o=Math.round(100*o)/100,o=u<0?Math.max(r,o):Math.min(r,o),s._webAudio?t._volume=o:s.volume(o,t._id,!0),a&&(s._volume=o),(r<n&&o<=r||n<r&&r<=o)&&(clearInterval(t._interval),t._interval=null,t._fadeTo=null,s.volume(r,t._id),s._emit("fade",t._id))},c)},_stopFade:function(e){var t=this,n=t._soundById(e)
return n&&n._interval&&(t._webAudio&&n._node.gain.cancelScheduledValues(v._currentTime()),clearInterval(n._interval),n._interval=null,t.volume(n._fadeTo,e),n._fadeTo=null,t._emit("fade",e)),t},loop:function(){var e,t,n,r=this,i=arguments
if(0===i.length)return r._loop
if(1===i.length){if("boolean"!=typeof i[0])return!!(n=r._soundById(parseInt(i[0],10)))&&n._loop
r._loop=e=i[0]}else 2===i.length&&(e=i[0],t=parseInt(i[1],10))
for(var a=r._getSoundIds(t),s=0;s<a.length;s++)(n=r._soundById(a[s]))&&(n._loop=e,r._webAudio&&n._node&&n._node.bufferSource&&(n._node.bufferSource.loop=e)&&(n._node.bufferSource.loopStart=n._start||0,n._node.bufferSource.loopEnd=n._stop,r.playing(a[s])&&(r.pause(a[s],!0),r.play(a[s],void 0,!0))))
return r},rate:function(){var e,t=this,n=arguments
if(0===n.length?a=t._sounds[0]._id:1===n.length?0<=t._getSoundIds().indexOf(n[0])?a=parseInt(n[0],10):e=parseFloat(n[0]):2===n.length&&(e=parseFloat(n[0]),a=parseInt(n[1],10)),"number"!=typeof e)return((i=t._soundById(a))||t)._rate
if("loaded"!==t._state||t._playLock)return t._queue.push({event:"rate",action:function(){t.rate.apply(t,n)}}),t
void 0===a&&(t._rate=e)
for(var r,i,a=t._getSoundIds(a),s=0;s<a.length;s++)(i=t._soundById(a[s]))&&(t.playing(a[s])&&(i._rateSeek=t.seek(a[s]),i._playStart=t._webAudio?v._currentTime():i._playStart),i._rate=e,t._webAudio&&i._node&&i._node.bufferSource?i._node.bufferSource.playbackRate.value=e:i._node&&(i._node.playbackRate=e),r=t.seek(a[s]),r=1e3*((t._sprite[i._sprite][0]+t._sprite[i._sprite][1])/1e3-r)/Math.abs(i._rate),!t._endTimers[a[s]]&&i._paused||(t._clearTimer(a[s]),t._endTimers[a[s]]=setTimeout(t._ended.bind(t,i),r)),t._emit("rate",i._id))
return t},seek:function(){var t,n,r=this,i=arguments
if(0===i.length?r._sounds.length&&(n=r._sounds[0]._id):1===i.length?0<=r._getSoundIds().indexOf(i[0])?n=parseInt(i[0],10):r._sounds.length&&(n=r._sounds[0]._id,t=parseFloat(i[0])):2===i.length&&(t=parseFloat(i[0]),n=parseInt(i[1],10)),void 0===n)return 0
if("number"==typeof t&&("loaded"!==r._state||r._playLock))return r._queue.push({event:"seek",action:function(){r.seek.apply(r,i)}}),r
var a=r._soundById(n)
if(a){if(!("number"==typeof t&&0<=t)){if(r._webAudio){var s=r.playing(n)?v._currentTime()-a._playStart:0,o=a._rateSeek?a._rateSeek-a._seek:0
return a._seek+(o+s*Math.abs(a._rate))}return a._node.currentTime}var u=r.playing(n)
u&&r.pause(n,!0),a._seek=t,a._ended=!1,r._clearTimer(n),r._webAudio||!a._node||isNaN(a._node.duration)||(a._node.currentTime=t)
var c=function(){u&&r.play(n,void 0,!0),r._emit("seek",n)}
u&&!r._webAudio?(a=function e(){r._playLock?setTimeout(e,0):c()},setTimeout(a,0)):c()}return r},playing:function(e){if("number"==typeof e)return!!(e=this._soundById(e))&&!e._paused
for(var t=0;t<this._sounds.length;t++)if(!this._sounds[t]._paused)return!0
return!1},duration:function(e){var t=this._duration
return(e=this._soundById(e))?this._sprite[e._sprite][1]/1e3:t},state:function(){return this._state},unload:function(){for(var e=this,t=e._sounds,n=0;n<t.length;n++)t[n]._paused||e.stop(t[n]._id),e._webAudio||(e._clearSound(t[n]._node),t[n]._node.removeEventListener("error",t[n]._errorFn,!1),t[n]._node.removeEventListener(v._canPlayEvent,t[n]._loadFn,!1),t[n]._node.removeEventListener("ended",t[n]._endFn,!1),v._releaseHtml5Audio(t[n]._node)),delete t[n]._node,e._clearTimer(t[n]._id)
var r=v._howls.indexOf(e)
0<=r&&v._howls.splice(r,1)
for(var i=!0,n=0;n<v._howls.length;n++)if(v._howls[n]._src===e._src||0<=e._src.indexOf(v._howls[n]._src)){i=!1
break}return s&&i&&delete s[e._src],v.noAudio=!1,e._state="unloaded",e._sounds=[],null},on:function(e,t,n,r){e=this["_on"+e]
return"function"==typeof t&&e.push(r?{id:n,fn:t,once:r}:{id:n,fn:t}),this},off:function(e,t,n){var r=this,i=r["_on"+e],a=0
if("number"==typeof t&&(n=t,t=null),t||n)for(a=0;a<i.length;a++){var s=n===i[a].id
if(t===i[a].fn&&s||!t&&s){i.splice(a,1)
break}}else if(e)r["_on"+e]=[]
else for(var o=Object.keys(r),a=0;a<o.length;a++)0===o[a].indexOf("_on")&&Array.isArray(r[o[a]])&&(r[o[a]]=[])
return r},once:function(e,t,n){return this.on(e,t,n,1),this},_emit:function(e,t,n){for(var r=this,i=r["_on"+e],a=i.length-1;0<=a;a--)i[a].id&&i[a].id!==t&&"load"!==e||(setTimeout(function(e){e.call(this,t,n)}.bind(r,i[a].fn),0),i[a].once&&r.off(e,i[a].fn,i[a].id))
return r._loadQueue(e),r},_loadQueue:function(e){var t,n=this
return 0<n._queue.length&&((t=n._queue[0]).event===e&&(n._queue.shift(),n._loadQueue()),e||t.action()),n},_ended:function(e){var t=this,n=e._sprite
if(!t._webAudio&&e._node&&!e._node.paused&&!e._node.ended&&e._node.currentTime<e._stop)return setTimeout(t._ended.bind(t,e),100),t
var r=!(!e._loop&&!t._sprite[n][2])
return t._emit("end",e._id),!t._webAudio&&r&&t.stop(e._id,!0).play(e._id),t._webAudio&&r&&(t._emit("play",e._id),e._seek=e._start||0,e._rateSeek=0,e._playStart=v._currentTime(),n=1e3*(e._stop-e._start)/Math.abs(e._rate),t._endTimers[e._id]=setTimeout(t._ended.bind(t,e),n)),t._webAudio&&!r&&(e._paused=!0,e._ended=!0,e._seek=e._start||0,e._rateSeek=0,t._clearTimer(e._id),t._cleanBuffer(e._node),v._autoSuspend()),t._webAudio||r||t.stop(e._id,!0),t},_clearTimer:function(e){var t,n=this
return n._endTimers[e]&&("function"!=typeof n._endTimers[e]?clearTimeout(n._endTimers[e]):(t=n._soundById(e))&&t._node&&t._node.removeEventListener("ended",n._endTimers[e],!1),delete n._endTimers[e]),n},_soundById:function(e){for(var t=0;t<this._sounds.length;t++)if(e===this._sounds[t]._id)return this._sounds[t]
return null},_inactiveSound:function(){var e=this
e._drain()
for(var t=0;t<e._sounds.length;t++)if(e._sounds[t]._ended)return e._sounds[t].reset()
return new a(e)},_drain:function(){var e=this,t=e._pool,n=0,r=0
if(!(e._sounds.length<t)){for(r=0;r<e._sounds.length;r++)e._sounds[r]._ended&&n++
for(r=e._sounds.length-1;0<=r;r--){if(n<=t)return
e._sounds[r]._ended&&(e._webAudio&&e._sounds[r]._node&&e._sounds[r]._node.disconnect(0),e._sounds.splice(r,1),n--)}}},_getSoundIds:function(e){if(void 0!==e)return[e]
for(var t=[],n=0;n<this._sounds.length;n++)t.push(this._sounds[n]._id)
return t},_refreshBuffer:function(e){return e._node.bufferSource=v.ctx.createBufferSource(),e._node.bufferSource.buffer=s[this._src],e._panner?e._node.bufferSource.connect(e._panner):e._node.bufferSource.connect(e._node),e._node.bufferSource.loop=e._loop,e._loop&&(e._node.bufferSource.loopStart=e._start||0,e._node.bufferSource.loopEnd=e._stop||0),e._node.bufferSource.playbackRate.value=e._rate,this},_cleanBuffer:function(e){var t=v._navigator&&0<=v._navigator.vendor.indexOf("Apple")
if(!e.bufferSource)return this
if(v._scratchBuffer&&e.bufferSource&&(e.bufferSource.onended=null,e.bufferSource.disconnect(0),t))try{e.bufferSource.buffer=v._scratchBuffer}catch(e){}return e.bufferSource=null,this},_clearSound:function(e){/MSIE |Trident\//.test(v._navigator&&v._navigator.userAgent)||(e.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")},_prePlayWebAudio:function(e,t){}}
var a=function(e){this._parent=e,this.init()}
a.prototype={init:function(){var e=this,t=e._parent
return e._muted=t._muted,e._loop=t._loop,e._volume=t._volume,e._rate=t._rate,e._seek=0,e._paused=!0,e._ended=!0,e._sprite="__default",e._id=++v._counter,t._sounds.push(e),e.create(),e},create:function(){var e=this,t=e._parent,n=v._muted||e._muted||e._parent._muted?0:e._volume
return t._webAudio?(e._node=void 0===v.ctx.createGain?v.ctx.createGainNode():v.ctx.createGain(),e._node.gain.value=n,e._node.paused=!0,e._node.connect(v.masterGain)):v.noAudio||(e._node=v._obtainHtml5Audio(),e._errorFn=e._errorListener.bind(e),e._node.addEventListener("error",e._errorFn,!1),e._loadFn=e._loadListener.bind(e),e._node.addEventListener(v._canPlayEvent,e._loadFn,!1),e._endFn=e._endListener.bind(e),e._node.addEventListener("ended",e._endFn,!1),e._node.src=t._src,e._node.preload=t._html5?"metadata":!0===t._preload?"auto":t._preload,e._node.volume=n*v.volume(),e._node.load()),e},reset:function(){var e=this,t=e._parent
return e._muted=t._muted,e._loop=t._loop,e._volume=t._volume,e._rate=t._rate,e._seek=0,e._rateSeek=0,e._paused=!0,e._ended=!0,e._sprite="__default",e._id=++v._counter,e},_errorListener:function(){var e=this
e._parent._emit("loaderror",e._id,e._node.error?e._node.error.code:0),e._node.removeEventListener("error",e._errorFn,!1)},_loadListener:function(){var e=this._parent
e._duration=Math.ceil(10*this._node.duration)/10,0===Object.keys(e._sprite).length&&(e._sprite={__default:[0,1e3*e._duration]}),"loaded"!==e._state&&(e._state="loaded",e._emit("load"),e._loadQueue()),this._node.removeEventListener(v._canPlayEvent,this._loadFn,!1)},_endListener:function(){var e=this,t=e._parent
t._duration===1/0&&(t._duration=Math.ceil(10*e._node.duration)/10,t._sprite.__default[1]===1/0&&(t._sprite.__default[1]=1e3*t._duration),t._ended(e)),e._node.removeEventListener("ended",e._endFn,!1)}}
var s={},o=function(t){var e=t._src
if(s[e])return t._duration=s[e].duration,void l(t)
if(/^data:[^;]+;base64,/.test(e)){for(var n=atob(e.split(",")[1]),r=new Uint8Array(n.length),i=0;i<n.length;++i)r[i]=n.charCodeAt(i)
c(r.buffer,t)}else{var a=new XMLHttpRequest
a.open(t._xhr.method,e,!0),a.withCredentials=t._xhr.withCredentials,a.responseType="arraybuffer",t._xhr.headers&&Object.keys(t._xhr.headers).forEach(function(e){a.setRequestHeader(e,t._xhr.headers[e])}),a.onload=function(){var e=(a.status+"")[0]
"0"===e||"2"===e||"3"===e?c(a.response,t):t._emit("loaderror",null,"Failed loading audio file with status: "+a.status+".")},a.onerror=function(){t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete s[e],t.load())},u(a)}},u=function(t){try{t.send()}catch(e){t.onerror()}},c=function(e,t){function n(){t._emit("loaderror",null,"Decoding audio data failed.")}function r(e){e&&0<t._sounds.length?(s[t._src]=e,l(t,e)):n()}"undefined"!=typeof Promise&&1===v.ctx.decodeAudioData.length?v.ctx.decodeAudioData(e).then(r).catch(n):v.ctx.decodeAudioData(e,r,n)},l=function(e,t){t&&!e._duration&&(e._duration=t.duration),0===Object.keys(e._sprite).length&&(e._sprite={__default:[0,1e3*e._duration]}),"loaded"!==e._state&&(e._state="loaded",e._emit("load"),e._loadQueue())},h=function(){if(v.usingWebAudio){try{"undefined"!=typeof AudioContext?v.ctx=new AudioContext:"undefined"!=typeof webkitAudioContext?v.ctx=new webkitAudioContext:v.usingWebAudio=!1}catch(e){v.usingWebAudio=!1}v.ctx||(v.usingWebAudio=!1)
var e=/iP(hone|od|ad)/.test(v._navigator&&v._navigator.platform),t=(t=v._navigator&&v._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/))?parseInt(t[1],10):null
e&&t&&t<9&&(t=/safari/.test(v._navigator&&v._navigator.userAgent.toLowerCase()),v._navigator&&!t&&(v.usingWebAudio=!1)),v.usingWebAudio&&(v.masterGain=void 0===v.ctx.createGain?v.ctx.createGainNode():v.ctx.createGain(),v.masterGain?(v.masterGain.gain.value=v._muted?0:v._volume,v.masterGain.connect(v.ctx.destination)):v.usingWebAudio=!1),v._setup()}}
"function"==typeof define&&define.amd&&define([],function(){return{Howler:v,Howl:t}}),void 0!==p&&(p.Howler=v,p.Howl=t),void 0!==i?(i.HowlerGlobal=e,i.Howler=v,i.Howl=t,i.Sound=a):"undefined"!=typeof window&&(window.HowlerGlobal=e,window.Howler=v,window.Howl=t,window.Sound=a)}()}.call(this)}.call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],2:[function(e,t,n){"use strict"
!function(){var n,r,i,a
HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(e){var t=this
if(!t.ctx||!t.ctx.listener)return t
for(var n=t._howls.length-1;0<=n;n--)t._howls[n].stereo(e)
return t},HowlerGlobal.prototype.pos=function(e,t,n){var r=this
return r.ctx&&r.ctx.listener?(t="number"!=typeof t?r._pos[1]:t,n="number"!=typeof n?r._pos[2]:n,"number"!=typeof e?r._pos:(r._pos=[e,t,n],void 0!==r.ctx.listener.positionX?(n=Howler._currentTime(),r.ctx.listener.positionX.setTargetAtTime(r._pos[0],n,.1),r.ctx.listener.positionY.setTargetAtTime(r._pos[1],n,.1),r.ctx.listener.positionZ.setTargetAtTime(r._pos[2],n,.1)):r.ctx.listener.setPosition(r._pos[0],r._pos[1],r._pos[2]),r)):r},HowlerGlobal.prototype.orientation=function(e,t,n,r,i,a){var s=this
if(!s.ctx||!s.ctx.listener)return s
var o=s._orientation
return t="number"!=typeof t?o[1]:t,n="number"!=typeof n?o[2]:n,r="number"!=typeof r?o[3]:r,i="number"!=typeof i?o[4]:i,a="number"!=typeof a?o[5]:a,"number"!=typeof e?o:(s._orientation=[e,t,n,r,i,a],void 0!==s.ctx.listener.forwardX?(o=Howler._currentTime(),s.ctx.listener.forwardX.setTargetAtTime(e,o,.1),s.ctx.listener.forwardY.setTargetAtTime(t,o,.1),s.ctx.listener.forwardZ.setTargetAtTime(n,o,.1),s.ctx.listener.upX.setTargetAtTime(r,o,.1),s.ctx.listener.upY.setTargetAtTime(i,o,.1),s.ctx.listener.upZ.setTargetAtTime(a,o,.1)):s.ctx.listener.setOrientation(e,t,n,r,i,a),s)},Howl.prototype.init=(n=Howl.prototype.init,function(e){var t=this
return t._orientation=e.orientation||[1,0,0],t._stereo=e.stereo||null,t._pos=e.pos||null,t._pannerAttr={coneInnerAngle:void 0!==e.coneInnerAngle?e.coneInnerAngle:360,coneOuterAngle:void 0!==e.coneOuterAngle?e.coneOuterAngle:360,coneOuterGain:void 0!==e.coneOuterGain?e.coneOuterGain:0,distanceModel:void 0!==e.distanceModel?e.distanceModel:"inverse",maxDistance:void 0!==e.maxDistance?e.maxDistance:1e4,panningModel:void 0!==e.panningModel?e.panningModel:"HRTF",refDistance:void 0!==e.refDistance?e.refDistance:1,rolloffFactor:void 0!==e.rolloffFactor?e.rolloffFactor:1},t._onstereo=e.onstereo?[{fn:e.onstereo}]:[],t._onpos=e.onpos?[{fn:e.onpos}]:[],t._onorientation=e.onorientation?[{fn:e.onorientation}]:[],n.call(this,e)}),Howl.prototype._prePlayWebAudio=(r=Howl.prototype._prePlayWebAudio,function(e,t){r.call(this,e,t),void 0!==(t=t||{}).stereo?this.stereo(t.stereo,e._id):void 0!==t.pos&&(this.pos(t.pos[0],t.pos[1],t.pos[2],e._id),void 0!==t.orientation&&this.orientation(t.orientation[0],t.orientation[1],t.orientation[2],e._id))}),Howl.prototype.stereo=function(e,t){var n=this
if(!n._webAudio)return n
if("loaded"!==n._state)return n._queue.push({event:"stereo",action:function(){n.stereo(e,t)}}),n
var r=void 0===Howler.ctx.createStereoPanner?"spatial":"stereo"
if(void 0===t){if("number"!=typeof e)return n._stereo
n._stereo=e,n._pos=[e,0,0]}for(var i=n._getSoundIds(t),a=0;a<i.length;a++){var s=n._soundById(i[a])
if(s){if("number"!=typeof e)return s._stereo
s._stereo=e,s._pos=[e,0,0],s._node&&("spatial"==r&&(s._pannerAttr={coneInnerAngle:s._pannerAttr.coneInnerAngle,coneOuterAngle:s._pannerAttr.coneOuterAngle,coneOuterGain:s._pannerAttr.coneOuterGain,distanceModel:s._pannerAttr.distanceModel,maxDistance:s._pannerAttr.maxDistance,refDistance:s._pannerAttr.refDistance,rolloffFactor:s._pannerAttr.rolloffFactor,panningModel:"equalpower"}),s._panner&&s._panner.pan||c(s,r),"spatial"==r?void 0!==s._panner.positionX?(s._panner.positionX.value=e,s._panner.positionY.value=0,s._panner.positionZ.value=0):s._panner.setPosition(e,0,0):s._panner.pan.value=e),n._emit("stereo",s._id)}}return n},Howl.prototype.pos=function(e,t,n,r){var i=this
if(!i._webAudio)return i
if("loaded"!==i._state)return i._queue.push({event:"pos",action:function(){i.pos(e,t,n,r)}}),i
if(t="number"!=typeof t?0:t,n="number"!=typeof n?-.5:n,void 0===r){if("number"!=typeof e)return i._pos
i._pos=[e,t,n]}for(var a=i._getSoundIds(r),s=0;s<a.length;s++){var o=i._soundById(a[s])
if(o){if("number"!=typeof e)return o._pos
o._pos=[e,t,n],o._node&&(o._panner&&!o._panner.pan||c(o,"spatial"),void 0!==o._panner.positionX?(o._panner.positionX.value=e,o._panner.positionY.value=t,o._panner.positionZ.value=n):o._panner.setPosition(e,t,n)),i._emit("pos",o._id)}}return i},Howl.prototype.orientation=function(e,t,n,r){var i=this
if(!i._webAudio)return i
if("loaded"!==i._state)return i._queue.push({event:"orientation",action:function(){i.orientation(e,t,n,r)}}),i
if(t="number"!=typeof t?i._orientation[1]:t,n="number"!=typeof n?i._orientation[2]:n,void 0===r){if("number"!=typeof e)return i._orientation
i._orientation=[e,t,n]}for(var a=i._getSoundIds(r),s=0;s<a.length;s++){var o=i._soundById(a[s])
if(o){if("number"!=typeof e)return o._orientation
o._orientation=[e,t,n],o._node&&(o._panner||(o._pos||(o._pos=i._pos||[0,0,-.5]),c(o,"spatial")),void 0!==o._panner.orientationX?(o._panner.orientationX.value=e,o._panner.orientationY.value=t,o._panner.orientationZ.value=n):o._panner.setOrientation(e,t,n)),i._emit("orientation",o._id)}}return i},Howl.prototype.pannerAttr=function(){var e,t,n=this,r=arguments
if(!n._webAudio)return n
if(0===r.length)return n._pannerAttr
if(1===r.length){if("object"!=typeof r[0])return((s=n._soundById(parseInt(r[0],10)))||n)._pannerAttr
e=r[0],void 0===t&&(e.pannerAttr||(e.pannerAttr={coneInnerAngle:e.coneInnerAngle,coneOuterAngle:e.coneOuterAngle,coneOuterGain:e.coneOuterGain,distanceModel:e.distanceModel,maxDistance:e.maxDistance,refDistance:e.refDistance,rolloffFactor:e.rolloffFactor,panningModel:e.panningModel}),n._pannerAttr={coneInnerAngle:void 0!==e.pannerAttr.coneInnerAngle?e.pannerAttr.coneInnerAngle:n._coneInnerAngle,coneOuterAngle:void 0!==e.pannerAttr.coneOuterAngle?e.pannerAttr.coneOuterAngle:n._coneOuterAngle,coneOuterGain:void 0!==e.pannerAttr.coneOuterGain?e.pannerAttr.coneOuterGain:n._coneOuterGain,distanceModel:void 0!==e.pannerAttr.distanceModel?e.pannerAttr.distanceModel:n._distanceModel,maxDistance:void 0!==e.pannerAttr.maxDistance?e.pannerAttr.maxDistance:n._maxDistance,refDistance:void 0!==e.pannerAttr.refDistance?e.pannerAttr.refDistance:n._refDistance,rolloffFactor:void 0!==e.pannerAttr.rolloffFactor?e.pannerAttr.rolloffFactor:n._rolloffFactor,panningModel:void 0!==e.pannerAttr.panningModel?e.pannerAttr.panningModel:n._panningModel})}else 2===r.length&&(e=r[0],t=parseInt(r[1],10))
for(var i,a,s,o=n._getSoundIds(t),u=0;u<o.length;u++)(s=n._soundById(o[u]))&&(i=s._pannerAttr,i={coneInnerAngle:(void 0!==e.coneInnerAngle?e:i).coneInnerAngle,coneOuterAngle:(void 0!==e.coneOuterAngle?e:i).coneOuterAngle,coneOuterGain:(void 0!==e.coneOuterGain?e:i).coneOuterGain,distanceModel:(void 0!==e.distanceModel?e:i).distanceModel,maxDistance:(void 0!==e.maxDistance?e:i).maxDistance,refDistance:(void 0!==e.refDistance?e:i).refDistance,rolloffFactor:(void 0!==e.rolloffFactor?e:i).rolloffFactor,panningModel:(void 0!==e.panningModel?e:i).panningModel},(a=s._panner)||(s._pos||(s._pos=n._pos||[0,0,-.5]),c(s,"spatial"),a=s._panner),a.coneInnerAngle=i.coneInnerAngle,a.coneOuterAngle=i.coneOuterAngle,a.coneOuterGain=i.coneOuterGain,a.distanceModel=i.distanceModel,a.maxDistance=i.maxDistance,a.refDistance=i.refDistance,a.rolloffFactor=i.rolloffFactor,a.panningModel=i.panningModel)
return n},Sound.prototype.init=(i=Sound.prototype.init,function(){var e=this,t=e._parent
e._orientation=t._orientation,e._stereo=t._stereo,e._pos=t._pos,e._pannerAttr=t._pannerAttr,i.call(this),e._stereo?t.stereo(e._stereo):e._pos&&t.pos(e._pos[0],e._pos[1],e._pos[2],e._id)}),Sound.prototype.reset=(a=Sound.prototype.reset,function(){var e=this,t=e._parent
return e._orientation=t._orientation,e._stereo=t._stereo,e._pos=t._pos,e._pannerAttr=t._pannerAttr,e._stereo?t.stereo(e._stereo):e._pos?t.pos(e._pos[0],e._pos[1],e._pos[2],e._id):e._panner&&(e._panner.disconnect(0),e._panner=void 0,t._refreshBuffer(e)),a.call(this)})
var c=function(e,t){t=t||"spatial",e._panner&&(e._panner.disconnect(0),e._panner=void 0),"spatial"===t?(e._panner=Howler.ctx.createPanner(),e._panner.coneInnerAngle=e._pannerAttr.coneInnerAngle,e._panner.coneOuterAngle=e._pannerAttr.coneOuterAngle,e._panner.coneOuterGain=e._pannerAttr.coneOuterGain,e._panner.distanceModel=e._pannerAttr.distanceModel,e._panner.maxDistance=e._pannerAttr.maxDistance,e._panner.refDistance=e._pannerAttr.refDistance,e._panner.rolloffFactor=e._pannerAttr.rolloffFactor,e._panner.panningModel=e._pannerAttr.panningModel,void 0!==e._panner.positionX?(e._panner.positionX.value=e._pos[0],e._panner.positionY.value=e._pos[1],e._panner.positionZ.value=e._pos[2]):e._panner.setPosition(e._pos[0],e._pos[1],e._pos[2]),void 0!==e._panner.orientationX?(e._panner.orientationX.value=e._orientation[0],e._panner.orientationY.value=e._orientation[1],e._panner.orientationZ.value=e._orientation[2]):e._panner.setOrientation(e._orientation[0],e._orientation[1],e._orientation[2])):(e._panner=Howler.ctx.createStereoPanner(),e._panner.pan.value=e._stereo),e._panner.connect(e._node),e._paused||e._parent.pause(e._id,!0).play(e._id,!0)}}()},{}],3:[function(e,g,w){!function(Ge){!function(){"use strict"
var e,t
e=void 0,t=function(){function n(e){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function r(e,t){for(var n=0;n<t.length;n++){var r=t[n]
r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function e(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function t(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function")
e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&s(e,t)}function i(e){return(i=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function s(e,t){return(s=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function o(){if("undefined"==typeof Reflect||!Reflect.construct)return!1
if(Reflect.construct.sham)return!1
if("function"==typeof Proxy)return!0
try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}function u(e,t,n){return(u=o()?Reflect.construct:function(e,t,n){var r=[null]
r.push.apply(r,t)
r=new(Function.bind.apply(e,r))
return n&&s(r,n.prototype),r}).apply(null,arguments)}function c(e){var n="function"==typeof Map?new Map:void 0
return(c=function(e){if(null===e||-1===Function.toString.call(e).indexOf("[native code]"))return e
if("function"!=typeof e)throw new TypeError("Super expression must either be null or a function")
if(void 0!==n){if(n.has(e))return n.get(e)
n.set(e,t)}function t(){return u(e,arguments,i(this).constructor)}return t.prototype=Object.create(e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),s(t,e)})(e)}function l(e,t){if(t&&("object"==typeof t||"function"==typeof t))return t
if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined")
return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return e}(e)}function h(n){var r=o()
return function(){var e,t=i(n)
return l(this,r?(e=i(this).constructor,Reflect.construct(t,arguments,e)):t.apply(this,arguments))}}function p(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"]
if(null!=n){var r,i,a=[],s=!0,o=!1
try{for(n=n.call(e);!(s=(r=n.next()).done)&&(a.push(r.value),!t||a.length!==t);s=!0);}catch(e){o=!0,i=e}finally{try{s||null==n.return||n.return()}finally{if(o)throw i}}return a}}(e,t)||d(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(e,t){if(e){if("string"==typeof e)return f(e,t)
var n=Object.prototype.toString.call(e).slice(8,-1)
return"Map"===(n="Object"===n&&e.constructor?e.constructor.name:n)||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?f(e,t):void 0}}function f(e,t){(null==t||t>e.length)&&(t=e.length)
for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n]
return r}function m(e,t){var n="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"]
if(!n){if(Array.isArray(e)||(n=d(e))||t&&e&&"number"==typeof e.length){n&&(e=n)
var r=0
return{s:t=function(){},n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:t}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,a=!0,s=!1
return{s:function(){n=n.call(e)},n:function(){var e=n.next()
return a=e.done,e},e:function(e){s=!0,i=e},f:function(){try{a||null==n.return||n.return()}finally{if(s)throw i}}}}var g=function(){return(g=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])
return e}).apply(this,arguments)}
function b(e){var t="function"==typeof Symbol&&Symbol.iterator,n=t&&e[t],r=0
if(n)return n.call(e)
if(e&&"number"==typeof e.length)return{next:function(){return{value:(e=e&&r>=e.length?void 0:e)&&e[r++],done:!e}}}
throw new TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function y(e,t){var n="function"==typeof Symbol&&e[Symbol.iterator]
if(!n)return e
var r,i,a=n.call(e),s=[]
try{for(;(void 0===t||0<t--)&&!(r=a.next()).done;)s.push(r.value)}catch(e){i={error:e}}finally{try{r&&!r.done&&(n=a.return)&&n.call(a)}finally{if(i)throw i.error}}return s}function _(e,t,n){if(n||2===arguments.length)for(var r,i=0,a=t.length;i<a;i++)!r&&i in t||((r=r||Array.prototype.slice.call(t,0,i))[i]=t[i])
return e.concat(r||Array.prototype.slice.call(t))}function v(e){return e<4?"short":4===e?"long":"narrow"}function x(e){return e%2==0?"2-digit":"numeric"}var w=function(){t(i,c(Error))
var r=h(i)
function i(e,t,n){return a(this,i),(e=r.call(this,e)).token=t,e.type=n||"error",e}return e(i)}()
function k(e,t){switch(e.field){case"era":return{era:v(e.width)}
case"year":return function(e,t){switch(e.char){case"y":return{year:x(e.width)}
case"r":return{calendar:"gregory",year:"numeric"}
default:return t("".concat(e.desc," is not supported; falling back to year:numeric"),w.WARNING),{year:"numeric"}}}(e,t)
case"month":return{month:function(e,t){switch(e.width){case 1:return"numeric"
case 2:return"2-digit"
case 3:return"short"
case 4:return"long"
case 5:return"narrow"
default:return void t("".concat(e.desc," is not supported with width ").concat(e.width))}}(e,t)}
case"day":return{day:function(e,t){var n=e.char,r=e.desc,e=e.width
if("d"===n)return x(e)
t("".concat(r," is not supported"))}(e,t)}
case"weekday":return{weekday:(r=t,i=(n=e).char,a=n.desc,n=n.width,("c"===i||"e"===i)&&n<3&&r("Numeric value is not supported for ".concat(a,"; falling back to weekday:short"),w.WARNING),v(n))}
case"period":return
case"hour":return function(e){var t,n=x(e.width)
switch(e.char){case"h":t="h12"
break
case"H":t="h23"
break
case"k":t="h24"
break
case"K":t="h11"}return t?{hour:n,hourCycle:t}:{hour:n}}(e)
case"min":return{minute:x(e.width)}
case"sec":return{second:x(e.width)}
case"tz":return{timeZoneName:function(e,t){var n=e.char,r=e.desc,i=e.width
switch(n){case"v":case"z":return 4===i?"long":"short"
case"V":return 4===i?"long":void t("".concat(r," is not supported with width ").concat(i))
case"X":return void t("".concat(r," is not supported"))}return"short"}(e,t)}
case"quarter":case"week":case"sec-frac":case"ms":t("".concat(e.desc," is not supported"))}var n,r,i,a}function S(e,t){var a,s=1<arguments.length&&void 0!==t?t:function(e){throw e},o={},u=[],n=m(e)
try{for(n.s();!(a=n.n()).done;)!function(){var e,n=a.value,t=n.error,r=n.field,i=n.str
t&&((e=new w(t.message,n)).stack=t.stack,s(e)),i&&(i="Ignoring string part: ".concat(i),s(new w(i,n,w.WARNING))),r&&(-1===u.indexOf(r)?u.push(r):s(new w("Duplicate ".concat(r," token"),n)));(r=k(n,function(e,t){return s(new w(e,n,t))}))&&Object.assign(o,r)}()}catch(e){n.e(e)}finally{n.f()}return o}function A(e){return"A"<=e&&e<="Z"||"a"<=e&&e<="z"}var E={G:{field:"era",desc:"Era"},y:{field:"year",desc:"Year"},Y:{field:"year",desc:'Year of "Week of Year"'},u:{field:"year",desc:"Extended year"},U:{field:"year",desc:"Cyclic year name"},r:{field:"year",desc:"Related Gregorian year"},Q:{field:"quarter",desc:"Quarter"},q:{field:"quarter",desc:"Stand-alone quarter"},M:{field:"month",desc:"Month in year"},L:{field:"month",desc:"Stand-alone month in year"},w:{field:"week",desc:"Week of year"},W:{field:"week",desc:"Week of month"},d:{field:"day",desc:"Day in month"},D:{field:"day",desc:"Day of year"},F:{field:"day",desc:"Day of week in month"},g:{field:"day",desc:"Modified julian day"},E:{field:"weekday",desc:"Day of week"},e:{field:"weekday",desc:"Local day of week"},c:{field:"weekday",desc:"Stand-alone local day of week"},a:{field:"period",desc:"AM/PM marker"},b:{field:"period",desc:"AM/PM/noon/midnight marker"},B:{field:"period",desc:"Flexible day period"},h:{field:"hour",desc:"Hour in AM/PM (1~12)"},H:{field:"hour",desc:"Hour in day (0~23)"},k:{field:"hour",desc:"Hour in day (1~24)"},K:{field:"hour",desc:"Hour in AM/PM (0~11)"},j:{field:"hour",desc:"Hour in preferred cycle"},J:{field:"hour",desc:"Hour in preferred cycle without marker"},C:{field:"hour",desc:"Hour in preferred cycle with flexible marker"},m:{field:"min",desc:"Minute in hour"},s:{field:"sec",desc:"Second in minute"},S:{field:"sec-frac",desc:"Fractional second"},A:{field:"ms",desc:"Milliseconds in day"},z:{field:"tz",desc:"Time Zone: specific non-location"},Z:{field:"tz",desc:"Time Zone"},O:{field:"tz",desc:"Time Zone: localized"},v:{field:"tz",desc:"Time Zone: generic non-location"},V:{field:"tz",desc:"Time Zone: ID"},X:{field:"tz",desc:"Time Zone: ISO8601 with Z"},x:{field:"tz",desc:"Time Zone: ISO8601"}}
function C(e,t){var n=e[t]
if(!n)return null
if(A(n))return function(e,t){for(var n=e[t],r=1;e[++t]===n;)++r
var i=E[n]
return i?{char:n,field:i.field,desc:i.desc,width:r}:(i="The letter ".concat(n," is not a valid field identifier"),{char:n,error:new Error(i),width:r})}(e,t)
if("'"===n)return function(e,t){var n=e[++t],r=2
if("'"===n)return{char:"'",str:n,width:r}
for(;;){var i=e[++t]
if(++r,void 0===i){var a="Unterminated quoted literal in pattern: ".concat(n||e)
return{char:"'",error:new Error(a),str:n,width:r}}if("'"===i){if("'"!==e[++t])return{char:"'",str:n,width:r};++r}n+=i}}(e,t)
for(var r=n,i=1;;){var a=e[++t]
if(!a||A(a)||"'"===a)return{char:n,str:r,width:i}
r+=a,i+=1}}function I(e){for(var t=[],n=0;;){var r=C(e,n)
if(!r)return t
t.push(r),n+=r.width}}var T=function(){t(r,c(Error))
var n=h(r)
function r(e,t){return a(this,r),(t=n.call(this,t)).code=e,t}return e(r)}(),P=function(){t(i,T)
var r=h(i)
function i(e,t){var n
return a(this,i),(n=r.call(this,"BAD_OPTION","Unknown ".concat(e," option: ").concat(t))).stem=e,n.option=t,n}return e(i)}(),N=function(){t(r,T)
var n=h(r)
function r(e){var t
return a(this,r),(t=n.call(this,"BAD_STEM","Unknown stem: ".concat(e))).stem=e,t}return e(r)}(),O=function(){t(i,T)
var r=h(i)
function i(e,t){var n
return a(this,i),(n=r.call(this,"MASKED_VALUE","Value for ".concat(e," is set multiple times"))).type=e,n.prev=t,n}return e(i)}(),F=function(){t(r,T)
var n=h(r)
function r(e){var t
return a(this,r),(t=n.call(this,"MISSING_OPTION","Required option missing for ".concat(e))).stem=e,t}return e(r)}(),D=function(){t(r,T)
var n=h(r)
function r(e,t){return a(this,r),(t=n.call(this,"BAD_PATTERN",t)).char=e,t}return e(r)}(),L=function(){t(i,T)
var r=h(i)
function i(e,t,n){a(this,i)
n=1<n?"".concat(n," options"):"one option"
return(n=r.call(this,"TOO_MANY_OPTIONS","Token ".concat(e," only supports ").concat(n," (got ").concat(t.length,")"))).stem=e,n.options=t,n}return e(i)}(),M=function(){t(i,T)
var r=h(i)
function i(e,t){var n
return a(this,i),(n=r.call(this,"UNSUPPORTED","The stem ".concat(e," is not supported"))).stem=e,t&&(n.message+=" with value ".concat(t),n.source=t),n}return e(i)}()
function B(e,t){var n=t.numberingSystem
return Array.isArray(e)||(e=[e]),n?e.map(function(e){var t=-1===e.indexOf("-u-")?"u-nu":"nu"
return"".concat(e,"-").concat(t,"-").concat(n)}).concat(e):e}function V(e){var t="number"==typeof(t=e.scale)&&0<=t?t:1
return(e=e.unit)&&"percent"===e.style&&(t*=.01),t}function R(e){var n=V(e),r=e.precision
return r&&"precision-increment"===r.style?function(e){return((t=+(t=e)+(e=r.increment)/2)-t%+e)*n
var t}:function(e){return e*n}}function j(e,n){function t(e,t){n&&n(new M(e,t))}var r,i=e.decimal,a=e.group,s=e.integerWidth,o=e.notation,u=e.precision,c=e.roundingMode,l=e.sign,h=e.unit,p=e.unitPer,d=e.unitWidth,f={}
if(h)switch(h.style){case"base-unit":f.style="decimal"
break
case"currency":f.style="currency",f.currency=h.currency
break
case"measure-unit":f.style="unit",f.unit=h.unit.replace(/.*-/,""),p&&(f.unit+="-per-"+p.replace(/.*-/,""))
break
case"percent":f.style="percent"
break
case"permille":t("permille")}switch(d){case"unit-width-full-name":f.currencyDisplay="name",f.unitDisplay="long"
break
case"unit-width-hidden":t(d)
break
case"unit-width-iso-code":f.currencyDisplay="code"
break
case"unit-width-narrow":f.currencyDisplay="narrowSymbol",f.unitDisplay="narrow"
break
case"unit-width-short":f.currencyDisplay="symbol",f.unitDisplay="short"}switch(a){case"group-off":f.useGrouping=!1
break
case"group-auto":f.useGrouping=!0
break
case"group-min2":case"group-on-aligned":case"group-thousands":t(a),f.useGrouping=!0}if(u)switch(u.style){case"precision-fraction":var m=u.minFraction,g=u.maxFraction,_=u.minSignificant,y=u.maxSignificant,v=u.source
"number"==typeof m&&(f.minimumFractionDigits=m,"number"==typeof _&&t("precision-fraction",v)),"number"==typeof g&&(f.maximumFractionDigits=g),"number"==typeof _&&(f.minimumSignificantDigits=_),"number"==typeof y&&(f.maximumSignificantDigits=y)
break
case"precision-integer":f.maximumFractionDigits=0
break
case"precision-unlimited":f.maximumFractionDigits=20
break
case"precision-increment":case"precision-currency-standard":break
case"precision-currency-cash":t(u.style)}if(o)switch(o.style){case"compact-short":f.notation="compact",f.compactDisplay="short"
break
case"compact-long":f.notation="compact",f.compactDisplay="long"
break
case"notation-simple":f.notation="standard"
break
case"scientific":case"engineering":var x=o.expDigits,b=o.expSign,w=o.source,k=o.style
f.notation=k,(x&&1<x||b&&"sign-auto"!==b)&&t(k,w)}switch(s&&(r=s.min,e=s.max,s=s.source,0<r&&(f.minimumIntegerDigits=r),0<Number(e)&&(r="engineering"===f.notation||"scientific"===f.notation,3===e&&r?f.notation="engineering":t("integer-width",s))),l){case"sign-auto":f.signDisplay="auto"
break
case"sign-always":f.signDisplay="always"
break
case"sign-except-zero":f.signDisplay="exceptZero"
break
case"sign-never":f.signDisplay="never"
break
case"sign-accounting":f.currencySign="accounting"
break
case"sign-accounting-always":f.currencySign="accounting",f.signDisplay="always"
break
case"sign-accounting-except-zero":f.currencySign="accounting",f.signDisplay="exceptZero"}return"decimal-always"===i&&t(i),c&&t(c),f}function U(e,t,n){var r=e[t]
switch(r){case"%":return{char:"%",style:"percent",width:1}
case"‰":return{char:"%",style:"permille",width:1}
case"¤":for(var i=1;"¤"===e[++t];)++i
switch(i){case 1:return{char:r,currency:"default",width:i}
case 2:return{char:r,currency:"iso-code",width:i}
case 3:return{char:r,currency:"full-name",width:i}
case 5:return{char:r,currency:"narrow",width:i}
default:var a="Invalid number (".concat(i,") of ¤ chars in pattern")
return n(new D("¤",a)),null}case"*":var s=e[t+1]
if(s)return{char:r,pad:s,width:2}
break
case"+":case"-":return{char:r,width:1}
case"'":var o=e[++t],u=2
if("'"===o)return{char:r,str:o,width:u}
for(;;){var c=e[++t]
if(++u,void 0===c){var l="Unterminated quoted literal in pattern: ".concat(o)
return n(new D("'",l)),{char:r,str:o,width:u}}if("'"===c){if("'"!==e[++t])return{char:r,str:o,width:u};++u}o+=c}}return null}function q(e){return"0"<=e&&e<="9"}function G(e,t){var n=e[t]
if(q(n))for(var r=n;;){var i=e[++t]
if(!q(i))return{char:"0",digits:r,width:r.length}
r+=i}switch(n){case"#":for(var a=1;"#"===e[++t];)++a
return{char:n,width:a}
case"@":for(var s=1;"@"===e[++t];)++s
var o=s
for(--t;"#"===e[++t];)++o
return{char:n,min:s,width:o}
case"E":var u="+"===e[t+1]
u&&++t
for(var c=0;"0"===e[++t];)++c
if(c)return{char:n,expDigits:c,plus:u,width:(u?2:1)+c}
break
case".":case",":return{char:n,width:1}}return null}function z(e,t,n){var r,i;(i=r=r||{})[i.Prefix=0]="Prefix",i[i.Number=1]="Number",i[i.Suffix=2]="Suffix"
for(var a=[],s=[],o=[],u=r.Prefix,c="";t<e.length;){var l=e[t]
if(";"===l){t+=1
break}switch(u){case r.Prefix:var h=U(e,t,n)
h?(c&&(a.push({char:"'",str:c,width:c.length}),c=""),a.push(h),t+=h.width):(h=G(e,t))?(c&&(a.push({char:"'",str:c,width:c.length}),c=""),u=r.Number,s.push(h),t+=h.width):(c+=l,t+=1)
break
case r.Number:var p=G(e,t)
p?(s.push(p),t+=p.width):u=r.Suffix
break
case r.Suffix:(p=U(e,t,n))?(c&&(o.push({char:"'",str:c,width:c.length}),c=""),o.push(p),t+=p.width):(c+=l,t+=1)}}return c&&o.push({char:"'",str:c,width:c.length}),{pattern:{prefix:a,number:s,suffix:o},pos:t}}function H(e,t,n,r,i){var a,s=!1,o="",u=m(e)
try{for(u.s();!(a=u.n()).done;){var c=a.value
switch(c.char){case"%":t.unit={style:c.style},i?s=!0:o=""
break
case"¤":if(!n){r(new D("¤","The ¤ pattern requires a currency"))
break}switch(t.unit={style:"currency",currency:n},c.currency){case"iso-code":t.unitWidth="unit-width-iso-code"
break
case"full-name":t.unitWidth="unit-width-full-name"
break
case"narrow":t.unitWidth="unit-width-narrow"}i?s=!0:o=""
break
case"*":break
case"+":s||(o+="+")
break
case"'":s||(o+=c.str)}}}catch(e){u.e(e)}finally{u.f()}return o}function W(e,t){var n,r=!1,i="",a=m(e)
try{for(a.s();!(n=a.n()).done;){var s=n.value
switch(s.char){case"%":case"¤":t?r=!0:i=""
break
case"-":r||(i+="-")
break
case"'":r||(i+=s.str)}}}catch(e){a.e(e)}finally{a.f()}return i}function K(e,t,n){var r=2<arguments.length&&void 0!==n?n:function(e){throw e},n=(a=(e=(n=z(a=e,0,i=r)).pattern,(n=n.pos)<a.length?{tokens:e,negative:z(a,n,i).pattern}:{tokens:e})).tokens,i=a.negative,e=function(e,t){for(var n={},r=!1,i=!1,a=0,s="",o=-1,u="",c=0,l=0;l<e.length;++l){var h=e[l]
switch(h.char){case"#":-1===o?(s&&t(new D("#","Pattern has # after integer digits")),a+=h.width):c+=h.width
break
case"0":-1===o?s+=h.digits:(c&&t(new D("0","Pattern has digits after # in fraction")),u+=h.digits)
break
case"@":n.precision&&t(new O("precision",n.precision)),n.precision={style:"precision-fraction",minSignificant:h.min,maxSignificant:h.width}
break
case",":r=!0
break
case".":1===o&&t(new D(".","Pattern has more than one decimal separator")),o=l
break
case"E":i&&t(new O("exponent",n.notation)),r&&t(new D("E","Exponential patterns may not contain grouping separators")),n.notation={style:"scientific"},1<h.expDigits&&(n.notation.expDigits=h.expDigits),h.plus&&(n.notation.expSign="sign-always"),i=!0}}r?n.group="group-auto":3<a+s.length&&(n.group="group-off")
var p=Number("".concat(s||"0",".").concat(u))
return p&&(n.precision={style:"precision-increment",increment:p}),i?(n.precision&&!p||(n.integerWidth=a?{min:1,max:a+s.length}:{min:Math.max(1,s.length)}),n.precision?p||(n.integerWidth={min:1,max:1}):(p=s.length+u.length,-1===o?0<p&&(n.precision={style:"precision-fraction",maxSignificant:p}):(n.precision={style:"precision-fraction",maxSignificant:Math.max(1,p)+c},1<p&&(n.precision.minSignificant=p)))):(1<s.length&&(n.integerWidth={min:s.length}),n.precision||!u.length&&!c||(n.precision={style:"precision-fraction",minFraction:u.length,maxFraction:u.length+c})),n}(n.number,r),a=H(n.prefix,e,t,r,!0),t=H(n.suffix,e,t,r,!1)
return i?(r=W(i.prefix,!0),i=W(i.suffix,!1),e.affix={pos:[a,t],neg:[r,i]},e.sign="sign-never"):(a||t)&&(e.affix={pos:[a,t]}),e}function Q(e){e=p(e.split("-",1),1)[0]
return-1!==["acceleration","angle","area","concentr","consumption","digital","duration","electric","energy","force","frequency","graphics","length","light","mass","power","pressure","speed","temperature","torque","volume"].indexOf(e)}var Z={"compact-short":0,"compact-long":0,"notation-simple":0,scientific:2,engineering:2,percent:0,permille:0,"base-unit":0,currency:1,"measure-unit":1,"per-measure-unit":1,"unit-width-narrow":0,"unit-width-short":0,"unit-width-full-name":0,"unit-width-iso-code":0,"unit-width-hidden":0,"precision-integer":0,"precision-unlimited":0,"precision-currency-standard":0,"precision-currency-cash":0,"precision-increment":1,"rounding-mode-ceiling":0,"rounding-mode-floor":0,"rounding-mode-down":0,"rounding-mode-up":0,"rounding-mode-half-even":0,"rounding-mode-half-down":0,"rounding-mode-half-up":0,"rounding-mode-unnecessary":0,"integer-width":1,scale:1,"group-off":0,"group-min2":0,"group-auto":0,"group-on-aligned":0,"group-thousands":0,latin:0,"numbering-system":1,"sign-auto":0,"sign-always":0,"sign-never":0,"sign-accounting":0,"sign-accounting-always":0,"sign-except-zero":0,"sign-accounting-except-zero":0,"decimal-auto":0,"decimal-always":0},X={currency:1,"integer-width":1,"measure-unit":1,"numbering-system":1,"per-measure-unit":1,"precision-increment":1,scale:1}
function $(e,t,n){if(e in Z){var r=Z[e]
if(t.length>r){if(0===r){var i,a=m(t)
try{for(a.s();!(i=a.n()).done;){var s=i.value
n(new P(e,s))}}catch(e){a.e(e)}finally{a.f()}}else n(new L(e,t,r))
return}if(e in X&&t.length<X[e])return void n(new F(e))}return 1}function J(e,t){var n=e&&e.match("fraction"===t?/^\.(0*)(\+|#*)$/:/^(@+)(\+|#*)$/)
if(n){var r=n[1].length
switch(n[2].charAt(0)){case"":return{min:r,max:r}
case"+":return{min:r,max:null}
case"#":return{min:r,max:r+n[2].length}}}return null}var Y=function(){function t(e){a(this,t),this.skeleton={},this.onError=e}return e(t,[{key:"badOption",value:function(e,t){this.onError(new P(e,t))}},{key:"assertEmpty",value:function(e){var t=this.skeleton[e]
t&&this.onError(new O(e,t))}},{key:"parseToken",value:function(e,t){if($(e,t,this.onError)){var n=t[0],r=this.skeleton
switch(e){case"compact-short":case"compact-long":case"notation-simple":this.assertEmpty("notation"),r.notation={style:e}
break
case"scientific":case"engineering":var i,a=null,s=void 0,o=m(t)
try{for(o.s();!(i=o.n()).done;){var u=i.value
switch(u){case"sign-auto":case"sign-always":case"sign-never":case"sign-accounting":case"sign-accounting-always":case"sign-except-zero":case"sign-accounting-except-zero":s=u
break
default:/^\+e+$/.test(u)?a=u.length-1:this.badOption(e,u)}}}catch(e){o.e(e)}finally{o.f()}this.assertEmpty("notation")
var c=t.join("/")
r.notation=a&&s?{style:e,source:c,expDigits:a,expSign:s}:a?{style:e,source:c,expDigits:a}:s?{style:e,source:c,expSign:s}:{style:e,source:c}
break
case"percent":case"permille":case"base-unit":this.assertEmpty("unit"),r.unit={style:e}
break
case"currency":/^[A-Z]{3}$/.test(n)?(this.assertEmpty("unit"),r.unit={style:e,currency:n}):this.badOption(e,n)
break
case"measure-unit":Q(n)?(this.assertEmpty("unit"),r.unit={style:e,unit:n}):this.badOption(e,n)
break
case"per-measure-unit":Q(n)?(this.assertEmpty("unitPer"),r.unitPer=n):this.badOption(e,n)
break
case"unit-width-narrow":case"unit-width-short":case"unit-width-full-name":case"unit-width-iso-code":case"unit-width-hidden":this.assertEmpty("unitWidth"),r.unitWidth=e
break
case"precision-integer":case"precision-unlimited":case"precision-currency-standard":case"precision-currency-cash":this.assertEmpty("precision"),r.precision={style:e}
break
case"precision-increment":var l=Number(n)
0<l?(this.assertEmpty("precision"),r.precision={style:e,increment:l}):this.badOption(e,n)
break
case"rounding-mode-ceiling":case"rounding-mode-floor":case"rounding-mode-down":case"rounding-mode-up":case"rounding-mode-half-even":case"rounding-mode-half-down":case"rounding-mode-half-up":case"rounding-mode-unnecessary":this.assertEmpty("roundingMode"),r.roundingMode=e
break
case"integer-width":/^\+0*$/.test(n)?(this.assertEmpty("integerWidth"),r.integerWidth={source:n,min:n.length-1}):(l=n.match(/^#*(0*)$/))?(this.assertEmpty("integerWidth"),r.integerWidth={source:n,min:l[1].length,max:l[0].length}):this.badOption(e,n)
break
case"scale":var h=Number(n)
0<h?(this.assertEmpty("scale"),r.scale=h):this.badOption(e,n)
break
case"group-off":case"group-min2":case"group-auto":case"group-on-aligned":case"group-thousands":this.assertEmpty("group"),r.group=e
break
case"latin":this.assertEmpty("numberingSystem"),r.numberingSystem="latn"
break
case"numbering-system":-1!==["arab","arabext","bali","beng","deva","fullwide","gujr","guru","hanidec","khmr","knda","laoo","latn","limb","mlym","mong","mymr","orya","tamldec","telu","thai","tibt"].indexOf(n)?(this.assertEmpty("numberingSystem"),r.numberingSystem=n):this.badOption(e,n)
break
case"sign-auto":case"sign-always":case"sign-never":case"sign-accounting":case"sign-accounting-always":case"sign-except-zero":case"sign-accounting-except-zero":this.assertEmpty("sign"),r.sign=e
break
case"decimal-auto":case"decimal-always":this.assertEmpty("decimal"),r.decimal=e
break
default:(h=function(e,t,n){if(a=J(e,"fraction")){1<t.length&&n(new L(e,t,1))
var r={style:"precision-fraction",source:e,minFraction:a.min}
null!=a.max&&(r.maxFraction=a.max)
var i=t[0],a=J(i,"significant")
return a?(r.source="".concat(e,"/").concat(i),r.minSignificant=a.min,null!=a.max&&(r.maxSignificant=a.max)):i&&n(new P(e,i)),r}if(r=J(e,"significant")){var s,o=m(t)
try{for(o.s();!(s=o.n()).done;){var u=s.value
n(new P(e,u))}}catch(e){o.e(e)}finally{o.f()}t={style:"precision-fraction",source:e,minSignificant:r.min}
return null!=r.max&&(t.maxSignificant=r.max),t}return null}(e,t,this.onError))?(this.assertEmpty("precision"),r.precision=h):this.onError(new N(e))}}}}]),t}()
function ee(e,t){var n,t=1<arguments.length&&void 0!==t?t:function(e){throw e},r=[],i=m(e.split(" "))
try{for(i.s();!(n=i.n()).done;){var a,s,o=n.value
o&&(s=(a=o.split("/")).shift()||"",r.push({stem:s,options:a}))}}catch(e){i.e(e)}finally{i.f()}for(var u=new Y(t),c=0,l=r;c<l.length;c++){var h=(p=l[c]).stem,p=p.options
u.parseToken(h,p)}return u.skeleton}function te(e,t,n,r){var i=B(e,t="string"==typeof t?0===t.indexOf("::")?ee(t.slice(2),r):K(t,n,r):t),a=j(t,r),e=function(e){var t=V(e),n=e.precision
if(n&&"precision-increment"===n.style){e="+n + ".concat(n.increment/2),n="x - (x % +".concat(n.increment,")")
return 1!==t&&(n="(".concat(n,") * ").concat(t)),"function(n) { var x = ".concat(e,"; return ").concat(n,"; }")}return 1!==t?"function(n) { return n * ".concat(t,"; }"):null}(t),n=["(function() {","var opt = ".concat(JSON.stringify(a),";"),"var nf = new Intl.NumberFormat(".concat(JSON.stringify(i),", opt);")],r="nf.format(value)"
return e&&(n.push("var mod = ".concat(e,";")),r="nf.format(mod(value))"),t.affix&&(i=(a=p(t.affix.pos.map(function(e){return JSON.stringify(e)}),2))[0],e=a[1],r=t.affix.neg?(t=(a=p(t.affix.neg.map(function(e){return JSON.stringify(e)}),2))[0],a=a[1],"value < 0 ? ".concat(t," + ").concat(r," + ").concat(a," : ").concat(i," + ").concat(r," + ").concat(e)):"".concat(i," + ").concat(r," + ").concat(e)),n.push("return function(value) { return ".concat(r,"; }")),n.join("\n  ")+"\n})()"}var ne="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:void 0!==Ge?Ge:"undefined"!=typeof self?self:{},re={},ie={},ae={exports:{}}
Be=ne,Le=function(){var i=Object.prototype.hasOwnProperty,t=Object.prototype.toString,y="boolean"==typeof(new RegExp).sticky
function _(e){return e&&"[object RegExp]"===t.call(e)}function c(e){return e&&"object"===n(e)&&!_(e)&&!Array.isArray(e)}function v(e){return e.length?"(?:"+e.map(function(e){return"(?:"+e+")"}).join("|")+")":"(?!)"}function x(e){if("string"==typeof e)return"(?:"+e.replace(/[-\/\\^$*+?.()|[\]{}]/g,"\\$&")+")"
if(_(e)){if(e.ignoreCase)throw new Error("RegExp /i flag not allowed")
if(e.global)throw new Error("RegExp /g flag is implied")
if(e.sticky)throw new Error("RegExp /y flag is implied")
if(e.multiline)throw new Error("RegExp /m flag is implied")
return e.source}throw new Error("Not a pattern: "+e)}function l(e,t){if((t=!c(t)?{match:t}:t).include)throw new Error("Matching rules cannot also include states")
var n,r={defaultType:e,lineBreaks:!!t.error||!!t.fallback,pop:!1,next:null,push:null,error:!1,fallback:!1,value:null,type:null,shouldThrow:!1}
for(n in t)i.call(t,n)&&(r[n]=t[n])
if("string"==typeof r.type&&e!==r.type)throw new Error("Type transform cannot be a string (type '"+r.type+"' for token '"+e+"')")
e=r.match
return r.match=Array.isArray(e)?e:e?[e]:[],r.match.sort(function(e,t){return _(e)&&_(t)?0:_(t)?-1:_(e)?1:t.length-e.length}),r}function b(e){return(Array.isArray(e)?function(e){for(var t=[],n=0;n<e.length;n++){var r=e[n]
if(r.include)for(var i=[].concat(r.include),a=0;a<i.length;a++)t.push({include:i[a]})
else{if(!r.type)throw new Error("Rule has no type: "+JSON.stringify(r))
t.push(l(r.type,r))}}return t}:function(e){for(var t=Object.getOwnPropertyNames(e),n=[],r=0;r<t.length;r++){var i=t[r],a=e[i],s=[].concat(a)
if("include"!==i){var o=[]
s.forEach(function(e){c(e)?(o.length&&n.push(l(i,o)),n.push(l(i,e)),o=[]):o.push(e)}),o.length&&n.push(l(i,o))}else for(var u=0;u<s.length;u++)n.push({include:s[u]})}return n})(e)}var w=l("error",{lineBreaks:!0,shouldThrow:!0})
function k(e,t){for(var n=null,r=Object.create(null),i=!0,a=null,s=[],o=[],u=0;u<e.length;u++)e[u].fallback&&(i=!1)
for(u=0;u<e.length;u++){var c=e[u]
if(c.include)throw new Error("Inheritance is not allowed in stateless lexers")
if(c.error||c.fallback){if(n)throw!c.fallback==!n.fallback?new Error("Multiple "+(c.fallback?"fallback":"error")+" rules not allowed (for token '"+c.defaultType+"')"):new Error("fallback and error are mutually exclusive (for token '"+c.defaultType+"')")
n=c}var l=c.match.slice()
if(i)for(;l.length&&"string"==typeof l[0]&&1===l[0].length;)r[l.shift().charCodeAt(0)]=c
if(c.pop||c.push||c.next){if(!t)throw new Error("State-switching options are not allowed in stateless lexers (for token '"+c.defaultType+"')")
if(c.fallback)throw new Error("State-switching options are not allowed on fallback tokens (for token '"+c.defaultType+"')")}if(0!==l.length){i=!1,s.push(c)
for(var h=0;h<l.length;h++){var p=l[h]
if(_(p))if(null===a)a=p.unicode
else if(a!==p.unicode&&!1===c.fallback)throw new Error("If one rule is /u then all must be")}var d=v(l.map(x)),f=new RegExp(d)
if(f.test(""))throw new Error("RegExp matches empty string: "+f)
if(0<new RegExp("|"+d).exec("").length-1)throw new Error("RegExp has capture groups: "+f+"\nUse (?: … ) instead")
if(!c.lineBreaks&&f.test("\n"))throw new Error("Rule should declare lineBreaks: "+f)
o.push("("+d+")")}}var m=n&&n.fallback,g=y&&!m?"ym":"gm",m=y||m?"":"|"
return!0===a&&(g+="u"),{regexp:new RegExp(v(o)+m,g),groups:s,fast:r,error:n||w}}function S(e,t,n){var r=e&&(e.push||e.next)
if(r&&!n[r])throw new Error("Missing state '"+r+"' (in token '"+e.defaultType+"' of state '"+t+"')")
if(e&&e.pop&&1!=+e.pop)throw new Error("pop must be 1 (in token '"+e.defaultType+"' of state '"+t+"')")}function A(e,t){this.startState=t,this.states=e,this.buffer="",this.stack=[],this.reset()}A.prototype.reset=function(e,t){return this.buffer=e||"",this.index=0,this.line=t?t.line:1,this.col=t?t.col:1,this.queuedToken=t?t.queuedToken:null,this.queuedThrow=t?t.queuedThrow:null,this.setState(t?t.state:this.startState),this.stack=t&&t.stack?t.stack.slice():[],this},A.prototype.save=function(){return{line:this.line,col:this.col,state:this.state,stack:this.stack.slice(),queuedToken:this.queuedToken,queuedThrow:this.queuedThrow}},A.prototype.setState=function(e){e&&this.state!==e&&(this.state=e,e=this.states[e],this.groups=e.groups,this.error=e.error,this.re=e.regexp,this.fast=e.fast)},A.prototype.popState=function(){this.setState(this.stack.pop())},A.prototype.pushState=function(e){this.stack.push(this.state),this.setState(e)}
var e,s=y?function(e,t){return e.exec(t)}:function(e,t){return 0===(t=e.exec(t))[0].length?null:t}
function o(){return this.value}return A.prototype._getGroup=function(e){for(var t=this.groups.length,n=0;n<t;n++)if(void 0!==e[n+1])return this.groups[n]
throw new Error("Cannot find token type for matched text")},A.prototype.next=function(){var e=this.index
if(this.queuedGroup){var t=this._token(this.queuedGroup,this.queuedText,e)
return this.queuedGroup=null,this.queuedText="",t}var n=this.buffer
if(e!==n.length){if(i=this.fast[n.charCodeAt(e)])return this._token(i,n.charAt(e),e);(a=this.re).lastIndex=e
var r=s(a,n),t=this.error
if(null==r)return this._token(t,n.slice(e,n.length),e)
var i=this._getGroup(r),a=r[0]
return t.fallback&&r.index!==e?(this.queuedGroup=i,this.queuedText=a,this._token(t,n.slice(e,r.index),e)):this._token(i,a,e)}},A.prototype._token=function(e,t,n){var r=0
if(e.lineBreaks){var i=/\n/g,a=1
if("\n"===t)r=1
else for(;i.exec(t);)r++,a=i.lastIndex}var s={type:"function"==typeof e.type&&e.type(t)||e.defaultType,value:"function"==typeof e.value?e.value(t):t,text:t,toString:o,offset:n,lineBreaks:r,line:this.line,col:this.col},n=t.length
if(this.index+=n,this.line+=r,0!==r?this.col=n-a+1:this.col+=n,e.shouldThrow)throw new Error(this.formatError(s,"invalid syntax"))
return e.pop?this.popState():e.push?this.pushState(e.push):e.next&&this.setState(e.next),s},"undefined"!=typeof Symbol&&Symbol.iterator&&((e=function(e){this.lexer=e}).prototype.next=function(){var e=this.lexer.next()
return{value:e,done:!e}},e.prototype[Symbol.iterator]=function(){return this},A.prototype[Symbol.iterator]=function(){return new e(this)}),A.prototype.formatError=function(e,t){null==e&&(e={text:r=this.buffer.slice(this.index),offset:this.index,lineBreaks:-1===r.indexOf("\n")?0:1,line:this.line,col:this.col})
var n=Math.max(0,e.offset-e.col+1),r=e.lineBreaks?e.text.indexOf("\n"):e.text.length,r=this.buffer.substring(n,e.offset+r)
return t+=" at line "+e.line+" col "+e.col+":\n\n",(t+="  "+r+"\n")+("  "+Array(e.col).join(" "))+"^"},A.prototype.clone=function(){return new A(this.states,this.state)},A.prototype.has=function(e){return!0},{compile:function(e){return new A({start:e=k(b(e))},"start")},states:function(e,t){var n=e.$all?b(e.$all):[]
delete e.$all
var r=Object.getOwnPropertyNames(e)
t=t||r[0]
for(var i=Object.create(null),a=0;a<r.length;a++)i[f=r[a]]=b(e[f]).concat(n)
for(a=0;a<r.length;a++)for(var s=i[f=r[a]],o=Object.create(null),u=0;u<s.length;u++){var c=s[u]
if(c.include){var l=[u,1]
if(c.include!==f&&!o[c.include]){o[c.include]=!0
var h=i[c.include]
if(!h)throw new Error("Cannot include nonexistent state '"+c.include+"' (in state '"+f+"')")
for(var p=0;p<h.length;p++){var d=h[p];-1===s.indexOf(d)&&l.push(d)}}s.splice.apply(s,l),u--}}for(var f,m=Object.create(null),a=0;a<r.length;a++)m[f=r[a]]=k(i[f],!0)
for(a=0;a<r.length;a++){for(var g=r[a],_=m[g],y=_.groups,u=0;u<y.length;u++)S(y[u],g,m)
for(var v=Object.getOwnPropertyNames(_.fast),u=0;u<v.length;u++)S(_.fast[v[u]],g,m)}return new A(m,t)},error:Object.freeze({error:!0}),fallback:Object.freeze({fallback:!0}),keywords:function(e){for(var n=Object.create(null),t=Object.create(null),r=Object.getOwnPropertyNames(e),i=0;i<r.length;i++){var a=r[i],s=e[a];(Array.isArray(s)?s:[s]).forEach(function(e){if((t[e.length]=t[e.length]||[]).push(e),"string"!=typeof e)throw new Error("keyword must be string (in keyword '"+a+"')")
n[e]=a})}function o(e){return JSON.stringify(e)}var u,c=""
for(u in c+="switch (value.length) {\n",t){var l=t[u]
c+="case "+u+":\n",c+="switch (value) {\n",l.forEach(function(e){var t=n[e]
c+="case "+o(e)+": return "+o(t)+"\n"}),c+="}\n"}return c+="}\n",Function("value",c)}}},(De=ae).exports?De.exports=Le():Be.moo=Le(),function(e){var t=ne&&ne.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(e,"__esModule",{value:!0}),e.lexer=e.states=void 0
t=t(ae.exports)
e.states={body:{doubleapos:{match:"''",value:function(){return"'"}},quoted:{lineBreaks:!0,match:/'[#\{\}](?:(?:(?![])[\s\S])*?(?:(?!')[\s\S]))?'(?!')/,value:function(e){return e.slice(1,-1).replace(/''/g,"'")}},argument:{lineBreaks:!0,match:/\{[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:(?![\t-\r -\/:-@\[-\^`\{-~\x85\xA1-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u200E-\u2029\u2030-\u203E\u2041-\u2053\u2055-\u205E\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3001-\u3003\u3008-\u3020\u3030\uFD3E\uFD3F\uFE45\uFE46])[\s\S])+[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*/,push:"arg",value:function(e){return e.substring(1).trim()}},octothorpe:"#",end:{match:"}",pop:1},content:{lineBreaks:!0,match:/(?:(?![])[\s\S])(?:(?![#'\{\}])[\s\S])*/}},arg:{select:{lineBreaks:!0,match:/,[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:plural|select|selectordinal)[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*,[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*/,next:"select",value:function(e){return e.split(",")[1].trim()}},"func-args":{lineBreaks:!0,match:/,[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:(?![\t-\r -\/:-@\[-\^`\{-~\x85\xA1-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u200E-\u2029\u2030-\u203E\u2041-\u2053\u2055-\u205E\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3001-\u3003\u3008-\u3020\u3030\uFD3E\uFD3F\uFE45\uFE46])[\s\S])+[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*,/,next:"body",value:function(e){return e.split(",")[1].trim()}},"func-simple":{lineBreaks:!0,match:/,[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:(?![\t-\r -\/:-@\[-\^`\{-~\x85\xA1-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u200E-\u2029\u2030-\u203E\u2041-\u2053\u2055-\u205E\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3001-\u3003\u3008-\u3020\u3030\uFD3E\uFD3F\uFE45\uFE46])[\s\S])+[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*/,value:function(e){return e.substring(1).trim()}},end:{match:"}",pop:1}},select:{offset:{lineBreaks:!0,match:/[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*offset[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*:[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*[0-9]+[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*/,value:function(e){return e.split(":")[1].trim()}},case:{lineBreaks:!0,match:/[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:=[0-9]+|(?:(?![\t-\r -\/:-@\[-\^`\{-~\x85\xA1-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u200E-\u2029\u2030-\u203E\u2041-\u2053\u2055-\u205E\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3001-\u3003\u3008-\u3020\u3030\uFD3E\uFD3F\uFE45\uFE46])[\s\S])+)[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*\{/,push:"body",value:function(e){return e.substring(0,e.indexOf("{")).trim()}},end:{match:/[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*\}/,pop:1}}},e.lexer=t.default.states(e.states)}(ie),Object.defineProperty(re,"__esModule",{value:!0})
function se(e){return{offset:e.offset,line:e.line,col:e.col,text:e.text,lineBreaks:e.lineBreaks}}function oe(e){return"plural"===e||"select"===e||"selectordinal"===e}var ue=re.parse=re.ParseError=void 0,ce=ie
var le=["number","date","time","spellout","ordinal","duration"],he=["zero","one","two","few","many","other"],pe=function(){t(r,c(Error))
var n=h(r)
function r(e,t){return a(this,r),n.call(this,ce.lexer.formatError(e,t))}return e(r)}()
re.ParseError=pe
var de=function(){function n(e,t){a(this,n),this.lexer=ce.lexer.reset(e),this.cardinalKeys=t&&t.cardinal||he,this.ordinalKeys=t&&t.ordinal||he,this.strict=t&&t.strict||!1}return e(n,[{key:"parse",value:function(){return this.parseBody(!1,!0)}},{key:"checkSelectKey",value:function(e,t,n){if("="===n[0]){if("select"===t)throw new pe(e,"The case ".concat(n," is not valid with select"))}else if("select"!==t){var r="plural"===t?this.cardinalKeys:this.ordinalKeys
if(0<r.length&&!r.includes(n)){n="The ".concat(t," case ").concat(n," is not valid in this locale")
throw new pe(e,n)}}}},{key:"parseSelect",value:function(e,t,n,r){var i={type:r,arg:e.value,cases:[],ctx:n}
"plural"===r||"selectordinal"===r?t=!0:this.strict&&(t=!1)
var a,s=m(this.lexer)
try{for(s.s();!(a=s.n()).done;){var o=a.value
switch(o.type){case"offset":if("select"===r)throw new pe(o,"Unexpected plural offset for select")
if(0<i.cases.length)throw new pe(o,"Plural offset must be set before cases")
i.pluralOffset=Number(o.value),n.text+=o.text,n.lineBreaks+=o.lineBreaks
break
case"case":this.checkSelectKey(o,r,o.value),i.cases.push({key:o.value,tokens:this.parseBody(t),ctx:se(o)})
break
case"end":return i
default:throw new pe(o,"Unexpected lexer token: ".concat(o.type))}}}catch(e){s.e(e)}finally{s.f()}throw new pe(null,"Unexpected message end")}},{key:"parseArgToken",value:function(e,t){var n=se(e),r=this.lexer.next()
if(!r)throw new pe(null,"Unexpected message end")
if(n.text+=r.text,n.lineBreaks+=r.lineBreaks,this.strict&&("func-simple"===r.type||"func-args"===r.type)&&!le.includes(r.value)){var i="Invalid strict mode function arg type: ".concat(r.value)
throw new pe(e,i)}switch(r.type){case"end":return{type:"argument",arg:e.value,ctx:n}
case"func-simple":var a=this.lexer.next()
if(!a)throw new pe(null,"Unexpected message end")
if("end"!==a.type)throw new pe(a,"Unexpected lexer token: ".concat(a.type))
if(n.text+=a.text,oe(r.value.toLowerCase()))throw new pe(r,"Invalid type identifier: ".concat(r.value))
return{type:"function",arg:e.value,key:r.value,ctx:n}
case"func-args":if(oe(r.value.toLowerCase())){var s="Invalid type identifier: ".concat(r.value)
throw new pe(r,s)}s=this.parseBody(!this.strict&&t)
return this.strict&&0<s.length&&(s=function(e,t){var n,r="",i="",a=m(t)
try{for(a.s();!(n=a.n()).done;){var s=n.value,o=s.ctx.text
switch(i+=o,s.type){case"content":r+=s.value
break
case"argument":case"function":case"octothorpe":r+=o
break
default:throw new pe(e,"Unsupported part in strict mode function arg style: ".concat(o))}}}catch(e){a.e(e)}finally{a.f()}return[{type:"content",value:r.trim(),ctx:Object.assign({},t[0].ctx,{text:i})}]}(e,s)),{type:"function",arg:e.value,key:r.value,param:s,ctx:n}
case"select":if(oe(r.value))return this.parseSelect(e,t,n,r.value)
throw new pe(r,"Unexpected select type ".concat(r.value))
default:throw new pe(r,"Unexpected lexer token: ".concat(r.type))}}},{key:"parseBody",value:function(e,t){var n,r=[],i=null,a=m(this.lexer)
try{for(a.s();!(n=a.n()).done;){var s=n.value
if("argument"===s.type)i=i&&null,r.push(this.parseArgToken(s,e))
else if("octothorpe"===s.type&&e)i=i&&null,r.push({type:"octothorpe",ctx:se(s)})
else{if("end"===s.type&&!t)return r
var o=s.value
if(!e&&"quoted"===s.type&&"#"===o[0]){if(o.includes("{")){var u="Unsupported escape pattern: ".concat(o)
throw new pe(s,u)}o=s.text}i?(i.value+=o,i.ctx.text+=s.text,i.ctx.lineBreaks+=s.lineBreaks):(i={type:"content",value:o,ctx:se(s)},r.push(i))}}}catch(e){a.e(e)}finally{a.f()}if(t)return r
throw new pe(null,"Unexpected message end")}}]),n}()
function fe(e){return fe[e]||(fe[e]=new Intl.NumberFormat(e))}var ue=re.parse=function(e){return new de(e,1<arguments.length&&void 0!==arguments[1]?arguments[1]:{}).parse()},me=Object.freeze({__proto__:null,_nf:fe,number:function(e,t,n){return fe(e).format(t-n)},strictNumber:function(e,t,n,r){if(n=t-n,isNaN(n))throw new Error("`"+r+"` or its offset is not a number")
return fe(e).format(n)},plural:function(e,t,n,r,i){return{}.hasOwnProperty.call(r,e)?r[e]:(t&&(e-=t),(i=n(e,i))in r?r[i]:r.other)},select:function(e,t){return{}.hasOwnProperty.call(t,e)?t[e]:t.other},reqArgs:function(e,t){for(var n=0;n<e.length;++n)if(!t||void 0===t[e[n]])throw new Error("Message requires argument '".concat(e[n],"'"))}})
var ge={}
function ye(e,t){var n=String(e)+JSON.stringify(t)
return ge[n]||(ge[n]=new Intl.NumberFormat(e,t)),ge[n]}var _e=Object.freeze({__proto__:null,date:function(e,t,n){var r={day:"numeric",month:"short",year:"numeric"}
switch(n){case"full":r.weekday="long"
case"long":r.month="long"
break
case"short":r.month="numeric"}return new Date(e).toLocaleDateString(t,r)},duration:function(e){if("number"!=typeof e&&(e=Number(e)),!isFinite(e))return String(e)
var t="",n=(e=e<0?(t="-",Math.abs(e)):Number(e))%60,n=[Math.round(n)===n?n:n.toFixed(3)]
return e<60?n.unshift(0):(e=Math.round((e-Number(n[0]))/60),n.unshift(e%60),60<=e&&(e=Math.round((e-Number(n[0]))/60),n.unshift(e))),t+n.shift()+":"+n.map(function(e){return e<10?"0"+String(e):String(e)}).join(":")},numberCurrency:function(e,t,n){return ye(t,{style:"currency",currency:n,minimumFractionDigits:2,maximumFractionDigits:2}).format(e)},numberFmt:function(e,t,n,r){var n=(i=n&&n.split(":")||[])[0],i=i[1]
return ye(t,{integer:{maximumFractionDigits:0},percent:{style:"percent"},currency:{style:"currency",currency:i&&i.trim()||r,minimumFractionDigits:2,maximumFractionDigits:2}}[n]||{}).format(e)},numberInteger:function(e,t){return ye(t,{maximumFractionDigits:0}).format(e)},numberPercent:function(e,t){return ye(t,{style:"percent"}).format(e)},time:function(e,t,n){var r={second:"numeric",minute:"numeric",hour:"numeric"}
switch(n){case"full":case"long":r.timeZoneName="short"
break
case"short":delete r.second}return new Date(e).toLocaleTimeString(t,r)}}),ve={ES3:{break:!0,continue:!0,delete:!0,else:!0,for:!0,function:!0,if:!0,in:!0,new:!0,return:!0,this:!0,typeof:!0,var:!0,void:!0,while:!0,with:!0,case:!0,catch:!0,default:!0,do:!0,finally:!0,instanceof:!0,switch:!0,throw:!0,try:!0},ESnext:{await:!0,debugger:!0,class:!0,enum:!0,extends:!0,super:!0,const:!0,export:!0,import:!0,null:!0,true:!0,false:!0,implements:!0,let:!0,private:!0,public:!0,yield:!0,interface:!0,package:!0,protected:!0,static:!0}}
function xe(e,t){t&&(e+=" "+function(e){for(var t=0,n=0;n<e.length;++n){t=(t<<5)-t+e.charCodeAt(n)
t|=0}return t}(e).toString(36))
e=e.trim().replace(/\W+/g,"_")
return ve.ES3[e]||ve.ESnext[e]||/^\d/.test(e)?"_"+e:e}function be(e,t){if(/^[A-Z_$][0-9A-Z_$]*$/i.test(t)&&!ve.ES3[t])return e?e+"."+t:t
t=JSON.stringify(t)
return e?e+"["+t+"]":t}var we=new RegExp("^"+["ar","ckb","fa","he","ks($|[^bfh])","lrc","mzn","pa-Arab","ps","ug","ur","uz-Arab","yi"].join("|^"))
var ke="@messageformat/runtime/lib/plurals",Se=(Ae.prototype.compile=function(e,t,n){var r=this
if("object"==typeof e){var i={}
try{for(var a=b(Object.keys(e)),s=a.next();!s.done;s=a.next()){var o=s.value,u=n&&n[o]||t
i[o]=this.compile(e[o],u,n)}}catch(e){h={error:e}}finally{try{s&&!s.done&&(l=a.return)&&l.call(a)}finally{if(h)throw h.error}}return i}var c={cardinal:(this.plural=t).cardinals,ordinal:t.ordinals,strict:this.options.strict}
this.arguments=[]
var l=ue(e,c).map(function(e){return r.token(e,null)}),h=0<this.arguments.length,c=this.concatenate(l,!0)
if(this.options.requireAllArguments&&h){this.setRuntimeFn("reqArgs")
l=JSON.stringify(this.arguments)
return"(d) => { reqArgs(".concat(l,", d); return ").concat(c,"; }")}return"(".concat(h?"d":"",") => ").concat(c)},Ae.prototype.cases=function(e,n){var r=this,i=!0,t=e.cases.map(function(e){var t=e.key,e=e.tokens
"other"===t&&(i=!1)
e=e.map(function(e){return r.token(e,n)})
return"".concat(be(null,t.replace(/^=/,"")),": ").concat(r.concatenate(e,!1))})
if(i){var a=e.type,s=(o=this.plural).cardinals,o=o.ordinals
if("select"===a||"plural"===a&&s.includes("other")||"selectordinal"===a&&o.includes("other"))throw new Error("No 'other' form found in ".concat(JSON.stringify(e)))}return"{ ".concat(t.join(", ")," }")},Ae.prototype.concatenate=function(e,t){return"values"===this.options.returnType&&(t||1<e.length)?"["+e.join(", ")+"]":e.join(" + ")||'""'},Ae.prototype.token=function(e,t){if("content"===e.type)return JSON.stringify(e.value)
var n,r,i,a=this.plural,s=a.id,o=a.lc,u="arg"in e?(this.arguments.push(e.arg),[be("d",e.arg)]):[]
switch(e.type){case"argument":return this.options.biDiSupport?(r=String(u[0]),i=o,i=we.test(i),i=JSON.stringify(i?"‏":"‎"),"".concat(i," + ").concat(r," + ").concat(i)):String(u[0])
case"select":n="select",t&&this.options.strict&&(t=null),u.push(this.cases(e,t)),this.setRuntimeFn("select")
break
case"selectordinal":n="plural",u.push(e.pluralOffset||0,s,this.cases(e,e),1),this.setLocale(s,!0),this.setRuntimeFn("plural")
break
case"plural":n="plural",u.push(e.pluralOffset||0,s,this.cases(e,e)),this.setLocale(s,!1),this.setRuntimeFn("plural")
break
case"function":if(!this.options.customFormatters[e.key]){if("date"===e.key){n=this.setDateFormatter(e,u,t)
break}if("number"===e.key){n=this.setNumberFormatter(e,u,t)
break}}u.push(JSON.stringify(this.plural.locale)),e.param&&(t&&this.options.strict&&(t=null),(i=this.getFormatterArg(e,t))&&u.push(i)),n=e.key,this.setFormatter(n)
break
case"octothorpe":if(!t)return'"#"'
u=[JSON.stringify(this.plural.locale),be("d",t.arg),t.pluralOffset||0],this.options.strict?(n="strictNumber",u.push(JSON.stringify(t.arg)),this.setRuntimeFn("strictNumber")):this.setRuntimeFn(n="number")}if(!n)throw new Error("Parser error for token "+JSON.stringify(e))
return"".concat(n,"(").concat(u.join(", "),")")},Ae.prototype.runtimeIncludes=function(e,t){if(xe(e)!==e)throw new SyntaxError("Reserved word used as ".concat(t," identifier: ").concat(e))
var n=this.runtime[e]
if(!n||n.type===t)return n
throw new TypeError("Cannot override ".concat(n.type," runtime function as ").concat(t,": ").concat(e))},Ae.prototype.setLocale=function(e,t){var n,r,i,a=this.runtimeIncludes(e,"locale"),s=(u=this.plural).getCardinal,o=u.getPlural,u=u.isDefault
if(!t&&u&&s){if(a)return
n=function(e){return s(e)},r="@messageformat/runtime/lib/cardinals",i=function(){return String(s)}}else{if(a&&(!u||a.module===ke))return
n=function(e,t){return o(e,t)},r=u?ke:o.module||null,i=function(){return String(o)}}this.runtime[e]=Object.assign(n,{id:e,module:r,toString:i,type:"locale"})},Ae.prototype.setRuntimeFn=function(e){this.runtimeIncludes(e,"runtime")||(this.runtime[e]=Object.assign(me[e],{id:e,module:"@messageformat/runtime",type:"runtime"}))},Ae.prototype.getFormatterArg=function(e,t){var n,r,i,a,s=this,o=e.key,u=e.param
if(!(e=this.options.customFormatters[o]||Ee(o)&&_e[o])||!u)return null
if("options"===(e="arg"in e&&e.arg||"string")){var c=""
try{for(var l=b(u),h=l.next();!h.done;h=l.next()){var p=h.value
if("content"!==p.type)throw new SyntaxError("Expected literal options for ".concat(o," formatter"))
c+=p.value}}catch(e){n={error:e}}finally{try{h&&!h.done&&(r=l.return)&&r.call(l)}finally{if(n)throw n.error}}var d={}
try{for(var f=b(c.split(",")),m=f.next();!m.done;m=f.next()){var g,_,y,v=m.value,x=v.indexOf(":");-1===x?d[v.trim()]=null:(g=v.substring(0,x).trim(),"true"===(_=v.substring(x+1).trim())?d[g]=!0:"false"===_?d[g]=!1:"null"===_?d[g]=null:(y=Number(_),d[g]=Number.isFinite(y)?y:_))}}catch(e){i={error:e}}finally{try{m&&!m.done&&(a=f.return)&&a.call(f)}finally{if(i)throw i.error}}return JSON.stringify(d)}u=u.map(function(e){return s.token(e,t)})
if("raw"===e)return"[".concat(u.join(", "),"]")
return(u=u.join(" + "))?"(".concat(u,").trim()"):'""'},Ae.prototype.setFormatter=function(e){if(!this.runtimeIncludes(e,"formatter")){var t=this.options.customFormatters[e]
if(t)"function"==typeof t&&(t={formatter:t}),this.runtime[e]=Object.assign(t.formatter,{type:"formatter"},"module"in t&&t.module&&t.id?{id:xe(t.id),module:t.module}:{id:null,module:null})
else{if(!Ee(e))throw new Error("Formatting function not found: ".concat(e))
this.runtime[e]=Object.assign(_e[e],{type:"formatter"},{id:e,module:"@messageformat/runtime/lib/formatters"})}}},Ae.prototype.setDateFormatter=function(e,t,n){var r,i,a=this,s=e.param,o=this.plural.locale,u=s&&1===s.length&&s[0]
if(u&&"content"===u.type&&/^\s*::/.test(u.value)){var c=u.value.trim().substr(2),l=xe("date_".concat(o,"_").concat(c),!0)
return this.runtimeIncludes(l,"formatter")||(e=o,r=S(u="string"==typeof(u=c)?I(u):u,r),i=new Intl.DateTimeFormat(e,r),this.runtime[l]=Object.assign(function(e){return i.format(e)},{id:l,module:null,toString:function(){return e=o,n=S(t="string"==typeof(t=c)?I(t):t,n),["(function() {","var opt = ".concat(JSON.stringify(n),";"),"var dtf = new Intl.DateTimeFormat(".concat(JSON.stringify(e),", opt);"),"return function(value) { return dtf.format(value); }"].join("\n  ")+"\n})()"
var e,t,n},type:"formatter"})),l}return t.push(JSON.stringify(o)),s&&0<s.length&&(n&&this.options.strict&&(n=null),s=s.map(function(e){return a.token(e,n)}),t.push("("+(s.join(" + ")||'""')+").trim()")),this.setFormatter("date"),"date"},Ae.prototype.setNumberFormatter=function(e,t,n){var r=this,i=e.param,c=this.plural.locale
if(!i||0===i.length)return t.unshift(JSON.stringify(c)),t.push("0"),this.setRuntimeFn("number"),"number"
if(t.push(JSON.stringify(c)),1===i.length&&"content"===i[0].type){var a=i[0].value.trim()
switch(a){case"currency":return t.push(JSON.stringify(this.options.currency)),this.setFormatter("numberCurrency"),"numberCurrency"
case"integer":return this.setFormatter("numberInteger"),"numberInteger"
case"percent":return this.setFormatter("numberPercent"),"numberPercent"}var s=a.match(/^currency:([A-Z]+)$/)
if(s)return t.push(JSON.stringify(s[1])),this.setFormatter("numberCurrency"),"numberCurrency"
var o,e=xe("number_".concat(c,"_").concat(a),!0)
return this.runtimeIncludes(e,"formatter")||(o=this.options.currency,s=function(e,t,n){var t=B(c,e="string"==typeof e?0===e.indexOf("::")?ee(e.slice(2),n):K(e,t,n):e),n=j(e,n),r=R(e),i=new Intl.NumberFormat(t,n)
if(e.affix){var a=(n=p(e.affix.pos,2))[0],s=n[1],o=(e=p(e.affix.neg||["",""],2))[0],u=e[1]
return function(e){var t=i.format(r(e))
return e<0?"".concat(o).concat(t).concat(u):"".concat(a).concat(t).concat(s)}}return function(e){return i.format(r(e))}}(a,o),this.runtime[e]=Object.assign(s,{id:null,module:null,toString:function(){return te(c,a,o)},type:"formatter"})),e}n&&this.options.strict&&(n=null)
i=i.map(function(e){return r.token(e,n)})
return t.push("("+(i.join(" + ")||'""')+").trim()"),t.push(JSON.stringify(this.options.currency)),this.setFormatter("numberFmt"),"numberFmt"},Ae)
function Ae(e){this.arguments=[],this.runtime={},this.options=e}function Ee(e){return e in _e}var Ce=function(e){return 1==e?"one":"other"},Ie=function(e){return 0==e||1==e?"one":"other"},Te=function(e){return 0<=e&&e<=1?"one":"other"},Pe=function(e){var t=!String(e).split(".")[1]
return 1==e&&t?"one":"other"},Ne=function(e){return"other"},Oe=function(e){return 1==e?"one":2==e?"two":"other"},Fe=Object.freeze({__proto__:null,af:Ce,ak:Ie,am:Te,an:Ce,ar:function(e){var t=String(e).split("."),t=Number(t[0])==e&&t[0].slice(-2)
return 0==e?"zero":1==e?"one":2==e?"two":3<=t&&t<=10?"few":11<=t&&t<=99?"many":"other"},ars:function(e){var t=String(e).split("."),t=Number(t[0])==e&&t[0].slice(-2)
return 0==e?"zero":1==e?"one":2==e?"two":3<=t&&t<=10?"few":11<=t&&t<=99?"many":"other"},as:Te,asa:Ce,ast:Pe,az:Ce,bal:Ce,be:function(e){var t=String(e).split("."),n=Number(t[0])==e,e=n&&t[0].slice(-1),t=n&&t[0].slice(-2)
return 1==e&&11!=t?"one":2<=e&&e<=4&&(t<12||14<t)?"few":n&&0==e||5<=e&&e<=9||11<=t&&t<=14?"many":"other"},bem:Ce,bez:Ce,bg:Ce,bho:Ie,bm:Ne,bn:Te,bo:Ne,br:function(e){var t=String(e).split("."),n=Number(t[0])==e,r=n&&t[0].slice(-1),i=n&&t[0].slice(-2),t=n&&t[0].slice(-6)
return 1==r&&11!=i&&71!=i&&91!=i?"one":2==r&&12!=i&&72!=i&&92!=i?"two":(3==r||4==r||9==r)&&(i<10||19<i)&&(i<70||79<i)&&(i<90||99<i)?"few":0!=e&&n&&0==t?"many":"other"},brx:Ce,bs:function(e){var t=(i=String(e).split("."))[0],n=i[1]||"",r=!i[1],e=t.slice(-1),i=t.slice(-2),t=n.slice(-1),n=n.slice(-2)
return r&&1==e&&11!=i||1==t&&11!=n?"one":r&&2<=e&&e<=4&&(i<12||14<i)||2<=t&&t<=4&&(n<12||14<n)?"few":"other"},ca:Pe,ce:Ce,ceb:function(e){var t=(r=String(e).split("."))[0],n=r[1]||"",e=!r[1],r=t.slice(-1),n=n.slice(-1)
return e&&(1==t||2==t||3==t)||e&&4!=r&&6!=r&&9!=r||!e&&4!=n&&6!=n&&9!=n?"one":"other"},cgg:Ce,chr:Ce,ckb:Ce,cs:function(e){var t=(n=String(e).split("."))[0],n=!n[1]
return 1==e&&n?"one":2<=t&&t<=4&&n?"few":n?"other":"many"},cy:function(e){return 0==e?"zero":1==e?"one":2==e?"two":3==e?"few":6==e?"many":"other"},da:function(e){var t=(n=String(e).split("."))[0],n=Number(n[0])==e
return 1!=e&&(n||0!=t&&1!=t)?"other":"one"},de:Pe,doi:Te,dsb:function(e){var t=(n=String(e).split("."))[0],e=n[1]||"",n=!n[1],t=t.slice(-2),e=e.slice(-2)
return n&&1==t||1==e?"one":n&&2==t||2==e?"two":n&&(3==t||4==t)||3==e||4==e?"few":"other"},dv:Ce,dz:Ne,ee:Ce,el:Ce,en:Pe,eo:Ce,es:function(e){var t=(r=String(e).split("."))[0],n=!r[1],r=t.slice(-6)
return 1==e?"one":0!=t&&0==r&&n?"many":"other"},et:Pe,eu:Ce,fa:Te,ff:function(e){return 0<=e&&e<2?"one":"other"},fi:Pe,fil:function(e){var t=(r=String(e).split("."))[0],n=r[1]||"",e=!r[1],r=t.slice(-1),n=n.slice(-1)
return e&&(1==t||2==t||3==t)||e&&4!=r&&6!=r&&9!=r||!e&&4!=n&&6!=n&&9!=n?"one":"other"},fo:Ce,fr:function(e){var t=(r=String(e).split("."))[0],n=!r[1],r=t.slice(-6)
return 0<=e&&e<2?"one":0!=t&&0==r&&n?"many":"other"},fur:Ce,fy:Pe,ga:function(e){var t=String(e).split("."),t=Number(t[0])==e
return 1==e?"one":2==e?"two":t&&3<=e&&e<=6?"few":t&&7<=e&&e<=10?"many":"other"},gd:function(e){var t=String(e).split("."),t=Number(t[0])==e
return 1==e||11==e?"one":2==e||12==e?"two":t&&3<=e&&e<=10||t&&13<=e&&e<=19?"few":"other"},gl:Pe,gsw:Ce,gu:Te,guw:Ie,gv:function(e){var t=(n=String(e).split("."))[0],e=!n[1],n=t.slice(-1),t=t.slice(-2)
return e&&1==n?"one":e&&2==n?"two":!e||0!=t&&20!=t&&40!=t&&60!=t&&80!=t?e?"other":"many":"few"},ha:Ce,haw:Ce,he:function(e){var t=(i=String(e).split("."))[0],n=!i[1],r=Number(i[0])==e,i=r&&i[0].slice(-1)
return 1==e&&n?"one":2==t&&n?"two":n&&(e<0||10<e)&&r&&0==i?"many":"other"},hi:Te,hnj:Ne,hr:function(e){var t=(i=String(e).split("."))[0],n=i[1]||"",r=!i[1],e=t.slice(-1),i=t.slice(-2),t=n.slice(-1),n=n.slice(-2)
return r&&1==e&&11!=i||1==t&&11!=n?"one":r&&2<=e&&e<=4&&(i<12||14<i)||2<=t&&t<=4&&(n<12||14<n)?"few":"other"},hsb:function(e){var t=(n=String(e).split("."))[0],e=n[1]||"",n=!n[1],t=t.slice(-2),e=e.slice(-2)
return n&&1==t||1==e?"one":n&&2==t||2==e?"two":n&&(3==t||4==t)||3==e||4==e?"few":"other"},hu:Ce,hy:function(e){return 0<=e&&e<2?"one":"other"},ia:Pe,id:Ne,ig:Ne,ii:Ne,io:Pe,is:function(e){var t=(n=String(e).split("."))[0],n=Number(n[0])==e,e=t.slice(-1),t=t.slice(-2)
return n&&1==e&&11!=t||!n?"one":"other"},it:function(e){var t=(r=String(e).split("."))[0],n=!r[1],r=t.slice(-6)
return 1==e&&n?"one":0!=t&&0==r&&n?"many":"other"},iu:Oe,ja:Ne,jbo:Ne,jgo:Ce,jmc:Ce,jv:Ne,jw:Ne,ka:Ce,kab:function(e){return 0<=e&&e<2?"one":"other"},kaj:Ce,kcg:Ce,kde:Ne,kea:Ne,kk:Ce,kkj:Ce,kl:Ce,km:Ne,kn:Te,ko:Ne,ks:Ce,ksb:Ce,ksh:function(e){return 0==e?"zero":1==e?"one":"other"},ku:Ce,kw:function(e){var t=String(e).split("."),n=Number(t[0])==e,r=n&&t[0].slice(-2),i=n&&t[0].slice(-3),a=n&&t[0].slice(-5),t=n&&t[0].slice(-6)
return 0==e?"zero":1==e?"one":2==r||22==r||42==r||62==r||82==r||n&&0==i&&(1e3<=a&&a<=2e4||4e4==a||6e4==a||8e4==a)||0!=e&&1e5==t?"two":3==r||23==r||43==r||63==r||83==r?"few":1==e||1!=r&&21!=r&&41!=r&&61!=r&&81!=r?"other":"many"},ky:Ce,lag:function(e){var t=String(e).split(".")[0]
return 0==e?"zero":0!=t&&1!=t||0==e?"other":"one"},lb:Ce,lg:Ce,lij:Pe,lkt:Ne,ln:Ie,lo:Ne,lt:function(e){var t=(r=String(e).split("."))[1]||"",n=Number(r[0])==e,e=n&&r[0].slice(-1),r=n&&r[0].slice(-2)
return 1==e&&(r<11||19<r)?"one":2<=e&&e<=9&&(r<11||19<r)?"few":0!=t?"many":"other"},lv:function(e){var t=(a=(i=String(e).split("."))[1]||"").length,n=Number(i[0])==e,r=n&&i[0].slice(-1),e=n&&i[0].slice(-2),i=a.slice(-2),a=a.slice(-1)
return n&&0==r||11<=e&&e<=19||2==t&&11<=i&&i<=19?"zero":1==r&&11!=e||2==t&&1==a&&11!=i||2!=t&&1==a?"one":"other"},mas:Ce,mg:Ie,mgo:Ce,mk:function(e){var t=(i=String(e).split("."))[0],n=i[1]||"",r=!i[1],e=t.slice(-1),i=t.slice(-2),t=n.slice(-1),n=n.slice(-2)
return r&&1==e&&11!=i||1==t&&11!=n?"one":"other"},ml:Ce,mn:Ce,mo:function(e){var t=!(n=String(e).split("."))[1],n=Number(n[0])==e&&n[0].slice(-2)
return 1==e&&t?"one":!t||0==e||2<=n&&n<=19?"few":"other"},mr:Ce,ms:Ne,mt:function(e){var t=String(e).split("."),t=Number(t[0])==e&&t[0].slice(-2)
return 1==e?"one":0==e||2<=t&&t<=10?"few":11<=t&&t<=19?"many":"other"},my:Ne,nah:Ce,naq:Oe,nb:Ce,nd:Ce,ne:Ce,nl:Pe,nn:Ce,nnh:Ce,no:Ce,nqo:Ne,nr:Ce,nso:Ie,ny:Ce,nyn:Ce,om:Ce,or:Ce,os:Ce,osa:Ne,pa:Ie,pap:Ce,pcm:Te,pl:function(e){var t=(i=String(e).split("."))[0],n=!i[1],r=t.slice(-1),i=t.slice(-2)
return 1==e&&n?"one":n&&2<=r&&r<=4&&(i<12||14<i)?"few":n&&1!=t&&(0==r||1==r)||n&&5<=r&&r<=9||n&&12<=i&&i<=14?"many":"other"},prg:function(e){var t=(a=(i=String(e).split("."))[1]||"").length,n=Number(i[0])==e,r=n&&i[0].slice(-1),e=n&&i[0].slice(-2),i=a.slice(-2),a=a.slice(-1)
return n&&0==r||11<=e&&e<=19||2==t&&11<=i&&i<=19?"zero":1==r&&11!=e||2==t&&1==a&&11!=i||2!=t&&1==a?"one":"other"},ps:Ce,pt:function(e){var t=(n=String(e).split("."))[0],e=!n[1],n=t.slice(-6)
return 0==t||1==t?"one":0!=t&&0==n&&e?"many":"other"},pt_PT:function(e){var t=(r=String(e).split("."))[0],n=!r[1],r=t.slice(-6)
return 1==e&&n?"one":0!=t&&0==r&&n?"many":"other"},rm:Ce,ro:function(e){var t=!(n=String(e).split("."))[1],n=Number(n[0])==e&&n[0].slice(-2)
return 1==e&&t?"one":!t||0==e||2<=n&&n<=19?"few":"other"},rof:Ce,ru:function(e){var t=(n=String(e).split("."))[0],e=!n[1],n=t.slice(-1),t=t.slice(-2)
return e&&1==n&&11!=t?"one":e&&2<=n&&n<=4&&(t<12||14<t)?"few":e&&0==n||e&&5<=n&&n<=9||e&&11<=t&&t<=14?"many":"other"},rwk:Ce,sah:Ne,saq:Ce,sat:Oe,sc:Pe,scn:Pe,sd:Ce,sdh:Ce,se:Oe,seh:Ce,ses:Ne,sg:Ne,sh:function(e){var t=(i=String(e).split("."))[0],n=i[1]||"",r=!i[1],e=t.slice(-1),i=t.slice(-2),t=n.slice(-1),n=n.slice(-2)
return r&&1==e&&11!=i||1==t&&11!=n?"one":r&&2<=e&&e<=4&&(i<12||14<i)||2<=t&&t<=4&&(n<12||14<n)?"few":"other"},shi:function(e){var t=String(e).split("."),t=Number(t[0])==e
return 0<=e&&e<=1?"one":t&&2<=e&&e<=10?"few":"other"},si:function(e){var t=(n=String(e).split("."))[0],n=n[1]||""
return 0==e||1==e||0==t&&1==n?"one":"other"},sk:function(e){var t=(n=String(e).split("."))[0],n=!n[1]
return 1==e&&n?"one":2<=t&&t<=4&&n?"few":n?"other":"many"},sl:function(e){var e=(t=String(e).split("."))[0],t=!t[1],e=e.slice(-2)
return t&&1==e?"one":t&&2==e?"two":t&&(3==e||4==e)||!t?"few":"other"},sma:Oe,smi:Oe,smj:Oe,smn:Oe,sms:Oe,sn:Ce,so:Ce,sq:Ce,sr:function(e){var t=(i=String(e).split("."))[0],n=i[1]||"",r=!i[1],e=t.slice(-1),i=t.slice(-2),t=n.slice(-1),n=n.slice(-2)
return r&&1==e&&11!=i||1==t&&11!=n?"one":r&&2<=e&&e<=4&&(i<12||14<i)||2<=t&&t<=4&&(n<12||14<n)?"few":"other"},ss:Ce,ssy:Ce,st:Ce,su:Ne,sv:Pe,sw:Pe,syr:Ce,ta:Ce,te:Ce,teo:Ce,th:Ne,ti:Ie,tig:Ce,tk:Ce,tl:function(e){var t=(r=String(e).split("."))[0],n=r[1]||"",e=!r[1],r=t.slice(-1),n=n.slice(-1)
return e&&(1==t||2==t||3==t)||e&&4!=r&&6!=r&&9!=r||!e&&4!=n&&6!=n&&9!=n?"one":"other"},tn:Ce,to:Ne,tpi:Ne,tr:Ce,ts:Ce,tzm:function(e){var t=String(e).split("."),t=Number(t[0])==e
return 0==e||1==e||t&&11<=e&&e<=99?"one":"other"},ug:Ce,uk:function(e){var t=(n=String(e).split("."))[0],e=!n[1],n=t.slice(-1),t=t.slice(-2)
return e&&1==n&&11!=t?"one":e&&2<=n&&n<=4&&(t<12||14<t)?"few":e&&0==n||e&&5<=n&&n<=9||e&&11<=t&&t<=14?"many":"other"},und:Ne,ur:Pe,uz:Ce,ve:Ce,vi:Ne,vo:Ce,vun:Ce,wa:Ie,wae:Ce,wo:Ne,xh:Ce,xog:Ce,yi:Pe,yo:Ne,yue:Ne,zh:Ne,zu:Te}),De="zero",Le="two",Ie={cardinal:[Be="one",Oe="other"],ordinal:[Oe]},Ce={cardinal:[Be,Oe],ordinal:[Be,Oe]},Pe={cardinal:[Oe],ordinal:[Oe]},Ne={cardinal:[Be,ie="few",re="many",Oe],ordinal:[Oe]},Te={cardinal:[Be,Le,Oe],ordinal:[Oe]},Me=Object.freeze({__proto__:null,af:Ie,ak:Ie,am:Ie,an:Ie,ar:{cardinal:[De,Be,Le,ie,re,Oe],ordinal:[Oe]},ars:{cardinal:[De,Be,Le,ie,re,Oe],ordinal:[Oe]},as:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,re,Oe]},asa:Ie,ast:Ie,az:{cardinal:[Be,Oe],ordinal:[Be,ie,re,Oe]},bal:Ce,be:{cardinal:[Be,ie,re,Oe],ordinal:[ie,Oe]},bem:Ie,bez:Ie,bg:Ie,bho:Ie,bm:Pe,bn:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,re,Oe]},bo:Pe,br:{cardinal:[Be,Le,ie,re,Oe],ordinal:[Oe]},brx:Ie,bs:{cardinal:[Be,ie,Oe],ordinal:[Oe]},ca:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,Oe]},ce:Ie,ceb:Ie,cgg:Ie,chr:Ie,ckb:Ie,cs:Ne,cy:{cardinal:[De,Be,Le,ie,re,Oe],ordinal:[De,Be,Le,ie,re,Oe]},da:Ie,de:Ie,doi:Ie,dsb:{cardinal:[Be,Le,ie,Oe],ordinal:[Oe]},dv:Ie,dz:Pe,ee:Ie,el:Ie,en:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,Oe]},eo:Ie,es:{cardinal:[Be,re,Oe],ordinal:[Oe]},et:Ie,eu:Ie,fa:Ie,ff:Ie,fi:Ie,fil:Ce,fo:Ie,fr:{cardinal:[Be,re,Oe],ordinal:[Be,Oe]},fur:Ie,fy:Ie,ga:{cardinal:[Be,Le,ie,re,Oe],ordinal:[Be,Oe]},gd:{cardinal:[Be,Le,ie,Oe],ordinal:[Be,Le,ie,Oe]},gl:Ie,gsw:Ie,gu:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,re,Oe]},guw:Ie,gv:{cardinal:[Be,Le,ie,re,Oe],ordinal:[Oe]},ha:Ie,haw:Ie,he:{cardinal:[Be,Le,re,Oe],ordinal:[Oe]},hi:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,re,Oe]},hnj:Pe,hr:{cardinal:[Be,ie,Oe],ordinal:[Oe]},hsb:{cardinal:[Be,Le,ie,Oe],ordinal:[Oe]},hu:Ce,hy:Ce,ia:Ie,id:Pe,ig:Pe,ii:Pe,io:Ie,is:Ie,it:{cardinal:[Be,re,Oe],ordinal:[re,Oe]},iu:Te,ja:Pe,jbo:Pe,jgo:Ie,jmc:Ie,jv:Pe,jw:Pe,ka:{cardinal:[Be,Oe],ordinal:[Be,re,Oe]},kab:Ie,kaj:Ie,kcg:Ie,kde:Pe,kea:Pe,kk:{cardinal:[Be,Oe],ordinal:[re,Oe]},kkj:Ie,kl:Ie,km:Pe,kn:Ie,ko:Pe,ks:Ie,ksb:Ie,ksh:{cardinal:[De,Be,Oe],ordinal:[Oe]},ku:Ie,kw:{cardinal:[De,Be,Le,ie,re,Oe],ordinal:[Be,re,Oe]},ky:Ie,lag:{cardinal:[De,Be,Oe],ordinal:[Oe]},lb:Ie,lg:Ie,lij:{cardinal:[Be,Oe],ordinal:[re,Oe]},lkt:Pe,ln:Ie,lo:{cardinal:[Oe],ordinal:[Be,Oe]},lt:Ne,lv:{cardinal:[De,Be,Oe],ordinal:[Oe]},mas:Ie,mg:Ie,mgo:Ie,mk:{cardinal:[Be,Oe],ordinal:[Be,Le,re,Oe]},ml:Ie,mn:Ie,mo:{cardinal:[Be,ie,Oe],ordinal:[Be,Oe]},mr:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,Oe]},ms:{cardinal:[Oe],ordinal:[Be,Oe]},mt:Ne,my:Pe,nah:Ie,naq:Te,nb:Ie,nd:Ie,ne:Ce,nl:Ie,nn:Ie,nnh:Ie,no:Ie,nqo:Pe,nr:Ie,nso:Ie,ny:Ie,nyn:Ie,om:Ie,or:{cardinal:[Be,Oe],ordinal:[Be,Le,ie,re,Oe]},os:Ie,osa:Pe,pa:Ie,pap:Ie,pcm:Ie,pl:Ne,prg:{cardinal:[De,Be,Oe],ordinal:[Oe]},ps:Ie,pt:{cardinal:[Be,re,Oe],ordinal:[Oe]},pt_PT:{cardinal:[Be,re,Oe],ordinal:[Oe]},rm:Ie,ro:{cardinal:[Be,ie,Oe],ordinal:[Be,Oe]},rof:Ie,ru:Ne,rwk:Ie,sah:Pe,saq:Ie,sat:Te,sc:{cardinal:[Be,Oe],ordinal:[re,Oe]},scn:{cardinal:[Be,Oe],ordinal:[re,Oe]},sd:Ie,sdh:Ie,se:Te,seh:Ie,ses:Pe,sg:Pe,sh:{cardinal:[Be,ie,Oe],ordinal:[Oe]},shi:{cardinal:[Be,ie,Oe],ordinal:[Oe]},si:Ie,sk:Ne,sl:{cardinal:[Be,Le,ie,Oe],ordinal:[Oe]},sma:Te,smi:Te,smj:Te,smn:Te,sms:Te,sn:Ie,so:Ie,sq:{cardinal:[Be,Oe],ordinal:[Be,re,Oe]},sr:{cardinal:[Be,ie,Oe],ordinal:[Oe]},ss:Ie,ssy:Ie,st:Ie,su:Pe,sv:Ce,sw:Ie,syr:Ie,ta:Ie,te:Ie,teo:Ie,th:Pe,ti:Ie,tig:Ie,tk:{cardinal:[Be,Oe],ordinal:[ie,Oe]},tl:Ce,tn:Ie,to:Pe,tpi:Pe,tr:Ie,ts:Ie,tzm:Ie,ug:Ie,uk:{cardinal:[Be,ie,re,Oe],ordinal:[ie,Oe]},und:Pe,ur:Ie,uz:Ie,ve:Ie,vi:{cardinal:[Oe],ordinal:[Be,Oe]},vo:Ie,vun:Ie,wa:Ie,wae:Ie,wo:Pe,xh:Ie,xog:Ie,yi:Ie,yo:Pe,yue:Pe,zh:Pe,zu:Ie}),re=function(e,t){return!t&&1==e?"one":"other"},ie=function(e,t){return!t&&(0==e||1==e)?"one":"other"},Be=function(e,t){return!t&&0<=e&&e<=1?"one":"other"},Oe=function(e,t){var n=!String(e).split(".")[1]
return!t&&1==e&&n?"one":"other"},Pe=function(e,t){return"other"},Ie=function(e,t){return t?"other":1==e?"one":2==e?"two":"other"},Ve=Object.freeze({__proto__:null,af:re,ak:ie,am:Be,an:re,ar:function(e,t){var n=String(e).split("."),n=Number(n[0])==e&&n[0].slice(-2)
return t?"other":0==e?"zero":1==e?"one":2==e?"two":3<=n&&n<=10?"few":11<=n&&n<=99?"many":"other"},ars:function(e,t){var n=String(e).split("."),n=Number(n[0])==e&&n[0].slice(-2)
return t?"other":0==e?"zero":1==e?"one":2==e?"two":3<=n&&n<=10?"few":11<=n&&n<=99?"many":"other"},as:function(e,t){return t?1==e||5==e||7==e||8==e||9==e||10==e?"one":2==e||3==e?"two":4==e?"few":6==e?"many":"other":0<=e&&e<=1?"one":"other"},asa:re,ast:Oe,az:function(e,t){var n=String(e).split(".")[0],r=n.slice(-1),i=n.slice(-2),a=n.slice(-3)
return t?1==r||2==r||5==r||7==r||8==r||20==i||50==i||70==i||80==i?"one":3==r||4==r||100==a||200==a||300==a||400==a||500==a||600==a||700==a||800==a||900==a?"few":0==n||6==r||40==i||60==i||90==i?"many":"other":1==e?"one":"other"},bal:function(e,t){return 1==e?"one":"other"},be:function(e,t){var n=String(e).split("."),r=Number(n[0])==e,e=r&&n[0].slice(-1),n=r&&n[0].slice(-2)
return t?2!=e&&3!=e||12==n||13==n?"other":"few":1==e&&11!=n?"one":2<=e&&e<=4&&(n<12||14<n)?"few":r&&0==e||5<=e&&e<=9||11<=n&&n<=14?"many":"other"},bem:re,bez:re,bg:re,bho:ie,bm:Pe,bn:function(e,t){return t?1==e||5==e||7==e||8==e||9==e||10==e?"one":2==e||3==e?"two":4==e?"few":6==e?"many":"other":0<=e&&e<=1?"one":"other"},bo:Pe,br:function(e,t){var n=String(e).split("."),r=Number(n[0])==e,i=r&&n[0].slice(-1),a=r&&n[0].slice(-2),n=r&&n[0].slice(-6)
return t?"other":1==i&&11!=a&&71!=a&&91!=a?"one":2==i&&12!=a&&72!=a&&92!=a?"two":(3==i||4==i||9==i)&&(a<10||19<a)&&(a<70||79<a)&&(a<90||99<a)?"few":0!=e&&r&&0==n?"many":"other"},brx:re,bs:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],e=n.slice(-1),a=n.slice(-2),n=r.slice(-1),r=r.slice(-2)
return t?"other":i&&1==e&&11!=a||1==n&&11!=r?"one":i&&2<=e&&e<=4&&(a<12||14<a)||2<=n&&n<=4&&(r<12||14<r)?"few":"other"},ca:function(e,t){var n=!String(e).split(".")[1]
return t?1==e||3==e?"one":2==e?"two":4==e?"few":"other":1==e&&n?"one":"other"},ce:re,ceb:function(e,t){var n=(i=String(e).split("."))[0],r=i[1]||"",e=!i[1],i=n.slice(-1),r=r.slice(-1)
return!t&&(e&&(1==n||2==n||3==n)||e&&4!=i&&6!=i&&9!=i||!e&&4!=r&&6!=r&&9!=r)?"one":"other"},cgg:re,chr:re,ckb:re,cs:function(e,t){var n=(r=String(e).split("."))[0],r=!r[1]
return t?"other":1==e&&r?"one":2<=n&&n<=4&&r?"few":r?"other":"many"},cy:function(e,t){return t?0==e||7==e||8==e||9==e?"zero":1==e?"one":2==e?"two":3==e||4==e?"few":5==e||6==e?"many":"other":0==e?"zero":1==e?"one":2==e?"two":3==e?"few":6==e?"many":"other"},da:function(e,t){var n=(r=String(e).split("."))[0],r=Number(r[0])==e
return t||1!=e&&(r||0!=n&&1!=n)?"other":"one"},de:Oe,doi:Be,dsb:function(e,t){var n=(r=String(e).split("."))[0],e=r[1]||"",r=!r[1],n=n.slice(-2),e=e.slice(-2)
return t?"other":r&&1==n||1==e?"one":r&&2==n||2==e?"two":r&&(3==n||4==n)||3==e||4==e?"few":"other"},dv:re,dz:Pe,ee:re,el:re,en:function(e,t){var n=!(a=String(e).split("."))[1],r=Number(a[0])==e,i=r&&a[0].slice(-1),a=r&&a[0].slice(-2)
return t?1==i&&11!=a?"one":2==i&&12!=a?"two":3==i&&13!=a?"few":"other":1==e&&n?"one":"other"},eo:re,es:function(e,t){var n=(i=String(e).split("."))[0],r=!i[1],i=n.slice(-6)
return t?"other":1==e?"one":0!=n&&0==i&&r?"many":"other"},et:Oe,eu:re,fa:Be,ff:function(e,t){return!t&&0<=e&&e<2?"one":"other"},fi:Oe,fil:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],a=n.slice(-1),r=r.slice(-1)
return t?1==e?"one":"other":i&&(1==n||2==n||3==n)||i&&4!=a&&6!=a&&9!=a||!i&&4!=r&&6!=r&&9!=r?"one":"other"},fo:re,fr:function(e,t){var n=(i=String(e).split("."))[0],r=!i[1],i=n.slice(-6)
return t?1==e?"one":"other":0<=e&&e<2?"one":0!=n&&0==i&&r?"many":"other"},fur:re,fy:Oe,ga:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return t?1==e?"one":"other":1==e?"one":2==e?"two":n&&3<=e&&e<=6?"few":n&&7<=e&&e<=10?"many":"other"},gd:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return t?1==e||11==e?"one":2==e||12==e?"two":3==e||13==e?"few":"other":1==e||11==e?"one":2==e||12==e?"two":n&&3<=e&&e<=10||n&&13<=e&&e<=19?"few":"other"},gl:Oe,gsw:re,gu:function(e,t){return t?1==e?"one":2==e||3==e?"two":4==e?"few":6==e?"many":"other":0<=e&&e<=1?"one":"other"},guw:ie,gv:function(e,t){var n=(r=String(e).split("."))[0],e=!r[1],r=n.slice(-1),n=n.slice(-2)
return t?"other":e&&1==r?"one":e&&2==r?"two":!e||0!=n&&20!=n&&40!=n&&60!=n&&80!=n?e?"other":"many":"few"},ha:re,haw:re,he:function(e,t){var n=(a=String(e).split("."))[0],r=!a[1],i=Number(a[0])==e,a=i&&a[0].slice(-1)
return t?"other":1==e&&r?"one":2==n&&r?"two":r&&(e<0||10<e)&&i&&0==a?"many":"other"},hi:function(e,t){return t?1==e?"one":2==e||3==e?"two":4==e?"few":6==e?"many":"other":0<=e&&e<=1?"one":"other"},hnj:Pe,hr:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],e=n.slice(-1),a=n.slice(-2),n=r.slice(-1),r=r.slice(-2)
return t?"other":i&&1==e&&11!=a||1==n&&11!=r?"one":i&&2<=e&&e<=4&&(a<12||14<a)||2<=n&&n<=4&&(r<12||14<r)?"few":"other"},hsb:function(e,t){var n=(r=String(e).split("."))[0],e=r[1]||"",r=!r[1],n=n.slice(-2),e=e.slice(-2)
return t?"other":r&&1==n||1==e?"one":r&&2==n||2==e?"two":r&&(3==n||4==n)||3==e||4==e?"few":"other"},hu:function(e,t){return t?1==e||5==e?"one":"other":1==e?"one":"other"},hy:function(e,t){return t?1==e?"one":"other":0<=e&&e<2?"one":"other"},ia:Oe,id:Pe,ig:Pe,ii:Pe,io:Oe,is:function(e,t){var n=(r=String(e).split("."))[0],r=Number(r[0])==e,e=n.slice(-1),n=n.slice(-2)
return!t&&(r&&1==e&&11!=n||!r)?"one":"other"},it:function(e,t){var n=(i=String(e).split("."))[0],r=!i[1],i=n.slice(-6)
return t?11==e||8==e||80==e||800==e?"many":"other":1==e&&r?"one":0!=n&&0==i&&r?"many":"other"},iu:Ie,ja:Pe,jbo:Pe,jgo:re,jmc:re,jv:Pe,jw:Pe,ka:function(e,t){var n=String(e).split(".")[0],r=n.slice(-2)
return t?1==n?"one":0==n||2<=r&&r<=20||40==r||60==r||80==r?"many":"other":1==e?"one":"other"},kab:function(e,t){return!t&&0<=e&&e<2?"one":"other"},kaj:re,kcg:re,kde:Pe,kea:Pe,kk:function(e,t){var n=String(e).split("."),r=Number(n[0])==e,n=r&&n[0].slice(-1)
return t?6==n||9==n||r&&0==n&&0!=e?"many":"other":1==e?"one":"other"},kkj:re,kl:re,km:Pe,kn:Be,ko:Pe,ks:re,ksb:re,ksh:function(e,t){return t?"other":0==e?"zero":1==e?"one":"other"},ku:re,kw:function(e,t){var n=String(e).split("."),r=Number(n[0])==e,i=r&&n[0].slice(-2),a=r&&n[0].slice(-3),s=r&&n[0].slice(-5),n=r&&n[0].slice(-6)
return t?r&&1<=e&&e<=4||1<=i&&i<=4||21<=i&&i<=24||41<=i&&i<=44||61<=i&&i<=64||81<=i&&i<=84?"one":5==e||5==i?"many":"other":0==e?"zero":1==e?"one":2==i||22==i||42==i||62==i||82==i||r&&0==a&&(1e3<=s&&s<=2e4||4e4==s||6e4==s||8e4==s)||0!=e&&1e5==n?"two":3==i||23==i||43==i||63==i||83==i?"few":1==e||1!=i&&21!=i&&41!=i&&61!=i&&81!=i?"other":"many"},ky:re,lag:function(e,t){var n=String(e).split(".")[0]
return t?"other":0==e?"zero":0!=n&&1!=n||0==e?"other":"one"},lb:re,lg:re,lij:function(e,t){var n=!(r=String(e).split("."))[1],r=Number(r[0])==e
return t?11==e||8==e||r&&80<=e&&e<=89||r&&800<=e&&e<=899?"many":"other":1==e&&n?"one":"other"},lkt:Pe,ln:ie,lo:function(e,t){return t&&1==e?"one":"other"},lt:function(e,t){var n=(i=String(e).split("."))[1]||"",r=Number(i[0])==e,e=r&&i[0].slice(-1),i=r&&i[0].slice(-2)
return t?"other":1==e&&(i<11||19<i)?"one":2<=e&&e<=9&&(i<11||19<i)?"few":0!=n?"many":"other"},lv:function(e,t){var n=(s=(a=String(e).split("."))[1]||"").length,r=Number(a[0])==e,i=r&&a[0].slice(-1),e=r&&a[0].slice(-2),a=s.slice(-2),s=s.slice(-1)
return t?"other":r&&0==i||11<=e&&e<=19||2==n&&11<=a&&a<=19?"zero":1==i&&11!=e||2==n&&1==s&&11!=a||2!=n&&1==s?"one":"other"},mas:re,mg:ie,mgo:re,mk:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],e=n.slice(-1),a=n.slice(-2),n=r.slice(-1),r=r.slice(-2)
return t?1==e&&11!=a?"one":2==e&&12!=a?"two":7!=e&&8!=e||17==a||18==a?"other":"many":i&&1==e&&11!=a||1==n&&11!=r?"one":"other"},ml:re,mn:re,mo:function(e,t){var n=!(r=String(e).split("."))[1],r=Number(r[0])==e&&r[0].slice(-2)
return t?1==e?"one":"other":1==e&&n?"one":!n||0==e||2<=r&&r<=19?"few":"other"},mr:function(e,t){return t?1==e?"one":2==e||3==e?"two":4==e?"few":"other":1==e?"one":"other"},ms:function(e,t){return t&&1==e?"one":"other"},mt:function(e,t){var n=String(e).split("."),n=Number(n[0])==e&&n[0].slice(-2)
return t?"other":1==e?"one":0==e||2<=n&&n<=10?"few":11<=n&&n<=19?"many":"other"},my:Pe,nah:re,naq:Ie,nb:re,nd:re,ne:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return t?n&&1<=e&&e<=4?"one":"other":1==e?"one":"other"},nl:Oe,nn:re,nnh:re,no:re,nqo:Pe,nr:re,nso:ie,ny:re,nyn:re,om:re,or:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return t?1==e||5==e||n&&7<=e&&e<=9?"one":2==e||3==e?"two":4==e?"few":6==e?"many":"other":1==e?"one":"other"},os:re,osa:Pe,pa:ie,pap:re,pcm:Be,pl:function(e,t){var n=(a=String(e).split("."))[0],r=!a[1],i=n.slice(-1),a=n.slice(-2)
return t?"other":1==e&&r?"one":r&&2<=i&&i<=4&&(a<12||14<a)?"few":r&&1!=n&&(0==i||1==i)||r&&5<=i&&i<=9||r&&12<=a&&a<=14?"many":"other"},prg:function(e,t){var n=(s=(a=String(e).split("."))[1]||"").length,r=Number(a[0])==e,i=r&&a[0].slice(-1),e=r&&a[0].slice(-2),a=s.slice(-2),s=s.slice(-1)
return t?"other":r&&0==i||11<=e&&e<=19||2==n&&11<=a&&a<=19?"zero":1==i&&11!=e||2==n&&1==s&&11!=a||2!=n&&1==s?"one":"other"},ps:re,pt:function(e,t){var n=(r=String(e).split("."))[0],e=!r[1],r=n.slice(-6)
return t?"other":0==n||1==n?"one":0!=n&&0==r&&e?"many":"other"},pt_PT:function(e,t){var n=(i=String(e).split("."))[0],r=!i[1],i=n.slice(-6)
return t?"other":1==e&&r?"one":0!=n&&0==i&&r?"many":"other"},rm:re,ro:function(e,t){var n=!(r=String(e).split("."))[1],r=Number(r[0])==e&&r[0].slice(-2)
return t?1==e?"one":"other":1==e&&n?"one":!n||0==e||2<=r&&r<=19?"few":"other"},rof:re,ru:function(e,t){var n=(r=String(e).split("."))[0],e=!r[1],r=n.slice(-1),n=n.slice(-2)
return t?"other":e&&1==r&&11!=n?"one":e&&2<=r&&r<=4&&(n<12||14<n)?"few":e&&0==r||e&&5<=r&&r<=9||e&&11<=n&&n<=14?"many":"other"},rwk:re,sah:Pe,saq:re,sat:Ie,sc:function(e,t){var n=!String(e).split(".")[1]
return t?11==e||8==e||80==e||800==e?"many":"other":1==e&&n?"one":"other"},scn:function(e,t){var n=!String(e).split(".")[1]
return t?11==e||8==e||80==e||800==e?"many":"other":1==e&&n?"one":"other"},sd:re,sdh:re,se:Ie,seh:re,ses:Pe,sg:Pe,sh:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],e=n.slice(-1),a=n.slice(-2),n=r.slice(-1),r=r.slice(-2)
return t?"other":i&&1==e&&11!=a||1==n&&11!=r?"one":i&&2<=e&&e<=4&&(a<12||14<a)||2<=n&&n<=4&&(r<12||14<r)?"few":"other"},shi:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return t?"other":0<=e&&e<=1?"one":n&&2<=e&&e<=10?"few":"other"},si:function(e,t){var n=(r=String(e).split("."))[0],r=r[1]||""
return!t&&(0==e||1==e||0==n&&1==r)?"one":"other"},sk:function(e,t){var n=(r=String(e).split("."))[0],r=!r[1]
return t?"other":1==e&&r?"one":2<=n&&n<=4&&r?"few":r?"other":"many"},sl:function(e,t){var e=(n=String(e).split("."))[0],n=!n[1],e=e.slice(-2)
return t?"other":n&&1==e?"one":n&&2==e?"two":n&&(3==e||4==e)||!n?"few":"other"},sma:Ie,smi:Ie,smj:Ie,smn:Ie,sms:Ie,sn:re,so:re,sq:function(e,t){var n=String(e).split("."),r=Number(n[0])==e,i=r&&n[0].slice(-1),n=r&&n[0].slice(-2)
return t?1==e?"one":4==i&&14!=n?"many":"other":1==e?"one":"other"},sr:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],e=n.slice(-1),a=n.slice(-2),n=r.slice(-1),r=r.slice(-2)
return t?"other":i&&1==e&&11!=a||1==n&&11!=r?"one":i&&2<=e&&e<=4&&(a<12||14<a)||2<=n&&n<=4&&(r<12||14<r)?"few":"other"},ss:re,ssy:re,st:re,su:Pe,sv:function(e,t){var n=!(a=String(e).split("."))[1],r=Number(a[0])==e,i=r&&a[0].slice(-1),a=r&&a[0].slice(-2)
return t?1!=i&&2!=i||11==a||12==a?"other":"one":1==e&&n?"one":"other"},sw:Oe,syr:re,ta:re,te:re,teo:re,th:Pe,ti:ie,tig:re,tk:function(e,t){var n=String(e).split("."),n=Number(n[0])==e&&n[0].slice(-1)
return t?6==n||9==n||10==e?"few":"other":1==e?"one":"other"},tl:function(e,t){var n=(a=String(e).split("."))[0],r=a[1]||"",i=!a[1],a=n.slice(-1),r=r.slice(-1)
return t?1==e?"one":"other":i&&(1==n||2==n||3==n)||i&&4!=a&&6!=a&&9!=a||!i&&4!=r&&6!=r&&9!=r?"one":"other"},tn:re,to:Pe,tpi:Pe,tr:re,ts:re,tzm:function(e,t){var n=String(e).split("."),n=Number(n[0])==e
return!t&&(0==e||1==e||n&&11<=e&&e<=99)?"one":"other"},ug:re,uk:function(e,t){var n=(a=String(e).split("."))[0],r=!a[1],e=(i=Number(a[0])==e)&&a[0].slice(-1),i=i&&a[0].slice(-2),a=n.slice(-1),n=n.slice(-2)
return t?3==e&&13!=i?"few":"other":r&&1==a&&11!=n?"one":r&&2<=a&&a<=4&&(n<12||14<n)?"few":r&&0==a||r&&5<=a&&a<=9||r&&11<=n&&n<=14?"many":"other"},und:Pe,ur:Oe,uz:re,ve:re,vi:function(e,t){return t&&1==e?"one":"other"},vo:re,vun:re,wa:ie,wae:re,wo:Pe,xh:re,xog:re,yi:Oe,yo:Pe,yue:Pe,zh:Pe,zu:Be})
function Re(e){if("string"!=typeof e||e.length<2)throw new RangeError("Invalid language tag: ".concat(e))
if(e.startsWith("pt-PT"))return"pt-PT"
var t=e.match(/.+?(?=[-_])/)
return t?t[0]:e}function je(e){if("function"==typeof e)return{isDefault:!1,id:xe(t=Re(e.name)),lc:t,locale:e.name,getPlural:e,cardinals:e.cardinals||[],ordinals:e.ordinals||[]}
var t,n=Re(e)
return(t=xe(n))in Ve?{isDefault:!0,id:t,lc:n,locale:e,getCardinal:Fe[t],getPlural:Ve[t],cardinals:Me[t].cardinal,ordinals:Me[t].ordinal}:null}function Ue(e){return xe(Re(e))in Ve}function qe(e,t){var n,r
this.plurals=[],this.options=Object.assign({biDiSupport:!1,currency:"USD",customFormatters:{},requireAllArguments:!1,returnType:"string",strict:t&&t.strictNumberSign||!1},t),"*"===e?this.plurals=(n=qe.defaultLocale,(t=Object.keys(Ve).filter(function(e){return e!==n})).unshift(n),t.map(je)):Array.isArray(e)?this.plurals=e.map(je).filter(Boolean):e&&(r=je(e))&&(this.plurals=[r]),0===this.plurals.length&&(r=je(qe.defaultLocale),this.plurals=[r])}return qe.escape=function(e,t){t=t?/[#{}]/g:/[{}]/g
return String(e).replace(t,"'$&'")},qe.supportedLocalesOf=function(e){return(Array.isArray(e)?e:[e]).filter(Ue)},qe.prototype.resolvedOptions=function(){return g(g({},this.options),{locale:this.plurals[0].locale,plurals:this.plurals})},qe.prototype.compile=function(e){var t,n,r=new Se(this.options),e="return "+r.compile(e,this.plurals[0]),i=[],a=[]
try{for(var s=b(Object.entries(r.runtime)),o=s.next();!o.done;o=s.next()){var u=y(o.value,2),c=u[0],l=u[1]
i.push(c),a.push(l)}}catch(e){t={error:e}}finally{try{o&&!o.done&&(n=s.return)&&n.call(s)}finally{if(t)throw t.error}}return(new(Function.bind.apply(Function,_(_([void 0],y(i),!1),[e],!1)))).apply(void 0,_([],y(a),!1))},qe.defaultLocale="en",qe},"object"==typeof w&&void 0!==g?g.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).MessageFormat=t()}.call(this)}.call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],4:[function(e,t,n){"use strict"
var r,i
r=void 0,i=function(e){var n=[509,0,227,0,150,4,294,9,1368,2,2,1,6,3,41,2,5,0,166,1,574,3,9,9,7,9,32,4,318,1,80,3,71,10,50,3,123,2,54,14,32,10,3,1,11,3,46,10,8,0,46,9,7,2,37,13,2,9,6,1,45,0,13,2,49,13,9,3,2,11,83,11,7,0,3,0,158,11,6,9,7,3,56,1,2,6,3,1,3,2,10,0,11,1,3,6,4,4,68,8,2,0,3,0,2,3,2,4,2,0,15,1,83,17,10,9,5,0,82,19,13,9,214,6,3,8,28,1,83,16,16,9,82,12,9,9,7,19,58,14,5,9,243,14,166,9,71,5,2,1,3,3,2,0,2,1,13,9,120,6,3,6,4,0,29,9,41,6,2,3,9,0,10,10,47,15,343,9,54,7,2,7,17,9,57,21,2,13,123,5,4,0,2,1,2,6,2,0,9,9,49,4,2,1,2,4,9,9,330,3,10,1,2,0,49,6,4,4,14,10,5350,0,7,14,11465,27,2343,9,87,9,39,4,60,6,26,9,535,9,470,0,2,54,8,3,82,0,12,1,19628,1,4178,9,519,45,3,22,543,4,4,5,9,7,3,6,31,3,149,2,1418,49,513,54,5,49,9,0,15,0,23,4,2,14,1361,6,2,16,3,6,2,1,2,4,101,0,161,6,10,9,357,0,62,13,499,13,245,1,2,9,726,6,110,6,6,9,4759,9,787719,239],r=[0,11,2,25,2,18,2,1,2,14,3,13,35,122,70,52,268,28,4,48,48,31,14,29,6,37,11,29,3,35,5,7,2,4,43,157,19,35,5,35,5,39,9,51,13,10,2,14,2,6,2,1,2,10,2,14,2,6,2,1,4,51,13,310,10,21,11,7,25,5,2,41,2,8,70,5,3,0,2,43,2,1,4,0,3,22,11,22,10,30,66,18,2,1,11,21,11,25,71,55,7,1,65,0,16,3,2,2,2,28,43,28,4,28,36,7,2,27,28,53,11,21,11,18,14,17,111,72,56,50,14,50,14,35,39,27,10,22,251,41,7,1,17,2,60,28,11,0,9,21,43,17,47,20,28,22,13,52,58,1,3,0,14,44,33,24,27,35,30,0,3,0,9,34,4,0,13,47,15,3,22,0,2,0,36,17,2,24,20,1,64,6,2,0,2,3,2,14,2,9,8,46,39,7,3,1,3,21,2,6,2,1,2,4,4,0,19,0,13,4,31,9,2,0,3,0,2,37,2,0,26,0,2,0,45,52,19,3,21,2,31,47,21,1,2,0,185,46,42,3,37,47,21,0,60,42,14,0,72,26,38,6,186,43,117,63,32,7,3,0,3,7,2,1,2,23,16,0,2,0,95,7,3,38,17,0,2,0,29,0,11,39,8,0,22,0,12,45,20,0,19,72,200,32,32,8,2,36,18,0,50,29,113,6,2,1,2,37,22,0,26,5,2,1,2,31,15,0,328,18,16,0,2,12,2,33,125,0,80,921,103,110,18,195,2637,96,16,1071,18,5,26,3994,6,582,6842,29,1763,568,8,30,18,78,18,29,19,47,17,3,32,20,6,18,433,44,212,63,129,74,6,0,67,12,65,1,2,0,29,6135,9,1237,42,9,8936,3,2,6,2,1,2,290,16,0,30,2,3,0,15,3,9,395,2309,106,6,12,4,8,8,9,5991,84,2,70,2,1,3,0,3,1,3,3,2,11,2,0,2,6,2,64,2,3,3,7,2,6,2,27,2,3,2,4,2,0,4,6,2,339,3,24,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,7,1845,30,7,5,262,61,147,44,11,6,17,0,322,29,19,43,485,27,229,29,3,0,496,6,2,3,2,1,2,14,2,196,60,67,8,0,1205,3,2,26,2,1,2,0,3,0,2,9,2,3,2,0,2,0,7,0,5,0,2,0,2,0,2,2,2,1,2,0,3,0,2,0,2,0,2,0,2,0,2,1,2,0,3,3,2,6,2,3,2,3,2,0,2,9,2,16,6,2,2,4,2,16,4421,42719,33,4153,7,221,3,5761,15,7472,16,621,2467,541,1507,4938,6,4191],t="ªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-ࢎࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএঐও-নপ-রলশ-হঽৎড়ঢ়য়-ৡৰৱৼਅ-ਊਏਐਓ-ਨਪ-ਰਲਲ਼ਵਸ਼ਸਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલળવ-હઽૐૠૡૹଅ-ଌଏଐଓ-ନପ-ରଲଳଵ-ହଽଡ଼ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கஙசஜஞடணதந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚౝౠౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽೝೞೠೡೱೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะาำเ-ๆກຂຄຆ-ຊຌ-ຣລວ-ະາຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛮ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲊᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕ℘-ℝℤΩℨK-ℹℼ-ℿⅅ-ⅉⅎⅠ-ↈⰀ-ⳤⳫ-ⳮⳲⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〇〡-〩〱-〵〸-〼ぁ-ゖ゛-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪꘫꙀ-ꙮꙿ-ꚝꚠ-ꛯꜗ-ꜟꜢ-ꞈꞋ-ꟍꟐꟑꟓꟕ-Ƛꟲ-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּסּףּפּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ",i={3:"abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",5:"class enum extends super const export import",6:"enum",strict:"implements interface let package private protected public static yield",strictBind:"eval arguments"},a={5:G="break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this","5module":G+" export import",6:G+" const class extends export import super"},s=/^in(stanceof)?$/,o=new RegExp("["+t+"]"),u=new RegExp("["+t+"‌‍·̀-ͯ·҃-֑҇-ׇֽֿׁׂׅׄؐ-ًؚ-٩ٰۖ-ۜ۟-۪ۤۧۨ-ۭ۰-۹ܑܰ-݊ަ-ް߀-߉߫-߽߳ࠖ-࠙ࠛ-ࠣࠥ-ࠧࠩ-࡙࠭-࡛ࢗ-࢟࣊-ࣣ࣡-ःऺ-़ा-ॏ॑-ॗॢॣ०-९ঁ-ঃ়া-ৄেৈো-্ৗৢৣ০-৯৾ਁ-ਃ਼ਾ-ੂੇੈੋ-੍ੑ੦-ੱੵઁ-ઃ઼ા-ૅે-ૉો-્ૢૣ૦-૯ૺ-૿ଁ-ଃ଼ା-ୄେୈୋ-୍୕-ୗୢୣ୦-୯ஂா-ூெ-ைொ-்ௗ௦-௯ఀ-ఄ఼ా-ౄె-ైొ-్ౕౖౢౣ౦-౯ಁ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕೖೢೣ೦-೯ೳഀ-ഃ഻഼ാ-ൄെ-ൈൊ-്ൗൢൣ൦-൯ඁ-ඃ්ා-ුූෘ-ෟ෦-෯ෲෳัิ-ฺ็-๎๐-๙ັິ-ຼ່-໎໐-໙༘༙༠-༩༹༵༷༾༿ཱ-྄྆྇ྍ-ྗྙ-ྼ࿆ါ-ှ၀-၉ၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏ-ႝ፝-፟፩-፱ᜒ-᜕ᜲ-᜴ᝒᝓᝲᝳ឴-៓៝០-៩᠋-᠍᠏-᠙ᢩᤠ-ᤫᤰ-᤻᥆-᥏᧐-᧚ᨗ-ᨛᩕ-ᩞ᩠-᩿᩼-᪉᪐-᪙᪰-᪽ᪿ-ᫎᬀ-ᬄ᬴-᭄᭐-᭙᭫-᭳ᮀ-ᮂᮡ-ᮭ᮰-᮹᯦-᯳ᰤ-᰷᱀-᱉᱐-᱙᳐-᳔᳒-᳨᳭᳴᳷-᳹᷀-᷿‌‍‿⁀⁔⃐-⃥⃜⃡-⃰⳯-⵿⳱ⷠ-〪ⷿ-゙゚〯・꘠-꘩꙯ꙴ-꙽ꚞꚟ꛰꛱ꠂ꠆ꠋꠣ-ꠧ꠬ꢀꢁꢴ-ꣅ꣐-꣙꣠-꣱ꣿ-꤉ꤦ-꤭ꥇ-꥓ꦀ-ꦃ꦳-꧀꧐-꧙ꧥ꧰-꧹ꨩ-ꨶꩃꩌꩍ꩐-꩙ꩻ-ꩽꪰꪲ-ꪴꪷꪸꪾ꪿꫁ꫫ-ꫯꫵ꫶ꯣ-ꯪ꯬꯭꯰-꯹ﬞ︀-️︠-︯︳︴﹍-﹏０-９＿･]")
function l(e,t){for(var n=65536,r=0;r<t.length;r+=2){if(e<(n+=t[r]))return!1
if(e<=(n+=t[r+1]))return!0}return!1}function h(e,t){return e<65?36===e:e<91||(e<97?95===e:e<123||(e<=65535?170<=e&&o.test(String.fromCharCode(e)):!1!==t&&l(e,r)))}function p(e,t){return e<48?36===e:e<58||!(e<65)&&(e<91||(e<97?95===e:e<123||(e<=65535?170<=e&&u.test(String.fromCharCode(e)):!1!==t&&(l(e,r)||l(e,n)))))}function d(e,t){void 0===t&&(t={}),this.label=e,this.keyword=t.keyword,this.beforeExpr=!!t.beforeExpr,this.startsExpr=!!t.startsExpr,this.isLoop=!!t.isLoop,this.isAssign=!!t.isAssign,this.prefix=!!t.prefix,this.postfix=!!t.postfix,this.binop=t.binop||null,this.updateContext=null}function f(e,t){return new d(e,{beforeExpr:!0,binop:t})}var c={beforeExpr:!0},m={startsExpr:!0},g={}
function _(e,t){return(t=void 0===t?{}:t).keyword=e,g[e]=new d(e,t)}var y={num:new d("num",m),regexp:new d("regexp",m),string:new d("string",m),name:new d("name",m),privateId:new d("privateId",m),eof:new d("eof"),bracketL:new d("[",{beforeExpr:!0,startsExpr:!0}),bracketR:new d("]"),braceL:new d("{",{beforeExpr:!0,startsExpr:!0}),braceR:new d("}"),parenL:new d("(",{beforeExpr:!0,startsExpr:!0}),parenR:new d(")"),comma:new d(",",c),semi:new d(";",c),colon:new d(":",c),dot:new d("."),question:new d("?",c),questionDot:new d("?."),arrow:new d("=>",c),template:new d("template"),invalidTemplate:new d("invalidTemplate"),ellipsis:new d("...",c),backQuote:new d("`",m),dollarBraceL:new d("${",{beforeExpr:!0,startsExpr:!0}),eq:new d("=",{beforeExpr:!0,isAssign:!0}),assign:new d("_=",{beforeExpr:!0,isAssign:!0}),incDec:new d("++/--",{prefix:!0,postfix:!0,startsExpr:!0}),prefix:new d("!/~",{beforeExpr:!0,prefix:!0,startsExpr:!0}),logicalOR:f("||",1),logicalAND:f("&&",2),bitwiseOR:f("|",3),bitwiseXOR:f("^",4),bitwiseAND:f("&",5),equality:f("==/!=/===/!==",6),relational:f("</>/<=/>=",7),bitShift:f("<</>>/>>>",8),plusMin:new d("+/-",{beforeExpr:!0,binop:9,prefix:!0,startsExpr:!0}),modulo:f("%",10),star:f("*",10),slash:f("/",10),starstar:new d("**",{beforeExpr:!0}),coalesce:f("??",1),_break:_("break"),_case:_("case",c),_catch:_("catch"),_continue:_("continue"),_debugger:_("debugger"),_default:_("default",c),_do:_("do",{isLoop:!0,beforeExpr:!0}),_else:_("else",c),_finally:_("finally"),_for:_("for",{isLoop:!0}),_function:_("function",m),_if:_("if"),_return:_("return",c),_switch:_("switch"),_throw:_("throw",c),_try:_("try"),_var:_("var"),_const:_("const"),_while:_("while",{isLoop:!0}),_with:_("with"),_new:_("new",{beforeExpr:!0,startsExpr:!0}),_this:_("this",m),_super:_("super",m),_class:_("class",m),_extends:_("extends",c),_export:_("export"),_import:_("import",m),_null:_("null",m),_true:_("true",m),_false:_("false",m),_in:_("in",{beforeExpr:!0,binop:7}),_instanceof:_("instanceof",{beforeExpr:!0,binop:7}),_typeof:_("typeof",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_void:_("void",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_delete:_("delete",{beforeExpr:!0,prefix:!0,startsExpr:!0})},v=/\r\n?|\n|\u2028|\u2029/,x=new RegExp(v.source,"g")
function w(e){return 10===e||13===e||8232===e||8233===e}function k(e,t,n){void 0===n&&(n=e.length)
for(var r=t;r<n;r++){var i=e.charCodeAt(r)
if(w(i))return r<n-1&&13===i&&10===e.charCodeAt(r+1)?r+2:r+1}return-1}var b=/[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,S=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,A=Object.prototype,E=A.hasOwnProperty,C=A.toString,I=Object.hasOwn||function(e,t){return E.call(e,t)},T=Array.isArray||function(e){return"[object Array]"===C.call(e)},P=Object.create(null)
function O(e){return P[e]||(P[e]=new RegExp("^(?:"+e.replace(/ /g,"|")+")$"))}function F(e){return e<=65535?String.fromCharCode(e):(e-=65536,String.fromCharCode(55296+(e>>10),56320+(1023&e)))}function D(e,t){this.line=e,this.column=t}function L(e,t,n){this.start=t,this.end=n,null!==e.sourceFile&&(this.source=e.sourceFile)}var N=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/
function B(e,t){for(var n=1,r=0;;){var i=k(e,r,t)
if(i<0)return new D(n,t-r);++n,r=i}}var M={ecmaVersion:null,sourceType:"script",onInsertedSemicolon:null,onTrailingComma:null,allowReserved:null,allowReturnOutsideFunction:!(D.prototype.offset=function(e){return new D(this.line,this.column+e)}),allowImportExportEverywhere:!1,allowAwaitOutsideFunction:null,allowSuperOutsideMethod:null,allowHashBang:!1,checkPrivateFields:!0,locations:!1,onToken:null,onComment:null,ranges:!1,program:null,sourceFile:null,directSourceFile:null,preserveParens:!1},V=!1
function j(e){var t,n,s,o,r={}
for(t in M)r[t]=(e&&I(e,t)?e:M)[t]
return"latest"===r.ecmaVersion?r.ecmaVersion=1e8:null==r.ecmaVersion?(!V&&"object"==typeof console&&console.warn&&(V=!0,console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.")),r.ecmaVersion=11):2015<=r.ecmaVersion&&(r.ecmaVersion-=2009),null==r.allowReserved&&(r.allowReserved=r.ecmaVersion<5),e&&null!=e.allowHashBang||(r.allowHashBang=14<=r.ecmaVersion),T(r.onToken)&&(n=r.onToken,r.onToken=function(e){return n.push(e)}),T(r.onComment)&&(r.onComment=(o=(s=r).onComment,function(e,t,n,r,i,a){t={type:e?"Block":"Line",value:t,start:n,end:r}
s.locations&&(t.loc=new L(this,i,a)),s.ranges&&(t.range=[n,r]),o.push(t)})),r}function U(e,t){return 2|(e?4:0)|(t?8:0)}function q(e,t,n){this.options=e=j(e),this.sourceFile=e.sourceFile,this.keywords=O(a[6<=e.ecmaVersion?6:"module"===e.sourceType?"5module":5])
var r=""
!0!==e.allowReserved&&(r=i[6<=e.ecmaVersion?6:5===e.ecmaVersion?5:3],"module"===e.sourceType&&(r+=" await")),this.reservedWords=O(r),r=(r?r+" ":"")+i.strict,this.reservedWordsStrict=O(r),this.reservedWordsStrictBind=O(r+" "+i.strictBind),this.input=String(t),this.containsEsc=!1,n?(this.pos=n,this.lineStart=this.input.lastIndexOf("\n",n-1)+1,this.curLine=this.input.slice(0,this.lineStart).split(v).length):(this.pos=this.lineStart=0,this.curLine=1),this.type=y.eof,this.value=null,this.start=this.end=this.pos,this.startLoc=this.endLoc=this.curPosition(),this.lastTokEndLoc=this.lastTokStartLoc=null,this.lastTokStart=this.lastTokEnd=this.pos,this.context=this.initialContext(),this.exprAllowed=!0,this.inModule="module"===e.sourceType,this.strict=this.inModule||this.strictDirective(this.pos),this.potentialArrowAt=-1,this.potentialArrowInForAwait=!1,this.yieldPos=this.awaitPos=this.awaitIdentPos=0,this.labels=[],this.undefinedExports=Object.create(null),0===this.pos&&e.allowHashBang&&"#!"===this.input.slice(0,2)&&this.skipLineComment(2),this.scopeStack=[],this.enterScope(1),this.regexpState=null,this.privateNameStack=[]}var R={inFunction:{configurable:!0},inGenerator:{configurable:!0},inAsync:{configurable:!0},canAwait:{configurable:!0},allowSuper:{configurable:!0},allowDirectSuper:{configurable:!0},treatFunctionsAsVar:{configurable:!0},allowNewDotTarget:{configurable:!0},inClassStaticBlock:{configurable:!0}}
q.prototype.parse=function(){var e=this.options.program||this.startNode()
return this.nextToken(),this.parseTopLevel(e)},R.inFunction.get=function(){return 0<(2&this.currentVarScope().flags)},R.inGenerator.get=function(){return 0<(8&this.currentVarScope().flags)},R.inAsync.get=function(){return 0<(4&this.currentVarScope().flags)},R.canAwait.get=function(){for(var e=this.scopeStack.length-1;0<=e;e--){var t=this.scopeStack[e].flags
if(768&t)return!1
if(2&t)return 0<(4&t)}return this.inModule&&13<=this.options.ecmaVersion||this.options.allowAwaitOutsideFunction},R.allowSuper.get=function(){return 0<(64&this.currentThisScope().flags)||this.options.allowSuperOutsideMethod},R.allowDirectSuper.get=function(){return 0<(128&this.currentThisScope().flags)},R.treatFunctionsAsVar.get=function(){return this.treatFunctionsAsVarInScope(this.currentScope())},R.allowNewDotTarget.get=function(){for(var e=this.scopeStack.length-1;0<=e;e--){var t=this.scopeStack[e].flags
if(768&t||2&t&&!(16&t))return!0}return!1},R.inClassStaticBlock.get=function(){return 0<(256&this.currentVarScope().flags)},q.extend=function(){for(var e=[],t=arguments.length;t--;)e[t]=arguments[t]
for(var n=this,r=0;r<e.length;r++)n=e[r](n)
return n},q.parse=function(e,t){return new this(t,e).parse()},q.parseExpressionAt=function(e,t,n){return(t=new this(n,e,t)).nextToken(),t.parseExpression()},q.tokenizer=function(e,t){return new this(t,e)},Object.defineProperties(q.prototype,R)
var G=q.prototype,z=/^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/
G.strictDirective=function(e){if(this.options.ecmaVersion<5)return!1
for(;;){S.lastIndex=e,e+=S.exec(this.input)[0].length
var t=z.exec(this.input.slice(e))
if(!t)return!1
if("use strict"===(t[1]||t[2])){S.lastIndex=e+t[0].length
var n=S.exec(this.input),r=n.index+n[0].length,i=this.input.charAt(r)
return";"===i||"}"===i||v.test(n[0])&&!(/[(`.[+\-/*%<>=,?^&]/.test(i)||"!"===i&&"="===this.input.charAt(r+1))}e+=t[0].length,S.lastIndex=e,e+=S.exec(this.input)[0].length,";"===this.input[e]&&e++}},G.eat=function(e){return this.type===e&&(this.next(),!0)},G.isContextual=function(e){return this.type===y.name&&this.value===e&&!this.containsEsc},G.eatContextual=function(e){return!!this.isContextual(e)&&(this.next(),!0)},G.expectContextual=function(e){this.eatContextual(e)||this.unexpected()},G.canInsertSemicolon=function(){return this.type===y.eof||this.type===y.braceR||v.test(this.input.slice(this.lastTokEnd,this.start))},G.insertSemicolon=function(){if(this.canInsertSemicolon())return this.options.onInsertedSemicolon&&this.options.onInsertedSemicolon(this.lastTokEnd,this.lastTokEndLoc),!0},G.semicolon=function(){this.eat(y.semi)||this.insertSemicolon()||this.unexpected()},G.afterTrailingComma=function(e,t){if(this.type===e)return this.options.onTrailingComma&&this.options.onTrailingComma(this.lastTokStart,this.lastTokStartLoc),t||this.next(),!0},G.expect=function(e){this.eat(e)||this.unexpected()},G.unexpected=function(e){this.raise(null!=e?e:this.start,"Unexpected token")}
function H(){this.shorthandAssign=this.trailingComma=this.parenthesizedAssign=this.parenthesizedBind=this.doubleProto=-1}G.checkPatternErrors=function(e,t){e&&(-1<e.trailingComma&&this.raiseRecoverable(e.trailingComma,"Comma is not permitted after the rest element"),-1<(e=t?e.parenthesizedAssign:e.parenthesizedBind)&&this.raiseRecoverable(e,t?"Assigning to rvalue":"Parenthesized pattern"))},G.checkExpressionErrors=function(e,t){if(!e)return!1
var n=e.shorthandAssign,e=e.doubleProto
if(!t)return 0<=n||0<=e
0<=n&&this.raise(n,"Shorthand property assignments are valid only in destructuring patterns"),0<=e&&this.raiseRecoverable(e,"Redefinition of __proto__ property")},G.checkYieldAwaitInDefaultParams=function(){this.yieldPos&&(!this.awaitPos||this.yieldPos<this.awaitPos)&&this.raise(this.yieldPos,"Yield expression cannot be a default value"),this.awaitPos&&this.raise(this.awaitPos,"Await expression cannot be a default value")},G.isSimpleAssignTarget=function(e){return"ParenthesizedExpression"===e.type?this.isSimpleAssignTarget(e.expression):"Identifier"===e.type||"MemberExpression"===e.type};(t=q.prototype).parseTopLevel=function(e){var t=Object.create(null)
for(e.body||(e.body=[]);this.type!==y.eof;){var n=this.parseStatement(null,!0,t)
e.body.push(n)}if(this.inModule)for(var r=0,i=Object.keys(this.undefinedExports);r<i.length;r+=1){var a=i[r]
this.raiseRecoverable(this.undefinedExports[a].start,"Export '"+a+"' is not defined")}return this.adaptDirectivePrologue(e.body),this.next(),e.sourceType=this.options.sourceType,this.finishNode(e,"Program")}
var W={kind:"loop"},K={kind:"switch"}
t.isLet=function(e){if(this.options.ecmaVersion<6||!this.isContextual("let"))return!1
S.lastIndex=this.pos
var t=S.exec(this.input),t=this.pos+t[0].length,n=this.input.charCodeAt(t)
if(91===n||92===n)return!0
if(e)return!1
if(123===n||55295<n&&n<56320)return!0
if(h(n,!0)){for(var r=t+1;p(n=this.input.charCodeAt(r),!0);)++r
if(92===n||55295<n&&n<56320)return!0
t=this.input.slice(t,r)
if(!s.test(t))return!0}return!1},t.isAsyncFunction=function(){if(this.options.ecmaVersion<8||!this.isContextual("async"))return!1
S.lastIndex=this.pos
var e=S.exec(this.input),e=this.pos+e[0].length
return!(v.test(this.input.slice(this.pos,e))||"function"!==this.input.slice(e,e+8)||e+8!==this.input.length&&(p(e=this.input.charCodeAt(e+8))||55295<e&&e<56320))},t.parseStatement=function(e,t,n){var r,i=this.type,a=this.startNode()
switch(this.isLet(e)&&(i=y._var,r="let"),i){case y._break:case y._continue:return this.parseBreakContinueStatement(a,i.keyword)
case y._debugger:return this.parseDebuggerStatement(a)
case y._do:return this.parseDoStatement(a)
case y._for:return this.parseForStatement(a)
case y._function:return e&&(this.strict||"if"!==e&&"label"!==e)&&6<=this.options.ecmaVersion&&this.unexpected(),this.parseFunctionStatement(a,!1,!e)
case y._class:return e&&this.unexpected(),this.parseClass(a,!0)
case y._if:return this.parseIfStatement(a)
case y._return:return this.parseReturnStatement(a)
case y._switch:return this.parseSwitchStatement(a)
case y._throw:return this.parseThrowStatement(a)
case y._try:return this.parseTryStatement(a)
case y._const:case y._var:return r=r||this.value,e&&"var"!==r&&this.unexpected(),this.parseVarStatement(a,r)
case y._while:return this.parseWhileStatement(a)
case y._with:return this.parseWithStatement(a)
case y.braceL:return this.parseBlock(!0,a)
case y.semi:return this.parseEmptyStatement(a)
case y._export:case y._import:if(10<this.options.ecmaVersion&&i===y._import){S.lastIndex=this.pos
var s=S.exec(this.input),o=this.pos+s[0].length
if(40===(s=this.input.charCodeAt(o))||46===s)return this.parseExpressionStatement(a,this.parseExpression())}return this.options.allowImportExportEverywhere||(t||this.raise(this.start,"'import' and 'export' may only appear at the top level"),this.inModule||this.raise(this.start,"'import' and 'export' may appear only with 'sourceType: module'")),i===y._import?this.parseImport(a):this.parseExport(a,n)
default:if(this.isAsyncFunction())return e&&this.unexpected(),this.next(),this.parseFunctionStatement(a,!0,!e)
o=this.value,s=this.parseExpression()
return i===y.name&&"Identifier"===s.type&&this.eat(y.colon)?this.parseLabeledStatement(a,o,s,e):this.parseExpressionStatement(a,s)}},t.parseBreakContinueStatement=function(e,t){var n="break"===t
this.next(),this.eat(y.semi)||this.insertSemicolon()?e.label=null:this.type!==y.name?this.unexpected():(e.label=this.parseIdent(),this.semicolon())
for(var r=0;r<this.labels.length;++r){var i=this.labels[r]
if(null==e.label||i.name===e.label.name){if(null!=i.kind&&(n||"loop"===i.kind))break
if(e.label&&n)break}}return r===this.labels.length&&this.raise(e.start,"Unsyntactic "+t),this.finishNode(e,n?"BreakStatement":"ContinueStatement")},t.parseDebuggerStatement=function(e){return this.next(),this.semicolon(),this.finishNode(e,"DebuggerStatement")},t.parseDoStatement=function(e){return this.next(),this.labels.push(W),e.body=this.parseStatement("do"),this.labels.pop(),this.expect(y._while),e.test=this.parseParenExpression(),6<=this.options.ecmaVersion?this.eat(y.semi):this.semicolon(),this.finishNode(e,"DoWhileStatement")},t.parseForStatement=function(e){this.next()
var t=9<=this.options.ecmaVersion&&this.canAwait&&this.eatContextual("await")?this.lastTokStart:-1
if(this.labels.push(W),this.enterScope(0),this.expect(y.parenL),this.type===y.semi)return-1<t&&this.unexpected(t),this.parseFor(e,null)
var n=this.isLet()
if(this.type===y._var||this.type===y._const||n){var r=this.startNode(),i=n?"let":this.value
return(this.next(),this.parseVar(r,!0,i),this.finishNode(r,"VariableDeclaration"),(this.type===y._in||6<=this.options.ecmaVersion&&this.isContextual("of"))&&1===r.declarations.length)?(9<=this.options.ecmaVersion&&(this.type===y._in?-1<t&&this.unexpected(t):e.await=-1<t),this.parseForIn(e,r)):(-1<t&&this.unexpected(t),this.parseFor(e,r))}var a=this.isContextual("let"),s=!1,o=this.containsEsc,n=new H,i=this.start,r=-1<t?this.parseExprSubscripts(n,"await"):this.parseExpression(!0,n)
return this.type===y._in||(s=6<=this.options.ecmaVersion&&this.isContextual("of"))?(-1<t?(this.type===y._in&&this.unexpected(t),e.await=!0):s&&8<=this.options.ecmaVersion&&(r.start!==i||o||"Identifier"!==r.type||"async"!==r.name?9<=this.options.ecmaVersion&&(e.await=!1):this.unexpected()),a&&s&&this.raise(r.start,"The left-hand side of a for-of loop may not start with 'let'."),this.toAssignable(r,!1,n),this.checkLValPattern(r),this.parseForIn(e,r)):(this.checkExpressionErrors(n,!0),-1<t&&this.unexpected(t),this.parseFor(e,r))},t.parseFunctionStatement=function(e,t,n){return this.next(),this.parseFunction(e,Z|(n?0:J),!1,t)},t.parseIfStatement=function(e){return this.next(),e.test=this.parseParenExpression(),e.consequent=this.parseStatement("if"),e.alternate=this.eat(y._else)?this.parseStatement("if"):null,this.finishNode(e,"IfStatement")},t.parseReturnStatement=function(e){return this.inFunction||this.options.allowReturnOutsideFunction||this.raise(this.start,"'return' outside of function"),this.next(),this.eat(y.semi)||this.insertSemicolon()?e.argument=null:(e.argument=this.parseExpression(),this.semicolon()),this.finishNode(e,"ReturnStatement")},t.parseSwitchStatement=function(e){var t
this.next(),e.discriminant=this.parseParenExpression(),e.cases=[],this.expect(y.braceL),this.labels.push(K),this.enterScope(0)
for(var n,r=!1;this.type!==y.braceR;)this.type===y._case||this.type===y._default?(n=this.type===y._case,t&&this.finishNode(t,"SwitchCase"),e.cases.push(t=this.startNode()),t.consequent=[],this.next(),n?t.test=this.parseExpression():(r&&this.raiseRecoverable(this.lastTokStart,"Multiple default clauses"),r=!0,t.test=null),this.expect(y.colon)):(t||this.unexpected(),t.consequent.push(this.parseStatement(null)))
return this.exitScope(),t&&this.finishNode(t,"SwitchCase"),this.next(),this.labels.pop(),this.finishNode(e,"SwitchStatement")},t.parseThrowStatement=function(e){return this.next(),v.test(this.input.slice(this.lastTokEnd,this.start))&&this.raise(this.lastTokEnd,"Illegal newline after throw"),e.argument=this.parseExpression(),this.semicolon(),this.finishNode(e,"ThrowStatement")}
var Q=[]
t.parseCatchClauseParam=function(){var e=this.parseBindingAtom(),t="Identifier"===e.type
return this.enterScope(t?32:0),this.checkLValPattern(e,t?4:2),this.expect(y.parenR),e},t.parseTryStatement=function(e){var t
return this.next(),e.block=this.parseBlock(),e.handler=null,this.type===y._catch&&(t=this.startNode(),this.next(),this.eat(y.parenL)?t.param=this.parseCatchClauseParam():(this.options.ecmaVersion<10&&this.unexpected(),t.param=null,this.enterScope(0)),t.body=this.parseBlock(!1),this.exitScope(),e.handler=this.finishNode(t,"CatchClause")),e.finalizer=this.eat(y._finally)?this.parseBlock():null,e.handler||e.finalizer||this.raise(e.start,"Missing catch or finally clause"),this.finishNode(e,"TryStatement")},t.parseVarStatement=function(e,t,n){return this.next(),this.parseVar(e,!1,t,n),this.semicolon(),this.finishNode(e,"VariableDeclaration")},t.parseWhileStatement=function(e){return this.next(),e.test=this.parseParenExpression(),this.labels.push(W),e.body=this.parseStatement("while"),this.labels.pop(),this.finishNode(e,"WhileStatement")},t.parseWithStatement=function(e){return this.strict&&this.raise(this.start,"'with' in strict mode"),this.next(),e.object=this.parseParenExpression(),e.body=this.parseStatement("with"),this.finishNode(e,"WithStatement")},t.parseEmptyStatement=function(e){return this.next(),this.finishNode(e,"EmptyStatement")},t.parseLabeledStatement=function(e,t,n,r){for(var i=0,a=this.labels;i<a.length;i+=1)a[i].name===t&&this.raise(n.start,"Label '"+t+"' is already declared")
for(var s=this.type.isLoop?"loop":this.type===y._switch?"switch":null,o=this.labels.length-1;0<=o;o--){var u=this.labels[o]
if(u.statementStart!==e.start)break
u.statementStart=this.start,u.kind=s}return this.labels.push({name:t,kind:s,statementStart:this.start}),e.body=this.parseStatement(r?-1===r.indexOf("label")?r+"label":r:"label"),this.labels.pop(),e.label=n,this.finishNode(e,"LabeledStatement")},t.parseExpressionStatement=function(e,t){return e.expression=t,this.semicolon(),this.finishNode(e,"ExpressionStatement")},t.parseBlock=function(e,t,n){for(void 0===e&&(e=!0),(t=void 0===t?this.startNode():t).body=[],this.expect(y.braceL),e&&this.enterScope(0);this.type!==y.braceR;){var r=this.parseStatement(null)
t.body.push(r)}return n&&(this.strict=!1),this.next(),e&&this.exitScope(),this.finishNode(t,"BlockStatement")},t.parseFor=function(e,t){return e.init=t,this.expect(y.semi),e.test=this.type===y.semi?null:this.parseExpression(),this.expect(y.semi),e.update=this.type===y.parenR?null:this.parseExpression(),this.expect(y.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,"ForStatement")},t.parseForIn=function(e,t){var n=this.type===y._in
return this.next(),"VariableDeclaration"===t.type&&null!=t.declarations[0].init&&(!n||this.options.ecmaVersion<8||this.strict||"var"!==t.kind||"Identifier"!==t.declarations[0].id.type)&&this.raise(t.start,(n?"for-in":"for-of")+" loop variable declaration may not have an initializer"),e.left=t,e.right=n?this.parseExpression():this.parseMaybeAssign(),this.expect(y.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,n?"ForInStatement":"ForOfStatement")},t.parseVar=function(e,t,n,r){for(e.declarations=[],e.kind=n;;){var i=this.startNode()
if(this.parseVarId(i,n),this.eat(y.eq)?i.init=this.parseMaybeAssign(t):r||"const"!==n||this.type===y._in||6<=this.options.ecmaVersion&&this.isContextual("of")?r||"Identifier"===i.id.type||t&&(this.type===y._in||this.isContextual("of"))?i.init=null:this.raise(this.lastTokEnd,"Complex binding patterns require an initialization value"):this.unexpected(),e.declarations.push(this.finishNode(i,"VariableDeclarator")),!this.eat(y.comma))break}return e},t.parseVarId=function(e,t){e.id=this.parseBindingAtom(),this.checkLValPattern(e.id,"var"===t?1:2,!1)}
var Z=1,J=2
function $(e,t){var n=e.computed,e=e.key
return!n&&("Identifier"===e.type&&e.name===t||"Literal"===e.type&&e.value===t)}t.parseFunction=function(e,t,n,r,i){this.initFunction(e),(9<=this.options.ecmaVersion||6<=this.options.ecmaVersion&&!r)&&(this.type===y.star&&t&J&&this.unexpected(),e.generator=this.eat(y.star)),8<=this.options.ecmaVersion&&(e.async=!!r),t&Z&&(e.id=4&t&&this.type!==y.name?null:this.parseIdent(),!e.id||t&J||this.checkLValSimple(e.id,this.strict||e.generator||e.async?this.treatFunctionsAsVar?1:2:3))
var a=this.yieldPos,s=this.awaitPos,r=this.awaitIdentPos
return this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(U(e.async,e.generator)),t&Z||(e.id=this.type===y.name?this.parseIdent():null),this.parseFunctionParams(e),this.parseFunctionBody(e,n,!1,i),this.yieldPos=a,this.awaitPos=s,this.awaitIdentPos=r,this.finishNode(e,t&Z?"FunctionDeclaration":"FunctionExpression")},t.parseFunctionParams=function(e){this.expect(y.parenL),e.params=this.parseBindingList(y.parenR,!1,8<=this.options.ecmaVersion),this.checkYieldAwaitInDefaultParams()},t.parseClass=function(e,t){this.next()
var n=this.strict
this.strict=!0,this.parseClassId(e,t),this.parseClassSuper(e)
var r=this.enterClassBody(),i=this.startNode(),a=!1
for(i.body=[],this.expect(y.braceL);this.type!==y.braceR;){var s=this.parseClassElement(null!==e.superClass)
s&&(i.body.push(s),"MethodDefinition"===s.type&&"constructor"===s.kind?(a&&this.raiseRecoverable(s.start,"Duplicate constructor in the same class"),a=!0):s.key&&"PrivateIdentifier"===s.key.type&&function(e,t){var n=t.key.name,r=e[n],i="true"
"MethodDefinition"!==t.type||"get"!==t.kind&&"set"!==t.kind||(i=(t.static?"s":"i")+t.kind)
return"iget"===r&&"iset"===i||"iset"===r&&"iget"===i||"sget"===r&&"sset"===i||"sset"===r&&"sget"===i?!(e[n]="true"):!!r||(e[n]=i,!1)}(r,s)&&this.raiseRecoverable(s.key.start,"Identifier '#"+s.key.name+"' has already been declared"))}return this.strict=n,this.next(),e.body=this.finishNode(i,"ClassBody"),this.exitClassBody(),this.finishNode(e,t?"ClassDeclaration":"ClassExpression")},t.parseClassElement=function(e){if(this.eat(y.semi))return null
var t=this.options.ecmaVersion,n=this.startNode(),r="",i=!1,a=!1,s="method",o=!1
if(this.eatContextual("static")){if(13<=t&&this.eat(y.braceL))return this.parseClassStaticBlock(n),n
this.isClassElementNameStart()||this.type===y.star?o=!0:r="static"}return n.static=o,!r&&8<=t&&this.eatContextual("async")&&(!this.isClassElementNameStart()&&this.type!==y.star||this.canInsertSemicolon()?r="async":a=!0),!r&&(9<=t||!a)&&this.eat(y.star)&&(i=!0),r||a||i||(o=this.value,(this.eatContextual("get")||this.eatContextual("set"))&&(this.isClassElementNameStart()?s=o:r=o)),r?(n.computed=!1,n.key=this.startNodeAt(this.lastTokStart,this.lastTokStartLoc),n.key.name=r,this.finishNode(n.key,"Identifier")):this.parseClassElementName(n),t<13||this.type===y.parenL||"method"!==s||i||a?(e=(t=!n.static&&$(n,"constructor"))&&e,t&&"method"!==s&&this.raise(n.key.start,"Constructor can't have get/set modifier"),n.kind=t?"constructor":s,this.parseClassMethod(n,i,a,e)):this.parseClassField(n),n},t.isClassElementNameStart=function(){return this.type===y.name||this.type===y.privateId||this.type===y.num||this.type===y.string||this.type===y.bracketL||this.type.keyword},t.parseClassElementName=function(e){this.type===y.privateId?("constructor"===this.value&&this.raise(this.start,"Classes can't have an element named '#constructor'"),e.computed=!1,e.key=this.parsePrivateIdent()):this.parsePropertyName(e)},t.parseClassMethod=function(e,t,n,r){var i=e.key
"constructor"===e.kind?(t&&this.raise(i.start,"Constructor can't be a generator"),n&&this.raise(i.start,"Constructor can't be an async method")):e.static&&$(e,"prototype")&&this.raise(i.start,"Classes may not have a static property named prototype")
r=e.value=this.parseMethod(t,n,r)
return"get"===e.kind&&0!==r.params.length&&this.raiseRecoverable(r.start,"getter should have no params"),"set"===e.kind&&1!==r.params.length&&this.raiseRecoverable(r.start,"setter should have exactly one param"),"set"===e.kind&&"RestElement"===r.params[0].type&&this.raiseRecoverable(r.params[0].start,"Setter cannot use rest params"),this.finishNode(e,"MethodDefinition")},t.parseClassField=function(e){return $(e,"constructor")?this.raise(e.key.start,"Classes can't have a field named 'constructor'"):e.static&&$(e,"prototype")&&this.raise(e.key.start,"Classes can't have a static field named 'prototype'"),this.eat(y.eq)?(this.enterScope(576),e.value=this.parseMaybeAssign(),this.exitScope()):e.value=null,this.semicolon(),this.finishNode(e,"PropertyDefinition")},t.parseClassStaticBlock=function(e){e.body=[]
var t=this.labels
for(this.labels=[],this.enterScope(320);this.type!==y.braceR;){var n=this.parseStatement(null)
e.body.push(n)}return this.next(),this.exitScope(),this.labels=t,this.finishNode(e,"StaticBlock")},t.parseClassId=function(e,t){this.type===y.name?(e.id=this.parseIdent(),t&&this.checkLValSimple(e.id,2,!1)):(!0===t&&this.unexpected(),e.id=null)},t.parseClassSuper=function(e){e.superClass=this.eat(y._extends)?this.parseExprSubscripts(null,!1):null},t.enterClassBody=function(){var e={declared:Object.create(null),used:[]}
return this.privateNameStack.push(e),e.declared},t.exitClassBody=function(){var e=this.privateNameStack.pop(),t=e.declared,n=e.used
if(this.options.checkPrivateFields)for(var r=0===(e=this.privateNameStack.length)?null:this.privateNameStack[e-1],i=0;i<n.length;++i){var a=n[i]
I(t,a.name)||(r?r.used.push(a):this.raiseRecoverable(a.start,"Private field '#"+a.name+"' must be declared in an enclosing class"))}},t.parseExportAllDeclaration=function(e,t){return 11<=this.options.ecmaVersion&&(this.eatContextual("as")?(e.exported=this.parseModuleExportName(),this.checkExport(t,e.exported,this.lastTokStart)):e.exported=null),this.expectContextual("from"),this.type!==y.string&&this.unexpected(),e.source=this.parseExprAtom(),16<=this.options.ecmaVersion&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ExportAllDeclaration")},t.parseExport=function(e,t){if(this.next(),this.eat(y.star))return this.parseExportAllDeclaration(e,t)
if(this.eat(y._default))return this.checkExport(t,"default",this.lastTokStart),e.declaration=this.parseExportDefaultDeclaration(),this.finishNode(e,"ExportDefaultDeclaration")
if(this.shouldParseExportStatement())e.declaration=this.parseExportDeclaration(e),"VariableDeclaration"===e.declaration.type?this.checkVariableExport(t,e.declaration.declarations):this.checkExport(t,e.declaration.id,e.declaration.id.start),e.specifiers=[],e.source=null,16<=this.options.ecmaVersion&&(e.attributes=[])
else{if(e.declaration=null,e.specifiers=this.parseExportSpecifiers(t),this.eatContextual("from"))this.type!==y.string&&this.unexpected(),e.source=this.parseExprAtom(),16<=this.options.ecmaVersion&&(e.attributes=this.parseWithClause())
else{for(var n=0,r=e.specifiers;n<r.length;n+=1){var i=r[n]
this.checkUnreserved(i.local),this.checkLocalExport(i.local),"Literal"===i.local.type&&this.raise(i.local.start,"A string literal cannot be used as an exported binding without `from`.")}e.source=null,16<=this.options.ecmaVersion&&(e.attributes=[])}this.semicolon()}return this.finishNode(e,"ExportNamedDeclaration")},t.parseExportDeclaration=function(e){return this.parseStatement(null)},t.parseExportDefaultDeclaration=function(){var e
if(this.type===y._function||(e=this.isAsyncFunction())){var t=this.startNode()
return this.next(),e&&this.next(),this.parseFunction(t,4|Z,!1,e)}if(this.type===y._class){var n=this.startNode()
return this.parseClass(n,"nullableID")}n=this.parseMaybeAssign()
return this.semicolon(),n},t.checkExport=function(e,t,n){e&&("string"!=typeof t&&(t="Identifier"===t.type?t.name:t.value),I(e,t)&&this.raiseRecoverable(n,"Duplicate export '"+t+"'"),e[t]=!0)},t.checkPatternExport=function(e,t){var n=t.type
if("Identifier"===n)this.checkExport(e,t,t.start)
else if("ObjectPattern"===n)for(var r=0,i=t.properties;r<i.length;r+=1){var a=i[r]
this.checkPatternExport(e,a)}else if("ArrayPattern"===n)for(var s=0,o=t.elements;s<o.length;s+=1){var u=o[s]
u&&this.checkPatternExport(e,u)}else"Property"===n?this.checkPatternExport(e,t.value):"AssignmentPattern"===n?this.checkPatternExport(e,t.left):"RestElement"===n&&this.checkPatternExport(e,t.argument)},t.checkVariableExport=function(e,t){if(e)for(var n=0,r=t;n<r.length;n+=1){var i=r[n]
this.checkPatternExport(e,i.id)}},t.shouldParseExportStatement=function(){return"var"===this.type.keyword||"const"===this.type.keyword||"class"===this.type.keyword||"function"===this.type.keyword||this.isLet()||this.isAsyncFunction()},t.parseExportSpecifier=function(e){var t=this.startNode()
return t.local=this.parseModuleExportName(),t.exported=this.eatContextual("as")?this.parseModuleExportName():t.local,this.checkExport(e,t.exported,t.exported.start),this.finishNode(t,"ExportSpecifier")},t.parseExportSpecifiers=function(e){var t=[],n=!0
for(this.expect(y.braceL);!this.eat(y.braceR);){if(n)n=!1
else if(this.expect(y.comma),this.afterTrailingComma(y.braceR))break
t.push(this.parseExportSpecifier(e))}return t},t.parseImport=function(e){return this.next(),this.type===y.string?(e.specifiers=Q,e.source=this.parseExprAtom()):(e.specifiers=this.parseImportSpecifiers(),this.expectContextual("from"),e.source=this.type===y.string?this.parseExprAtom():this.unexpected()),16<=this.options.ecmaVersion&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ImportDeclaration")},t.parseImportSpecifier=function(){var e=this.startNode()
return e.imported=this.parseModuleExportName(),this.eatContextual("as")?e.local=this.parseIdent():(this.checkUnreserved(e.imported),e.local=e.imported),this.checkLValSimple(e.local,2),this.finishNode(e,"ImportSpecifier")},t.parseImportDefaultSpecifier=function(){var e=this.startNode()
return e.local=this.parseIdent(),this.checkLValSimple(e.local,2),this.finishNode(e,"ImportDefaultSpecifier")},t.parseImportNamespaceSpecifier=function(){var e=this.startNode()
return this.next(),this.expectContextual("as"),e.local=this.parseIdent(),this.checkLValSimple(e.local,2),this.finishNode(e,"ImportNamespaceSpecifier")},t.parseImportSpecifiers=function(){var e=[],t=!0
if(this.type===y.name&&(e.push(this.parseImportDefaultSpecifier()),!this.eat(y.comma)))return e
if(this.type===y.star)return e.push(this.parseImportNamespaceSpecifier()),e
for(this.expect(y.braceL);!this.eat(y.braceR);){if(t)t=!1
else if(this.expect(y.comma),this.afterTrailingComma(y.braceR))break
e.push(this.parseImportSpecifier())}return e},t.parseWithClause=function(){var e=[]
if(!this.eat(y._with))return e
this.expect(y.braceL)
for(var t={},n=!0;!this.eat(y.braceR);){if(n)n=!1
else if(this.expect(y.comma),this.afterTrailingComma(y.braceR))break
var r=this.parseImportAttribute(),i="Identifier"===r.key.type?r.key.name:r.key.value
I(t,i)&&this.raiseRecoverable(r.key.start,"Duplicate attribute key '"+i+"'"),t[i]=!0,e.push(r)}return e},t.parseImportAttribute=function(){var e=this.startNode()
return e.key=this.type===y.string?this.parseExprAtom():this.parseIdent("never"!==this.options.allowReserved),this.expect(y.colon),this.type!==y.string&&this.unexpected(),e.value=this.parseExprAtom(),this.finishNode(e,"ImportAttribute")},t.parseModuleExportName=function(){if(13<=this.options.ecmaVersion&&this.type===y.string){var e=this.parseLiteral(this.value)
return N.test(e.value)&&this.raise(e.start,"An export name cannot include a lone surrogate."),e}return this.parseIdent(!0)},t.adaptDirectivePrologue=function(e){for(var t=0;t<e.length&&this.isDirectiveCandidate(e[t]);++t)e[t].directive=e[t].expression.raw.slice(1,-1)},t.isDirectiveCandidate=function(e){return 5<=this.options.ecmaVersion&&"ExpressionStatement"===e.type&&"Literal"===e.expression.type&&"string"==typeof e.expression.value&&('"'===this.input[e.start]||"'"===this.input[e.start])};(c=q.prototype).toAssignable=function(e,t,n){if(6<=this.options.ecmaVersion&&e)switch(e.type){case"Identifier":this.inAsync&&"await"===e.name&&this.raise(e.start,"Cannot use 'await' as identifier inside an async function")
break
case"ObjectPattern":case"ArrayPattern":case"AssignmentPattern":case"RestElement":break
case"ObjectExpression":e.type="ObjectPattern",n&&this.checkPatternErrors(n,!0)
for(var r=0,i=e.properties;r<i.length;r+=1){var a=i[r]
this.toAssignable(a,t),"RestElement"!==a.type||"ArrayPattern"!==a.argument.type&&"ObjectPattern"!==a.argument.type||this.raise(a.argument.start,"Unexpected token")}break
case"Property":"init"!==e.kind&&this.raise(e.key.start,"Object pattern can't contain getter or setter"),this.toAssignable(e.value,t)
break
case"ArrayExpression":e.type="ArrayPattern",n&&this.checkPatternErrors(n,!0),this.toAssignableList(e.elements,t)
break
case"SpreadElement":e.type="RestElement",this.toAssignable(e.argument,t),"AssignmentPattern"===e.argument.type&&this.raise(e.argument.start,"Rest elements cannot have a default value")
break
case"AssignmentExpression":"="!==e.operator&&this.raise(e.left.end,"Only '=' operator can be used for specifying default value."),e.type="AssignmentPattern",delete e.operator,this.toAssignable(e.left,t)
break
case"ParenthesizedExpression":this.toAssignable(e.expression,t,n)
break
case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side")
break
case"MemberExpression":if(!t)break
default:this.raise(e.start,"Assigning to rvalue")}else n&&this.checkPatternErrors(n,!0)
return e},c.toAssignableList=function(e,t){for(var n,r=e.length,i=0;i<r;i++){var a=e[i]
a&&this.toAssignable(a,t)}return r&&(n=e[r-1],6===this.options.ecmaVersion&&t&&n&&"RestElement"===n.type&&"Identifier"!==n.argument.type&&this.unexpected(n.argument.start)),e},c.parseSpread=function(e){var t=this.startNode()
return this.next(),t.argument=this.parseMaybeAssign(!1,e),this.finishNode(t,"SpreadElement")},c.parseRestBinding=function(){var e=this.startNode()
return this.next(),6===this.options.ecmaVersion&&this.type!==y.name&&this.unexpected(),e.argument=this.parseBindingAtom(),this.finishNode(e,"RestElement")},c.parseBindingAtom=function(){if(6<=this.options.ecmaVersion)switch(this.type){case y.bracketL:var e=this.startNode()
return this.next(),e.elements=this.parseBindingList(y.bracketR,!0,!0),this.finishNode(e,"ArrayPattern")
case y.braceL:return this.parseObj(!0)}return this.parseIdent()},c.parseBindingList=function(e,t,n,r){for(var i=[],a=!0;!this.eat(e);)if(a?a=!1:this.expect(y.comma),t&&this.type===y.comma)i.push(null)
else{if(n&&this.afterTrailingComma(e))break
if(this.type===y.ellipsis){var s=this.parseRestBinding()
this.parseBindingListItem(s),i.push(s),this.type===y.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.expect(e)
break}i.push(this.parseAssignableListItem(r))}return i},c.parseAssignableListItem=function(e){var t=this.parseMaybeDefault(this.start,this.startLoc)
return this.parseBindingListItem(t),t},c.parseBindingListItem=function(e){return e},c.parseMaybeDefault=function(e,t,n){if(n=n||this.parseBindingAtom(),this.options.ecmaVersion<6||!this.eat(y.eq))return n
return(t=this.startNodeAt(e,t)).left=n,t.right=this.parseMaybeAssign(),this.finishNode(t,"AssignmentPattern")},c.checkLValSimple=function(e,t,n){var r=0!==(t=void 0===t?0:t)
switch(e.type){case"Identifier":this.strict&&this.reservedWordsStrictBind.test(e.name)&&this.raiseRecoverable(e.start,(r?"Binding ":"Assigning to ")+e.name+" in strict mode"),r&&(2===t&&"let"===e.name&&this.raiseRecoverable(e.start,"let is disallowed as a lexically bound name"),n&&(I(n,e.name)&&this.raiseRecoverable(e.start,"Argument name clash"),n[e.name]=!0),5!==t&&this.declareName(e.name,t,e.start))
break
case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side")
break
case"MemberExpression":r&&this.raiseRecoverable(e.start,"Binding member expression")
break
case"ParenthesizedExpression":return r&&this.raiseRecoverable(e.start,"Binding parenthesized expression"),this.checkLValSimple(e.expression,t,n)
default:this.raise(e.start,(r?"Binding":"Assigning to")+" rvalue")}},c.checkLValPattern=function(e,t,n){switch(void 0===t&&(t=0),e.type){case"ObjectPattern":for(var r=0,i=e.properties;r<i.length;r+=1){var a=i[r]
this.checkLValInnerPattern(a,t,n)}break
case"ArrayPattern":for(var s=0,o=e.elements;s<o.length;s+=1){var u=o[s]
u&&this.checkLValInnerPattern(u,t,n)}break
default:this.checkLValSimple(e,t,n)}}
var X={b_stat:new(m=function(e,t,n,r,i){this.token=e,this.isExpr=!!t,this.preserveSpace=!!n,this.override=r,this.generator=!!i})("{",!(c.checkLValInnerPattern=function(e,t,n){switch(void 0===t&&(t=0),e.type){case"Property":this.checkLValInnerPattern(e.value,t,n)
break
case"AssignmentPattern":this.checkLValPattern(e.left,t,n)
break
case"RestElement":this.checkLValPattern(e.argument,t,n)
break
default:this.checkLValPattern(e,t,n)}})),b_expr:new m("{",!0),b_tmpl:new m("${",!1),p_stat:new m("(",!1),p_expr:new m("(",!0),q_tmpl:new m("`",!0,!0,function(e){return e.tryReadTemplateToken()}),f_stat:new m("function",!1),f_expr:new m("function",!0),f_expr_gen:new m("function",!0,!1,null,!0),f_gen:new m("function",!1,!1,null,!0)};(A=q.prototype).initialContext=function(){return[X.b_stat]},A.curContext=function(){return this.context[this.context.length-1]},A.braceIsBlock=function(e){var t=this.curContext()
return t===X.f_expr||t===X.f_stat||(e!==y.colon||t!==X.b_stat&&t!==X.b_expr?e===y._return||e===y.name&&this.exprAllowed?v.test(this.input.slice(this.lastTokEnd,this.start)):e===y._else||e===y.semi||e===y.eof||e===y.parenR||e===y.arrow||(e===y.braceL?t===X.b_stat:e!==y._var&&e!==y._const&&e!==y.name&&!this.exprAllowed):!t.isExpr)},A.inGeneratorContext=function(){for(var e=this.context.length-1;1<=e;e--){var t=this.context[e]
if("function"===t.token)return t.generator}return!1},A.updateContext=function(e){var t,n=this.type
n.keyword&&e===y.dot?this.exprAllowed=!1:(t=n.updateContext)?t.call(this,e):this.exprAllowed=n.beforeExpr},A.overrideContext=function(e){this.curContext()!==e&&(this.context[this.context.length-1]=e)},y.parenR.updateContext=y.braceR.updateContext=function(){var e
1!==this.context.length?((e=this.context.pop())===X.b_stat&&"function"===this.curContext().token&&(e=this.context.pop()),this.exprAllowed=!e.isExpr):this.exprAllowed=!0},y.braceL.updateContext=function(e){this.context.push(this.braceIsBlock(e)?X.b_stat:X.b_expr),this.exprAllowed=!0},y.dollarBraceL.updateContext=function(){this.context.push(X.b_tmpl),this.exprAllowed=!0},y.parenL.updateContext=function(e){e=e===y._if||e===y._for||e===y._with||e===y._while
this.context.push(e?X.p_stat:X.p_expr),this.exprAllowed=!0},y.incDec.updateContext=function(){},y._function.updateContext=y._class.updateContext=function(e){!e.beforeExpr||e===y._else||e===y.semi&&this.curContext()!==X.p_stat||e===y._return&&v.test(this.input.slice(this.lastTokEnd,this.start))||(e===y.colon||e===y.braceL)&&this.curContext()===X.b_stat?this.context.push(X.f_stat):this.context.push(X.f_expr),this.exprAllowed=!1},y.colon.updateContext=function(){"function"===this.curContext().token&&this.context.pop(),this.exprAllowed=!0},y.backQuote.updateContext=function(){this.curContext()===X.q_tmpl?this.context.pop():this.context.push(X.q_tmpl),this.exprAllowed=!1},y.star.updateContext=function(e){e===y._function&&(e=this.context.length-1,this.context[e]===X.f_expr?this.context[e]=X.f_expr_gen:this.context[e]=X.f_gen),this.exprAllowed=!0},y.name.updateContext=function(e){var t=!1
6<=this.options.ecmaVersion&&e!==y.dot&&("of"===this.value&&!this.exprAllowed||"yield"===this.value&&this.inGeneratorContext())&&(t=!0),this.exprAllowed=t};(R=q.prototype).checkPropClash=function(e,t,n){if(!(9<=this.options.ecmaVersion&&"SpreadElement"===e.type||6<=this.options.ecmaVersion&&(e.computed||e.method||e.shorthand))){var r=e.key
switch(r.type){case"Identifier":i=r.name
break
case"Literal":i=String(r.value)
break
default:return}var i,e=e.kind
6<=this.options.ecmaVersion?"__proto__"===i&&"init"===e&&(t.proto&&(n?n.doubleProto<0&&(n.doubleProto=r.start):this.raiseRecoverable(r.start,"Redefinition of __proto__ property")),t.proto=!0):((n=t[i="$"+i])?("init"===e?this.strict&&n.init||n.get||n.set:n.init||n[e])&&this.raiseRecoverable(r.start,"Redefinition of property"):n=t[i]={init:!1,get:!1,set:!1},n[e]=!0)}},R.parseExpression=function(e,t){var n=this.start,r=this.startLoc,i=this.parseMaybeAssign(e,t)
if(this.type!==y.comma)return i
var a=this.startNodeAt(n,r)
for(a.expressions=[i];this.eat(y.comma);)a.expressions.push(this.parseMaybeAssign(e,t))
return this.finishNode(a,"SequenceExpression")},R.parseMaybeAssign=function(e,t,n){if(this.isContextual("yield")){if(this.inGenerator)return this.parseYield(e)
this.exprAllowed=!1}var r=!1,i=-1,a=-1,s=-1
t?(i=t.parenthesizedAssign,a=t.trailingComma,s=t.doubleProto,t.parenthesizedAssign=t.trailingComma=-1):(t=new H,r=!0)
var o=this.start,u=this.startLoc
this.type!==y.parenL&&this.type!==y.name||(this.potentialArrowAt=this.start,this.potentialArrowInForAwait="await"===e)
var c=this.parseMaybeConditional(e,t)
if(n&&(c=n.call(this,c,o,u)),this.type.isAssign)return(u=this.startNodeAt(o,u)).operator=this.value,this.type===y.eq&&(c=this.toAssignable(c,!1,t)),r||(t.parenthesizedAssign=t.trailingComma=t.doubleProto=-1),t.shorthandAssign>=c.start&&(t.shorthandAssign=-1),this.type===y.eq?this.checkLValPattern(c):this.checkLValSimple(c),u.left=c,this.next(),u.right=this.parseMaybeAssign(e),-1<s&&(t.doubleProto=s),this.finishNode(u,"AssignmentExpression")
return r&&this.checkExpressionErrors(t,!0),-1<i&&(t.parenthesizedAssign=i),-1<a&&(t.trailingComma=a),c},R.parseMaybeConditional=function(e,t){var n=this.start,r=this.startLoc,i=this.parseExprOps(e,t)
if(this.checkExpressionErrors(t))return i
if(this.eat(y.question))return(r=this.startNodeAt(n,r)).test=i,r.consequent=this.parseMaybeAssign(),this.expect(y.colon),r.alternate=this.parseMaybeAssign(e),this.finishNode(r,"ConditionalExpression")
return i},R.parseExprOps=function(e,t){var n=this.start,r=this.startLoc,i=this.parseMaybeUnary(t,!1,!1,e)
return this.checkExpressionErrors(t)||i.start===n&&"ArrowFunctionExpression"===i.type?i:this.parseExprOp(i,n,r,-1,e)},R.parseExprOp=function(e,t,n,r,i){if(null==(l=this.type.binop)||i&&this.type===y._in||!(r<l))return e
var a=this.type===y.logicalOR||this.type===y.logicalAND,s=this.type===y.coalesce
s&&(l=y.logicalAND.binop)
var o=this.value
this.next()
var u=this.start,c=this.startLoc,l=this.parseExprOp(this.parseMaybeUnary(null,!1,!1,i),u,c,l,i),o=this.buildBinary(t,n,e,l,o,a||s)
return(a&&this.type===y.coalesce||s&&(this.type===y.logicalOR||this.type===y.logicalAND))&&this.raiseRecoverable(this.start,"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"),this.parseExprOp(o,t,n,r,i)},R.buildBinary=function(e,t,n,r,i,a){"PrivateIdentifier"===r.type&&this.raise(r.start,"Private identifier can only be left side of binary expression")
return(t=this.startNodeAt(e,t)).left=n,t.operator=i,t.right=r,this.finishNode(t,a?"LogicalExpression":"BinaryExpression")},R.parseMaybeUnary=function(e,t,n,r){var i,a=this.start,s=this.startLoc
if(this.isContextual("await")&&this.canAwait)i=this.parseAwait(r),t=!0
else if(this.type.prefix){var o=this.startNode(),u=this.type===y.incDec
o.operator=this.value,o.prefix=!0,this.next(),o.argument=this.parseMaybeUnary(null,!0,u,r),this.checkExpressionErrors(e,!0),u?this.checkLValSimple(o.argument):this.strict&&"delete"===o.operator&&function e(t){return"Identifier"===t.type||"ParenthesizedExpression"===t.type&&e(t.expression)}(o.argument)?this.raiseRecoverable(o.start,"Deleting local variable in strict mode"):"delete"===o.operator&&function e(t){return"MemberExpression"===t.type&&"PrivateIdentifier"===t.property.type||"ChainExpression"===t.type&&e(t.expression)||"ParenthesizedExpression"===t.type&&e(t.expression)}(o.argument)?this.raiseRecoverable(o.start,"Private fields can not be deleted"):t=!0,i=this.finishNode(o,u?"UpdateExpression":"UnaryExpression")}else if(t||this.type!==y.privateId){if(i=this.parseExprSubscripts(e,r),this.checkExpressionErrors(e))return i
for(;this.type.postfix&&!this.canInsertSemicolon();){var c=this.startNodeAt(a,s)
c.operator=this.value,c.prefix=!1,c.argument=i,this.checkLValSimple(i),this.next(),i=this.finishNode(c,"UpdateExpression")}}else(r||0===this.privateNameStack.length)&&this.options.checkPrivateFields&&this.unexpected(),i=this.parsePrivateIdent(),this.type!==y._in&&this.unexpected()
return n||!this.eat(y.starstar)?i:t?void this.unexpected(this.lastTokStart):this.buildBinary(a,s,i,this.parseMaybeUnary(null,!1,!1,r),"**",!1)},R.parseExprSubscripts=function(e,t){var n=this.start,r=this.startLoc,i=this.parseExprAtom(e,t)
if("ArrowFunctionExpression"===i.type&&")"!==this.input.slice(this.lastTokStart,this.lastTokEnd))return i
t=this.parseSubscripts(i,n,r,!1,t)
return e&&"MemberExpression"===t.type&&(e.parenthesizedAssign>=t.start&&(e.parenthesizedAssign=-1),e.parenthesizedBind>=t.start&&(e.parenthesizedBind=-1),e.trailingComma>=t.start&&(e.trailingComma=-1)),t},R.parseSubscripts=function(e,t,n,r,i){for(var a=8<=this.options.ecmaVersion&&"Identifier"===e.type&&"async"===e.name&&this.lastTokEnd===e.end&&!this.canInsertSemicolon()&&e.end-e.start==5&&this.potentialArrowAt===e.start,s=!1;;){var o,u=this.parseSubscript(e,t,n,r,a,s,i)
if(u.optional&&(s=!0),u===e||"ArrowFunctionExpression"===u.type)return s&&((o=this.startNodeAt(t,n)).expression=u,u=this.finishNode(o,"ChainExpression")),u
e=u}},R.shouldParseAsyncArrow=function(){return!this.canInsertSemicolon()&&this.eat(y.arrow)},R.parseSubscriptAsyncArrow=function(e,t,n,r){return this.parseArrowExpression(this.startNodeAt(e,t),n,!0,r)},R.parseSubscript=function(e,t,n,r,i,a,s){var o=11<=this.options.ecmaVersion,u=o&&this.eat(y.questionDot)
r&&u&&this.raise(this.lastTokStart,"Optional chaining cannot appear in the callee of new expressions")
if((h=this.eat(y.bracketL))||u&&this.type!==y.parenL&&this.type!==y.backQuote||this.eat(y.dot))(p=this.startNodeAt(t,n)).object=e,h?(p.property=this.parseExpression(),this.expect(y.bracketR)):this.type===y.privateId&&"Super"!==e.type?p.property=this.parsePrivateIdent():p.property=this.parseIdent("never"!==this.options.allowReserved),p.computed=!!h,o&&(p.optional=u),e=this.finishNode(p,"MemberExpression")
else if(!r&&this.eat(y.parenL)){var c=new H,l=this.yieldPos,h=this.awaitPos,p=this.awaitIdentPos
this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0
r=this.parseExprList(y.parenR,8<=this.options.ecmaVersion,!1,c)
if(i&&!u&&this.shouldParseAsyncArrow())return this.checkPatternErrors(c,!1),this.checkYieldAwaitInDefaultParams(),0<this.awaitIdentPos&&this.raise(this.awaitIdentPos,"Cannot use 'await' as identifier inside an async function"),this.yieldPos=l,this.awaitPos=h,this.awaitIdentPos=p,this.parseSubscriptAsyncArrow(t,n,r,s)
this.checkExpressionErrors(c,!0),this.yieldPos=l||this.yieldPos,this.awaitPos=h||this.awaitPos,this.awaitIdentPos=p||this.awaitIdentPos;(p=this.startNodeAt(t,n)).callee=e,p.arguments=r,o&&(p.optional=u),e=this.finishNode(p,"CallExpression")}else this.type===y.backQuote&&((u||a)&&this.raise(this.start,"Optional chaining cannot appear in the tag of tagged template expressions"),(n=this.startNodeAt(t,n)).tag=e,n.quasi=this.parseTemplate({isTagged:!0}),e=this.finishNode(n,"TaggedTemplateExpression"))
return e},R.parseExprAtom=function(e,t,n){this.type===y.slash&&this.readRegexp()
var r=this.potentialArrowAt===this.start
switch(this.type){case y._super:return this.allowSuper||this.raise(this.start,"'super' keyword outside a method"),u=this.startNode(),this.next(),this.type!==y.parenL||this.allowDirectSuper||this.raise(u.start,"super() call outside constructor of a subclass"),this.type!==y.dot&&this.type!==y.bracketL&&this.type!==y.parenL&&this.unexpected(),this.finishNode(u,"Super")
case y._this:return u=this.startNode(),this.next(),this.finishNode(u,"ThisExpression")
case y.name:var i=this.start,a=this.startLoc,s=this.containsEsc,o=this.parseIdent(!1)
if(8<=this.options.ecmaVersion&&!s&&"async"===o.name&&!this.canInsertSemicolon()&&this.eat(y._function))return this.overrideContext(X.f_expr),this.parseFunction(this.startNodeAt(i,a),0,!1,!0,t)
if(r&&!this.canInsertSemicolon()){if(this.eat(y.arrow))return this.parseArrowExpression(this.startNodeAt(i,a),[o],!1,t)
if(8<=this.options.ecmaVersion&&"async"===o.name&&this.type===y.name&&!s&&(!this.potentialArrowInForAwait||"of"!==this.value||this.containsEsc))return o=this.parseIdent(!1),!this.canInsertSemicolon()&&this.eat(y.arrow)||this.unexpected(),this.parseArrowExpression(this.startNodeAt(i,a),[o],!0,t)}return o
case y.regexp:var u,c=this.value
return(u=this.parseLiteral(c.value)).regex={pattern:c.pattern,flags:c.flags},u
case y.num:case y.string:return this.parseLiteral(this.value)
case y._null:case y._true:case y._false:return(u=this.startNode()).value=this.type===y._null?null:this.type===y._true,u.raw=this.type.keyword,this.next(),this.finishNode(u,"Literal")
case y.parenL:o=this.start,c=this.parseParenAndDistinguishExpression(r,t)
return e&&(e.parenthesizedAssign<0&&!this.isSimpleAssignTarget(c)&&(e.parenthesizedAssign=o),e.parenthesizedBind<0&&(e.parenthesizedBind=o)),c
case y.bracketL:return u=this.startNode(),this.next(),u.elements=this.parseExprList(y.bracketR,!0,!0,e),this.finishNode(u,"ArrayExpression")
case y.braceL:return this.overrideContext(X.b_expr),this.parseObj(!1,e)
case y._function:return u=this.startNode(),this.next(),this.parseFunction(u,0)
case y._class:return this.parseClass(this.startNode(),!1)
case y._new:return this.parseNew()
case y.backQuote:return this.parseTemplate()
case y._import:return 11<=this.options.ecmaVersion?this.parseExprImport(n):this.unexpected()
default:return this.parseExprAtomDefault()}},R.parseExprAtomDefault=function(){this.unexpected()},R.parseExprImport=function(e){var t=this.startNode()
if(this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword import"),this.next(),this.type===y.parenL&&!e)return this.parseDynamicImport(t)
if(this.type===y.dot)return(e=this.startNodeAt(t.start,t.loc&&t.loc.start)).name="import",t.meta=this.finishNode(e,"Identifier"),this.parseImportMeta(t)
this.unexpected()},R.parseDynamicImport=function(e){var t
return this.next(),e.source=this.parseMaybeAssign(),16<=this.options.ecmaVersion?this.eat(y.parenR)?e.options=null:(this.expect(y.comma),this.afterTrailingComma(y.parenR)?e.options=null:(e.options=this.parseMaybeAssign(),this.eat(y.parenR)||(this.expect(y.comma),this.afterTrailingComma(y.parenR)||this.unexpected()))):this.eat(y.parenR)||(t=this.start,this.eat(y.comma)&&this.eat(y.parenR)?this.raiseRecoverable(t,"Trailing comma is not allowed in import()"):this.unexpected(t)),this.finishNode(e,"ImportExpression")},R.parseImportMeta=function(e){this.next()
var t=this.containsEsc
return e.property=this.parseIdent(!0),"meta"!==e.property.name&&this.raiseRecoverable(e.property.start,"The only valid meta property for import is 'import.meta'"),t&&this.raiseRecoverable(e.start,"'import.meta' must not contain escaped characters"),"module"===this.options.sourceType||this.options.allowImportExportEverywhere||this.raiseRecoverable(e.start,"Cannot use 'import.meta' outside a module"),this.finishNode(e,"MetaProperty")},R.parseLiteral=function(e){var t=this.startNode()
return t.value=e,t.raw=this.input.slice(this.start,this.end),110===t.raw.charCodeAt(t.raw.length-1)&&(t.bigint=t.raw.slice(0,-1).replace(/_/g,"")),this.next(),this.finishNode(t,"Literal")},R.parseParenExpression=function(){this.expect(y.parenL)
var e=this.parseExpression()
return this.expect(y.parenR),e},R.shouldParseArrow=function(e){return!this.canInsertSemicolon()},R.parseParenAndDistinguishExpression=function(e,t){var n,r=this.start,i=this.startLoc,a=8<=this.options.ecmaVersion
if(6<=this.options.ecmaVersion){this.next()
var s,o=this.start,u=this.startLoc,c=[],l=!0,h=!1,p=new H,d=this.yieldPos,f=this.awaitPos
for(this.yieldPos=0,this.awaitPos=0;this.type!==y.parenR;){if(l?l=!1:this.expect(y.comma),a&&this.afterTrailingComma(y.parenR,!0)){h=!0
break}if(this.type===y.ellipsis){s=this.start,c.push(this.parseParenItem(this.parseRestBinding())),this.type===y.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element")
break}c.push(this.parseMaybeAssign(!1,p,this.parseParenItem))}var m=this.lastTokEnd,g=this.lastTokEndLoc
if(this.expect(y.parenR),e&&this.shouldParseArrow(c)&&this.eat(y.arrow))return this.checkPatternErrors(p,!1),this.checkYieldAwaitInDefaultParams(),this.yieldPos=d,this.awaitPos=f,this.parseParenArrowList(r,i,c,t)
c.length&&!h||this.unexpected(this.lastTokStart),s&&this.unexpected(s),this.checkExpressionErrors(p,!0),this.yieldPos=d||this.yieldPos,this.awaitPos=f||this.awaitPos,1<c.length?((n=this.startNodeAt(o,u)).expressions=c,this.finishNodeAt(n,"SequenceExpression",m,g)):n=c[0]}else n=this.parseParenExpression()
if(this.options.preserveParens)return(i=this.startNodeAt(r,i)).expression=n,this.finishNode(i,"ParenthesizedExpression")
return n},R.parseParenItem=function(e){return e},R.parseParenArrowList=function(e,t,n,r){return this.parseArrowExpression(this.startNodeAt(e,t),n,!1,r)}
var Y=[]
R.parseNew=function(){this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword new")
var e=this.startNode()
if(this.next(),6<=this.options.ecmaVersion&&this.type===y.dot){var t=this.startNodeAt(e.start,e.loc&&e.loc.start)
t.name="new",e.meta=this.finishNode(t,"Identifier"),this.next()
var n=this.containsEsc
return e.property=this.parseIdent(!0),"target"!==e.property.name&&this.raiseRecoverable(e.property.start,"The only valid meta property for new is 'new.target'"),n&&this.raiseRecoverable(e.start,"'new.target' must not contain escaped characters"),this.allowNewDotTarget||this.raiseRecoverable(e.start,"'new.target' can only be used in functions and class static block"),this.finishNode(e,"MetaProperty")}t=this.start,n=this.startLoc
return e.callee=this.parseSubscripts(this.parseExprAtom(null,!1,!0),t,n,!0,!1),this.eat(y.parenL)?e.arguments=this.parseExprList(y.parenR,8<=this.options.ecmaVersion,!1):e.arguments=Y,this.finishNode(e,"NewExpression")},R.parseTemplateElement=function(e){var t=e.isTagged,e=this.startNode()
return this.type===y.invalidTemplate?(t||this.raiseRecoverable(this.start,"Bad escape sequence in untagged template literal"),e.value={raw:this.value.replace(/\r\n?/g,"\n"),cooked:null}):e.value={raw:this.input.slice(this.start,this.end).replace(/\r\n?/g,"\n"),cooked:this.value},this.next(),e.tail=this.type===y.backQuote,this.finishNode(e,"TemplateElement")},R.parseTemplate=function(e){var t=(e=void 0===e?{}:e).isTagged
void 0===t&&(t=!1)
var n=this.startNode()
this.next(),n.expressions=[]
var r=this.parseTemplateElement({isTagged:t})
for(n.quasis=[r];!r.tail;)this.type===y.eof&&this.raise(this.pos,"Unterminated template literal"),this.expect(y.dollarBraceL),n.expressions.push(this.parseExpression()),this.expect(y.braceR),n.quasis.push(r=this.parseTemplateElement({isTagged:t}))
return this.next(),this.finishNode(n,"TemplateLiteral")},R.isAsyncProp=function(e){return!e.computed&&"Identifier"===e.key.type&&"async"===e.key.name&&(this.type===y.name||this.type===y.num||this.type===y.string||this.type===y.bracketL||this.type.keyword||9<=this.options.ecmaVersion&&this.type===y.star)&&!v.test(this.input.slice(this.lastTokEnd,this.start))},R.parseObj=function(e,t){var n=this.startNode(),r=!0,i={}
for(n.properties=[],this.next();!this.eat(y.braceR);){if(r)r=!1
else if(this.expect(y.comma),5<=this.options.ecmaVersion&&this.afterTrailingComma(y.braceR))break
var a=this.parseProperty(e,t)
e||this.checkPropClash(a,i,t),n.properties.push(a)}return this.finishNode(n,e?"ObjectPattern":"ObjectExpression")},R.parseProperty=function(e,t){var n,r,i,a,s=this.startNode()
if(9<=this.options.ecmaVersion&&this.eat(y.ellipsis))return e?(s.argument=this.parseIdent(!1),this.type===y.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.finishNode(s,"RestElement")):(s.argument=this.parseMaybeAssign(!1,t),this.type===y.comma&&t&&t.trailingComma<0&&(t.trailingComma=this.start),this.finishNode(s,"SpreadElement"))
6<=this.options.ecmaVersion&&(s.method=!1,s.shorthand=!1,(e||t)&&(i=this.start,a=this.startLoc),e||(n=this.eat(y.star)))
var o=this.containsEsc
return this.parsePropertyName(s),!e&&!o&&8<=this.options.ecmaVersion&&!n&&this.isAsyncProp(s)?(r=!0,n=9<=this.options.ecmaVersion&&this.eat(y.star),this.parsePropertyName(s)):r=!1,this.parsePropertyValue(s,e,n,r,i,a,t,o),this.finishNode(s,"Property")},R.parseGetterSetter=function(e){var t=e.key.name
this.parsePropertyName(e),e.value=this.parseMethod(!1),e.kind=t
t="get"===e.kind?0:1
e.value.params.length!==t?(t=e.value.start,"get"===e.kind?this.raiseRecoverable(t,"getter should have no params"):this.raiseRecoverable(t,"setter should have exactly one param")):"set"===e.kind&&"RestElement"===e.value.params[0].type&&this.raiseRecoverable(e.value.params[0].start,"Setter cannot use rest params")},R.parsePropertyValue=function(e,t,n,r,i,a,s,o){(n||r)&&this.type===y.colon&&this.unexpected(),this.eat(y.colon)?(e.value=t?this.parseMaybeDefault(this.start,this.startLoc):this.parseMaybeAssign(!1,s),e.kind="init"):6<=this.options.ecmaVersion&&this.type===y.parenL?(t&&this.unexpected(),e.method=!0,e.value=this.parseMethod(n,r),e.kind="init"):t||o||!(5<=this.options.ecmaVersion)||e.computed||"Identifier"!==e.key.type||"get"!==e.key.name&&"set"!==e.key.name||this.type===y.comma||this.type===y.braceR||this.type===y.eq?6<=this.options.ecmaVersion&&!e.computed&&"Identifier"===e.key.type?((n||r)&&this.unexpected(),this.checkUnreserved(e.key),"await"!==e.key.name||this.awaitIdentPos||(this.awaitIdentPos=i),t?e.value=this.parseMaybeDefault(i,a,this.copyNode(e.key)):this.type===y.eq&&s?(s.shorthandAssign<0&&(s.shorthandAssign=this.start),e.value=this.parseMaybeDefault(i,a,this.copyNode(e.key))):e.value=this.copyNode(e.key),e.kind="init",e.shorthand=!0):this.unexpected():((n||r)&&this.unexpected(),this.parseGetterSetter(e))},R.parsePropertyName=function(e){if(6<=this.options.ecmaVersion){if(this.eat(y.bracketL))return e.computed=!0,e.key=this.parseMaybeAssign(),this.expect(y.bracketR),e.key
e.computed=!1}return e.key=this.type===y.num||this.type===y.string?this.parseExprAtom():this.parseIdent("never"!==this.options.allowReserved)},R.initFunction=function(e){e.id=null,6<=this.options.ecmaVersion&&(e.generator=e.expression=!1),8<=this.options.ecmaVersion&&(e.async=!1)},R.parseMethod=function(e,t,n){var r=this.startNode(),i=this.yieldPos,a=this.awaitPos,s=this.awaitIdentPos
return this.initFunction(r),6<=this.options.ecmaVersion&&(r.generator=e),8<=this.options.ecmaVersion&&(r.async=!!t),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(64|U(t,r.generator)|(n?128:0)),this.expect(y.parenL),r.params=this.parseBindingList(y.parenR,!1,8<=this.options.ecmaVersion),this.checkYieldAwaitInDefaultParams(),this.parseFunctionBody(r,!1,!0,!1),this.yieldPos=i,this.awaitPos=a,this.awaitIdentPos=s,this.finishNode(r,"FunctionExpression")},R.parseArrowExpression=function(e,t,n,r){var i=this.yieldPos,a=this.awaitPos,s=this.awaitIdentPos
return this.enterScope(16|U(n,!1)),this.initFunction(e),8<=this.options.ecmaVersion&&(e.async=!!n),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,e.params=this.toAssignableList(t,!0),this.parseFunctionBody(e,!0,!1,r),this.yieldPos=i,this.awaitPos=a,this.awaitIdentPos=s,this.finishNode(e,"ArrowFunctionExpression")},R.parseFunctionBody=function(e,t,n,r){var i=t&&this.type!==y.braceL,a=this.strict,s=!1
i?(e.body=this.parseMaybeAssign(r),e.expression=!0,this.checkParams(e,!1)):(r=7<=this.options.ecmaVersion&&!this.isSimpleParamList(e.params),a&&!r||(s=this.strictDirective(this.end))&&r&&this.raiseRecoverable(e.start,"Illegal 'use strict' directive in function with non-simple parameter list"),r=this.labels,this.labels=[],s&&(this.strict=!0),this.checkParams(e,!a&&!s&&!t&&!n&&this.isSimpleParamList(e.params)),this.strict&&e.id&&this.checkLValSimple(e.id,5),e.body=this.parseBlock(!1,void 0,s&&!a),e.expression=!1,this.adaptDirectivePrologue(e.body.body),this.labels=r),this.exitScope()},R.isSimpleParamList=function(e){for(var t=0,n=e;t<n.length;t+=1)if("Identifier"!==n[t].type)return!1
return!0},R.checkParams=function(e,t){for(var n=Object.create(null),r=0,i=e.params;r<i.length;r+=1){var a=i[r]
this.checkLValInnerPattern(a,1,t?null:n)}},R.parseExprList=function(e,t,n,r){for(var i=[],a=!0;!this.eat(e);){if(a)a=!1
else if(this.expect(y.comma),t&&this.afterTrailingComma(e))break
var s=void 0
n&&this.type===y.comma?s=null:this.type===y.ellipsis?(s=this.parseSpread(r),r&&this.type===y.comma&&r.trailingComma<0&&(r.trailingComma=this.start)):s=this.parseMaybeAssign(!1,r),i.push(s)}return i},R.checkUnreserved=function(e){var t=e.start,n=e.end,e=e.name
this.inGenerator&&"yield"===e&&this.raiseRecoverable(t,"Cannot use 'yield' as identifier inside a generator"),this.inAsync&&"await"===e&&this.raiseRecoverable(t,"Cannot use 'await' as identifier inside an async function"),259&this.currentThisScope().flags||"arguments"!==e||this.raiseRecoverable(t,"Cannot use 'arguments' in class field initializer"),!this.inClassStaticBlock||"arguments"!==e&&"await"!==e||this.raise(t,"Cannot use "+e+" in class static initialization block"),this.keywords.test(e)&&this.raise(t,"Unexpected keyword '"+e+"'"),this.options.ecmaVersion<6&&-1!==this.input.slice(t,n).indexOf("\\")||(this.strict?this.reservedWordsStrict:this.reservedWords).test(e)&&(this.inAsync||"await"!==e||this.raiseRecoverable(t,"Cannot use keyword 'await' outside an async function"),this.raiseRecoverable(t,"The keyword '"+e+"' is reserved"))},R.parseIdent=function(e){var t=this.parseIdentNode()
return this.next(!!e),this.finishNode(t,"Identifier"),e||(this.checkUnreserved(t),"await"!==t.name||this.awaitIdentPos||(this.awaitIdentPos=t.start)),t},R.parseIdentNode=function(){var e=this.startNode()
return this.type===y.name?e.name=this.value:this.type.keyword?(e.name=this.type.keyword,"class"!==e.name&&"function"!==e.name||this.lastTokEnd===this.lastTokStart+1&&46===this.input.charCodeAt(this.lastTokStart)||this.context.pop(),this.type=y.name):this.unexpected(),e},R.parsePrivateIdent=function(){var e=this.startNode()
return this.type===y.privateId?e.name=this.value:this.unexpected(),this.next(),this.finishNode(e,"PrivateIdentifier"),this.options.checkPrivateFields&&(0===this.privateNameStack.length?this.raise(e.start,"Private field '#"+e.name+"' must be declared in an enclosing class"):this.privateNameStack[this.privateNameStack.length-1].used.push(e)),e},R.parseYield=function(e){this.yieldPos||(this.yieldPos=this.start)
var t=this.startNode()
return this.next(),this.type===y.semi||this.canInsertSemicolon()||this.type!==y.star&&!this.type.startsExpr?(t.delegate=!1,t.argument=null):(t.delegate=this.eat(y.star),t.argument=this.parseMaybeAssign(e)),this.finishNode(t,"YieldExpression")},R.parseAwait=function(e){this.awaitPos||(this.awaitPos=this.start)
var t=this.startNode()
return this.next(),t.argument=this.parseMaybeUnary(null,!0,!1,e),this.finishNode(t,"AwaitExpression")};(G=q.prototype).raise=function(e,t){var n=B(this.input,e)
t+=" ("+n.line+":"+n.column+")",this.sourceFile&&(t+=" in "+this.sourceFile)
throw(t=new SyntaxError(t)).pos=e,t.loc=n,t.raisedAt=this.pos,t},G.raiseRecoverable=G.raise,G.curPosition=function(){if(this.options.locations)return new D(this.curLine,this.pos-this.lineStart)}
function ee(e){this.flags=e,this.var=[],this.lexical=[],this.functions=[]}(t=q.prototype).enterScope=function(e){this.scopeStack.push(new ee(e))},t.exitScope=function(){this.scopeStack.pop()},t.treatFunctionsAsVarInScope=function(e){return 2&e.flags||!this.inModule&&1&e.flags},t.declareName=function(e,t,n){var r=!1
if(2===t){var i=this.currentScope(),r=-1<i.lexical.indexOf(e)||-1<i.functions.indexOf(e)||-1<i.var.indexOf(e)
i.lexical.push(e),this.inModule&&1&i.flags&&delete this.undefinedExports[e]}else if(4===t)this.currentScope().lexical.push(e)
else if(3===t){t=this.currentScope()
r=this.treatFunctionsAsVar?-1<t.lexical.indexOf(e):-1<t.lexical.indexOf(e)||-1<t.var.indexOf(e),t.functions.push(e)}else for(var a=this.scopeStack.length-1;0<=a;--a){var s=this.scopeStack[a]
if(-1<s.lexical.indexOf(e)&&!(32&s.flags&&s.lexical[0]===e)||!this.treatFunctionsAsVarInScope(s)&&-1<s.functions.indexOf(e)){r=!0
break}if(s.var.push(e),this.inModule&&1&s.flags&&delete this.undefinedExports[e],259&s.flags)break}r&&this.raiseRecoverable(n,"Identifier '"+e+"' has already been declared")},t.checkLocalExport=function(e){-1===this.scopeStack[0].lexical.indexOf(e.name)&&-1===this.scopeStack[0].var.indexOf(e.name)&&(this.undefinedExports[e.name]=e)},t.currentScope=function(){return this.scopeStack[this.scopeStack.length-1]},t.currentVarScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e]
if(771&t.flags)return t}},t.currentThisScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e]
if(771&t.flags&&!(16&t.flags))return t}}
function te(e,t,n){this.type="",this.start=t,this.end=0,e.options.locations&&(this.loc=new L(e,n)),e.options.directSourceFile&&(this.sourceFile=e.options.directSourceFile),e.options.ranges&&(this.range=[t,0])}function ne(e,t,n,r){return e.type=t,e.end=n,this.options.locations&&(e.loc.end=r),this.options.ranges&&(e.range[1]=n),e}(c=q.prototype).startNode=function(){return new te(this,this.start,this.startLoc)},c.startNodeAt=function(e,t){return new te(this,e,t)},c.finishNode=function(e,t){return ne.call(this,e,t,this.lastTokEnd,this.lastTokEndLoc)},c.finishNodeAt=function(e,t,n,r){return ne.call(this,e,t,n,r)},c.copyNode=function(e){var t,n=new te(this,e.start,this.startLoc)
for(t in e)n[t]=e[t]
return n}
var re={9:A="ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS",10:R=A+" Extended_Pictographic",11:R,12:G=R+" EBase EComp EMod EPres ExtPict",13:G,14:"ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS Extended_Pictographic EBase EComp EMod EPres ExtPict"},ie={9:"",10:"",11:"",12:"",13:"",14:"Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji"},ae="Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu",se={9:t="Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb",10:c=t+" Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd",11:A=c+" Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho",12:R=A+" Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi",13:G=R+" Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith",14:"Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sunu Sunuwar Todhri Todr Tulu_Tigalari Tutg Unknown Zzzz"},oe={}
for(var ue,ce=0,le=[9,10,11,12,13,14];ce<le.length;ce+=1)(ue=oe[ue=le[ce]]={binary:O(re[ue]+" "+ae),binaryOfStrings:O(ie[ue]),nonBinary:{General_Category:O(ae),Script:O(se[ue])}}).nonBinary.Script_Extensions=ue.nonBinary.Script,ue.nonBinary.gc=ue.nonBinary.General_Category,ue.nonBinary.sc=ue.nonBinary.Script,ue.nonBinary.scx=ue.nonBinary.Script_Extensions
function he(e,t){this.parent=e,this.base=t||this}G=q.prototype
he.prototype.separatedFrom=function(e){for(var t=this;t;t=t.parent)for(var n=e;n;n=n.parent)if(t.base===n.base&&t!==n)return!0
return!1},he.prototype.sibling=function(){return new he(this.parent,this.base)}
function pe(e){this.parser=e,this.validFlags="gim"+(6<=e.options.ecmaVersion?"uy":"")+(9<=e.options.ecmaVersion?"s":"")+(13<=e.options.ecmaVersion?"d":"")+(15<=e.options.ecmaVersion?"v":""),this.unicodeProperties=oe[14<=e.options.ecmaVersion?14:e.options.ecmaVersion],this.source="",this.flags="",this.start=0,this.switchU=!1,this.switchV=!1,this.switchN=!1,this.pos=0,this.lastIntValue=0,this.lastStringValue="",this.lastAssertionIsQuantifiable=!1,this.numCapturingParens=0,this.maxBackReference=0,this.groupNames=Object.create(null),this.backReferenceNames=[],this.branchID=null}function de(e){return 36===e||40<=e&&e<=43||46===e||63===e||91<=e&&e<=94||123<=e&&e<=125}function fe(e){return 65<=e&&e<=90||97<=e&&e<=122}pe.prototype.reset=function(e,t,n){var r=-1!==n.indexOf("v"),i=-1!==n.indexOf("u")
this.start=0|e,this.source=t+"",this.flags=n,r&&15<=this.parser.options.ecmaVersion?(this.switchU=!0,this.switchV=!0,this.switchN=!0):(this.switchU=i&&6<=this.parser.options.ecmaVersion,this.switchV=!1,this.switchN=i&&9<=this.parser.options.ecmaVersion)},pe.prototype.raise=function(e){this.parser.raiseRecoverable(this.start,"Invalid regular expression: /"+this.source+"/: "+e)},pe.prototype.at=function(e,t){void 0===t&&(t=!1)
var n=this.source,r=n.length
if(r<=e)return-1
var i=n.charCodeAt(e)
if(!t&&!this.switchU||i<=55295||57344<=i||r<=e+1)return i
return 56320<=(e=n.charCodeAt(e+1))&&e<=57343?(i<<10)+e-56613888:i},pe.prototype.nextIndex=function(e,t){void 0===t&&(t=!1)
var n=this.source,r=n.length
if(r<=e)return r
var i,a=n.charCodeAt(e)
return!t&&!this.switchU||a<=55295||57344<=a||r<=e+1||(i=n.charCodeAt(e+1))<56320||57343<i?e+1:e+2},pe.prototype.current=function(e){return this.at(this.pos,e=void 0===e?!1:e)},pe.prototype.lookahead=function(e){return this.at(this.nextIndex(this.pos,e=void 0===e?!1:e),e)},pe.prototype.advance=function(e){this.pos=this.nextIndex(this.pos,e=void 0===e?!1:e)},pe.prototype.eat=function(e,t){return this.current(t=void 0===t?!1:t)===e&&(this.advance(t),!0)},pe.prototype.eatChars=function(e,t){void 0===t&&(t=!1)
for(var n=this.pos,r=0,i=e;r<i.length;r+=1){var a=i[r],s=this.at(n,t)
if(-1===s||s!==a)return!1
n=this.nextIndex(n,t)}return this.pos=n,!0},G.validateRegExpFlags=function(e){for(var t=e.validFlags,n=e.flags,r=!1,i=!1,a=0;a<n.length;a++){var s=n.charAt(a);-1===t.indexOf(s)&&this.raise(e.start,"Invalid regular expression flag"),-1<n.indexOf(s,a+1)&&this.raise(e.start,"Duplicate regular expression flag"),"u"===s&&(r=!0),"v"===s&&(i=!0)}15<=this.options.ecmaVersion&&r&&i&&this.raise(e.start,"Invalid regular expression flag")},G.validateRegExpPattern=function(t){this.regexp_pattern(t),!t.switchN&&9<=this.options.ecmaVersion&&function(){for(var e in t.groupNames)return 1}()&&(t.switchN=!0,this.regexp_pattern(t))},G.regexp_pattern=function(e){e.pos=0,e.lastIntValue=0,e.lastStringValue="",e.lastAssertionIsQuantifiable=!1,e.numCapturingParens=0,e.maxBackReference=0,e.groupNames=Object.create(null),e.backReferenceNames.length=0,e.branchID=null,this.regexp_disjunction(e),e.pos!==e.source.length&&(e.eat(41)&&e.raise("Unmatched ')'"),(e.eat(93)||e.eat(125))&&e.raise("Lone quantifier brackets")),e.maxBackReference>e.numCapturingParens&&e.raise("Invalid escape")
for(var t=0,n=e.backReferenceNames;t<n.length;t+=1){var r=n[t]
e.groupNames[r]||e.raise("Invalid named capture referenced")}},G.regexp_disjunction=function(e){var t=16<=this.options.ecmaVersion
for(t&&(e.branchID=new he(e.branchID,null)),this.regexp_alternative(e);e.eat(124);)t&&(e.branchID=e.branchID.sibling()),this.regexp_alternative(e)
t&&(e.branchID=e.branchID.parent),this.regexp_eatQuantifier(e,!0)&&e.raise("Nothing to repeat"),e.eat(123)&&e.raise("Lone quantifier brackets")},G.regexp_alternative=function(e){for(;e.pos<e.source.length&&this.regexp_eatTerm(e););},G.regexp_eatTerm=function(e){return this.regexp_eatAssertion(e)?(e.lastAssertionIsQuantifiable&&this.regexp_eatQuantifier(e)&&e.switchU&&e.raise("Invalid quantifier"),!0):!(e.switchU?!this.regexp_eatAtom(e):!this.regexp_eatExtendedAtom(e))&&(this.regexp_eatQuantifier(e),!0)},G.regexp_eatAssertion=function(e){var t=e.pos
if(e.lastAssertionIsQuantifiable=!1,e.eat(94)||e.eat(36))return!0
if(e.eat(92)){if(e.eat(66)||e.eat(98))return!0
e.pos=t}if(e.eat(40)&&e.eat(63)){var n=!1
if(9<=this.options.ecmaVersion&&(n=e.eat(60)),e.eat(61)||e.eat(33))return this.regexp_disjunction(e),e.eat(41)||e.raise("Unterminated group"),e.lastAssertionIsQuantifiable=!n,!0}return e.pos=t,!1},G.regexp_eatQuantifier=function(e,t){return!!this.regexp_eatQuantifierPrefix(e,t=void 0===t?!1:t)&&(e.eat(63),!0)},G.regexp_eatQuantifierPrefix=function(e,t){return e.eat(42)||e.eat(43)||e.eat(63)||this.regexp_eatBracedQuantifier(e,t)},G.regexp_eatBracedQuantifier=function(e,t){var n=e.pos
if(e.eat(123)){var r,i=-1
if(this.regexp_eatDecimalDigits(e)&&(r=e.lastIntValue,e.eat(44)&&this.regexp_eatDecimalDigits(e)&&(i=e.lastIntValue),e.eat(125)))return-1!==i&&i<r&&!t&&e.raise("numbers out of order in {} quantifier"),!0
e.switchU&&!t&&e.raise("Incomplete quantifier"),e.pos=n}return!1},G.regexp_eatAtom=function(e){return this.regexp_eatPatternCharacters(e)||e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)},G.regexp_eatReverseSolidusAtomEscape=function(e){var t=e.pos
if(e.eat(92)){if(this.regexp_eatAtomEscape(e))return!0
e.pos=t}return!1},G.regexp_eatUncapturingGroup=function(e){var t=e.pos
if(e.eat(40)){if(e.eat(63)){if(16<=this.options.ecmaVersion){var n=this.regexp_eatModifiers(e),r=e.eat(45)
if(n||r){for(var i=0;i<n.length;i++){var a=n.charAt(i);-1<n.indexOf(a,i+1)&&e.raise("Duplicate regular expression modifiers")}if(r){var s=this.regexp_eatModifiers(e)
n||s||58!==e.current()||e.raise("Invalid regular expression modifiers")
for(var o=0;o<s.length;o++){var u=s.charAt(o);(-1<s.indexOf(u,o+1)||-1<n.indexOf(u))&&e.raise("Duplicate regular expression modifiers")}}}}if(e.eat(58)){if(this.regexp_disjunction(e),e.eat(41))return!0
e.raise("Unterminated group")}}e.pos=t}return!1},G.regexp_eatCapturingGroup=function(e){if(e.eat(40)){if(9<=this.options.ecmaVersion?this.regexp_groupSpecifier(e):63===e.current()&&e.raise("Invalid group"),this.regexp_disjunction(e),e.eat(41))return e.numCapturingParens+=1,!0
e.raise("Unterminated group")}return!1},G.regexp_eatModifiers=function(e){for(var t,n="";-1!==(t=e.current())&&(105===t||109===t||115===t);)n+=F(t),e.advance()
return n},G.regexp_eatExtendedAtom=function(e){return e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)||this.regexp_eatInvalidBracedQuantifier(e)||this.regexp_eatExtendedPatternCharacter(e)},G.regexp_eatInvalidBracedQuantifier=function(e){return this.regexp_eatBracedQuantifier(e,!0)&&e.raise("Nothing to repeat"),!1},G.regexp_eatSyntaxCharacter=function(e){var t=e.current()
return!!de(t)&&(e.lastIntValue=t,e.advance(),!0)},G.regexp_eatPatternCharacters=function(e){for(var t,n=e.pos;-1!==(t=e.current())&&!de(t);)e.advance()
return e.pos!==n},G.regexp_eatExtendedPatternCharacter=function(e){var t=e.current()
return!(-1===t||36===t||40<=t&&t<=43||46===t||63===t||91===t||94===t||124===t)&&(e.advance(),!0)},G.regexp_groupSpecifier=function(e){if(e.eat(63)){this.regexp_eatGroupName(e)||e.raise("Invalid group")
var t=16<=this.options.ecmaVersion,n=e.groupNames[e.lastStringValue]
if(n)if(t)for(var r=0,i=n;r<i.length;r+=1)i[r].separatedFrom(e.branchID)||e.raise("Duplicate capture group name")
else e.raise("Duplicate capture group name")
t?(n||(e.groupNames[e.lastStringValue]=[])).push(e.branchID):e.groupNames[e.lastStringValue]=!0}},G.regexp_eatGroupName=function(e){if(e.lastStringValue="",e.eat(60)){if(this.regexp_eatRegExpIdentifierName(e)&&e.eat(62))return!0
e.raise("Invalid capture group name")}return!1},G.regexp_eatRegExpIdentifierName=function(e){if(e.lastStringValue="",this.regexp_eatRegExpIdentifierStart(e)){for(e.lastStringValue+=F(e.lastIntValue);this.regexp_eatRegExpIdentifierPart(e);)e.lastStringValue+=F(e.lastIntValue)
return!0}return!1},G.regexp_eatRegExpIdentifierStart=function(e){var t=e.pos,n=11<=this.options.ecmaVersion,r=e.current(n)
return e.advance(n),h(n=r=92===r&&this.regexp_eatRegExpUnicodeEscapeSequence(e,n)?e.lastIntValue:r,!0)||36===n||95===n?(e.lastIntValue=r,!0):(e.pos=t,!1)},G.regexp_eatRegExpIdentifierPart=function(e){var t=e.pos,n=11<=this.options.ecmaVersion,r=e.current(n)
return e.advance(n),p(n=r=92===r&&this.regexp_eatRegExpUnicodeEscapeSequence(e,n)?e.lastIntValue:r,!0)||36===n||95===n||8204===n||8205===n?(e.lastIntValue=r,!0):(e.pos=t,!1)},G.regexp_eatAtomEscape=function(e){return!!(this.regexp_eatBackReference(e)||this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)||e.switchN&&this.regexp_eatKGroupName(e))||(e.switchU&&(99===e.current()&&e.raise("Invalid unicode escape"),e.raise("Invalid escape")),!1)},G.regexp_eatBackReference=function(e){var t=e.pos
if(this.regexp_eatDecimalEscape(e)){var n=e.lastIntValue
if(e.switchU)return n>e.maxBackReference&&(e.maxBackReference=n),!0
if(n<=e.numCapturingParens)return!0
e.pos=t}return!1},G.regexp_eatKGroupName=function(e){if(e.eat(107)){if(this.regexp_eatGroupName(e))return e.backReferenceNames.push(e.lastStringValue),!0
e.raise("Invalid named reference")}return!1},G.regexp_eatCharacterEscape=function(e){return this.regexp_eatControlEscape(e)||this.regexp_eatCControlLetter(e)||this.regexp_eatZero(e)||this.regexp_eatHexEscapeSequence(e)||this.regexp_eatRegExpUnicodeEscapeSequence(e,!1)||!e.switchU&&this.regexp_eatLegacyOctalEscapeSequence(e)||this.regexp_eatIdentityEscape(e)},G.regexp_eatCControlLetter=function(e){var t=e.pos
if(e.eat(99)){if(this.regexp_eatControlLetter(e))return!0
e.pos=t}return!1},G.regexp_eatZero=function(e){return 48===e.current()&&!ge(e.lookahead())&&(e.lastIntValue=0,e.advance(),!0)},G.regexp_eatControlEscape=function(e){var t=e.current()
return 116===t?(e.lastIntValue=9,e.advance(),!0):110===t?(e.lastIntValue=10,e.advance(),!0):118===t?(e.lastIntValue=11,e.advance(),!0):102===t?(e.lastIntValue=12,e.advance(),!0):114===t&&(e.lastIntValue=13,e.advance(),!0)},G.regexp_eatControlLetter=function(e){var t=e.current()
return!!fe(t)&&(e.lastIntValue=t%32,e.advance(),!0)},G.regexp_eatRegExpUnicodeEscapeSequence=function(e,t){var n=e.pos,r=(t=void 0===t?!1:t)||e.switchU
if(e.eat(117)){if(this.regexp_eatFixedHexDigits(e,4)){var i=e.lastIntValue
if(r&&55296<=i&&i<=56319){var a=e.pos
if(e.eat(92)&&e.eat(117)&&this.regexp_eatFixedHexDigits(e,4))if(56320<=(t=e.lastIntValue)&&t<=57343)return e.lastIntValue=1024*(i-55296)+(t-56320)+65536,!0
e.pos=a,e.lastIntValue=i}return!0}if(r&&e.eat(123)&&this.regexp_eatHexDigits(e)&&e.eat(125)&&(0<=(i=e.lastIntValue)&&i<=1114111))return!0
r&&e.raise("Invalid unicode escape"),e.pos=n}return!1},G.regexp_eatIdentityEscape=function(e){if(e.switchU)return!!this.regexp_eatSyntaxCharacter(e)||!!e.eat(47)&&(e.lastIntValue=47,!0)
var t=e.current()
return!(99===t||e.switchN&&107===t)&&(e.lastIntValue=t,e.advance(),!0)},G.regexp_eatDecimalEscape=function(e){e.lastIntValue=0
var t=e.current()
if(49<=t&&t<=57){for(;e.lastIntValue=10*e.lastIntValue+(t-48),e.advance(),48<=(t=e.current())&&t<=57;);return!0}return!1}
function me(e){return fe(e)||95===e}function ge(e){return 48<=e&&e<=57}function ye(e){return 48<=e&&e<=57||65<=e&&e<=70||97<=e&&e<=102}function _e(e){return 65<=e&&e<=70?e-65+10:97<=e&&e<=102?e-97+10:e-48}function ve(e){return 48<=e&&e<=55}G.regexp_eatCharacterClassEscape=function(e){var t=e.current()
if(100===(r=t)||68===r||115===r||83===r||119===r||87===r)return e.lastIntValue=-1,e.advance(),1
var n,r=!1
if(e.switchU&&9<=this.options.ecmaVersion&&((r=80===t)||112===t)){if(e.lastIntValue=-1,e.advance(),e.eat(123)&&(n=this.regexp_eatUnicodePropertyValueExpression(e))&&e.eat(125))return r&&2===n&&e.raise("Invalid property name"),n
e.raise("Invalid property name")}return 0},G.regexp_eatUnicodePropertyValueExpression=function(e){var t=e.pos
if(this.regexp_eatUnicodePropertyName(e)&&e.eat(61)){var n=e.lastStringValue
if(this.regexp_eatUnicodePropertyValue(e)){var r=e.lastStringValue
return this.regexp_validateUnicodePropertyNameAndValue(e,n,r),1}}if(e.pos=t,this.regexp_eatLoneUnicodePropertyNameOrValue(e)){t=e.lastStringValue
return this.regexp_validateUnicodePropertyNameOrValue(e,t)}return 0},G.regexp_validateUnicodePropertyNameAndValue=function(e,t,n){I(e.unicodeProperties.nonBinary,t)||e.raise("Invalid property name"),e.unicodeProperties.nonBinary[t].test(n)||e.raise("Invalid property value")},G.regexp_validateUnicodePropertyNameOrValue=function(e,t){return e.unicodeProperties.binary.test(t)?1:e.switchV&&e.unicodeProperties.binaryOfStrings.test(t)?2:void e.raise("Invalid property name")},G.regexp_eatUnicodePropertyName=function(e){var t
for(e.lastStringValue="";me(t=e.current());)e.lastStringValue+=F(t),e.advance()
return""!==e.lastStringValue},G.regexp_eatUnicodePropertyValue=function(e){var t,n
for(e.lastStringValue="";me(n=t=e.current())||ge(n);)e.lastStringValue+=F(t),e.advance()
return""!==e.lastStringValue},G.regexp_eatLoneUnicodePropertyNameOrValue=function(e){return this.regexp_eatUnicodePropertyValue(e)},G.regexp_eatCharacterClass=function(e){if(e.eat(91)){var t=e.eat(94),n=this.regexp_classContents(e)
return e.eat(93)||e.raise("Unterminated character class"),t&&2===n&&e.raise("Negated character class may contain strings"),!0}return!1},G.regexp_classContents=function(e){return 93===e.current()?1:e.switchV?this.regexp_classSetExpression(e):(this.regexp_nonEmptyClassRanges(e),1)},G.regexp_nonEmptyClassRanges=function(e){for(;this.regexp_eatClassAtom(e);){var t,n=e.lastIntValue
e.eat(45)&&this.regexp_eatClassAtom(e)&&(t=e.lastIntValue,!e.switchU||-1!==n&&-1!==t||e.raise("Invalid character class"),-1!==n&&-1!==t&&t<n&&e.raise("Range out of order in character class"))}},G.regexp_eatClassAtom=function(e){var t,n=e.pos
if(e.eat(92)){if(this.regexp_eatClassEscape(e))return!0
e.switchU&&(99!==(t=e.current())&&!ve(t)||e.raise("Invalid class escape"),e.raise("Invalid escape")),e.pos=n}return 93!==(n=e.current())&&(e.lastIntValue=n,e.advance(),!0)},G.regexp_eatClassEscape=function(e){var t=e.pos
if(e.eat(98))return e.lastIntValue=8,!0
if(e.switchU&&e.eat(45))return e.lastIntValue=45,!0
if(!e.switchU&&e.eat(99)){if(this.regexp_eatClassControlLetter(e))return!0
e.pos=t}return this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)},G.regexp_classSetExpression=function(e){var t,n=1
if(!this.regexp_eatClassSetRange(e))if(t=this.regexp_eatClassSetOperand(e)){2===t&&(n=2)
for(var r=e.pos;e.eatChars([38,38]);)38!==e.current()&&(t=this.regexp_eatClassSetOperand(e))?2!==t&&(n=1):e.raise("Invalid character in character class")
if(r!==e.pos)return n
for(;e.eatChars([45,45]);)this.regexp_eatClassSetOperand(e)||e.raise("Invalid character in character class")
if(r!==e.pos)return n}else e.raise("Invalid character in character class")
for(;;)if(!this.regexp_eatClassSetRange(e)){if(!(t=this.regexp_eatClassSetOperand(e)))return n
2===t&&(n=2)}},G.regexp_eatClassSetRange=function(e){var t=e.pos
if(this.regexp_eatClassSetCharacter(e)){var n=e.lastIntValue
if(e.eat(45)&&this.regexp_eatClassSetCharacter(e)){var r=e.lastIntValue
return-1!==n&&-1!==r&&r<n&&e.raise("Range out of order in character class"),!0}e.pos=t}return!1},G.regexp_eatClassSetOperand=function(e){return this.regexp_eatClassSetCharacter(e)?1:this.regexp_eatClassStringDisjunction(e)||this.regexp_eatNestedClass(e)},G.regexp_eatNestedClass=function(e){var t=e.pos
if(e.eat(91)){var n=e.eat(94),r=this.regexp_classContents(e)
if(e.eat(93))return n&&2===r&&e.raise("Negated character class may contain strings"),r
e.pos=t}if(e.eat(92)){if(r=this.regexp_eatCharacterClassEscape(e))return r
e.pos=t}return null},G.regexp_eatClassStringDisjunction=function(e){var t=e.pos
if(e.eatChars([92,113])){if(e.eat(123)){var n=this.regexp_classStringDisjunctionContents(e)
if(e.eat(125))return n}else e.raise("Invalid escape")
e.pos=t}return null},G.regexp_classStringDisjunctionContents=function(e){for(var t=this.regexp_classString(e);e.eat(124);)2===this.regexp_classString(e)&&(t=2)
return t},G.regexp_classString=function(e){for(var t=0;this.regexp_eatClassSetCharacter(e);)t++
return 1===t?1:2},G.regexp_eatClassSetCharacter=function(e){var t=e.pos
if(e.eat(92))return!(!this.regexp_eatCharacterEscape(e)&&!this.regexp_eatClassSetReservedPunctuator(e))||(e.eat(98)?(e.lastIntValue=8,!0):(e.pos=t,!1))
var n
return!((t=e.current())<0||t===e.lookahead()&&(33===(n=t)||35<=n&&n<=38||42<=n&&n<=44||46===n||58<=n&&n<=64||94===n||96===n||126===n))&&(!(40===(n=t)||41===n||45===n||47===n||91<=n&&n<=93||123<=n&&n<=125)&&(e.advance(),e.lastIntValue=t,!0))},G.regexp_eatClassSetReservedPunctuator=function(e){var t=e.current()
return(33===t||35===t||37===t||38===t||44===t||45===t||58<=t&&t<=62||64===t||96===t||126===t)&&(e.lastIntValue=t,e.advance(),!0)},G.regexp_eatClassControlLetter=function(e){var t=e.current()
return!(!ge(t)&&95!==t)&&(e.lastIntValue=t%32,e.advance(),!0)},G.regexp_eatHexEscapeSequence=function(e){var t=e.pos
if(e.eat(120)){if(this.regexp_eatFixedHexDigits(e,2))return!0
e.switchU&&e.raise("Invalid escape"),e.pos=t}return!1},G.regexp_eatDecimalDigits=function(e){var t,n=e.pos
for(e.lastIntValue=0;ge(t=e.current());)e.lastIntValue=10*e.lastIntValue+(t-48),e.advance()
return e.pos!==n},G.regexp_eatHexDigits=function(e){var t,n=e.pos
for(e.lastIntValue=0;ye(t=e.current());)e.lastIntValue=16*e.lastIntValue+_e(t),e.advance()
return e.pos!==n},G.regexp_eatLegacyOctalEscapeSequence=function(e){if(this.regexp_eatOctalDigit(e)){var t,n=e.lastIntValue
return this.regexp_eatOctalDigit(e)?(t=e.lastIntValue,n<=3&&this.regexp_eatOctalDigit(e)?e.lastIntValue=64*n+8*t+e.lastIntValue:e.lastIntValue=8*n+t):e.lastIntValue=n,!0}return!1},G.regexp_eatOctalDigit=function(e){var t=e.current()
return ve(t)?(e.lastIntValue=t-48,e.advance(),!0):(e.lastIntValue=0,!1)},G.regexp_eatFixedHexDigits=function(e,t){for(var n=e.pos,r=e.lastIntValue=0;r<t;++r){var i=e.current()
if(!ye(i))return e.pos=n,!1
e.lastIntValue=16*e.lastIntValue+_e(i),e.advance()}return!0}
function xe(e){this.type=e.type,this.value=e.value,this.start=e.start,this.end=e.end,e.options.locations&&(this.loc=new L(e,e.startLoc,e.endLoc)),e.options.ranges&&(this.range=[e.start,e.end])}function be(e){return"function"!=typeof BigInt?null:BigInt(e.replace(/_/g,""))}(G=q.prototype).next=function(e){!e&&this.type.keyword&&this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword "+this.type.keyword),this.options.onToken&&this.options.onToken(new xe(this)),this.lastTokEnd=this.end,this.lastTokStart=this.start,this.lastTokEndLoc=this.endLoc,this.lastTokStartLoc=this.startLoc,this.nextToken()},G.getToken=function(){return this.next(),new xe(this)},"undefined"!=typeof Symbol&&(G[Symbol.iterator]=function(){var t=this
return{next:function(){var e=t.getToken()
return{done:e.type===y.eof,value:e}}}}),G.nextToken=function(){var e=this.curContext()
return e&&e.preserveSpace||this.skipSpace(),this.start=this.pos,this.options.locations&&(this.startLoc=this.curPosition()),this.pos>=this.input.length?this.finishToken(y.eof):e.override?e.override(this):void this.readToken(this.fullCharCodeAtPos())},G.readToken=function(e){return h(e,6<=this.options.ecmaVersion)||92===e?this.readWord():this.getTokenFromCode(e)},G.fullCharCodeAtPos=function(){var e=this.input.charCodeAt(this.pos)
if(e<=55295||56320<=e)return e
var t=this.input.charCodeAt(this.pos+1)
return t<=56319||57344<=t?e:(e<<10)+t-56613888},G.skipBlockComment=function(){var e=this.options.onComment&&this.curPosition(),t=this.pos,n=this.input.indexOf("*/",this.pos+=2)
if(-1===n&&this.raise(this.pos-2,"Unterminated comment"),this.pos=n+2,this.options.locations)for(var r,i=t;-1<(r=k(this.input,i,this.pos));)++this.curLine,i=this.lineStart=r
this.options.onComment&&this.options.onComment(!0,this.input.slice(t+2,n),t,this.pos,e,this.curPosition())},G.skipLineComment=function(e){for(var t=this.pos,n=this.options.onComment&&this.curPosition(),r=this.input.charCodeAt(this.pos+=e);this.pos<this.input.length&&!w(r);)r=this.input.charCodeAt(++this.pos)
this.options.onComment&&this.options.onComment(!1,this.input.slice(t+e,this.pos),t,this.pos,n,this.curPosition())},G.skipSpace=function(){e:for(;this.pos<this.input.length;){var e=this.input.charCodeAt(this.pos)
switch(e){case 32:case 160:++this.pos
break
case 13:10===this.input.charCodeAt(this.pos+1)&&++this.pos
case 10:case 8232:case 8233:++this.pos,this.options.locations&&(++this.curLine,this.lineStart=this.pos)
break
case 47:switch(this.input.charCodeAt(this.pos+1)){case 42:this.skipBlockComment()
break
case 47:this.skipLineComment(2)
break
default:break e}break
default:if(!(8<e&&e<14||5760<=e&&b.test(String.fromCharCode(e))))break e;++this.pos}}},G.finishToken=function(e,t){this.end=this.pos,this.options.locations&&(this.endLoc=this.curPosition())
var n=this.type
this.type=e,this.value=t,this.updateContext(n)},G.readToken_dot=function(){var e=this.input.charCodeAt(this.pos+1)
if(48<=e&&e<=57)return this.readNumber(!0)
var t=this.input.charCodeAt(this.pos+2)
return 6<=this.options.ecmaVersion&&46===e&&46===t?(this.pos+=3,this.finishToken(y.ellipsis)):(++this.pos,this.finishToken(y.dot))},G.readToken_slash=function(){var e=this.input.charCodeAt(this.pos+1)
return this.exprAllowed?(++this.pos,this.readRegexp()):61===e?this.finishOp(y.assign,2):this.finishOp(y.slash,1)},G.readToken_mult_modulo_exp=function(e){var t=this.input.charCodeAt(this.pos+1),n=1,r=42===e?y.star:y.modulo
return 7<=this.options.ecmaVersion&&42===e&&42===t&&(++n,r=y.starstar,t=this.input.charCodeAt(this.pos+2)),61===t?this.finishOp(y.assign,n+1):this.finishOp(r,n)},G.readToken_pipe_amp=function(e){var t=this.input.charCodeAt(this.pos+1)
if(t!==e)return 61===t?this.finishOp(y.assign,2):this.finishOp(124===e?y.bitwiseOR:y.bitwiseAND,1)
if(12<=this.options.ecmaVersion&&61===this.input.charCodeAt(this.pos+2))return this.finishOp(y.assign,3)
return this.finishOp(124===e?y.logicalOR:y.logicalAND,2)},G.readToken_caret=function(){return 61===this.input.charCodeAt(this.pos+1)?this.finishOp(y.assign,2):this.finishOp(y.bitwiseXOR,1)},G.readToken_plus_min=function(e){var t=this.input.charCodeAt(this.pos+1)
return t===e?45!==t||this.inModule||62!==this.input.charCodeAt(this.pos+2)||0!==this.lastTokEnd&&!v.test(this.input.slice(this.lastTokEnd,this.pos))?this.finishOp(y.incDec,2):(this.skipLineComment(3),this.skipSpace(),this.nextToken()):61===t?this.finishOp(y.assign,2):this.finishOp(y.plusMin,1)},G.readToken_lt_gt=function(e){var t=this.input.charCodeAt(this.pos+1),n=1
return t===e?(n=62===e&&62===this.input.charCodeAt(this.pos+2)?3:2,61===this.input.charCodeAt(this.pos+n)?this.finishOp(y.assign,n+1):this.finishOp(y.bitShift,n)):33!==t||60!==e||this.inModule||45!==this.input.charCodeAt(this.pos+2)||45!==this.input.charCodeAt(this.pos+3)?this.finishOp(y.relational,n=61===t?2:n):(this.skipLineComment(4),this.skipSpace(),this.nextToken())},G.readToken_eq_excl=function(e){var t=this.input.charCodeAt(this.pos+1)
return 61===t?this.finishOp(y.equality,61===this.input.charCodeAt(this.pos+2)?3:2):61===e&&62===t&&6<=this.options.ecmaVersion?(this.pos+=2,this.finishToken(y.arrow)):this.finishOp(61===e?y.eq:y.prefix,1)},G.readToken_question=function(){var e=this.options.ecmaVersion
if(11<=e){var t=this.input.charCodeAt(this.pos+1)
if(46===t){var n=this.input.charCodeAt(this.pos+2)
if(n<48||57<n)return this.finishOp(y.questionDot,2)}if(63===t){if(12<=e)if(61===this.input.charCodeAt(this.pos+2))return this.finishOp(y.assign,3)
return this.finishOp(y.coalesce,2)}}return this.finishOp(y.question,1)},G.readToken_numberSign=function(){var e=35
if(13<=this.options.ecmaVersion&&(++this.pos,h(e=this.fullCharCodeAtPos(),!0)||92===e))return this.finishToken(y.privateId,this.readWord1())
this.raise(this.pos,"Unexpected character '"+F(e)+"'")},G.getTokenFromCode=function(e){switch(e){case 46:return this.readToken_dot()
case 40:return++this.pos,this.finishToken(y.parenL)
case 41:return++this.pos,this.finishToken(y.parenR)
case 59:return++this.pos,this.finishToken(y.semi)
case 44:return++this.pos,this.finishToken(y.comma)
case 91:return++this.pos,this.finishToken(y.bracketL)
case 93:return++this.pos,this.finishToken(y.bracketR)
case 123:return++this.pos,this.finishToken(y.braceL)
case 125:return++this.pos,this.finishToken(y.braceR)
case 58:return++this.pos,this.finishToken(y.colon)
case 96:if(this.options.ecmaVersion<6)break
return++this.pos,this.finishToken(y.backQuote)
case 48:var t=this.input.charCodeAt(this.pos+1)
if(120===t||88===t)return this.readRadixNumber(16)
if(6<=this.options.ecmaVersion){if(111===t||79===t)return this.readRadixNumber(8)
if(98===t||66===t)return this.readRadixNumber(2)}case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return this.readNumber(!1)
case 34:case 39:return this.readString(e)
case 47:return this.readToken_slash()
case 37:case 42:return this.readToken_mult_modulo_exp(e)
case 124:case 38:return this.readToken_pipe_amp(e)
case 94:return this.readToken_caret()
case 43:case 45:return this.readToken_plus_min(e)
case 60:case 62:return this.readToken_lt_gt(e)
case 61:case 33:return this.readToken_eq_excl(e)
case 63:return this.readToken_question()
case 126:return this.finishOp(y.prefix,1)
case 35:return this.readToken_numberSign()}this.raise(this.pos,"Unexpected character '"+F(e)+"'")},G.finishOp=function(e,t){var n=this.input.slice(this.pos,this.pos+t)
return this.pos+=t,this.finishToken(e,n)},G.readRegexp=function(){for(var e,t,n=this.pos;;){this.pos>=this.input.length&&this.raise(n,"Unterminated regular expression")
var r=this.input.charAt(this.pos)
if(v.test(r)&&this.raise(n,"Unterminated regular expression"),e)e=!1
else{if("["===r)t=!0
else if("]"===r&&t)t=!1
else if("/"===r&&!t)break
e="\\"===r}++this.pos}var i=this.input.slice(n,this.pos);++this.pos
var a=this.pos,s=this.readWord1()
this.containsEsc&&this.unexpected(a);(a=this.regexpState||(this.regexpState=new pe(this))).reset(n,i,s),this.validateRegExpFlags(a),this.validateRegExpPattern(a)
a=null
try{a=new RegExp(i,s)}catch(e){}return this.finishToken(y.regexp,{pattern:i,flags:s,value:a})},G.readInt=function(e,t,n){for(var r=12<=this.options.ecmaVersion&&void 0===t,i=n&&48===this.input.charCodeAt(this.pos),n=this.pos,a=0,s=0,o=0,u=null==t?1/0:t;o<u;++o,++this.pos){var c=this.input.charCodeAt(this.pos),l=void 0
if(r&&95===c)i&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed in legacy octal numeric literals"),95===s&&this.raiseRecoverable(this.pos,"Numeric separator must be exactly one underscore"),0===o&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed at the first of digits"),s=c
else{if(e<=(l=97<=c?c-97+10:65<=c?c-65+10:48<=c&&c<=57?c-48:1/0))break
s=c,a=a*e+l}}return r&&95===s&&this.raiseRecoverable(this.pos-1,"Numeric separator is not allowed at the last of digits"),this.pos===n||null!=t&&this.pos-n!==t?null:a},G.readRadixNumber=function(e){var t=this.pos
this.pos+=2
var n=this.readInt(e)
return null==n&&this.raise(this.start+2,"Expected number in radix "+e),11<=this.options.ecmaVersion&&110===this.input.charCodeAt(this.pos)?(n=be(this.input.slice(t,this.pos)),++this.pos):h(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(y.num,n)},G.readNumber=function(e){var t=this.pos
e||null!==this.readInt(10,void 0,!0)||this.raise(t,"Invalid number")
var n=2<=this.pos-t&&48===this.input.charCodeAt(t)
n&&this.strict&&this.raise(t,"Invalid number")
var r=this.input.charCodeAt(this.pos)
if(!n&&!e&&11<=this.options.ecmaVersion&&110===r){e=be(this.input.slice(t,this.pos))
return++this.pos,h(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(y.num,e)}n&&/[89]/.test(this.input.slice(t,this.pos))&&(n=!1),46!==r||n||(++this.pos,this.readInt(10),r=this.input.charCodeAt(this.pos)),69!==r&&101!==r||n||(43!==(r=this.input.charCodeAt(++this.pos))&&45!==r||++this.pos,null===this.readInt(10)&&this.raise(t,"Invalid number")),h(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number")
t=this.input.slice(t,this.pos),t=n?parseInt(t,8):parseFloat(t.replace(/_/g,""))
return this.finishToken(y.num,t)},G.readCodePoint=function(){var e,t
return 123===this.input.charCodeAt(this.pos)?(this.options.ecmaVersion<6&&this.unexpected(),e=++this.pos,t=this.readHexChar(this.input.indexOf("}",this.pos)-this.pos),++this.pos,1114111<t&&this.invalidStringToken(e,"Code point out of bounds")):t=this.readHexChar(4),t},G.readString=function(e){for(var t="",n=++this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated string constant")
var r=this.input.charCodeAt(this.pos)
if(r===e)break
92===r?(t+=this.input.slice(n,this.pos),t+=this.readEscapedChar(!1),n=this.pos):8232===r||8233===r?(this.options.ecmaVersion<10&&this.raise(this.start,"Unterminated string constant"),++this.pos,this.options.locations&&(this.curLine++,this.lineStart=this.pos)):(w(r)&&this.raise(this.start,"Unterminated string constant"),++this.pos)}return t+=this.input.slice(n,this.pos++),this.finishToken(y.string,t)}
var we={}
G.tryReadTemplateToken=function(){this.inTemplateElement=!0
try{this.readTmplToken()}catch(e){if(e!==we)throw e
this.readInvalidTemplateToken()}this.inTemplateElement=!1},G.invalidStringToken=function(e,t){if(this.inTemplateElement&&9<=this.options.ecmaVersion)throw we
this.raise(e,t)},G.readTmplToken=function(){for(var e="",t=this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated template")
var n=this.input.charCodeAt(this.pos)
if(96===n||36===n&&123===this.input.charCodeAt(this.pos+1))return this.pos!==this.start||this.type!==y.template&&this.type!==y.invalidTemplate?(e+=this.input.slice(t,this.pos),this.finishToken(y.template,e)):36===n?(this.pos+=2,this.finishToken(y.dollarBraceL)):(++this.pos,this.finishToken(y.backQuote))
if(92===n)e+=this.input.slice(t,this.pos),e+=this.readEscapedChar(!0),t=this.pos
else if(w(n)){switch(e+=this.input.slice(t,this.pos),++this.pos,n){case 13:10===this.input.charCodeAt(this.pos)&&++this.pos
case 10:e+="\n"
break
default:e+=String.fromCharCode(n)}this.options.locations&&(++this.curLine,this.lineStart=this.pos),t=this.pos}else++this.pos}},G.readInvalidTemplateToken=function(){for(;this.pos<this.input.length;this.pos++)switch(this.input[this.pos]){case"\\":++this.pos
break
case"$":if("{"!==this.input[this.pos+1])break
case"`":return this.finishToken(y.invalidTemplate,this.input.slice(this.start,this.pos))
case"\r":"\n"===this.input[this.pos+1]&&++this.pos
case"\n":case"\u2028":case"\u2029":++this.curLine,this.lineStart=this.pos+1}this.raise(this.start,"Unterminated template")},G.readEscapedChar=function(e){var t=this.input.charCodeAt(++this.pos)
switch(++this.pos,t){case 110:return"\n"
case 114:return"\r"
case 120:return String.fromCharCode(this.readHexChar(2))
case 117:return F(this.readCodePoint())
case 116:return"\t"
case 98:return"\b"
case 118:return"\v"
case 102:return"\f"
case 13:10===this.input.charCodeAt(this.pos)&&++this.pos
case 10:return this.options.locations&&(this.lineStart=this.pos,++this.curLine),""
case 56:case 57:this.strict&&this.invalidStringToken(this.pos-1,"Invalid escape sequence"),e&&(r=this.pos-1,this.invalidStringToken(r,"Invalid escape sequence in template string"))
default:if(48<=t&&t<=55){var n=this.input.substr(this.pos-1,3).match(/^[0-7]+/)[0],r=parseInt(n,8)
return 255<r&&(n=n.slice(0,-1),r=parseInt(n,8)),this.pos+=n.length-1,t=this.input.charCodeAt(this.pos),"0"===n&&56!==t&&57!==t||!this.strict&&!e||this.invalidStringToken(this.pos-1-n.length,e?"Octal literal in template string":"Octal literal in strict mode"),String.fromCharCode(r)}return w(t)?(this.options.locations&&(this.lineStart=this.pos,++this.curLine),""):String.fromCharCode(t)}},G.readHexChar=function(e){var t=this.pos
return null===(e=this.readInt(16,e))&&this.invalidStringToken(t,"Bad character escape sequence"),e},G.readWord1=function(){for(var e="",t=!(this.containsEsc=!1),n=this.pos,r=6<=this.options.ecmaVersion;this.pos<this.input.length;){var i=this.fullCharCodeAtPos()
if(p(i,r))this.pos+=i<=65535?1:2
else{if(92!==i)break
this.containsEsc=!0,e+=this.input.slice(n,this.pos)
var a=this.pos
117!==this.input.charCodeAt(++this.pos)&&this.invalidStringToken(this.pos,"Expecting Unicode escape sequence \\uXXXX"),++this.pos;(t?h:p)(i=this.readCodePoint(),r)||this.invalidStringToken(a,"Invalid Unicode escape"),e+=F(i),n=this.pos}t=!1}return e+this.input.slice(n,this.pos)},G.readWord=function(){var e=this.readWord1(),t=y.name
return this.keywords.test(e)&&(t=g[e]),this.finishToken(t,e)}
q.acorn={Parser:q,version:"8.14.1",defaultOptions:M,Position:D,SourceLocation:L,getLineInfo:B,Node:te,TokenType:d,tokTypes:y,keywordTypes:g,TokContext:m,tokContexts:X,isIdentifierChar:p,isIdentifierStart:h,Token:xe,isNewLine:w,lineBreak:v,lineBreakG:x,nonASCIIwhitespace:b},e.Node=te,e.Parser=q,e.Position=D,e.SourceLocation=L,e.TokContext=m,e.Token=xe,e.TokenType=d,e.defaultOptions=M,e.getLineInfo=B,e.isIdentifierChar=p,e.isIdentifierStart=h,e.isNewLine=w,e.keywordTypes=g,e.lineBreak=v,e.lineBreakG=x,e.nonASCIIwhitespace=b,e.parse=function(e,t){return q.parse(e,t)},e.parseExpressionAt=function(e,t,n){return q.parseExpressionAt(e,t,n)},e.tokContexts=X,e.tokTypes=y,e.tokenizer=function(e,t){return q.tokenizer(e,t)},e.version="8.14.1"},"object"==typeof n&&void 0!==t?i(n):"function"==typeof define&&define.amd?define(["exports"],i):i((r="undefined"!=typeof globalThis?globalThis:r||self).acorn={})},{}],5:[function(e,t,n){"use strict"
var r=function(o){if(!(void 0===o||"undefined"!=typeof navigator&&/MSIE [1-9]\./.test(navigator.userAgent))){var e=o.document,u=function(){return o.URL||o.webkitURL||o},c=e.createElementNS("http://www.w3.org/1999/xhtml","a"),l="download"in c,h=/constructor/i.test(o.HTMLElement)||o.safari,p=/CriOS\/[\d]+/.test(navigator.userAgent),d=function(e){(o.setImmediate||o.setTimeout)(function(){throw e},0)},t=4e4,f=function(e){setTimeout(function(){"string"==typeof e?u().revokeObjectURL(e):e.remove()},t)},m=function(e){return/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type)?new Blob([String.fromCharCode(65279),e],{type:e.type}):e},r=function(e,n,t){t||(e=m(e))
var r,i=this,a="application/octet-stream"===e.type,s=function(){!function(e,t,n){for(var r=(t=[].concat(t)).length;r--;){var i=e["on"+t[r]]
if("function"==typeof i)try{i.call(e,n||e)}catch(e){d(e)}}}(i,"writestart progress write writeend".split(" "))}
if(i.readyState=i.INIT,l)return r=u().createObjectURL(e),void setTimeout(function(){var e,t
c.href=r,c.download=n,e=c,t=new MouseEvent("click"),e.dispatchEvent(t),s(),f(r),i.readyState=i.DONE})
!function(){if((p||a&&h)&&o.FileReader){var t=new FileReader
return t.onloadend=function(){var e=p?t.result:t.result.replace(/^data:[^;]*;/,"data:attachment/file;")
o.open(e,"_blank")||(o.location.href=e),e=void 0,i.readyState=i.DONE,s()},t.readAsDataURL(e),i.readyState=i.INIT}r=r||u().createObjectURL(e),!a&&o.open(r,"_blank")||(o.location.href=r),i.readyState=i.DONE,s(),f(r)}()},e=r.prototype
return"undefined"!=typeof navigator&&navigator.msSaveOrOpenBlob?function(e,t,n){return t=t||e.name||"download",n||(e=m(e)),navigator.msSaveOrOpenBlob(e,t)}:(e.abort=function(){},e.readyState=e.INIT=0,e.WRITING=1,e.DONE=2,e.error=e.onwritestart=e.onprogress=e.onwrite=e.onabort=e.onerror=e.onwriteend=null,function(e,t,n){return new r(e,t||e.name||"download",n)})}}("undefined"!=typeof self&&self||"undefined"!=typeof window&&window||(void 0).content)
void 0!==t&&t.exports?t.exports.saveAs=r:"undefined"!=typeof define&&null!==define&&null!==define.amd&&define("FileSaver.js",function(){return r})},{}],6:[function(e,t,n){"use strict"
t.exports=function(){var e=new Float32Array(9)
return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}},{}],7:[function(e,t,n){"use strict"
t.exports=function(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}},{}],8:[function(e,t,n){"use strict"
t.exports=function(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}},{}],9:[function(e,t,n){"use strict"
t.exports=function(){var e=new Float32Array(16)
return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}},{}],10:[function(e,t,n){"use strict"
t.exports=function(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}},{}],11:[function(e,t,n){"use strict"
t.exports=function(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],u=t[6],c=t[7],l=t[8],h=t[9],p=t[10],d=t[11],f=t[12],m=t[13],g=t[14],_=t[15],y=n*o-r*s,v=n*u-i*s,x=n*c-a*s,b=r*u-i*o,w=r*c-a*o,k=i*c-a*u,S=l*m-h*f,A=l*g-p*f,E=l*_-d*f,C=h*g-p*m,I=h*_-d*m,T=p*_-d*g
return(t=y*T-v*I+x*C+b*E-w*A+k*S)?(e[0]=(o*T-u*I+c*C)*(t=1/t),e[1]=(i*I-r*T-a*C)*t,e[2]=(m*k-g*w+_*b)*t,e[3]=(p*w-h*k-d*b)*t,e[4]=(u*E-s*T-c*A)*t,e[5]=(n*T-i*E+a*A)*t,e[6]=(g*x-f*k-_*v)*t,e[7]=(l*k-p*x+d*v)*t,e[8]=(s*I-o*E+c*S)*t,e[9]=(r*E-n*I-a*S)*t,e[10]=(f*w-m*x+_*y)*t,e[11]=(h*x-l*w-d*y)*t,e[12]=(o*A-s*C-u*S)*t,e[13]=(n*C-r*A+i*S)*t,e[14]=(m*v-f*b-g*y)*t,e[15]=(l*b-h*v+p*y)*t,e):null}},{}],12:[function(e,t,n){"use strict"
var f=e("./identity")
t.exports=function(e,t,n,r){var i,a=t[0],s=t[1],o=t[2],u=r[0],c=r[1],l=r[2],h=n[0],p=n[1],d=n[2]
if(Math.abs(a-h)<1e-6&&Math.abs(s-p)<1e-6&&Math.abs(o-d)<1e-6)return f(e)
i=a-h,t=s-p,r=o-d,h=c*(r*=n=1/Math.sqrt(i*i+t*t+r*r))-l*(t*=n),p=l*(i*=n)-u*r,d=u*t-c*i,(n=Math.sqrt(h*h+p*p+d*d))?(h*=n=1/n,p*=n,d*=n):d=p=h=0
l=t*d-r*p,u=r*h-i*d,c=i*p-t*h,(n=Math.sqrt(l*l+u*u+c*c))?(l*=n=1/n,u*=n,c*=n):c=u=l=0
return e[0]=h,e[1]=l,e[2]=i,e[3]=0,e[4]=p,e[5]=u,e[6]=t,e[7]=0,e[8]=d,e[9]=c,e[10]=r,e[11]=0,e[12]=-(h*a+p*s+d*o),e[13]=-(l*a+u*s+c*o),e[14]=-(i*a+t*s+r*o),e[15]=1,e}},{"./identity":10}],13:[function(e,t,n){"use strict"
t.exports=function(e,t,n){var r=t[0],i=t[1],a=t[2],s=t[3],o=t[4],u=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],f=t[11],m=t[12],g=t[13],_=t[14],y=t[15],v=n[0],x=n[1],b=n[2],t=n[3]
return e[0]=v*r+x*o+b*h+t*m,e[1]=v*i+x*u+b*p+t*g,e[2]=v*a+x*c+b*d+t*_,e[3]=v*s+x*l+b*f+t*y,v=n[4],x=n[5],b=n[6],t=n[7],e[4]=v*r+x*o+b*h+t*m,e[5]=v*i+x*u+b*p+t*g,e[6]=v*a+x*c+b*d+t*_,e[7]=v*s+x*l+b*f+t*y,v=n[8],x=n[9],b=n[10],t=n[11],e[8]=v*r+x*o+b*h+t*m,e[9]=v*i+x*u+b*p+t*g,e[10]=v*a+x*c+b*d+t*_,e[11]=v*s+x*l+b*f+t*y,v=n[12],x=n[13],b=n[14],t=n[15],e[12]=v*r+x*o+b*h+t*m,e[13]=v*i+x*u+b*p+t*g,e[14]=v*a+x*c+b*d+t*_,e[15]=v*s+x*l+b*f+t*y,e}},{}],14:[function(e,t,n){"use strict"
t.exports=function(e,t,n,r,i){var a=1/Math.tan(t/2),t=1/(r-i)
return e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(i+r)*t,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*i*r*t,e[15]=0,e}},{}],15:[function(e,t,n){"use strict"
t.exports=function(e,t,n){var r=n[0],i=n[1],n=n[2]
return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=t[11]*n,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}},{}],16:[function(e,t,n){"use strict"
t.exports=function(e,t,n){var r,i,a,s,o,u,c,l,h,p,d,f=n[0],m=n[1],g=n[2]
t===e?(e[12]=t[0]*f+t[4]*m+t[8]*g+t[12],e[13]=t[1]*f+t[5]*m+t[9]*g+t[13],e[14]=t[2]*f+t[6]*m+t[10]*g+t[14],e[15]=t[3]*f+t[7]*m+t[11]*g+t[15]):(r=t[0],i=t[1],a=t[2],s=t[3],o=t[4],u=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],n=t[11],e[0]=r,e[1]=i,e[2]=a,e[3]=s,e[4]=o,e[5]=u,e[6]=c,e[7]=l,e[8]=h,e[9]=p,e[10]=d,e[11]=n,e[12]=r*f+o*m+h*g+t[12],e[13]=i*f+u*m+p*g+t[13],e[14]=a*f+c*m+d*g+t[14],e[15]=s*f+l*m+n*g+t[15])
return e}},{}],17:[function(e,t,n){"use strict"
t.exports=function(e,t){var n,r,i,a,s,o
e===t?(n=t[1],r=t[2],i=t[3],a=t[6],s=t[7],o=t[11],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=n,e[6]=t[9],e[7]=t[13],e[8]=r,e[9]=a,e[11]=t[14],e[12]=i,e[13]=s,e[14]=o):(e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15])
return e}},{}],18:[function(e,t,n){"use strict"
var f=e("assert")
function r(t,n,r,i){f.equal(typeof n,"number"),f(Array.isArray(t)),f.equal(typeof r,"function"),f.equal(typeof i,"function")
var a=t.length,s=a,o=0,u=0,c=[],l=null,h=!1
function p(){for(h=!0;u!==a&&o<n;){var e=u++;++o,r(t[e],d.bind(null,e),e)}s||i(l,c),h=!1}function d(e,t,n){f.equal(c[e],void 0),c[e]=n,t&&(l=l||t),--o,--s,h||p()}p()}function i(e,t,n){r(e,t,function(e,t){e(t)},n)}n.series=function(e,r){var i=e.length
i?function t(n){e[n](function(e){return e?r(e):n<i-1?t(n+1):r()})}(0):r()},n.eachLimit=r,n.each=function(e,t,n){r(e,1/0,t,n)},n.eachSeries=function(e,t,n){r(e,1,t,n)},n.parallelLimit=i,n.parallel=function(e,t){i(e,1/0,t)},n.limiter=function(e){var n=e,r=null,i=null
function t(){var e
r?((r=(e=r).next)||(i=null),a(e)):++n}function a(e){e.cb?e.exec(function(){e.cb.apply(e,arguments),t()}):e.exec(t)}return function(e,t){t={exec:e,cb:t}
n?(--n,a(t)):r?(i.next=t,i=t):r=i=t}},Object.keys(n).forEach(function(e){n["async"+e[0].toUpperCase()+e.slice(1)]=n[e]})},{assert:27}],19:[function(e,t,n){"use strict"
Object.defineProperty(n,"__esModule",{value:!0}),n.makeNoise2D=void 0
var l=e("./shuffle_seed"),v=(Math.sqrt(3)-1)/2,x=(1/Math.sqrt(3)-1)/2
function h(e,t,n){return{dx:-t-e*v,dy:-n-e*v,xsb:t,ysb:n}}n.makeNoise2D=function(e){for(var t=[],n=0;n<f.length;n+=4){for(var r=p[f[n]],i=null,a=null,s=0;s<r.length;s+=3)a=h(r[s],r[s+1],r[s+2]),null===i?t[n/4]=a:i.next=a,i=a
a.next=h(f[n+1],f[n+2],f[n+3])}for(var g=[],n=0;n<d.length;n+=2)g[d[n]]=t[d[n+1]]
for(var _=new Uint8Array(256),y=new Uint8Array(256),o=new Uint8Array(256),n=0;n<256;n++)o[n]=n
for((u=new Uint32Array(1))[0]=e,u=l.default(l.default(l.default(u))),n=255;0<=n;n--){var u=l.default(u),c=new Uint32Array(1)
c[0]=(u[0]+31)%(n+1),c[0]<0&&(c[0]+=n+1),_[n]=o[c[0]],y[n]=14&_[n],o[c[0]]=o[n]}return function(e,t){for(var n=(e+t)*x,r=e+n,i=t+n,a=Math.floor(r),s=Math.floor(i),o=e-(a+(n=(a+s)*v)),u=t-(s+n),c=0,l=g[(n=r-a)-(r=i-s)+1|(i=n+r)<<1|i+r<<2|i+n<<4];void 0!==l;l=l.next){var h,p,d=o+l.dx,f=u+l.dy,m=2-d*d-f*f
0<m&&(h=a+l.xsb,p=s+l.ysb,h=_[255&h],p=y[h+p&255],c+=m*m*m*m*(b[p]*d+b[p+1]*f))}return c*(1/47)}}
var p=[[1,1,0,1,0,1,0,0,0],[1,1,0,1,0,1,2,1,1]],b=[5,2,2,5,-5,2,-2,5,5,-2,2,-5,-5,-2,-2,-5],d=[0,1,1,0,4,1,17,0,20,2,21,2,22,5,23,5,26,4,39,3,42,4,43,3],f=[0,0,1,-1,0,0,-1,1,0,2,1,1,1,2,2,0,1,2,0,2,1,0,0,0]},{"./shuffle_seed":23}],20:[function(e,t,n){"use strict"
Object.defineProperty(n,"__esModule",{value:!0}),n.makeNoise3D=void 0
var l=e("./shuffle_seed"),A=(Math.sqrt(4)-1)/3,E=(1/Math.sqrt(4)-1)/3
function h(e,t,n,r){return{dx:-t-e*A,dy:-n-e*A,dz:-r-e*A,xsb:t,ysb:n,zsb:r}}n.makeNoise3D=function(e){for(var t=[],n=0;n<f.length;n+=9){for(var r=p[f[n]],i=null,a=null,s=0;s<r.length;s+=4)a=h(r[s],r[s+1],r[s+2],r[s+3]),null===i?t[n/9]=a:i.next=a,i=a
a.next=h(f[n+1],f[n+2],f[n+3],f[n+4]),a.next.next=h(f[n+5],f[n+6],f[n+7],f[n+8])}for(var w=[],n=0;n<d.length;n+=2)w[d[n]]=t[d[n+1]]
for(var k=new Uint8Array(256),S=new Uint8Array(256),o=new Uint8Array(256),n=0;n<256;n++)o[n]=n
for((u=new Uint32Array(1))[0]=e,u=l.default(l.default(l.default(u))),n=255;0<=n;n--){var u=l.default(u),c=new Uint32Array(1)
c[0]=(u[0]+31)%(n+1),c[0]<0&&(c[0]+=n+1),k[n]=o[c[0]],S[n]=k[n]%24*3,o[c[0]]=o[n]}return function(e,t,n){for(var r=e+(p=(e+t+n)*E),i=t+p,a=n+p,s=Math.floor(r),o=Math.floor(i),u=Math.floor(a),c=e-(s+(p=(s+o+u)*A)),l=t-(o+p),h=n-(u+p),p=r-s,d=0,f=w[(r=i-o)-(i=a-u)+1|p-r+1<<1|p-i+1<<2|(a=p+r+i)<<3|a+i<<5|a+r<<7|a+p<<9];void 0!==f;f=f.next){var m,g,_,y=c+f.dx,v=l+f.dy,x=h+f.dz,b=2-y*y-v*v-x*x
0<b&&(m=s+f.xsb,g=o+f.ysb,_=u+f.zsb,m=k[255&m],g=k[m+g&255],_=S[g+_&255],d+=b*b*b*b*(C[_]*y+C[_+1]*v+C[_+2]*x))}return d*(1/103)}}
var p=[[0,0,0,0,1,1,0,0,1,0,1,0,1,0,0,1],[2,1,1,0,2,1,0,1,2,0,1,1,3,1,1,1],[1,1,0,0,1,0,1,0,1,0,0,1,2,1,1,0,2,1,0,1,2,0,1,1]],C=[-11,4,4,-4,11,4,-4,4,11,11,4,4,4,11,4,4,4,11,-11,-4,4,-4,-11,4,-4,-4,11,11,-4,4,4,-11,4,4,-4,11,-11,4,-4,-4,11,-4,-4,4,-11,11,4,-4,4,11,-4,4,4,-11,-11,-4,-4,-4,-11,-4,-4,-4,-11,11,-4,-4,4,-11,-4,4,-4,-11],d=[0,2,1,1,2,2,5,1,6,0,7,0,32,2,34,2,129,1,133,1,160,5,161,5,518,0,519,0,546,4,550,4,645,3,647,3,672,5,673,5,674,4,677,3,678,4,679,3,680,13,681,13,682,12,685,14,686,12,687,14,712,20,714,18,809,21,813,23,840,20,841,21,1198,19,1199,22,1226,18,1230,19,1325,23,1327,22,1352,15,1353,17,1354,15,1357,17,1358,16,1359,16,1360,11,1361,10,1362,11,1365,10,1366,9,1367,9,1392,11,1394,11,1489,10,1493,10,1520,8,1521,8,1878,9,1879,9,1906,7,1910,7,2005,6,2007,6,2032,8,2033,8,2034,7,2037,6,2038,7,2039,6],f=[0,0,1,-1,0,0,1,0,-1,0,0,-1,1,0,0,0,1,-1,0,0,-1,0,1,0,0,-1,1,0,2,1,1,0,1,1,1,-1,0,2,1,0,1,1,1,-1,1,0,2,0,1,1,1,-1,1,1,1,3,2,1,0,3,1,2,0,1,3,2,0,1,3,1,0,2,1,3,0,2,1,3,0,1,2,1,1,1,0,0,2,2,0,0,1,1,0,1,0,2,0,2,0,1,1,0,0,1,2,0,0,2,2,0,0,0,0,1,1,-1,1,2,0,0,0,0,1,-1,1,1,2,0,0,0,0,1,1,1,-1,2,3,1,1,1,2,0,0,2,2,3,1,1,1,2,2,0,0,2,3,1,1,1,2,0,2,0,2,1,1,-1,1,2,0,0,2,2,1,1,-1,1,2,2,0,0,2,1,-1,1,1,2,0,0,2,2,1,-1,1,1,2,0,2,0,2,1,1,1,-1,2,2,0,0,2,1,1,1,-1,2,0,2,0]},{"./shuffle_seed":23}],21:[function(e,t,n){"use strict"
Object.defineProperty(n,"__esModule",{value:!0}),n.makeNoise4D=void 0
var l=e("./shuffle_seed"),N=(Math.sqrt(5)-1)/4,O=(1/Math.sqrt(5)-1)/4
function h(e,t,n,r,i){return{dx:-t-e*N,dy:-n-e*N,dz:-r-e*N,dw:-i-e*N,xsb:t,ysb:n,zsb:r,wsb:i}}n.makeNoise4D=function(e){for(var t=[],n=0;n<f.length;n+=16){for(var r=p[f[n]],i=null,a=null,s=0;s<r.length;s+=5)a=h(r[s],r[s+1],r[s+2],r[s+3],r[s+4]),null===i?t[n/16]=a:i.next=a,i=a
a.next=h(f[n+1],f[n+2],f[n+3],f[n+4],f[n+5]),a.next.next=h(f[n+6],f[n+7],f[n+8],f[n+9],f[n+10]),a.next.next.next=h(f[n+11],f[n+12],f[n+13],f[n+14],f[n+15])}for(var I=[],n=0;n<d.length;n+=2)I[d[n]]=t[d[n+1]]
for(var T=new Uint8Array(256),P=new Uint8Array(256),o=new Uint8Array(256),n=0;n<256;n++)o[n]=n
for((u=new Uint32Array(1))[0]=e,u=l.default(l.default(l.default(u))),n=255;0<=n;n--){var u=l.default(u),c=new Uint32Array(1)
c[0]=(u[0]+31)%(n+1),c[0]<0&&(c[0]+=n+1),T[n]=o[c[0]],P[n]=252&T[n],o[c[0]]=o[n]}return function(e,t,n,r){for(var i=e+(g=(e+t+n+r)*O),a=t+g,s=n+g,o=r+g,u=Math.floor(i),c=Math.floor(a),l=Math.floor(s),h=Math.floor(o),p=e-(u+(g=(u+c+l+h)*N)),d=t-(c+g),f=n-(l+g),m=r-(h+g),g=i-u,i=a-c,_=0,y=I[(a=s-l)-(s=o-h)+1|i-a+1<<1|i-s+1<<2|g-i+1<<3|g-a+1<<4|g-s+1<<5|(o=g+i+a+s)<<6|o+s<<8|o+a<<11|o+i<<14|o+g<<17];void 0!==y;y=y.next){var v,x,b,w,k=p+y.dx,S=d+y.dy,A=f+y.dz,E=m+y.dw,C=2-k*k-S*S-A*A-E*E
0<C&&(v=u+y.xsb,x=c+y.ysb,b=l+y.zsb,w=h+y.wsb,v=T[255&v],x=T[v+x&255],b=T[x+b&255],w=P[b+w&255],_+=C*C*C*C*(F[w]*k+F[w+1]*S+F[w+2]*A+F[w+3]*E))}return _*(1/30)}}
var p=[[0,0,0,0,0,1,1,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,1],[3,1,1,1,0,3,1,1,0,1,3,1,0,1,1,3,0,1,1,1,4,1,1,1,1],[1,1,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,1,2,1,1,0,0,2,1,0,1,0,2,1,0,0,1,2,0,1,1,0,2,0,1,0,1,2,0,0,1,1],[3,1,1,1,0,3,1,1,0,1,3,1,0,1,1,3,0,1,1,1,2,1,1,0,0,2,1,0,1,0,2,1,0,0,1,2,0,1,1,0,2,0,1,0,1,2,0,0,1,1]],F=[3,1,1,1,1,3,1,1,1,1,3,1,1,1,1,3,-3,1,1,1,-1,3,1,1,-1,1,3,1,-1,1,1,3,3,-1,1,1,1,-3,1,1,1,-1,3,1,1,-1,1,3,-3,-1,1,1,-1,-3,1,1,-1,-1,3,1,-1,-1,1,3,3,1,-1,1,1,3,-1,1,1,1,-3,1,1,1,-1,3,-3,1,-1,1,-1,3,-1,1,-1,1,-3,1,-1,1,-1,3,3,-1,-1,1,1,-3,-1,1,1,-1,-3,1,1,-1,-1,3,-3,-1,-1,1,-1,-3,-1,1,-1,-1,-3,1,-1,-1,-1,3,3,1,1,-1,1,3,1,-1,1,1,3,-1,1,1,1,-3,-3,1,1,-1,-1,3,1,-1,-1,1,3,-1,-1,1,1,-3,3,-1,1,-1,1,-3,1,-1,1,-1,3,-1,1,-1,1,-3,-3,-1,1,-1,-1,-3,1,-1,-1,-1,3,-1,-1,-1,1,-3,3,1,-1,-1,1,3,-1,-1,1,1,-3,-1,1,1,-1,-3,-3,1,-1,-1,-1,3,-1,-1,-1,1,-3,-1,-1,1,-1,-3,3,-1,-1,-1,1,-3,-1,-1,1,-1,-3,-1,1,-1,-1,-3,-3,-1,-1,-1,-1,-3,-1,-1,-1,-1,-3,-1,-1,-1,-1,-3],d=[0,3,1,2,2,3,5,2,6,1,7,1,8,3,9,2,10,3,13,2,16,3,18,3,22,1,23,1,24,3,26,3,33,2,37,2,38,1,39,1,41,2,45,2,54,1,55,1,56,0,57,0,58,0,59,0,60,0,61,0,62,0,63,0,256,3,258,3,264,3,266,3,272,3,274,3,280,3,282,3,2049,2,2053,2,2057,2,2061,2,2081,2,2085,2,2089,2,2093,2,2304,9,2305,9,2312,9,2313,9,16390,1,16391,1,16406,1,16407,1,16422,1,16423,1,16438,1,16439,1,16642,8,16646,8,16658,8,16662,8,18437,6,18439,6,18469,6,18471,6,18688,9,18689,9,18690,8,18693,6,18694,8,18695,6,18696,9,18697,9,18706,8,18710,8,18725,6,18727,6,131128,0,131129,0,131130,0,131131,0,131132,0,131133,0,131134,0,131135,0,131352,7,131354,7,131384,7,131386,7,133161,5,133165,5,133177,5,133181,5,133376,9,133377,9,133384,9,133385,9,133400,7,133402,7,133417,5,133421,5,133432,7,133433,5,133434,7,133437,5,147510,4,147511,4,147518,4,147519,4,147714,8,147718,8,147730,8,147734,8,147736,7,147738,7,147766,4,147767,4,147768,7,147770,7,147774,4,147775,4,149509,6,149511,6,149541,6,149543,6,149545,5,149549,5,149558,4,149559,4,149561,5,149565,5,149566,4,149567,4,149760,9,149761,9,149762,8,149765,6,149766,8,149767,6,149768,9,149769,9,149778,8,149782,8,149784,7,149786,7,149797,6,149799,6,149801,5,149805,5,149814,4,149815,4,149816,7,149817,5,149818,7,149821,5,149822,4,149823,4,149824,37,149825,37,149826,36,149829,34,149830,36,149831,34,149832,37,149833,37,149842,36,149846,36,149848,35,149850,35,149861,34,149863,34,149865,33,149869,33,149878,32,149879,32,149880,35,149881,33,149882,35,149885,33,149886,32,149887,32,150080,49,150082,48,150088,49,150098,48,150104,47,150106,47,151873,46,151877,45,151881,46,151909,45,151913,44,151917,44,152128,49,152129,46,152136,49,152137,46,166214,43,166215,42,166230,43,166247,42,166262,41,166263,41,166466,48,166470,43,166482,48,166486,43,168261,45,168263,42,168293,45,168295,42,168512,31,168513,28,168514,31,168517,28,168518,25,168519,25,280952,40,280953,39,280954,40,280957,39,280958,38,280959,38,281176,47,281178,47,281208,40,281210,40,282985,44,282989,44,283001,39,283005,39,283208,30,283209,27,283224,30,283241,27,283256,22,283257,22,297334,41,297335,41,297342,38,297343,38,297554,29,297558,24,297562,29,297590,24,297594,21,297598,21,299365,26,299367,23,299373,26,299383,23,299389,20,299391,20,299584,31,299585,28,299586,31,299589,28,299590,25,299591,25,299592,30,299593,27,299602,29,299606,24,299608,30,299610,29,299621,26,299623,23,299625,27,299629,26,299638,24,299639,23,299640,22,299641,22,299642,21,299645,20,299646,21,299647,20,299648,61,299649,60,299650,61,299653,60,299654,59,299655,59,299656,58,299657,57,299666,55,299670,54,299672,58,299674,55,299685,52,299687,51,299689,57,299693,52,299702,54,299703,51,299704,56,299705,56,299706,53,299709,50,299710,53,299711,50,299904,61,299906,61,299912,58,299922,55,299928,58,299930,55,301697,60,301701,60,301705,57,301733,52,301737,57,301741,52,301952,79,301953,79,301960,76,301961,76,316038,59,316039,59,316054,54,316071,51,316086,54,316087,51,316290,78,316294,78,316306,73,316310,73,318085,77,318087,77,318117,70,318119,70,318336,79,318337,79,318338,78,318341,77,318342,78,318343,77,430776,56,430777,56,430778,53,430781,50,430782,53,430783,50,431e3,75,431002,72,431032,75,431034,72,432809,74,432813,69,432825,74,432829,69,433032,76,433033,76,433048,75,433065,74,433080,75,433081,74,447158,71,447159,68,447166,71,447167,68,447378,73,447382,73,447386,72,447414,71,447418,72,447422,71,449189,70,449191,70,449197,69,449207,68,449213,69,449215,68,449408,67,449409,67,449410,66,449413,64,449414,66,449415,64,449416,67,449417,67,449426,66,449430,66,449432,65,449434,65,449445,64,449447,64,449449,63,449453,63,449462,62,449463,62,449464,65,449465,63,449466,65,449469,63,449470,62,449471,62,449472,19,449473,19,449474,18,449477,16,449478,18,449479,16,449480,19,449481,19,449490,18,449494,18,449496,17,449498,17,449509,16,449511,16,449513,15,449517,15,449526,14,449527,14,449528,17,449529,15,449530,17,449533,15,449534,14,449535,14,449728,19,449729,19,449730,18,449734,18,449736,19,449737,19,449746,18,449750,18,449752,17,449754,17,449784,17,449786,17,451520,19,451521,19,451525,16,451527,16,451528,19,451529,19,451557,16,451559,16,451561,15,451565,15,451577,15,451581,15,451776,19,451777,19,451784,19,451785,19,465858,18,465861,16,465862,18,465863,16,465874,18,465878,18,465893,16,465895,16,465910,14,465911,14,465918,14,465919,14,466114,18,466118,18,466130,18,466134,18,467909,16,467911,16,467941,16,467943,16,468160,13,468161,13,468162,13,468163,13,468164,13,468165,13,468166,13,468167,13,580568,17,580570,17,580585,15,580589,15,580598,14,580599,14,580600,17,580601,15,580602,17,580605,15,580606,14,580607,14,580824,17,580826,17,580856,17,580858,17,582633,15,582637,15,582649,15,582653,15,582856,12,582857,12,582872,12,582873,12,582888,12,582889,12,582904,12,582905,12,596982,14,596983,14,596990,14,596991,14,597202,11,597206,11,597210,11,597214,11,597234,11,597238,11,597242,11,597246,11,599013,10,599015,10,599021,10,599023,10,599029,10,599031,10,599037,10,599039,10,599232,13,599233,13,599234,13,599235,13,599236,13,599237,13,599238,13,599239,13,599240,12,599241,12,599250,11,599254,11,599256,12,599257,12,599258,11,599262,11,599269,10,599271,10,599272,12,599273,12,599277,10,599279,10,599282,11,599285,10,599286,11,599287,10,599288,12,599289,12,599290,11,599293,10,599294,11,599295,10],f=[0,0,1,-1,0,0,0,1,0,-1,0,0,1,0,0,-1,0,0,-1,1,0,0,0,0,1,-1,0,0,0,1,0,-1,0,0,-1,0,1,0,0,0,-1,1,0,0,0,0,1,-1,0,0,-1,0,0,1,0,0,-1,0,1,0,0,0,-1,1,0,2,1,1,0,0,1,1,1,-1,0,1,1,1,0,-1,0,2,1,0,1,0,1,1,-1,1,0,1,1,0,1,-1,0,2,0,1,1,0,1,-1,1,1,0,1,0,1,1,-1,0,2,1,0,0,1,1,1,-1,0,1,1,1,0,-1,1,0,2,0,1,0,1,1,-1,1,0,1,1,0,1,-1,1,0,2,0,0,1,1,1,-1,0,1,1,1,0,-1,1,1,1,4,2,1,1,0,4,1,2,1,0,4,1,1,2,0,1,4,2,1,0,1,4,1,2,0,1,4,1,1,0,2,1,4,2,0,1,1,4,1,0,2,1,4,1,0,1,2,1,4,0,2,1,1,4,0,1,2,1,4,0,1,1,2,1,2,1,1,0,0,3,2,1,0,0,3,1,2,0,0,1,2,1,0,1,0,3,2,0,1,0,3,1,0,2,0,1,2,0,1,1,0,3,0,2,1,0,3,0,1,2,0,1,2,1,0,0,1,3,2,0,0,1,3,1,0,0,2,1,2,0,1,0,1,3,0,2,0,1,3,0,1,0,2,1,2,0,0,1,1,3,0,0,2,1,3,0,0,1,2,2,3,1,1,1,0,2,1,1,1,-1,2,2,0,0,0,2,3,1,1,0,1,2,1,1,-1,1,2,2,0,0,0,2,3,1,0,1,1,2,1,-1,1,1,2,2,0,0,0,2,3,1,1,1,0,2,1,1,1,-1,2,0,2,0,0,2,3,1,1,0,1,2,1,1,-1,1,2,0,2,0,0,2,3,0,1,1,1,2,-1,1,1,1,2,0,2,0,0,2,3,1,1,1,0,2,1,1,1,-1,2,0,0,2,0,2,3,1,0,1,1,2,1,-1,1,1,2,0,0,2,0,2,3,0,1,1,1,2,-1,1,1,1,2,0,0,2,0,2,3,1,1,0,1,2,1,1,-1,1,2,0,0,0,2,2,3,1,0,1,1,2,1,-1,1,1,2,0,0,0,2,2,3,0,1,1,1,2,-1,1,1,1,2,0,0,0,2,2,1,1,1,-1,0,1,1,1,0,-1,0,0,0,0,0,2,1,1,-1,1,0,1,1,0,1,-1,0,0,0,0,0,2,1,-1,1,1,0,1,0,1,1,-1,0,0,0,0,0,2,1,1,-1,0,1,1,1,0,-1,1,0,0,0,0,0,2,1,-1,1,0,1,1,0,1,-1,1,0,0,0,0,0,2,1,-1,0,1,1,1,0,-1,1,1,0,0,0,0,0,2,1,1,1,-1,0,1,1,1,0,-1,2,2,0,0,0,2,1,1,-1,1,0,1,1,0,1,-1,2,2,0,0,0,2,1,1,-1,0,1,1,1,0,-1,1,2,2,0,0,0,2,1,1,1,-1,0,1,1,1,0,-1,2,0,2,0,0,2,1,-1,1,1,0,1,0,1,1,-1,2,0,2,0,0,2,1,-1,1,0,1,1,0,1,-1,1,2,0,2,0,0,2,1,1,-1,1,0,1,1,0,1,-1,2,0,0,2,0,2,1,-1,1,1,0,1,0,1,1,-1,2,0,0,2,0,2,1,-1,0,1,1,1,0,-1,1,1,2,0,0,2,0,2,1,1,-1,0,1,1,1,0,-1,1,2,0,0,0,2,2,1,-1,1,0,1,1,0,1,-1,1,2,0,0,0,2,2,1,-1,0,1,1,1,0,-1,1,1,2,0,0,0,2,3,1,1,0,0,0,2,2,0,0,0,2,1,1,1,-1,3,1,0,1,0,0,2,0,2,0,0,2,1,1,1,-1,3,1,0,0,1,0,2,0,0,2,0,2,1,1,1,-1,3,1,1,0,0,0,2,2,0,0,0,2,1,1,-1,1,3,1,0,1,0,0,2,0,2,0,0,2,1,1,-1,1,3,1,0,0,0,1,2,0,0,0,2,2,1,1,-1,1,3,1,1,0,0,0,2,2,0,0,0,2,1,-1,1,1,3,1,0,0,1,0,2,0,0,2,0,2,1,-1,1,1,3,1,0,0,0,1,2,0,0,0,2,2,1,-1,1,1,3,1,0,1,0,0,2,0,2,0,0,2,-1,1,1,1,3,1,0,0,1,0,2,0,0,2,0,2,-1,1,1,1,3,1,0,0,0,1,2,0,0,0,2,2,-1,1,1,1,3,3,2,1,0,0,3,1,2,0,0,4,1,1,1,1,3,3,2,0,1,0,3,1,0,2,0,4,1,1,1,1,3,3,0,2,1,0,3,0,1,2,0,4,1,1,1,1,3,3,2,0,0,1,3,1,0,0,2,4,1,1,1,1,3,3,0,2,0,1,3,0,1,0,2,4,1,1,1,1,3,3,0,0,2,1,3,0,0,1,2,4,1,1,1,1,3,3,2,1,0,0,3,1,2,0,0,2,1,1,1,-1,3,3,2,0,1,0,3,1,0,2,0,2,1,1,1,-1,3,3,0,2,1,0,3,0,1,2,0,2,1,1,1,-1,3,3,2,1,0,0,3,1,2,0,0,2,1,1,-1,1,3,3,2,0,0,1,3,1,0,0,2,2,1,1,-1,1,3,3,0,2,0,1,3,0,1,0,2,2,1,1,-1,1,3,3,2,0,1,0,3,1,0,2,0,2,1,-1,1,1,3,3,2,0,0,1,3,1,0,0,2,2,1,-1,1,1,3,3,0,0,2,1,3,0,0,1,2,2,1,-1,1,1,3,3,0,2,1,0,3,0,1,2,0,2,-1,1,1,1,3,3,0,2,0,1,3,0,1,0,2,2,-1,1,1,1,3,3,0,0,2,1,3,0,0,1,2,2,-1,1,1,1]},{"./shuffle_seed":23}],22:[function(e,t,n){"use strict"
Object.defineProperty(n,"__esModule",{value:!0}),n.makeNoise4D=n.makeNoise3D=n.makeNoise2D=void 0
var r=e("./2d")
Object.defineProperty(n,"makeNoise2D",{enumerable:!0,get:function(){return r.makeNoise2D}})
var i=e("./3d")
Object.defineProperty(n,"makeNoise3D",{enumerable:!0,get:function(){return i.makeNoise3D}})
var a=e("./4d")
Object.defineProperty(n,"makeNoise4D",{enumerable:!0,get:function(){return a.makeNoise4D}})},{"./2d":19,"./3d":20,"./4d":21}],23:[function(e,t,n){"use strict"
Object.defineProperty(n,"__esModule",{value:!0}),n.default=function(e){var t=new Uint32Array(1)
return t[0]=1664525*e[0]+1013904223,t}},{}],24:[function(e,t,n){"use strict"
function r(e){e="function"==typeof e?e:e?function(){var t=0,n=0,r=0,i=1,e=function(){var r=4022871197
return function(e){e=e.toString()
for(var t=0;t<e.length;t++){var n=.02519603282416938*(r+=e.charCodeAt(t))
n-=r=n>>>0,r=(n*=r)>>>0,r+=4294967296*(n-=r)}return 2.3283064365386963e-10*(r>>>0)}}()
t=e(" "),n=e(" "),r=e(" ")
for(var a=0;a<arguments.length;a++)(t-=e(arguments[a]))<0&&(t+=1),(n-=e(arguments[a]))<0&&(n+=1),(r-=e(arguments[a]))<0&&(r+=1)
return function(){var e=2091639*t+2.3283064365386963e-10*i
return t=n,n=r,r=e-(i=0|e)}}(e):Math.random
this.p=i(e),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512)
for(var t=0;t<512;t++)this.perm[t]=this.p[255&t],this.permMod12[t]=this.perm[t]%12}function i(e){for(var t=new Uint8Array(256),n=0;n<256;n++)t[n]=n
for(n=0;n<255;n++){var r=n+~~(e()*(256-n)),i=t[n]
t[n]=t[r],t[r]=i}return t}var v,x,G,H
v=.5*(Math.sqrt(3)-1),x=(3-Math.sqrt(3))/6,G=(Math.sqrt(5)-1)/4,H=(5-Math.sqrt(5))/20,r.prototype={grad3:new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),grad4:new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),noise2D:function(e,t){var n,r=this.permMod12,i=this.perm,a=this.grad3,s=0,o=0,u=0,c=(e+t)*v,l=((_=Math.floor(e+c))+(y=Math.floor(t+c)))*x,h=e-(_-l),p=t-(y-l),d=p<h?(n=1,0):(n=0,1),f=h-n+x,m=p-d+x,g=h-1+2*x,e=255&_,t=255&y,_=.5-f*f-m*m,y=.5-g*g-(c=p-1+2*x)*c
return 70*((s=0<=(l=.5-h*h-p*p)?(l*=l)*l*(a[l=3*r[e+i[t]]]*h+a[1+l]*p):s)+(o=0<=_?(_*=_)*_*(a[d=3*r[e+n+i[t+d]]]*f+a[1+d]*m):o)+(0<=y?(y*=y)*y*(a[t=3*r[1+e+i[1+t]]]*g+a[1+t]*c):u))},noise3D:function(e,t,n){var r,i,a,s,o,u=this.permMod12,c=this.perm,l=this.grad3,h=(e+t+n)*(1/3),p=((A=Math.floor(e+h))+(E=Math.floor(t+h))+(C=Math.floor(n+h)))*(1/6),d=e-(A-p),f=t-(E-p),m=n-(C-p),g=f<=d?m<=f?(s=a=r=1,o=i=0):a=m<=d?(s=o=i=0,r=1):(s=i=r=0,o=1):f<m?(a=i=r=0,s=o=1):d<m?(a=o=r=0,s=i=1):(s=a=i=1,o=r=0),_=d-r+1/6,y=f-i+1/6,v=m-o+1/6,x=d-a+1/6*2,b=f-s+1/6*2,w=m-g+1/6*2,k=d-1+.5,S=f-1+.5,e=255&A,t=255&E,n=255&C,A=.6-_*_-y*y-v*v,E=.6-x*x-b*b-w*w,C=.6-k*k-S*S-(h=m-1+.5)*h
return 32*(((p=.6-d*d-f*f-m*m)<0?0:(p*=p)*p*(l[p=3*u[e+c[t+c[n]]]]*d+l[1+p]*f+l[2+p]*m))+(A<0?0:(A*=A)*A*(l[o=3*u[e+r+c[t+i+c[n+o]]]]*_+l[1+o]*y+l[2+o]*v))+(E<0?0:(E*=E)*E*(l[g=3*u[e+a+c[t+s+c[n+g]]]]*x+l[1+g]*b+l[2+g]*w))+(C<0?0:(C*=C)*C*(l[n=3*u[1+e+c[1+t+c[1+n]]]]*k+l[1+n]*S+l[2+n]*h)))},noise4D:function(e,t,n,r){var i=this.perm,a=this.grad4,s=(e+t+n+r)*G,o=e-((R=Math.floor(e+s))-(V=(R+(j=Math.floor(t+s))+(q=Math.floor(n+s))+(U=Math.floor(r+s)))*H)),u=t-(j-V),c=n-(q-V),l=r-(U-V),h=0,p=0,d=0,f=0
u<o?h++:p++,c<o?h++:d++,l<o?h++:f++,c<u?p++:d++,l<u?p++:f++,l<c?d++:f++
var m,g,_,y,v,x,b,w,k,S,A,E,C=o-(m=3<=h?1:0)+H,I=u-(g=3<=p?1:0)+H,T=c-(_=3<=d?1:0)+H,P=l-(S=3<=f?1:0)+H,N=o-(y=2<=h?1:0)+2*H,O=u-(v=2<=p?1:0)+2*H,F=c-(x=2<=d?1:0)+2*H,D=l-(A=2<=f?1:0)+2*H,L=o-(b=1<=h?1:0)+3*H,M=u-(w=1<=p?1:0)+3*H,B=c-(k=1<=d?1:0)+3*H,V=255&R,h=255&j,p=255&q,d=255&U,R=.6-C*C-I*I-T*T-P*P,j=.6-N*N-O*O-F*F-D*D,q=.6-L*L-M*M-B*B-(s=l-(E=1<=f?1:0)+3*H)*s,U=.6-(e=o-1+4*H)*e-(t=u-1+4*H)*t-(n=c-1+4*H)*n-(r=l-1+4*H)*r
return 27*(((f=.6-o*o-u*u-c*c-l*l)<0?0:(f*=f)*f*(a[f=i[V+i[h+i[p+i[d]]]]%32*4]*o+a[1+f]*u+a[2+f]*c+a[3+f]*l))+(R<0?0:(R*=R)*R*(a[S=i[V+m+i[h+g+i[p+_+i[d+S]]]]%32*4]*C+a[1+S]*I+a[2+S]*T+a[3+S]*P))+(j<0?0:(j*=j)*j*(a[A=i[V+y+i[h+v+i[p+x+i[d+A]]]]%32*4]*N+a[1+A]*O+a[2+A]*F+a[3+A]*D))+(q<0?0:(q*=q)*q*(a[E=i[V+b+i[h+w+i[p+k+i[d+E]]]]%32*4]*L+a[1+E]*M+a[2+E]*B+a[3+E]*s))+(U<0?0:(U*=U)*U*(a[d=i[1+V+i[1+h+i[1+p+i[1+d]]]]%32*4]*e+a[1+d]*t+a[2+d]*n+a[3+d]*r)))}},r._buildPermutationTable=i,"undefined"!=typeof define&&define.amd&&define(function(){return r}),void 0!==n?n.SimplexNoise=r:"undefined"!=typeof window&&(window.SimplexNoise=r),void 0!==t&&(t.exports=r)},{}],25:[function(e,t,n){"use strict"
e("../glov/client/require.js"),deps.assert=e("assert"),deps.buffer=e("buffer"),deps["file-saver"]=e("file-saver"),deps["glov-async"]=e("glov-async"),deps["gl-mat3/create"]=e("gl-mat3/create"),deps["gl-mat3/fromMat4"]=e("gl-mat3/fromMat4"),deps["gl-mat4/copy"]=e("gl-mat4/copy"),deps["gl-mat4/create"]=e("gl-mat4/create"),deps["gl-mat4/invert"]=e("gl-mat4/invert"),deps["gl-mat4/lookAt"]=e("gl-mat4/lookAt"),deps["gl-mat4/multiply"]=e("gl-mat4/multiply"),deps["gl-mat4/perspective"]=e("gl-mat4/perspective"),deps["gl-mat4/scale"]=e("gl-mat4/scale"),deps["gl-mat4/translate"]=e("gl-mat4/translate"),deps["gl-mat4/transpose"]=e("gl-mat4/transpose"),deps["@jimbly/howler/src/howler.core.js"]=e("@jimbly/howler/src/howler.core.js"),deps["@jimbly/howler/src/plugins/howler.spatial.js"]=e("@jimbly/howler/src/plugins/howler.spatial.js"),deps["simplex-noise"]=e("simplex-noise"),deps.acorn=e("acorn/dist/acorn"),deps["open-simplex-noise"]=e("open-simplex-noise"),deps["@messageformat/core"]=e("@messageformat/core")},{"../glov/client/require.js":26,"@jimbly/howler/src/howler.core.js":1,"@jimbly/howler/src/plugins/howler.spatial.js":2,"@messageformat/core":3,"acorn/dist/acorn":4,assert:27,buffer:28,"file-saver":5,"gl-mat3/create":6,"gl-mat3/fromMat4":7,"gl-mat4/copy":8,"gl-mat4/create":9,"gl-mat4/invert":11,"gl-mat4/lookAt":12,"gl-mat4/multiply":13,"gl-mat4/perspective":14,"gl-mat4/scale":15,"gl-mat4/translate":16,"gl-mat4/transpose":17,"glov-async":18,"open-simplex-noise":22,"simplex-noise":24}],26:[function(e,t,n){"use strict"
var r="undefined"==typeof window?self:window,i=r.deps=r.deps||{}
r.require=function(e){if(!i[e])throw new Error("Cannot find module '"+e+"' (add it to deps.js or equivalent)")
return i[e]}},{}],27:[function(e,t,n){"use strict"
function r(e,t){if(!e)throw t=t||(void 0===e||!1===e?"":JSON.stringify(e)),new Error("Assertion failed"+(t?": "+t:""))}t.exports=r,t.exports.ok=r,t.exports.equal=function(e,t){if(e!==t)throw new Error('Assertion failed: "'+e+'"==="'+t+'"')}},{}],28:[function(e,t,n){"use strict"
n.__esModule=!0,n.Buffer=void 0,(n.Buffer={}).isBuffer=function(e){return!1}},{}]},{},[25])

//# sourceMappingURL=http://localhost:3500/sourcemap/auto/1750785793033/app_deps.bundle.js.map
