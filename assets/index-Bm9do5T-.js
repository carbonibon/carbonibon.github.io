import{T as S1,g as Xd,L as M1}from"./motion-CkspBXWO.js";import{V as gt,E as x1,Q as dv,S as wi,O as vv,C as vs,H as vr,U as mv,L as Fe,N as ss,B as Di,a as el,b as Ce,R as Bt,G as Gt,M as Ke,W as yl,c as Va,P as ms,d as b1,e as hr,I as T1,A as ps,D as En,f as mr,g as ys,h as C1,i as A1,j as pv,k as z1,l as yv,m as _1,n as pr,o as gv,T as E1,F as w1,p as Sv,q as D1,r as U1,s as N1,t as R1,u as O1,v as Qd}from"./three-wVmygo3g.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))o(v);new MutationObserver(v=>{for(const m of v)if(m.type==="childList")for(const A of m.addedNodes)A.tagName==="LINK"&&A.rel==="modulepreload"&&o(A)}).observe(document,{childList:!0,subtree:!0});function r(v){const m={};return v.integrity&&(m.integrity=v.integrity),v.referrerPolicy&&(m.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?m.credentials="include":v.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function o(v){if(v.ep)return;v.ep=!0;const m=r(v);fetch(v.href,m)}})();var tr={exports:{}},zn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zd;function V1(){if(Zd)return zn;Zd=1;var p=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function r(o,v,m){var A=null;if(m!==void 0&&(A=""+m),v.key!==void 0&&(A=""+v.key),"key"in v){m={};for(var T in v)T!=="key"&&(m[T]=v[T])}else m=v;return v=m.ref,{$$typeof:p,type:o,key:A,ref:v!==void 0?v:null,props:m}}return zn.Fragment=s,zn.jsx=r,zn.jsxs=r,zn}var Fd;function B1(){return Fd||(Fd=1,tr.exports=V1()),tr.exports}var V=B1(),er={exports:{}},ct={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kd;function G1(){if(Kd)return ct;Kd=1;var p=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),A=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),f=Symbol.for("react.activity"),E=Symbol.for("react.view_transition"),N=Symbol.iterator;function H(S){return S===null||typeof S!="object"?null:(S=N&&S[N]||S["@@iterator"],typeof S=="function"?S:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j=Object.assign,$={};function K(S,G,at){this.props=S,this.context=G,this.refs=$,this.updater=at||w}K.prototype.isReactComponent={},K.prototype.setState=function(S,G){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,G,"setState")},K.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function st(){}st.prototype=K.prototype;function k(S,G,at){this.props=S,this.context=G,this.refs=$,this.updater=at||w}var Z=k.prototype=new st;Z.constructor=k,j(Z,K.prototype),Z.isPureReactComponent=!0;var Y=Array.isArray;function B(){}var X={H:null,A:null,T:null,S:null},P=Object.prototype.hasOwnProperty;function nt(S,G,at){var it=at.ref;return{$$typeof:p,type:S,key:G,ref:it!==void 0?it:null,props:at}}function rt(S,G){return nt(S.type,G,S.props)}function vt(S){return typeof S=="object"&&S!==null&&S.$$typeof===p}function bt(S){var G={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(at){return G[at]})}var Dt=/\/+/g;function xt(S,G){return typeof S=="object"&&S!==null&&S.key!=null?bt(""+S.key):G.toString(36)}function L(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(B,B):(S.status="pending",S.then(function(G){S.status==="pending"&&(S.status="fulfilled",S.value=G)},function(G){S.status==="pending"&&(S.status="rejected",S.reason=G)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function F(S,G,at,it,Ct){var At=typeof S;(At==="undefined"||At==="boolean")&&(S=null);var _t=!1;if(S===null)_t=!0;else switch(At){case"bigint":case"string":case"number":_t=!0;break;case"object":switch(S.$$typeof){case p:case s:_t=!0;break;case M:return _t=S._init,F(_t(S._payload),G,at,it,Ct)}}if(_t)return Ct=Ct(S),_t=it===""?"."+xt(S,0):it,Y(Ct)?(at="",_t!=null&&(at=_t.replace(Dt,"$&/")+"/"),F(Ct,G,at,"",function(gl){return gl})):Ct!=null&&(vt(Ct)&&(Ct=rt(Ct,at+(Ct.key==null||S&&S.key===Ct.key?"":(""+Ct.key).replace(Dt,"$&/")+"/")+_t)),G.push(Ct)),1;_t=0;var I=it===""?".":it+":";if(Y(S))for(var ot=0;ot<S.length;ot++)it=S[ot],At=I+xt(it,ot),_t+=F(it,G,at,At,Ct);else if(ot=H(S),typeof ot=="function")for(S=ot.call(S),ot=0;!(it=S.next()).done;)it=it.value,At=I+xt(it,ot++),_t+=F(it,G,at,At,Ct);else if(At==="object"){if(typeof S.then=="function")return F(L(S),G,at,it,Ct);throw G=String(S),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.")}return _t}function W(S,G,at){if(S==null)return S;var it=[],Ct=0;return F(S,it,"","",function(At){return G.call(at,At,Ct++)}),it}function tt(S){if(S._status===-1){var G=S._result,at=G();at.then(function(it){(S._status===0||S._status===-1)&&(S._status=1,S._result=it,at.status===void 0&&(at.status="fulfilled",at.value=it))},function(it){(S._status===0||S._status===-1)&&(S._status=2,S._result=it,at.status===void 0&&(at.status="rejected",at.reason=it))}),S._status===-1&&(S._status=0,S._result=at)}if(S._status===1)return S._result.default;throw S._result}var lt=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var G=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(G))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)};function Yt(S){var G=X.T,at={};at.types=G!==null?G.types:null,X.T=at;try{var it=S(),Ct=X.S;Ct!==null&&Ct(at,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(B,lt)}catch(At){lt(At)}finally{G!==null&&at.types!==null&&(G.types=at.types),X.T=G}}function Zt(S){var G=X.T;if(G!==null){var at=G.types;at===null?G.types=[S]:at.indexOf(S)===-1&&at.push(S)}else Yt(Zt.bind(null,S))}var ll={map:W,forEach:function(S,G,at){W(S,function(){G.apply(this,arguments)},at)},count:function(S){var G=0;return W(S,function(){G++}),G},toArray:function(S){return W(S,function(G){return G})||[]},only:function(S){if(!vt(S))throw Error("React.Children.only expected to receive a single React element child.");return S}};return ct.Activity=f,ct.Children=ll,ct.Component=K,ct.Fragment=r,ct.Profiler=v,ct.PureComponent=k,ct.StrictMode=o,ct.Suspense=D,ct.ViewTransition=E,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ct.__COMPILER_RUNTIME={__proto__:null,c:function(S){return X.H.useMemoCache(S)}},ct.addTransitionType=Zt,ct.cache=function(S){return function(){return S.apply(null,arguments)}},ct.cacheSignal=function(){return null},ct.cloneElement=function(S,G,at){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var it=j({},S.props),Ct=S.key;if(G!=null)for(At in G.key!==void 0&&(Ct=""+G.key),G)!P.call(G,At)||At==="key"||At==="__self"||At==="__source"||At==="ref"&&G.ref===void 0||(it[At]=G[At]);var At=arguments.length-2;if(At===1)it.children=at;else if(1<At){for(var _t=Array(At),I=0;I<At;I++)_t[I]=arguments[I+2];it.children=_t}return nt(S.type,Ct,it)},ct.createContext=function(S){return S={$$typeof:A,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:m,_context:S},S},ct.createElement=function(S,G,at){var it,Ct={},At=null;if(G!=null)for(it in G.key!==void 0&&(At=""+G.key),G)P.call(G,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(Ct[it]=G[it]);var _t=arguments.length-2;if(_t===1)Ct.children=at;else if(1<_t){for(var I=Array(_t),ot=0;ot<_t;ot++)I[ot]=arguments[ot+2];Ct.children=I}if(S&&S.defaultProps)for(it in _t=S.defaultProps,_t)Ct[it]===void 0&&(Ct[it]=_t[it]);return nt(S,At,Ct)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(S){return{$$typeof:T,render:S}},ct.isValidElement=vt,ct.lazy=function(S){return{$$typeof:M,_payload:{_status:-1,_result:S},_init:tt}},ct.memo=function(S,G){return{$$typeof:g,type:S,compare:G===void 0?null:G}},ct.startTransition=Yt,ct.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ct.use=function(S){return X.H.use(S)},ct.useActionState=function(S,G,at){return X.H.useActionState(S,G,at)},ct.useCallback=function(S,G){return X.H.useCallback(S,G)},ct.useContext=function(S){return X.H.useContext(S)},ct.useDebugValue=function(){},ct.useDeferredValue=function(S,G){return X.H.useDeferredValue(S,G)},ct.useEffect=function(S,G){return X.H.useEffect(S,G)},ct.useEffectEvent=function(S){return X.H.useEffectEvent(S)},ct.useId=function(){return X.H.useId()},ct.useImperativeHandle=function(S,G,at){return X.H.useImperativeHandle(S,G,at)},ct.useInsertionEffect=function(S,G){return X.H.useInsertionEffect(S,G)},ct.useLayoutEffect=function(S,G){return X.H.useLayoutEffect(S,G)},ct.useMemo=function(S,G){return X.H.useMemo(S,G)},ct.useOptimistic=function(S,G){return X.H.useOptimistic(S,G)},ct.useReducer=function(S,G,at){return X.H.useReducer(S,G,at)},ct.useRef=function(S){return X.H.useRef(S)},ct.useState=function(S){return X.H.useState(S)},ct.useSyncExternalStore=function(S,G,at){return X.H.useSyncExternalStore(S,G,at)},ct.useTransition=function(){return X.H.useTransition()},ct.version="19.3.1",ct}var Jd;function yr(){return Jd||(Jd=1,er.exports=G1()),er.exports}var ft=yr(),lr={exports:{}},_n={},ar={exports:{}},ir={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wd;function H1(){return Wd||(Wd=1,(function(p){function s(L,F){var W=L.length;L.push(F);t:for(;0<W;){var tt=W-1>>>1,lt=L[tt];if(0<v(lt,F))L[tt]=F,L[W]=lt,W=tt;else break t}}function r(L){return L.length===0?null:L[0]}function o(L){if(L.length===0)return null;var F=L[0],W=L.pop();if(W!==F){L[0]=W;t:for(var tt=0,lt=L.length,Yt=lt>>>1;tt<Yt;){var Zt=2*(tt+1)-1,ll=L[Zt],S=Zt+1,G=L[S];if(0>v(ll,W))S<lt&&0>v(G,ll)?(L[tt]=G,L[S]=W,tt=S):(L[tt]=ll,L[Zt]=W,tt=Zt);else if(S<lt&&0>v(G,W))L[tt]=G,L[S]=W,tt=S;else break t}}return F}function v(L,F){var W=L.sortIndex-F.sortIndex;return W!==0?W:L.id-F.id}if(p.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;p.unstable_now=function(){return m.now()}}else{var A=Date,T=A.now();p.unstable_now=function(){return A.now()-T}}var D=[],g=[],M=1,f=null,E=3,N=!1,H=!1,w=!1,j=!1,$=typeof setTimeout=="function"?setTimeout:null,K=typeof clearTimeout=="function"?clearTimeout:null,st=typeof setImmediate<"u"?setImmediate:null;function k(L){for(var F=r(g);F!==null;){if(F.callback===null)o(g);else if(F.startTime<=L)o(g),F.sortIndex=F.expirationTime,s(D,F);else break;F=r(g)}}function Z(L){if(w=!1,k(L),!H)if(r(D)!==null)H=!0,Y||(Y=!0,vt());else{var F=r(g);F!==null&&xt(Z,F.startTime-L)}}var Y=!1,B=-1,X=5,P=-1;function nt(){return j?!0:!(p.unstable_now()-P<X)}function rt(){if(j=!1,Y){var L=p.unstable_now();P=L;var F=!0;try{t:{H=!1,w&&(w=!1,K(B),B=-1),N=!0;var W=E;try{e:{for(k(L),f=r(D);f!==null&&!(f.expirationTime>L&&nt());){var tt=f.callback;if(typeof tt=="function"){f.callback=null,E=f.priorityLevel;var lt=tt(f.expirationTime<=L);if(L=p.unstable_now(),typeof lt=="function"){f.callback=lt,k(L),F=!0;break e}f===r(D)&&o(D),k(L)}else o(D);f=r(D)}if(f!==null)F=!0;else{var Yt=r(g);Yt!==null&&xt(Z,Yt.startTime-L),F=!1}}break t}finally{f=null,E=W,N=!1}F=void 0}}finally{F?vt():Y=!1}}}var vt;if(typeof st=="function")vt=function(){st(rt)};else if(typeof MessageChannel<"u"){var bt=new MessageChannel,Dt=bt.port2;bt.port1.onmessage=rt,vt=function(){Dt.postMessage(null)}}else vt=function(){$(rt,0)};function xt(L,F){B=$(function(){L(p.unstable_now())},F)}p.unstable_IdlePriority=5,p.unstable_ImmediatePriority=1,p.unstable_LowPriority=4,p.unstable_NormalPriority=3,p.unstable_Profiling=null,p.unstable_UserBlockingPriority=2,p.unstable_cancelCallback=function(L){L.callback=null},p.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<L?Math.floor(1e3/L):5},p.unstable_getCurrentPriorityLevel=function(){return E},p.unstable_next=function(L){switch(E){case 1:case 2:case 3:var F=3;break;default:F=E}var W=E;E=F;try{return L()}finally{E=W}},p.unstable_requestPaint=function(){j=!0},p.unstable_runWithPriority=function(L,F){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var W=E;E=L;try{return F()}finally{E=W}},p.unstable_scheduleCallback=function(L,F,W){var tt=p.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?tt+W:tt):W=tt,L){case 1:var lt=-1;break;case 2:lt=250;break;case 5:lt=1073741823;break;case 4:lt=1e4;break;default:lt=5e3}return lt=W+lt,L={id:M++,callback:F,priorityLevel:L,startTime:W,expirationTime:lt,sortIndex:-1},W>tt?(L.sortIndex=W,s(g,L),r(D)===null&&L===r(g)&&(w?(K(B),B=-1):w=!0,xt(Z,W-tt))):(L.sortIndex=lt,s(D,L),H||N||(H=!0,Y||(Y=!0,vt()))),L},p.unstable_shouldYield=nt,p.unstable_wrapCallback=function(L){var F=E;return function(){var W=E;E=F;try{return L.apply(this,arguments)}finally{E=W}}}})(ir)),ir}var kd;function L1(){return kd||(kd=1,ar.exports=H1()),ar.exports}var nr={exports:{}},fe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pd;function j1(){if(Pd)return fe;Pd=1;var p=yr();function s(M){var f="https://react.dev/errors/"+M;if(1<arguments.length){f+="?args[]="+encodeURIComponent(arguments[1]);for(var E=2;E<arguments.length;E++)f+="&args[]="+encodeURIComponent(arguments[E])}return"Minified React error #"+M+"; visit "+f+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var o={d:{f:r,r:function(){throw Error(s(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},v=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),A=Symbol.for("react.optimistic_key");function T(M,f,E){var N=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:v,key:N==null?null:N===A?A:""+N,children:M,containerInfo:f,implementation:E}}var D=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(M,f){if(M==="font")return"";if(typeof f=="string")return f==="use-credentials"?f:""}return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,fe.browser=function(M){return{$$typeof:m,_reason:M}},fe.createPortal=function(M,f){var E=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!f||f.nodeType!==1&&f.nodeType!==9&&f.nodeType!==11)throw Error(s(299));return T(M,f,null,E)},fe.flushSync=function(M){var f=D.T,E=o.p;try{if(D.T=null,o.p=2,M)return M()}finally{D.T=f,o.p=E,o.d.f()}},fe.preconnect=function(M,f){typeof M=="string"&&(f?(f=f.crossOrigin,f=typeof f=="string"?f==="use-credentials"?f:"":void 0):f=null,o.d.C(M,f))},fe.prefetchDNS=function(M){typeof M=="string"&&o.d.D(M)},fe.preinit=function(M,f){if(typeof M=="string"&&f&&typeof f.as=="string"){var E=f.as,N=g(E,f.crossOrigin),H=typeof f.integrity=="string"?f.integrity:void 0,w=typeof f.fetchPriority=="string"?f.fetchPriority:void 0;E==="style"?o.d.S(M,typeof f.precedence=="string"?f.precedence:void 0,{crossOrigin:N,integrity:H,fetchPriority:w}):E==="script"&&o.d.X(M,{crossOrigin:N,integrity:H,fetchPriority:w,nonce:typeof f.nonce=="string"?f.nonce:void 0})}},fe.preinitModule=function(M,f){if(typeof M=="string")if(typeof f=="object"&&f!==null){if(f.as==null||f.as==="script"){var E=g(f.as,f.crossOrigin);o.d.M(M,{crossOrigin:E,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0})}}else f==null&&o.d.M(M)},fe.preload=function(M,f){if(typeof M=="string"&&typeof f=="object"&&f!==null&&typeof f.as=="string"){var E=f.as,N=g(E,f.crossOrigin);o.d.L(M,E,{crossOrigin:N,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,type:typeof f.type=="string"?f.type:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0,referrerPolicy:typeof f.referrerPolicy=="string"?f.referrerPolicy:void 0,imageSrcSet:typeof f.imageSrcSet=="string"?f.imageSrcSet:void 0,imageSizes:typeof f.imageSizes=="string"?f.imageSizes:void 0,media:typeof f.media=="string"?f.media:void 0})}},fe.preloadModule=function(M,f){if(typeof M=="string")if(f){var E=g(f.as,f.crossOrigin);o.d.m(M,{as:typeof f.as=="string"&&f.as!=="script"?f.as:void 0,crossOrigin:E,integrity:typeof f.integrity=="string"?f.integrity:void 0,nonce:typeof f.nonce=="string"?f.nonce:void 0,fetchPriority:typeof f.fetchPriority=="string"?f.fetchPriority:void 0})}else o.d.m(M)},fe.requestFormReset=function(M){o.d.r(M)},fe.unstable_batchedUpdates=function(M,f){return M(f)},fe.useFormState=function(M,f,E){return D.H.useFormState(M,f,E)},fe.useFormStatus=function(){return D.H.useHostTransitionStatus()},fe.version="19.3.1",fe}var Id;function Y1(){if(Id)return nr.exports;Id=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(s){console.error(s)}}return p(),nr.exports=j1(),nr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $d;function q1(){if($d)return _n;$d=1;var p=L1(),s=yr(),r=Y1();function o(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)e+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function v(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function m(t){for(var e=t,l=e;l&&!l.alternate;)e=l,(e.flags&4098)!==0&&(t=e.return),l=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function A(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function T(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function D(t){if(m(t)!==t)throw Error(o(188))}function g(t){var e=t.alternate;if(!e){if(e=m(t),e===null)throw Error(o(188));return e!==t?null:t}for(var l=t,a=e;;){var i=l.return;if(i===null)break;var n=i.alternate;if(n===null){if(a=i.return,a!==null){l=a;continue}break}if(i.child===n.child){for(n=i.child;n;){if(n===l)return D(i),t;if(n===a)return D(i),e;n=n.sibling}throw Error(o(188))}if(l.return!==a.return)l=i,a=n;else{for(var u=!1,c=i.child;c;){if(c===l){u=!0,l=i,a=n;break}if(c===a){u=!0,a=i,l=n;break}c=c.sibling}if(!u){for(c=n.child;c;){if(c===l){u=!0,l=n,a=i;break}if(c===a){u=!0,a=n,l=i;break}c=c.sibling}if(!u)throw Error(o(189))}}if(l.alternate!==a)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?t:e}function M(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=M(t),e!==null)return e;t=t.sibling}return null}function f(t,e,l,a,i,n){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&l(t,a,i,n)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&f(t.child,e,l,a,i,n))return!0;t=t.sibling}return!1}function E(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function N(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function H(t){var e=[null,null],l=E(t);return l===null||w(e,t,l.child,{foundSelf:!1}),e}function w(t,e,l,a){for(;l!==null;){if(l===e)a.foundSelf=!0;else if(l.tag===5||l.tag===27||l.tag===6){if(a.foundSelf)return t[1]=l,!0;t[0]=l}else if((l.tag!==22||l.memoizedState===null)&&w(t,e,l.child,a))return!0;l=l.sibling}return!1}function j(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(o(559))}}var $=null,K=null;function st(t,e,l){return t===l?!0:t===e?($=t,!0):!1}function k(t,e,l){return t===l?(K=t,!1):t===e?(K!==null&&($=t),!0):!1}function Z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Y(t,e,l){for(var a=0,i=t;i;i=l(i))a++;i=0;for(var n=e;n;n=l(n))i++;for(;0<a-i;)t=l(t),a--;for(;0<i-a;)e=l(e),i--;for(;a--;){if(t===e||e!==null&&t===e.alternate)return t;t=l(t),e=l(e)}return null}var B=Object.assign,X=Symbol.for("react.element"),P=Symbol.for("react.transitional.element"),nt=Symbol.for("react.portal"),rt=Symbol.for("react.fragment"),vt=Symbol.for("react.strict_mode"),bt=Symbol.for("react.profiler"),Dt=Symbol.for("react.consumer"),xt=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),lt=Symbol.for("react.lazy"),Yt=Symbol.for("react.activity"),Zt=Symbol.for("react.legacy_hidden"),ll=Symbol.for("react.memo_cache_sentinel"),S=Symbol.for("react.view_transition"),G=Symbol.for("react.recoverable"),at=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=at&&t[at]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function At(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case rt:return"Fragment";case bt:return"Profiler";case vt:return"StrictMode";case F:return"Suspense";case W:return"SuspenseList";case Yt:return"Activity";case S:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case nt:return"Portal";case xt:return t.displayName||"Context";case Dt:return(t._context.displayName||"Context")+".Consumer";case L:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return e=t.displayName||null,e!==null?e:At(t.type)||"Memo";case lt:e=t._payload,t=t._init;try{return At(t(e))}catch{}}return null}var _t=Array.isArray,I=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gl={pending:!1,data:null,method:null,action:null},gs=[],Ba=-1;function al(t){return{current:t}}function ie(t){0>Ba||(t.current=gs[Ba],gs[Ba]=null,Ba--)}function Ht(t,e){Ba++,gs[Ba]=t.current,t.current=e}var il=al(null),Ui=al(null),Ol=al(null),Un=al(null);function Nn(t,e){switch(Ht(Ol,e),Ht(Ui,t),Ht(il,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?I0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=I0(e),t=$0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ie(il),Ht(il,t)}function Ga(){ie(il),ie(Ui),ie(Ol)}function Ss(t){var e=t.memoizedState;e!==null&&(Ci._currentValue=e.memoizedState,Ht(Un,t)),e=il.current;var l=$0(e,t.type);e!==l&&(Ht(Ui,t),Ht(il,l))}function Rn(t){Ui.current===t&&(ie(il),ie(Ui)),Un.current===t&&(ie(Un),Ci._currentValue=gl)}var Ms,gr;function Vl(t){if(Ms===void 0)try{throw Error()}catch(l){var e=l.stack.trim().match(/\n( *(at )?)/);Ms=e&&e[1]||"",gr=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ms+t+gr}var xs=!1;function bs(t,e){if(!t||xs)return"";xs=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(O,[])}catch(q){var x=q}Reflect.construct(t,[],O)}else{try{O.call()}catch(q){x=q}O=!1;try{var _=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),O=!0,new t}finally{O&&(_!==void 0?Object.defineProperty(t.prototype,"props",_):delete t.prototype.props)}}}else{try{throw Error()}catch(q){x=q}(O=t())&&typeof O.catch=="function"&&O.catch(function(){})}}catch(q){if(q&&x&&typeof q.stack=="string")return[q.stack,x.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=a.DetermineComponentFrameRoot(),u=n[0],c=n[1];if(u&&c){var h=u.split(`
`),C=c.split(`
`);for(i=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;i<C.length&&!C[i].includes("DetermineComponentFrameRoot");)i++;if(a===h.length||i===C.length)for(a=h.length-1,i=C.length-1;1<=a&&0<=i&&h[a]!==C[i];)i--;for(;1<=a&&0<=i;a--,i--)if(h[a]!==C[i]){if(a!==1||i!==1)do if(a--,i--,0>i||h[a]!==C[i]){var U=`
`+h[a].replace(" at new "," at ");return t.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",t.displayName)),U}while(1<=a&&0<=i);break}}}finally{xs=!1,Error.prepareStackTrace=l}return(l=t?t.displayName||t.name:"")?Vl(l):""}function Tv(t,e){switch(t.tag){case 26:case 27:case 5:return Vl(t.type);case 16:return Vl("Lazy");case 13:return t.child!==e&&e!==null?Vl("Suspense Fallback"):Vl("Suspense");case 19:return Vl("SuspenseList");case 0:case 15:return bs(t.type,!1);case 11:return bs(t.type.render,!1);case 1:return bs(t.type,!0);case 31:return Vl("Activity");case 30:return Vl("ViewTransition");default:return""}}function Sr(t){try{var e="",l=null;do e+=Tv(t,l),l=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ts=Object.prototype.hasOwnProperty,Cs=p.unstable_scheduleCallback,As=p.unstable_cancelCallback,Cv=p.unstable_shouldYield,Av=p.unstable_requestPaint,Ae=p.unstable_now,zv=p.unstable_getCurrentPriorityLevel,Mr=p.unstable_ImmediatePriority,xr=p.unstable_UserBlockingPriority,On=p.unstable_NormalPriority,_v=p.unstable_LowPriority,br=p.unstable_IdlePriority,Ev=p.log,wv=p.unstable_setDisableYieldValue,Ni=null,ze=null;function Bl(t){if(typeof Ev=="function"&&wv(t),ze&&typeof ze.setStrictMode=="function")try{ze.setStrictMode(Ni,t)}catch{}}var _e=Math.clz32?Math.clz32:Nv,Dv=Math.log,Uv=Math.LN2;function Nv(t){return t>>>=0,t===0?32:31-(Dv(t)/Uv|0)|0}var Vn=256,Bn=262144,Gn=4194304;function fa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Hn(t,e,l){var a=t.pendingLanes;if(a===0)return 0;var i=0,n=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~n,a!==0?i=fa(a):(u&=c,u!==0?i=fa(u):l||(l=c&~t,l!==0&&(i=fa(l))))):(c=a&~n,c!==0?i=fa(c):u!==0?i=fa(u):l||(l=a&~t,l!==0&&(i=fa(l)))),i===0?0:e!==0&&e!==i&&(e&n)===0&&(n=i&-i,l=e&-e,n>=l||n===32&&(l&4194048)!==0)?e:i}function Ri(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Tr(t,e){(e&8)!==0&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var a=31-_e(l),i=1<<a;e|=t[a],l&=~i}return e}function Rv(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cr(){var t=Gn;return Gn<<=1,(Gn&62914560)===0&&(Gn=4194304),t}function zs(t){for(var e=[],l=0;31>l;l++)e.push(t);return e}function Oi(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ov(t,e,l,a,i,n){var u=t.pendingLanes;t.pendingLanes=l,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=l,t.entangledLanes&=l,t.errorRecoveryDisabledLanes&=l,t.shellSuspendCounter=0;var c=t.entanglements,h=t.expirationTimes,C=t.hiddenUpdates;for(l=u&~l;0<l;){var U=31-_e(l),O=1<<U;c[U]=0,h[U]=-1;var x=C[U];if(x!==null)for(C[U]=null,U=0;U<x.length;U++){var _=x[U];_!==null&&(_.lane&=-536870913)}l&=~O}a!==0&&Ar(t,a,0),n!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=n&~(u&~e))}function Ar(t,e,l){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-_e(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|l&261930}function zr(t,e){var l=t.entangledLanes|=e;for(t=t.entanglements;l;){var a=31-_e(l),i=1<<a;i&e|t[a]&e&&(t[a]|=e),l&=~i}}function _r(t,e){var l=e&-e;return l=(l&42)!==0?1:_s(l),(l&(t.suspendedLanes|e))!==0?0:l}function _s(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Es(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Er(){var t=ot.p;return t!==0?t:(t=window.event,t===void 0?32:Bd(t.type))}function wr(t,e){var l=ot.p;try{return ot.p=t,e()}finally{ot.p=l}}var Sl=Math.random().toString(36).slice(2),ne="__reactFiber$"+Sl,ge="__reactProps$"+Sl,Ha="__reactContainer$"+Sl,Dr="__reactEvents$"+Sl,Vv="__reactListeners$"+Sl,Bv="__reactHandles$"+Sl,Ur="__reactResources$"+Sl,Vi="__reactMarker$"+Sl,Ln="__reactLoad$"+Sl;function jn(t){delete t[ne],delete t[ge],delete t[Vv],delete t[Bv]}function ha(t){var e;if(e=t[ne])return e;for(var l=t.parentNode;l;){if(e=l[Ha]||l[ne]){if(l=e.alternate,e.child!==null||l!==null&&l.child!==null)for(t=pd(t);t!==null;){if(l=t[ne])return l;t=pd(t)}return e}t=l,l=t.parentNode}return null}function La(t){if(t=t[ne]||t[Ha]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Bi(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(o(33))}function ja(t){var e=t[Ur];return e||(e=t[Ur]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function te(t){t[Vi]=!0}function Nr(t){t[Ln]=void 0}var Rr=new Set,Or={};function da(t,e){Ya(t,e),Ya(t+"Capture",e)}function Ya(t,e){for(Or[t]=e,t=0;t<e.length;t++)Rr.add(e[t])}var Gv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vr={},Br={};function Hv(t){return Ts.call(Br,t)?!0:Ts.call(Vr,t)?!1:Gv.test(t)?Br[t]=!0:(Vr[t]=!0,!1)}var zt=!1;function Gr(){var t=zt;return zt=!1,t}function Yn(t,e,l){if(Hv(e))if(l===null)t.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,l)}}function qn(t,e,l){if(l===null)t.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,l)}}function Ml(t,e,l,a){if(a===null)t.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(l);return}t.setAttributeNS(e,l,a)}}function Ee(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Hr(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Lv(t,e,l){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,n=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(u){l=""+u,n.call(this,u)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(u){l=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ws(t){if(!t._valueTracker){var e=Hr(t)?"checked":"value";t._valueTracker=Lv(t,e,""+t[e])}}function Lr(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var l=e.getValue(),a="";return t&&(a=Hr(t)?t.checked?"true":"false":t.value),t=a,t!==l?(e.setValue(t),!0):!1}var jv=/[\n"\\]/g;function Be(t){return t.replace(jv,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ds(t,e,l,a,i,n,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ee(e)):t.value!==""+Ee(e)&&(t.value=""+Ee(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?u==="number"&&t.value==e?Us(t,Ee(t.value)):Us(t,Ee(e)):l!=null?Us(t,Ee(l)):a!=null&&t.removeAttribute("value"),i==null&&n!=null&&(t.defaultChecked=!!n),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Ee(c):t.removeAttribute("name")}function jr(t,e,l,a,i,n,u,c){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(t.type=n),e!=null||l!=null){if(!(n!=="submit"&&n!=="reset"||e!=null)){ws(t);return}l=l!=null?""+Ee(l):"",e=e!=null?""+Ee(e):l,c||e===t.value||(t.value=e),t.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),ws(t)}function Us(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function qa(t,e,l,a){if(t=t.options,e){e={};for(var i=0;i<l.length;i++)e["$"+l[i]]=!0;for(l=0;l<t.length;l++)i=e.hasOwnProperty("$"+t[l].value),t[l].selected!==i&&(t[l].selected=i),i&&a&&(t[l].defaultSelected=!0)}else{for(l=""+Ee(l),e=null,i=0;i<t.length;i++){if(t[i].value===l){t[i].selected=!0,a&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Yr(t,e,l){if(e!=null&&(e=""+Ee(e),e!==t.value&&(t.value=e),l==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=l!=null?""+Ee(l):""}function qr(t,e,l,a){if(e==null){if(a!=null){if(l!=null)throw Error(o(92));if(_t(a)){if(1<a.length)throw Error(o(93));a=a[0]}l=a}l==null&&(l=""),e=l}l=Ee(e),t.defaultValue=l,a=t.textContent,a===l&&a!==""&&a!==null&&(t.value=a),ws(t)}function Xa(t,e){if(e){var l=t.firstChild;if(l&&l===t.lastChild&&l.nodeType===3){l.nodeValue=e;return}}t.textContent=e}var Yv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xr(t,e,l){var a=e.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,l):typeof l!="number"||l===0||Yv.has(e)?e==="float"?t.cssFloat=l:t[e]=(""+l).trim():t[e]=l+"px"}function Qr(t,e,l){if(e!=null&&typeof e!="object")throw Error(o(62));if(t=t.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",zt=!0);for(var i in e)a=e[i],e.hasOwnProperty(i)&&l[i]!==a&&(Xr(t,i,a),zt=!0)}else for(var n in e)e.hasOwnProperty(n)&&Xr(t,n,e[n])}function Ns(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xn(t){return Xv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function nl(){}var Rs=null;function Os(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qa=null,Za=null;function Zr(t){var e=La(t);if(e&&(t=e.stateNode)){var l=t[ge]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ds(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),e=l.name,l.type==="radio"&&e!=null){for(l=t;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Be(""+e)+'"][type="radio"]'),e=0;e<l.length;e++){var a=l[e];if(a!==t&&a.form===t.form){var i=a[ge]||null;if(!i)throw Error(o(90));Ds(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<l.length;e++)a=l[e],a.form===t.form&&Lr(a)}break t;case"textarea":Yr(t,l.value,l.defaultValue);break t;case"select":e=l.value,e!=null&&qa(t,!!l.multiple,e,!1)}}}var Vs=!1;function Fr(t,e,l){if(Vs)return t(e,l);Vs=!0;try{var a=t(e);return a}finally{if(Vs=!1,(Qa!==null||Za!==null)&&(Xu(),Qa&&(e=Qa,t=Za,Za=Qa=null,Zr(e),t)))for(e=0;e<t.length;e++)Zr(t[e])}}function Gi(t,e){var l=t.stateNode;if(l===null)return null;var a=l[ge]||null;if(a===null)return null;l=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(l&&typeof l!="function")throw Error(o(231,e,typeof l));return l}var xl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bs=!1;if(xl)try{var Hi={};Object.defineProperty(Hi,"passive",{get:function(){Bs=!0}}),window.addEventListener("test",Hi,Hi),window.removeEventListener("test",Hi,Hi)}catch{Bs=!1}var Gl=null,Gs=null,Qn=null;function Kr(){if(Qn)return Qn;var t,e=Gs,l=e.length,a,i="value"in Gl?Gl.value:Gl.textContent,n=i.length;for(t=0;t<l&&e[t]===i[t];t++);var u=l-t;for(a=1;a<=u&&e[l-a]===i[n-a];a++);return Qn=i.slice(t,1<a?1-a:void 0)}function Zn(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Fn(){return!0}function Jr(){return!1}function de(t){function e(l,a,i,n,u){this._reactName=l,this._targetInst=i,this.type=a,this.nativeEvent=n,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(l=t[c],this[c]=l?l(n):n[c]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?Fn:Jr,this.isPropagationStopped=Jr,this}return B(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Fn)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Fn)},persist:function(){},isPersistent:Fn}),e}var Hl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kn=de(Hl),Li=B({},Hl,{view:0,detail:0}),Qv=de(Li),Hs,Ls,ji,Jn=B({},Li,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ys,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ji&&(ji&&t.type==="mousemove"?(Hs=t.screenX-ji.screenX,Ls=t.screenY-ji.screenY):Ls=Hs=0,ji=t),Hs)},movementY:function(t){return"movementY"in t?t.movementY:Ls}}),Wr=de(Jn),Zv=B({},Jn,{dataTransfer:0}),Fv=de(Zv),Kv=B({},Li,{relatedTarget:0}),js=de(Kv),Jv=B({},Hl,{animationName:0,elapsedTime:0,pseudoElement:0}),Wv=de(Jv),kv=B({},Hl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Pv=de(kv),Iv=B({},Hl,{data:0}),kr=de(Iv),$v={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},em={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lm(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=em[t])?!!e[t]:!1}function Ys(){return lm}var am=B({},Li,{key:function(t){if(t.key){var e=$v[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Zn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?tm[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ys,charCode:function(t){return t.type==="keypress"?Zn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Zn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),im=de(am),nm=B({},Jn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pr=de(nm),um=B({},Hl,{submitter:0}),sm=de(um),om=B({},Li,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ys}),cm=de(om),rm=B({},Hl,{propertyName:0,elapsedTime:0,pseudoElement:0}),fm=de(rm),hm=B({},Jn,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dm=de(hm),vm=B({},Hl,{newState:0,oldState:0,source:0}),mm=de(vm),pm=[9,13,27,32],qs=xl&&"CompositionEvent"in window,Yi=null;xl&&"documentMode"in document&&(Yi=document.documentMode);var ym=xl&&"TextEvent"in window&&!Yi,Ir=xl&&(!qs||Yi&&8<Yi&&11>=Yi),$r=" ",tf=!1;function ef(t,e){switch(t){case"keyup":return pm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fa=!1;function gm(t,e){switch(t){case"compositionend":return lf(e);case"keypress":return e.which!==32?null:(tf=!0,$r);case"textInput":return t=e.data,t===$r&&tf?null:t;default:return null}}function Sm(t,e){if(Fa)return t==="compositionend"||!qs&&ef(t,e)?(t=Kr(),Qn=Gs=Gl=null,Fa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ir&&e.locale!=="ko"?null:e.data;default:return null}}var Mm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function af(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Mm[t.type]:e==="textarea"}function nf(t,e,l,a){Qa?Za?Za.push(a):Za=[a]:Qa=a,e=Wu(e,"onChange"),0<e.length&&(l=new Kn("onChange","change",null,l,a),t.push({event:l,listeners:e}))}var qi=null,Xi=null;function xm(t){F0(t,0)}function Wn(t){var e=Bi(t);if(Lr(e))return t}function uf(t,e){if(t==="change")return e}var sf=!1;if(xl){var Xs;if(xl){var Qs="oninput"in document;if(!Qs){var of=document.createElement("div");of.setAttribute("oninput","return;"),Qs=typeof of.oninput=="function"}Xs=Qs}else Xs=!1;sf=Xs&&(!document.documentMode||9<document.documentMode)}function cf(){qi&&(qi.detachEvent("onpropertychange",rf),Xi=qi=null)}function rf(t){if(t.propertyName==="value"&&Wn(Xi)){var e=[];nf(e,Xi,t,Os(t)),Fr(xm,e)}}function bm(t,e,l){t==="focusin"?(cf(),qi=e,Xi=l,qi.attachEvent("onpropertychange",rf)):t==="focusout"&&cf()}function Tm(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wn(Xi)}function Cm(t,e){if(t==="click")return Wn(e)}function Am(t,e){if(t==="input"||t==="change")return Wn(e)}function zm(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var we=typeof Object.is=="function"?Object.is:zm;function Qi(t,e){if(we(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var l=Object.keys(t),a=Object.keys(e);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var i=l[a];if(!Ts.call(e,i)||!we(t[i],e[i]))return!1}return!0}function Zs(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ff(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hf(t,e){var l=ff(t);t=0;for(var a;l;){if(l.nodeType===3){if(a=t+l.textContent.length,t<=e&&a>=e)return{node:l,offset:e-t};t=a}t:{for(;l;){if(l.nextSibling){l=l.nextSibling;break t}l=l.parentNode}l=void 0}l=ff(l)}}function df(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?df(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function vf(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Zs(t.document);e instanceof t.HTMLIFrameElement;){try{var l=typeof e.contentWindow.location.href=="string"}catch{l=!1}if(l)t=e.contentWindow;else break;e=Zs(t.document)}return e}function Fs(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var _m=xl&&"documentMode"in document&&11>=document.documentMode,Ka=null,Ks=null,Zi=null,Js=!1;function mf(t,e,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Js||Ka==null||Ka!==Zs(a)||(a=Ka,"selectionStart"in a&&Fs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Zi&&Qi(Zi,a)||(Zi=a,a=Wu(Ks,"onSelect"),0<a.length&&(e=new Kn("onSelect","select",null,e,l),t.push({event:e,listeners:a}),e.target=Ka)))}function va(t,e){var l={};return l[t.toLowerCase()]=e.toLowerCase(),l["Webkit"+t]="webkit"+e,l["Moz"+t]="moz"+e,l}var Ja={animationend:va("Animation","AnimationEnd"),animationiteration:va("Animation","AnimationIteration"),animationstart:va("Animation","AnimationStart"),transitionrun:va("Transition","TransitionRun"),transitionstart:va("Transition","TransitionStart"),transitioncancel:va("Transition","TransitionCancel"),transitionend:va("Transition","TransitionEnd")},Ws={},pf={};xl&&(pf=document.createElement("div").style,"AnimationEvent"in window||(delete Ja.animationend.animation,delete Ja.animationiteration.animation,delete Ja.animationstart.animation),"TransitionEvent"in window||delete Ja.transitionend.transition);function ma(t){if(Ws[t])return Ws[t];if(!Ja[t])return t;var e=Ja[t],l;for(l in e)if(e.hasOwnProperty(l)&&l in pf)return Ws[t]=e[l];return t}var yf=ma("animationend"),gf=ma("animationiteration"),Sf=ma("animationstart"),Em=ma("transitionrun"),wm=ma("transitionstart"),Dm=ma("transitioncancel"),Mf=ma("transitionend"),xf=new Map,ks="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ks.push("scrollEnd");function Je(t,e){xf.set(t,e),da(e,[t])}var Um=0;function bl(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ie.identifierPrefix;var l=Um++;return t="_"+t+"t_"+l.toString(32)+"_",e.autoName=t}function bf(t){if(t==null||typeof t=="string")return t;var e=null,l=vi;if(l!==null)for(var a=0;a<l.length;a++){var i=t[l[a]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Tl(t,e){return t=bf(t),e=bf(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var kn=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ge=[],Wa=0,Ps=0;function Pn(){for(var t=Wa,e=Ps=Wa=0;e<t;){var l=Ge[e];Ge[e++]=null;var a=Ge[e];Ge[e++]=null;var i=Ge[e];Ge[e++]=null;var n=Ge[e];if(Ge[e++]=null,a!==null&&i!==null){var u=a.pending;u===null?i.next=i:(i.next=u.next,u.next=i),a.pending=i}n!==0&&Tf(l,i,n)}}function In(t,e,l,a){Ge[Wa++]=t,Ge[Wa++]=e,Ge[Wa++]=l,Ge[Wa++]=a,Ps|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Is(t,e,l,a){return In(t,e,l,a),$n(t)}function pa(t,e){return In(t,null,null,e),$n(t)}function Tf(t,e,l){t.lanes|=l;var a=t.alternate;a!==null&&(a.lanes|=l);for(var i=!1,n=t.return;n!==null;)n.childLanes|=l,a=n.alternate,a!==null&&(a.childLanes|=l),n.tag===22&&(t=n.stateNode,t===null||t._visibility&1||(i=!0)),t=n,n=n.return;return t.tag===3?(n=t.stateNode,i&&e!==null&&(i=31-_e(l),t=n.hiddenUpdates,a=t[i],a===null?t[i]=[e]:a.push(e),e.lane=l|536870912),n):null}function $n(t){if(50<vn)throw vn=0,qu=null,Error(o(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ka={};function Nm(t,e,l,a){this.tag=t,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(t,e,l,a){return new Nm(t,e,l,a)}function $s(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Cl(t,e){var l=t.alternate;return l===null?(l=Se(t.tag,e,t.key,t.mode),l.elementType=t.elementType,l.type=t.type,l.stateNode=t.stateNode,l.alternate=t,t.alternate=l):(l.pendingProps=e,l.type=t.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=t.flags&1206910976,l.childLanes=t.childLanes,l.lanes=t.lanes,l.child=t.child,l.memoizedProps=t.memoizedProps,l.memoizedState=t.memoizedState,l.updateQueue=t.updateQueue,e=t.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},l.sibling=t.sibling,l.index=t.index,l.ref=t.ref,l.refCleanup=t.refCleanup,l}function Cf(t,e){t.flags&=1206910978;var l=t.alternate;return l===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=l.childLanes,t.lanes=l.lanes,t.child=l.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=l.memoizedProps,t.memoizedState=l.memoizedState,t.updateQueue=l.updateQueue,t.type=l.type,e=l.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function tu(t,e,l,a,i,n){var u=0;if(a=t,typeof a=="function")$s(a)&&(u=1);else if(typeof a=="string")u=u1(t,l,il.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case Yt:return t=Se(31,l,e,i),t.elementType=Yt,t.lanes=n,t;case rt:return ya(l.children,i,n,e);case vt:u=8,i|=24;break;case bt:return t=Se(12,l,e,i|2),t.elementType=bt,t.lanes=n,t;case F:return t=Se(13,l,e,i),t.elementType=F,t.lanes=n,t;case W:return t=Se(19,l,e,i),t.elementType=W,t.lanes=n,t;case Zt:case S:return t=i|32,t=Se(30,l,e,t),t.elementType=S,t.lanes=n,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case xt:u=10;break t;case Dt:u=9;break t;case L:u=11;break t;case tt:u=14;break t;case lt:u=16,a=null;break t}u=29,l=Error(o(130,t===null?"null":typeof t,"")),a=null}return e=Se(u,l,e,i),e.elementType=t,e.type=a,e.lanes=n,e}function ya(t,e,l,a){return t=Se(7,t,a,e),t.lanes=l,t}function to(t,e,l){return t=Se(6,t,null,e),t.lanes=l,t}function Af(t){var e=Se(18,null,null,0);return e.stateNode=t,e}function eo(t,e,l){return e=Se(4,t.children!==null?t.children:[],t.key,e),e.lanes=l,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var zf=new WeakMap;function He(t,e){if(typeof t=="object"&&t!==null){var l=zf.get(t);return l!==void 0?l:(e={value:t,source:e,stack:Sr(e)},zf.set(t,e),e)}return{value:t,source:e,stack:Sr(e)}}var Pa=[],Ia=0,eu=null,Fi=0,Le=[],je=0,Ll=null,ul=1,sl="";function Al(t,e){Pa[Ia++]=Fi,Pa[Ia++]=eu,eu=t,Fi=e}function _f(t,e,l){Le[je++]=ul,Le[je++]=sl,Le[je++]=Ll,Ll=t;var a=ul;t=sl;var i=32-_e(a)-1;a&=~(1<<i),l+=1;var n=32-_e(e)+i;if(30<n){var u=i-i%5;n=(a&(1<<u)-1).toString(32),a>>=u,i-=u,ul=1<<32-_e(e)+i|l<<i|a,sl=n+t}else ul=1<<n|l<<i|a,sl=t}function lu(t){t.return!==null&&(Al(t,1),_f(t,1,0))}function lo(t){for(;t===eu;)eu=Pa[--Ia],Pa[Ia]=null,Fi=Pa[--Ia],Pa[Ia]=null;for(;t===Ll;)Ll=Le[--je],Le[je]=null,sl=Le[--je],Le[je]=null,ul=Le[--je],Le[je]=null}function Ef(t,e){Le[je++]=ul,Le[je++]=sl,Le[je++]=Ll,ul=e.id,sl=e.overflow,Ll=t}var ee=null,Lt=null,mt=!1,jl=null,Ye=!1,ao=Error(o(519));function Yl(t){var e=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ki(He(e,t)),ao}function wf(t){var e=t.stateNode,l=t.type,a=t.memoizedProps;switch(e[ne]=t,e[ge]=a,l){case"dialog":yt("cancel",e),yt("close",e);break;case"iframe":case"object":case"embed":yt("load",e);break;case"video":case"audio":for(l=0;l<pn.length;l++)yt(pn[l],e);break;case"source":yt("error",e);break;case"img":case"image":case"link":yt("error",e),yt("load",e);break;case"details":yt("toggle",e);break;case"input":yt("invalid",e),jr(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":yt("invalid",e);break;case"textarea":yt("invalid",e),qr(e,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||e.textContent===""+l||a.suppressHydrationWarning===!0||k0(e.textContent,l)?(a.popover!=null&&(yt("beforetoggle",e),yt("toggle",e)),a.onScroll!=null&&yt("scroll",e),a.onScrollEnd!=null&&yt("scrollend",e),a.onClick!=null&&(e.onclick=nl),e=!0):e=!1,e||Yl(t,!0)}function au(t){for(ee=t.return;ee;)switch(ee.tag){case 5:case 31:case 13:Ye=!1;return;case 27:case 3:Ye=!0;return;default:ee=ee.return}}function $a(t){if(t!==ee)return!1;if(!mt)return au(t),mt=!0,!1;var e=t.tag,l;if((l=e!==3&&e!==27)&&((l=e===5)&&(l=t.type,l=!(l!=="form"&&l!=="button")||Oc(t.type,t.memoizedProps)),l=!l),l&&Lt&&Yl(t),au(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Lt=md(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Lt=md(t)}else e===27?(e=Lt,aa(t.type)?(t=Xc,Xc=null,Lt=t):Lt=e):Lt=ee?Xe(t.stateNode.nextSibling):null;return!0}function ga(){Lt=ee=null,mt=!1}function io(){var t=jl;return t!==null&&(be===null?be=t:be.push.apply(be,t),jl=null),t}function Ki(t){jl===null?jl=[t]:jl.push(t)}var no=al(null),Sa=null,zl=null;function ql(t,e,l){Ht(no,e._currentValue),e._currentValue=l}function _l(t){t._currentValue=no.current,ie(no)}function iu(t,e,l){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===l)break;t=t.return}}function uo(t,e,l,a){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var n=i.dependencies;if(n!==null){var u=i.child;n=n.firstContext;t:for(;n!==null;){var c=n;n=i;for(var h=0;h<e.length;h++)if(c.context===e[h]){n.lanes|=l,c=n.alternate,c!==null&&(c.lanes|=l),iu(n.return,l,t),a||(u=null);break t}n=c.next}}else if(i.tag===18){if(u=i.return,u===null)throw Error(o(341));u.lanes|=l,n=u.alternate,n!==null&&(n.lanes|=l),iu(u,l,t),u=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=l,u=i.alternate,u!==null&&(u.lanes|=l),iu(i.return,l,t),u=i.child,u=u!==null?u.sibling:null):u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===t){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}}function Ma(t,e,l,a){t=null;for(var i=e,n=!1;i!==null;){if(!n){if((i.flags&524288)!==0)n=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var u=i.alternate;if(u===null)throw Error(o(387));if(u=u.memoizedProps,u!==null){var c=i.type;we(i.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(i===Un.current){if(u=i.alternate,u===null)throw Error(o(387));u.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(Ci):t=[Ci])}i=i.return}return t!==null&&uo(e,t,l,a),e.flags|=262144,t!==null}function nu(t){for(t=t.firstContext;t!==null;){if(!we(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function xa(t){Sa=t,zl=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ue(t){return Df(Sa,t)}function uu(t,e){return Sa===null&&xa(t),Df(t,e)}function Df(t,e){var l=e._currentValue;if(e={context:e,memoizedValue:l,next:null},zl===null){if(t===null)throw Error(o(308));zl=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else zl=zl.next=e;return l}var Rm=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(l,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(l){return l()})}},Om=p.unstable_scheduleCallback,Vm=p.unstable_NormalPriority,Wt={$$typeof:xt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function so(){return{controller:new Rm,data:new Map,refCount:0}}function Ji(t){t.refCount--,t.refCount===0&&Om(Vm,function(){t.controller.abort()})}function Uf(t,e){if((t.pendingLanes&4194048)!==0){var l=t.transitionTypes;for(l===null&&(l=t.transitionTypes=[]),t=0;t<e.length;t++){var a=e[t];l.indexOf(a)===-1&&l.push(a)}}}var Wi=null;function Bm(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var ki=null,oo=0,ba=0,ti=null;function Gm(t,e){if(ki===null){var l=ki=[];oo=0,ba=Ac(),ti={status:"pending",value:void 0,then:function(a){l.push(a)}}}return oo++,e.then(Nf,Nf),e}function Nf(){if(--oo===0&&(Wi=null,ki!==null)){ti!==null&&(ti.status="fulfilled");var t=ki;ki=null,ba=0,ti=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Hm(t,e){var l=[],a={status:"pending",value:null,reason:null,then:function(i){l.push(i)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<l.length;i++)(0,l[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<l.length;i++)(0,l[i])(void 0)}),a}var Rf=I.S;I.S=function(t,e){if(A0=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Gm(t,e),Wi!==null)for(var l=gi;l!==null;)Uf(l,Wi),l=l.next;if(l=t.types,l!==null){for(var a=gi;a!==null;)Uf(a,l),a=a.next;if(ba!==0){a=Wi,a===null&&(a=Wi=[]);for(var i=0;i<l.length;i++){var n=l[i];a.indexOf(n)===-1&&a.push(n)}}}Rf!==null&&Rf(t,e)};var Ta=al(null);function co(){var t=Ta.current;return t!==null?t:Vt.pooledCache}function su(t,e){e===null?Ht(Ta,Ta.current):Ht(Ta,e.pool)}function Of(){var t=co();return t===null?null:{parent:Wt._currentValue,pool:t}}var ei=Error(o(460)),ro=Error(o(474)),ou=Error(o(542)),cu={then:function(){}};function Vf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Bf(t,e,l){switch(l=t[l],l===void 0?t.push(e):l!==e&&(e.then(nl,nl),e=l),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hf(t),t===void 0&&!("reason"in e)?Error(o(600)):t;default:if(typeof e.status=="string")e.then(nl,nl);else{if(t=Vt,t!==null&&100<t.shellSuspendCounter)throw Error(o(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Hf(t),t}throw Aa=e,ei}}function Ca(t){try{var e=t._init;return e(t._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Aa=l,ei):l}}var Aa=null;function Gf(){if(Aa===null)throw Error(o(459));var t=Aa;return Aa=null,t}function Hf(t){if(t===ei||t===ou)throw Error(o(483))}var li=null,Pi=0;function ru(t){var e=Pi;return Pi+=1,li===null&&(li=[]),Bf(li,t,e)}function Xl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function fu(t,e){throw e.$$typeof===X?Error(o(525)):(t=Object.prototype.toString.call(e),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Lf(t){function e(b,y){if(t){var z=b.deletions;z===null?(b.deletions=[y],b.flags|=16):z.push(y)}}function l(b,y){if(!t)return null;for(;y!==null;)e(b,y),y=y.sibling;return null}function a(b){for(var y=new Map;b!==null;)b.key===null?y.set(b.index,b):y.set(b.key,b),b=b.sibling;return y}function i(b,y){return b=Cl(b,y),b.index=0,b.sibling=null,b}function n(b,y,z){return b.index=z,t?(z=b.alternate,z!==null?(z=z.index,z<y?(b.flags|=2,y):z):(b.flags|=134217730,y)):(b.flags|=1048576,y)}function u(b){return t&&b.alternate===null&&(b.flags|=134217730),b}function c(b,y,z,R){return y===null||y.tag!==6?(y=to(z,b.mode,R),y.return=b,y):(y=i(y,z),y.return=b,y)}function h(b,y,z,R){var Q=z.type;return Q===rt?(b=U(b,y,z.props.children,R,z.key),Xl(b,z),b):y!==null&&(y.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===lt&&Ca(Q)===y.type)?(y=i(y,z.props),Xl(y,z),y.return=b,y):(y=tu(z.type,z.key,z.props,null,b.mode,R),Xl(y,z),y.return=b,y)}function C(b,y,z,R){return y===null||y.tag!==4||y.stateNode.containerInfo!==z.containerInfo||y.stateNode.implementation!==z.implementation?(y=eo(z,b.mode,R),y.return=b,y):(y=i(y,z.children||[]),y.return=b,y)}function U(b,y,z,R,Q){return y===null||y.tag!==7?(y=ya(z,b.mode,R,Q),y.return=b,y):(y=i(y,z),y.return=b,y)}function O(b,y,z){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=to(""+y,b.mode,z),y.return=b,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case P:return z=tu(y.type,y.key,y.props,null,b.mode,z),Xl(z,y),z.return=b,z;case nt:return y=eo(y,b.mode,z),y.return=b,y;case lt:return y=Ca(y),O(b,y,z)}if(_t(y)||it(y))return y=ya(y,b.mode,z,null),y.return=b,y;if(typeof y.then=="function")return O(b,ru(y),z);if(y.$$typeof===xt)return O(b,uu(b,y),z);fu(b,y)}return null}function x(b,y,z,R){var Q=y!==null?y.key:null;if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return Q!==null?null:c(b,y,""+z,R);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case P:return z.key===Q?h(b,y,z,R):null;case nt:return z.key===Q?C(b,y,z,R):null;case lt:return z=Ca(z),x(b,y,z,R)}if(_t(z)||it(z))return Q!==null?null:U(b,y,z,R,null);if(typeof z.then=="function")return x(b,y,ru(z),R);if(z.$$typeof===xt)return x(b,y,uu(b,z),R);fu(b,z)}return null}function _(b,y,z,R,Q){if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return b=b.get(z)||null,c(y,b,""+R,Q);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case P:return b=b.get(R.key===null?z:R.key)||null,h(y,b,R,Q);case nt:return b=b.get(R.key===null?z:R.key)||null,C(y,b,R,Q);case lt:return R=Ca(R),_(b,y,z,R,Q)}if(_t(R)||it(R))return b=b.get(z)||null,U(y,b,R,Q,null);if(typeof R.then=="function")return _(b,y,z,ru(R),Q);if(R.$$typeof===xt)return _(b,y,z,uu(y,R),Q);fu(y,R)}return null}function q(b,y,z,R){for(var Q=null,Mt=null,et=y,ut=y=0,It=null;et!==null&&ut<z.length;ut++){et.index>ut?(It=et,et=null):It=et.sibling;var Tt=x(b,et,z[ut],R);if(Tt===null){et===null&&(et=It);break}t&&et&&Tt.alternate===null&&e(b,et),y=n(Tt,y,ut),Mt===null?Q=Tt:Mt.sibling=Tt,Mt=Tt,et=It}if(ut===z.length)return l(b,et),mt&&Al(b,ut),Q;if(et===null){for(;ut<z.length;ut++)et=O(b,z[ut],R),et!==null&&(y=n(et,y,ut),Mt===null?Q=et:Mt.sibling=et,Mt=et);return mt&&Al(b,ut),Q}for(et=a(et);ut<z.length;ut++)It=_(et,b,ut,z[ut],R),It!==null&&(t&&(Tt=It.alternate,Tt!==null&&et.delete(Tt.key===null?ut:Tt.key)),y=n(It,y,ut),Mt===null?Q=It:Mt.sibling=It,Mt=It);return t&&et.forEach(function(oa){return e(b,oa)}),mt&&Al(b,ut),Q}function J(b,y,z,R){if(z==null)throw Error(o(151));for(var Q=null,Mt=null,et=y,ut=y=0,It=null,Tt=z.next();et!==null&&!Tt.done;ut++,Tt=z.next()){et.index>ut?(It=et,et=null):It=et.sibling;var oa=x(b,et,Tt.value,R);if(oa===null){et===null&&(et=It);break}t&&et&&oa.alternate===null&&e(b,et),y=n(oa,y,ut),Mt===null?Q=oa:Mt.sibling=oa,Mt=oa,et=It}if(Tt.done)return l(b,et),mt&&Al(b,ut),Q;if(et===null){for(;!Tt.done;ut++,Tt=z.next())Tt=O(b,Tt.value,R),Tt!==null&&(y=n(Tt,y,ut),Mt===null?Q=Tt:Mt.sibling=Tt,Mt=Tt);return mt&&Al(b,ut),Q}for(et=a(et);!Tt.done;ut++,Tt=z.next())Tt=_(et,b,ut,Tt.value,R),Tt!==null&&(t&&(It=Tt.alternate,It!==null&&et.delete(It.key===null?ut:It.key)),y=n(Tt,y,ut),Mt===null?Q=Tt:Mt.sibling=Tt,Mt=Tt);return t&&et.forEach(function(g1){return e(b,g1)}),mt&&Al(b,ut),Q}function dt(b,y,z,R){if(typeof z=="object"&&z!==null&&z.type===rt&&z.key===null&&z.props.ref===void 0&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case P:t:{for(var Q=z.key;y!==null;){if(y.key===Q){if(Q=z.type,Q===rt){if(y.tag===7){l(b,y.sibling),R=i(y,z.props.children),Xl(R,z),R.return=b,b=R;break t}}else if(y.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===lt&&Ca(Q)===y.type){l(b,y.sibling),R=i(y,z.props),Xl(R,z),R.return=b,b=R;break t}l(b,y);break}else e(b,y);y=y.sibling}z.type===rt?(R=ya(z.props.children,b.mode,R,z.key),Xl(R,z),R.return=b,b=R):(R=tu(z.type,z.key,z.props,null,b.mode,R),Xl(R,z),R.return=b,b=R)}return u(b);case nt:t:{for(Q=z.key;y!==null;){if(y.key===Q)if(y.tag===4&&y.stateNode.containerInfo===z.containerInfo&&y.stateNode.implementation===z.implementation){l(b,y.sibling),R=i(y,z.children||[]),R.return=b,b=R;break t}else{l(b,y);break}else e(b,y);y=y.sibling}R=eo(z,b.mode,R),R.return=b,b=R}return u(b);case lt:return z=Ca(z),dt(b,y,z,R)}if(_t(z))return q(b,y,z,R);if(it(z)){if(Q=it(z),typeof Q!="function")throw Error(o(150));return z=Q.call(z),J(b,y,z,R)}if(typeof z.then=="function")return dt(b,y,ru(z),R);if(z.$$typeof===xt)return dt(b,y,uu(b,z),R);fu(b,z)}return typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint"?(z=""+z,y!==null&&y.tag===6?(l(b,y.sibling),R=i(y,z),R.return=b,b=R):(l(b,y),R=to(z,b.mode,R),R.return=b,b=R),u(b)):l(b,y)}return function(b,y,z,R){try{Pi=0;var Q=dt(b,y,z,R);return li=null,Q}catch(et){if(et===ei||et===ou)throw et;var Mt=Se(29,et,null,b.mode);return Mt.lanes=R,Mt.return=b,Mt}finally{}}}var za=Lf(!0),jf=Lf(!1),Ql=!1;function fo(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ho(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Zl(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fl(t,e,l){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(Et&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=$n(t),Tf(t,null,l),e}return In(t,a,e,l),$n(t)}function Ii(t,e,l){if(e=e.updateQueue,e!==null&&(e=e.shared,(l&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,l|=a,e.lanes=l,zr(t,l)}}function vo(t,e){var l=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var i=null,n=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};n===null?i=n=u:n=n.next=u,l=l.next}while(l!==null);n===null?i=n=e:n=n.next=e}else i=n=e;l={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:n,shared:a.shared,callbacks:a.callbacks},t.updateQueue=l;return}t=l.lastBaseUpdate,t===null?l.firstBaseUpdate=e:t.next=e,l.lastBaseUpdate=e}var mo=!1;function $i(){if(mo){var t=ti;if(t!==null)throw t}}function tn(t,e,l,a){mo=!1;var i=t.updateQueue;Ql=!1;var n=i.firstBaseUpdate,u=i.lastBaseUpdate,c=i.shared.pending;if(c!==null){i.shared.pending=null;var h=c,C=h.next;h.next=null,u===null?n=C:u.next=C,u=h;var U=t.alternate;U!==null&&(U=U.updateQueue,c=U.lastBaseUpdate,c!==u&&(c===null?U.firstBaseUpdate=C:c.next=C,U.lastBaseUpdate=h))}if(n!==null){var O=i.baseState;u=0,U=C=h=null,c=n;do{var x=c.lane&-536870913,_=x!==c.lane;if(_?(St&x)===x:(a&x)===x){x!==0&&x===ba&&(mo=!0),U!==null&&(U=U.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var q=t,J=c;x=e;var dt=l;switch(J.tag){case 1:if(q=J.payload,typeof q=="function"){O=q.call(dt,O,x);break t}O=q;break t;case 3:q.flags=q.flags&-65537|128;case 0:if(q=J.payload,x=typeof q=="function"?q.call(dt,O,x):q,x==null)break t;O=B({},O,x);break t;case 2:Ql=!0}}x=c.callback,x!==null&&(t.flags|=64,_&&(t.flags|=8192),_=i.callbacks,_===null?i.callbacks=[x]:_.push(x))}else _={lane:x,tag:c.tag,payload:c.payload,callback:c.callback,next:null},U===null?(C=U=_,h=O):U=U.next=_,u|=x;if(c=c.next,c===null){if(c=i.shared.pending,c===null)break;_=c,c=_.next,_.next=null,i.lastBaseUpdate=_,i.shared.pending=null}}while(!0);U===null&&(h=O),i.baseState=h,i.firstBaseUpdate=C,i.lastBaseUpdate=U,n===null&&(i.shared.lanes=0),$l|=u,t.lanes=u,t.memoizedState=O}}function Yf(t,e){if(typeof t!="function")throw Error(o(191,t));t.call(e)}function qf(t,e){var l=t.callbacks;if(l!==null)for(t.callbacks=null,t=0;t<l.length;t++)Yf(l[t],e)}var Kl=al(null),hu=al(0);function Xf(t,e){t=Nl,Ht(hu,t),Ht(Kl,e),Nl=t|e.baseLanes}function po(){Ht(hu,Nl),Ht(Kl,Kl.current)}function yo(){Nl=hu.current,ie(Kl),ie(hu)}var se=al(null),he=null;function Jl(t){var e=t.alternate;Ht(oe,oe.current&1),Ht(se,t),he===null&&(e===null||Kl.current!==null||e.memoizedState!==null)&&(he=t)}function go(t){Ht(oe,oe.current),Ht(se,t),he===null&&(he=t)}function Qf(t){t.tag===22?(Ht(oe,oe.current),Ht(se,t),he===null&&(he=t)):Wl()}function Wl(){Ht(oe,oe.current),Ht(se,se.current)}function De(t){ie(se),he===t&&(he=null),ie(oe)}var oe=al(0);function en(t,e){Ht(se,se.current),Ht(oe,e)}function So(t){ie(oe),ie(se),he===t&&(he=null)}function du(t){for(var e=t;e!==null;){if(e.tag===13){var l=e.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Yc(l)||qc(l)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var El=0,ht=null,Ot=null,kt=null,vu=!1,ai=!1,_a=!1,mu=0,ln=0,ii=null,Lm=0;function Ft(){throw Error(o(321))}function Mo(t,e){if(e===null)return!1;for(var l=0;l<e.length&&l<t.length;l++)if(!we(t[l],e[l]))return!1;return!0}function xo(t,e,l,a,i,n){return El=n,ht=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,I.H=t===null||t.memoizedState===null?_h:Eh,_a=!1,n=l(a,i),_a=!1,ai&&(n=Ff(e,l,a,i)),Zf(t),n}function Zf(t){I.H=bu;var e=Ot!==null&&Ot.next!==null;if(El=0,kt=Ot=ht=null,vu=!1,ln=0,ii=null,e)throw Error(o(300));t===null||Pt||(t=t.dependencies,t!==null&&nu(t)&&(Pt=!0))}function Ff(t,e,l,a){ht=t;var i=0;do{if(ai&&(ii=null),ln=0,ai=!1,25<=i)throw Error(o(301));if(i+=1,kt=Ot=null,t.updateQueue!=null){var n=t.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}I.H=Km,n=e(l,a)}while(ai);return n}function jm(){var t=I.H,e=t.useState()[0];return e=typeof e.then=="function"?an(e):e,t=t.useState()[0],(Ot!==null?Ot.memoizedState:null)!==t&&(ht.flags|=1024),e}function bo(){var t=mu!==0;return mu=0,t}function To(t,e,l){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~l}function Co(t){if(vu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}vu=!1}El=0,kt=Ot=ht=null,ai=!1,ln=mu=0,ii=null}function ve(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return kt===null?ht.memoizedState=kt=t:kt=kt.next=t,kt}function Jt(){if(Ot===null){var t=ht.alternate;t=t!==null?t.memoizedState:null}else t=Ot.next;var e=kt===null?ht.memoizedState:kt.next;if(e!==null)kt=e,Ot=t;else{if(t===null)throw ht.alternate===null?Error(o(467)):Error(o(310));Ot=t,t={memoizedState:Ot.memoizedState,baseState:Ot.baseState,baseQueue:Ot.baseQueue,queue:Ot.queue,next:null},kt===null?ht.memoizedState=kt=t:kt=kt.next=t}return kt}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function an(t){var e=ln;return ln+=1,ii===null&&(ii=[]),t=Bf(ii,t,e),e=ht,(kt===null?e.memoizedState:kt.next)===null&&(e=e.alternate,I.H=e===null||e.memoizedState===null?_h:Eh),t}function yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return an(t);if(t.$$typeof===G)return;if(t.$$typeof===xt)return ue(t)}throw Error(o(438,String(t)))}function Ao(t){var e=null,l=ht.updateQueue;if(l!==null&&(e=l.memoCache),e==null){var a=ht.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),l===null&&(l=pu(),ht.updateQueue=l),l.memoCache=e,l=e.data[e.index],l===void 0)for(l=e.data[e.index]=Array(t),a=0;a<t;a++)l[a]=ll;return e.index++,l}function wl(t,e){return typeof e=="function"?e(t):e}function gu(t){var e=Jt();return zo(e,Ot,t)}function zo(t,e,l){var a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=l;var i=t.baseQueue,n=a.pending;if(n!==null){if(i!==null){var u=i.next;i.next=n.next,n.next=u}e.baseQueue=i=n,a.pending=null}if(n=t.baseState,i===null)t.memoizedState=n;else{e=i.next;var c=u=null,h=null,C=e,U=!1;do{var O=C.lane&-536870913;if(O!==C.lane?(St&O)===O:(El&O)===O){var x=C.revertLane;if(x===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),O===ba&&(U=!0);else if((El&x)===x){C=C.next,x===ba&&(U=!0);continue}else O={lane:0,revertLane:C.revertLane,gesture:null,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},h===null?(c=h=O,u=n):h=h.next=O,ht.lanes|=x,$l|=x;O=C.action,_a&&l(n,O),n=C.hasEagerState?C.eagerState:l(n,O)}else x={lane:O,revertLane:C.revertLane,gesture:C.gesture,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null},h===null?(c=h=x,u=n):h=h.next=x,ht.lanes|=O,$l|=O;C=C.next}while(C!==null&&C!==e);if(h===null?u=n:h.next=c,!we(n,t.memoizedState)&&(Pt=!0,U&&(l=ti,l!==null)))throw l;t.memoizedState=n,t.baseState=u,t.baseQueue=h,a.lastRenderedState=n}return i===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function _o(t){var e=Jt(),l=e.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=t;var a=l.dispatch,i=l.pending,n=e.memoizedState;if(i!==null){l.pending=null;var u=i=i.next;do n=t(n,u.action),u=u.next;while(u!==i);we(n,e.memoizedState)||(Pt=!0),e.memoizedState=n,e.baseQueue===null&&(e.baseState=n),l.lastRenderedState=n}return[n,a]}function Kf(t,e,l){var a=ht,i=Jt(),n=mt;if(n){if(l===void 0)throw Error(o(407));l=l()}else l=e();var u=!we((Ot||i).memoizedState,l);if(u&&(i.memoizedState=l,Pt=!0),i=i.queue,Do(kf.bind(null,a,i,t),[t]),t=i.getSnapshot!==e||u||kt!==null&&(kt.memoizedState.tag&1)!==0,ni(t?9:8,{destroy:void 0},Wf.bind(null,a,i,l,e),null),t){if(a.flags|=2048,Vt===null)throw Error(o(349));n||(El&127)!==0||Jf(a,e,l)}return l}function Jf(t,e,l){t.flags|=16384,t={getSnapshot:e,value:l},e=ht.updateQueue,e===null?(e=pu(),ht.updateQueue=e,e.stores=[t]):(l=e.stores,l===null?e.stores=[t]:l.push(t))}function Wf(t,e,l,a){e.value=l,e.getSnapshot=a,Pf(e)&&If(t)}function kf(t,e,l){return l(function(){Pf(e)&&If(t)})}function Pf(t){var e=t.getSnapshot;t=t.value;try{var l=e();return!we(t,l)}catch{return!0}}function If(t){var e=pa(t,2);e!==null&&Te(e,t,2)}function Eo(t){var e=ve();if(typeof t=="function"){var l=t;if(t=l(),_a){Bl(!0);try{l()}finally{Bl(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:t},e}function $f(t,e,l,a){return t.baseState=l,zo(t,Ot,typeof a=="function"?a:wl)}function Ym(t,e,l,a,i){if(xu(t))throw Error(o(485));if(t=e.action,t!==null){var n={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){n.listeners.push(u)}};I.T!==null?l(!0):n.isTransition=!1,a(n),l=e.pending,l===null?(n.next=e.pending=n,th(e,n)):(n.next=l.next,e.pending=l.next=n)}}function th(t,e){var l=e.action,a=e.payload,i=t.state;if(e.isTransition){var n=I.T,u={};u.types=n!==null?n.types:null,I.T=u;try{var c=l(i,a),h=I.S;h!==null&&h(u,c),eh(t,e,c)}catch(C){wo(t,e,C)}finally{n!==null&&u.types!==null&&(n.types=u.types),I.T=n}}else try{n=l(i,a),eh(t,e,n)}catch(C){wo(t,e,C)}}function eh(t,e,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){lh(t,e,a)},function(a){return wo(t,e,a)}):lh(t,e,l)}function lh(t,e,l){e.status="fulfilled",e.value=l,ah(e),t.state=l,e=t.pending,e!==null&&(l=e.next,l===e?t.pending=null:(l=l.next,e.next=l,th(t,l)))}function wo(t,e,l){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=l,ah(e),e=e.next;while(e!==a)}t.action=null}function ah(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ih(t,e){return e}function nh(t,e){if(mt){var l=Vt.formState;if(l!==null){t:{var a=ht;if(mt){if(Lt){e:{for(var i=Lt,n=Ye;i.nodeType!==8;){if(!n){i=null;break e}if(i=Xe(i.nextSibling),i===null){i=null;break e}}n=i.data,i=n==="F!"||n==="F"?i:null}if(i){Lt=Xe(i.nextSibling),a=i.data==="F!";break t}}Yl(a)}a=!1}a&&(e=l[0])}}return l=ve(),l.memoizedState=l.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ih,lastRenderedState:e},l.queue=a,l=Ch.bind(null,ht,a),a.dispatch=l,a=Eo(!1),n=Vo.bind(null,ht,!1,a.queue),a=ve(),i={state:e,dispatch:null,action:t,pending:null},a.queue=i,l=Ym.bind(null,ht,i,n,l),i.dispatch=l,a.memoizedState=t,[e,l,!1]}function uh(t){var e=Jt();return sh(e,Ot,t)}function sh(t,e,l){if(e=zo(t,e,ih)[0],t=gu(wl)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=an(e)}catch(u){throw u===ei?ou:u}else a=e;e=Jt();var i=e.queue,n=i.dispatch;return l!==e.memoizedState&&(ht.flags|=2048,ni(9,{destroy:void 0},qm.bind(null,i,l),null)),[a,n,t]}function qm(t,e){t.action=e}function oh(t){var e=Jt(),l=Ot;if(l!==null)return sh(e,l,t);Jt(),e=e.memoizedState,l=Jt();var a=l.queue.dispatch;return l.memoizedState=t,[e,a,!1]}function ni(t,e,l,a){return t={tag:t,create:l,deps:a,inst:e,next:null},e=ht.updateQueue,e===null&&(e=pu(),ht.updateQueue=e),l=e.lastEffect,l===null?e.lastEffect=t.next=t:(a=l.next,l.next=t,t.next=a,e.lastEffect=t),t}function ch(){return Jt().memoizedState}function Su(t,e,l,a){var i=ve();ht.flags|=t,i.memoizedState=ni(1|e,{destroy:void 0},l,a===void 0?null:a)}function Mu(t,e,l,a){var i=Jt();a=a===void 0?null:a;var n=i.memoizedState.inst;Ot!==null&&a!==null&&Mo(a,Ot.memoizedState.deps)?i.memoizedState=ni(e,n,l,a):(ht.flags|=t,i.memoizedState=ni(1|e,n,l,a))}function rh(t,e){Su(8390656,8,t,e)}function Do(t,e){Mu(2048,8,t,e)}function Xm(t){ht.flags|=4;var e=ht.updateQueue;if(e===null)e=pu(),ht.updateQueue=e,e.events=[t];else{var l=e.events;l===null?e.events=[t]:l.push(t)}}function fh(t){var e=Jt().memoizedState;return Xm({ref:e,nextImpl:t}),function(){if((Et&2)!==0)throw Error(o(440));return e.impl.apply(void 0,arguments)}}function hh(t,e){return Mu(4,2,t,e)}function dh(t,e){return Mu(4,4,t,e)}function vh(t,e){if(typeof e=="function"){t=t();var l=e(t);return function(){typeof l=="function"?l():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function mh(t,e,l){l=l!=null?l.concat([t]):null,Mu(4,4,vh.bind(null,e,t),l)}function Uo(){}function ph(t,e){var l=Jt();e=e===void 0?null:e;var a=l.memoizedState;return e!==null&&Mo(e,a[1])?a[0]:(l.memoizedState=[t,e],t)}function yh(t,e){var l=Jt();e=e===void 0?null:e;var a=l.memoizedState;if(e!==null&&Mo(e,a[1]))return a[0];if(a=t(),_a){Bl(!0);try{t()}finally{Bl(!1)}}return l.memoizedState=[a,e],a}function No(t,e,l){return l===void 0||(El&1073741824)!==0&&(St&261930)===0?t.memoizedState=e:(t.memoizedState=l,t=_0(),ht.lanes|=t,$l|=t,l)}function gh(t,e,l,a){return we(l,e)?l:Kl.current!==null?(t=No(t,l,a),we(t,e)||(Pt=!0),t):(El&106)===0||(El&1073741824)!==0&&(St&261930)===0?(Pt=!0,t.memoizedState=l):(t=_0(),ht.lanes|=t,$l|=t,e)}function Sh(t,e,l,a,i){var n=ot.p;ot.p=n!==0&&8>n?n:8;var u=I.T,c={};c.types=u!==null?u.types:null,I.T=c,Vo(t,!1,e,l);try{var h=i(),C=I.S;if(C!==null&&C(c,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var U=Hm(h,a);nn(t,e,U,Oe(t))}else nn(t,e,a,Oe(t))}catch(O){nn(t,e,{then:function(){},status:"rejected",reason:O},Oe())}finally{ot.p=n,u!==null&&c.types!==null&&(u.types=c.types),I.T=u}}function Qm(){}function Ro(t,e,l,a){if(t.tag!==5)throw Error(o(476));var i=Mh(t).queue;Sh(t,i,e,gl,l===null?Qm:function(){return xh(t),l(a)})}function Mh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:gl,baseState:gl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:gl},next:null};var l={};return e.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wl,lastRenderedState:l},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function xh(t){var e=Mh(t);e.next===null&&(e=t.alternate.memoizedState),nn(t,e.next.queue,{},Oe())}function Oo(){return ue(Ci)}function bh(){return Jt().memoizedState}function Th(){return Jt().memoizedState}function Zm(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var l=Oe();t=Zl(l);var a=Fl(e,t,l);a!==null&&(Te(a,e,l),Ii(a,e,l)),e={cache:so()},t.payload=e;return}e=e.return}}function Fm(t,e,l){var a=Oe();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},xu(t)?Ah(e,l):(l=Is(t,e,l,a),l!==null&&(Te(l,t,a),zh(l,e,a)))}function Ch(t,e,l){var a=Oe();nn(t,e,l,a)}function nn(t,e,l,a){var i={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(xu(t))Ah(e,i);else{var n=t.alternate;if(t.lanes===0&&(n===null||n.lanes===0)&&(n=e.lastRenderedReducer,n!==null))try{var u=e.lastRenderedState,c=n(u,l);if(i.hasEagerState=!0,i.eagerState=c,we(c,u))return In(t,e,i,0),Vt===null&&Pn(),!1}catch{}finally{}if(l=Is(t,e,i,a),l!==null)return Te(l,t,a),zh(l,e,a),!0}return!1}function Vo(t,e,l,a){if(a={lane:2,revertLane:Ac(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xu(t)){if(e)throw Error(o(479))}else e=Is(t,l,a,2),e!==null&&Te(e,t,2)}function xu(t){var e=t.alternate;return t===ht||e!==null&&e===ht}function Ah(t,e){ai=vu=!0;var l=t.pending;l===null?e.next=e:(e.next=l.next,l.next=e),t.pending=e}function zh(t,e,l){if((l&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,l|=a,e.lanes=l,zr(t,l)}}var bu={readContext:ue,use:yu,useCallback:Ft,useContext:Ft,useEffect:Ft,useImperativeHandle:Ft,useLayoutEffect:Ft,useInsertionEffect:Ft,useMemo:Ft,useReducer:Ft,useRef:Ft,useState:Ft,useDebugValue:Ft,useDeferredValue:Ft,useTransition:Ft,useSyncExternalStore:Ft,useId:Ft,useHostTransitionStatus:Ft,useFormState:Ft,useActionState:Ft,useOptimistic:Ft,useMemoCache:Ft,useCacheRefresh:Ft,useEffectEvent:Ft},_h={readContext:ue,use:yu,useCallback:function(t,e){return ve().memoizedState=[t,e===void 0?null:e],t},useContext:ue,useEffect:rh,useImperativeHandle:function(t,e,l){l=l!=null?l.concat([t]):null,Su(4194308,4,vh.bind(null,e,t),l)},useLayoutEffect:function(t,e){return Su(4194308,4,t,e)},useInsertionEffect:function(t,e){Su(4,2,t,e)},useMemo:function(t,e){var l=ve();e=e===void 0?null:e;var a=t();if(_a){Bl(!0);try{t()}finally{Bl(!1)}}return l.memoizedState=[a,e],a},useReducer:function(t,e,l){var a=ve();if(l!==void 0){var i=l(e);if(_a){Bl(!0);try{l(e)}finally{Bl(!1)}}}else i=e;return a.memoizedState=a.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=Fm.bind(null,ht,t),[a.memoizedState,t]},useRef:function(t){var e=ve();return t={current:t},e.memoizedState=t},useState:function(t){t=Eo(t);var e=t.queue,l=Ch.bind(null,ht,e);return e.dispatch=l,[t.memoizedState,l]},useDebugValue:Uo,useDeferredValue:function(t,e){var l=ve();return No(l,t,e)},useTransition:function(){var t=Eo(!1);return t=Sh.bind(null,ht,t.queue,!0,!1),ve().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,l){var a=ht,i=ve();if(mt){if(l===void 0)throw Error(o(407));l=l()}else{if(l=e(),Vt===null)throw Error(o(349));(St&127)!==0||Jf(a,e,l)}i.memoizedState=l;var n={value:l,getSnapshot:e};return i.queue=n,rh(kf.bind(null,a,n,t),[t]),a.flags|=2048,ni(9,{destroy:void 0},Wf.bind(null,a,n,l,e),null),l},useId:function(){var t=ve(),e=Vt.identifierPrefix;if(mt){var l=sl,a=ul;l=(a&~(1<<32-_e(a)-1)).toString(32)+l,e="_"+e+"R_"+l,l=mu++,0<l&&(e+="H"+l.toString(32)),e+="_"}else l=Lm++,e="_"+e+"r_"+l.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Oo,useFormState:nh,useActionState:nh,useOptimistic:function(t){var e=ve();e.memoizedState=e.baseState=t;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=l,e=Vo.bind(null,ht,!0,l),l.dispatch=e,[t,e]},useMemoCache:Ao,useCacheRefresh:function(){return ve().memoizedState=Zm.bind(null,ht)},useEffectEvent:function(t){var e=ve(),l={impl:t};return e.memoizedState=l,function(){if((Et&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}},Eh={readContext:ue,use:yu,useCallback:ph,useContext:ue,useEffect:Do,useImperativeHandle:mh,useInsertionEffect:hh,useLayoutEffect:dh,useMemo:yh,useReducer:gu,useRef:ch,useState:function(){return gu(wl)},useDebugValue:Uo,useDeferredValue:function(t,e){var l=Jt();return gh(l,Ot.memoizedState,t,e)},useTransition:function(){var t=gu(wl)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:an(t),e]},useSyncExternalStore:Kf,useId:bh,useHostTransitionStatus:Oo,useFormState:uh,useActionState:uh,useOptimistic:function(t,e){var l=Jt();return $f(l,Ot,t,e)},useMemoCache:Ao,useCacheRefresh:Th,useEffectEvent:fh},Km={readContext:ue,use:yu,useCallback:ph,useContext:ue,useEffect:Do,useImperativeHandle:mh,useInsertionEffect:hh,useLayoutEffect:dh,useMemo:yh,useReducer:_o,useRef:ch,useState:function(){return _o(wl)},useDebugValue:Uo,useDeferredValue:function(t,e){var l=Jt();return Ot===null?No(l,t,e):gh(l,Ot.memoizedState,t,e)},useTransition:function(){var t=_o(wl)[0],e=Jt().memoizedState;return[typeof t=="boolean"?t:an(t),e]},useSyncExternalStore:Kf,useId:bh,useHostTransitionStatus:Oo,useFormState:oh,useActionState:oh,useOptimistic:function(t,e){var l=Jt();return Ot!==null?$f(l,Ot,t,e):(l.baseState=t,[t,l.queue.dispatch])},useMemoCache:Ao,useCacheRefresh:Th,useEffectEvent:fh};function Bo(t,e,l,a){e=t.memoizedState,l=l(a,e),l=l==null?e:B({},e,l),t.memoizedState=l,t.lanes===0&&(t.updateQueue.baseState=l)}var Go={enqueueSetState:function(t,e,l){t=t._reactInternals;var a=Oe(),i=Zl(a);i.payload=e,l!=null&&(i.callback=l),e=Fl(t,i,a),e!==null&&(Te(e,t,a),Ii(e,t,a))},enqueueReplaceState:function(t,e,l){t=t._reactInternals;var a=Oe(),i=Zl(a);i.tag=1,i.payload=e,l!=null&&(i.callback=l),e=Fl(t,i,a),e!==null&&(Te(e,t,a),Ii(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var l=Oe(),a=Zl(l);a.tag=2,e!=null&&(a.callback=e),e=Fl(t,a,l),e!==null&&(Te(e,t,l),Ii(e,t,l))}};function wh(t,e,l,a,i,n,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,n,u):e.prototype&&e.prototype.isPureReactComponent?!Qi(l,a)||!Qi(i,n):!0}function Dh(t,e,l,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(l,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(l,a),e.state!==t&&Go.enqueueReplaceState(e,e.state,null)}function Ea(t,e){var l=e;if("ref"in e){l={};for(var a in e)a!=="ref"&&(l[a]=e[a])}if(t=t.defaultProps){l===e&&(l=B({},l));for(var i in t)l[i]===void 0&&(l[i]=t[i])}return l}function Uh(t){kn(t)}function Nh(t){console.error(t)}function Rh(t){kn(t)}function Tu(t,e){try{var l=t.onUncaughtError;l(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Oh(t,e,l){try{var a=t.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ho(t,e,l){return l=Zl(l),l.tag=3,l.payload={element:null},l.callback=function(){Tu(t,e)},l}function Vh(t){return t=Zl(t),t.tag=3,t}function Bh(t,e,l,a){var i=l.type.getDerivedStateFromError;if(typeof i=="function"){var n=a.value;t.payload=function(){return i(n)},t.callback=function(){Oh(e,l,a)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){Oh(e,l,a),typeof i!="function"&&(ta===null?ta=new Set([this]):ta.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function Jm(t,e,l,a,i){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=l.alternate,e!==null&&Ma(e,l,i,!0),l=se.current,l!==null){switch(l.tag){case 31:case 13:case 19:return he===null?Qu():l.alternate===null&&Kt===0&&(Kt=3),l.flags&=-257,l.flags|=65536,l.lanes=i,a===cu?l.flags|=16384:(e=l.updateQueue,e===null?l.updateQueue=new Set([a]):e.add(a),bc(t,a,i)),!1;case 22:return l.flags|=65536,a===cu?l.flags|=16384:(e=l.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=e):(l=e.retryQueue,l===null?e.retryQueue=new Set([a]):l.add(a)),bc(t,a,i)),!1}throw Error(o(435,l.tag))}return bc(t,a,i),Qu(),!1}if(mt)return e=se.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==ao&&(t=Error(o(422),{cause:a}),Ki(He(t,l)))):(a!==ao&&(e=Error(o(423),{cause:a}),Ki(He(e,l))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,a=He(a,l),i=Ho(t.stateNode,a,i),vo(t,i),Kt!==4&&(Kt=2)),!1;var n=Error(o(520),{cause:a});if(n=He(n,l),dn===null?dn=[n]:dn.push(n),Kt!==4&&(Kt=2),e===null)return!0;a=He(a,l),l=e;do{switch(l.tag){case 3:return l.flags|=65536,t=i&-i,l.lanes|=t,t=Ho(l.stateNode,a,t),vo(l,t),!1;case 1:if(e=l.type,n=l.stateNode,(l.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(ta===null||!ta.has(n))))return l.flags|=65536,i&=-i,l.lanes|=i,i=Vh(i),Bh(i,t,l,a),vo(l,i),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}var Lo=Error(o(461)),Pt=!1;function $t(t,e,l,a){e.child=t===null?jf(e,null,l,a):za(e,t.child,l,a)}function Gh(t,e,l,a,i){l=l.render;var n=e.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return xa(e),a=xo(t,e,l,u,n,i),c=bo(),t!==null&&!Pt?(To(t,e,i),Dl(t,e,i)):(mt&&c&&lu(e),e.flags|=1,$t(t,e,a,i),e.child)}function Hh(t,e,l,a,i){if(t===null){var n=l.type;return typeof n=="function"&&!$s(n)&&n.defaultProps===void 0&&l.compare===null?(e.tag=15,e.type=n,Lh(t,e,n,a,i)):(t=tu(l.type,null,a,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(n=t.child,!Ko(t,i)){var u=n.memoizedProps;if(l=l.compare,l=l!==null?l:Qi,l(u,a)&&t.ref===e.ref)return Dl(t,e,i)}return e.flags|=1,t=Cl(n,a),t.ref=e.ref,t.return=e,e.child=t}function Lh(t,e,l,a,i){if(t!==null){var n=t.memoizedProps;if(Qi(n,a)&&t.ref===e.ref)if(Pt=!1,e.pendingProps=a=n,Ko(t,i))(t.flags&131072)!==0&&(Pt=!0);else return e.lanes=t.lanes,Dl(t,e,i)}return jo(t,e,l,a,i)}function jh(t,e,l,a){var i=a.children,n=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(n=n!==null?n.baseLanes|l:l,t!==null){for(a=e.child=t.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~n}else a=0,e.child=null;return Yh(t,e,n,l,a)}if((l&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&su(e,n!==null?n.cachePool:null),n!==null?Xf(e,n):po(),Qf(e);else return a=e.lanes=536870912,Yh(t,e,n!==null?n.baseLanes|l:l,l,a)}else n!==null?(su(e,n.cachePool),Xf(e,n),Wl(),e.memoizedState=null):(t!==null&&su(e,null),po(),Wl());return $t(t,e,i,l),e.child}function un(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Yh(t,e,l,a,i){var n=co();return n=n===null?null:{parent:Wt._currentValue,pool:n},e.memoizedState={baseLanes:l,cachePool:n},t!==null&&su(e,null),po(),Qf(e),t!==null&&Ma(t,e,a,!0),e.childLanes=i,null}function Cu(t,e){return e=Au({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function qh(t,e,l){return za(e,t.child,null,l),t=Cu(e,e.pendingProps),t.flags|=2,De(e),e.memoizedState=null,t}function Wm(t,e,l){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(mt){if(a.mode==="hidden")return t=Cu(e,a),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},un(null,t);if(go(e),(t=Lt)?(t=vd(t,Ye),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ll!==null?{id:ul,overflow:sl}:null,retryLane:536870912,hydrationErrors:null},l=Af(t),l.return=e,e.child=l,ee=e,Lt=null)):t=null,t===null)throw Yl(e);return e.lanes=536870912,null}return Cu(e,a)}var n=t.memoizedState;if(n!==null){var u=n.dehydrated;if(go(e),i)if(e.flags&256)e.flags&=-257,e=qh(t,e,l);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(o(558));else if(Pt||Ma(t,e,l,!1),i=(l&t.childLanes)!==0,Pt||i){if(Kl.current===null){if(a=Vt,a!==null&&(u=_r(a,l),u!==0&&u!==n.retryLane))throw n.retryLane=u,pa(t,u),Te(a,t,u),Lo;Qu()}e=qh(t,e,l)}else t=n.treeContext,Lt=Xe(u.nextSibling),ee=e,mt=!0,jl=null,Ye=!1,t!==null&&Ef(e,t),e=Cu(e,a),e.flags|=134221824;return e}return t=Cl(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ui(t,e){var l=e.ref;if(l===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(o(284));(t===null||t.ref!==l)&&(e.flags|=4194816)}}function jo(t,e,l,a,i){return xa(e),l=xo(t,e,l,a,void 0,i),a=bo(),t!==null&&!Pt?(To(t,e,i),Dl(t,e,i)):(mt&&a&&lu(e),e.flags|=1,$t(t,e,l,i),e.child)}function Xh(t,e,l,a,i,n){return xa(e),e.updateQueue=null,l=Ff(e,a,l,i),Zf(t),a=bo(),t!==null&&!Pt?(To(t,e,n),Dl(t,e,n)):(mt&&a&&lu(e),e.flags|=1,$t(t,e,l,n),e.child)}function Qh(t,e,l,a,i){if(xa(e),e.stateNode===null){var n=ka,u=l.contextType;typeof u=="object"&&u!==null&&(n=ue(u)),n=new l(a,n),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Go,e.stateNode=n,n._reactInternals=e,n=e.stateNode,n.props=a,n.state=e.memoizedState,n.refs={},fo(e),u=l.contextType,n.context=typeof u=="object"&&u!==null?ue(u):ka,n.state=e.memoizedState,u=l.getDerivedStateFromProps,typeof u=="function"&&(Bo(e,l,u,a),n.state=e.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(u=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),u!==n.state&&Go.enqueueReplaceState(n,n.state,null),tn(e,a,n,i),$i(),n.state=e.memoizedState),typeof n.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){n=e.stateNode;var c=e.memoizedProps,h=Ea(l,c);n.props=h;var C=n.context,U=l.contextType;u=ka,typeof U=="object"&&U!==null&&(u=ue(U));var O=l.getDerivedStateFromProps;U=typeof O=="function"||typeof n.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,U||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c||C!==u)&&Dh(e,n,a,u),Ql=!1;var x=e.memoizedState;n.state=x,tn(e,a,n,i),$i(),C=e.memoizedState,c||x!==C||Ql?(typeof O=="function"&&(Bo(e,l,O,a),C=e.memoizedState),(h=Ql||wh(e,l,h,a,x,C,u))?(U||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(e.flags|=4194308)):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=C),n.props=a,n.state=C,n.context=u,a=h):(typeof n.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{n=e.stateNode,ho(t,e),u=e.memoizedProps,U=Ea(l,u),n.props=U,O=e.pendingProps,x=n.context,C=l.contextType,h=ka,typeof C=="object"&&C!==null&&(h=ue(C)),c=l.getDerivedStateFromProps,(C=typeof c=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(u!==O||x!==h)&&Dh(e,n,a,h),Ql=!1,x=e.memoizedState,n.state=x,tn(e,a,n,i),$i();var _=e.memoizedState;u!==O||x!==_||Ql||t!==null&&t.dependencies!==null&&nu(t.dependencies)?(typeof c=="function"&&(Bo(e,l,c,a),_=e.memoizedState),(U=Ql||wh(e,l,U,a,x,_,h)||t!==null&&t.dependencies!==null&&nu(t.dependencies))?(C||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(a,_,h),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(a,_,h)),typeof n.componentDidUpdate=="function"&&(e.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof n.componentDidUpdate!="function"||u===t.memoizedProps&&x===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&x===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=_),n.props=a,n.state=_,n.context=h,a=U):(typeof n.componentDidUpdate!="function"||u===t.memoizedProps&&x===t.memoizedState||(e.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&x===t.memoizedState||(e.flags|=1024),a=!1)}return n=a,ui(t,e),a=(e.flags&128)!==0,n||a?(n=e.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:n.render(),e.flags|=1,t!==null&&a?(e.child=za(e,t.child,null,i),e.child=za(e,null,l,i)):$t(t,e,l,i),e.memoizedState=n.state,t=e.child):t=Dl(t,e,i),t}function Zh(t,e,l,a){return ga(),e.flags|=256,$t(t,e,l,a),e.child}var Yo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qo(t){return{baseLanes:t,cachePool:Of()}}function Xo(t,e,l){return t=t!==null?t.childLanes&~l:0,e&&(t|=Re),t}function Fh(t,e,l){var a=e.pendingProps,i=!1,n=(e.flags&128)!==0,u;if((u=n)||(u=t!==null&&t.memoizedState===null?!1:(oe.current&2)!==0),u&&(i=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(mt){if(i?Jl(e):Wl(),(t=Lt)?(t=vd(t,Ye),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ll!==null?{id:ul,overflow:sl}:null,retryLane:536870912,hydrationErrors:null},l=Af(t),l.return=e,e.child=l,ee=e,Lt=null)):t=null,t===null)throw Yl(e);return qc(t)?e.lanes=32:e.lanes=536870912,null}return n=a.children,a=a.fallback,i?(Wl(),i=e.mode,n=Au({mode:"hidden",children:n},i),a=ya(a,i,l,null),n.return=e,a.return=e,n.sibling=a,e.child=n,a=e.child,a.memoizedState=qo(l),a.childLanes=Xo(t,u,l),e.memoizedState=Yo,un(null,a)):(Jl(e),Qo(e,n))}var c=t.memoizedState;if(c!==null){var h=c.dehydrated;if(h!==null)return km(t,e,n,u,a,h,c,l)}return i?(Wl(),i=a.fallback,n=e.mode,c=t.child,h=c.sibling,a=Cl(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,h!==null?i=Cl(h,i):(i=ya(i,n,l,null),i.flags|=2),i.return=e,a.return=e,a.sibling=i,e.child=a,un(null,a),a=e.child,i=t.child.memoizedState,i===null?i=qo(l):(n=i.cachePool,n!==null?(c=Wt._currentValue,n=n.parent!==c?{parent:c,pool:c}:n):n=Of(),i={baseLanes:i.baseLanes|l,cachePool:n}),a.memoizedState=i,a.childLanes=Xo(t,u,l),e.memoizedState=Yo,un(t.child,a)):(Jl(e),l=t.child,t=l.sibling,l=Cl(l,{mode:"visible",children:a.children}),l.return=e,l.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=l,e.memoizedState=null,l)}function Qo(t,e){return e=Au({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Au(t,e){return t=Se(22,t,null,e),t.lanes=0,t}function zu(t,e,l){return za(e,t.child,null,l),t=Qo(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function km(t,e,l,a,i,n,u,c){if(l)return e.flags&256?(Jl(e),e.flags&=-257,zu(t,e,c)):e.memoizedState!==null?(Wl(),e.child=t.child,e.flags|=128,null):(Wl(),n=i.fallback,u=e.mode,i=Au({mode:"visible",children:i.children},u),n=ya(n,u,c,null),n.flags|=2,i.return=e,n.return=e,i.sibling=n,e.child=i,za(e,t.child,null,c),i=e.child,i.memoizedState=qo(c),i.childLanes=Xo(t,a,c),e.memoizedState=Yo,un(null,i));if(Jl(e),qc(n)){if(a=n.nextSibling&&n.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(i=Error(o(419)),i.stack="",i.digest=a,Ki({value:i,source:null,stack:null})),zu(t,e,c)}if(Pt||Ma(t,e,c,!1),a=(c&t.childLanes)!==0,Pt||a){if(Kl.current!==null)return zu(t,e,c);if(a=Vt,a!==null&&(i=_r(a,c),i!==0&&i!==u.retryLane))throw u.retryLane=i,pa(t,i),Te(a,t,i),Lo;return Yc(n)||Qu(),zu(t,e,c)}return Yc(n)?(e.flags|=192,e.child=t.child,null):(t=u.treeContext,Lt=Xe(n.nextSibling),ee=e,mt=!0,jl=null,Ye=!1,t!==null&&Ef(e,t),e=Qo(e,i.children),e.flags|=134221824,e)}function Kh(t,e,l){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),iu(t.return,e,l)}function Jh(t){for(var e=null;t!==null;){var l=t.alternate;l!==null&&du(l)===null&&(e=t),t=t.sibling}return e}function _u(t,e,l,a,i,n){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:i,treeForkCount:n}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=l,u.tailMode=i,u.treeForkCount=n)}function Zo(t){var e=t.child;for(t.child=null;e!==null;){var l=e.sibling;e.sibling=t.child,t.child=e,e=l}}function Fo(t,e,l){var a=e.pendingProps,i=a.revealOrder,n=a.tail;a=a.children;var u=oe.current;if(e.flags&128)return en(e,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,en(e,u),i==="backwards"&&t!==null?(Zo(t),$t(t,e,a,l),Zo(t)):$t(t,e,a,l),a=mt?Fi:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kh(t,l,e);else if(t.tag===19)Kh(t,l,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":l=Jh(e.child),l===null?(i=e.child,e.child=null):(i=l.sibling,l.sibling=null,Zo(e)),_u(e,!0,i,null,n,a);break;case"unstable_legacy-backwards":for(l=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&du(t)===null){e.child=i;break}t=i.sibling,i.sibling=l,l=i,i=t}_u(e,!0,l,null,n,a);break;case"together":_u(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:l=Jh(e.child),l===null?(i=e.child,e.child=null):(i=l.sibling,l.sibling=null),_u(e,!1,i,l,n,a)}return e.child}function Wh(t,e,l){var a=e.pendingProps;return ql(e,e.type,a.value),$t(t,e,a.children,l),e.child}function Dl(t,e,l){if(t!==null&&(e.dependencies=t.dependencies),$l|=e.lanes,(l&e.childLanes)===0)if(t!==null){if(Ma(t,e,l,!1),(l&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(o(153));if(e.child!==null){for(t=e.child,l=Cl(t,t.pendingProps),e.child=l,l.return=e;t.sibling!==null;)t=t.sibling,l=l.sibling=Cl(t,t.pendingProps),l.return=e;l.sibling=null}return e.child}function Ko(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&nu(t)))}function Pm(t,e,l){switch(e.tag){case 3:Nn(e,e.stateNode.containerInfo),ql(e,Wt,t.memoizedState.cache),ga();break;case 27:case 5:Ss(e);break;case 4:Nn(e,e.stateNode.containerInfo);break;case 10:ql(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,go(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Jl(e),e.flags|=128,null;a=Ma(t,e,l,!1);var i=e.child.childLanes;return a||(l&i)!==0?Fh(t,e,l):(Jl(e),t=Dl(t,e,l),t!==null?t.sibling:null)}Jl(e);break;case 19:if(e.flags&128)return Fo(t,e,l);if(i=(t.flags&128)!==0,a=(l&e.childLanes)!==0,a||(Ma(t,e,l,!1),a=(l&e.childLanes)!==0),i){if(a)return Fo(t,e,l);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),en(e,oe.current),a)break;return null;case 22:return e.lanes=0,jh(t,e,l,e.pendingProps);case 24:ql(e,Wt,t.memoizedState.cache)}return Dl(t,e,l)}function kh(t,e,l){if(t!==null)if(t.memoizedProps!==e.pendingProps)Pt=!0;else{if(!Ko(t,l)&&(e.flags&128)===0)return Pt=!1,Pm(t,e,l);Pt=(t.flags&131072)!==0}else Pt=!1,mt&&(e.flags&1048576)!==0&&_f(e,Fi,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=Ca(e.elementType),e.type=t,typeof t=="function")$s(t)?(a=Ea(t,a),e.tag=1,e=Qh(null,e,t,a,l)):(e.tag=0,e=jo(null,e,t,a,l));else{if(t!=null){var i=t.$$typeof;if(i===L){e.tag=11,e=Gh(null,e,t,a,l);break t}else if(i===tt){e.tag=14,e=Hh(null,e,t,a,l);break t}else if(i===xt){e.tag=10,e.type=t,e=Wh(null,e,l);break t}}throw e=At(t)||t,Error(o(306,e,""))}}return e;case 0:return jo(t,e,e.type,e.pendingProps,l);case 1:return a=e.type,i=Ea(a,e.pendingProps),Qh(t,e,a,i,l);case 3:t:{if(Nn(e,e.stateNode.containerInfo),t===null)throw Error(o(387));a=e.pendingProps;var n=e.memoizedState;i=n.element,ho(t,e),tn(e,a,null,l);var u=e.memoizedState;if(a=u.cache,ql(e,Wt,a),a!==n.cache&&uo(e,[Wt],l,!0),$i(),a=u.element,n.isDehydrated)if(n={element:a,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=n,e.memoizedState=n,e.flags&256){e=Zh(t,e,a,l);break t}else if(a!==i){i=He(Error(o(424)),e),Ki(i),e=Zh(t,e,a,l);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Lt=Xe(t.firstChild),ee=e,mt=!0,jl=null,Ye=!0,l=jf(e,null,a,l),e.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling}else{if(ga(),a===i){e=Dl(t,e,l);break t}$t(t,e,a,l)}e=e.child}return e;case 26:return ui(t,e),t===null?(l=xd(e.type,null,e.pendingProps,null))?e.memoizedState=l:mt||(e.stateNode=td(e.type,e.pendingProps,Ol.current,e)):e.memoizedState=xd(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Ss(e),t===null&&mt&&(a=e.stateNode=yd(e.type,e.pendingProps,Ol.current),ee=e,Ye=!0,i=Lt,aa(e.type)?(Xc=i,Lt=Xe(a.firstChild)):Lt=i),$t(t,e,e.pendingProps.children,l),ui(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&mt&&((i=a=Lt)&&(a=Zp(a,e.type,e.pendingProps,Ye),a!==null?(e.stateNode=a,ee=e,Lt=Xe(a.firstChild),Ye=!1,i=!0):i=!1),i||Yl(e)),Ss(e),i=e.type,n=e.pendingProps,u=t!==null?t.memoizedProps:null,a=n.children,Oc(i,n)?a=null:u!==null&&Oc(i,u)&&(e.flags|=32),e.memoizedState!==null&&(i=xo(t,e,jm,null,null,l),Ci._currentValue=i),ui(t,e),$t(t,e,a,l),e.child;case 6:return t===null&&mt&&((t=l=Lt)&&(l=Fp(l,e.pendingProps,Ye),l!==null?(e.stateNode=l,ee=e,Lt=null,t=!0):t=!1),t||Yl(e)),null;case 13:return Fh(t,e,l);case 4:return Nn(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=za(e,null,a,l):$t(t,e,a,l),e.child;case 11:return Gh(t,e,e.type,e.pendingProps,l);case 7:return a=e.pendingProps,ui(t,e),$t(t,e,a,l),e.child;case 8:return $t(t,e,e.pendingProps.children,l),e.child;case 12:return $t(t,e,e.pendingProps.children,l),e.child;case 10:return Wh(t,e,l);case 9:return i=e.type._context,a=e.pendingProps.children,xa(e),i=ue(i),a=a(i),e.flags|=1,$t(t,e,a,l),e.child;case 14:return Hh(t,e,e.type,e.pendingProps,l);case 15:return Lh(t,e,e.type,e.pendingProps,l);case 19:return Fo(t,e,l);case 31:return Wm(t,e,l);case 22:return jh(t,e,l,e.pendingProps);case 24:return xa(e),a=ue(Wt),t===null?(i=co(),i===null&&(i=Vt,n=so(),i.pooledCache=n,n.refCount++,n!==null&&(i.pooledCacheLanes|=l),i=n),e.memoizedState={parent:a,cache:i},fo(e),ql(e,Wt,i)):((t.lanes&l)!==0&&(ho(t,e),tn(e,null,null,l),$i()),i=t.memoizedState,n=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ql(e,Wt,a)):(a=n.cache,ql(e,Wt,a),a!==i.cache&&uo(e,[Wt],l,!0))),$t(t,e,e.pendingProps.children,l),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=t===null?18882560:18874368:mt&&lu(e),t!==null&&t.memoizedProps.name!==a.name?e.flags|=4194816:ui(t,e),$t(t,e,a.children,l),e.child;case 29:throw e.pendingProps}throw Error(o(156,e.tag))}function Ul(t){t.flags|=4}function Jo(t,e,l,a,i){var n;if((n=(t.mode&32)!==0)&&(n=l===null?Ad(e,a):Ad(e,a)&&(a.src!==l.src||a.srcSet!==l.srcSet)),n){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(U0())t.flags|=8192;else throw Aa=cu,ro}else t.flags&=-16777217}function Ph(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!zd(e))if(U0())t.flags|=8192;else throw Aa=cu,ro}function Eu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Cr():536870912,t.lanes|=e,fi|=e)}function sn(t,e){if(!mt)switch(t.tailMode){case"visible":break;case"collapsed":for(var l=t.tail,a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(e=t.tail,l=null;e!==null;)e.alternate!==null&&(l=e),e=e.sibling;l===null?t.tail=null:l.sibling=null}}function jt(t){var e=t.alternate!==null&&t.alternate.child===t.child,l=0,a=0;if(e)for(var i=t.child;i!==null;)l|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)l|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=a,t.childLanes=l,e}function Im(t,e,l){var a=e.pendingProps;switch(lo(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(e),null;case 1:return jt(e),null;case 3:return l=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),_l(Wt),Ga(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&($a(e)?Ul(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,io())),jt(e),null;case 26:var i=e.type,n=e.memoizedState;return t===null?(Ul(e),n!==null?(jt(e),Ph(e,n)):(jt(e),Jo(e,i,null,a,l))):n?n!==t.memoizedState?(Ul(e),jt(e),Ph(e,n)):(jt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&Ul(e),jt(e),Jo(e,i,t,a,l)),null;case 27:if(Rn(e),l=Ol.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Ul(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return jt(e),e.subtreeFlags&=-33554433,null}t=il.current,$a(e)?wf(e):(t=yd(i,a,l),e.stateNode=t,Ul(e))}return jt(e),e.subtreeFlags&=-33554433,null;case 5:if(Rn(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Ul(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return jt(e),e.subtreeFlags&=-33554433,null}if(n=il.current,$a(e))wf(e);else{var u=gn(Ol.current);switch(n){case 1:n=u.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:n=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":n=u.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":n=u.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":n=u.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?n.multiple=!0:a.size&&(n.size=a.size);break;default:n=typeof a.is=="string"?u.createElement(i,{is:a.is}):u.createElement(i)}}n[ne]=e,n[ge]=a;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)n.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=n;t:switch(re(n,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&Ul(e)}}return jt(e),e.subtreeFlags&=-33554433,Jo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,l),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&Ul(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(o(166));if(t=Ol.current,$a(e)){if(t=e.stateNode,l=e.memoizedProps,a=null,i=ee,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}t[ne]=e,t=!!(t.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||k0(t.nodeValue,l)),t||Yl(e,!0)}else t=gn(t).createTextNode(a),t[ne]=e,e.stateNode=t}return jt(e),null;case 31:if(l=e.memoizedState,t===null||t.memoizedState!==null){if(a=$a(e),l!==null){if(t===null){if(!a)throw Error(o(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(557));t[ne]=e}else ga(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;jt(e),t=!1}else l=io(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),t=!0;if(!t)return e.flags&256?(De(e),e):(De(e),null);if((e.flags&128)!==0)throw Error(o(558))}return jt(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=$a(e),a!==null&&a.dehydrated!==null){if(t===null){if(!i)throw Error(o(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(o(317));i[ne]=e}else ga(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;jt(e),i=!1}else i=io(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(De(e),e):(De(e),null)}return De(e),(e.flags&128)!==0?(e.lanes=l,e):(l=a!==null,t=t!==null&&t.memoizedState!==null,l&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==i&&(a.flags|=2048)),l!==t&&l&&(e.child.flags|=8192),Eu(e,e.updateQueue),jt(e),null);case 4:return Ga(),t===null&&wc(e.stateNode.containerInfo),e.flags|=67108864,jt(e),null;case 10:return _l(e.type),jt(e),null;case 19:if(So(e),a=e.memoizedState,a===null)return jt(e),null;if(i=(e.flags&128)!==0,n=a.rendering,n===null)if(i)sn(a,!1);else{if(Kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(n=du(t),n!==null){for(e.flags|=128,sn(a,!1),t=n.updateQueue,e.updateQueue=t,Eu(e,t),e.subtreeFlags=0,t=l,l=e.child;l!==null;)Cf(l,t),l=l.sibling;return en(e,oe.current&1|2),mt&&Al(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&Ae()>ju&&(e.flags|=128,i=!0,sn(a,!1),e.lanes=4194304)}else{if(!i)if(t=du(n),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Eu(e,t),sn(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!n.alternate&&!mt)return jt(e),null}else 2*Ae()-a.renderingStartTime>ju&&l!==536870912&&(e.flags|=128,i=!0,sn(a,!1),e.lanes=4194304);a.isBackwards?(n.sibling=e.child,e.child=n):(t=a.last,t!==null?t.sibling=n:e.child=n,a.last=n)}if(a.tail!==null){t=a.tail;t:{for(l=t;l!==null;){if(l.alternate!==null){l=!1;break t}l=l.sibling}l=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ae(),t.sibling=null,n=oe.current,n=i?n&1|2:n&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!l||mt?en(e,n):(l=n,Ht(se,e),Ht(oe,l),he===null&&(he=e)),mt&&Al(e,a.treeForkCount),t}return jt(e),null;case 22:case 23:return De(e),yo(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(l&536870912)!==0&&(e.flags&128)===0&&(jt(e),e.subtreeFlags&6&&(e.flags|=8192)):jt(e),l=e.updateQueue,l!==null&&Eu(e,l.retryQueue),l=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==l&&(e.flags|=2048),t!==null&&ie(Ta),null;case 24:return l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),_l(Wt),jt(e),null;case 25:return null;case 30:return e.flags|=33554432,jt(e),null}throw Error(o(156,e.tag))}function $m(t,e){switch(lo(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _l(Wt),Ga(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Rn(e),null;case 31:if(e.memoizedState!==null){if(De(e),e.alternate===null)throw Error(o(340));ga()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(De(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(o(340));ga()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return So(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ga(),null;case 10:return _l(e.type),null;case 22:case 23:return De(e),yo(),t!==null&&ie(Ta),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return _l(Wt),null;case 25:return null;default:return null}}function Ih(t,e){switch(lo(e),e.tag){case 3:_l(Wt),Ga();break;case 26:case 27:case 5:Rn(e);break;case 4:Ga();break;case 31:e.memoizedState!==null&&De(e);break;case 13:De(e);break;case 19:So(e);break;case 10:_l(e.type);break;case 22:case 23:De(e),yo(),t!==null&&ie(Ta);break;case 24:_l(Wt)}}function on(t,e){try{var l=e.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&t)===t){a=void 0;var n=l.create,u=l.inst;a=n(),u.destroy=a}l=l.next}while(l!==i)}}catch(c){Nt(e,e.return,c)}}function kl(t,e,l){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var n=i.next;a=n;do{if((a.tag&t)===t){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,i=e;var h=l,C=c;try{C()}catch(U){Nt(i,h,U)}}}a=a.next}while(a!==n)}}catch(U){Nt(e,e.return,U)}}function $h(t){var e=t.updateQueue;if(e!==null){var l=t.stateNode;try{qf(e,l)}catch(a){Nt(t,t.return,a)}}}function t0(t,e,l){l.props=Ea(t.type,t.memoizedProps),l.state=t.memoizedState;try{l.componentWillUnmount()}catch(a){Nt(t,e,a)}}function ol(t,e){try{var l=t.ref;if(l!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var i=t.stateNode,n=bl(t.memoizedProps,i);(i.ref===null||i.ref.name!==n)&&(i.ref=sd(n)),a=i.ref;break;case 7:if(t.stateNode===null){var u=new Ve(t);f(t.child,!1,Xp,u,void 0,void 0),t.stateNode=u}a=t.stateNode;break;default:a=t.stateNode}typeof l=="function"?t.refCleanup=l(a):l.current=a}}catch(c){Nt(t,e,c)}}function ce(t,e){var l=t.ref,a=t.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(i){Nt(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(i){Nt(t,e,i)}else l.current=null}function wu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var l=0;l<e.length;l++)dd(t.stateNode,e[l])}function e0(t){for(var e=t.return;e!==null&&(ko(e)&&dd(t.stateNode,e.stateNode),!Wo(e));)e=e.return}function cn(t){for(var e=t.return;e!==null&&(ko(e)&&Qp(t.stateNode,e.stateNode),!Wo(e));)e=e.return}function Wo(t){return t.tag===5||t.tag===3||t.tag===27}function ko(t){return t&&t.tag===7&&t.stateNode!==null}function Po(t){var e=t.type,l=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break t;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(i){Nt(t,t.return,i)}}function Io(t,e,l){try{var a=t.stateNode;Ap(a,t.type,l,e),a[ge]=e}catch(i){Nt(t,t.return,i)}}function l0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&aa(t.type)||t.tag===4}function $o(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||l0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&aa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tc(t,e,l,a){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(i,e):(e=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,e.appendChild(i),l=l._reactRootContainer,l!=null||e.onclick!==null||(e.onclick=nl)),wu(t,a),zt=!0;else if(i!==4&&(i===27&&(wu(t,a),a=null,aa(t.type)&&(l=t.stateNode,e=null)),t=t.child,t!==null))for(tc(t,e,l,a),t=t.sibling;t!==null;)tc(t,e,l,a),t=t.sibling}function Du(t,e,l,a){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?l.insertBefore(i,e):l.appendChild(i),wu(t,a),zt=!0;else if(i!==4&&(i===27&&(wu(t,a),a=null,aa(t.type)&&(l=t.stateNode)),t=t.child,t!==null))for(Du(t,e,l,a),t=t.sibling;t!==null;)Du(t,e,l,a),t=t.sibling}function a0(t){var e=t.stateNode,l=t.memoizedProps;try{for(var a=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);re(e,a,l),e[ne]=t,e[ge]=l}catch(n){Nt(t,t.return,n)}}var Uu=!1,Ue=null;function i0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uu=!0)}var cl=null;function n0(){var t=cl;return cl=null,t}var Me=0;function si(t,e,l,a,i){return Me=0,u0(t.child,e,l,a,i)}function u0(t,e,l,a,i){for(var n=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(a!==null){var c=Gc(u);a.push(c),c.view&&(n=!0)}else n||Gc(u).view&&(n=!0);Uu=!0,nd(u,Me===0?e:e+"_"+Me,l),Me++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||u0(t.child,e,l,a,i)&&(n=!0));t=t.sibling}return n}function rl(t,e){for(;t!==null;)t.tag===5?ud(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||rl(t.child,e)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(o(544));var l=e.name;e=Tl(e.default,e.share),e!=="none"&&(si(t,l,e,null,!1)||rl(t.child,!1))}t=t.sibling}}function ec(t,e){if(t.tag===30){var l=t.stateNode,a=t.memoizedProps,i=bl(a,l),n=Tl(a.default,l.paired?a.share:a.enter);n!=="none"?si(t,i,n,null,!1)?(Nu(t),l.paired||e||mi(t,a.onEnter)):rl(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ec(t,e),t=t.sibling;else Nu(t)}function lc(t){if(Ue!==null&&Ue.size!==0){var e=Ue;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var l=t.memoizedProps,a=l.name;if(a!=null&&a!=="auto"){var i=e.get(a);if(i!==void 0){var n=Tl(l.default,l.share);if(n!=="none"&&(si(t,a,n,null,!1)?(n=t.stateNode,i.paired=n,n.paired=i,mi(t,l.onShare)):rl(t.child,!1)),e.delete(a),e.size===0)break}}}lc(t)}t=t.sibling}}}function ac(t){if(t.tag===30){var e=t.memoizedProps,l=bl(e,t.stateNode),a=Ue!==null?Ue.get(l):void 0,i=Tl(e.default,a!==void 0?e.share:e.exit);i!=="none"&&(si(t,l,i,null,!1)?a!==void 0?(i=t.stateNode,a.paired=i,i.paired=a,Ue.delete(l),mi(t,e.onShare)):mi(t,e.onExit):rl(t.child,!1)),Ue!==null&&lc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ac(t),t=t.sibling;else Ue!==null&&lc(t)}function s0(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,l=bl(e,t.stateNode);e=Tl(e.default,e.update),t.flags&=-5,e!=="none"&&si(t,l,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&s0(t);t=t.sibling}}function ic(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,rl(t.child,!1))}ic(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,rl(t.child,!1),ic(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else ic(t)}function o0(t){for(t=t.child;t!==null;)t.tag===30?rl(t.child,!1):(t.subtreeFlags&33554432)!==0&&o0(t),t=t.sibling}function nc(t,e,l,a,i,n,u){for(var c=!1;e!==null;){if(e.tag===5){var h=e.stateNode;if(n!==null&&Me<n.length){var C=n[Me],U=Gc(h);(C.view||U.view)&&(c=!0);var O;if(O=(t.flags&4)===0)if(U.clip)O=!0;else{O=C.rect;var x=U.rect;O=O.y!==x.y||O.x!==x.x||O.height!==x.height||O.width!==x.width}O&&(t.flags|=4),U.abs?U=!C.abs:(C=C.rect,U=U.rect,U=C.height!==U.height||C.width!==U.width),U&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&nd(h,Me===0?l:l+"_"+Me,i),c&&(t.flags&4)!==0||(cl===null&&(cl=[]),cl.push(h,Me===0?a:a+"_"+Me,e.memoizedProps)),Me++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?t.flags|=e.flags&32:nc(t,e.child,l,a,i,n,u)&&(c=!0));e=e.sibling}return c}function c0(t,e){for(t=t.child;t!==null;){if(t.tag===30){var l=t.memoizedProps,a=t.stateNode,i=bl(l,a),n=Tl(l.default,l.update),u;u=t.memoizedState,t.memoizedState=null,a=t;var c=t.child;Me=0,i=nc(a,c,i,i,n,u,!1),(t.flags&4)!==0&&i&&mi(t,l.onUpdate)}else(t.subtreeFlags&33554432)!==0&&c0(t);t=t.sibling}}var le=!1,wt=!1,fl=!1,uc=!1,r0=typeof WeakSet=="function"?WeakSet:Set,ae=null,hl=!1,rn=!1,Ou=!1,sc=!1;function tp(t,e,l){if(t=t.containerInfo,Nc=Ai,t=vf(t),Fs(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var n=i.anchorOffset,u=i.focusNode;i=i.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var c=0,h=-1,C=-1,U=0,O=0,x=t,_=null;e:for(;;){for(var q;x!==a||n!==0&&x.nodeType!==3||(h=c+n),x!==u||i!==0&&x.nodeType!==3||(C=c+i),x.nodeType===3&&(c+=x.nodeValue.length),(q=x.firstChild)!==null;)_=x,x=q;for(;;){if(x===t)break e;if(_===a&&++U===n&&(h=c),_===u&&++O===i&&(C=c),(q=x.nextSibling)!==null)break;x=_,_=x.parentNode}x=q}a=h===-1||C===-1?null:{start:h,end:C}}else a=null}a=a||{start:0,end:0}}else a=null;for(Rc={focusedElem:t,selectionRange:a},Ai=!1,l=(l&335544064)===l,ae=e,e=l?9270:1024;ae!==null;){if(t=ae,l&&(a=t.deletions,a!==null))for(n=0;n<a.length;n++)l&&ac(a[n]);if(t.alternate===null&&(t.flags&2)!==0)l&&i0(t),Vu(l);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&l&&ac(a),Vu(l);continue}else if(a!==null&&a.memoizedState!==null){l&&i0(t),Vu(l);continue}}a=t.child,(t.subtreeFlags&e)!==0&&a!==null?(a.return=t,ae=a):(l&&s0(t),Vu(l))}}Ue=null}function Vu(t){for(;ae!==null;){var e=ae,l=t,a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){l=void 0,i=a.memoizedProps,a=a.memoizedState;var n=e.stateNode;try{var u=Ea(e.type,i);l=n.getSnapshotBeforeUpdate(u,a),n.__reactInternalSnapshotBeforeUpdate=l}catch(c){Nt(e,e.return,c)}}break;case 3:if((i&1024)!==0){if(a=e.stateNode.containerInfo,l=a.nodeType,l===9)jc(a);else if(l===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":jc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&a!==null&&(l=bl(a.memoizedProps,a.stateNode),i=e.memoizedProps,i=Tl(i.default,i.update),i!=="none"&&si(a,l,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(o(163))}if(a=e.sibling,a!==null){a.return=e.return,ae=a;break}ae=e.return}}function f0(t,e,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:dl(t,l),a&4&&on(5,l);break;case 1:if(dl(t,l),a&4)if(t=l.stateNode,e===null)try{t.componentDidMount()}catch(u){Nt(l,l.return,u)}else{var i=Ea(l.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){Nt(l,l.return,u)}}a&64&&$h(l),a&512&&ol(l,l.return);break;case 3:if(dl(t,l),a&64&&(t=l.updateQueue,t!==null)){if(e=null,l.child!==null)switch(l.child.tag){case 27:case 5:e=l.child.stateNode;break;case 1:e=l.child.stateNode}try{qf(t,e)}catch(u){Nt(l,l.return,u)}}break;case 27:e===null&&a&4&&a0(l);case 26:case 5:dl(t,l),e===null&&a&4&&Po(l),a&512&&ol(l,l.return);break;case 12:dl(t,l);break;case 31:dl(t,l),a&4&&m0(t,l);break;case 13:dl(t,l),a&4&&p0(t,l),a&64&&(t=l.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(l=hp.bind(null,l),Kp(t,l))));break;case 22:if(a=l.memoizedState!==null||le,!a){var n=e!==null&&e.memoizedState!==null||wt;e=le,i=wt,le=a,(wt=n)&&!i?(a=2,(l.subtreeFlags&8772)!==0&&(a|=1),Pe(t,l,a)):dl(t,l),le=e,wt=i}break;case 30:dl(t,l),a&512&&ol(l,l.return);break;case 7:a&512&&ol(l,l.return);default:dl(t,l)}}function oc(t,e){for(t=t.child;t!==null;)h0(t,e),t=t.sibling}function h0(t,e){switch(t.tag){case 5:case 26:try{var l=t.stateNode;if(e){var a=l.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=t.stateNode,n=t.memoizedProps.style,u=n!=null&&n.hasOwnProperty("display")?n.display:null;i.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(h){Nt(t,t.return,h)}cc(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,zt=!0}catch(h){Nt(t,t.return,h)}break;case 18:try{var c=t.stateNode;e?id(c,!0):id(t.stateNode,!1)}catch(h){Nt(t,t.return,h)}break;case 22:case 23:t.memoizedState===null&&oc(t,e);break;default:oc(t,e)}}function cc(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var l=t,a=e;switch(l.tag){case 4:h0(l,a);break t;case 22:l.memoizedState===null&&cc(l,a);break t;default:cc(l,a)}}t=t.sibling}}function d0(t){var e=t.alternate;e!==null&&(t.alternate=null,d0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&jn(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xt=null,xe=!1;function We(t,e,l){for(l=l.child;l!==null;)v0(t,e,l),l=l.sibling}function v0(t,e,l){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(Ni,l)}catch{}switch(l.tag){case 26:wt||ce(l,e),We(t,e,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&!wt&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:wt||ce(l,e),cn(l);var a=Xt,i=xe;aa(l.type)&&(Xt=l.stateNode,xe=!1),We(t,e,l),gd(l.stateNode,l.type,l.memoizedProps),Xt=a,xe=i;break;case 5:wt||ce(l,e),cn(l);case 6:if(l.tag===6&&cn(l),a=Xt,i=xe,Xt=null,We(t,e,l),Xt=a,xe=i,Xt!==null)if(xe)try{(Xt.nodeType===9?Xt.body:Xt.nodeName==="HTML"?Xt.ownerDocument.body:Xt).removeChild(l.stateNode),zt=!0}catch(n){Nt(l,e,n)}else try{Xt.removeChild(l.stateNode),zt=!0}catch(n){Nt(l,e,n)}break;case 18:Xt!==null&&(xe?(t=Xt,ad(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,l.stateNode),zi(t)):ad(Xt,l.stateNode));break;case 4:a=Xt,i=xe,Xt=l.stateNode.containerInfo,xe=!0,We(t,e,l),Xt=a,xe=i;break;case 0:case 11:case 14:case 15:kl(2,l,e),wt||kl(4,l,e),We(t,e,l);break;case 1:wt||(ce(l,e),a=l.stateNode,typeof a.componentWillUnmount=="function"&&t0(l,e,a)),We(t,e,l);break;case 21:We(t,e,l);break;case 22:wt=(a=wt)||l.memoizedState!==null,We(t,e,l),wt=a;break;case 30:ce(l,e),We(t,e,l);break;case 7:wt||ce(l,e),We(t,e,l);break;default:We(t,e,l)}}function m0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{zi(t)}catch(l){Nt(e,e.return,l)}}}function p0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{zi(t)}catch(l){Nt(e,e.return,l)}}function ep(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new r0),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new r0),e;default:throw Error(o(435,t.tag))}}function Bu(t,e){var l=ep(t);e.forEach(function(a){if(!l.has(a)){l.add(a);var i=dp.bind(null,t,a);a.then(i,i)}})}function me(t,e,l){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var n=a[i],u=t,c=e,h=c;t:for(;h!==null;){switch(h.tag){case 27:if(aa(h.type)){Xt=h.stateNode,xe=!1;break t}break;case 5:Xt=h.stateNode,xe=!1;break t;case 3:case 4:Xt=h.stateNode.containerInfo,xe=!0;break t}h=h.return}if(Xt===null)throw Error(o(160));v0(u,c,n),Xt=null,xe=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)y0(e,t,l),e=e.sibling}var ke=null;function y0(t,e,l){var a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var n=0;n<a.length;n++){var u=a[n];u.ref.impl=u.nextImpl}me(e,t,l),pe(t),i&4&&(kl(3,t,t.return),on(3,t),kl(5,t,t.return));break;case 1:me(e,t,l),pe(t),i&512&&(wt||a===null||ce(a,a.return)),i&64&&le&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(l=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=l===null?e:l.concat(e))));break;case 26:if(n=ke,me(e,t,l),pe(t),i&512&&(wt||a===null||ce(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,l=t.memoizedState,a===null)if(l===null)if(t.stateNode===null)if(le)t.stateNode=td(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,l=t.memoizedProps,i=n.ownerDocument||n;e:switch(e){case"title":a=i.getElementsByTagName("title")[0],(!a||a[Vi]||a[ne]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(e),i.head.insertBefore(a,i.querySelector("head > title"))),re(a,e,l),a[ne]=t,te(a),e=a;break t;case"link":if(n=Cd("link","href",i).get(e+(l.href||""))){for(u=0;u<n.length;u++)if(a=n[u],a.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&a.getAttribute("rel")===(l.rel==null?null:l.rel)&&a.getAttribute("title")===(l.title==null?null:l.title)&&a.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){n.splice(u,1);break e}}a=i.createElement(e),re(a,e,l),i.head.appendChild(a);break;case"meta":if(n=Cd("meta","content",i).get(e+(l.content||""))){for(u=0;u<n.length;u++)if(a=n[u],a.getAttribute("content")===(l.content==null?null:""+l.content)&&a.getAttribute("name")===(l.name==null?null:l.name)&&a.getAttribute("property")===(l.property==null?null:l.property)&&a.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&a.getAttribute("charset")===(l.charSet==null?null:l.charSet)){n.splice(u,1);break e}}a=i.createElement(e),re(a,e,l),i.head.appendChild(a);break;default:throw Error(o(468,e))}a[ne]=t,te(a),e=a}t.stateNode=e}else le||Kc(n,t.type,t.stateNode);else t.stateNode=Td(n,l,t.memoizedProps);else i!==l?(i===null?(e=a.stateNode,e===null||wt||e.parentNode.removeChild(e)):i.count--,l===null?le||Kc(n,t.type,t.stateNode):Td(n,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Io(t,t.memoizedProps,a.memoizedProps);break;case 27:me(e,t,l),pe(t),i&512&&(wt||a===null||ce(a,a.return)),a!==null&&i&4&&Io(t,t.memoizedProps,a.memoizedProps);break;case 5:if(n=fl,fl=!1,me(e,t,l),fl=n,pe(t),i&512&&(wt||a===null||ce(a,a.return)),t.flags&32){e=t.stateNode;try{Xa(e,""),zt=!0}catch(U){Nt(t,t.return,U)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,Io(t,e,a!==null?a.memoizedProps:e)),i&1024&&(uc=!0);break;case 6:if(me(e,t,l),pe(t),i&4){if(t.stateNode===null)throw Error(o(162));e=t.memoizedProps,l=t.stateNode;try{l.nodeValue=e,zt=!0}catch(U){Nt(t,t.return,U)}}break;case 3:if(zt=!1,Pu=null,n=ke,ke=Sn(e.containerInfo),me(e,t,l),ke=n,pe(t),i&4&&a!==null&&a.memoizedState.isDehydrated)try{zi(e.containerInfo)}catch(U){Nt(t,t.return,U)}uc&&(uc=!1,g0(t)),zt=!1;break;case 4:i=fl,fl=le,a=Gr(),n=ke,ke=Sn(t.stateNode.containerInfo),me(e,t,l),pe(t),ke=n,zt&&rn&&(Ou=!0),zt=a,fl=i;break;case 12:me(e,t,l),pe(t);break;case 31:me(e,t,l),pe(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Bu(t,e)));break;case 13:me(e,t,l),pe(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Lu=Ae()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Bu(t,e)));break;case 22:n=t.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=le,h=wt,C=fl;le=c||n,fl=C||n,wt=h||u,me(e,t,l),wt=h,fl=C,le=c,pe(t),i&8192&&(e=t.stateNode,e._visibility=n?e._visibility&-2:e._visibility|1,!n||a===null||u||le||wt||(e=u||wt,l=le,a=wt,le=n||le,wt=e,Pl(t,2),le=l,wt=a),!n&&fl||oc(t,n)),i&4&&(e=t.updateQueue,e!==null&&(l=e.retryQueue,l!==null&&(e.retryQueue=null,Bu(t,l))));break;case 19:me(e,t,l),pe(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Bu(t,e)));break;case 30:i&512&&(wt||a===null||ce(a,a.return)),i=Gr(),n=rn,u=(l&335544064)===l,c=t.memoizedProps,rn=u&&Tl(c.default,c.update)!=="none",me(e,t,l),pe(t),u&&a!==null&&zt&&(t.flags|=4),rn=n,zt=i;break;case 21:break;case 7:i&512&&(wt||a===null||ce(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:me(e,t,l),pe(t)}}function pe(t){var e=t.flags;if(e&2){try{for(var l,a=t.return;a!==null;){if(l0(a)){l=a;break}a=a.return}a=null;for(var i=t.return;i!==null;){if(ko(i)){var n=i.stateNode;a===null?a=[n]:a.push(n)}if(Wo(i))break;i=i.return}var u=a;if(l==null)throw Error(o(160));switch(l.tag){case 27:var c=l.stateNode,h=$o(t);Du(t,h,c,u);break;case 5:var C=l.stateNode;l.flags&32&&(Xa(C,""),l.flags&=-33);var U=$o(t);Du(t,U,C,u);break;case 3:case 4:var O=l.stateNode.containerInfo,x=$o(t);tc(t,x,O,u);break;default:throw Error(o(161))}}catch(_){Nt(t,t.return,_)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function g0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;g0(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ai=!0,e.reset(),Ai=!1),t=t.sibling}}function oi(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)S0(e,t),e=e.sibling;else c0(e)}function S0(t,e){var l=t.alternate;if(l===null)ec(t,!1);else switch(t.tag){case 3:if(sc=hl=!1,n0(),oi(e,t),!hl&&!Ou){if(t=cl,t!==null)for(var a=0;a<t.length;a+=3){l=t[a];var i=t[a+1];ud(l,t[a+2]),l=l.ownerDocument.documentElement,l!==null&&l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),sc=!0}cl=null;break;case 5:oi(e,t);break;case 4:a=hl,hl=!1,oi(e,t),hl&&(Ou=!0),hl=a;break;case 22:t.memoizedState===null&&(l.memoizedState!==null?ec(t,!1):oi(e,t));break;case 30:a=hl,i=n0(),hl=!1,oi(e,t),hl&&(t.flags|=4);var n=t.memoizedProps,u=t.stateNode;e=bl(n,u),u=bl(l.memoizedProps,u);var c=Tl(n.default,n.update);c==="none"?e=!1:(n=l.memoizedState,l.memoizedState=null,l=t.child,Me=0,e=nc(t,l,e,u,c,n,!0),Me!==(n===null?0:n.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(mi(t,t.memoizedProps.onUpdate),cl=i):i!==null&&(i.push.apply(i,cl),cl=i),hl=(t.flags&32)!==0?!0:a;break;default:oi(e,t)}}function dl(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)f0(t,e.alternate,e),e=e.sibling}function Pl(t,e){for(t=t.child;t!==null;){var l=t,a=e;switch(l.tag){case 0:case 11:case 14:case 15:kl(4,l,l.return),Pl(l,a);break;case 1:ce(l,l.return);var i=l.stateNode;typeof i.componentWillUnmount=="function"&&t0(l,l.return,i),Pl(l,a);break;case 27:(a&2)!==0&&gd(l.stateNode,l.type,l.memoizedProps);case 5:ce(l,l.return),l.tag!==5&&l.tag!==27||cn(l),Pl(l,a);break;case 6:cn(l);break;case 26:ce(l,l.return),i=l.stateNode,l.memoizedState!==null||i===null||wt||i.parentNode.removeChild(i),Pl(l,a);break;case 22:l.memoizedState===null&&Pl(l,a);break;case 30:ce(l,l.return),Pl(l,a);break;case 7:ce(l,l.return);default:Pl(l,a)}t=t.sibling}}function Pe(t,e,l){for(l=(e.subtreeFlags&8772)!==0?l:l&-2,e=e.child;e!==null;){var a=e.alternate,i=t,n=e,u=n.flags,c=(l&1)!==0;switch(n.tag){case 0:case 11:case 15:Pe(i,n,l),on(4,n);break;case 1:if(Pe(i,n,l),a=n,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(U){Nt(a,a.return,U)}if(a=n,i=a.updateQueue,i!==null){var h=a.stateNode;try{var C=i.shared.hiddenCallbacks;if(C!==null)for(i.shared.hiddenCallbacks=null,i=0;i<C.length;i++)Yf(C[i],h)}catch(U){Nt(a,a.return,U)}}c&&u&64&&$h(n),ol(n,n.return);break;case 27:(l&2)!==0&&a0(n);case 5:n.tag!==5&&n.tag!==27||e0(n),Pe(i,n,l),c&&a===null&&u&4&&Po(n),ol(n,n.return);break;case 6:e0(n);break;case 26:h=n.stateNode,n.memoizedState!==null||h===null||le||Kc(Sn(h.ownerDocument),n.type,h),Pe(i,n,l),c&&a===null&&u&4&&Po(n),ol(n,n.return);break;case 12:Pe(i,n,l);break;case 31:Pe(i,n,l),c&&u&4&&m0(i,n);break;case 13:Pe(i,n,l),c&&u&4&&p0(i,n);break;case 22:n.memoizedState===null&&Pe(i,n,l),ol(n,n.return);break;case 30:Pe(i,n,l),ol(n,n.return);break;case 7:ol(n,n.return);default:Pe(i,n,l)}e=e.sibling}}function rc(t,e){var l=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==l&&(t!=null&&t.refCount++,l!=null&&Ji(l))}function fc(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ji(t))}function qe(t,e,l,a){var i=(l&335544064)===l;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)M0(t,e,l,a),e=e.sibling;else i&&o0(e)}function M0(t,e,l,a){var i=(l&335544064)===l;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Ru(e);var n=e.flags;switch(e.tag){case 0:case 11:case 15:qe(t,e,l,a),n&2048&&on(9,e);break;case 1:qe(t,e,l,a);break;case 3:qe(t,e,l,a),i&&sc&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),n&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Ji(n)));break;case 12:if(n&2048){qe(t,e,l,a),n=e.stateNode;try{var u=e.memoizedProps,c=u.id,h=u.onPostCommit;typeof h=="function"&&h(c,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(C){Nt(e,e.return,C)}}else qe(t,e,l,a);break;case 31:qe(t,e,l,a);break;case 13:qe(t,e,l,a);break;case 23:break;case 22:u=e.stateNode,c=e.alternate,e.memoizedState!==null?(i&&c!==null&&c.memoizedState===null&&Ru(c),u._visibility&2?qe(t,e,l,a):fn(t,e)):(i&&c!==null&&c.memoizedState!==null&&Ru(e),u._visibility&2?qe(t,e,l,a):(u._visibility|=2,ci(t,e,l,a,(e.subtreeFlags&10256)!==0||!1))),n&2048&&rc(c,e);break;case 24:qe(t,e,l,a),n&2048&&fc(e.alternate,e);break;case 30:i&&(n=e.alternate,n!==null&&(rl(n.child,!0),rl(e.child,!0))),qe(t,e,l,a);break;default:qe(t,e,l,a)}}function ci(t,e,l,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var n=t,u=e,c=l,h=a,C=u.flags;switch(u.tag){case 0:case 11:case 15:ci(n,u,c,h,i),on(8,u);break;case 23:break;case 22:var U=u.stateNode;u.memoizedState!==null?U._visibility&2?ci(n,u,c,h,i):fn(n,u):(U._visibility|=2,ci(n,u,c,h,i)),i&&C&2048&&rc(u.alternate,u);break;case 24:ci(n,u,c,h,i),i&&C&2048&&fc(u.alternate,u);break;default:ci(n,u,c,h,i)}e=e.sibling}}function fn(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var l=t,a=e,i=a.flags;switch(a.tag){case 22:fn(l,a),i&2048&&rc(a.alternate,a);break;case 24:fn(l,a),i&2048&&fc(a.alternate,a);break;default:fn(l,a)}e=e.sibling}}var wa=8192;function Da(t,e,l){if(t.subtreeFlags&wa)for(t=t.child;t!==null;)x0(t,e,l),t=t.sibling}function x0(t,e,l){switch(t.tag){case 26:Da(t,e,l),t.flags&wa&&(t.memoizedState!==null?s1(l,ke,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Ed(l,t)));break;case 5:Da(t,e,l),t.flags&wa&&(t=t.stateNode,(e&335544128)===e&&Ed(l,t));break;case 3:case 4:var a=ke;ke=Sn(t.stateNode.containerInfo),Da(t,e,l),ke=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=wa,wa=16777216,Da(t,e,l),wa=a):Da(t,e,l));break;case 30:if((t.flags&wa)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var i=t.stateNode;i.paired=null,Ue===null&&(Ue=new Map),Ue.set(a,i)}Da(t,e,l);break;default:Da(t,e,l)}}function b0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function hn(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];ae=a,C0(a,t)}b0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)T0(t),t=t.sibling}function T0(t){switch(t.tag){case 0:case 11:case 15:hn(t),t.flags&2048&&kl(9,t,t.return);break;case 3:hn(t);break;case 12:hn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Gu(t)):hn(t);break;default:hn(t)}}function Gu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];ae=a,C0(a,t)}b0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:kl(8,e,e.return),Gu(e);break;case 22:l=e.stateNode,l._visibility&2&&(l._visibility&=-3,Gu(e));break;default:Gu(e)}t=t.sibling}}function C0(t,e){for(;ae!==null;){var l=ae;switch(l.tag){case 0:case 11:case 15:kl(8,l,e);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ji(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,ae=a;else t:for(l=t;ae!==null;){a=ae;var i=a.sibling,n=a.return;if(d0(a),a===l){ae=null;break t}if(i!==null){i.return=n,ae=i;break t}ae=n}}}var lp={getCacheForType:function(t){var e=ue(Wt),l=e.data.get(t);return l===void 0&&(l=t(),e.data.set(t,l)),l},cacheSignal:function(){return ue(Wt).controller.signal}},ap=typeof WeakMap=="function"?WeakMap:Map,Et=0,Vt=null,pt=null,St=0,Ut=0,Ne=null,Il=!1,ri=!1,hc=!1,Nl=0,Kt=0,$l=0,Ua=0,Hu=0,Re=0,fi=0,dn=null,be=null,dc=!1,Lu=0,A0=0,ju=1/0,Yu=null,ta=null,Qt=0,Ie=null,Na=null,vl=0,vc=0,mc=null,z0=null,hi=null,di=null,vi=null,vn=0,qu=null;function Oe(){return(Et&2)!==0&&St!==0?St&-St:I.T!==null?Ac():Er()}function _0(){if(Re===0)if((St&536870912)===0||mt){var t=Bn;Bn<<=1,(Bn&3932160)===0&&(Bn=262144),Re=t}else Re=536870912;return t=se.current,t!==null&&(t.flags|=32),Re}function mi(t,e){if(e!=null){var l=t.stateNode,a=l.ref;a===null&&(a=l.ref=sd(bl(t.memoizedProps,l))),di===null&&(di=[]),di.push(e.bind(null,a))}}function Te(t,e,l){(t===Vt&&(Ut===2||Ut===9)||t.cancelPendingCommit!==null)&&(pi(t,0),ea(t,St,Re,!1)),Oi(t,l),((Et&2)===0||t!==Vt)&&(t===Vt&&((Et&2)===0&&(Ua|=l),Kt===4&&ea(t,St,Re,!1)),ml(t))}function E0(t,e,l){if((Et&6)!==0)throw Error(o(327));var a=!l&&(e&127)===0&&(e&t.expiredLanes)===0||Ri(t,e),i=a?up(t,e):yc(t,e,!0),n=a;do{if(i===0){ri&&!a&&ea(t,e,0,!1);break}else{if(l=t.current.alternate,n&&!ip(l)){i=yc(t,e,!1),n=!1;continue}if(i===2){if(n=e,t.errorRecoveryDisabledLanes&n)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;i=dn;var h=c.current.memoizedState.isDehydrated;if(h&&(pi(c,u).flags|=256),u=yc(c,u,!1),u!==2&&u!==6){if(hc&&!h){c.errorRecoveryDisabledLanes|=n,Ua|=n,i=4;break t}n=be,be=i,n!==null&&(be===null?be=n:be.push.apply(be,n))}i=u}if(n=!1,i!==2)continue}}if(i===1){pi(t,0),ea(t,e,0,!0);break}t:{switch(a=t,n=i,n){case 0:case 1:throw Error(o(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:ea(a,e,Re,!Il);break t;case 2:be=null;break;case 3:case 5:break;default:throw Error(o(329))}if((e&62914560)===e&&(i=Lu+300-Ae(),10<i)){if(ea(a,e,Re,!Il),Hn(a,0,!0)!==0)break t;vl=e,a.timeoutHandle=Bc(w0.bind(null,a,l,be,Yu,dc,e,Re,Ua,fi,Il,n,"Throttled",-0,0),i);break t}w0(a,l,be,Yu,dc,e,Re,Ua,fi,Il,n,null,-0,0)}}break}while(!0);ml(t)}function w0(t,e,l,a,i,n,u,c,h,C,U,O,x,_){t.timeoutHandle=-1;var q=e.subtreeFlags,J=(n&335544064)===n;if(O=null,(J||q&8192||(q&16785408)===16785408)&&(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:nl},Ue=null,x0(e,n,O),J&&(q=O,J=t.containerInfo,J=(J.nodeType===9?J:J.ownerDocument).__reactViewTransition,J!=null&&(q.count++,q.waitingForViewTransition=!0,q=bn.bind(q),J.finished.then(q,q))),q=(n&62914560)===n?Lu-Ae():(n&4194048)===n?A0-Ae():0,q=o1(O,q),q!==null)){vl=n,t.cancelPendingCommit=q(G0.bind(null,t,e,n,l,a,i,u,c,h,C,U,O,null,x,_)),ea(t,n,u,!C);return}G0(t,e,n,l,a,i,u,c,h,C,U,O)}function ip(t){for(var e=t;;){var l=e.tag;if((l===0||l===11||l===15)&&e.flags&16384&&(l=e.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var i=l[a],n=i.getSnapshot;i=i.value;try{if(!we(n(),i))return!1}catch{return!1}}if(l=e.child,e.subtreeFlags&16384&&l!==null)l.return=e,e=l;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ea(t,e,l,a){e=Tr(t,e),e&=~Hu,e&=~Ua,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var i=e;0<i;){var n=31-_e(i),u=1<<n;a[n]=-1,i&=~u}l!==0&&Ar(t,l,e)}function Xu(){return(Et&6)===0?(mn(0),!1):!0}function pc(){if(pt!==null){if(Ut===0)var t=pt.return;else t=pt,zl=Sa=null,Co(t),li=null,Pi=0,t=pt;for(;t!==null;)Ih(t.alternate,t),t=t.return;pt=null}}function pi(t,e){var l=t.timeoutHandle;return l!==-1&&(t.timeoutHandle=-1,Ep(l)),l=t.cancelPendingCommit,l!==null&&(t.cancelPendingCommit=null,l()),vl=0,pc(),Vt=t,pt=l=Cl(t.current,null),St=e,Ut=0,Ne=null,Il=!1,ri=Ri(t,e),hc=!1,fi=Re=Hu=Ua=$l=Kt=0,be=dn=null,dc=!1,Nl=Tr(t,e),Pn(),l}function D0(t,e){ht=null,I.H=bu,e===ei||e===ou?(e=Gf(),Ut=3):e===ro?(e=Gf(),Ut=4):Ut=e===Lo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ne=e,pt===null&&(Kt=1,Tu(t,He(e,t.current)))}function U0(){var t=se.current;return t===null?!0:(St&4194048)===St?he===null:(St&62914560)===St||(St&536870912)!==0?t===he:!1}function N0(){var t=I.H;return I.H=bu,t===null?bu:t}function R0(){var t=I.A;return I.A=lp,t}function Qu(){Kt=4,Il||(St&4194048)!==St&&se.current!==null||(ri=!0),($l&134217727)===0&&(Ua&134217727)===0||Vt===null||ea(Vt,St,Re,!1)}function yc(t,e,l){var a=Et;Et|=2;var i=N0(),n=R0();(Vt!==t||St!==e)&&(Yu=null,pi(t,e)),e=!1;var u=Kt;t:do try{if(Ut!==0&&pt!==null){var c=pt,h=Ne;switch(Ut){case 8:pc(),u=6;break t;case 3:case 2:case 9:case 6:se.current===null&&(e=!0);var C=Ut;if(Ut=0,Ne=null,yi(t,c,h,C),l&&ri){u=0;break t}break;default:C=Ut,Ut=0,Ne=null,yi(t,c,h,C)}}np(),u=Kt;break}catch(U){D0(t,U)}while(!0);return e&&t.shellSuspendCounter++,zl=Sa=null,Et=a,I.H=i,I.A=n,pt===null&&(Vt=null,St=0,Pn()),u}function np(){for(;pt!==null;)O0(pt)}function up(t,e){var l=Et;Et|=2;var a=N0(),i=R0();Vt!==t||St!==e?(Yu=null,ju=Ae()+500,pi(t,e)):ri=Ri(t,e);t:do try{if(Ut!==0&&pt!==null){e=pt;var n=Ne;e:switch(Ut){case 1:Ut=0,Ne=null,yi(t,e,n,1);break;case 2:case 9:if(Vf(n)){Ut=0,Ne=null,V0(e);break}e=function(){Ut!==2&&Ut!==9||Vt!==t||(Ut=7),ml(t)},n.then(e,e);break t;case 3:Ut=7;break t;case 4:Ut=5;break t;case 7:Vf(n)?(Ut=0,Ne=null,V0(e)):(Ut=0,Ne=null,yi(t,e,n,7));break;case 5:var u=null;switch(pt.tag){case 26:u=pt.memoizedState;case 5:case 27:var c=pt;if(u?zd(u):c.stateNode.complete){Ut=0,Ne=null;var h=c.sibling;if(h!==null)pt=h;else{var C=c.return;C!==null?(pt=C,Zu(C)):pt=null}break e}}Ut=0,Ne=null,yi(t,e,n,5);break;case 6:Ut=0,Ne=null,yi(t,e,n,6);break;case 8:pc(),Kt=6;break t;default:throw Error(o(462))}}sp();break}catch(U){D0(t,U)}while(!0);return zl=Sa=null,I.H=a,I.A=i,Et=l,pt!==null?0:(Vt=null,St=0,Pn(),Kt)}function sp(){for(;pt!==null&&!Cv();)O0(pt)}function O0(t){var e=kh(t.alternate,t,Nl);t.memoizedProps=t.pendingProps,e===null?Zu(t):pt=e}function V0(t){var e=t,l=e.alternate;switch(e.tag){case 15:case 0:e=Xh(l,e,e.pendingProps,e.type,void 0,St);break;case 11:e=Xh(l,e,e.pendingProps,e.type.render,e.ref,St);break;case 5:Co(e);var a=e;a===ee&&(mt?(au(a),a.tag===5&&a.stateNode!=null&&(Lt=a.stateNode)):(au(a),mt=!0));default:Ih(l,e),e=pt=Cf(e,Nl),e=kh(l,e,Nl)}t.memoizedProps=t.pendingProps,e===null?Zu(t):pt=e}function yi(t,e,l,a){zl=Sa=null,Co(e),li=null,Pi=0;var i=e.return;try{if(Jm(t,i,e,l,St)){Kt=1,Tu(t,He(l,t.current)),pt=null;return}}catch(n){if(i!==null)throw pt=i,n;Kt=1,Tu(t,He(l,t.current)),pt=null;return}e.flags&32768?(mt||a===1?t=!0:ri||(St&536870912)!==0?t=!1:(Il=t=!0,(a===2||a===9||a===3||a===6)&&(a=se.current,a!==null&&a.tag===13&&(a.flags|=16384))),B0(e,t)):Zu(e)}function Zu(t){var e=t;do{if((e.flags&32768)!==0){B0(e,Il);return}t=e.return;var l=Im(e.alternate,e,Nl);if(l!==null){pt=l;return}if(e=e.sibling,e!==null){pt=e;return}pt=e=t}while(e!==null);Kt===0&&(Kt=5)}function B0(t,e){do{var l=$m(t.alternate,t);if(l!==null){l.flags&=32767,pt=l;return}if(l=t.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!e&&(t=t.sibling,t!==null)){pt=t;return}pt=t=l}while(t!==null);Kt=6,pt=null}function G0(t,e,l,a,i,n,u,c,h,C,U,O){t.cancelPendingCommit=null;do Fu();while(Qt!==0);if((Et&6)!==0)throw Error(o(327));if(e!==null){if(e===t.current)throw Error(o(177));t===Vt&&(pt=Vt=null,St=0),Na=e,Ie=t,vl=l,mc=i,z0=a,op(t,e,l,u,c,h,O)}}function op(t,e,l,a,i,n,u){var c=e.lanes|e.childLanes;if(vc=c,c|=Ps,Ov(t,l,c,a,i,n),di=null,(l&335544064)===l?(vi=Bm(t),a=10262):(vi=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,vp(On,function(){return xc(),null})):(t.callbackNode=null,t.callbackPriority=0),Uu=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null,i=ot.p,ot.p=2,n=Et,Et|=4;try{tp(t,e,l)}finally{Et=n,ot.p=i,I.T=a}}Qt=1,Uu?hi=Op(u,t.containerInfo,vi,gc,Sc,rp,Mc,xc,cp):(gc(),Sc(),Mc())}function cp(t){if(Qt!==0){var e=Ie.onRecoverableError;e(t,{componentStack:null})}}function rp(){Qt===3&&(Qt=0,S0(Na,Ie),Qt=4)}function gc(){if(Qt===1){Qt=0;var t=Ie,e=Na,l=vl,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var i=ot.p;ot.p=2;var n=Et;Et|=4;try{rn=Ou=!1,y0(e,t,l),l=Rc;var u=vf(t.containerInfo),c=l.focusedElem,h=l.selectionRange;if(u!==c&&c&&c.ownerDocument&&df(c.ownerDocument.documentElement,c)){if(h!==null&&Fs(c)){var C=h.start,U=h.end;if(U===void 0&&(U=C),"selectionStart"in c)c.selectionStart=C,c.selectionEnd=Math.min(U,c.value.length);else{var O=c.ownerDocument||document,x=O&&O.defaultView||window;if(x.getSelection){var _=x.getSelection(),q=c.textContent.length,J=Math.min(h.start,q),dt=h.end===void 0?J:Math.min(h.end,q);!_.extend&&J>dt&&(u=dt,dt=J,J=u);var b=hf(c,J),y=hf(c,dt);if(b&&y&&(_.rangeCount!==1||_.anchorNode!==b.node||_.anchorOffset!==b.offset||_.focusNode!==y.node||_.focusOffset!==y.offset)){var z=O.createRange();z.setStart(b.node,b.offset),_.removeAllRanges(),J>dt?(_.addRange(z),_.extend(y.node,y.offset)):(z.setEnd(y.node,y.offset),_.addRange(z))}}}}for(O=[],_=c;_=_.parentNode;)_.nodeType===1&&O.push({element:_,left:_.scrollLeft,top:_.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<O.length;c++){var R=O[c];R.element.scrollLeft=R.left,R.element.scrollTop=R.top}}Ai=!!Nc,Rc=Nc=null}finally{Et=n,ot.p=i,I.T=a}}t.current=e,Qt=2}}function Sc(){if(Qt===2){Qt=0;var t=Ie,e=Na,l=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||l){l=I.T,I.T=null;var a=ot.p;ot.p=2;var i=Et;Et|=4;try{f0(t,e.alternate,e)}finally{Et=i,ot.p=a,I.T=l}}Qt=3}}function Mc(){if(Qt===4||Qt===3){Qt=0;var t=hi;hi=null,Av();var e=Ie,l=Na,a=vl,i=z0,n=(a&335544064)===a?10262:10256;if((l.subtreeFlags&n)!==0||(l.flags&n)!==0?Qt=5:(Qt=0,Na=Ie=null,H0(e,e.pendingLanes)),n=e.pendingLanes,n===0&&(ta=null),Es(a),l=l.stateNode,ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(Ni,l,void 0,(l.current.flags&128)===128)}catch{}if(i!==null){l=I.T,n=ot.p,ot.p=2,I.T=null;try{for(var u=e.onRecoverableError,c=0;c<i.length;c++){var h=i[c];u(h.value,{componentStack:h.stack})}}finally{I.T=l,ot.p=n}}if(i=di,u=vi,vi=null,i!==null&&(di=null,u===null&&(u=[]),t!==null))for(h=0;h<i.length;h++)l=(0,i[h])(u),l!==void 0&&t.finished.finally(l);(vl&3)!==0&&Fu(),ml(e),n=e.pendingLanes,(a&261930)!==0&&(n&42)!==0?e===qu?vn++:(vn=0,qu=e):(vn=0,qu=null),mn(0)}}function H0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ji(e)))}function Fu(){return hi!==null&&(hi.skipTransition(),hi=null),gc(),Sc(),Mc(),xc()}function xc(){if(Qt!==5)return!1;var t=Ie,e=vc;vc=0;var l=Es(vl),a=I.T,i=ot.p;try{ot.p=32>l?32:l,I.T=null,l=mc,mc=null;var n=Ie,u=vl;if(Qt=0,Na=Ie=null,vl=0,(Et&6)!==0)throw Error(o(331));var c=Et;if(Et|=4,T0(n.current),M0(n,n.current,u,l),Et=c,mn(0,!1),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(Ni,n)}catch{}return!0}finally{ot.p=i,I.T=a,H0(t,e)}}function L0(t,e,l){e=He(l,e),e=Ho(t.stateNode,e,2),t=Fl(t,e,2),t!==null&&(Oi(t,2),ml(t))}function Nt(t,e,l){if(t.tag===3)L0(t,t,l);else for(;e!==null;){if(e.tag===3){L0(e,t,l);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ta===null||!ta.has(a))){t=He(l,t),l=Vh(2),a=Fl(e,l,2),a!==null&&(Bh(l,a,e,t),Oi(a,2),ml(a));break}}e=e.return}}function bc(t,e,l){var a=t.pingCache;if(a===null){a=t.pingCache=new ap;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(l)||(hc=!0,i.add(l),t=fp.bind(null,t,e,l),e.then(t,t))}function fp(t,e,l){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&l,t.warmLanes&=~l,Vt===t&&(St&l)===l&&((Kt===4||Kt===3&&(St&62914560)===St&&300>Ae()-Lu)&&(Et&2)===0?pi(t,0):Hu|=l,fi===St&&(fi=0)),ml(t)}function j0(t,e){e===0&&(e=Cr()),t=pa(t,e),t!==null&&(Oi(t,e),ml(t))}function hp(t){var e=t.memoizedState,l=0;e!==null&&(l=e.retryLane),j0(t,l)}function dp(t,e){var l=0;switch(t.tag){case 31:case 13:var a=t.stateNode,i=t.memoizedState;i!==null&&(l=i.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(e),j0(t,l)}function vp(t,e){return Cs(t,e)}var gi=null,Si=null,Tc=!1,Ku=!1,Cc=!1,la=0;function ml(t){t!==Si&&t.next===null&&(Si===null?gi=Si=t:Si=Si.next=t),Ku=!0,Tc||(Tc=!0,pp())}function mn(t,e){if(!Cc&&Ku){Cc=!0;do for(var l=!1,a=gi;a!==null;){if(t!==0){var i=a.pendingLanes;if(i===0)var n=0;else{var u=a.suspendedLanes,c=a.pingedLanes;n=(1<<31-_e(42|t)+1)-1,n&=i&~(u&~c),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(l=!0,Q0(a,n))}else n=St,n=Hn(a,a===Vt?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(n&3)===0||Ri(a,n)||(l=!0,Q0(a,n));a=a.next}while(l);Cc=!1}}function mp(){Y0()}function Y0(){Ku=Tc=!1;var t=0;la!==0&&_p()&&(t=la);for(var e=Ae(),l=null,a=gi;a!==null;){var i=a.next,n=q0(a,e);n===0?(a.next=null,l===null?gi=i:l.next=i,i===null&&(Si=l)):(l=a,(t!==0||(n&3)!==0)&&(Ku=!0)),a=i}Qt!==0&&Qt!==5||mn(t),la!==0&&(la=0)}function q0(t,e){for(var l=t.suspendedLanes,a=t.pingedLanes,i=t.expirationTimes,n=t.pendingLanes&-62914561;0<n;){var u=31-_e(n),c=1<<u,h=i[u];h===-1?((c&l)===0||(c&a)!==0)&&(i[u]=Rv(c,e)):h<=e&&(t.expiredLanes|=c),n&=~c}if(e=Vt,l=St,l=Hn(t,t===e?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,l===0||t===e&&(Ut===2||Ut===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&As(a),t.callbackNode=null,t.callbackPriority=0;if((l&3)===0||Ri(t,l)){if(e=l&-l,e===t.callbackPriority)return e;switch(a!==null&&As(a),Es(l)){case 2:case 8:l=xr;break;case 32:l=On;break;case 268435456:l=br;break;default:l=On}return a=X0.bind(null,t),l=Cs(l,a),t.callbackPriority=e,t.callbackNode=l,e}return a!==null&&a!==null&&As(a),t.callbackPriority=2,t.callbackNode=null,2}function X0(t,e){if(Qt!==0&&Qt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var l=t.callbackNode;if(Fu()&&t.callbackNode!==l)return null;var a=St;return a=Hn(t,t===Vt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(E0(t,a,e),q0(t,Ae()),t.callbackNode!=null&&t.callbackNode===l?X0.bind(null,t):null)}function Q0(t,e){if(Fu())return null;E0(t,e,!0)}function pp(){wp(function(){(Et&6)!==0?Cs(Mr,mp):Y0()})}function Ac(){if(la===0){var t=ba;t===0&&(t=Vn,Vn<<=1,(Vn&261888)===0&&(Vn=256)),la=t}return la}function Z0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Xn(t)}function yp(t,e,l,a,i){if(e==="submit"&&l&&l.stateNode===i){var n=Z0((i[ge]||null).action),u=a.submitter;u&&(e=(e=u[ge]||null)?Z0(e.formAction):u.getAttribute("formAction"),e!==null&&(n=e,u=null));var c=new Kn("action","action",null,a,i);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(la!==0){var h=new FormData(i,u);Ro(l,{pending:!0,data:h,method:i.method,action:n},null,h)}}else typeof n=="function"&&(c.preventDefault(),h=new FormData(i,u),Ro(l,{pending:!0,data:h,method:i.method,action:n},n,h))},currentTarget:i}]})}}for(var zc=0;zc<ks.length;zc++){var _c=ks[zc],gp=_c.toLowerCase(),Sp=_c[0].toUpperCase()+_c.slice(1);Je(gp,"on"+Sp)}Je(yf,"onAnimationEnd"),Je(gf,"onAnimationIteration"),Je(Sf,"onAnimationStart"),Je("dblclick","onDoubleClick"),Je("focusin","onFocus"),Je("focusout","onBlur"),Je(Em,"onTransitionRun"),Je(wm,"onTransitionStart"),Je(Dm,"onTransitionCancel"),Je(Mf,"onTransitionEnd"),Ya("onMouseEnter",["mouseout","mouseover"]),Ya("onMouseLeave",["mouseout","mouseover"]),Ya("onPointerEnter",["pointerout","pointerover"]),Ya("onPointerLeave",["pointerout","pointerover"]),da("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),da("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),da("onBeforeInput",["compositionend","keypress","textInput","paste"]),da("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),da("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),da("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pn));function F0(t,e){e=(e&4)!==0;for(var l=0;l<t.length;l++){var a=t[l],i=a.event;a=a.listeners;t:{var n=void 0;if(e)for(var u=a.length-1;0<=u;u--){var c=a[u],h=c.instance,C=c.currentTarget;if(c=c.listener,h!==n&&i.isPropagationStopped())break t;n=c,i.currentTarget=C;try{n(i)}catch(U){kn(U)}i.currentTarget=null,n=h}else for(u=0;u<a.length;u++){if(c=a[u],h=c.instance,C=c.currentTarget,c=c.listener,h!==n&&i.isPropagationStopped())break t;n=c,i.currentTarget=C;try{n(i)}catch(U){kn(U)}i.currentTarget=null,n=h}}}}function yt(t,e){var l=e[Dr];l===void 0&&(l=e[Dr]=new Set);var a=t+"__bubble";l.has(a)||(K0(e,t,2,!1),l.add(a))}function Ec(t,e,l){var a=0;e&&(a|=4),K0(l,t,a,e)}var Ju="_reactListening"+Math.random().toString(36).slice(2);function wc(t){if(!t[Ju]){t[Ju]=!0,Rr.forEach(function(l){l!=="selectionchange"&&(Mp.has(l)||Ec(l,!1,t),Ec(l,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ju]||(e[Ju]=!0,Ec("selectionchange",!1,e))}}function K0(t,e,l,a){switch(Bd(e)){case 2:var i=h1;break;case 8:i=d1;break;default:i=Wc}l=i.bind(null,e,l,t),i=void 0,!Bs||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?t.addEventListener(e,l,{capture:!0,passive:i}):t.addEventListener(e,l,!0):i!==void 0?t.addEventListener(e,l,{passive:i}):t.addEventListener(e,l,!1)}function Dc(t,e,l,a,i){var n=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===i)break;if(u===4)for(u=a.return;u!==null;){var h=u.tag;if((h===3||h===4)&&u.stateNode.containerInfo===i)return;u=u.return}for(;c!==null;){if(u=ha(c),u===null)return;if(h=u.tag,h===5||h===6||h===26||h===27){a=n=u;continue t}c=c.parentNode}}a=a.return}Fr(function(){var C=n,U=Os(l),O=[];t:{var x=xf.get(t);if(x!==void 0){var _=Kn,q=t;switch(t){case"keypress":if(Zn(l)===0)break t;case"keydown":case"keyup":_=im;break;case"focusin":q="focus",_=js;break;case"focusout":q="blur",_=js;break;case"beforeblur":case"afterblur":_=js;break;case"click":if(l.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=Wr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=Fv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=cm;break;case yf:case gf:case Sf:_=Wv;break;case Mf:_=fm;break;case"scroll":case"scrollend":_=Qv;break;case"wheel":_=dm;break;case"copy":case"cut":case"paste":_=Pv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=Pr;break;case"submit":_=sm;break;case"toggle":case"beforetoggle":_=mm}var J=(e&4)!==0,dt=!J&&(t==="scroll"||t==="scrollend"),b=J?x!==null?x+"Capture":null:x;J=[];for(var y=C,z;y!==null;){var R=y;if(z=R.stateNode,R=R.tag,R!==5&&R!==26&&R!==27||z===null||b===null||(R=Gi(y,b),R!=null&&J.push(yn(y,R,z))),dt)break;y=y.return}0<J.length&&(x=new _(x,q,null,l,U),O.push({event:x,listeners:J}))}}if((e&7)===0){t:{if(_=t==="mouseover"||t==="pointerover",x=t==="mouseout"||t==="pointerout",_&&l!==Rs&&(q=l.relatedTarget||l.fromElement)&&(ha(q)||q[Ha]))break t;(x||_)&&(q=U.window===U?U:(_=U.ownerDocument)?_.defaultView||_.parentWindow:window,x?(_=l.relatedTarget||l.toElement,x=C,_=_?ha(_):null,_!==null&&(dt=m(_),J=_.tag,_!==dt||J!==5&&J!==27&&J!==6)&&(_=null)):(x=null,_=C),x!==_&&(J=Wr,R="onMouseLeave",b="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(J=Pr,R="onPointerLeave",b="onPointerEnter",y="pointer"),dt=x==null?q:Bi(x),z=_==null?q:Bi(_),q=new J(R,y+"leave",x,l,U),q.target=dt,q.relatedTarget=z,R=null,ha(U)===C&&(J=new J(b,y+"enter",_,l,U),J.target=z,J.relatedTarget=dt,R=J),dt=R,J=x&&_?Y(x,_,xp):null,x!==null&&J0(O,q,x,J,!1),_!==null&&dt!==null&&J0(O,dt,_,J,!0)))}t:{if(x=C?Bi(C):window,_=x.nodeName&&x.nodeName.toLowerCase(),_==="select"||_==="input"&&x.type==="file")var Q=uf;else if(af(x))if(sf)Q=Am;else{Q=Tm;var Mt=bm}else _=x.nodeName,!_||_.toLowerCase()!=="input"||x.type!=="checkbox"&&x.type!=="radio"?C&&Ns(C.elementType)&&(Q=uf):Q=Cm;if(Q&&(Q=Q(t,C))){nf(O,Q,l,U);break t}Mt&&Mt(t,x,C)}switch(Mt=C?Bi(C):window,t){case"focusin":(af(Mt)||Mt.contentEditable==="true")&&(Ka=Mt,Ks=C,Zi=null);break;case"focusout":Zi=Ks=Ka=null;break;case"mousedown":Js=!0;break;case"contextmenu":case"mouseup":case"dragend":Js=!1,mf(O,l,U);break;case"selectionchange":if(_m)break;case"keydown":case"keyup":mf(O,l,U)}var et;if(qs)t:{switch(t){case"compositionstart":var ut="onCompositionStart";break t;case"compositionend":ut="onCompositionEnd";break t;case"compositionupdate":ut="onCompositionUpdate";break t}ut=void 0}else Fa?ef(t,l)&&(ut="onCompositionEnd"):t==="keydown"&&l.keyCode===229&&(ut="onCompositionStart");ut&&(Ir&&l.locale!=="ko"&&(Fa||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&Fa&&(et=Kr()):(Gl=U,Gs="value"in Gl?Gl.value:Gl.textContent,Fa=!0)),Mt=Wu(C,ut),0<Mt.length&&(ut=new kr(ut,t,null,l,U),O.push({event:ut,listeners:Mt}),et?ut.data=et:(et=lf(l),et!==null&&(ut.data=et)))),(et=ym?gm(t,l):Sm(t,l))&&(ut=Wu(C,"onBeforeInput"),0<ut.length&&(Mt=new kr("onBeforeInput","beforeinput",null,l,U),O.push({event:Mt,listeners:ut}),Mt.data=et)),yp(O,t,C,l,U)}F0(O,e)})}function yn(t,e,l){return{instance:t,listener:e,currentTarget:l}}function Wu(t,e){for(var l=e+"Capture",a=[];t!==null;){var i=t,n=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||n===null||(i=Gi(t,l),i!=null&&a.unshift(yn(t,i,n)),i=Gi(t,e),i!=null&&a.push(yn(t,i,n))),t.tag===3)return a;t=t.return}return[]}function xp(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function J0(t,e,l,a,i){for(var n=e._reactName,u=[];l!==null&&l!==a;){var c=l,h=c.alternate,C=c.stateNode;if(c=c.tag,h!==null&&h===a)break;c!==5&&c!==26&&c!==27||C===null||(h=C,i?(C=Gi(l,n),C!=null&&u.unshift(yn(l,C,h))):i||(C=Gi(l,n),C!=null&&u.push(yn(l,C,h)))),l=l.return}u.length!==0&&t.push({event:e,listeners:u})}var bp=/\r\n?/g,Tp=/\u0000|\uFFFD/g;function W0(t){return(typeof t=="string"?t:""+t).replace(bp,`
`).replace(Tp,"")}function k0(t,e){return e=W0(e),W0(t)===e}function Rt(t,e,l,a,i,n){switch(l){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Xa(t,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Xa(t,""+a);else return;break;case"className":qn(t,"class",a);break;case"tabIndex":qn(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":qn(t,l,a);break;case"style":Qr(t,a,n);return;case"data":if(e!=="object"){qn(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||l!=="href")){t.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(l);break}a=Xn(a),t.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(l==="formAction"?(e!=="input"&&Rt(t,e,"name",i.name,i,null),Rt(t,e,"formEncType",i.formEncType,i,null),Rt(t,e,"formMethod",i.formMethod,i,null),Rt(t,e,"formTarget",i.formTarget,i,null)):(Rt(t,e,"encType",i.encType,i,null),Rt(t,e,"method",i.method,i,null),Rt(t,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(l);break}a=Xn(a),t.setAttribute(l,a);break;case"onClick":a!=null&&(t.onclick=nl);return;case"onScroll":a!=null&&yt("scroll",t);return;case"onScrollEnd":a!=null&&yt("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(l=a.__html,l!=null){if(i.children!=null)throw Error(o(60));n?.__html!==l&&(t.innerHTML=l)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}l=Xn(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,a):t.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,""):t.removeAttribute(l);break;case"capture":case"download":a===!0?t.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(l,a):t.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(l,a):t.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(l):t.setAttribute(l,a);break;case"popover":yt("beforetoggle",t),yt("toggle",t),Yn(t,"popover",a);break;case"xlinkActuate":Ml(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ml(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ml(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ml(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ml(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ml(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ml(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ml(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ml(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Yn(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")l=qv.get(l)||l,Yn(t,l,a);else return}zt=!0}function Uc(t,e,l,a,i,n){switch(l){case"style":Qr(t,a,n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(l=a.__html,l!=null){if(i.children!=null)throw Error(o(60));n?.__html!==l&&(t.innerHTML=l)}}break;case"children":if(typeof a=="string")Xa(t,a);else if(typeof a=="number"||typeof a=="bigint")Xa(t,""+a);else return;break;case"onScroll":a!=null&&yt("scroll",t);return;case"onScrollEnd":a!=null&&yt("scrollend",t);return;case"onClick":a!=null&&(t.onclick=nl);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Or.hasOwnProperty(l))t:{if(l[0]==="o"&&l[1]==="n"&&(i=l.endsWith("Capture"),n=l.slice(2,i?l.length-7:void 0),e=t[ge]||null,e=e!=null?e[l]:null,typeof e=="function"&&t.removeEventListener(n,e,i),typeof a=="function")){typeof e!="function"&&e!==null&&(l in t?t[l]=null:t.hasAttribute(l)&&t.removeAttribute(l)),t.addEventListener(n,a,i);break t}zt=!0,l in t?t[l]=a:a===!0?t.setAttribute(l,""):Yn(t,l,a)}return}zt=!0}function re(t,e,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":yt("error",t),yt("load",t);var a=!1,i=!1,n;for(n in l)if(l.hasOwnProperty(n)){var u=l[n];if(u!=null)switch(n){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:Rt(t,e,n,u,l,null)}}i&&Rt(t,e,"srcSet",l.srcSet,l,null),a&&Rt(t,e,"src",l.src,l,null);return;case"input":yt("invalid",t);var c=n=u=i=null,h=null,C=null;for(a in l)if(l.hasOwnProperty(a)){var U=l[a];if(U!=null)switch(a){case"name":i=U;break;case"type":u=U;break;case"checked":h=U;break;case"defaultChecked":C=U;break;case"value":n=U;break;case"defaultValue":c=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(o(137,e));break;default:Rt(t,e,a,U,l,null)}}jr(t,n,c,h,C,u,i,!1);return;case"select":yt("invalid",t),a=u=n=null;for(i in l)if(l.hasOwnProperty(i)&&(c=l[i],c!=null))switch(i){case"value":n=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:Rt(t,e,i,c,l,null)}e=n,l=u,t.multiple=!!a,e!=null?qa(t,!!a,e,!1):l!=null&&qa(t,!!a,l,!0);return;case"textarea":yt("invalid",t),n=i=a=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":i=c;break;case"children":n=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(o(91));break;default:Rt(t,e,u,c,l,null)}qr(t,a,i,n);return;case"option":for(h in l)if(l.hasOwnProperty(h)&&(a=l[h],a!=null))switch(h){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Rt(t,e,h,a,l,null)}return;case"dialog":yt("beforetoggle",t),yt("toggle",t),yt("cancel",t),yt("close",t);break;case"iframe":case"object":yt("load",t);break;case"video":case"audio":for(a=0;a<pn.length;a++)yt(pn[a],t);break;case"image":yt("error",t),yt("load",t);break;case"details":yt("toggle",t);break;case"embed":case"source":case"link":yt("error",t),yt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(C in l)if(l.hasOwnProperty(C)&&(a=l[C],a!=null))switch(C){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:Rt(t,e,C,a,l,null)}return;default:if(Ns(e)){for(U in l)l.hasOwnProperty(U)&&(a=l[U],a!==void 0&&Uc(t,e,U,a,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(a=l[c],a!=null&&Rt(t,e,c,a,l,null))}var Cp={};function Ap(t,e,l,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,n=null,u=null,c=null,h=null,C=null,U=null;for(_ in l){var O=l[_];if(l.hasOwnProperty(_)&&O!=null)switch(_){case"checked":break;case"value":break;case"defaultValue":h=O;default:a.hasOwnProperty(_)||Rt(t,e,_,null,a,O)}}for(var x in a){var _=a[x];if(O=l[x],a.hasOwnProperty(x)&&(_!=null||O!=null))switch(x){case"type":_!==O&&(zt=!0),n=_;break;case"name":_!==O&&(zt=!0),i=_;break;case"checked":_!==O&&(zt=!0),C=_;break;case"defaultChecked":_!==O&&(zt=!0),U=_;break;case"value":_!==O&&(zt=!0),u=_;break;case"defaultValue":_!==O&&(zt=!0),c=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(o(137,e));break;default:_!==O&&Rt(t,e,x,_,a,O)}}Ds(t,u,c,h,C,U,n,i);return;case"select":_=u=c=x=null;for(n in l)if(h=l[n],l.hasOwnProperty(n)&&h!=null)switch(n){case"value":break;case"multiple":_=h;default:a.hasOwnProperty(n)||Rt(t,e,n,null,a,h)}for(i in a)if(n=a[i],h=l[i],a.hasOwnProperty(i)&&(n!=null||h!=null))switch(i){case"value":n!==h&&(zt=!0),x=n;break;case"defaultValue":n!==h&&(zt=!0),c=n;break;case"multiple":n!==h&&(zt=!0),u=n;default:n!==h&&Rt(t,e,i,n,a,h)}e=c,l=u,a=_,x!=null?qa(t,!!l,x,!1):!!a!=!!l&&(e!=null?qa(t,!!l,e,!0):qa(t,!!l,l?[]:"",!1));return;case"textarea":_=x=null;for(c in l)if(i=l[c],l.hasOwnProperty(c)&&i!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Rt(t,e,c,null,a,i)}for(u in a)if(i=a[u],n=l[u],a.hasOwnProperty(u)&&(i!=null||n!=null))switch(u){case"value":i!==n&&(zt=!0),x=i;break;case"defaultValue":i!==n&&(zt=!0),_=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(o(91));break;default:i!==n&&Rt(t,e,u,i,a,n)}Yr(t,x,_);return;case"option":for(var q in l)if(x=l[q],l.hasOwnProperty(q)&&x!=null&&!a.hasOwnProperty(q))switch(q){case"selected":t.selected=!1;break;default:Rt(t,e,q,null,a,x)}for(h in a)if(x=a[h],_=l[h],a.hasOwnProperty(h)&&x!==_&&(x!=null||_!=null))switch(h){case"selected":x!==_&&(zt=!0),t.selected=x&&typeof x!="function"&&typeof x!="symbol";break;default:Rt(t,e,h,x,a,_)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in l)x=l[J],l.hasOwnProperty(J)&&x!=null&&!a.hasOwnProperty(J)&&Rt(t,e,J,null,a,x);for(C in a)if(x=a[C],_=l[C],a.hasOwnProperty(C)&&x!==_&&(x!=null||_!=null))switch(C){case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(o(137,e));break;default:Rt(t,e,C,x,a,_)}return;default:if(Ns(e)){for(var dt in l)x=l[dt],l.hasOwnProperty(dt)&&x!==void 0&&!a.hasOwnProperty(dt)&&Uc(t,e,dt,void 0,a,x);for(U in a)x=a[U],_=l[U],!a.hasOwnProperty(U)||x===_||x===void 0&&_===void 0||Uc(t,e,U,x,a,_);return}}for(var b in l)x=l[b],l.hasOwnProperty(b)&&x!=null&&!a.hasOwnProperty(b)&&Rt(t,e,b,null,a,x);for(O in a)x=a[O],_=l[O],!a.hasOwnProperty(O)||x===_||x==null&&_==null||Rt(t,e,O,x,a,_)}function P0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zp(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var i=l[a],n=i.transferSize,u=i.initiatorType,c=i.duration;if(n&&c&&P0(u)){for(u=0,c=i.responseEnd,a+=1;a<l.length;a++){var h=l[a],C=h.startTime;if(C>c)break;var U=h.transferSize,O=h.initiatorType;U&&P0(O)&&(h=h.responseEnd,u+=U*(h<c?1:(c-C)/(h-C)))}if(--a,e+=8*(n+u)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Nc=null,Rc=null;function gn(t){return t.nodeType===9?t:t.ownerDocument}function I0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function td(t,e,l,a){return l=gn(l).createElement(t),l[ne]=a,l[ge]=e,re(l,t,e),te(l),l}function Oc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vc=null;function _p(){var t=window.event;return t&&t.type==="popstate"?t===Vc?!1:(Vc=t,!0):(Vc=null,!1)}var Bc=typeof setTimeout=="function"?setTimeout:void 0,Ep=typeof clearTimeout=="function"?clearTimeout:void 0,ed=typeof Promise=="function"?Promise:void 0,ld=typeof requestAnimationFrame=="function"?requestAnimationFrame:Bc,wp=typeof queueMicrotask=="function"?queueMicrotask:typeof ed<"u"?function(t){return ed.resolve(null).then(t).catch(Dp)}:Bc;function Dp(t){setTimeout(function(){throw t})}function aa(t){return t==="head"}function ad(t,e){var l=e,a=0;do{var i=l.nextSibling;if(t.removeChild(l),i&&i.nodeType===8)if(l=i.data,l==="/$"||l==="/&"){if(a===0){t.removeChild(i),zi(e);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")Qc(t.ownerDocument.documentElement);else if(l==="head"){l=t.ownerDocument.head,Qc(l);for(var n=l.firstChild;n;){var u=n.nextSibling,c=n.nodeName;n[Vi]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&n.rel.toLowerCase()==="stylesheet"||l.removeChild(n),n=u}}else l==="body"&&Qc(t.ownerDocument.body);l=i}while(l);zi(e)}function id(t,e){var l=t;t=0;do{var a=l.nextSibling;if(l.nodeType===1?e?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(e?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(t===0)break;t--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||t++;l=a}while(l)}function nd(t,e,l){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,l!=null&&(t.style.viewTransitionClass=l),l=getComputedStyle(t),l.display==="inline"){if(e=t.getClientRects(),e.length===1)var a=1;else for(var i=a=0;i<e.length;i++){var n=e[i];0<n.width&&0<n.height&&a++}a===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+l.paddingTop,t.marginBottom="-"+l.paddingBottom)}}function ud(t,e){t=t.style,e=e.style;var l=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=l==null||typeof l=="boolean"?"":(""+l).trim(),l=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=l==null||typeof l=="boolean"?"":(""+l).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(l=e.display,t.display=l==null||typeof l=="boolean"?"":l,l=e.margin,l!=null?t.margin=l:(l=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=l==null||typeof l=="boolean"?"":l,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Up(t,e,l){return l=l.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=l.innerHeight&&t.left<=l.innerWidth}}function Gc(t){var e=t.getBoundingClientRect(),l=getComputedStyle(t);return Up(e,l,t)}function Np(t){return t.documentElement.clientHeight}function Rp(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Op(t,e,l,a,i,n,u,c,h){var C=e.nodeType===9?e:e.ownerDocument;try{var U=C.startViewTransition({update:function(){var x=C.defaultView,_=x.navigation&&x.navigation.transition,q=C.fonts.status;a();var J=[];if(q==="loaded"&&(Np(C),C.fonts.status==="loading"&&J.push(C.fonts.ready)),q=J.length,t!==null)for(var dt=t.suspenseyImages,b=0,y=0;y<dt.length;y++){var z=dt[y];if(!z.complete){var R=z.getBoundingClientRect();if(0<R.bottom&&0<R.right&&R.top<x.innerHeight&&R.left<x.innerWidth){if(b+=_d(z),b>Iu){J.length=q;break}z=new Promise(Rp.bind(z)),J.push(z)}}}if(0<J.length)return x=Promise.race([Promise.all(J),new Promise(function(Q){return setTimeout(Q,500)})]).then(i,i),(_?Promise.allSettled([_.finished,x]):x).then(n,n);if(i(),_)return _.finished.then(n,n);n()},types:l});C.__reactViewTransition=U;var O=[];return U.ready.then(function(){for(var x=C.documentElement.getAnimations({subtree:!0}),_=0;_<x.length;_++){var q=x[_],J=q.effect,dt=J.pseudoElement;if(dt!=null&&dt.startsWith("::view-transition")){O.push(q),q=J.getKeyframes();for(var b=dt=void 0,y=!0,z=0;z<q.length;z++){var R=q[z],Q=R.width;if(dt===void 0)dt=Q;else if(dt!==Q){y=!1;break}if(Q=R.height,b===void 0)b=Q;else if(b!==Q){y=!1;break}delete R.width,delete R.height,R.transform==="none"&&delete R.transform}y&&dt!==void 0&&b!==void 0&&(J.setKeyframes(q),y=getComputedStyle(J.target,J.pseudoElement),y.width!==dt||y.height!==b)&&(y=q[0],y.width=dt,y.height=b,y=q[q.length-1],y.width=dt,y.height=b,J.setKeyframes(q))}}u()},function(x){C.__reactViewTransition===U&&(C.__reactViewTransition=null);try{if(typeof x=="object"&&x!==null)switch(x.name){case"InvalidStateError":(x.message==="View transition was skipped because document visibility state is hidden."||x.message==="Skipping view transition because document visibility state has become hidden."||x.message==="Skipping view transition because viewport size changed."||x.message==="Transition was aborted because of invalid state")&&(x=null)}x!==null&&h(x)}finally{a(),i(),u()}}),U.finished.finally(function(){for(var x=0;x<O.length;x++)O[x].cancel();C.__reactViewTransition===U&&(C.__reactViewTransition=null),c()}),U}catch{return a(),i(),u(),null}}function Ra(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ra.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:B({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Ra.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,l=t.getAnimations({subtree:!0}),a=[],i=0;i<l.length;i++){var n=l[i].effect;n!==null&&n.target===t&&n.pseudoElement===e&&a.push(l[i])}return a},Ra.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sd(t){return{name:t,group:new Ra("group",t),imagePair:new Ra("image-pair",t),old:new Ra("old",t),new:new Ra("new",t)}}function Ve(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ve.prototype.addEventListener=function(t,e,l){var a=null,i=null;if(!(l!=null&&typeof l!="boolean"&&(a=l.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(cd(n,t,e,l)===-1){var u=this,c=e;l!=null&&typeof l!="boolean"&&l.once===!0&&(c=function(h){u.removeEventListener(t,e,l),typeof e=="function"?e.call(this,h):e.handleEvent(h)}),a!==null&&(i=u.removeEventListener.bind(u,t,e,l),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Mi(l),n.push({type:t,listener:e,optionsOrUseCapture:l,attachedListener:c,cleanup:i}),f(this._fragmentFiber.child,!1,Vp,t,c,a)}this._eventListeners=n}};function Vp(t,e,l,a){return j(t).addEventListener(e,l,a),!1}Ve.prototype.removeEventListener=function(t,e,l){var a=this._eventListeners;if(a!==null&&(e=cd(a,t,e,l),e!==-1)){var i=a[e];l=i.attachedListener;var n=i.cleanup;i=Mi(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,Bp,t,l,i),a.splice(e,1),n!==null&&n()}};function Bp(t,e,l,a){return j(t).removeEventListener(e,l,a),!1}function Mi(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function od(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function cd(t,e,l,a){if(t.length===0)return-1;a=od(a);for(var i=0;i<t.length;i++){var n=t[i];if(n.type===e&&n.listener===l&&od(n.optionsOrUseCapture)===a)return i}return-1}Ve.prototype.dispatchEvent=function(t){var e=E(this._fragmentFiber);if(e===null)return!0;e=j(e);var l=this._eventListeners;if(l!==null&&0<l.length||!t.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(l)for(var i=0;i<l.length;i++){var n=l[i];a.addEventListener(n.type,n.attachedListener,Mi(n.optionsOrUseCapture))}if(e.appendChild(a),t=a.dispatchEvent(t),l)for(i=0;i<l.length;i++)n=l[i],a.removeEventListener(n.type,n.attachedListener,Mi(n.optionsOrUseCapture));return e.removeChild(a),t}return e.dispatchEvent(t)},Ve.prototype.focus=function(t){f(this._fragmentFiber.child,!0,rd,t,void 0,void 0)};function rd(t,e){return t.tag===6?!1:(t=j(t),Jp(t,e))}Ve.prototype.focusLast=function(t){var e=[];f(this._fragmentFiber.child,!0,Hc,e,void 0,void 0);for(var l=e.length-1;0<=l&&!rd(e[l],t);l--);};function Hc(t,e){return e.push(t),!1}Ve.prototype.blur=function(){var t=E(this._fragmentFiber);t!==null&&(t=j(t),t=gn(t).activeElement,t!==null&&f(this._fragmentFiber.child,!1,Gp,t,void 0,void 0))};function Gp(t,e){return t.tag===6?!1:(t=j(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Ve.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),f(this._fragmentFiber.child,!1,Hp,t,void 0,void 0)};function Hp(t,e){return t.tag===6||(t=j(t),e.observe(t)),!1}Ve.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),f(this._fragmentFiber.child,!1,Lp,t,void 0,void 0);for(var l=e=0;l<$e.length;l++){var a=$e[l];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):$e[e++]=a}$e.length=e}};function Lp(t,e){return t.tag===6||(t=j(t),e.unobserve(t)),!1}var $e=[],Lc=!1;function jp(t,e,l){$e.push({fragmentInstance:t,observer:e,instance:l}),Lc||(Lc=!0,Wp(function(){Lc=!1;var a=$e;$e=[];for(var i=0;i<a.length;i++){var n=a[i];n.observer.unobserve(n.instance)}}))}Ve.prototype.getClientRects=function(){var t=[];return f(this._fragmentFiber.child,!1,Yp,t,void 0,void 0),t};function Yp(t,e){if(t.tag===6){t=t.stateNode;var l=t.ownerDocument.createRange();l.selectNodeContents(t),e.push.apply(e,l.getClientRects())}else t=j(t),e.push.apply(e,t.getClientRects());return!1}Ve.prototype.getRootNode=function(t){var e=E(this._fragmentFiber);return e===null?this:j(e).getRootNode(t)},Ve.prototype.compareDocumentPosition=function(t){var e=E(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var l=[];f(this._fragmentFiber.child,!1,Hc,l,void 0,void 0);var a=j(e);if(l.length===0){if(l=a,N(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(l=e)}e=this._fragmentFiber;var i=a=l.compareDocumentPosition(t);return l===t?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(l=H(e)[1],l===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=j(l).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=j(l[0]),i=j(l[l.length-1]);var n=N(this._fragmentFiber)?e.parentElement:a;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=n.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(t),c=i.compareDocumentPosition(t),h=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&n&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===t||n&&i===t||h||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===t||!n&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||qp(e,this._fragmentFiber,l[0],l[l.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function qp(t,e,l,a,i){var n=ha(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(l=!!n)t:{for(;n!==null;){if(n.tag===7&&(n===e||n.alternate===e)){l=!0;break t}n=n.return}l=!1}return l}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=i.ownerDocument,i===n||i===n.documentElement||i===n.body;t:{for(n=e,e=E(e);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==e&&n.alternate!==e)){n=!0;break t}n=n.return}n=!1}return n}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!n)&&!(e=n===l)&&(e=Y(l,n,Z),e===null?e=!1:(f(e,!0,st,n,l),n=$,$=null,e=n!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!n)&&!(e=n===a)&&(e=Y(a,n,Z),e===null?e=!1:(f(e,!0,k,n,a),n=$,K=$=null,e=n!==null)),e):!1}function fd(t,e){var l=t.ownerDocument.createRange();l.selectNodeContents(t),t=l.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ve.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(o(566));var e=[];f(this._fragmentFiber.child,!1,Hc,e,void 0,void 0);var l=t!==!1;if(e.length===0){var a=H(this._fragmentFiber);if(a=l?a[1]||a[0]||E(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=j(a),fd(t,l);return}if(a=j(a),a.nodeType!==9){if(a.nodeType===11){l="host"in a?a.host:null,l!==null&&l.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=l?e.length-1:0;a!==(l?-1:e.length);){var i=e[a];i.tag===6?(i=j(i),fd(i,l)):j(i).scrollIntoView(t),a+=l?-1:1}};function Xp(t,e){return t=j(t),hd(t,e),!1}function hd(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function dd(t,e){var l=e._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a];t.addEventListener(i.type,i.attachedListener,Mi(i.optionsOrUseCapture))}t.nodeType!==3&&(l=e._observers,l!==null&&l.forEach(function(n){for(var u=0,c=0;c<$e.length;c++){var h=$e[c];(h.fragmentInstance!==e||h.observer!==n||h.instance!==t)&&($e[u++]=h)}$e.length=u,n.observe(t)}),hd(t,e))}function Qp(t,e){var l=e._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a];t.removeEventListener(i.type,i.attachedListener,Mi(i.optionsOrUseCapture))}t.nodeType!==3&&(l=e._observers,l!==null&&l.forEach(function(n){typeof n.rootMargin=="string"?jp(e,n,t):n.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function jc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var l=e;switch(e=e.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":jc(l),jn(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}t.removeChild(l)}}function Zp(t,e,l,a){for(;t.nodeType===1;){var i=l;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[Vi])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(n=t.getAttribute("rel"),n==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(n!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(n=t.getAttribute("src"),(n!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&n&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var n=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===n)return t}else return t;if(t=Xe(t.nextSibling),t===null)break}return null}function Fp(t,e,l){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!l||(t=Xe(t.nextSibling),t===null))return null;return t}function vd(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Xe(t.nextSibling),t===null))return null;return t}function Yc(t){return t.data==="$?"||t.data==="$~"}function qc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Kp(t,e){var l=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||l.readyState!=="loading")e();else{var a=function(){e(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Xe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Xc=null;function md(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var l=t.data;if(l==="/$"||l==="/&"){if(e===0)return Xe(t.nextSibling);e--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||e++}t=t.nextSibling}return null}function pd(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var l=t.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(e===0)return t;e--}else l!=="/$"&&l!=="/&"||e++}t=t.previousSibling}return null}function Jp(t,e){function l(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",l,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",l,!0)}return a}function Wp(t){ld(function(){ld(function(e){return t(e)})})}function yd(t,e,l){switch(e=gn(l),t){case"html":if(t=e.documentElement,!t)throw Error(o(452));return t;case"head":if(t=e.head,!t)throw Error(o(453));return t;case"body":if(t=e.body,!t)throw Error(o(454));return t;default:throw Error(o(451))}}function gd(t,e,l){for(var a in l){var i=l[a];l.hasOwnProperty(a)&&i!=null&&Rt(t,e,a,null,Cp,i)}l.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===nl&&(t.onclick=null),jn(t)}function Qc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);jn(t)}var Qe=new Map,Sd=new Set;function Sn(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Rl=ot.d;ot.d={f:kp,r:Pp,D:Ip,C:$p,L:t1,m:e1,X:a1,S:l1,M:i1};function kp(){var t=Rl.f(),e=Xu();return t||e}function Pp(t){var e=La(t);e!==null&&e.tag===5&&e.type==="form"?xh(e):Rl.r(t)}var xi=typeof document>"u"?null:document;function Md(t,e,l){var a=xi;if(a&&typeof e=="string"&&e){var i=Be(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof l=="string"&&(i+='[crossorigin="'+l+'"]'),Sd.has(i)||(Sd.add(i),t={rel:t,crossOrigin:l,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),re(e,"link",t),te(e),a.head.appendChild(e)))}}function Ip(t){Rl.D(t),Md("dns-prefetch",t,null)}function $p(t,e){Rl.C(t,e),Md("preconnect",t,e)}function t1(t,e,l){Rl.L(t,e,l);var a=xi;if(a&&t&&e){var i='link[rel="preload"][as="'+Be(e)+'"]';e==="image"&&l&&l.imageSrcSet?(i+='[imagesrcset="'+Be(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(i+='[imagesizes="'+Be(l.imageSizes)+'"]')):i+='[href="'+Be(t)+'"]';var n=i;switch(e){case"style":n=bi(t);break;case"script":n=Ti(t)}if(!(Qe.has(n)||(t=B({rel:"preload",href:e==="image"&&l&&l.imageSrcSet?void 0:t,as:e},l),Qe.set(n,t),a.querySelector(i)!==null||e==="style"&&a.querySelector(Mn(n))||e==="script"&&a.querySelector(xn(n))))){var u=a.createElement("link");re(u,"link",t),e==="style"&&(u[Ln]=!0,u.onload=u.onerror=function(){Nr(u)}),te(u),a.head.appendChild(u)}}}function e1(t,e){Rl.m(t,e);var l=xi;if(l&&t){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Be(a)+'"][href="'+Be(t)+'"]',n=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Ti(t)}if(!Qe.has(n)&&(t=B({rel:"modulepreload",href:t},e),Qe.set(n,t),l.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(xn(n)))return}a=l.createElement("link"),re(a,"link",t),te(a),l.head.appendChild(a)}}}function l1(t,e,l){Rl.S(t,e,l);var a=xi;if(a&&t){var i=ja(a).hoistableStyles,n=bi(t);e=e||"default";var u=i.get(n);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(Mn(n)))c.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":e},l),(l=Qe.get(n))&&Zc(t,l);var h=u=a.createElement("link");te(h),re(h,"link",t),h._p=new Promise(function(C,U){h.onload=C,h.onerror=U}),h.addEventListener("load",function(){c.loading|=1}),h.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ku(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},i.set(n,u)}}}function a1(t,e){Rl.X(t,e);var l=xi;if(l&&t){var a=ja(l).hoistableScripts,i=Ti(t),n=a.get(i);n||(n=l.querySelector(xn(i)),n||(t=B({src:t,async:!0},e),(e=Qe.get(i))&&Fc(t,e),n=l.createElement("script"),te(n),re(n,"link",t),l.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(i,n))}}function i1(t,e){Rl.M(t,e);var l=xi;if(l&&t){var a=ja(l).hoistableScripts,i=Ti(t),n=a.get(i);n||(n=l.querySelector(xn(i)),n||(t=B({src:t,async:!0,type:"module"},e),(e=Qe.get(i))&&Fc(t,e),n=l.createElement("script"),te(n),re(n,"link",t),l.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(i,n))}}function xd(t,e,l,a){var i=(i=Ol.current)?Sn(i):null;if(!i)throw Error(o(446));switch(t){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=bi(l.href),e=ja(i).hoistableStyles,a=e.get(l),a||(a={type:"style",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){t=bi(l.href);var n=ja(i).hoistableStyles,u=n.get(t);if(u||(i=i.ownerDocument||i,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(t,u),(n=i.querySelector(Mn(t)))?n._p||(u.instance=n,u.state.loading=5):(n=Qe.get(t),n||(n={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Qe.set(t,n)),n1(i,t,n,u.state))),e&&a===null)throw Error(o(528,""));return u}if(e&&a!==null)throw Error(o(529,""));return null;case"script":return e=l.async,l=l.src,typeof l=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(l=Ti(l),e=ja(i).hoistableScripts,a=e.get(l),a||(a={type:"script",instance:null,count:0,state:null},e.set(l,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,t))}}function bi(t){return'href="'+Be(t)+'"'}function Mn(t){return'link[rel="stylesheet"]['+t+"]"}function bd(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function n1(t,e,l,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ln]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[Ln]=!0,e.onload=e.onerror=Nr.bind(null,e),re(e,"link",l),te(e),t.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function Ti(t){return'[src="'+Be(t)+'"]'}function xn(t){return"script[async]"+t}function Td(t,e,l){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Be(l.href)+'"]');if(a)return e.instance=a,te(a),a;var i=B({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),te(a),re(a,"style",i),ku(a,l.precedence,t),e.instance=a;case"stylesheet":i=bi(l.href);var n=t.querySelector(Mn(i));if(n)return e.state.loading|=4,e.instance=n,te(n),n;a=bd(l),(i=Qe.get(i))&&Zc(a,i),n=(t.ownerDocument||t).createElement("link"),te(n);var u=n;return u._p=new Promise(function(c,h){u.onload=c,u.onerror=h}),re(n,"link",a),e.state.loading|=4,ku(n,l.precedence,t),e.instance=n;case"script":return n=Ti(l.src),(i=t.querySelector(xn(n)))?(e.instance=i,te(i),i):(a=l,(i=Qe.get(n))&&(a=B({},l),Fc(a,i)),t=t.ownerDocument||t,i=t.createElement("script"),te(i),re(i,"link",a),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(o(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,ku(a,l.precedence,t));return e.instance}function ku(t,e,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,n=i,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)n=c;else if(n!==i)break}n?n.parentNode.insertBefore(t,n.nextSibling):(e=l.nodeType===9?l.head:l,e.insertBefore(t,e.firstChild))}function Zc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Fc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Pu=null;function Cd(t,e,l){if(Pu===null){var a=new Map,i=Pu=new Map;i.set(l,a)}else i=Pu,a=i.get(l),a||(a=new Map,i.set(l,a));if(a.has(t))return a;for(a.set(t,null),l=l.getElementsByTagName(t),i=0;i<l.length;i++){var n=l[i];if(!(n[Vi]||n[ne]||t==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var u=n.getAttribute(e)||"";u=t+u;var c=a.get(u);c?c.push(n):a.set(u,[n])}}return a}function Kc(t,e,l){t=t.ownerDocument||t,t.head.insertBefore(l,e==="title"?t.querySelector("head > title"):null)}function u1(t,e,l){if(l===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Ad(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function zd(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function _d(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ed(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=_d(e),t.suspenseyImages.push(e)),t=c1.bind(t),e.decode().then(t,t))}function s1(t,e,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var i=bi(a.href),n=e.querySelector(Mn(i));if(n){e=n._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=bn.bind(t),e.then(t,t)),l.state.loading|=4,l.instance=n,te(n);return}n=e.ownerDocument||e,a=bd(a),(i=Qe.get(i))&&Zc(a,i),n=n.createElement("link"),te(n);var u=n;u._p=new Promise(function(c,h){u.onload=c,u.onerror=h}),re(n,"link",a),l.instance=n}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(l,e),(e=l.state.preload)&&(l.state.loading&3)===0&&(t.count++,l=bn.bind(t),e.addEventListener("load",l),e.addEventListener("error",l))}}var Iu=0;function o1(t,e){return t.stylesheets&&t.count===0&&ts(t,t.stylesheets),0<t.count||0<t.imgCount?function(l){var a=setTimeout(function(){if(t.stylesheets&&ts(t,t.stylesheets),t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}},6e4+e);0<t.imgBytes&&Iu===0&&(Iu=62500*zp());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ts(t,t.stylesheets),t.unsuspend)){var n=t.unsuspend;t.unsuspend=null,n()}},(t.imgBytes>Iu?50:800)+e);return t.unsuspend=l,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function wd(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ts(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function bn(){this.count--,wd(this)}function c1(){this.imgCount--,wd(this)}var $u=null;function ts(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$u=new Map,e.forEach(r1,t),$u=null,bn.call(t))}function r1(t,e){if(!(e.state.loading&4)){var l=$u.get(t);if(l)var a=l.get(null);else{l=new Map,$u.set(t,l);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<i.length;n++){var u=i[n];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(l.set(u.dataset.precedence,u),a=u)}a&&l.set(null,a)}i=e.instance,u=i.getAttribute("data-precedence"),n=l.get(u)||a,n===a&&l.set(null,i),l.set(u,i),this.count++,a=bn.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),n?n.parentNode.insertBefore(i,n.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var Ci={$$typeof:xt,Provider:null,Consumer:null,_currentValue:gl,_currentValue2:gl,_threadCount:0};function f1(t,e,l,a,i,n,u,c,h){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zs(0),this.hiddenUpdates=zs(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=n,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function Dd(t,e,l,a,i,n,u,c,h,C,U,O){return t=new f1(t,e,l,u,h,C,U,O,c),e=1,n===!0&&(e|=24),n=Se(3,null,null,e),t.current=n,n.stateNode=t,e=so(),e.refCount++,t.pooledCache=e,e.refCount++,n.memoizedState={element:a,isDehydrated:l,cache:e},fo(n),t}function Ud(t){return t?(t=ka,t):ka}function Nd(t,e,l,a,i,n){i=Ud(i),a.context===null?a.context=i:a.pendingContext=i,a=Zl(e),a.payload={element:l},n=n===void 0?null:n,n!==null&&(a.callback=n),l=Fl(t,a,e),l!==null&&(Te(l,t,e),Ii(l,t,e))}function Rd(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<e?l:e}}function Jc(t,e){Rd(t,e),(t=t.alternate)&&Rd(t,e)}function Od(t){if(t.tag===13||t.tag===31){var e=pa(t,67108864);e!==null&&Te(e,t,67108864),Jc(t,67108864)}}function Vd(t){if(t.tag===13||t.tag===31){var e=Oe();e=_s(e);var l=pa(t,e);l!==null&&Te(l,t,e),Jc(t,e)}}var Ai=!0;function h1(t,e,l,a){var i=I.T;I.T=null;var n=ot.p;try{ot.p=2,Wc(t,e,l,a)}finally{ot.p=n,I.T=i}}function d1(t,e,l,a){var i=I.T;I.T=null;var n=ot.p;try{ot.p=8,Wc(t,e,l,a)}finally{ot.p=n,I.T=i}}function Wc(t,e,l,a){if(Ai){var i=kc(a);if(i===null)Dc(t,e,a,es,l),Gd(t,a);else if(m1(i,t,e,l,a))a.stopPropagation();else if(Gd(t,a),e&4&&-1<v1.indexOf(t)){for(;i!==null;){var n=La(i);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var u=fa(n.pendingLanes);if(u!==0){var c=n;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var h=1<<31-_e(u);c.entanglements[1]|=h,u&=~h}ml(n),(Et&6)===0&&(ju=Ae()+500,mn(0))}}break;case 31:case 13:c=pa(n,2),c!==null&&Te(c,n,2),Xu(),Jc(n,2)}if(n=kc(a),n===null&&Dc(t,e,a,es,l),n===i)break;i=n}i!==null&&a.stopPropagation()}else Dc(t,e,a,null,l)}}function kc(t){return t=Os(t),Pc(t)}var es=null;function Pc(t){if(es=null,t=ha(t),t!==null){var e=m(t);if(e===null)t=null;else{var l=e.tag;if(l===13){if(t=A(e),t!==null)return t;t=null}else if(l===31){if(t=T(e),t!==null)return t;t=null}else if(l===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return es=t,null}function Bd(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zv()){case Mr:return 2;case xr:return 8;case On:case _v:return 32;case br:return 268435456;default:return 32}default:return 32}}var Ic=!1,ia=null,na=null,ua=null,Tn=new Map,Cn=new Map,sa=[],v1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gd(t,e){switch(t){case"focusin":case"focusout":ia=null;break;case"dragenter":case"dragleave":na=null;break;case"mouseover":case"mouseout":ua=null;break;case"pointerover":case"pointerout":Tn.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cn.delete(e.pointerId)}}function An(t,e,l,a,i,n){return t===null||t.nativeEvent!==n?(t={blockedOn:e,domEventName:l,eventSystemFlags:a,nativeEvent:n,targetContainers:[i]},e!==null&&(e=La(e),e!==null&&Od(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function m1(t,e,l,a,i){switch(e){case"focusin":return ia=An(ia,t,e,l,a,i),!0;case"dragenter":return na=An(na,t,e,l,a,i),!0;case"mouseover":return ua=An(ua,t,e,l,a,i),!0;case"pointerover":var n=i.pointerId;return Tn.set(n,An(Tn.get(n)||null,t,e,l,a,i)),!0;case"gotpointercapture":return n=i.pointerId,Cn.set(n,An(Cn.get(n)||null,t,e,l,a,i)),!0}return!1}function Hd(t){var e=ha(t.target);if(e!==null){var l=m(e);if(l!==null){if(e=l.tag,e===13){if(e=A(l),e!==null){t.blockedOn=e,wr(t.priority,function(){Vd(l)});return}}else if(e===31){if(e=T(l),e!==null){t.blockedOn=e,wr(t.priority,function(){Vd(l)});return}}else if(e===3&&l.stateNode.current.memoizedState.isDehydrated){t.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ls(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var l=kc(t.nativeEvent);if(l===null){l=t.nativeEvent;var a=new l.constructor(l.type,l);Rs=a,l.target.dispatchEvent(a),Rs=null}else return e=La(l),e!==null&&Od(e),t.blockedOn=l,!1;e.shift()}return!0}function Ld(t,e,l){ls(t)&&l.delete(e)}function p1(){Ic=!1,ia!==null&&ls(ia)&&(ia=null),na!==null&&ls(na)&&(na=null),ua!==null&&ls(ua)&&(ua=null),Tn.forEach(Ld),Cn.forEach(Ld)}function as(t,e){t.blockedOn===e&&(t.blockedOn=null,Ic||(Ic=!0,p.unstable_scheduleCallback(p.unstable_NormalPriority,p1)))}var is=null;function jd(t){is!==t&&(is=t,p.unstable_scheduleCallback(p.unstable_NormalPriority,function(){is===t&&(is=null);for(var e=0;e<t.length;e+=3){var l=t[e],a=t[e+1],i=t[e+2];if(typeof a!="function"){if(Pc(a||l)===null)continue;break}var n=La(l);n!==null&&(t.splice(e,3),e-=3,Ro(n,{pending:!0,data:i,method:l.method,action:a},a,i))}}))}function zi(t){function e(h){return as(h,t)}ia!==null&&as(ia,t),na!==null&&as(na,t),ua!==null&&as(ua,t),Tn.forEach(e),Cn.forEach(e);for(var l=0;l<sa.length;l++){var a=sa[l];a.blockedOn===t&&(a.blockedOn=null)}for(;0<sa.length&&(l=sa[0],l.blockedOn===null);)Hd(l),l.blockedOn===null&&sa.shift();if(l=(t.ownerDocument||t).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var i=l[a],n=l[a+1],u=i[ge]||null;if(typeof n=="function")u||jd(l);else if(u){var c=null;if(n&&n.hasAttribute("formAction")){if(i=n,u=n[ge]||null)c=u.formAction;else if(Pc(i)!==null)continue}else c=u.action;typeof c=="function"?l[a+1]=c:(l.splice(a,3),a-=3),jd(l)}}}function Yd(){function t(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(u){return i=u})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function $c(t){this._internalRoot=t}ns.prototype.render=$c.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(o(409));var l=e.current,a=Oe();Nd(l,a,t,e,null,null)},ns.prototype.unmount=$c.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Nd(t.current,2,null,t,null,null),Xu(),e[Ha]=null}};function ns(t){this._internalRoot=t}ns.prototype.unstable_scheduleHydration=function(t){if(t){var e=Er();t={blockedOn:null,target:t,priority:e};for(var l=0;l<sa.length&&e!==0&&e<sa[l].priority;l++);sa.splice(l,0,t),l===0&&Hd(t)}};var qd=s.version;if(qd!=="19.3.1")throw Error(o(527,qd,"19.3.1"));ot.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=g(e),t=t!==null?M(t):null,t=t===null?null:t.stateNode,t};var y1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var us=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!us.isDisabled&&us.supportsFiber)try{Ni=us.inject(y1),ze=us}catch{}}return _n.createRoot=function(t,e){if(!v(t))throw Error(o(299));var l=!1,a="",i=Uh,n=Nh,u=Rh;return e!=null&&(e.unstable_strictMode===!0&&(l=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(n=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=Dd(t,1,!1,null,null,l,a,null,i,n,u,Yd),t[Ha]=e.current,wc(t),new $c(e)},_n.hydrateRoot=function(t,e,l){if(!v(t))throw Error(o(299));var a=!1,i="",n=Uh,u=Nh,c=Rh,h=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(i=l.identifierPrefix),l.onUncaughtError!==void 0&&(n=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(h=l.formState)),e=Dd(t,1,!0,e,l??null,a,i,h,n,u,c,Yd),e.context=Ud(null),l=e.current,a=Oe(),a=_s(a),i=Zl(a),i.callback=null,Fl(l,i,a),l=a,e.current.lanes=l,Oi(e,l),ml(e),t[Ha]=e.current,wc(t),new ns(e)},_n.version="19.3.1",_n}var tv;function X1(){if(tv)return lr.exports;tv=1;function p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p)}catch(s){console.error(s)}}return p(),lr.exports=q1(),lr.exports}var Q1=X1();function Z1({spec:p,copy:s,onClose:r}){return ft.useEffect(()=>{if(!p)return;const o=v=>{v.key==="Escape"&&r()};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[p,r]),V.jsx("aside",{className:`dossier ${p?"is-open":""}`,"aria-hidden":!p,"aria-label":p?p.title:"Archive details",children:p&&V.jsxs(V.Fragment,{children:[V.jsxs("div",{className:"dossier__head",children:[V.jsxs("span",{className:"dossier__tag",children:[p.code," — ",p.title]}),V.jsxs("button",{type:"button",className:"dossier__close",onClick:r,children:[s.close," ×"]})]}),V.jsxs("div",{className:"dossier__body",children:[V.jsx("img",{className:"dossier__plate",src:p.imageUrl,alt:`${p.title} monochrome manga plate`}),V.jsxs("div",{children:[V.jsx("h2",{className:"dossier__title",children:p.title}),V.jsx("p",{className:"dossier__sub",children:p.subtitle})]}),V.jsx("p",{className:"dossier__summary",children:p.summary}),V.jsx("dl",{className:"dossier__specs",children:p.specs.map(o=>V.jsxs("div",{className:"dossier__row",children:[V.jsx("dt",{className:"dossier__k",children:o.k}),V.jsx("dd",{className:"dossier__v",children:o.v})]},o.k))})]}),V.jsxs("div",{className:"dossier__footer",children:[p.liveUrl&&V.jsxs("a",{className:"manga-btn manga-btn--solid",href:p.liveUrl,target:"_blank",rel:"noreferrer",children:[s.live," ↗"]}),V.jsxs("a",{className:"manga-btn",href:p.repoUrl,target:"_blank",rel:"noreferrer",children:[s.repo," ↗"]})]})]})})}const d={scrollProgress:0,smoothScroll:0,scrollVelocity:0,smoothVelocity:0,pointerX:0,pointerY:0,smoothPointerX:0,smoothPointerY:0,pointerDown:!1,pointerHoldTime:0,gravityWellActive:!1,gravityWellX:0,gravityWellY:0,gravityWellZ:8,gravityWellStrength:0,activeChapter:0,activeWorld:0,transitionProgress:0,focusedArchive:-1,inspectedArchive:-1,finaleActive:!1,visualMode:"ink",lang:"en",prismAngles:[0,0,0],prismVels:[0,0,0],specimenAnchor:{x:0,y:0,visible:!1,index:-1,side:"right"},aimLock:!1,aimStartX:0,aimStartY:0,aimCurrX:0,aimCurrY:0,aimStrength:0,slashStartX:-.78,slashStartY:-.66,slashEndX:.78,slashEndY:.66,slashAngle:.7,slashPulse:0,slashCount:0,cleaveAmount:0,seamPulse:0,domainTriggered:!1,domainPulse:0,invertFlash:0,shakeIntensity:0,cometsLaunched:0,reducedMotion:!1,ready:!1};function Ei(p=.85,s=0){d.reducedMotion||(d.shakeIntensity=Math.max(d.shakeIntensity,Math.min(1.5,p)),s>0&&(d.invertFlash=Math.max(d.invertFlash,Math.min(1,s))))}function Mv(p,s,r,o){d.slashStartX=p,d.slashStartY=s,d.slashEndX=r,d.slashEndY=o,d.slashAngle=Math.atan2(o-s,r-p),d.slashCount+=1,!d.reducedMotion&&(d.slashPulse=1,d.cleaveAmount=Math.max(d.cleaveAmount,1),Ei(.78,.55))}function xv(){return d.domainTriggered?!1:(d.domainTriggered=!0,d.reducedMotion||(d.domainPulse=1,Ei(1.35,1)),!0)}function F1(){d.cleaveAmount=0,d.slashPulse=0,d.seamPulse=.45,d.aimLock=!1,d.aimStrength=0,d.gravityWellActive=!1,d.gravityWellStrength=0,d.domainTriggered=!1,d.domainPulse=0}const wn={SCROLL:0,CAMERA:1,RENDER:2,UI:3};function Dn(p,s){const r=S1.add(({time:o,deltaTime:v})=>{const m=Number.isFinite(v)?Math.min(Math.max(v,.5),50):16.67;p(o,m)},{order:s});return()=>{typeof r=="function"&&r()}}function K1({copy:p,activeChapter:s,focusedArchive:r,inspectedArchive:o,domainExpanded:v,finaleActive:m,matterLaunched:A,aimLock:T,onInspectArchive:D,onExpandDomain:g,onReturnTop:M}){const[f,E]=ft.useState(!1),N=ft.useRef(null),H=ft.useRef(null),w=ft.useRef(null),j=ft.useRef(null),$=ft.useRef(null),K=ft.useRef(null);ft.useEffect(()=>()=>{N.current!==null&&window.clearTimeout(N.current)},[]),ft.useEffect(()=>Dn(()=>{const vt=w.current,bt=j.current,Dt=$.current,xt=K.current;if(!vt||!bt||!Dt)return;const L=d.specimenAnchor;if(!L.visible||o>=0||!xt){vt.style.opacity="0";return}const F=xt.getBoundingClientRect();if(F.width<=10||F.height<=10){vt.style.opacity="0";return}const W=window.innerWidth,tt=window.innerHeight,lt=Math.max(40,Math.min(W-40,L.x)),Yt=Math.max(80,Math.min(tt-80,L.y)),Zt=L.side==="right"?F.left-18:F.right+18,ll=F.top+F.height*.36;if(L.side==="right"&&lt>=Zt-24||L.side==="left"&&lt<=Zt+24){vt.style.opacity="0";return}const S=Math.max(18,Math.min(68,Math.abs(Zt-lt)*.35)),G=L.side==="right"?Math.min(lt+S,Zt-18):Math.max(lt-S,Zt+18);bt.setAttribute("points",`${lt.toFixed(1)},${Yt.toFixed(1)} ${G.toFixed(1)},${ll.toFixed(1)} ${Zt.toFixed(1)},${ll.toFixed(1)}`),Dt.setAttribute("x",(lt-3).toFixed(1)),Dt.setAttribute("y",(Yt-3).toFixed(1)),vt.style.opacity="1"},wn.UI),[o]),ft.useEffect(()=>{const rt=H.current;if(!rt||d.reducedMotion)return;const vt=Xd.context(()=>{const bt=rt.querySelectorAll(".chapter-layer.is-visible [data-reveal]");bt.length!==0&&Xd.fromTo(bt,{y:12},{y:0,duration:.42,stagger:.04,ease:"power3.out",overwrite:"auto",clearProps:"transform"})},H);return()=>vt.revert()},[s,r,m,v,o]);const st=()=>{navigator.clipboard?.writeText("carbonibon"),E(!0),N.current!==null&&window.clearTimeout(N.current),N.current=window.setTimeout(()=>E(!1),1800)},k=r===0||r===1||r===2?p.ch3.archives[r]:null,Z=o>=0,Y=s===0&&!Z,B=s===1&&!Z,X=s===2&&k!==null&&!Z,P=s===3&&!m&&!Z,nt=m&&!Z;return V.jsxs("main",{ref:H,id:"main-content",className:"chapter-stage",children:[V.jsx("section",{className:`chapter-layer ch1 ${Y?"is-visible":""}`,"aria-hidden":!Y,children:V.jsxs("div",{className:"ch1__row",children:[V.jsxs("div",{children:[V.jsx("span",{className:"ch1__jp","data-reveal":!0,children:p.ch1.jpStamp}),V.jsx("h1",{className:"ch1__title","data-reveal":!0,children:p.ch1.title}),V.jsx("p",{className:"ch1__sub","data-reveal":!0,children:p.ch1.sub})]}),V.jsxs("div",{className:"ch1__cue","data-reveal":!0,children:[V.jsx("span",{children:p.ch1.cue}),V.jsx("span",{className:"ch1__cue-bar"})]})]})}),V.jsxs("section",{className:`chapter-layer ch2 ${B?"is-visible":""}`,"aria-hidden":!B,children:[V.jsx("p",{className:"ch2__line","data-reveal":!0,children:p.ch2.line}),V.jsx("span",{className:"ch2__hint","data-reveal":!0,children:p.ch2.hint})]}),V.jsxs("section",{className:`chapter-layer ch3 ${X?"is-visible":""}`,"aria-hidden":!X,children:[V.jsxs("svg",{ref:w,className:"specimen-leader","aria-hidden":"true",children:[V.jsx("polyline",{ref:j,points:"0,0 0,0",className:"specimen-leader__line"}),V.jsx("rect",{ref:$,x:"0",y:"0",width:"6",height:"6",className:"specimen-leader__node"})]}),k&&V.jsxs("div",{ref:K,className:`ch3__editorial ${k.index===1?"ch3__editorial--left":"ch3__editorial--right"}`,children:[V.jsxs("span",{className:"ch3__code","data-reveal":!0,children:[k.code," — ",p.ch3.hint]}),V.jsx("h2",{className:"ch3__title","data-reveal":!0,children:k.title}),V.jsx("p",{className:"ch3__sub","data-reveal":!0,children:k.subtitle}),V.jsxs("div",{className:"ch3__actions","data-reveal":!0,children:[V.jsx("button",{type:"button",className:"manga-btn manga-btn--solid",onClick:()=>D(k.index),children:p.ch3.inspect}),k.liveUrl&&V.jsxs("a",{className:"manga-btn",href:k.liveUrl,target:"_blank",rel:"noreferrer",children:[p.ch3.live," ↗"]})]})]})]}),V.jsxs("section",{className:`chapter-layer ${P?"is-visible":""}`,"aria-hidden":!P,children:[V.jsxs("div",{className:`ch4-mudra ${v?"is-hidden":""}`,children:[V.jsx("h2",{className:"ch4-mudra__title","data-reveal":!0,children:p.ch4.title}),V.jsx("p",{className:"ch4-mudra__sub","data-reveal":!0,children:p.ch4.sub}),V.jsx("button",{type:"button",className:"manga-btn manga-btn--solid",onClick:g,children:p.ch4.button})]}),v&&V.jsxs(V.Fragment,{children:[V.jsx("div",{className:`ch4__reticle ${T?"is-locked":""}`,"aria-hidden":"true"}),V.jsx("p",{className:`ch4__whisper ${A?"is-dim":""}`,"data-reveal":!0,children:p.ch4.whisper})]})]}),V.jsx("section",{className:`chapter-layer ch5 ${nt?"is-visible":""}`,"aria-hidden":!nt,children:V.jsxs("div",{className:"ch5__inner",children:[V.jsxs("div",{children:[V.jsx("p",{className:"ch5__stamp","data-reveal":!0,children:p.ch5.footnote}),V.jsx("h2",{className:"ch5__title","data-reveal":!0,children:p.ch5.title})]}),V.jsxs("div",{className:"ch5__actions","data-reveal":!0,children:[V.jsxs("a",{className:"manga-btn manga-btn--solid",href:"https://github.com/carbonibon",target:"_blank",rel:"noreferrer",children:[p.ch5.github," ↗"]}),V.jsx("button",{type:"button",className:"manga-btn",onClick:st,children:f?p.ch5.copied:p.ch5.copy}),V.jsxs("button",{type:"button",className:"manga-btn",onClick:M,children:[p.ch5.replay," ↑"]})]})]})})]})}const J1=[0,.35,.545,.86,.98];function W1({lang:p,visualMode:s,activeChapter:r,dossierOpen:o,copy:v,onChangeLang:m,onChangeMode:A,onJumpChapter:T}){return V.jsxs("header",{className:"chrome","aria-label":"Site controls",children:[V.jsxs("div",{className:"chrome__bar",children:[V.jsx("button",{type:"button",className:"chrome__brand",onClick:()=>T(0),children:v.brand}),V.jsxs("div",{className:"chrome__controls",children:[V.jsxs("div",{className:"chrome__switch",role:"group","aria-label":"Render mode",children:[V.jsx("button",{type:"button",className:`chrome__btn ${s==="ink"?"is-active":""}`,"aria-pressed":s==="ink",onClick:()=>A("ink"),children:v.modes.ink}),V.jsx("span",{className:"chrome__sep",children:"/"}),V.jsx("button",{type:"button",className:`chrome__btn ${s==="manga"?"is-active":""}`,"aria-pressed":s==="manga",onClick:()=>A("manga"),children:v.modes.manga}),V.jsx("span",{className:"chrome__sep",children:"/"}),V.jsx("button",{type:"button",className:`chrome__btn ${s==="dark"?"is-active":""}`,"aria-pressed":s==="dark",onClick:()=>A("dark"),children:v.modes.dark})]}),V.jsxs("div",{className:"chrome__switch",role:"group","aria-label":"Language",children:[V.jsx("button",{type:"button",className:`chrome__btn ${p==="en"?"is-active":""}`,"aria-pressed":p==="en",onClick:()=>m("en"),children:"EN"}),V.jsx("span",{className:"chrome__sep",children:"/"}),V.jsx("button",{type:"button",className:`chrome__btn ${p==="tr"?"is-active":""}`,"aria-pressed":p==="tr",onClick:()=>m("tr"),children:"TR"})]})]})]}),V.jsx("span",{className:"crop-mark crop-mark--tl","aria-hidden":"true",children:"+"}),V.jsx("span",{className:"crop-mark crop-mark--tr","aria-hidden":"true",children:"+"}),V.jsx("span",{className:"crop-mark crop-mark--bl","aria-hidden":"true",children:"+"}),V.jsx("span",{className:"crop-mark crop-mark--br","aria-hidden":"true",children:"+"}),V.jsx("nav",{className:`chrome__chapters ${o?"is-hidden":""}`,"aria-label":"Chapters",children:v.chapters.map((D,g)=>V.jsxs("button",{type:"button",className:`chrome__chap-btn ${r===g?"is-active":""}`,"aria-label":v.chapterTitles[g]??D,title:v.chapterTitles[g],onClick:()=>T(J1[g]??0),children:[V.jsx("span",{children:D}),V.jsx("span",{className:"chrome__chap-label",children:v.chapterTitles[g]})]},D))}),V.jsx("div",{className:"chrome__rail","aria-hidden":"true",children:V.jsx("div",{className:"chrome__rail-fill"})})]})}function k1({ready:p,progress:s,copy:r}){const[o,v]=ft.useState(!1);ft.useEffect(()=>{if(!p)return;const A=window.setTimeout(()=>v(!0),240);return()=>window.clearTimeout(A)},[p]);const m=Math.min(100,Math.max(8,Math.round(s*100)));return V.jsxs("div",{className:`preloader ${o?"is-done":""}`,"aria-hidden":o,children:[V.jsxs("div",{className:"preloader__meta",children:[V.jsx("span",{children:"CARBONIBON"}),V.jsx("span",{children:p?r.ready:`${r.loading} · ${String(m).padStart(2,"0")}%`})]}),V.jsx("div",{className:"preloader__word",children:"CARBONIBON"}),V.jsx("div",{className:"preloader__line",children:V.jsx("div",{className:"preloader__fill",style:{transform:`scaleX(${Math.max(.08,s)})`}})})]})}function os(p,s,r){const o=Math.max(0,Math.min(1,(r-p)/Math.max(s-p,1e-5)));return o*o*(3-2*o)}function ev(p,s,r){return Math.max(0,Math.min(1,(p-s)/Math.max(r-s,1e-5)))}function ur(p,s,r,o,v){const m=v*v,A=m*v;return .5*(2*s+(-p+r)*v+(2*p-5*s+4*r-o)*m+(-p+3*s-3*r+o)*A)}function lv(p,s,r,o){const v=r.length;if(p<=s[0]){const N=r[0];o.set(N[0],N[1],N[2]);return}if(p>=s[v-1]){const N=r[v-1];o.set(N[0],N[1],N[2]);return}let m=0;for(let N=0;N<v-1;N++)if(p>=s[N]&&p<=s[N+1]){m=N;break}const A=s[m],T=s[m+1],D=(p-A)/Math.max(T-A,1e-5),g=r[Math.max(0,m-1)],M=r[m],f=r[m+1],E=r[Math.min(v-1,m+2)];if(M[0]===f[0]&&M[1]===f[1]&&M[2]===f[2]){o.set(M[0],M[1],M[2]);return}o.set(ur(g[0],M[0],f[0],E[0],D),ur(g[1],M[1],f[1],E[1],D),ur(g[2],M[2],f[2],E[2],D))}function av(p,s){const r=p&15,o=1+(r&7);return(r&8)!==0?-o*s:o*s}function iv(p){let s=(p|0)*1664525+1013904223;return s=(s>>13^s)*1274126177,(s^s>>16)&255}function P1(p){const s=Math.floor(p),r=p-s,o=r*r*r*(r*(r*6-15)+10),v=av(iv(s),r),m=av(iv(s+1),r-1);return(v+(m-v)*o)*.25}class I1{times=new Float32Array([11.3,47.9,89.1,131.7,179.4,223.8]);outPos=new gt;outRot=new gt;fbm3(s){let r=0,o=.5,v=1;for(let m=0;m<3;m++)r+=o*P1(s*v),v*=2.02,o*=.5;return r*2.16}sample(s,r,o){for(let v=0;v<3;v++)this.times[v]+=s*.24,this.times[v+3]+=s*.22;return this.outPos.set(this.fbm3(this.times[0])*r,this.fbm3(this.times[1])*r*.72,this.fbm3(this.times[2])*r*.85),this.outRot.set(this.fbm3(this.times[3])*o,this.fbm3(this.times[4])*o,this.fbm3(this.times[5])*o*1.35),{pos:this.outPos,rot:this.outRot}}}function cs(){return{pos:new gt,vel:new gt,look:new gt,lookVel:new gt,fov:46,fovVel:0,roll:0,rollVel:0,initialized:!1}}function nv(p,s,r,o,v,m){const A=(r-p)*o,T=s+(A-s*v)*m;return[p+T*m,T]}const dr=[[-8,.45,4.6],[8,.3,4.6],[0,.65,-9.2]],uv=[.47,.52,.56,.585,.612,.658,.685,.708,.752,.8],$1=[[-10.6,1.4,11.4],[-12.2,.72,10.2],[-12.2,.72,10.2],[-1.2,1.35,13.8],[12.2,.58,10.2],[12.2,.58,10.2],[10.8,1.25,-4.6],[-2.6,.95,-16.2],[-2.6,.95,-16.2],[-4.4,1.35,-18.5]],ty=[[-5.5,.4,3.6],[-5.9,.35,3.8],[-5.9,.35,3.8],[0,.35,1.5],[5.9,.25,3.8],[5.9,.25,3.8],[4,.45,-3.5],[1.6,.55,-8.8],[1.6,.55,-8.8],[0,.35,-9.2]],ey=[[-12.4,1.3,12.2],[-13.8,.85,9.6],[-13.8,.85,9.6],[-.8,1.35,14.6],[13.8,.75,9.6],[13.8,.75,9.6],[12.2,1.25,-4.4],[0,1.15,-16.8],[0,1.15,-16.8],[-2,1.3,-18.5]],ly=[[-8,-.35,4.6],[-8,-.45,4.6],[-8,-.45,4.6],[0,-.3,1.2],[8,-.5,4.6],[8,-.5,4.6],[3.6,-.2,-4],[0,-.4,-9.2],[0,-.4,-9.2],[0,-.35,-9.2]];class ay{brownian=new I1;springs=[cs(),cs(),cs(),cs()];targetPos=new gt;targetLook=new gt;forwardVec=new gt;rightVec=new gt;upVec=new gt(0,1,0);fbmEuler=new x1(0,0,0,"YXZ");fbmQuat=new dv;updateWorldCamera(s,r,o,v,m,A,T,D,g,M,f,E=!1){const N=r.aspect<.85,H=Math.max(0,Math.min(1,o)),w=this.springs[s];let j=N?54:45,$=0,K=.34;if(s===0){const Z=os(0,.22,H),Y=os(.175,.295,H),X=(N?13:10.8)*(1-.3*Z)*(1-.72*Y),P=-.36+Z*1.48+Y*.42,nt=-.02+Z*.78+Y*.62,rt=Math.cos(nt);this.targetPos.set(Math.sin(P)*rt*X,Math.sin(nt)*X+Y*.85+.15,Math.cos(P)*rt*X),this.targetLook.set(Math.sin(Z*1.2)*.18*(1-Y),(N?-.52:-.18)*(1-Y)-Y*.35,0),j=(N?55:44)+Y*16,$=Z*.04+Y*.14+m*-.018}else if(s===1){const Z=ev(H,.21,.54),Y=Z*Z*(3-2*Z),B=-Math.sin(Y*Math.PI*1.35)*(N?2.1:3.2),X=Math.cos(Y*Math.PI*1.15)*(N?1.1:1.75)+.35,P=18.2-Y*15.6;this.targetPos.set(B,X,P);const nt=Math.min(1,Y+.18);this.targetLook.set(-Math.sin(nt*Math.PI*1.35)*(N?1:1.7),Math.cos(nt*Math.PI*1.15)*.75+.25,18.2-nt*15.6-7.5),j=(N?58:52)-Math.sin(Y*Math.PI)*8,$=Math.sin(Y*Math.PI*1.65)*.175+m*-.024,K=.4}else if(s===2){lv(H,uv,N?ey:$1,this.targetPos),lv(H,uv,N?ly:ty,this.targetLook),j=N?54:44;const Z=ev(H,.47,.8);if($=Math.cos(Z*Math.PI*2)*.022+m*-.014,K=.25,T>=0){const Y=dr[T],B=Y[0],X=Y[1],P=Y[2],nt=Math.hypot(B,P)||1,rt=B/nt,vt=P/nt,bt=vt,Dt=-rt,xt=N?7.2:5.7,L=N?0:1.15;this.targetPos.set(B+rt*xt+bt*.38,X+(N?.35:.18),P+vt*xt+Dt*.38),this.targetLook.set(B+bt*L,X-(N?.42:.04),P+Dt*L),j=N?52:42,$=0,K=.08}}else{const Z=os(.74,.91,H),Y=os(.9,.99,H),B=-.68+Z*.68,X=N?20.8:18.2,P=-1.6+Z*3.45-Y*1.55,nt=Math.sin(B)*X*(1-Y*.96),rt=-28+Math.cos(B)*X*(1-Y*.16);this.targetPos.set(nt,P,rt),this.targetLook.set(0,.4-Y*.35,-28),j=(N?56:47)-Y*5,$=(1-Y)*(-.045+Z*.065),K=.32*(1-Y*.65)}this.forwardVec.subVectors(this.targetLook,this.targetPos).normalize(),this.rightVec.crossVectors(this.forwardVec,this.upVec).normalize(),this.targetPos.addScaledVector(this.rightVec,m*K),this.targetPos.y+=A*(K*.52);const st=M?0:Math.min(v,1.4)*5,k=j+st;if(E||M||!w.initialized)w.pos.copy(this.targetPos),w.look.copy(this.targetLook),w.vel.set(0,0,0),w.lookVel.set(0,0,0),w.fov=k,w.fovVel=0,w.roll=$,w.rollVel=0,w.initialized=!0;else{const Y=2*Math.sqrt(72),B=Math.min(Math.max(f,.001),.16),X=Math.max(1,Math.ceil(B/.016)),P=B/X;for(let nt=0;nt<X;nt++){const rt=(this.targetPos.x-w.pos.x)*72,vt=(this.targetPos.y-w.pos.y)*72,bt=(this.targetPos.z-w.pos.z)*72;w.vel.x+=(rt-w.vel.x*Y)*P,w.vel.y+=(vt-w.vel.y*Y)*P,w.vel.z+=(bt-w.vel.z*Y)*P,w.pos.addScaledVector(w.vel,P);const Dt=(this.targetLook.x-w.look.x)*72,xt=(this.targetLook.y-w.look.y)*72,L=(this.targetLook.z-w.look.z)*72;w.lookVel.x+=(Dt-w.lookVel.x*Y)*P,w.lookVel.y+=(xt-w.lookVel.y*Y)*P,w.lookVel.z+=(L-w.lookVel.z*Y)*P,w.look.addScaledVector(w.lookVel,P);const[F,W]=nv(w.fov,w.fovVel,k,56,2*Math.sqrt(56),P);w.fov=F,w.fovVel=W;const[tt,lt]=nv(w.roll,w.rollVel,$,56,2*Math.sqrt(56),P);w.roll=tt,w.rollVel=lt}}if(Math.abs(r.fov-w.fov)>.02&&(r.fov=w.fov,r.updateProjectionMatrix()),r.position.copy(w.pos),!M&&!E){const Z=T>=0?.22:1,{pos:Y,rot:B}=this.brownian.sample(s===0?f:0,.15*Z,.0034*Z);r.position.add(Y),r.lookAt(w.look),r.rotateZ(w.roll),this.fbmEuler.set(B.x,B.y,B.z),this.fbmQuat.setFromEuler(this.fbmEuler),r.quaternion.multiply(this.fbmQuat)}else r.lookAt(w.look),r.rotateZ(w.roll);!M&&D>.005&&(r.position.x+=Math.sin(g*68)*D*.16,r.position.y+=Math.cos(g*82)*D*.13)}}const ca=`precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ra=`
vec4 decodeFluid(vec4 raw, float signedMode) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, signedMode);
}
vec4 encodeFluid(vec4 val, float signedMode) {
  return mix(val, clamp(val * 0.125 + 0.5, 0.0, 1.0), signedMode);
}
`,iy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec2 uImpulse;
uniform float uRadius;
uniform float uAspect;
uniform float uIsVelocity;
uniform float uInkAmount;
uniform float uSignedMode;

${ra}

void main() {
  vec4 base = decodeFluid(texture(uTarget, vUv), uSignedMode * uIsVelocity);
  vec2 p = vUv - uPoint;
  p.x *= uAspect;
  float d2 = dot(p, p);
  float splat = exp(-d2 / max(uRadius, 1e-5));

  if (uIsVelocity > 0.5) {
    vec2 vel = base.xy + uImpulse * splat;
    vel = clamp(vel, vec2(-3.8), vec2(3.8));
    fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
  } else {
    float ink = clamp(base.r + uInkAmount * splat, 0.0, 2.0);
    float edgeHighlight = clamp(base.g + uInkAmount * splat * 0.85, 0.0, 2.0);
    fragColor = vec4(ink, edgeHighlight, clamp(base.b + splat * uInkAmount * 0.5, 0.0, 1.5), 1.0);
  }
}
`,ny=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform float uDt;
uniform float uVortexStrength;
uniform float uWellActive;
uniform vec2 uWellUv;
uniform float uSignedMode;

${ra}

void main() {
  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;

  // Act IV-V Radial Gravity Sink + Frame-Drag Vortex around singularity center
  if (uVortexStrength > 0.001) {
    vec2 toCenter = vec2(0.5, 0.52) - vUv;
    float dist = length(toCenter) + 0.04;
    vec2 radial = toCenter / dist;
    vec2 tangent = vec2(-radial.y, radial.x);
    vec2 pull = (radial * 0.42 + tangent * 1.15) * uVortexStrength / (dist * 3.5 + 0.25);
    vel += pull * uDt * 1.65;
  }

  // Act II Pointer/Touch Hold 3D Gravity Well Fluid Pull
  if (uWellActive > 0.01) {
    vec2 toWell = uWellUv - vUv;
    float wDist = length(toWell) + 0.035;
    vec2 wDir = toWell / wDist;
    vec2 wTan = vec2(-wDir.y, wDir.x);
    float wellFalloff = exp(-wDist * wDist * 14.0);
    vel += (wDir * 1.35 + wTan * 0.65) * uWellActive * wellFalloff * uDt * 4.0;
  }

  vel = clamp(vel, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`,uy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${ra}

void main() {
  float L = decodeFluid(texture(uVelocity, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).y;
  float R = decodeFluid(texture(uVelocity, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).y;
  float T = decodeFluid(texture(uVelocity, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uVelocity, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float vorticity = 0.5 * ((R - L) - (T - B));
  fragColor = encodeFluid(vec4(vorticity, 0.0, 0.0, 1.0), uSignedMode);
}
`,sy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexelSize;
uniform float uCurlStrength;
uniform float uDt;
uniform float uSignedMode;

${ra}

void main() {
  float L = decodeFluid(texture(uCurl, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uCurl, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uCurl, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uCurl, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float C = decodeFluid(texture(uCurl, vUv), uSignedMode).x;

  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 1e-4;
  force *= uCurlStrength * C;

  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vel = clamp(vel + force * uDt, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`,oy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${ra}

void main() {
  float L = decodeFluid(texture(uVelocity, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uVelocity, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uVelocity, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).y;
  float B = decodeFluid(texture(uVelocity, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).y;
  float div = 0.5 * (R - L + T - B);
  fragColor = encodeFluid(vec4(div, 0.0, 0.0, 1.0), uSignedMode);
}
`,cy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${ra}

void main() {
  float L = decodeFluid(texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uPressure, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uPressure, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float div = decodeFluid(texture(uDivergence, vUv), uSignedMode).x;
  float pressure = (L + R + B + T - div) * 0.25;
  fragColor = encodeFluid(vec4(pressure, 0.0, 0.0, 1.0), uSignedMode);
}
`,ry=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${ra}

void main() {
  float L = decodeFluid(texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uPressure, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uPressure, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;

  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vel -= 0.5 * vec2(R - L, T - B);
  vel = clamp(vel, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`,fy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uDissipation;
uniform float uIsVelocity;
uniform float uSignedMode;

${ra}

void main() {
  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vec2 coord = clamp(vUv - vel * uDt * 0.22, uTexelSize, 1.0 - uTexelSize);
  vec4 sampled = decodeFluid(texture(uSource, coord), uSignedMode * uIsVelocity);
  vec4 decayed = sampled * exp(-uDissipation * uDt);
  if (uIsVelocity > 0.5) {
    decayed.xy = clamp(decayed.xy, vec2(-3.8), vec2(3.8));
    fragColor = encodeFluid(vec4(decayed.xy, 0.0, 1.0), uSignedMode);
  } else {
    fragColor = vec4(max(decayed.rgb, vec3(0.0)), 1.0);
  }
}
`,Ze=128,pl=16;function sr(p,s,r,o){const v={type:r,format:Va,minFilter:o,magFilter:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};let m=new yl(p,s,v),A=new yl(p,s,v);return{get read(){return m},get write(){return A},swap(){const T=m;m=A,A=T},dispose(){m.dispose(),A.dispose()}}}function sv(p,s,r,o){return new yl(p,s,{type:r,format:Va,minFilter:o,magFilter:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1})}function bv(p){const s=p.getContext(),r=s.getExtension("EXT_color_buffer_float"),o=s.getExtension("EXT_color_buffer_half_float");if(!p.capabilities.isWebGL2||!r&&!o)return!1;const v=new yl(4,4,{type:vr,format:Va,minFilter:Fe,magFilter:Fe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});p.setRenderTarget(v);const m=s.checkFramebufferStatus(s.FRAMEBUFFER);return p.setRenderTarget(null),v.dispose(),m===s.FRAMEBUFFER_COMPLETE}class hy{isFloat;dyeRes;jacobiIters;signedMode;velocity;pressure;dye;divergence;curl;simScene=new wi;simCamera=new vv(-1,1,1,-1,0,1);triGeo;triMesh;splatMat;forcesMat;curlMat;vorticityMat;divergenceMat;pressureMat;gradSubMat;advectMat;sU=new Float32Array(pl);sV=new Float32Array(pl);sDx=new Float32Array(pl);sDy=new Float32Array(pl);sRad=new Float32Array(pl);sInk=new Float32Array(pl);splatHead=0;splatCount=0;aspect=1.6;ambientTimer=0;clearColorScratch=new vs(0);constructor(s,r){this.isFloat=bv(s);const o=this.isFloat?vr:mv;this.signedMode=this.isFloat?0:1,this.dyeRes=r?256:384,this.jacobiIters=r?6:10;const v=this.isFloat?Fe:ss;this.velocity=sr(Ze,Ze,o,v),this.pressure=sr(Ze,Ze,o,ss),this.divergence=sv(Ze,Ze,o,ss),this.curl=sv(Ze,Ze,o,ss),this.dye=sr(this.dyeRes,this.dyeRes,o,Fe),this.clearSignedTargets(s),this.triGeo=new Di,this.triGeo.setAttribute("position",new el(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const m=new Ce(1/Ze,1/Ze),A=new Ce(1/this.dyeRes,1/this.dyeRes);this.splatMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:iy,depthTest:!1,depthWrite:!1,uniforms:{uTarget:{value:this.velocity.read.texture},uPoint:{value:new Ce(.5,.5)},uImpulse:{value:new Ce(0,0)},uRadius:{value:.004},uAspect:{value:1.6},uIsVelocity:{value:1},uInkAmount:{value:.85},uSignedMode:{value:this.signedMode}}}),this.forcesMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:ny,depthTest:!1,depthWrite:!1,uniforms:{uVelocity:{value:this.velocity.read.texture},uDt:{value:.016},uVortexStrength:{value:0},uWellActive:{value:0},uWellUv:{value:new Ce(.5,.5)},uSignedMode:{value:this.signedMode}}}),this.curlMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:uy,depthTest:!1,depthWrite:!1,uniforms:{uVelocity:{value:this.velocity.read.texture},uTexelSize:{value:m.clone()},uSignedMode:{value:this.signedMode}}}),this.vorticityMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:sy,depthTest:!1,depthWrite:!1,uniforms:{uVelocity:{value:this.velocity.read.texture},uCurl:{value:this.curl.texture},uTexelSize:{value:m.clone()},uCurlStrength:{value:26},uDt:{value:.016},uSignedMode:{value:this.signedMode}}}),this.divergenceMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:oy,depthTest:!1,depthWrite:!1,uniforms:{uVelocity:{value:this.velocity.read.texture},uTexelSize:{value:m.clone()},uSignedMode:{value:this.signedMode}}}),this.pressureMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:cy,depthTest:!1,depthWrite:!1,uniforms:{uPressure:{value:this.pressure.read.texture},uDivergence:{value:this.divergence.texture},uTexelSize:{value:m.clone()},uSignedMode:{value:this.signedMode}}}),this.gradSubMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:ry,depthTest:!1,depthWrite:!1,uniforms:{uPressure:{value:this.pressure.read.texture},uVelocity:{value:this.velocity.read.texture},uTexelSize:{value:m.clone()},uSignedMode:{value:this.signedMode}}}),this.advectMat=new Bt({glslVersion:Gt,vertexShader:ca,fragmentShader:fy,depthTest:!1,depthWrite:!1,uniforms:{uVelocity:{value:this.velocity.read.texture},uSource:{value:this.velocity.read.texture},uTexelSize:{value:A},uDt:{value:.016},uDissipation:{value:1.1},uIsVelocity:{value:1},uSignedMode:{value:this.signedMode}}}),this.triMesh=new Ke(this.triGeo,this.splatMat),this.triMesh.frustumCulled=!1,this.simScene.add(this.triMesh)}get dyeTexture(){return this.dye.read.texture}get velocityTexture(){return this.velocity.read.texture}setAspect(s){this.aspect=Math.max(s,.35)}enqueueSplat(s,r,o,v,m=.0038,A=.92){const T=(this.splatHead+this.splatCount)%pl;this.sU[T]=s,this.sV[T]=r,this.sDx[T]=o,this.sDy[T]=v,this.sRad[T]=m,this.sInk[T]=A,this.splatCount<pl?this.splatCount+=1:this.splatHead=(this.splatHead+1)%pl}enqueueSlashSplats(s,r,o,v){const m=o-s,A=v-r,T=Math.hypot(m,A)||1,D=-A/T,g=m/T;for(let M=0;M<6;M++){const f=M/5,E=(s+m*f)*.5+.5,N=(r+A*f)*.5+.5,H=M%2===0?1:-1;this.enqueueSplat(E,N,m/T*2.1+D*H*.85,A/T*2.1+g*H*.85,.0046,1.25)}}clearSignedTargets(s){const r=s.autoClear;s.getClearColor(this.clearColorScratch);const o=s.getClearAlpha();s.autoClear=!1;const v=this.isFloat?0:.5,m=[this.velocity.read,this.velocity.write,this.pressure.read,this.pressure.write,this.divergence,this.curl];s.setClearColor(new vs(v,v,v),1);for(let A=0;A<m.length;A++)s.setRenderTarget(m[A]),s.clear(!0,!1,!1);s.setClearColor(0,1),s.setRenderTarget(this.dye.read),s.clear(!0,!1,!1),s.setRenderTarget(this.dye.write),s.clear(!0,!1,!1),s.setRenderTarget(null),s.setClearColor(this.clearColorScratch,o),s.autoClear=r}blit(s,r,o){this.triMesh.material=r,s.setRenderTarget(o),s.render(this.simScene,this.simCamera)}prewarm(s,r){const o=[this.splatMat,this.forcesMat,this.curlMat,this.vorticityMat,this.divergenceMat,this.pressureMat,this.gradSubMat,this.advectMat];for(let v=0;v<o.length;v++)this.blit(s,o[v],r);s.setRenderTarget(null),this.enqueueSplat(.46,.52,.9,.45,.0055,.65),this.enqueueSplat(.55,.48,-.75,-.35,.0052,.55)}step(s,r,o,v,m,A,T){const D=Math.min(r,.033);if(this.ambientTimer+=D,this.ambientTimer>2.2){this.ambientTimer=0;const g=.5+Math.cos(o*.47)*.14,M=.52+Math.sin(o*.63)*.12;this.enqueueSplat(g,M,Math.cos(o)*.48,Math.sin(o*1.3)*.48,.004,.34)}for(this.splatMat.uniforms.uAspect.value=this.aspect;this.splatCount>0;){const g=this.splatHead;this.splatHead=(this.splatHead+1)%pl,this.splatCount-=1;const M=this.sU[g],f=this.sV[g],E=this.sDx[g],N=this.sDy[g],H=this.sRad[g],w=this.sInk[g];this.splatMat.uniforms.uPoint.value.set(M,f),this.splatMat.uniforms.uImpulse.value.set(E,N),this.splatMat.uniforms.uRadius.value=H,this.splatMat.uniforms.uInkAmount.value=w,this.splatMat.uniforms.uIsVelocity.value=1,this.splatMat.uniforms.uTarget.value=this.velocity.read.texture,this.blit(s,this.splatMat,this.velocity.write),this.velocity.swap(),this.splatMat.uniforms.uIsVelocity.value=0,this.splatMat.uniforms.uTarget.value=this.dye.read.texture,this.blit(s,this.splatMat,this.dye.write),this.dye.swap()}(v>.001||m>.01)&&(this.forcesMat.uniforms.uVelocity.value=this.velocity.read.texture,this.forcesMat.uniforms.uDt.value=D,this.forcesMat.uniforms.uVortexStrength.value=v,this.forcesMat.uniforms.uWellActive.value=m,this.forcesMat.uniforms.uWellUv.value.set(A,T),this.blit(s,this.forcesMat,this.velocity.write),this.velocity.swap()),this.curlMat.uniforms.uVelocity.value=this.velocity.read.texture,this.blit(s,this.curlMat,this.curl),this.vorticityMat.uniforms.uVelocity.value=this.velocity.read.texture,this.vorticityMat.uniforms.uCurl.value=this.curl.texture,this.vorticityMat.uniforms.uDt.value=D,this.blit(s,this.vorticityMat,this.velocity.write),this.velocity.swap(),this.divergenceMat.uniforms.uVelocity.value=this.velocity.read.texture,this.blit(s,this.divergenceMat,this.divergence),this.pressureMat.uniforms.uDivergence.value=this.divergence.texture;for(let g=0;g<this.jacobiIters;g++)this.pressureMat.uniforms.uPressure.value=this.pressure.read.texture,this.blit(s,this.pressureMat,this.pressure.write),this.pressure.swap();this.gradSubMat.uniforms.uPressure.value=this.pressure.read.texture,this.gradSubMat.uniforms.uVelocity.value=this.velocity.read.texture,this.blit(s,this.gradSubMat,this.velocity.write),this.velocity.swap(),this.advectMat.uniforms.uVelocity.value=this.velocity.read.texture,this.advectMat.uniforms.uSource.value=this.velocity.read.texture,this.advectMat.uniforms.uTexelSize.value.set(1/Ze,1/Ze),this.advectMat.uniforms.uDt.value=D,this.advectMat.uniforms.uDissipation.value=1.05,this.advectMat.uniforms.uIsVelocity.value=1,this.blit(s,this.advectMat,this.velocity.write),this.velocity.swap(),this.advectMat.uniforms.uVelocity.value=this.velocity.read.texture,this.advectMat.uniforms.uSource.value=this.dye.read.texture,this.advectMat.uniforms.uTexelSize.value.set(1/this.dyeRes,1/this.dyeRes),this.advectMat.uniforms.uDissipation.value=.85,this.advectMat.uniforms.uIsVelocity.value=0,this.blit(s,this.advectMat,this.dye.write),this.dye.swap(),s.setRenderTarget(null)}dispose(){this.velocity.dispose(),this.pressure.dispose(),this.dye.dispose(),this.divergence.dispose(),this.curl.dispose(),this.triGeo.dispose(),this.splatMat.dispose(),this.forcesMat.dispose(),this.curlMat.dispose(),this.vorticityMat.dispose(),this.divergenceMat.dispose(),this.pressureMat.dispose(),this.gradSubMat.dispose(),this.advectMat.dispose()}}const rs=`precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,dy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uWorldA;
uniform sampler2D uWorldB;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform vec2 uResolution;
uniform float uProgress;
uniform int uType;
uniform float uTime;
uniform float uFluidSignedMode;

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  float p = clamp(uProgress, 0.0, 1.0);
  if (p <= 0.001) {
    fragColor = texture(uWorldA, vUv);
    return;
  }
  if (p >= 0.999) {
    fragColor = texture(uWorldB, vUv);
    return;
  }

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float r = length(centered);
  vec2 dir = centered / max(r, 1e-4);

  vec2 vel = decodeVel(texture(uFluidVel, vUv).xy);
  float dye = texture(uFluidDye, vUv).r;

  if (uType == 0) {
    // World 0 -> 1: Gravitational Iris Portal Dive into 4D Möbius Abyss
    float portalR = p * (0.95 + aspect * 0.45) + (dye - 0.14) * 0.14 + sin(atan(dir.y, dir.x) * 6.0 + uTime * 2.2) * 0.018 * sin(p * 3.14159);
    float maskB = smoothstep(portalR + 0.06, portalR - 0.05, r);
    vec2 uvA = clamp(vUv - dir * p * 0.12 * exp(-r * 2.2) - vel * 0.012, vec2(0.002), vec2(0.998));
    vec2 uvB = clamp(0.5 + (vUv - 0.5) * (1.08 - 0.08 * p) - vel * 0.014, vec2(0.002), vec2(0.998));

    vec3 colA = texture(uWorldA, uvA).rgb;
    vec3 colB = texture(uWorldB, uvB).rgb;
    float edgeRing = exp(-abs(r - portalR) * 26.0) * sin(p * 3.14159);

    vec3 mixed = mix(colA, colB, maskB) + vec3(edgeRing * 0.95);
    fragColor = vec4(mixed, 1.0);
  } else if (uType == 1) {
    // World 1 -> 2: Fluid-Advected Conformal Optical Shear Fold into Specimen Sanctuary
    float waveCoord = dot(centered, normalize(vec2(0.84, 0.54))) + sin(vUv.y * 5.2 + uTime * 1.4) * 0.045 + (dye - 0.12) * 0.18;
    float edge = mix(-0.95, 0.95, p);
    float maskB = smoothstep(edge + 0.14, edge - 0.14, waveCoord);

    float foldDist = exp(-abs(waveCoord - edge) * 14.0) * sin(p * 3.14159);
    vec2 refractOff = normalize(vec2(0.84, 0.54)) * foldDist * 0.055 - vel * 0.012;
    vec3 colA = texture(uWorldA, clamp(vUv + refractOff, vec2(0.002), vec2(0.998))).rgb;
    vec3 colB = texture(uWorldB, clamp(vUv - refractOff * 0.7, vec2(0.002), vec2(0.998))).rgb;

    vec3 mixed = mix(colA, colB, maskB) + vec3(foldDist * 0.52);
    fragColor = vec4(mixed, 1.0);
  } else {
    // World 2 -> 3: Gravitational Eclipse Breach into Schwarzschild Event Horizon
    float ringR = p * (0.95 + aspect * 0.42) + (dye - 0.12) * 0.12;
    float maskB = smoothstep(ringR + 0.08, ringR - 0.06, r);
    float shock = exp(-abs(r - ringR) * 20.0) * sin(p * 3.14159);

    vec2 tang = vec2(-dir.y, dir.x);
    vec2 uvA = clamp(vUv + (tang * 0.04 - dir * 0.05) * shock - vel * 0.01, vec2(0.002), vec2(0.998));
    vec2 uvB = clamp(vUv + tang * 0.025 * shock, vec2(0.002), vec2(0.998));

    vec3 colA = texture(uWorldA, uvA).rgb;
    vec3 colB = texture(uWorldB, uvB).rgb;
    vec3 mixed = mix(colA, colB, maskB) + vec3(shock * 0.85);
    fragColor = vec4(mixed, 1.0);
  }
}
`,vy=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;

void main() {
  vec3 col = texture(uSceneTex, vUv).rgb;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float soft = smoothstep(0.68, 1.38, lum);
  fragColor = vec4(col * soft, 1.0);
}
`,my=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uDir;
uniform vec2 uTexelSize;

void main() {
  vec2 stepUv = uDir * uTexelSize;
  vec3 acc = texture(uTex, vUv).rgb * 0.227027;
  acc += texture(uTex, vUv + stepUv * 1.3846).rgb * 0.316216;
  acc += texture(uTex, vUv - stepUv * 1.3846).rgb * 0.316216;
  acc += texture(uTex, vUv + stepUv * 3.2308).rgb * 0.070270;
  acc += texture(uTex, vUv - stepUv * 3.2308).rgb * 0.070270;
  fragColor = vec4(acc, 1.0);
}
`,py=`precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform vec2 uResolution;
uniform float uTime;
uniform float uVelocity;
uniform float uSlashPulse;
uniform float uSlashAngle;
uniform vec2 uSlashStart;
uniform vec2 uSlashEnd;
uniform float uDomainPulse;
uniform float uInvertFlash;
uniform float uSeamPulse;
uniform float uFluidSignedMode;
uniform int uMode;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float bayer4x4(vec2 px) {
  int x = int(mod(px.x, 4.0));
  int y = int(mod(px.y, 4.0));
  int idx = x + y * 4;
  float m = 0.0;
  if (idx == 0) m = 0.0; else if (idx == 1) m = 8.0; else if (idx == 2) m = 2.0; else if (idx == 3) m = 10.0;
  else if (idx == 4) m = 12.0; else if (idx == 5) m = 4.0; else if (idx == 6) m = 14.0; else if (idx == 7) m = 6.0;
  else if (idx == 8) m = 3.0; else if (idx == 9) m = 11.0; else if (idx == 10) m = 1.0; else if (idx == 11) m = 9.0;
  else if (idx == 12) m = 15.0; else if (idx == 13) m = 7.0; else if (idx == 14) m = 13.0; else m = 5.0;
  return (m + 0.5) / 16.0;
}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

float segmentDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 vel = decodeVel(texture(uFluidVel, vUv).xy);
  float velMag = length(vel);
  float dye = texture(uFluidDye, vUv).r;

  // Fluid velocity optical refraction across active world buffer
  float refractAmt = 0.0042 * smoothstep(0.04, 0.65, velMag) * (1.0 + uSeamPulse * 1.1);
  vec2 refractedUv = clamp(vUv - normalize(vel + vec2(1e-5)) * refractAmt, vec2(0.001), vec2(0.999));
  vec3 sceneCol = texture(uSceneTex, refractedUv).rgb;
  vec3 bloomCol = texture(uBloomTex, refractedUv).rgb;

  // Wet-ink specular rim computed from dye finite-difference gradient
  vec2 dyeTexel = vec2(1.0 / 320.0);
  float dL = texture(uFluidDye, vUv - vec2(dyeTexel.x, 0.0)).r;
  float dR = texture(uFluidDye, vUv + vec2(dyeTexel.x, 0.0)).r;
  float dD = texture(uFluidDye, vUv - vec2(0.0, dyeTexel.y)).r;
  float dU = texture(uFluidDye, vUv + vec2(0.0, dyeTexel.y)).r;
  vec3 wetN = normalize(vec3((dL - dR) * 4.2, (dD - dU) * 4.2, 1.0));
  vec3 keyDir = normalize(vec3(0.52, 0.68, 0.52));
  float wetSpec = pow(max(dot(wetN, keyDir), 0.0), 18.0) * smoothstep(0.06, 0.45, dye) * 0.24;

  vec3 hdr = sceneCol + bloomCol * (0.45 + uDomainPulse * 0.38) + vec3(wetSpec);

  vec2 centered = vUv - 0.5;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 aspC = vec2(centered.x * aspect, centered.y);
  float rDist = length(aspC);
  float lineAngle = atan(aspC.y, aspC.x) * 48.0 + uSlashAngle * 2.0;
  float speedMask = smoothstep(0.34, 0.88, rDist) * clamp(uVelocity * 0.36 + uDomainPulse * 0.68 + uSlashPulse * 0.42, 0.0, 0.85);
  float streak = pow(max(0.0, sin(lineAngle + uTime * 3.5)), 12.0) * speedMask * 0.24;
  hdr += vec3(streak);

  // Incandescent diagonal katana flash trace
  if (uSlashPulse > 0.01) {
    vec2 pAsp = vec2(vUv.x * aspect, vUv.y);
    vec2 aAsp = vec2((uSlashStart.x * 0.5 + 0.5) * aspect, uSlashStart.y * 0.5 + 0.5);
    vec2 bAsp = vec2((uSlashEnd.x * 0.5 + 0.5) * aspect, uSlashEnd.y * 0.5 + 0.5);
    float dCut = segmentDist(pAsp, aAsp, bAsp);
    float bladeCore = exp(-dCut * 110.0) * uSlashPulse * 1.45;
    float bladeHalo = exp(-dCut * 16.0) * uSlashPulse * 0.35;
    hdr += vec3(bladeCore + bladeHalo);
  }

  // ACES monochrome tone curve
  float lum = luma(hdr);
  float mapped = (lum * (2.51 * lum + 0.03)) / (lum * (2.43 * lum + 0.59) + 0.14);
  mapped = clamp(mapped, 0.0, 1.0);

  // Multi-scale 4x4 Bayer dither + velocity-coupled ink-bleed seam across transitions
  float seamEnergy = clamp(uSeamPulse * 0.85 + velMag * 0.12 + uVelocity * 0.16, 0.0, 1.0);
  float bayerFine = bayer4x4(gl_FragCoord.xy);
  float bayerCoarse = bayer4x4(floor(gl_FragCoord.xy * 0.35));
  float bayerMix = mix(bayerFine, bayerCoarse, 0.45);
  float ditherStep = step(bayerMix, mapped + (dye - 0.15) * 0.18);
  mapped = mix(mapped, mix(mapped, ditherStep, 0.28), smoothstep(0.15, 0.85, seamEnergy));

  // Mode grading: 0 = INK, 1 = MANGA (Shadow-Gated Halftone + Sobel Edge), 2 = DARK
  if (uMode == 1) {
    vec2 px = vec2(1.2) / max(uResolution, vec2(1.0));
    float tl = luma(texture(uSceneTex, refractedUv + vec2(-px.x, px.y)).rgb);
    float tc = luma(texture(uSceneTex, refractedUv + vec2(0.0, px.y)).rgb);
    float tr = luma(texture(uSceneTex, refractedUv + vec2(px.x, px.y)).rgb);
    float ml = luma(texture(uSceneTex, refractedUv + vec2(-px.x, 0.0)).rgb);
    float mr = luma(texture(uSceneTex, refractedUv + vec2(px.x, 0.0)).rgb);
    float bl = luma(texture(uSceneTex, refractedUv + vec2(-px.x, -px.y)).rgb);
    float bc = luma(texture(uSceneTex, refractedUv + vec2(0.0, -px.y)).rgb);
    float br = luma(texture(uSceneTex, refractedUv + vec2(px.x, -px.y)).rgb);
    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
    float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
    float edge = smoothstep(0.11, 0.42, length(vec2(gx, gy)));

    // 45-degree rotated Ben-Day halftone screentone strictly gated above shadow floor
    float ang = 0.785398;
    mat2 rot45 = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec2 htGrid = fract((rot45 * gl_FragCoord.xy) / 5.4) - 0.5;
    float dotDist = length(htGrid);
    float shadowGate = smoothstep(0.06, 0.17, mapped);
    float dotRadius = smoothstep(0.05, 0.74, mapped) * 0.56;
    float toneDot = (1.0 - smoothstep(dotRadius - 0.08, dotRadius + 0.08, dotDist)) * shadowGate;
    float mangaVal = mix(toneDot * 0.85, 1.0, smoothstep(0.68, 0.90, mapped));
    mangaVal = mix(mangaVal, 0.98, edge * 0.78);
    mapped = clamp(mangaVal, 0.015, 0.98);
  } else if (uMode == 2) {
    mapped = pow(mapped, 1.24) * 1.12;
    mapped += smoothstep(0.18, 0.65, dye) * 0.09;
    mapped = clamp(mapped, 0.012, 1.0);
  }

  // Subtle physical 35mm monochrome film grain & vignette (Unseen craft)
  float vig = smoothstep(1.36, 0.25, rDist);
  mapped *= mix(0.70, 1.0, vig);
  float grain = (hash12(gl_FragCoord.xy + fract(uTime * 19.3) * 100.0) - 0.5) * 0.026;
  mapped = clamp(mapped + grain, 0.0, 1.0);

  // Brief dark-edit invert flash on Katana Cleave / Domain Expansion
  float inv = 1.0 - mapped;
  mapped = mix(mapped, inv, clamp(uInvertFlash * 0.82, 0.0, 0.82));

  // Cool obsidian-silver monochrome ramp (#050507 -> #f2f1ec)
  vec3 tint = mix(vec3(0.020, 0.020, 0.027), vec3(0.949, 0.945, 0.925), mapped);
  fragColor = vec4(tint, 1.0);
}
`;function yy(){const p=new Di,s=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]);return p.setAttribute("position",new el(s,3)),p}class gy{isFloat;worldTargetA;worldTargetB;compositeSceneTarget;bloomA;bloomB;postScene=new wi;postCamera=new vv(-1,1,1,-1,0,1);triGeo;triMesh;portalBlendMat;brightMat;blurMat;compositeMat;bloomW=1;bloomH=1;constructor(s,r,o,v,m,A){this.isFloat=bv(s);const T=this.isFloat?vr:mv,D=Math.max(1,Math.floor(r)),g=Math.max(1,Math.floor(o));this.bloomW=Math.max(1,Math.floor(D*.25)),this.bloomH=Math.max(1,Math.floor(g*.25));const M={type:T,format:Va,minFilter:Fe,magFilter:Fe,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1};this.worldTargetA=new yl(D,g,M),this.worldTargetB=new yl(D,g,M);const f={type:T,format:Va,minFilter:Fe,magFilter:Fe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.compositeSceneTarget=new yl(D,g,f);const E={type:T,format:Va,minFilter:Fe,magFilter:Fe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.bloomA=new yl(this.bloomW,this.bloomH,E),this.bloomB=new yl(this.bloomW,this.bloomH,E),this.triGeo=yy(),this.portalBlendMat=new Bt({glslVersion:Gt,vertexShader:rs,fragmentShader:dy,depthTest:!1,depthWrite:!1,uniforms:{uWorldA:{value:this.worldTargetA.texture},uWorldB:{value:this.worldTargetB.texture},uFluidVel:{value:v},uFluidDye:{value:m},uResolution:{value:new Ce(D,g)},uProgress:{value:0},uType:{value:0},uTime:{value:0},uFluidSignedMode:{value:A}}}),this.brightMat=new Bt({glslVersion:Gt,vertexShader:rs,fragmentShader:vy,depthTest:!1,depthWrite:!1,uniforms:{uSceneTex:{value:this.worldTargetA.texture}}}),this.blurMat=new Bt({glslVersion:Gt,vertexShader:rs,fragmentShader:my,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.bloomA.texture},uDir:{value:new Ce(1,0)},uTexelSize:{value:new Ce(1/this.bloomW,1/this.bloomH)}}}),this.compositeMat=new Bt({glslVersion:Gt,vertexShader:rs,fragmentShader:py,depthTest:!1,depthWrite:!1,uniforms:{uSceneTex:{value:this.worldTargetA.texture},uBloomTex:{value:this.bloomA.texture},uFluidVel:{value:v},uFluidDye:{value:m},uResolution:{value:new Ce(D,g)},uTime:{value:0},uVelocity:{value:0},uSlashPulse:{value:0},uSlashAngle:{value:.7},uSlashStart:{value:new Ce(-.78,-.66)},uSlashEnd:{value:new Ce(.78,.66)},uDomainPulse:{value:0},uInvertFlash:{value:0},uSeamPulse:{value:0},uFluidSignedMode:{value:A},uMode:{value:0}}}),this.triMesh=new Ke(this.triGeo,this.compositeMat),this.triMesh.frustumCulled=!1,this.postScene.add(this.triMesh)}prewarm(s,r){const o=[this.portalBlendMat,this.brightMat,this.blurMat,this.compositeMat];for(let v=0;v<o.length;v++)this.triMesh.material=o[v],s.setRenderTarget(r),s.render(this.postScene,this.postCamera);s.setRenderTarget(null)}resize(s,r){const o=Math.max(1,Math.floor(s)),v=Math.max(1,Math.floor(r));this.bloomW=Math.max(1,Math.floor(o*.25)),this.bloomH=Math.max(1,Math.floor(v*.25)),this.worldTargetA.setSize(o,v),this.worldTargetB.setSize(o,v),this.compositeSceneTarget.setSize(o,v),this.bloomA.setSize(this.bloomW,this.bloomH),this.bloomB.setSize(this.bloomW,this.bloomH),this.portalBlendMat.uniforms.uResolution.value.set(o,v),this.blurMat.uniforms.uTexelSize.value.set(1/this.bloomW,1/this.bloomH),this.compositeMat.uniforms.uResolution.value.set(o,v)}render(s,r,o,v,m,A,T,D,g,M,f,E,N,H,w,j,$){let K=this.worldTargetA.texture;if(r>.001){const k=this.portalBlendMat.uniforms;k.uFluidVel.value=w,k.uFluidDye.value=j,k.uProgress.value=r,k.uType.value=o,k.uTime.value=v,this.triMesh.material=this.portalBlendMat,s.setRenderTarget(this.compositeSceneTarget),s.render(this.postScene,this.postCamera),K=this.compositeSceneTarget.texture}this.brightMat.uniforms.uSceneTex.value=K,this.triMesh.material=this.brightMat,s.setRenderTarget(this.bloomA),s.render(this.postScene,this.postCamera),this.triMesh.material=this.blurMat,this.blurMat.uniforms.uTex.value=this.bloomA.texture,this.blurMat.uniforms.uDir.value.set(1,0),s.setRenderTarget(this.bloomB),s.render(this.postScene,this.postCamera),this.blurMat.uniforms.uTex.value=this.bloomB.texture,this.blurMat.uniforms.uDir.value.set(0,1),s.setRenderTarget(this.bloomA),s.render(this.postScene,this.postCamera),this.triMesh.material=this.compositeMat;const st=this.compositeMat.uniforms;st.uSceneTex.value=K,st.uFluidVel.value=w,st.uFluidDye.value=j,st.uTime.value=v,st.uVelocity.value=m,st.uSlashPulse.value=A,st.uSlashAngle.value=T,st.uSlashStart.value.set(D,g),st.uSlashEnd.value.set(M,f),st.uDomainPulse.value=E,st.uInvertFlash.value=N,st.uSeamPulse.value=H,st.uMode.value=$==="ink"?0:$==="manga"?1:2,s.setRenderTarget(null),s.render(this.postScene,this.postCamera)}dispose(){this.worldTargetA.dispose(),this.worldTargetB.dispose(),this.compositeSceneTarget.dispose(),this.bloomA.dispose(),this.bloomB.dispose(),this.triGeo.dispose(),this.portalBlendMat.dispose(),this.brightMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose()}}const ye=`
mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 41.3);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Radial #16171d horizon mist core tapering to #050507 obsidian chamber perimeter
vec3 obsidianMistColor(vec2 screenUv, float horizonLift) {
  vec3 coreMist = vec3(0.086, 0.090, 0.114);
  vec3 perimeter = vec3(0.020, 0.020, 0.027);
  vec2 delta = (screenUv - vec2(0.5, 0.46)) * vec2(1.15, 1.35);
  float radial = exp(-dot(delta, delta) * 2.1) * (0.65 + 0.55 * horizonLift);
  return mix(perimeter, coreMist, clamp(radial, 0.0, 1.0));
}

// Exponential chamber fog + analytical ground-bounce radiance near y = -2.4
vec3 applyChamberAtmosphere(vec3 color, vec3 worldPos, vec3 camPos, vec2 screenUv, float fogDensity) {
  float dist = length(worldPos - camPos);
  float fogAmt = 1.0 - exp(-dist * fogDensity);
  float bounce = exp(-max(worldPos.y + 2.4, 0.0) * 0.72) * 0.048;
  vec3 bounced = color + vec3(bounce * 0.92, bounce * 0.95, bounce * 1.06);
  vec3 mist = obsidianMistColor(screenUv, 0.85);
  return mix(bounced, mist, clamp(fogAmt, 0.0, 0.94));
}

// Compute 3D wet-ink surface normal from fluid dye gradients
vec3 fluidWetNormal(sampler2D dyeTex, vec2 uv, vec2 texel) {
  float l = texture(dyeTex, clamp(uv - vec2(texel.x, 0.0), 0.002, 0.998)).r;
  float r = texture(dyeTex, clamp(uv + vec2(texel.x, 0.0), 0.002, 0.998)).r;
  float d = texture(dyeTex, clamp(uv - vec2(0.0, texel.y), 0.002, 0.998)).r;
  float u = texture(dyeTex, clamp(uv + vec2(0.0, texel.y), 0.002, 0.998)).r;
  return normalize(vec3((l - r) * 3.4, (d - u) * 3.4, 1.0));
}

// Strictly non-premultiplied RGBA output helper
vec4 nonPremult(vec3 color, float alpha) {
  return vec4(max(color, vec3(0.0)), clamp(alpha, 0.0, 1.0));
}
`,Sy=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uEclipseCalm;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vRadius;

void main() {
  vec3 pos = position;
  float r = length(pos.xz);
  vRadius = r;

  // Analytical Flamm's Paraboloid embedding z = 2*sqrt(rs*(r - rs)) inverted downward as a gravity funnel
  float rs = 3.8;
  float safeR = max(r, rs);
  float flammHeight = 2.0 * sqrt(rs * (safeR - rs));
  float ripple = sin(r * 1.4 - uTime * 1.2) * 0.09 * (1.0 - uEclipseCalm * 0.75) * exp(-r * 0.06);
  pos.y = -4.8 + flammHeight * 0.38 + ripple;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,My=`precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;
in float vRadius;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uOpacity;
uniform float uEclipseCalm;

${ye}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Hairline relativistic geodesic contours without any Cartesian box grid
  float radialContours = 1.0 - smoothstep(0.0, 1.4, abs(fract(vRadius * 0.55) - 0.5) / max(fwidth(vRadius * 0.55), 1e-4));
  float spokeAngle = atan(vWorldPos.z + 28.0, vWorldPos.x) * 3.8197; // 24 spokes / 2pi
  float spokes = 1.0 - smoothstep(0.0, 1.4, abs(fract(spokeAngle) - 0.5) / max(fwidth(spokeAngle), 1e-4));

  float radialFade = smoothstep(3.8, 6.2, vRadius) * smoothstep(39.0, 14.0, vRadius);
  float innerGlow = exp(-max(vRadius - 4.2, 0.0) * 0.35) * 0.42;

  float lineLum = (radialContours * 0.36 + spokes * 0.14 + innerGlow * 0.32) * (1.0 - uEclipseCalm * 0.58);
  vec3 col = vec3(lineLum + dye * 0.18);
  float alpha = clamp((lineLum * 0.85 + innerGlow * 0.25 + dye * 0.16) * radialFade * uOpacity, 0.0, 1.0);

  if (alpha <= 0.004) discard;
  fragColor = nonPremult(col, alpha);
}
`,xy=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;

out vec2 vUv;
out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  float r = length(pos.xy);
  // Curved spherical obsidian seal lens
  pos.z += cos(r * 0.32) * 1.4 - r * r * 0.04;
  pos.z += sin(r * 1.4 - uTime * 1.8) * 0.07;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,by=`precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform sampler2D uMudraMap;
uniform sampler2D uFluidDye;
uniform float uOpacity;
uniform float uDissolve;

${ye}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 centered = vUv - 0.5;
  float r = length(centered) * 2.0;
  float circleMask = smoothstep(1.0, 0.52, r);
  if (circleMask <= 0.005) discard;

  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  float lum = dot(texture(uMudraMap, clamp(vUv, 0.01, 0.99)).rgb, vec3(0.299, 0.587, 0.114));
  float dissolveNoise = vnoise(vUv * 11.0) * 0.35 + (1.0 - r) * 0.65;
  float dissolveMask = smoothstep(uDissolve - 0.12, uDissolve + 0.08, dissolveNoise);
  float edgeGlow = smoothstep(0.08, 0.0, abs(dissolveNoise - uDissolve)) * smoothstep(0.02, 0.3, uDissolve);

  float ink = smoothstep(0.06, 0.92, lum) * 0.88 + edgeGlow * 1.25 + dye * 0.25;
  float alpha = clamp(circleMask * dissolveMask * uOpacity * (0.28 + lum * 0.72 + edgeGlow), 0.0, 1.0);
  if (alpha <= 0.01) discard;

  fragColor = nonPremult(vec3(ink), alpha);
}
`,Ty=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vUv;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vUv = uv;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,Cy=`precision highp float;

in vec3 vWorldPos;
in vec2 vUv;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform vec3 uHoleCenter;
uniform sampler2D uFluidDye;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uOpacity;
uniform float uEclipseCalm;
uniform vec2 uTilt;
uniform float uFluidSignedMode;
uniform int uMaxSteps;

${ye}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p *= 2.07;
    a *= 0.5;
  }
  return v;
}

vec3 toLocal(vec3 v) {
  float pitch = mix(0.22, 0.04, uEclipseCalm) + uTilt.y * 0.22;
  v.yz = rot2(pitch) * v.yz;
  v.xz = rot2(uTilt.x * 0.22) * v.xz;
  return v;
}

// 100% seamless Cartesian Keplerian accretion shear + relativistic Doppler beaming
float sampleDisk(vec3 pt, vec3 rayDir, float Rs) {
  float r = length(pt.xz);
  float innerR = Rs * 1.48;
  float outerR = Rs * mix(5.3, 3.2, uEclipseCalm);
  if (r < innerR || r > outerR) return 0.0;

  float radialNorm = (r - innerR) / max(outerR - innerR, 0.01);
  float innerEdge = smoothstep(0.0, 0.09, radialNorm);
  float outerEdge = smoothstep(1.0, 0.20, radialNorm);
  float envelope = innerEdge * outerEdge;

  float omega = 1.6 / pow(max(r / Rs, 1.1), 1.35);
  float cycle = 16.0;
  float t = uTime / cycle;
  float offA = (fract(t) - 0.5) * cycle;
  float offB = (fract(t + 0.5) - 0.5) * cycle;
  float wB = abs(2.0 * fract(t) - 1.0);

  vec2 pA = rot2(-omega * offA * 0.42 - radialNorm * 1.65) * pt.xz;
  vec2 pB = rot2(-omega * offB * 0.42 - radialNorm * 1.65) * pt.xz;

  float streakA = fbm(pA * 0.68 + vec2(radialNorm * 4.5, -uTime * 0.16));
  float streakB = fbm(pB * 0.68 + vec2(radialNorm * 4.5, -uTime * 0.16));
  float filaments = mix(streakA, streakB, wB);
  float fineShear = fbm(pA * 1.85 - vec2(radialNorm * 8.0, uTime * 0.25));
  float density = envelope * (0.24 + 0.92 * pow(filaments, 1.45) * (0.65 + 0.55 * fineShear));
  density *= (1.0 - uEclipseCalm * 0.72);

  float beta = clamp(sqrt(Rs / (2.0 * max(r, Rs * 1.1))) * 0.86, 0.0, 0.64);
  vec3 tangent = normalize(vec3(-pt.z, 0.0, pt.x) + vec3(1e-5));
  float cosTheta = dot(tangent, -rayDir);
  float doppler = 1.0 / max(1.0 - beta * cosTheta, 0.38);
  float beaming = clamp(pow(doppler, 2.0), 0.28, 2.15);

  return density * beaming * (0.75 + (1.0 - radialNorm) * 0.65);
}

void main() {
  if (uOpacity <= 0.005) discard;

  float planeR = length(vUv - 0.5) * 2.0;
  float edgeFeather = smoothstep(1.0, 0.68, planeR);
  if (edgeFeather <= 0.002) discard;

  float Rs = 2.6;
  vec3 ro = toLocal(uCamPos - uHoleCenter);
  vec3 rd = normalize(toLocal(vWorldPos - uCamPos));

  vec3 pos = ro;
  vec3 dir = rd;
  float bDot = dot(pos, dir);
  if (bDot < 0.0) {
    float rStart = 18.5;
    float c = dot(pos, pos) - rStart * rStart;
    if (c > 0.0) {
      float disc = bDot * bDot - c;
      if (disc <= 0.0) discard;
      pos += dir * (-bDot - sqrt(disc));
    }
  }

  float accumLum = 0.0;
  float transmittance = 1.0;
  float minRadius = 100.0;
  bool absorbed = false;

  for (int i = 0; i < 88; i++) {
    if (i >= uMaxSteps) break;

    float r = length(pos);
    minRadius = min(minRadius, r);

    if (r < Rs * 0.99) {
      absorbed = true;
      break;
    }
    if (r > 26.0 && dot(pos, dir) > 0.0) {
      break;
    }

    vec3 L = cross(pos, dir);
    float h2 = dot(L, L);
    float r2 = max(r * r, 0.05);
    vec3 acc = -1.5 * Rs * 0.5 * h2 * pos / (r2 * r2 * r);

    float stepLen = clamp(r * 0.138, 0.12, 1.05);
    vec3 prevPos = pos;
    dir = normalize(dir + acc * stepLen);
    pos += dir * stepLen;

    if ((prevPos.y > 0.0 && pos.y <= 0.0) || (prevPos.y < 0.0 && pos.y >= 0.0)) {
      float frac = abs(prevPos.y) / max(abs(prevPos.y - pos.y), 1e-5);
      vec3 hitPt = mix(prevPos, pos, frac);
      float diskEmit = sampleDisk(hitPt, dir, Rs);
      if (diskEmit > 0.001) {
        accumLum += transmittance * diskEmit * 0.94;
        transmittance *= exp(-diskEmit * 0.44);
      }
    }
  }

  float escapeMask = smoothstep(Rs * 0.96, Rs * 1.02, minRadius);
  if (absorbed) escapeMask = 0.0;
  float photonRing = escapeMask * exp(-abs(minRadius - Rs * 1.18) * mix(5.0, 8.8, uEclipseCalm)) * mix(1.72, 1.88, uEclipseCalm);
  float coronaGlow = escapeMask * exp(-max(minRadius - Rs, 0.0) * 0.85) * mix(0.46, 0.22, uEclipseCalm);

  // Subtle gravitationally lensed starfield micro-pinpoints warped around the Einstein ring
  vec2 starGrid = fract(dir.xy * 28.0 + dir.z * 9.0) - 0.5;
  float starCell = hash21(floor(dir.xy * 28.0 + dir.z * 9.0));
  float starPt = escapeMask * step(0.968, starCell) * exp(-dot(starGrid, starGrid) * 42.0) * 0.55;

  // Live gravitational lensing of uFluidDye ink vortices around photon ring
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 radialOffset = vUv - 0.5;
  float bendStrength = escapeMask * exp(-max(minRadius - Rs * 1.06, 0.0) * 0.55) * 0.24;
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  vec2 lensedUv = clamp(screenUv + radialOffset * bendStrength - vel * 0.015, 0.005, 0.995);
  float lensedDye = texture(uFluidDye, lensedUv).r * escapeMask * smoothstep(0.06, 0.52, bendStrength * 3.2);

  float finalLum = accumLum + photonRing + coronaGlow + starPt + lensedDye * 0.62;
  vec3 shadowCol = vec3(0.012, 0.013, 0.018);
  vec3 finalCol = mix(shadowCol, vec3(finalLum), escapeMask);
  float alpha = clamp((absorbed ? 1.0 : smoothstep(0.012, 0.24, finalLum + (1.0 - escapeMask))) * edgeFeather * uOpacity, 0.0, 1.0);

  fragColor = nonPremult(finalCol, alpha);
}
`,qt=new gt(0,.4,-28);class Ay{mesh;geometry;material;currentFade=0;constructor(s,r,o,v){this.geometry=new ms(52,52,1,1),this.material=new Bt({glslVersion:Gt,vertexShader:Ty,fragmentShader:Cy,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uCamPos:{value:new gt},uHoleCenter:{value:qt},uFluidDye:{value:r},uFluidVel:{value:o},uTime:{value:0},uOpacity:{value:1},uEclipseCalm:{value:0},uTilt:{value:new Ce},uFluidSignedMode:{value:v},uMaxSteps:{value:s?52:84}}}),this.mesh=new Ke(this.geometry,this.material),this.mesh.position.copy(qt),this.mesh.frustumCulled=!1,this.mesh.visible=!0,this.mesh.renderOrder=3}update(s,r,o,v,m,A,T,D,g){const M=A?1:.48,f=1-Math.pow(1-.14,Math.min(g,.05)*60);this.currentFade+=(M-this.currentFade)*f;const E=Math.max(0,Math.min(1,(m-.9)/.08));if(this.mesh.visible=this.currentFade>.005,!this.mesh.visible)return;this.mesh.quaternion.copy(s.quaternion);const N=this.material.uniforms;N.uCamPos.value.copy(s.position),N.uFluidDye.value=r,N.uFluidVel.value=o,N.uTime.value=v,N.uOpacity.value=this.currentFade,N.uEclipseCalm.value=E,N.uTilt.value.set(T,D)}dispose(){this.geometry.dispose(),this.material.dispose()}}const zy=`precision highp float;

in vec3 position;
in vec2 uv;
in mat4 instanceMatrix;
in float aCometIntensity;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;
out float vIntensity;

void main() {
  vUv = uv;
  vIntensity = aCometIntensity;
  vec4 world = instanceMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,_y=`precision highp float;

in vec2 vUv;
in float vIntensity;

out vec4 fragColor;

uniform float uOpacity;

${ye}

void main() {
  if (vIntensity <= 0.01 || uOpacity <= 0.01) discard;
  // Bright leading head tapering smoothly to a fine ionized tail along vUv.y
  float core = smoothstep(0.5, 0.0, abs(vUv.x - 0.5));
  float tail = smoothstep(0.0, 0.92, vUv.y);
  float glow = core * (0.28 + tail * 1.45) * vIntensity;
  float alpha = clamp(core * tail * vIntensity * uOpacity, 0.0, 1.0);
  fragColor = nonPremult(vec3(glow), alpha);
}
`,Ey=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vArcUv;

void main() {
  vArcUv = uv;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`,wy=`precision highp float;

in vec2 vArcUv;

out vec4 fragColor;

uniform float uTime;
uniform float uOpacity;

${ye}

void main() {
  if (uOpacity <= 0.01) discard;
  float crossGlow = smoothstep(0.5, 0.05, abs(vArcUv.y - 0.5));
  float dash = smoothstep(0.30, 0.45, fract(vArcUv.x * 16.0 - uTime * 4.2));
  float fade = smoothstep(1.0, 0.08, vArcUv.x);
  float intensity = crossGlow * dash * fade;
  if (intensity <= 0.02) discard;
  fragColor = nonPremult(vec3(1.55), intensity * uOpacity);
}
`,Oa=420,_i=64,or=128,ov=7.4;class Dy{group=new b1;cometsMesh;aimLine;streakGeo;streakMat;arcGeo;arcMat;cPos=new Float32Array(Oa*3);cVel=new Float32Array(Oa*3);cLife=new Float32Array(Oa);cIntensity;cIntensityArr=new Float32Array(Oa);arcPos=new Float32Array(_i*2*3);arcUvs=new Float32Array(_i*2*2);scratchVec=new gt;scratchDir=new gt;scratchLaunchOrigin=new gt;scratchLaunchVel=new gt;scratchUp=new gt(0,1,0);scratchPos=new gt;scratchVel=new gt;scratchSide=new gt;scratchLook=new hr;scratchFinal=new hr;scratchQuat=new dv;writeCursor=0;activeComets=0;initialRingDone=!1;aimValid=!1;constructor(){this.streakGeo=new ms(.11,1,1,1),this.streakGeo.rotateX(Math.PI/2);const s=new T1(this.cIntensityArr,1);this.cIntensity=s,this.streakGeo.setAttribute("aCometIntensity",s),this.streakMat=new Bt({glslVersion:Gt,vertexShader:zy,fragmentShader:_y,side:En,transparent:!0,depthWrite:!1,blending:ps,uniforms:{uOpacity:{value:1}}}),this.cometsMesh=new mr(this.streakGeo,this.streakMat,Oa),this.cometsMesh.frustumCulled=!1,this.cometsMesh.renderOrder=4;const r=[];for(let o=0;o<_i;o++){const v=o/(_i-1),m=o*4;if(this.arcUvs[m]=v,this.arcUvs[m+1]=0,this.arcUvs[m+2]=v,this.arcUvs[m+3]=1,o<_i-1){const A=o*2,T=A+1,D=A+2,g=A+3;r.push(A,T,D,T,g,D)}}this.arcGeo=new Di,this.arcGeo.setAttribute("position",new el(this.arcPos,3)),this.arcGeo.setAttribute("uv",new el(this.arcUvs,2)),this.arcGeo.setIndex(r),this.arcMat=new Bt({glslVersion:Gt,vertexShader:Ey,fragmentShader:wy,side:En,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}}}),this.aimLine=new Ke(this.arcGeo,this.arcMat),this.aimLine.frustumCulled=!1,this.aimLine.visible=!1,this.aimLine.renderOrder=6,this.group.add(this.cometsMesh,this.aimLine)}get activeCount(){return this.activeComets}accelAt(s,r,o,v,m,A,T){const D=qt.x-s,g=qt.y-r,M=qt.z-o,f=D*D+g*g+M*M,E=Math.sqrt(f)+.001,N=or/(f*E+4.5),H=1+3.2/(f+2.5),w=N*H,j=14/(f*E+8);T.set(D*w-M*j-v*.015,g*w-m*.02,M*w+D*j-A*.015)}spawnComet(s,r,o,v,m,A,T){const D=this.writeCursor;this.writeCursor=(this.writeCursor+1)%Oa;const g=D*3;this.cPos[g]=s,this.cPos[g+1]=r,this.cPos[g+2]=o,this.cVel[g]=v,this.cVel[g+1]=m,this.cVel[g+2]=A,this.cLife[D]=T}seedOrbitalRing(){const s=qt.x,r=qt.y,o=qt.z;for(let v=0;v<160;v++){const m=v/160*Math.PI*2+(Math.random()-.5)*.35,A=7.8+Math.random()*9.5,T=s+Math.cos(m)*A,D=o+Math.sin(m)*A*.85,g=r+Math.sin(m)*(A*.24)+(Math.random()-.5)*1.2,M=Math.sqrt(or/A)*(.88+Math.random()*.24);this.spawnComet(T,g,D,-Math.sin(m)*M,Math.cos(m)*M*.24+(Math.random()-.5)*1,Math.cos(m)*M*.85,2.2+Math.random()*.8)}}launchCometBurst(s,r,o,v=28){this.scratchVec.set(s,r,.5).unproject(o),this.scratchDir.subVectors(this.scratchVec,o.position).normalize();const A=(qt.z+5.5-o.position.z)/(Math.abs(this.scratchDir.z)>1e-4?this.scratchDir.z:-1),T=Math.max(A,6);let D=o.position.x+this.scratchDir.x*T,g=o.position.y+this.scratchDir.y*T;const M=D-qt.x,f=g-qt.y,E=Math.hypot(M,f);if(E<ov){const N=(ov+.6)/Math.max(E,.01);D=qt.x+M*N,g=qt.y+f*N}for(let N=0;N<v;N++){const H=Math.random()*Math.PI*2,w=Math.random()*1.3,j=D+Math.cos(H)*w,$=g+Math.sin(H)*w,K=qt.z+(Math.random()-.5)*3.8,st=j-qt.x,k=$-qt.y,Z=K-qt.z,Y=Math.max(Math.hypot(st,k,Z),4.6),B=Math.sqrt(or/Y)*(.82+Math.random()*.36),X=1/Math.max(Math.hypot(st,Z),.1);this.spawnComet(j,$,K,-Z*X*B+(Math.random()-.5)*1.5,-k*.18+(Math.random()-.5)*1.4,st*X*B+(Math.random()-.5)*1.5,2+Math.random()*.8)}}updateAimArc(s,r,o,v,m,A){if(this.aimValid=A,this.aimLine.visible=A,!A)return;this.scratchVec.set(s,r,.5).unproject(m),this.scratchDir.subVectors(this.scratchVec,m.position).normalize();const D=(qt.z+9-m.position.z)/(Math.abs(this.scratchDir.z)>1e-4?this.scratchDir.z:-1),g=Math.max(D,5.5);this.scratchLaunchOrigin.set(m.position.x+this.scratchDir.x*g,m.position.y+this.scratchDir.y*g,qt.z+9);const M=s-o,f=r-v;this.scratchLaunchVel.set(M*16.5+3.4,f*13,-Math.hypot(M,f)*5.8-3.2);let E=this.scratchLaunchOrigin.x,N=this.scratchLaunchOrigin.y,H=this.scratchLaunchOrigin.z,w=this.scratchLaunchVel.x,j=this.scratchLaunchVel.y,$=this.scratchLaunchVel.z;const K=.048,st=.085;for(let k=0;k<_i;k++){this.scratchPos.set(E,N,H),this.scratchVel.set(w,j,$).normalize(),this.scratchDir.subVectors(m.position,this.scratchPos).normalize(),this.scratchSide.crossVectors(this.scratchVel,this.scratchDir).normalize().multiplyScalar(st);const Z=k*6;this.arcPos[Z]=E-this.scratchSide.x,this.arcPos[Z+1]=N-this.scratchSide.y,this.arcPos[Z+2]=H-this.scratchSide.z,this.arcPos[Z+3]=E+this.scratchSide.x,this.arcPos[Z+4]=N+this.scratchSide.y,this.arcPos[Z+5]=H+this.scratchSide.z,this.accelAt(E,N,H,w,j,$,this.scratchVec);const Y=E+w*(K*.5),B=N+j*(K*.5),X=H+$*(K*.5),P=w+this.scratchVec.x*(K*.5),nt=j+this.scratchVec.y*(K*.5),rt=$+this.scratchVec.z*(K*.5);this.accelAt(Y,B,X,P,nt,rt,this.scratchDir),E+=P*K,N+=nt*K,H+=rt*K,w+=this.scratchDir.x*K,j+=this.scratchDir.y*K,$+=this.scratchDir.z*K}this.arcGeo.attributes.position.needsUpdate=!0}fireAimedVolley(){if(!this.aimValid)return;this.aimValid=!1,this.aimLine.visible=!1;const s=this.scratchLaunchOrigin.x,r=this.scratchLaunchOrigin.y,o=this.scratchLaunchOrigin.z,v=this.scratchLaunchVel.x,m=this.scratchLaunchVel.y,A=this.scratchLaunchVel.z;for(let T=0;T<36;T++)this.spawnComet(s+(Math.random()-.5)*.45,r+(Math.random()-.5)*.45,o+(Math.random()-.5)*.45,v+(Math.random()-.5)*1.4,m+(Math.random()-.5)*1.4,A+(Math.random()-.5)*1.4,2.6+Math.random()*.8)}update(s,r,o,v,m){v&&!this.initialRingDone&&(this.initialRingDone=!0,this.seedOrbitalRing());const A=1-Math.max(0,Math.min(1,(s-.91)/.07))*.45;this.cometsMesh.visible=!0,this.arcMat.uniforms.uTime.value=r,this.arcMat.uniforms.uOpacity.value=this.aimValid?Math.max(.45,m):0,this.streakMat.uniforms.uOpacity.value=A;const T=Math.min(o,.04);let D=0;for(let g=0;g<Oa;g++){const M=this.cLife[g];if(M<=.01){this.cIntensityArr[g]=0;continue}const f=g*3,E=this.cPos[f],N=this.cPos[f+1],H=this.cPos[f+2],w=this.cVel[f],j=this.cVel[f+1],$=this.cVel[f+2],K=E-qt.x,st=N-qt.y,k=H-qt.z,Z=Math.hypot(K,st,k);if(Z<3.6||Z>58){this.cLife[g]=0,this.cIntensityArr[g]=0;continue}this.accelAt(E,N,H,w,j,$,this.scratchVec);const Y=E+w*(T*.5),B=N+j*(T*.5),X=H+$*(T*.5),P=w+this.scratchVec.x*(T*.5),nt=j+this.scratchVec.y*(T*.5),rt=$+this.scratchVec.z*(T*.5);this.accelAt(Y,B,X,P,nt,rt,this.scratchDir);const vt=E+P*T,bt=N+nt*T,Dt=H+rt*T,xt=w+this.scratchDir.x*T,L=j+this.scratchDir.y*T,F=$+this.scratchDir.z*T;this.cPos[f]=vt,this.cPos[f+1]=bt,this.cPos[f+2]=Dt,this.cVel[f]=xt,this.cVel[f+1]=L,this.cVel[f+2]=F,this.cLife[g]=M-T*.14;const W=Math.hypot(xt,L,F),tt=Math.min(2.4,Math.max(.28,W*.14));this.cIntensityArr[g]=Math.min(1.5,M*.75*(.65+W*.05)),this.scratchPos.set(vt,bt,Dt),this.scratchVel.set(vt+xt,bt+L,Dt+F),this.scratchLook.lookAt(this.scratchVel,this.scratchPos,this.scratchUp),this.scratchQuat.setFromRotationMatrix(this.scratchLook),this.scratchFinal.compose(this.scratchPos,this.scratchQuat,this.scratchUp.set(1,1,tt)),this.scratchUp.set(0,1,0),this.cometsMesh.setMatrixAt(g,this.scratchFinal),D++}v&&s>.75&&D<36&&this.seedOrbitalRing(),this.activeComets=D,this.cometsMesh.instanceMatrix.needsUpdate=!0,this.cIntensity.needsUpdate=!0}dispose(){this.streakGeo.dispose(),this.streakMat.dispose(),this.arcGeo.dispose(),this.arcMat.dispose()}}class Uy{scene=new wi;camera;blackHole;comets;funnelGeo;funnelMat;funnelMesh;sealGeo;sealMat;sealMesh;dissolveProgress=0;constructor(s,r,o,v,m){this.camera=new ys(47,1,.2,220),this.scene.background=new vs(263174),this.blackHole=new Ay(m,o,r,v),this.funnelGeo=new C1(4,38,96,44),this.funnelGeo.rotateX(-Math.PI/2),this.funnelMat=new Bt({glslVersion:Gt,vertexShader:Sy,fragmentShader:My,side:En,transparent:!0,depthWrite:!1,blending:ps,uniforms:{uCamPos:{value:new gt},uFluidDye:{value:o},uTime:{value:0},uOpacity:{value:1},uEclipseCalm:{value:0}}}),this.funnelMesh=new Ke(this.funnelGeo,this.funnelMat),this.funnelMesh.position.set(qt.x,qt.y,qt.z),this.funnelMesh.frustumCulled=!1,this.sealGeo=new ms(13.5,7.6,28,28),this.sealMat=new Bt({glslVersion:Gt,vertexShader:xy,fragmentShader:by,side:En,transparent:!0,depthWrite:!1,uniforms:{uMudraMap:{value:s},uFluidDye:{value:o},uTime:{value:0},uOpacity:{value:1},uDissolve:{value:0}}}),this.sealMesh=new Ke(this.sealGeo,this.sealMat),this.sealMesh.position.set(0,.35,-19.2),this.sealMesh.frustumCulled=!1,this.comets=new Dy,this.scene.add(this.blackHole.mesh,this.funnelMesh,this.sealMesh,this.comets.group)}setMudraTexture(s){this.sealMat.uniforms.uMudraMap.value=s}setAspect(s){this.camera.aspect=s,this.camera.updateProjectionMatrix()}prewarm(s,r){const o=this.comets.aimLine.visible,v=this.sealMesh.visible;this.comets.aimLine.visible=!0,this.sealMesh.visible=!0,s.compile(this.scene,this.camera),s.setRenderTarget(r),s.render(this.scene,this.camera),s.setRenderTarget(null),this.comets.aimLine.visible=o,this.sealMesh.visible=v}update(s,r,o,v,m,A,T,D,g,M){const f=Math.max(0,Math.min(1,(o-.9)/.08));this.blackHole.update(this.camera,r,s,A,o,D,v,m,T);const E=this.funnelMat.uniforms;E.uCamPos.value.copy(this.camera.position),E.uFluidDye.value=r,E.uTime.value=A,E.uOpacity.value=D?.95:.42,E.uEclipseCalm.value=f,D?this.dissolveProgress=Math.min(1.3,this.dissolveProgress+Math.min(T,.05)*1.15):this.dissolveProgress=Math.max(0,this.dissolveProgress-Math.min(T,.05)*2);const N=Math.max(0,Math.min(1,(o-.84)/.06))*1.3,H=Math.max(this.dissolveProgress,N),w=Math.max(0,1-H);if(this.sealMesh.visible=w>.01,this.sealMesh.visible){this.sealMesh.lookAt(this.camera.position),this.sealMesh.scale.setScalar((M?.72:1)*(1+H*.25));const j=this.sealMat.uniforms;j.uFluidDye.value=r,j.uTime.value=A,j.uOpacity.value=w,j.uDissolve.value=H}this.comets.update(o,A,T,D,g)}dispose(){this.blackHole.dispose(),this.funnelGeo.dispose(),this.funnelMat.dispose(),this.sealGeo.dispose(),this.sealMat.dispose(),this.comets.dispose()}}const Ny=`precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uWarpPhase;
uniform float uWellStrength;
uniform vec3 uWellWorld;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec2 vClipUv;
out float vWarpMetric;

vec3 mobiusTransform(vec3 rawPos, float tPhase, out float metricOut) {
  vec3 pos = rawPos;
  float zWeight = pos.z * 0.022;
  float angle = tPhase * zWeight * zWeight * sign(zWeight);
  float sa = sin(angle);
  float ca = cos(angle);

  mat2 m2 = mat2(ca, -sa, sa, ca);
  pos.xy = m2 * pos.xy;
  pos.z += sin(tPhase) * 1.4;
  pos = pos.xzy;

  float rad = 22.0;
  pos /= rad;

  // 1. Inverse Stereographic Projection: R³ -> Unit Hypersphere S³ ⊂ R⁴
  vec3 a = pos;
  vec2 pq = vec2(-1.0, 0.5) * (tPhase * 0.42);
  float ada = dot(a, a);
  vec4 b = vec4(2.0 * a, ada - 1.0) / (1.0 + ada);

  // 2. 4D Isoclinic Double Rotation across XY and ZW planes
  vec4 pq_cs = vec4(cos(pq), sin(pq)).xzyw;
  vec2 np1 = vec2(-1.0, 1.0);
  vec4 c = (b.xxyy * np1.yxyy * pq_cs + b.zzww * np1.yyxy * pq_cs.yxwz).xzyw;

  // 3. Forward Stereographic Back-Projection S³ -> R³ (safe pole denominator)
  float denom = max(0.32, 1.0 - c.w);
  metricOut = clamp(1.0 / denom, 0.5, 3.2);
  pos = c.xyz / denom;
  pos = pos.xzy;

  return pos * rad;
}

void main() {
  vUv = uv;
  float metric = 1.0;
  vec3 warped = mobiusTransform(position, uWarpPhase + uTime * 0.12, metric);

  // Tangent-space finite-difference normal re-derivation on the conformal manifold
  vec3 N = normalize(normal);
  vec3 upRef = abs(N.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, N));
  vec3 B = normalize(cross(N, T));
  float eps = 0.08;
  float mDummy = 0.0;
  vec3 wt = mobiusTransform(position + T * eps, uWarpPhase + uTime * 0.12, mDummy);
  vec3 wb = mobiusTransform(position + B * eps, uWarpPhase + uTime * 0.12, mDummy);
  vec3 dNormal = normalize(cross(wt - warped, wb - warped));
  if (dot(dNormal, -N) < 0.0) dNormal = -dNormal;

  vec4 world = modelMatrix * vec4(warped, 1.0);

  // Subtle 3D Gravity Well local curvature pull on the surrounding manifold
  if (uWellStrength > 0.01) {
    vec3 toWell = uWellWorld - world.xyz;
    float dWell = length(toWell) + 0.5;
    world.xyz += normalize(toWell) * exp(-dWell * 0.12) * uWellStrength * 1.85;
  }

  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * dNormal);
  vWarpMetric = metric;

  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,Ry=`precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec2 vClipUv;
in float vWarpMetric;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uShatterMap;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uWellStrength;
uniform vec3 uWellWorld;
uniform float uFluidSignedMode;

${ye}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.45, dye);

  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  if (dot(N, V) < 0.0) N = -N;

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.8);

  // Seamless conformal UV tiling along the twisted hypersphere manifold
  vec2 ringUv = vec2(fract(vUv.x * 3.0), vUv.y * 4.0 - uTime * 0.03);
  vec2 distortedUv = fract(ringUv - vel * 0.014);
  float inkPlate = dot(texture(uShatterMap, distortedUv).rgb, vec3(0.299, 0.587, 0.114));

  // Fine architectural structural ribs & conformal geodesic meridians
  float ribLong = 1.0 - smoothstep(0.0, 1.35, abs(fract(vUv.y * 48.0) - 0.5) / max(fwidth(vUv.y * 48.0), 1e-4));
  float ribCirc = 1.0 - smoothstep(0.0, 1.4, abs(fract(vUv.x * 24.0) - 0.5) / max(fwidth(vUv.x * 24.0), 1e-4));
  float lattice = max(ribLong * 0.85, ribCirc * 0.32);

  // 3D Gravity Well shockwave halo around cursor target
  float wellDist = length(vWorldPos - uWellWorld);
  float wellGlow = exp(-wellDist * 0.22) * uWellStrength * (0.45 + 0.55 * sin(wellDist * 3.5 - uTime * 6.0));

  vec3 baseCol = vec3(0.022, 0.023, 0.030)
    + vec3(inkPlate * (0.22 + 0.18 * fresnel))
    + vec3(lattice * (0.14 + 0.36 * fresnel + 0.18 * vWarpMetric))
    + vec3(wellGlow * 0.72);

  vec3 xrayStream = vec3(0.032, 0.036, 0.048)
    + vec3(lattice * 0.65 + inkPlate * 0.45 + fresnel * 0.55);

  vec3 col = mix(baseCol, xrayStream, xray);
  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.015);

  fragColor = nonPremult(finalCol, 1.0);
}
`,Oy=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;

out vec2 vUv;
out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  pos.z += sin(uv.x * 6.0 - uTime * 1.4) * 0.14;
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,Vy=`precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uTypeTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uOpacity;
uniform float uFluidSignedMode;

${ye}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;

  // Fluid shear + subtle wave distortion driving analytical Jacobian caustics
  vec2 waveOff = vec2(
    sin(vUv.y * 14.0 + uTime * 1.4),
    cos(vUv.x * 10.0 - uTime * 1.1)
  ) * (0.0035 + dye * 0.016);

  vec2 warpedUv = clamp(vUv + vel * 0.024 + waveOff, vec2(0.002), vec2(0.998));

  // Resolution-independent analytical Jacobian caustic concentration
  vec2 dU = dFdx(warpedUv);
  vec2 dV = dFdy(warpedUv);
  float warpedArea = abs(dU.x * dV.y - dU.y * dV.x);
  vec2 bU = dFdx(vUv);
  vec2 bV = dFdy(vUv);
  float baseArea = max(abs(bU.x * bV.y - bU.y * bV.x), 1e-8);
  float jacRatio = warpedArea / baseArea;
  float caustic = clamp(1.0 / max(jacRatio, 0.34), 0.75, 2.35);

  // Xerox multi-generation edge toner bleed
  float centerSample = texture(uTypeTex, warpedUv).r;
  float bleedX = texture(uTypeTex, clamp(warpedUv + vec2(0.0032, 0.0), 0.002, 0.998)).r;
  float bleedY = texture(uTypeTex, clamp(warpedUv - vec2(0.0, 0.0045), 0.002, 0.998)).r;
  float grain = vnoise(warpedUv * vec2(140.0, 48.0) + uTime * 0.25);

  float inkCore = smoothstep(0.28, 0.72, centerSample + (grain - 0.5) * 0.22);
  float halo = max(bleedX, bleedY) * 0.45;
  float mask = clamp(inkCore + halo * 0.35, 0.0, 1.0);

  if (mask <= 0.015) discard;

  vec3 col = vec3(inkCore * caustic * 0.92 + halo * 0.35);
  col = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.011);

  fragColor = nonPremult(col, mask * uOpacity);
}
`,fs=1024,hs=220,By={en:"CODE AS PHYSICS",tr:"KOD DEĞİL, FİZİK"};class Gy{mesh;canvas;ctx;texture;geometry;material;currentLang="en";disposed=!1;constructor(s,r,o){this.canvas=document.createElement("canvas"),this.canvas.width=fs,this.canvas.height=hs,this.ctx=this.canvas.getContext("2d"),this.texture=new A1(this.canvas),this.texture.colorSpace=pv,this.texture.minFilter=Fe,this.texture.magFilter=Fe,this.texture.generateMipmaps=!1,this.drawPlate("en"),document.fonts?.ready.then(()=>{this.disposed||this.drawPlate(this.currentLang)}),this.geometry=new ms(11,2.36,32,8),this.material=new Bt({glslVersion:Gt,vertexShader:Oy,fragmentShader:Vy,side:En,transparent:!0,depthWrite:!1,uniforms:{uCamPos:{value:new gt},uTypeTex:{value:this.texture},uFluidVel:{value:s},uFluidDye:{value:r},uTime:{value:0},uOpacity:{value:1},uFluidSignedMode:{value:o}}}),this.mesh=new Ke(this.geometry,this.material),this.mesh.position.set(0,.65,-2.5),this.mesh.visible=!0}setLang(s){this.currentLang!==s&&(this.currentLang=s,this.drawPlate(s))}drawPlate(s){const r=this.ctx;if(!r)return;const o=By[s];r.clearRect(0,0,fs,hs),r.fillStyle="#000000",r.fillRect(0,0,fs,hs),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#f2f1ec",r.font='800 138px "Barlow Condensed", sans-serif',r.fillText(o,fs*.5,hs*.52),this.texture.needsUpdate=!0}update(s,r,o,v,m){this.mesh.visible=!0,this.mesh.scale.setScalar(m?.52:.78),this.mesh.position.y=m?.85:.65,this.mesh.lookAt(s.position.x*.3,s.position.y*.3,s.position.z);const A=this.material.uniforms;A.uCamPos.value.copy(s.position),A.uFluidVel.value=r,A.uFluidDye.value=o,A.uTime.value=v,A.uOpacity.value=1}dispose(){this.disposed=!0,this.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}const Hy=`precision highp float;

in vec3 position;
in float aEdge;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vEdge;

void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vEdge = aEdge;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,Ly=`precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;
in float vEdge;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uBlastGlow;
uniform float uOpacity;

${ye}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  // Razor-sharp flat obsidian crystal facets via screen-space derivatives
  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N, uCamPos - vWorldPos) < 0.0) N = -N;

  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = 0.08 + 0.92 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);

  vec3 keyDir = normalize(vec3(0.45, 0.72, 0.58));
  vec3 rimDir = normalize(vec3(-0.65, -0.25, -0.68));
  vec3 H = normalize(keyDir + V);
  float spec = pow(max(dot(N, H), 0.0), 40.0);
  float ndotl = max(dot(N, keyDir), 0.0);
  float rimLight = pow(max(dot(N, rimDir), 0.0), 2.0);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.48, dye);

  vec3 obsidian = vec3(0.032, 0.034, 0.044)
    + vec3(ndotl * 0.24 + spec * 1.05 + fresnel * 0.58 + rimLight * 0.22);
  float rib = 1.0 - smoothstep(0.0, 1.5, abs(fract(vWorldPos.y * 2.8 + uTime * 0.25) - 0.5) / max(fwidth(vWorldPos.y * 2.8), 1e-4));
  vec3 skeleton = vec3(0.04, 0.045, 0.06) + vec3(fresnel * 1.2 + rib * 0.75 + vEdge * 0.35);

  vec3 col = mix(obsidian, skeleton, xray);
  col += vec3(uBlastGlow * (0.28 + fresnel * 0.45));

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.016);
  fragColor = nonPremult(finalCol, uOpacity);
}
`;function cr(p){const s=Math.sin(p*127.1+311.7)*43758.5453123;return s-Math.floor(s)}function jy(p=1){const s=p,r=[0,.72*s,0],o=[0,-.68*s,0],v=[[.24*s,.14*s,.14*s],[0,.18*s,.22*s],[-.22*s,.12*s,.12*s],[-.18*s,-.06*s,-.14*s],[.04*s,-.08*s,-.22*s],[.22*s,0*s,-.12*s]],m=[],A=[],T=(g,M,f,E)=>{m.push(g[0],g[1],g[2],M[0],M[1],M[2],f[0],f[1],f[2]),A.push(E,.25,.25)};for(let g=0;g<6;g++){const M=v[g],f=v[(g+1)%6];T(r,M,f,1),T(o,f,M,.85)}const D=new Di;return D.setAttribute("position",new el(new Float32Array(m),3)),D.setAttribute("aEdge",new el(new Float32Array(A),1)),D.computeVertexNormals(),D}function Yy(p=11){const s=new z1(1.95,3),r=s.index?s.toNonIndexed():s;r!==s&&s.dispose();const o=r.getAttribute("position"),v=o.count,m=[];for(let T=0;T<9;T++){const D=cr(p*7.3+T*19.1)*Math.PI*2,g=Math.acos(2*cr(p*11.7+T*23.3)-1),M=Math.sin(g)*Math.cos(D),f=Math.cos(g),E=Math.sin(g)*Math.sin(D),N=1.28+cr(p*31.9+T*13.1)*.42;m.push([M,f,E,N])}const A=new Float32Array(v*3);for(let T=0;T<v;T++){let D=o.getX(T),g=o.getY(T),M=o.getZ(T);const f=Math.hypot(D,g,M)||1;let E=D/f,N=g/f,H=M/f,w=f;for(let B=0;B<m.length;B++){const[X,P,nt,rt]=m[B],vt=E*X+N*P+H*nt;if(vt>.16){const bt=rt/vt;bt<w&&(w=bt)}}const j=Math.min(f*1.04,w*.94+f*.12);D=E*j*.86,g=N*j*1.44,M=H*j*.68;const $=g*.14*((p%2===0?1:-1)*.8),K=Math.cos($),st=Math.sin($),k=D*K-M*st,Z=D*st+M*K;o.setXYZ(T,k,g,Z);const Y=Math.hypot(k,g*.68,Z)||1;A[T*3]=k/Y,A[T*3+1]=g*.68/Y,A[T*3+2]=Z/Y}return r.computeVertexNormals(),r.setAttribute("aSmoothNormal",new el(A,3)),r}function tl(p){const s=Math.sin(p*127.1+311.7)*43758.5453123;return s-Math.floor(s)}class qy{shardMesh;shardCount;shardGeo;shardMat;pos;vel;rot;rotVel;scales;seeds;dummy=new yv;blastGlow=0;constructor(s,r){this.shardCount=r?54:84,this.shardGeo=jy(.48),this.shardMat=new Bt({glslVersion:Gt,vertexShader:Hy,fragmentShader:Ly,transparent:!0,uniforms:{uCamPos:{value:new gt},uFluidDye:{value:s},uTime:{value:0},uBlastGlow:{value:0},uOpacity:{value:1}}}),this.shardMesh=new mr(this.shardGeo,this.shardMat,this.shardCount),this.shardMesh.frustumCulled=!1,this.pos=new Float32Array(this.shardCount*3),this.vel=new Float32Array(this.shardCount*3),this.rot=new Float32Array(this.shardCount*3),this.rotVel=new Float32Array(this.shardCount*3),this.scales=new Float32Array(this.shardCount),this.seeds=new Float32Array(this.shardCount);for(let o=0;o<this.shardCount;o++){const v=o*3,m=tl(o*17.13+5.1);this.seeds[o]=m,this.scales[o]=.44+tl(o*9.7)*.94;const A=o/this.shardCount*Math.PI*2+m*.9,T=2.6+tl(o*31.3)*4.8;this.pos[v]=Math.cos(A)*T,this.pos[v+1]=(tl(o*11.9)-.5)*4.6,this.pos[v+2]=2+tl(o*23.1)*14,this.rot[v]=tl(o*3.1)*Math.PI*2,this.rot[v+1]=tl(o*4.7)*Math.PI*2,this.rot[v+2]=tl(o*6.3)*Math.PI*2,this.rotVel[v]=(tl(o*13.7)-.5)*1.6,this.rotVel[v+1]=(tl(o*19.1)-.5)*1.9,this.rotVel[v+2]=(tl(o*23.3)-.5)*1.4}}triggerBlast(s,r){this.blastGlow=1;const o=Math.hypot(s,r)||1,v=s/o,m=r/o;for(let A=0;A<this.shardCount;A++){const T=A*3,D=this.seeds[A],g=this.pos[T],M=this.pos[T+1],f=this.pos[T+2]-9,E=Math.hypot(g,M,f)+.35,N=8.5+D*6.5;this.vel[T]+=g/E*N+v*6.5,this.vel[T+1]+=M/E*N+m*5.5,this.vel[T+2]+=f/E*(N*.7),this.rotVel[T]+=(D-.5)*6.5,this.rotVel[T+1]+=(.5-D)*7.2}}update(s,r,o,v,m,A,T,D,g,M){const f=Math.min(v,.05);this.blastGlow=this.blastGlow>.005?this.blastGlow*Math.exp(-f*4.5):0;const E=this.shardMat.uniforms;E.uCamPos.value.copy(s.position),E.uFluidDye.value=r,E.uTime.value=o,E.uBlastGlow.value=this.blastGlow,E.uOpacity.value=1;const N=Math.exp(-3.1*f);for(let H=0;H<this.shardCount;H++){const w=H*3,j=this.seeds[H],$=H/this.shardCount*Math.PI*2,K=$+o*(.28+j*.22),st=4.6+j*4.4,k=H*7%this.shardCount/this.shardCount,Z=Math.cos(K)*st,Y=Math.sin(K)*st*.68+Math.sin(o*.9+$*2)*.75,B=1.5+k*13.5;let X=this.pos[w],P=this.pos[w+1],nt=this.pos[w+2],rt=this.vel[w],vt=this.vel[w+1],bt=this.vel[w+2];const Dt=10.5;if(rt+=(Z-X)*Dt*f,vt+=(Y-P)*Dt*f,bt+=(B-nt)*Dt*f,m&&g>.02){const W=A-X,tt=T-P,lt=D-nt,Yt=Math.hypot(W,tt,lt)+.35,Zt=g*28/(Yt*.38+.75);rt+=W/Yt*Zt*f-lt/Yt*Zt*.7*f,vt+=tt/Yt*Zt*f,bt+=lt/Yt*Zt*f+W/Yt*Zt*.7*f}rt*=N,vt*=N,bt*=N,X+=rt*f,P+=vt*f,nt+=bt*f,this.pos[w]=X,this.pos[w+1]=P,this.pos[w+2]=nt,this.vel[w]=rt,this.vel[w+1]=vt,this.vel[w+2]=bt;const xt=this.rot[w]+this.rotVel[w]*f,L=this.rot[w+1]+this.rotVel[w+1]*f,F=this.rot[w+2]+this.rotVel[w+2]*f;this.rot[w]=xt,this.rot[w+1]=L,this.rot[w+2]=F,this.dummy.position.set(X,P,nt),this.dummy.rotation.set(xt,L,F),this.dummy.scale.setScalar(this.scales[H]*(M?.78:1)),this.dummy.updateMatrix(),this.shardMesh.setMatrixAt(H,this.dummy.matrix)}this.shardMesh.instanceMatrix.needsUpdate=!0}dispose(){this.shardGeo.dispose(),this.shardMat.dispose()}}class Xy{scene=new wi;camera;shardSwarm;kineticType;manifoldGeo;manifoldMat;manifoldMesh;constructor(s,r,o,v,m){this.camera=new ys(52,1,.2,180),this.scene.background=new vs(263174),this.manifoldGeo=new _1(11.2,11.2,58,m?54:76,m?76:112,!0),this.manifoldGeo.rotateX(Math.PI/2),this.manifoldMat=new Bt({glslVersion:Gt,vertexShader:Ny,fragmentShader:Ry,side:pr,uniforms:{uCamPos:{value:new gt},uShatterMap:{value:s},uFluidVel:{value:r},uFluidDye:{value:o},uTime:{value:0},uWarpPhase:{value:0},uWellStrength:{value:0},uWellWorld:{value:new gt},uFluidSignedMode:{value:v}}}),this.manifoldMesh=new Ke(this.manifoldGeo,this.manifoldMat),this.manifoldMesh.position.set(0,0,8.5),this.manifoldMesh.frustumCulled=!1,this.shardSwarm=new qy(o,m),this.kineticType=new Gy(r,o,v),this.scene.add(this.manifoldMesh,this.shardSwarm.shardMesh,this.kineticType.mesh)}setShatterTexture(s){this.manifoldMat.uniforms.uShatterMap.value=s}setLang(s){this.kineticType.setLang(s)}setAspect(s){this.camera.aspect=s,this.camera.updateProjectionMatrix()}prewarm(s,r){s.compile(this.scene,this.camera),s.setRenderTarget(r),s.render(this.scene,this.camera),s.setRenderTarget(null)}update(s,r,o,v,m,A,T,D,g,M,f){const E=Math.max(0,Math.min(1,(o-.2)/.34)),N=this.manifoldMat.uniforms;N.uCamPos.value.copy(this.camera.position),N.uFluidVel.value=s,N.uFluidDye.value=r,N.uTime.value=v,N.uWarpPhase.value=.65+E*2.4,N.uWellStrength.value=M,N.uWellWorld.value.set(T,D,g),this.shardSwarm.update(this.camera,r,v,m,A,T,D,g,M,f),this.kineticType.update(this.camera,s,r,v,f)}dispose(){this.manifoldGeo.dispose(),this.manifoldMat.dispose(),this.shardSwarm.dispose(),this.kineticType.dispose()}}const Qy=`precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,Zy=`precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uDiveGlow;

${ye}

void main() {
  vec3 dir = normalize(vWorldPos - uCamPos);
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Radial obsidian studio horizon lift + overhead silver zenith haze (zero flat #000 void)
  float horizonBand = exp(-pow((dir.y + 0.08) * 3.1, 2.0));
  float overheadRim = smoothstep(0.15, 0.92, dir.y) * 0.055;
  float radialGlow = pow(max(0.0, dot(normalize(vec3(0.0, 0.12, -1.0)), dir)), 4.0) * (0.09 + uDiveGlow * 0.28);

  float hazeNoise = vnoise(dir.xy * 3.8 + vec2(uTime * 0.03, -uTime * 0.02));
  vec3 col = vec3(0.016, 0.017, 0.024)
    + vec3(0.068, 0.072, 0.092) * horizonBand * (0.72 + 0.28 * hazeNoise)
    + vec3(0.055, 0.058, 0.072) * (overheadRim + radialGlow)
    + vec3(0.085, 0.090, 0.112) * smoothstep(0.05, 0.48, dye);

  fragColor = nonPremult(col, 1.0);
}
`,Fy=`precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uCleave;
uniform vec2 uSlashDir;
uniform float uFluidSignedMode;

out vec3 vWorldPos;
out vec3 vNormal;
out vec3 vLocalPos;
out vec2 vUv;
out vec2 vClipUv;
out float vSeamGlow;
out float vDispVal;

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Analytical harmonic surface deformation D(p) for GPU finite-difference normal re-derivation
vec3 deformPoint(vec3 p, vec3 n, float t, float cleaveSep, out float dispOut) {
  float h1 = sin(p.x * 2.15 + t * 0.85) * cos(p.y * 2.45 - t * 0.62) * sin(p.z * 2.05 + t * 0.48);
  float h2 = sin((p.x + p.y) * 4.6 - t * 1.15) * cos((p.y - p.z) * 4.2 + t * 0.9);
  float disp = h1 * 0.16 + h2 * 0.045;
  dispOut = disp;

  vec2 rotS = normalize(uSlashDir + vec2(0.001, 0.001));
  vec2 perp = vec2(-rotS.y, rotS.x);
  float dCut = dot(p.xy, perp);
  float halfSign = sign(dCut + 0.0001);
  vec3 shifted = p + n * disp;
  shifted.xy += (perp * halfSign * 0.34 + rotS * halfSign * 0.14) * cleaveSep;
  shifted.z += halfSign * 0.12 * cleaveSep;
  return shifted;
}

void main() {
  vUv = uv;
  vLocalPos = position;

  vec3 N = normalize(normal);
  vec3 upRef = abs(N.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, N));
  vec3 B = normalize(cross(N, T));

  float cleaveSep = clamp(uCleave, 0.0, 1.0);
  float dispCenter = 0.0;
  float dispT = 0.0;
  float dispB = 0.0;
  float eps = 0.032;

  vec3 p0 = deformPoint(position, N, uTime, cleaveSep, dispCenter);
  vec3 pt = deformPoint(position + T * eps, N, uTime, cleaveSep, dispT);
  vec3 pb = deformPoint(position + B * eps, N, uTime, cleaveSep, dispB);

  vec3 dNormal = normalize(cross(pt - p0, pb - p0));
  if (dot(dNormal, N) < 0.0) dNormal = -dNormal;

  vec2 rotS = normalize(uSlashDir + vec2(0.001, 0.001));
  vec2 perp = vec2(-rotS.y, rotS.x);
  float dCut = abs(dot(position.xy, perp));
  vSeamGlow = exp(-dCut * 24.0) * smoothstep(0.02, 0.35, cleaveSep);
  vDispVal = dispCenter;

  vec4 world = modelMatrix * vec4(p0, 1.0);
  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * dNormal);

  vec4 clip = projectionMatrix * viewMatrix * world;
  vec2 cUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  vec2 vel = decodeVel(texture(uFluidVel, clamp(cUv, 0.01, 0.99)).xy);
  clip.xy += vel * 0.014;

  vClipUv = cUv;
  gl_Position = clip;
}
`,Ky=`precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec3 vLocalPos;
in vec2 vUv;
in vec2 vClipUv;
in float vSeamGlow;
in float vDispVal;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uCoverMap;
uniform sampler2D uFluidDye;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uDiveGlow;
uniform float uCleave;
uniform float uFluidSignedMode;

${ye}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Lusion smooth spectral curve desaturated into silver-pearl chromatic edge sheen
vec3 pearlescentDispersion(float h) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  vec3 smoothC = rgb * rgb * (3.0 - 2.0 * rgb);
  float l = dot(smoothC, vec3(0.299, 0.587, 0.114));
  return mix(vec3(l), smoothC, 0.16);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.44, dye);

  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  if (dot(N, V) < 0.0) N = -N;

  // Perturb normal slightly with fluid wet-ink ripples (zero faceted noise!)
  vec3 wetN = fluidWetNormal(uFluidDye, screenUv, vec2(1.0 / 320.0));
  N = normalize(N + wetN * (0.28 * dye));

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.05 + 0.95 * pow(1.0 - ndotv, 3.8);

  // Studio directional + rim illumination for sculpted mercury-obsidian form
  vec3 keyDir = normalize(vec3(0.54, 0.72, 0.44));
  vec3 fillDir = normalize(vec3(-0.68, 0.25, -0.58));
  vec3 rimDir = normalize(vec3(0.08, -0.55, -0.82));

  vec3 H = normalize(keyDir + V);
  float specKey = pow(max(dot(N, H), 0.0), 58.0) * 1.38;
  float specFill = pow(max(dot(N, normalize(fillDir + V)), 0.0), 22.0) * 0.34;
  float ndotl = max(dot(N, keyDir), 0.0);
  float rim = pow(1.0 - ndotv, 2.2) * max(dot(N, rimDir) * 0.5 + 0.5, 0.0);

  // Diegetic internal refraction of cover_architect.webp inside translucent obsidian depth
  vec3 R = refract(-V, N, 0.68);
  vec2 interiorUv = clamp(
    vLocalPos.xy * 0.145 + 0.5 + R.xy * 0.26 - vel * 0.025,
    vec2(0.015),
    vec2(0.985)
  );
  float coverLum = dot(texture(uCoverMap, interiorUv).rgb, vec3(0.299, 0.587, 0.114));
  float beerLambert = exp(-clamp(1.0 - ndotv, 0.0, 1.0) * 2.1);

  // Reality A: Molten obsidian + subtle deep monochrome manga ink suspended inside
  float causticVeins = pow(max(0.0, 1.0 - abs(sin((vLocalPos.x * 2.2 + vLocalPos.y * 1.9 + vDispVal * 10.0) * 3.2 - uTime * 0.7))), 6.0);
  vec3 obsidianCol = vec3(0.022, 0.024, 0.032)
    + vec3(ndotl * 0.14 + specKey + specFill)
    + vec3(fresnel * 0.72 + rim * 0.28)
    + pearlescentDispersion(ndotv * 1.4 + vDispVal * 2.0) * fresnel * 0.22
    + vec3(coverLum * beerLambert * (0.28 + xray * 0.78))
    + vec3(causticVeins * 0.12);

  // Reality B (when fluid sweeps / X-Rays the core): Exposed silver wireframe & streamlines
  vec2 curlCoord = rot2(vel.x * 0.5 - vel.y * 0.4) * (vLocalPos.xy * 3.8);
  float topo = 1.0 - smoothstep(0.0, 1.5, abs(fract(vLocalPos.y * 2.6 + vDispVal * 8.0) - 0.5) / max(fwidth(vLocalPos.y * 2.6), 1e-4));
  float stream = 1.0 - smoothstep(0.0, 1.5, abs(fract(curlCoord.y + uTime * 0.45) - 0.5) / max(fwidth(curlCoord.y), 1e-4));
  vec3 xrayCol = vec3(0.03, 0.035, 0.048)
    + vec3(coverLum * 0.92 + fresnel * 0.85 + topo * 0.45 + stream * 0.35);

  vec3 col = mix(obsidianCol, xrayCol, xray);

  // Crisp Katana Cleave razor rim light (no wide blurry white patch)
  col += vec3(vSeamGlow * (0.75 + 0.35 * uCleave) * (0.4 + 0.6 * fresnel));
  float centerAperture = exp(-dot(vWorldPos.xy, vWorldPos.xy) * 0.35) * uDiveGlow;
  col += vec3(centerAperture * 1.15);

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.012);
  fragColor = nonPremult(finalCol, 1.0);
}
`,Jy=`precision highp float;

in vec3 position;
in vec3 aSeedVec;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uCleave;
uniform float uPointScale;

out float vAlpha;
out float vTwinkle;

vec3 simplexCurl3(vec3 p) {
  float s = sin(p.y * 1.7 + p.z * 1.3);
  float c = cos(p.x * 1.6 - p.z * 1.4);
  float k = sin(p.x * 1.2 + p.y * 1.9);
  return vec3(c - s, k - c, s - k);
}

void main() {
  // Organize particles along 3 cohesive intertwined flowing orbital ribbons instead of scatter confetti
  float strand = floor(aSeedVec.x * 3.0);
  float phase = aSeedVec.y * 6.28318 + strand * 2.094 + uTime * (0.14 + strand * 0.03);
  float tilt = (strand - 1.0) * 0.62;
  float tubeOffset = (aSeedVec.z - 0.5) * 0.42;
  float baseR = 3.25 + strand * 0.48 + tubeOffset + uCleave * 1.2;

  vec3 orbit = vec3(
    cos(phase) * baseR,
    sin(phase * 2.0 + strand) * 0.85 + sin(phase + tilt) * baseR * 0.36 + tubeOffset,
    sin(phase) * baseR
  );
  vec3 curlOffset = simplexCurl3(orbit * 0.55 + vec3(uTime * 0.25)) * (0.34 + uCleave * 0.35);
  vec3 pos = orbit + curlOffset;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float dist = max(-mv.z, 1.2);
  gl_PointSize = clamp((uPointScale * (0.85 + (1.0 - abs(aSeedVec.z - 0.5) * 2.0) * 0.85)) / dist, 1.2, 6.2);
  vAlpha = 0.22 + 0.46 * (1.0 - abs(aSeedVec.z - 0.5) * 1.6);
  vTwinkle = 0.70 + 0.30 * sin(uTime * 2.4 + aSeedVec.y * 31.0);
}
`,Wy=`precision highp float;

in float vAlpha;
in float vTwinkle;

out vec4 fragColor;

${ye}

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;

  float core = smoothstep(0.5, 0.04, r);
  float lum = core * vTwinkle * 0.92;
  fragColor = nonPremult(vec3(lum, lum * 0.99, lum * 1.02), core * vAlpha);
}
`,ky=`precision highp float;

in vec3 position;
in vec3 normal;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNorm;

void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vWorldNorm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Py=`precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNorm;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uCleave;

${ye}

void main() {
  vec3 N = normalize(vWorldNorm);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 2.4);
  vec3 col = vec3(0.08 + fresnel * 0.88 + uCleave * 0.25);
  fragColor = nonPremult(col, 0.72 + fresnel * 0.25);
}
`;function rr(p){const s=Math.sin(p*127.1+311.7)*43758.5453123;return s-Math.floor(s)}class Iy{scene=new wi;camera;domeGeo;domeMat;domeMesh;coreGeo;coreMat;coreMesh;particleGeo;particleMat;particlePoints;gyroGeo;gyroMat;gyroMesh;dummy=new yv;constructor(s,r,o,v,m){this.camera=new ys(44,1,.2,160),this.domeGeo=new gv(68,32,24),this.domeMat=new Bt({glslVersion:Gt,vertexShader:Qy,fragmentShader:Zy,side:pr,depthWrite:!1,uniforms:{uCamPos:{value:new gt},uFluidDye:{value:o},uTime:{value:0},uDiveGlow:{value:0}}}),this.domeMesh=new Ke(this.domeGeo,this.domeMat),this.domeMesh.frustumCulled=!1,this.coreGeo=new E1(2.05,.64,m?150:220,m?32:44,2,3),this.coreMat=new Bt({glslVersion:Gt,vertexShader:Fy,fragmentShader:Ky,side:w1,uniforms:{uCamPos:{value:new gt},uCoverMap:{value:s},uFluidVel:{value:r},uFluidDye:{value:o},uTime:{value:0},uCleave:{value:0},uDiveGlow:{value:0},uSlashDir:{value:new Ce(.78,.66)},uFluidSignedMode:{value:v}}}),this.coreMesh=new Ke(this.coreGeo,this.coreMat);const A=m?1400:2800,T=new Float32Array(A*3),D=new Float32Array(A*3);for(let g=0;g<A;g++){const M=g*3,f=rr(g*11.3+1.7),E=rr(g*29.7+3.1),N=rr(g*47.1+7.9);D[M]=f,D[M+1]=E,D[M+2]=N;const H=f*Math.PI*2,w=2.6+N*2.8;T[M]=Math.cos(H)*w,T[M+1]=(E-.5)*3.4,T[M+2]=Math.sin(H)*w}this.particleGeo=new Di,this.particleGeo.setAttribute("position",new el(T,3)),this.particleGeo.setAttribute("aSeedVec",new el(D,3)),this.particleMat=new Bt({glslVersion:Gt,vertexShader:Jy,fragmentShader:Wy,transparent:!0,depthWrite:!1,blending:ps,uniforms:{uTime:{value:0},uCleave:{value:0},uPointScale:{value:m?28:42}}}),this.particlePoints=new Sv(this.particleGeo,this.particleMat),this.particlePoints.frustumCulled=!1,this.gyroGeo=new D1(3.45,.018,10,128),this.gyroMat=new Bt({glslVersion:Gt,vertexShader:ky,fragmentShader:Py,transparent:!0,uniforms:{uCamPos:{value:new gt},uCleave:{value:0}}}),this.gyroMesh=new mr(this.gyroGeo,this.gyroMat,3),this.gyroMesh.frustumCulled=!1,this.scene.add(this.domeMesh,this.coreMesh,this.particlePoints,this.gyroMesh)}setCoverTexture(s){this.coreMat.uniforms.uCoverMap.value=s}setAspect(s){this.camera.aspect=s,this.camera.updateProjectionMatrix()}prewarm(s,r){this.rendererSyncMatrices(),s.compile(this.scene,this.camera),s.setRenderTarget(r),s.render(this.scene,this.camera),s.setRenderTarget(null)}rendererSyncMatrices(){for(let s=0;s<3;s++)this.dummy.position.set(0,0,0),this.dummy.rotation.set(s*.65,s*.85,s*.4),this.dummy.scale.setScalar(1+s*.16),this.dummy.updateMatrix(),this.gyroMesh.setMatrixAt(s,this.dummy.matrix);this.gyroMesh.instanceMatrix.needsUpdate=!0}update(s,r,o,v,m,A,T,D,g){const M=Math.max(0,Math.min(1,(o-.16)/.11));this.coreMesh.rotation.y=A*.14+v*.22,this.coreMesh.rotation.x=Math.sin(A*.22)*.12-m*.14,this.coreMesh.scale.setScalar(g?.86:1);const f=this.domeMat.uniforms;f.uCamPos.value.copy(this.camera.position),f.uFluidDye.value=r,f.uTime.value=A,f.uDiveGlow.value=M;const E=this.coreMat.uniforms;E.uCamPos.value.copy(this.camera.position),E.uFluidVel.value=s,E.uFluidDye.value=r,E.uTime.value=A,E.uCleave.value=T,E.uDiveGlow.value=M,E.uSlashDir.value.set(Math.cos(D),Math.sin(D));const N=this.particleMat.uniforms;N.uTime.value=A,N.uCleave.value=T,N.uPointScale.value=g?30:44;const H=this.gyroMat.uniforms;H.uCamPos.value.copy(this.camera.position),H.uCleave.value=T;for(let w=0;w<3;w++)this.dummy.position.set(0,0,0),this.dummy.rotation.set(.58+w*.62+A*(.14+w*.05),w*.95-A*(.18+w*.04)+v*.2,w*.48+A*.08),this.dummy.scale.setScalar((.98+w*.17+T*.18)*(g?.88:1)),this.dummy.updateMatrix(),this.gyroMesh.setMatrixAt(w,this.dummy.matrix);this.gyroMesh.instanceMatrix.needsUpdate=!0}dispose(){this.domeGeo.dispose(),this.domeMat.dispose(),this.coreGeo.dispose(),this.coreMat.dispose(),this.particleGeo.dispose(),this.particleMat.dispose(),this.gyroGeo.dispose(),this.gyroMat.dispose()}}const $y=`precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,tg=`precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;

${ye}

void main() {
  vec3 dir = normalize(vWorldPos - uCamPos);
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Serene Active-Theory mist-lit obsidian light-field + sweeping diagonal light shafts (zero grid floor)
  float horizonMist = exp(-pow((dir.y + 0.14) * 2.4, 2.0)) * 0.095;
  float upperHaze = smoothstep(0.05, 0.85, dir.y) * 0.048;

  // Volumetric monochrome light shafts streaming downward at 28 degrees
  float shaftCoord = dir.x * 4.5 + dir.y * 2.1 + dir.z * 3.2;
  float shaftA = pow(max(0.0, sin(shaftCoord * 1.4 + uTime * 0.11)), 6.0);
  float shaftB = pow(max(0.0, cos(shaftCoord * 2.3 - uTime * 0.08)), 8.0);
  float shaftMask = smoothstep(-0.35, 0.65, dir.y) * (shaftA * 0.055 + shaftB * 0.032);

  vec3 col = vec3(0.018, 0.019, 0.026)
    + vec3(horizonMist + upperHaze + shaftMask)
    + vec3(0.06, 0.065, 0.082) * smoothstep(0.06, 0.45, dye);

  fragColor = nonPremult(col, 1.0);
}
`,eg=`precision highp float;

in vec3 position;
in float aSeed;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uPointScale;

out float vAlpha;

void main() {
  vec3 pos = position;
  pos.x += sin(uTime * 0.25 + aSeed * 19.0) * 0.55;
  pos.y += mod(uTime * (0.14 + aSeed * 0.18) + aSeed * 12.0, 10.0) - 5.0;
  pos.z += cos(uTime * 0.21 + aSeed * 23.0) * 0.55;

  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(-mv.z, 1.0);
  gl_PointSize = clamp((uPointScale * (0.75 + aSeed * 1.1)) / dist, 1.4, 7.5);
  vAlpha = 0.22 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.4 + aSeed * 41.0));
}
`,lg=`precision highp float;

in float vAlpha;
out vec4 fragColor;

${ye}

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float fade = smoothstep(0.5, 0.05, r);
  fragColor = nonPremult(vec3(0.86, 0.87, 0.90) * fade, fade * vAlpha);
}
`,ag=`precision highp float;

in vec3 position;
in vec3 normal;
in vec3 aSmoothNormal;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vLocalPos;
out vec3 vWorldPos;
out vec3 vFacetNorm;
out vec3 vSmoothNorm;
out vec2 vClipUv;

void main() {
  vLocalPos = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  mat3 nMat = mat3(modelMatrix);
  vFacetNorm = normalize(nMat * normal);
  vSmoothNorm = normalize(nMat * aSmoothNormal);
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`,ig=`precision highp float;

in vec3 vLocalPos;
in vec3 vWorldPos;
in vec3 vFacetNorm;
in vec3 vSmoothNorm;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform mat4 uModelMatrixInv;
uniform sampler2D uPlateTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uFocus;
uniform float uFluidSignedMode;

${ye}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Lusion Liquid Glass chromatic curve muted cleanly into monochrome pearl highlight
vec3 chromePearlDispersion(float t) {
  vec3 rgb = clamp(abs(mod(t * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  vec3 sc = rgb * rgb * (3.0 - 2.0 * rgb);
  float l = dot(sc, vec3(0.299, 0.587, 0.114));
  return mix(vec3(l), sc, 0.14);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.44, dye);

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N_facet = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N_facet, V) < 0.0) N_facet = -N_facet;
  vec3 N_smooth = normalize(vSmoothNorm);
  if (dot(N_smooth, V) < 0.0) N_smooth = -N_smooth;

  // Lusion N_avg = normalize(N_facet + N_smooth) fuses crisp crystal facets with silky grazing fresnel
  vec3 N = normalize(N_facet * 0.72 + N_smooth * 0.58);

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float thickness = clamp(1.0 - ndotv, 0.08, 1.0);
  float fresnel = (0.08 + 0.92 * pow(thickness, 3.2)) * (0.78 + 0.45 * uFocus);

  // Transform world-space refracted ray into crystal local coordinates for true 3D interior parallax
  vec3 refrWorld = refract(-V, N, 0.66);
  vec3 refrLocal = normalize((uModelMatrixInv * vec4(refrWorld, 0.0)).xyz + vec3(1e-5));
  float depthScale = 0.72;
  vec3 interiorPt = vLocalPos + refrLocal * depthScale;

  // Sample embedded monochrome artwork on virtual interior focal plane inside the crystal stone
  vec2 plateUv = clamp(
    vec2(interiorPt.x * 0.34 + 0.5, interiorPt.y * 0.25 + 0.5) - vel * 0.015,
    vec2(0.02),
    vec2(0.98)
  );
  vec2 plateR = clamp(plateUv + vec2(0.004 * thickness, 0.0), vec2(0.02), vec2(0.98));
  vec2 plateB = clamp(plateUv - vec2(0.004 * thickness, 0.0), vec2(0.02), vec2(0.98));

  float lumC = dot(texture(uPlateTex, plateUv).rgb, vec3(0.299, 0.587, 0.114));
  float lumR = dot(texture(uPlateTex, plateR).rgb, vec3(0.299, 0.587, 0.114));
  float lumB = dot(texture(uPlateTex, plateB).rgb, vec3(0.299, 0.587, 0.114));
  vec3 refractedArt = mix(vec3(lumC), vec3(lumR, lumC, lumB), 0.24);

  // Soft elliptical window vignette inside crystal core so art looks suspended deep in stone
  float coreMask = smoothstep(0.95, 0.18, length(interiorPt.xy * vec2(0.55, 0.38)));
  float beerLambert = exp(-thickness * 1.45) * (0.48 + 0.52 * uFocus);

  // Crisp studio speculars across faceted crystal edges (subdued when unfocused)
  vec3 keyDir = normalize(vec3(0.45, 0.78, 0.52));
  vec3 rimDir = normalize(vec3(-0.62, -0.25, -0.74));
  float ndotl = max(dot(N_facet, keyDir), 0.0);
  float specKey = pow(max(dot(N_facet, normalize(keyDir + V)), 0.0), 48.0) * 1.28 * (0.35 + 0.65 * uFocus);
  float rimLight = pow(max(dot(N_facet, rimDir), 0.0), 2.5) * 0.28;

  // Facet-crease edge detection without hard box border
  float facetCrease = clamp(length(N_facet - N_smooth) * 1.65, 0.0, 1.0);
  float contourRing = 1.0 - smoothstep(0.0, 1.5, abs(fract(vLocalPos.y * 3.8 + uTime * 0.18) - 0.5) / max(fwidth(vLocalPos.y * 3.8), 1e-4));

  vec3 obsidianStone = vec3(0.028, 0.030, 0.040)
    + vec3(ndotl * 0.12 + specKey + rimLight)
    + refractedArt * coreMask * beerLambert * 0.88
    + vec3(fresnel * (0.68 + 0.34 * uFocus))
    + chromePearlDispersion(ndotv + facetCrease * 0.5) * fresnel * 0.22
    + vec3(facetCrease * (0.14 + 0.22 * uFocus));

  vec3 xrayCore = vec3(0.035, 0.04, 0.055)
    + refractedArt * 0.95
    + vec3(contourRing * 0.45 + fresnel * 0.85 + facetCrease * 0.38);

  vec3 col = mix(obsidianStone, xrayCore, xray) * mix(0.48, 1.0, uFocus);
  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.014);

  fragColor = nonPremult(finalCol, 0.96);
}
`;function ds(p){const s=Math.sin(p*127.1+311.7)*43758.5453123;return s-Math.floor(s)}const ng=[11,29,47];class ug{scene=new wi;camera;hitMeshes=[];domeGeo;domeMat;domeMesh;dustGeo;dustMat;dustPoints;specimenGeos=[];specimenMats=[];specimenMeshes=[];anchorLocal=new gt;anchorWorld=new gt;anchorProj=new gt;constructor(s,r,o,v,m){this.camera=new ys(45,1,.2,180),this.domeGeo=new gv(75,32,24),this.domeMat=new Bt({glslVersion:Gt,vertexShader:$y,fragmentShader:tg,side:pr,depthWrite:!1,uniforms:{uCamPos:{value:new gt},uFluidDye:{value:o},uTime:{value:0}}}),this.domeMesh=new Ke(this.domeGeo,this.domeMat),this.domeMesh.frustumCulled=!1;const A=m?480:900,T=new Float32Array(A*3),D=new Float32Array(A);for(let g=0;g<A;g++){const M=g*3,f=ds(g*19.7+3.3);D[g]=f;const E=ds(g*41.1)*Math.PI*2,N=3.2+ds(g*61.9)*15;T[M]=Math.cos(E)*N,T[M+1]=(ds(g*17.3)-.5)*9,T[M+2]=Math.sin(E)*N}this.dustGeo=new Di,this.dustGeo.setAttribute("position",new el(T,3)),this.dustGeo.setAttribute("aSeed",new el(D,1)),this.dustMat=new Bt({glslVersion:Gt,vertexShader:eg,fragmentShader:lg,transparent:!0,depthWrite:!1,blending:ps,uniforms:{uTime:{value:0},uPointScale:{value:m?22:32}}}),this.dustPoints=new Sv(this.dustGeo,this.dustMat),this.dustPoints.frustumCulled=!1,this.scene.add(this.domeMesh,this.dustPoints);for(let g=0;g<3;g++){const M=Yy(ng[g]),f=new Bt({glslVersion:Gt,vertexShader:ag,fragmentShader:ig,transparent:!0,uniforms:{uCamPos:{value:new gt},uModelMatrixInv:{value:new hr},uPlateTex:{value:s[g]},uFluidVel:{value:r},uFluidDye:{value:o},uTime:{value:0},uFocus:{value:g===0?1:0},uFluidSignedMode:{value:v}}}),E=new Ke(M,f),[N,H,w]=dr[g];E.position.set(N,H,w),E.userData.archiveIndex=g,this.specimenGeos.push(M),this.specimenMats.push(f),this.specimenMeshes.push(E),this.hitMeshes.push(E),this.scene.add(E)}}setPanelTexture(s,r){this.specimenMats[s].uniforms.uPlateTex.value=r}setAspect(s){this.camera.aspect=s,this.camera.updateProjectionMatrix()}prewarm(s,r){s.compile(this.scene,this.camera),s.setRenderTarget(r),s.render(this.scene,this.camera),s.setRenderTarget(null)}getSpecimenScreenAnchor(s,r,o,v,m){if(s<0||s>2)return!1;const A=this.specimenMeshes[s];this.camera.updateMatrixWorld(),this.anchorLocal.setFromMatrixColumn(this.camera.matrixWorld,0);const T=v==="right"?1.24:-1.24;return this.anchorWorld.copy(A.position).addScaledVector(this.anchorLocal,T),this.anchorWorld.y+=.45,this.anchorProj.copy(this.anchorWorld).project(this.camera),this.anchorProj.z>1?!1:(m.x=(this.anchorProj.x*.5+.5)*r,m.y=(-this.anchorProj.y*.5+.5)*o,!0)}update(s,r,o,v,m,A,T,D){const g=this.domeMat.uniforms;g.uCamPos.value.copy(this.camera.position),g.uFluidDye.value=r,g.uTime.value=m,this.dustMat.uniforms.uTime.value=m,this.dustMat.uniforms.uPointScale.value=D?22:32;for(let M=0;M<3;M++){const f=this.specimenMeshes[M],E=this.specimenMats[M],[N,H,w]=dr[M],j=A===M;f.position.set(N,H+Math.sin(m*.85+M*2.1)*.14,w);const $=Math.atan2(N,w);f.rotation.y=$+T[M]+Math.sin(m*.32+M*1.4)*.18+(j?o*.22:0),f.rotation.x=Math.cos(m*.4+M)*.06+(j?-v*.14:0),f.scale.setScalar((j?1.08:.94)*(D?.86:1)),f.updateMatrixWorld();const K=E.uniforms;K.uCamPos.value.copy(this.camera.position),K.uModelMatrixInv.value.copy(f.matrixWorld).invert(),K.uFluidVel.value=s,K.uFluidDye.value=r,K.uTime.value=m,K.uFocus.value=j?1:.25}}dispose(){this.domeGeo.dispose(),this.domeMat.dispose(),this.dustGeo.dispose(),this.dustMat.dispose();for(let s=0;s<3;s++)this.specimenGeos[s].dispose(),this.specimenMats[s].dispose()}}const sg=["/manga/spread_shatter.webp","/manga/panel_axon.webp","/manga/panel_engine.webp","/manga/panel_physics.webp","/manga/domain_hand.webp"];function fr(p,s,r){const o=Math.max(0,Math.min(1,(r-p)/Math.max(s-p,1e-5)));return o*o*(3-2*o)}class og{canvas;renderer;cameraRig=new ay;fluidSim;post;world0;world1;world2;world3;placeholderTex;loadedTextures=[];callbacks;isMobile;raycaster=new U1;pointerNdc=new Ce;scratchVec=new gt;scratchDir=new gt;scratchWellScreen=new gt;anchorScratch={x:0,y:0};debugSnapshot;unsubCam;unsubRender;widthCss=1;heightCss=1;dpr=1;downX=0;downY=0;prevX=0;prevY=0;downTime=0;downInsideUi=!1;contextLost=!1;disposed=!1;constructor(s,r={}){this.canvas=s,this.callbacks=r,this.isMobile=/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||window.innerWidth<768,this.renderer=new N1({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,premultipliedAlpha:!1}),this.renderer.autoClear=!0,this.renderer.setClearColor(263174,1),this.fluidSim=new hy(this.renderer,this.isMobile);const o=Math.max(window.innerWidth,1),v=Math.max(window.innerHeight,1),m=Math.min(window.devicePixelRatio||1,this.isMobile?1.35:1.75);this.post=new gy(this.renderer,Math.floor(o*m),Math.floor(v*m),this.fluidSim.velocityTexture,this.fluidSim.dyeTexture,this.fluidSim.signedMode),this.placeholderTex=new R1(new Uint8Array([12,12,16,255]),1,1,Va),this.placeholderTex.needsUpdate=!0,this.world0=new Iy(this.placeholderTex,this.fluidSim.velocityTexture,this.fluidSim.dyeTexture,this.fluidSim.signedMode,this.isMobile),this.world1=new Xy(this.placeholderTex,this.fluidSim.velocityTexture,this.fluidSim.dyeTexture,this.fluidSim.signedMode,this.isMobile),this.world2=new ug([this.placeholderTex,this.placeholderTex,this.placeholderTex],this.fluidSim.velocityTexture,this.fluidSim.dyeTexture,this.fluidSim.signedMode,this.isMobile),this.world3=new Uy(this.placeholderTex,this.fluidSim.velocityTexture,this.fluidSim.dyeTexture,this.fluidSim.signedMode,this.isMobile),this.debugSnapshot={drawCalls:0,activeWorld:0,transitionProgress:0,cameraFov:44,cameraX:0,cameraY:0,cameraZ:8.6,canvasWidth:0,canvasHeight:0,cssWidth:o,cssHeight:v,dpr:m,scroll:0,activeAct:0,visualMode:d.visualMode,lang:d.lang,ready:!1,fluidFloat:this.fluidSim.isFloat,postFloat:this.post.isFloat,cometsActive:0,aimLock:!1,cleaveAmount:0,domainTriggered:!1},window.__CARBON_DEBUG__=this.debugSnapshot,this.resize(!0),this.updateAllWorldCameras(.016,0,!0),this.bootAssetsAndPrewarm(),window.addEventListener("resize",this.handleResize,{passive:!0}),window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),window.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),window.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),window.addEventListener("pointercancel",this.handlePointerCancel,{passive:!0}),s.addEventListener("webglcontextlost",this.handleContextLost,!1),s.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.unsubCam=Dn((A,T)=>{if(this.disposed||this.contextLost)return;const D=Math.min(T*.001,.05),g=Math.min(T*.001,.16),M=A*.001,f=1-Math.pow(1-.14,D*60);if(d.smoothPointerX+=(d.pointerX-d.smoothPointerX)*f,d.smoothPointerY+=(d.pointerY-d.smoothPointerY)*f,d.pointerDown&&!this.downInsideUi&&!d.aimLock&&d.activeChapter===1){d.pointerHoldTime+=D;const E=Math.hypot((d.pointerX-this.downX/Math.max(this.widthCss,1)*2+1)*this.widthCss*.5,(d.pointerY+this.downY/Math.max(this.heightCss,1)*2-1)*this.heightCss*.5);d.pointerHoldTime>.11&&E<38&&(d.gravityWellActive=!0,this.updateGravityWellPosition(d.pointerX,d.pointerY),d.gravityWellStrength=Math.min(1,d.gravityWellStrength+D*4.5))}else d.pointerHoldTime=0,d.gravityWellActive=!1,d.gravityWellStrength=d.gravityWellStrength>.005?d.gravityWellStrength*Math.exp(-D*6.5):0;this.updateAllWorldCameras(g,M,!1)},wn.CAMERA),this.unsubRender=Dn((A,T)=>{if(this.disposed||this.contextLost)return;const D=Math.min(T*.001,.05),g=A*.001,M=d.smoothScroll,f=this.world0.camera.aspect<.85;let E=0,N=null,H=0,w=0;M<.21?E=0:M<.29?(E=0,N=1,H=fr(.21,.29,M),w=0):M<.445?E=1:M<.515?(E=1,N=2,H=fr(.445,.515,M),w=1):M<.745?E=2:M<.815?(E=2,N=3,H=fr(.745,.815,M),w=2):E=3,d.transitionProgress=H;const j=Math.max(0,Math.min(1,(M-.74)/.14));let $=.5,K=.5;d.gravityWellStrength>.01&&(this.scratchWellScreen.set(d.gravityWellX,d.gravityWellY,d.gravityWellZ).project(this.world1.camera),$=Math.min(.95,Math.max(.05,this.scratchWellScreen.x*.5+.5)),K=Math.min(.95,Math.max(.05,this.scratchWellScreen.y*.5+.5))),this.fluidSim.step(this.renderer,D,g,j,d.gravityWellStrength,$,K);const st=this.fluidSim.dyeTexture,k=this.fluidSim.velocityTexture,Z=(P,nt)=>{if(P===0)return this.world0.update(k,st,M,d.smoothPointerX,d.smoothPointerY,g,d.cleaveAmount,d.slashAngle,f),this.renderer.setRenderTarget(nt),this.renderer.render(this.world0.scene,this.world0.camera),this.renderer.info.render.calls;if(P===1)return this.world1.update(k,st,M,g,D,d.gravityWellActive,d.gravityWellX,d.gravityWellY,d.gravityWellZ,d.gravityWellStrength,f),this.renderer.setRenderTarget(nt),this.renderer.render(this.world1.scene,this.world1.camera),this.renderer.info.render.calls;if(P===2){const rt=d.inspectedArchive>=0?d.inspectedArchive:d.focusedArchive;return this.world2.update(k,st,d.smoothPointerX,d.smoothPointerY,g,rt,d.prismAngles,f),this.renderer.setRenderTarget(nt),this.renderer.render(this.world2.scene,this.world2.camera),this.renderer.info.render.calls}return this.world3.update(k,st,M,d.smoothPointerX,d.smoothPointerY,g,D,d.domainTriggered,d.aimStrength,f),this.renderer.setRenderTarget(nt),this.renderer.render(this.world3.scene,this.world3.camera),this.renderer.info.render.calls};let Y=Z(E,this.post.worldTargetA);N!==null&&H>.001&&(Y+=Z(N,this.post.worldTargetB));const B=d.focusedArchive;if(!f&&E===2&&d.activeChapter===2&&d.inspectedArchive<0&&B>=0&&H<.35){const P=B===1?"left":"right",nt=this.world2.getSpecimenScreenAnchor(B,this.widthCss,this.heightCss,P,this.anchorScratch);d.specimenAnchor.visible=nt,d.specimenAnchor.index=B,d.specimenAnchor.side=P,nt&&(d.specimenAnchor.x=this.anchorScratch.x,d.specimenAnchor.y=this.anchorScratch.y)}else d.specimenAnchor.visible=!1,d.specimenAnchor.index=-1;this.post.render(this.renderer,H,w,g,d.smoothVelocity,d.slashPulse,d.slashAngle,d.slashStartX,d.slashStartY,d.slashEndX,d.slashEndY,d.domainPulse,d.invertFlash,d.seamPulse,k,st,d.visualMode);const X=this.getCameraForWorld(d.activeWorld);this.debugSnapshot.drawCalls=Y,this.debugSnapshot.activeWorld=d.activeWorld,this.debugSnapshot.transitionProgress=H,this.debugSnapshot.cameraFov=X.fov,this.debugSnapshot.cameraX=X.position.x,this.debugSnapshot.cameraY=X.position.y,this.debugSnapshot.cameraZ=X.position.z,this.debugSnapshot.canvasWidth=this.canvas.width,this.debugSnapshot.canvasHeight=this.canvas.height,this.debugSnapshot.cssWidth=this.widthCss,this.debugSnapshot.cssHeight=this.heightCss,this.debugSnapshot.dpr=this.dpr,this.debugSnapshot.scroll=M,this.debugSnapshot.activeAct=d.activeChapter,this.debugSnapshot.visualMode=d.visualMode,this.debugSnapshot.lang=d.lang,this.debugSnapshot.ready=d.ready,this.debugSnapshot.cometsActive=this.world3.comets.activeCount,this.debugSnapshot.aimLock=d.aimLock,this.debugSnapshot.cleaveAmount=d.cleaveAmount,this.debugSnapshot.domainTriggered=d.domainTriggered},wn.RENDER)}getCameraForWorld(s){return s===0?this.world0.camera:s===1?this.world1.camera:s===2?this.world2.camera:this.world3.camera}updateAllWorldCameras(s,r,o){const v=d.smoothScroll,m=d.smoothVelocity,A=d.smoothPointerX,T=d.smoothPointerY,D=d.inspectedArchive,g=d.shakeIntensity,M=d.reducedMotion;this.cameraRig.updateWorldCamera(0,this.world0.camera,v,m,A,T,D,g,r,M,s,o),this.cameraRig.updateWorldCamera(1,this.world1.camera,v,m,A,T,D,g,r,M,s,o),this.cameraRig.updateWorldCamera(2,this.world2.camera,v,m,A,T,D,g,r,M,s,o),this.cameraRig.updateWorldCamera(3,this.world3.camera,v,m,A,T,D,g,r,M,s,o)}setLang(s){this.world1.setLang(s)}bootAssetsAndPrewarm(){const s=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),r=new O1,o=T=>{T.colorSpace=pv,T.anisotropy=s,T.wrapS=Qd,T.wrapT=Qd,this.loadedTextures.push(T)},v=()=>{if(this.disposed)return;const T=new yl(1,1,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});this.fluidSim.prewarm(this.renderer,T),this.post.prewarm(this.renderer,T),this.world0.prewarm(this.renderer,T),this.world1.prewarm(this.renderer,T),this.world2.prewarm(this.renderer,T),this.world3.prewarm(this.renderer,T),T.dispose(),d.ready=!0,this.callbacks.onLoadProgress?.(1),this.callbacks.onReady?.()};this.callbacks.onLoadProgress?.(.25);const m=r.load("/manga/cover_architect.webp",()=>{this.disposed||(this.world0.setCoverTexture(m),this.callbacks.onLoadProgress?.(.75),v(),A())},void 0,()=>{this.disposed||(v(),A())});o(m);const A=()=>{this.disposed||sg.forEach((T,D)=>{const g=r.load(T,()=>{this.disposed||(D===0?this.world1.setShatterTexture(g):D===1?this.world2.setPanelTexture(0,g):D===2?this.world2.setPanelTexture(1,g):D===3?this.world2.setPanelTexture(2,g):D===4&&this.world3.setMudraTexture(g))});o(g)})}}updateGravityWellPosition(s,r){const o=this.world1.camera;this.scratchVec.set(s,r,.5).unproject(o),this.scratchDir.subVectors(this.scratchVec,o.position).normalize();const v=Math.max(2,o.position.z-8.5),m=Math.abs(this.scratchDir.z)>.08?this.scratchDir.z:-.8,A=Math.max(4,Math.min(20,(v-o.position.z)/m));d.gravityWellX=Math.max(-7.5,Math.min(7.5,o.position.x+this.scratchDir.x*A)),d.gravityWellY=Math.max(-4.5,Math.min(4.5,o.position.y+this.scratchDir.y*A)),d.gravityWellZ=v}handleResize=()=>{this.resize(!1)};resize(s){const r=Math.max(window.innerWidth,1),o=Math.max(window.innerHeight,1);if(!s&&this.isMobile&&r===this.widthCss&&Math.abs(o-this.heightCss)<96)return;this.widthCss=r,this.heightCss=o;const v=this.isMobile||r<768;this.dpr=Math.min(window.devicePixelRatio||1,v?1.35:1.75),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.widthCss,this.heightCss,!1);const m=this.widthCss/this.heightCss;this.world0.setAspect(m),this.world1.setAspect(m),this.world2.setAspect(m),this.world3.setAspect(m),this.fluidSim.setAspect(m),this.post.resize(Math.floor(this.widthCss*this.dpr),Math.floor(this.heightCss*this.dpr))}handlePointerMove=s=>{const r=Math.max(this.widthCss,1),o=Math.max(this.heightCss,1),v=s.clientX/r*2-1,m=-(s.clientY/o*2-1),A=s.clientX-this.prevX,T=s.clientY-this.prevY;this.prevX=s.clientX,this.prevY=s.clientY,d.pointerX=v,d.pointerY=m;const D=Math.hypot(A,T);if(D>.5&&D<240){const g=Math.min(.99,Math.max(.01,s.clientX/r)),M=Math.min(.99,Math.max(.01,1-s.clientY/o)),f=d.pointerDown?1.65:.82;this.fluidSim.enqueueSplat(g,M,A/r*22*f,-T/o*22*f,d.pointerDown?.0044:.0032,d.pointerDown?1.05:.55)}if(d.aimLock){d.aimCurrX=v,d.aimCurrY=m;const g=Math.hypot(v-d.aimStartX,m-d.aimStartY);d.aimStrength=Math.min(1,Math.max(.25,g*2.5)),this.world3.comets.updateAimArc(d.aimStartX,d.aimStartY,v,m,this.world3.camera,!0);return}if(d.pointerDown&&!this.downInsideUi&&d.activeChapter===2&&d.inspectedArchive<0){const g=d.focusedArchive,M=g===0||g===1||g===2?g:0;d.prismVels[M]=d.prismVels[M]+A/r*32}};handlePointerDown=s=>{const r=s.target;this.downInsideUi=r instanceof Element&&!!r.closest("button, a, .dossier, .chrome"),d.pointerDown=!this.downInsideUi,this.downX=s.clientX,this.downY=s.clientY,this.prevX=s.clientX,this.prevY=s.clientY,this.downTime=performance.now(),d.pointerHoldTime=0;const o=Math.max(this.widthCss,1),v=Math.max(this.heightCss,1),m=s.clientX/o*2-1,A=-(s.clientY/v*2-1);d.pointerX=m,d.pointerY=A,!(this.downInsideUi||d.inspectedArchive>=0)&&(this.fluidSim.enqueueSplat(Math.min(.99,Math.max(.01,s.clientX/o)),Math.min(.99,Math.max(.01,1-s.clientY/v)),0,.35,.0046,.85),d.activeChapter===3&&d.domainTriggered&&Math.hypot(m,A)<.38&&(d.aimLock=!0,d.aimStartX=m,d.aimStartY=A,d.aimCurrX=m,d.aimCurrY=A,d.aimStrength=.45,this.world3.comets.updateAimArc(m,A,m,A,this.world3.camera,!0),this.callbacks.onAimLockChange?.(!0)))};handlePointerUp=s=>{const r=performance.now()-this.downTime;if(d.pointerDown=!1,d.pointerHoldTime=0,d.gravityWellActive=!1,d.aimLock){Math.hypot(d.aimCurrX-d.aimStartX,d.aimCurrY-d.aimStartY)>.04?this.world3.comets.fireAimedVolley():(this.world3.comets.updateAimArc(0,0,0,0,this.world3.camera,!1),this.world3.comets.launchCometBurst(d.aimCurrX,d.aimCurrY,this.world3.camera,28)),d.aimLock=!1,d.aimStrength=0,d.cometsLaunched+=1,Ei(.32,0),this.callbacks.onAimLockChange?.(!1),this.callbacks.onMatterLaunch?.();return}if(this.downInsideUi||d.inspectedArchive>=0)return;const o=s.clientX-this.downX,v=s.clientY-this.downY,m=Math.hypot(o,v);if(m>54&&r<850&&Math.abs(o)>Math.abs(v)*.55){const A=Math.max(this.widthCss,1),T=Math.max(this.heightCss,1),D=this.downX/A*2-1,g=-(this.downY/T*2-1),M=s.clientX/A*2-1,f=-(s.clientY/T*2-1);this.fluidSim.enqueueSlashSplats(D,g,M,f),d.activeChapter===0?(Mv(D,g,M,f),this.callbacks.onSlash?.()):d.activeChapter===1&&(this.world1.shardSwarm.triggerBlast(o,-v),Ei(.48,.14));return}if(m<14&&r<320){const A=s.clientX/Math.max(this.widthCss,1)*2-1,T=-(s.clientY/Math.max(this.heightCss,1)*2-1);if(d.smoothScroll>=.48&&d.smoothScroll<=.78){this.pointerNdc.set(A,T),this.raycaster.setFromCamera(this.pointerNdc,this.world2.camera);const g=this.raycaster.intersectObjects(this.world2.hitMeshes,!1)[0];if(g&&typeof g.object.userData.archiveIndex=="number"){this.callbacks.onSelectArchive?.(g.object.userData.archiveIndex);return}}d.smoothScroll>=.76&&(d.domainTriggered?(this.world3.comets.launchCometBurst(A,T,this.world3.camera,28),d.cometsLaunched+=1,Ei(.28,0),this.callbacks.onMatterLaunch?.()):Ei(.55,.22))}};handlePointerCancel=()=>{d.pointerDown=!1,d.pointerHoldTime=0,d.gravityWellActive=!1,this.downInsideUi=!1,d.aimLock&&(d.aimLock=!1,d.aimStrength=0,this.world3.comets.updateAimArc(0,0,0,0,this.world3.camera,!1),this.callbacks.onAimLockChange?.(!1))};handleContextLost=s=>{s.preventDefault(),this.contextLost=!0};handleContextRestored=()=>{this.contextLost=!1,this.resize(!0)};dispose(){if(!this.disposed){this.disposed=!0,this.unsubCam(),this.unsubRender(),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerCancel),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.world0.dispose(),this.world1.dispose(),this.world2.dispose(),this.world3.dispose(),this.fluidSim.dispose(),this.post.dispose(),this.placeholderTex.dispose();for(const s of this.loadedTextures)s.dispose();this.renderer.dispose()}}}function cg({lang:p,copy:s,activeChapter:r,visualMode:o,onLoadProgress:v,onReady:m,onSelectArchive:A,onSlash:T,onMatterLaunch:D,onAimLockChange:g}){const M=ft.useRef(null),f=ft.useRef(null);ft.useEffect(()=>{const N=M.current;if(!N)return;const H=new og(N,{onLoadProgress:v,onReady:m,onSelectArchive:A,onSlash:T,onMatterLaunch:D,onAimLockChange:g});return f.current=H,()=>{f.current=null,H.dispose()}},[v,m,A,T,D,g]),ft.useEffect(()=>{f.current?.setLang(p)},[p]);const E=s.chrome.chapters[r]??s.chrome.chapters[0];return V.jsxs("div",{className:"world-stage",children:[V.jsx("canvas",{ref:M,"aria-hidden":"true"}),V.jsxs("div",{className:"GLA11y",role:"region","aria-live":"polite","aria-label":s.a11y.regionLabel,children:[V.jsx("p",{children:`${s.title} — ${E} (${o.toUpperCase()})`}),V.jsx("p",{children:s.a11y.controlsHint})]})]})}const cv={en:{title:"CARBONIBON — Interactive WebGL2 Monograph",skip:"Skip to interface",a11y:{regionLabel:"Interactive 3D monograph status",controlsHint:"Scroll through five movements, press keys 1 to 5 to jump worlds, or click Explore to open a specimen dossier."},preloader:{loading:"Compiling shaders",ready:"Ready"},chrome:{brand:"CARBONIBON",modes:{ink:"INK",manga:"MANGA",dark:"DARK"},chapters:["I","II","III","IV","V"],chapterTitles:["Core","Abyss","Specimens","Horizon","Eclipse"]},ch1:{jpStamp:"墨黒",title:"CARBONIBON",sub:"Eight years of JavaScript, applied AI, and real-time physics.",cue:"Drag to reveal · Swipe to cleave"},ch2:{title:"CODE AS PHYSICS",line:"Eulerian Navier-Stokes fluid, 4D conformal geometry, and analytical mechanics running live on the GPU.",hint:"Hold to bend space · Swipe to scatter shards"},ch3:{inspect:"Explore",live:"Live",repo:"Source",close:"Close",hint:"Drag specimen to rotate",archives:[{index:0,code:"I",title:"AXON-01",subtitle:"20,000 procedural GPU neurons",imageUrl:"/manga/panel_axon.webp",summary:"Hackathon build combining WebGL2 cortical hemispheres, 440 procedural surface axons, multi-lobe camera choreography, and an exploded CAD capsule driven on a single Tempus loop.",specs:[{k:"Stack",v:"Three.js, React 19, TypeScript, GSAP, Lenis"},{k:"Geometry",v:"20,000 procedural neurons + 440 axons"},{k:"Assets",v:"Zero external .glb files"},{k:"Budget",v:"Under 16 draw calls on a single RAF loop"}],liveUrl:"https://axon-3d-experience.vercel.app",repoUrl:"https://github.com/Oguzhancnbaz/axon-3d-experience",scrollAnchor:.545},{index:1,code:"II",title:"CARBON V5",subtitle:"Multi-world WebGL2 optical cinema",imageUrl:"/manga/panel_engine.webp",summary:"Four autonomous WebGL2 worlds bridged via Dual-FBO optical portals: 6-DOF Brownian spring camera, 4D hypersphere Möbius warp, carved Snell-refracting crystals, and Schwarzschild geodesics.",specs:[{k:"Pipeline",v:"Dual-FBO portals + 128×128 Navier-Stokes"},{k:"Camera",v:"6-DOF fBm drift + critically damped springs"},{k:"Geometry",v:"4D Möbius conformal warp + carved crystals"},{k:"Budget",v:"3–10 active draws · zero-GC Tempus loop"}],repoUrl:"https://github.com/carbonibon/carbonibon.github.io",scrollAnchor:.635},{index:2,code:"III",title:"AI × PHYSICS",subtitle:"Dynamical systems & GPU solvers",imageUrl:"/manga/panel_physics.webp",summary:"Applying 8 years of JavaScript and strict TypeScript engine craft to AI agents, differential geometry, and GPU-accelerated simulations tuned for desktop and mobile.",specs:[{k:"Focus",v:"Applied AI, differential geometry, WebGL2"},{k:"Craft",v:"8 years JavaScript & strict TypeScript"},{k:"Physics",v:"RK2 Schwarzschild gravitational slingshot"},{k:"Status",v:"Active research"}],repoUrl:"https://github.com/carbonibon",scrollAnchor:.725}]},ch4:{title:"EVENT HORIZON",sub:"Schwarzschild metric & RK2 orbital slingshot",button:"Collapse horizon",whisper:"Drag center to aim orbit · Tap to release"},ch5:{footnote:"Istanbul · Systems, AI & Graphics",title:"CARBONIBON",github:"GitHub",copy:"Copy handle",copied:"Copied @carbonibon",replay:"Replay"}},tr:{title:"CARBONIBON — Etkileşimli WebGL2 Monografi",skip:"Arayüze geç",a11y:{regionLabel:"Etkileşimli 3B monografi durumu",controlsHint:"Beş bölüm boyunca kaydırın, dünyalar arası geçiş için 1-5 tuşlarını kullanın veya İncele ile dosyayı açın."},preloader:{loading:"Shaderlar hazırlanıyor",ready:"Hazır"},chrome:{brand:"CARBONIBON",modes:{ink:"INK",manga:"MANGA",dark:"DARK"},chapters:["I","II","III","IV","V"],chapterTitles:["Çekirdek","Uçurum","Örnekler","Ufuk","Tutulma"]},ch1:{jpStamp:"墨黒",title:"CARBONIBON",sub:"Sekiz yıllık JavaScript, uygulamalı yapay zekâ ve gerçek zamanlı fizik.",cue:"Ortaya çıkarmak için sürükle · Kesmek için savur"},ch2:{title:"KOD DEĞİL, FİZİK",line:"GPU üzerinde canlı çalışan Eulerian Navier-Stokes akışkanı, 4B konformal geometri ve analitik mekanik.",hint:"Uzayı bükmek için basılı tut · Parçalamak için savur"},ch3:{inspect:"İncele",live:"Canlı",repo:"Kaynak",close:"Kapat",hint:"Döndürmek için sürükle",archives:[{index:0,code:"I",title:"AXON-01",subtitle:"20.000 prosedürel GPU nöronu",imageUrl:"/manga/panel_axon.webp",summary:"Hackathon için üretilmiş; prosedürel kortikal yarımküreler, 440 akson fiberi, çok loblu kamera koreografisi ve tek Tempus döngüsünde çalışan patlatılmış CAD kapsül.",specs:[{k:"Yığın",v:"Three.js, React 19, TypeScript, GSAP, Lenis"},{k:"Geometri",v:"20.000 prosedürel nöron + 440 akson"},{k:"Varlık",v:"Sıfır harici .glb dosyası"},{k:"Bütçe",v:"Tek RAF döngüsünde 16 draw call altı"}],liveUrl:"https://axon-3d-experience.vercel.app",repoUrl:"https://github.com/Oguzhancnbaz/axon-3d-experience",scrollAnchor:.545},{index:1,code:"II",title:"CARBON V5",subtitle:"Çok dünyalı WebGL2 optik sineması",imageUrl:"/manga/panel_engine.webp",summary:"Çift-FBO optik portallarla bağlanan dört bağımsız WebGL2 dünyası: 6-DOF fBm yaylı kamera, 4B hiperküre Möbius bükümü, yontulmuş Snell kristalleri ve Schwarzschild fiziği.",specs:[{k:"Hat",v:"Çift-FBO portallar + 128×128 Navier-Stokes"},{k:"Kamera",v:"6-DOF fBm salınımı + kritik sönümlü yaylar"},{k:"Geometri",v:"4B Möbius konformal büküm + yontma kristaller"},{k:"Bütçe",v:"3–10 aktif çizim · sıfır-GC Tempus döngüsü"}],repoUrl:"https://github.com/carbonibon/carbonibon.github.io",scrollAnchor:.635},{index:2,code:"III",title:"AI × FİZİK",subtitle:"Dinamik sistemler ve GPU çözücüler",imageUrl:"/manga/panel_physics.webp",summary:"8 yıllık JavaScript ve katı TypeScript motor ustalığını; yapay zekâ ajanları, diferansiyel geometri ve mobil cihazlarda dahi akıcı GPU simülasyonlarıyla birleştiren çalışmalar.",specs:[{k:"Odak",v:"Uygulamalı AI, diferansiyel geometri, WebGL2"},{k:"Ustalık",v:"8 yıl JavaScript ve katı TypeScript"},{k:"Fizik",v:"RK2 Schwarzschild kütleçekim sapanı"},{k:"Durum",v:"Aktif araştırma"}],repoUrl:"https://github.com/carbonibon",scrollAnchor:.725}]},ch4:{title:"OLAY UFKU",sub:"Schwarzschild metriği ve RK2 yörünge sapanı",button:"Ufku çökert",whisper:"Yörünge nişanı için merkezi sürükle · Fırlatmak için dokun"},ch5:{footnote:"İstanbul · Sistemler, AI ve Grafik",title:"CARBONIBON",github:"GitHub",copy:"Kullanıcı adını kopyala",copied:"@carbonibon kopyalandı",replay:"Başa dön"}}},rv=[.25,.5,.77,.93];function rg(p){return p<.25?0:p<.5?1:p<.77?2:p<.93?3:4}function fg(p){return p<.25?0:p<.5?1:p<.77?2:3}function hg(p){return p>=.5&&p<.585?0:p>=.585&&p<.685?1:p>=.685&&p<.775?2:-1}function dg(p={}){"scrollRestoration"in history&&(history.scrollRestoration="manual"),window.scrollTo(0,0);const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.reducedMotion=s;const r=new M1({autoRaf:!1,lerp:s?1:.085,smoothWheel:!s,touchMultiplier:1.3});let o=0,v=0,m=-1,A=!1,T=!1,D=0,g=!1;const M=document.documentElement.style;r.on("scroll",N=>{const H=Math.max(N.limit,1),w=Math.max(0,Math.min(1,N.scroll/H));d.scrollProgress=w,d.scrollVelocity=N.velocity});const f=Dn((N,H)=>{g||r.raf(N);const w=Math.min(H*.001,.05),j=s?1:1-Math.pow(1-.14,w*60),$=d.smoothScroll;d.smoothScroll+=(d.scrollProgress-d.smoothScroll)*j;const K=Math.min(Math.abs(d.scrollVelocity)/40,1.6);d.smoothVelocity+=(K-d.smoothVelocity)*(1-Math.pow(1-.12,w*60)),D>0&&(D=Math.max(0,D-w)),$<.185&&d.smoothScroll>=.185&&!s&&D<=0&&Math.abs(d.scrollVelocity)>1.8&&Math.abs(d.smoothScroll-o)>2e-4&&(Mv(-.78,-.66,.78,.66),D=.85);for(let B=0;B<rv.length;B++){const X=rv[B];($<X&&d.smoothScroll>=X||$>X&&d.smoothScroll<=X)&&(s||(d.seamPulse=Math.max(d.seamPulse,.9)))}if(d.ready&&d.smoothScroll>=.855&&!d.domainTriggered?xv()&&(A=!0,p.onDomainChange?.(!0)):d.domainTriggered!==A&&(A=d.domainTriggered,p.onDomainChange?.(A)),o=d.smoothScroll,d.slashPulse=d.slashPulse>.001?d.slashPulse*Math.exp(-w*6.5):0,d.domainPulse=d.domainPulse>.001?d.domainPulse*Math.exp(-w*3.4):0,d.invertFlash=d.invertFlash>.001?d.invertFlash*Math.exp(-w*14):0,d.shakeIntensity=d.shakeIntensity>.001?d.shakeIntensity*Math.exp(-w*9.5):0,d.seamPulse=d.seamPulse>.001?d.seamPulse*Math.exp(-w*4.5):0,d.smoothScroll<.16&&d.slashPulse<.05)d.cleaveAmount*=Math.exp(-w*2.2);else if(d.smoothScroll>=.185&&d.smoothScroll<.29){const B=Math.min(1,(d.smoothScroll-.16)/.09);d.cleaveAmount=Math.max(d.cleaveAmount,B)}const st=Math.exp(-2.6*w);for(let B=0;B<3;B++)d.prismAngles[B]+=d.prismVels[B]*w,d.prismVels[B]*=st,Math.abs(d.prismVels[B])<5e-4&&(d.prismVels[B]=0);d.activeWorld=fg(d.smoothScroll);const k=rg(d.smoothScroll);k!==v&&(v=k,d.activeChapter=k,p.onChapterChange?.(k));const Z=hg(d.smoothScroll);Z!==m&&(m=Z,d.focusedArchive=Z,p.onFocusArchive?.(Z));const Y=d.smoothScroll>=.93;Y!==T&&(T=Y,d.finaleActive=Y,p.onFinaleChange?.(Y))},wn.SCROLL),E=Dn(()=>{M.setProperty("--scroll-progress",d.smoothScroll.toFixed(4))},wn.UI);return{lenis:r,scrollToProgress(N){const H=Math.max(0,Math.min(1,N)),w=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);r.scrollTo(H*w,{duration:s?0:1.25,easing:j=>j===1?1:1-Math.pow(2,-10*j)})},setPaused(N){g=N,N?r.stop():r.start()},destroy(){f(),E(),r.destroy()}}}const fv=[0,.35,.545,.86,.98];function vg(){const[p,s]=ft.useState("en"),[r,o]=ft.useState(0),[v,m]=ft.useState(!1),[A,T]=ft.useState("ink"),[D,g]=ft.useState(0),[M,f]=ft.useState(-1),[E,N]=ft.useState(-1),[H,w]=ft.useState(!1),[j,$]=ft.useState(!1),[K,st]=ft.useState(!1),[k,Z]=ft.useState(!1),Y=ft.useRef(null),B=cv[p];ft.useEffect(()=>{d.lang=p,document.documentElement.lang=p,document.title=cv[p].title},[p]),ft.useEffect(()=>{const tt=dg({onChapterChange:lt=>g(lt),onFocusArchive:lt=>f(lt),onDomainChange:lt=>w(lt),onFinaleChange:lt=>$(lt)});return Y.current=tt,()=>{tt.destroy(),Y.current=null}},[]),ft.useEffect(()=>{Y.current?.setPaused(E>=0||k)},[E,k]);const X=ft.useCallback(tt=>{o(tt)},[]),P=ft.useCallback(()=>{m(!0)},[]),nt=ft.useCallback(tt=>{d.visualMode=tt,T(tt)},[]),rt=ft.useCallback(tt=>{d.inspectedArchive=tt,N(tt)},[]),vt=ft.useCallback(()=>{d.inspectedArchive=-1,N(-1),Y.current?.setPaused(!1)},[]),bt=ft.useCallback(()=>{xv(),w(!0),d.scrollProgress<.84&&Y.current?.scrollToProgress(.86)},[]),Dt=ft.useCallback(tt=>{d.inspectedArchive=-1,N(-1),Z(!1),d.aimLock=!1,Y.current?.setPaused(!1),tt<=.01&&F1(),Y.current?.scrollToProgress(tt)},[]);ft.useEffect(()=>{const tt=lt=>{if(lt.target instanceof HTMLInputElement||lt.target instanceof HTMLTextAreaElement)return;const Yt=Number(lt.key)-1;Yt>=0&&Yt<fv.length&&Dt(fv[Yt]??0)};return window.addEventListener("keydown",tt),()=>window.removeEventListener("keydown",tt)},[Dt]);const xt=ft.useCallback(()=>{},[]),L=ft.useCallback(()=>{st(!0)},[]),F=ft.useCallback(tt=>{Z(tt)},[]),W=E===0||E===1||E===2?B.ch3.archives[E]:null;return V.jsxs(V.Fragment,{children:[V.jsx("a",{className:"skip-link",href:"#main-content",children:B.skip}),V.jsx(cg,{lang:p,copy:B,activeChapter:D,visualMode:A,onLoadProgress:X,onReady:P,onSelectArchive:rt,onSlash:xt,onMatterLaunch:L,onAimLockChange:F}),V.jsx(k1,{ready:v,progress:r,copy:B.preloader}),V.jsx(W1,{lang:p,visualMode:A,activeChapter:D,dossierOpen:E>=0,copy:B.chrome,onChangeLang:s,onChangeMode:nt,onJumpChapter:Dt}),V.jsx(K1,{copy:B,activeChapter:D,focusedArchive:M,inspectedArchive:E,domainExpanded:H,finaleActive:j,matterLaunched:K,aimLock:k,onInspectArchive:tt=>rt(tt),onExpandDomain:bt,onReturnTop:()=>Dt(0)}),V.jsx(Z1,{spec:W,copy:B.ch3,onClose:vt}),V.jsx("div",{className:"scroll-track","aria-hidden":"true"})]})}const hv=document.getElementById("root");hv&&Q1.createRoot(hv).render(V.jsx(ft.StrictMode,{children:V.jsx(vg,{})}));
