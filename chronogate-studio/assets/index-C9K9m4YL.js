(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Dh={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function OM(){if(Dv)return hl;Dv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return hl.Fragment=t,hl.jsx=i,hl.jsxs=i,hl}var Lv;function PM(){return Lv||(Lv=1,Dh.exports=OM()),Dh.exports}var m=PM(),Lh={exports:{}},xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function IM(){if(Uv)return xe;Uv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=E&&U[E]||U["@@iterator"],typeof U=="function"?U:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,b={};function O(U,K,pt){this.props=U,this.context=K,this.refs=b,this.updater=pt||A}O.prototype.isReactComponent={},O.prototype.setState=function(U,K){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,K,"setState")},O.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function I(){}I.prototype=O.prototype;function L(U,K,pt){this.props=U,this.context=K,this.refs=b,this.updater=pt||A}var z=L.prototype=new I;z.constructor=L,M(z,O.prototype),z.isPureReactComponent=!0;var w=Array.isArray;function y(){}var N={H:null,A:null,T:null,S:null},k=Object.prototype.hasOwnProperty;function F(U,K,pt){var lt=pt.ref;return{$$typeof:o,type:U,key:K,ref:lt!==void 0?lt:null,props:pt}}function Y(U,K){return F(U.type,K,U.props)}function Q(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function V(U){var K={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pt){return K[pt]})}var it=/\/+/g;function et(U,K){return typeof U=="object"&&U!==null&&U.key!=null?V(""+U.key):K.toString(36)}function j(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(y,y):(U.status="pending",U.then(function(K){U.status==="pending"&&(U.status="fulfilled",U.value=K)},function(K){U.status==="pending"&&(U.status="rejected",U.reason=K)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function G(U,K,pt,lt,St){var xt=typeof U;(xt==="undefined"||xt==="boolean")&&(U=null);var Bt=!1;if(U===null)Bt=!0;else switch(xt){case"bigint":case"string":case"number":Bt=!0;break;case"object":switch(U.$$typeof){case o:case t:Bt=!0;break;case v:return Bt=U._init,G(Bt(U._payload),K,pt,lt,St)}}if(Bt)return St=St(U),Bt=lt===""?"."+et(U,0):lt,w(St)?(pt="",Bt!=null&&(pt=Bt.replace(it,"$&/")+"/"),G(St,K,pt,"",function(mt){return mt})):St!=null&&(Q(St)&&(St=Y(St,pt+(St.key==null||U&&U.key===St.key?"":(""+St.key).replace(it,"$&/")+"/")+Bt)),K.push(St)),1;Bt=0;var vt=lt===""?".":lt+":";if(w(U))for(var wt=0;wt<U.length;wt++)lt=U[wt],xt=vt+et(lt,wt),Bt+=G(lt,K,pt,xt,St);else if(wt=T(U),typeof wt=="function")for(U=wt.call(U),wt=0;!(lt=U.next()).done;)lt=lt.value,xt=vt+et(lt,wt++),Bt+=G(lt,K,pt,xt,St);else if(xt==="object"){if(typeof U.then=="function")return G(j(U),K,pt,lt,St);throw K=String(U),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return Bt}function nt(U,K,pt){if(U==null)return U;var lt=[],St=0;return G(U,lt,"","",function(xt){return K.call(pt,xt,St++)}),lt}function at(U){if(U._status===-1){var K=U._result,pt=K();pt.then(function(lt){(U._status===0||U._status===-1)&&(U._status=1,U._result=lt,pt.status===void 0&&(pt.status="fulfilled",pt.value=lt))},function(lt){(U._status===0||U._status===-1)&&(U._status=2,U._result=lt,pt.status===void 0&&(pt.status="rejected",pt.reason=lt))}),U._status===-1&&(U._status=0,U._result=pt)}if(U._status===1)return U._result.default;throw U._result}var ft=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Nt(U){var K=N.T,pt={};pt.types=K!==null?K.types:null,N.T=pt;try{var lt=U(),St=N.S;St!==null&&St(pt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(y,ft)}catch(xt){ft(xt)}finally{K!==null&&pt.types!==null&&(K.types=pt.types),N.T=K}}function Ut(U){var K=N.T;if(K!==null){var pt=K.types;pt===null?K.types=[U]:pt.indexOf(U)===-1&&pt.push(U)}else Nt(Ut.bind(null,U))}var Ft={map:nt,forEach:function(U,K,pt){nt(U,function(){K.apply(this,arguments)},pt)},count:function(U){var K=0;return nt(U,function(){K++}),K},toArray:function(U){return nt(U,function(K){return K})||[]},only:function(U){if(!Q(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return xe.Activity=x,xe.Children=Ft,xe.Component=O,xe.Fragment=i,xe.Profiler=l,xe.PureComponent=L,xe.StrictMode=s,xe.Suspense=p,xe.ViewTransition=_,xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,xe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return N.H.useMemoCache(U)}},xe.addTransitionType=Ut,xe.cache=function(U){return function(){return U.apply(null,arguments)}},xe.cacheSignal=function(){return null},xe.cloneElement=function(U,K,pt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var lt=M({},U.props),St=U.key;if(K!=null)for(xt in K.key!==void 0&&(St=""+K.key),K)!k.call(K,xt)||xt==="key"||xt==="__self"||xt==="__source"||xt==="ref"&&K.ref===void 0||(lt[xt]=K[xt]);var xt=arguments.length-2;if(xt===1)lt.children=pt;else if(1<xt){for(var Bt=Array(xt),vt=0;vt<xt;vt++)Bt[vt]=arguments[vt+2];lt.children=Bt}return F(U.type,St,lt)},xe.createContext=function(U){return U={$$typeof:d,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},xe.createElement=function(U,K,pt){var lt,St={},xt=null;if(K!=null)for(lt in K.key!==void 0&&(xt=""+K.key),K)k.call(K,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(St[lt]=K[lt]);var Bt=arguments.length-2;if(Bt===1)St.children=pt;else if(1<Bt){for(var vt=Array(Bt),wt=0;wt<Bt;wt++)vt[wt]=arguments[wt+2];St.children=vt}if(U&&U.defaultProps)for(lt in Bt=U.defaultProps,Bt)St[lt]===void 0&&(St[lt]=Bt[lt]);return F(U,xt,St)},xe.createRef=function(){return{current:null}},xe.forwardRef=function(U){return{$$typeof:h,render:U}},xe.isValidElement=Q,xe.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:at}},xe.memo=function(U,K){return{$$typeof:g,type:U,compare:K===void 0?null:K}},xe.startTransition=Nt,xe.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},xe.use=function(U){return N.H.use(U)},xe.useActionState=function(U,K,pt){return N.H.useActionState(U,K,pt)},xe.useCallback=function(U,K){return N.H.useCallback(U,K)},xe.useContext=function(U){return N.H.useContext(U)},xe.useDebugValue=function(){},xe.useDeferredValue=function(U,K){return N.H.useDeferredValue(U,K)},xe.useEffect=function(U,K){return N.H.useEffect(U,K)},xe.useEffectEvent=function(U){return N.H.useEffectEvent(U)},xe.useId=function(){return N.H.useId()},xe.useImperativeHandle=function(U,K,pt){return N.H.useImperativeHandle(U,K,pt)},xe.useInsertionEffect=function(U,K){return N.H.useInsertionEffect(U,K)},xe.useLayoutEffect=function(U,K){return N.H.useLayoutEffect(U,K)},xe.useMemo=function(U,K){return N.H.useMemo(U,K)},xe.useOptimistic=function(U,K){return N.H.useOptimistic(U,K)},xe.useReducer=function(U,K,pt){return N.H.useReducer(U,K,pt)},xe.useRef=function(U){return N.H.useRef(U)},xe.useState=function(U){return N.H.useState(U)},xe.useSyncExternalStore=function(U,K,pt){return N.H.useSyncExternalStore(U,K,pt)},xe.useTransition=function(){return N.H.useTransition()},xe.version="19.3.1",xe}var Ov;function rm(){return Ov||(Ov=1,Lh.exports=IM()),Lh.exports}var se=rm(),Uh={exports:{}},pl={},Oh={exports:{}},Ph={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function zM(){return Pv||(Pv=1,(function(o){function t(j,G){var nt=j.length;j.push(G);t:for(;0<nt;){var at=nt-1>>>1,ft=j[at];if(0<l(ft,G))j[at]=G,j[nt]=ft,nt=at;else break t}}function i(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var G=j[0],nt=j.pop();if(nt!==G){j[0]=nt;t:for(var at=0,ft=j.length,Nt=ft>>>1;at<Nt;){var Ut=2*(at+1)-1,Ft=j[Ut],U=Ut+1,K=j[U];if(0>l(Ft,nt))U<ft&&0>l(K,Ft)?(j[at]=K,j[U]=nt,at=U):(j[at]=Ft,j[Ut]=nt,at=Ut);else if(U<ft&&0>l(K,nt))j[at]=K,j[U]=nt,at=U;else break t}}return G}function l(j,G){var nt=j.sortIndex-G.sortIndex;return nt!==0?nt:j.id-G.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],v=1,x=null,_=3,E=!1,T=!1,A=!1,M=!1,b=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function L(j){for(var G=i(g);G!==null;){if(G.callback===null)s(g);else if(G.startTime<=j)s(g),G.sortIndex=G.expirationTime,t(p,G);else break;G=i(g)}}function z(j){if(A=!1,L(j),!T)if(i(p)!==null)T=!0,w||(w=!0,Q());else{var G=i(g);G!==null&&et(z,G.startTime-j)}}var w=!1,y=-1,N=5,k=-1;function F(){return M?!0:!(o.unstable_now()-k<N)}function Y(){if(M=!1,w){var j=o.unstable_now();k=j;var G=!0;try{t:{T=!1,A&&(A=!1,O(y),y=-1),E=!0;var nt=_;try{e:{for(L(j),x=i(p);x!==null&&!(x.expirationTime>j&&F());){var at=x.callback;if(typeof at=="function"){x.callback=null,_=x.priorityLevel;var ft=at(x.expirationTime<=j);if(j=o.unstable_now(),typeof ft=="function"){x.callback=ft,L(j),G=!0;break e}x===i(p)&&s(p),L(j)}else s(p);x=i(p)}if(x!==null)G=!0;else{var Nt=i(g);Nt!==null&&et(z,Nt.startTime-j),G=!1}}break t}finally{x=null,_=nt,E=!1}G=void 0}}finally{G?Q():w=!1}}}var Q;if(typeof I=="function")Q=function(){I(Y)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,it=V.port2;V.port1.onmessage=Y,Q=function(){it.postMessage(null)}}else Q=function(){b(Y,0)};function et(j,G){y=b(function(){j(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(j){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var nt=_;_=G;try{return j()}finally{_=nt}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,G){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var nt=_;_=j;try{return G()}finally{_=nt}},o.unstable_scheduleCallback=function(j,G,nt){var at=o.unstable_now();switch(typeof nt=="object"&&nt!==null?(nt=nt.delay,nt=typeof nt=="number"&&0<nt?at+nt:at):nt=at,j){case 1:var ft=-1;break;case 2:ft=250;break;case 5:ft=1073741823;break;case 4:ft=1e4;break;default:ft=5e3}return ft=nt+ft,j={id:v++,callback:G,priorityLevel:j,startTime:nt,expirationTime:ft,sortIndex:-1},nt>at?(j.sortIndex=nt,t(g,j),i(p)===null&&j===i(g)&&(A?(O(y),y=-1):A=!0,et(z,nt-at))):(j.sortIndex=ft,t(p,j),T||E||(T=!0,w||(w=!0,Q()))),j},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(j){var G=_;return function(){var nt=_;_=G;try{return j.apply(this,arguments)}finally{_=nt}}}})(Ph)),Ph}var Iv;function FM(){return Iv||(Iv=1,Oh.exports=zM()),Oh.exports}var Ih={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function BM(){if(zv)return Bn;zv=1;var o=rm();function t(v){var x="https://react.dev/errors/"+v;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)x+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,x,_){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:v,containerInfo:x,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,x){if(v==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(v){return{$$typeof:u,_reason:v}},Bn.createPortal=function(v,x){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(t(299));return h(v,x,null,_)},Bn.flushSync=function(v){var x=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=x,s.p=_,s.d.f()}},Bn.preconnect=function(v,x){typeof v=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,s.d.C(v,x))},Bn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Bn.preinit=function(v,x){if(typeof v=="string"&&x&&typeof x.as=="string"){var _=x.as,E=g(_,x.crossOrigin),T=typeof x.integrity=="string"?x.integrity:void 0,A=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;_==="style"?s.d.S(v,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:A}):_==="script"&&s.d.X(v,{crossOrigin:E,integrity:T,fetchPriority:A,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},Bn.preinitModule=function(v,x){if(typeof v=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var _=g(x.as,x.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&s.d.M(v)},Bn.preload=function(v,x){if(typeof v=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var _=x.as,E=g(_,x.crossOrigin);s.d.L(v,_,{crossOrigin:E,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},Bn.preloadModule=function(v,x){if(typeof v=="string")if(x){var _=g(x.as,x.crossOrigin);s.d.m(v,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:_,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else s.d.m(v)},Bn.requestFormReset=function(v){s.d.r(v)},Bn.unstable_batchedUpdates=function(v,x){return v(x)},Bn.useFormState=function(v,x,_){return p.H.useFormState(v,x,_)},Bn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var Fv;function HM(){if(Fv)return Ih.exports;Fv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Ih.exports=BM(),Ih.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function GM(){if(Bv)return pl;Bv=1;var o=FM(),t=rm(),i=HM();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,C=c.child;C;){if(C===a){S=!0,a=c,r=f;break}if(C===r){S=!0,r=c,a=f;break}C=C.sibling}if(!S){for(C=f.child;C;){if(C===a){S=!0,a=f,r=c;break}if(C===r){S=!0,r=f,a=c;break}C=C.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function x(e,n,a,r,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&x(e.child,n,a,r,c,f))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=_(e);return a===null||A(n,e,a.child,{foundSelf:!1}),n}function A(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,O=null;function I(e,n,a){return e===a?!0:e===n?(b=e,!0):!1}function L(e,n,a){return e===a?(O=e,!1):e===n?(O!==null&&(b=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var y=Object.assign,N=Symbol.for("react.element"),k=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),it=Symbol.for("react.consumer"),et=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),at=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),Ut=Symbol.for("react.legacy_hidden"),Ft=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),pt=Symbol.iterator;function lt(e){return e===null||typeof e!="object"?null:(e=pt&&e[pt]||e["@@iterator"],typeof e=="function"?e:null)}var St=Symbol.for("react.client.reference");function xt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===St?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case V:return"Profiler";case Q:return"StrictMode";case G:return"Suspense";case nt:return"SuspenseList";case Nt:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case F:return"Portal";case et:return e.displayName||"Context";case it:return(e._context.displayName||"Context")+".Consumer";case j:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case at:return n=e.displayName||null,n!==null?n:xt(e.type)||"Memo";case ft:n=e._payload,e=e._init;try{return xt(e(n))}catch{}}return null}var Bt=Array.isArray,vt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mt={pending:!1,data:null,method:null,action:null},Ct=[],te=-1;function Zt(e){return{current:e}}function fe(e){0>te||(e.current=Ct[te],Ct[te]=null,te--)}function Yt(e,n){te++,Ct[te]=e.current,e.current=n}var we=Zt(null),he=Zt(null),Ge=Zt(null),rn=Zt(null);function en(e,n){switch(Yt(Ge,n),Yt(he,e),Yt(we,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Hx(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Hx(n),e=Gx(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}fe(we),Yt(we,e)}function q(){fe(we),fe(he),fe(Ge)}function nn(e){var n=e.memoizedState;n!==null&&(Wr._currentValue=n.memoizedState,Yt(rn,e)),n=we.current;var a=Gx(n,e.type);n!==a&&(Yt(he,e),Yt(we,a))}function Le(e){he.current===e&&(fe(we),fe(he)),rn.current===e&&(fe(rn),Wr._currentValue=mt)}var Ue,Lt;function Ve(e){if(Ue===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ue=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ue+e+Lt}var re=!1;function pe(e,n){if(!e||re)return"";re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(jt){var J=jt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(jt){J=jt}Et=!1;try{var ct=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new e}finally{Et&&(ct!==void 0?Object.defineProperty(e.prototype,"props",ct):delete e.prototype.props)}}}else{try{throw Error()}catch(jt){J=jt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(jt){if(jt&&J&&typeof jt.stack=="string")return[jt.stack,J.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],C=f[1];if(S&&C){var B=S.split(`
`),tt=C.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<tt.length&&!tt[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===tt.length)for(r=B.length-1,c=tt.length-1;1<=r&&0<=c&&B[r]!==tt[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==tt[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==tt[c]){var dt=`
`+B[r].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=r&&0<=c);break}}}finally{re=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ve(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve("Lazy");case 13:return e.child!==n&&n!==null?Ve("Suspense Fallback"):Ve("Suspense");case 19:return Ve("SuspenseList");case 0:case 15:return pe(e.type,!1);case 11:return pe(e.type.render,!1);case 1:return pe(e.type,!0);case 31:return Ve("Activity");case 30:return Ve("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var rt=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,bt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,Ht=o.unstable_requestPaint,gt=o.unstable_now,yt=o.unstable_getCurrentPriorityLevel,It=o.unstable_ImmediatePriority,Qt=o.unstable_UserBlockingPriority,H=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Rt=o.unstable_IdlePriority,Dt=o.log,kt=o.unstable_setDisableYieldValue,Gt=null,ne=null;function Tt(e){if(typeof Dt=="function"&&kt(e),ne&&typeof ne.setStrictMode=="function")try{ne.setStrictMode(Gt,e)}catch{}}var ce=Math.clz32?Math.clz32:Se,ie=Math.log,Wt=Math.LN2;function Se(e){return e>>>=0,e===0?32:31-(ie(e)/Wt|0)|0}var on=256,Hn=262144,Ts=4194304;function Li(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function sr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var C=r&134217727;return C!==0?(r=C&~f,r!==0?c=Li(r):(S&=C,S!==0?c=Li(S):a||(a=C&~e,a!==0&&(c=Li(a))))):(C=r&~f,C!==0?c=Li(C):S!==0?c=Li(S):a||(a=r&~e,a!==0&&(c=Li(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function ka(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function yo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-ce(a),c=1<<r;n|=e[r],a&=~c}return n}function pa(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rr(){var e=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),e}function or(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Va(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function lr(e,n,a,r,c,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,B=e.expirationTimes,tt=e.hiddenUpdates;for(a=S&~a;0<a;){var dt=31-ce(a),Et=1<<dt;C[dt]=0,B[dt]=-1;var J=tt[dt];if(J!==null)for(tt[dt]=null,dt=0;dt<J.length;dt++){var ct=J[dt];ct!==null&&(ct.lane&=-536870913)}a&=~Et}r!==0&&So(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function So(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-ce(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Mo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-ce(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function ja(e,n){var a=n&-n;return a=(a&42)!==0?1:bo(a),(a&(e.suspendedLanes|n))!==0?0:a}function bo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Eo(){var e=wt.p;return e!==0?e:(e=window.event,e===void 0?32:Ev(e.type))}function Pl(e,n){var a=wt.p;try{return wt.p=e,n()}finally{wt.p=a}}var Ui=Math.random().toString(36).slice(2),Tn="__reactFiber$"+Ui,Un="__reactProps$"+Ui,D="__reactContainer$"+Ui,W="__reactEvents$"+Ui,ht="__reactListeners$"+Ui,ot="__reactHandles$"+Ui,ut="__reactResources$"+Ui,Ot="__reactMarker$"+Ui,Kt="__reactLoad$"+Ui;function zt(e){delete e[Tn],delete e[Un],delete e[ht],delete e[ot]}function Vt(e){var n;if(n=e[Tn])return n;for(var a=e.parentNode;a;){if(n=a[D]||a[Tn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=av(e);e!==null;){if(a=e[Tn])return a;e=av(e)}return n}e=a,a=e.parentNode}return null}function ae(e){if(e=e[Tn]||e[D]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ue(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function _e(e){var n=e[ut];return n||(n=e[ut]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Xt(e){e[Ot]=!0}function Ee(e){e[Kt]=void 0}var ln=new Set,qe={};function ze(e,n){dn(e,n),dn(e+"Capture",n)}function dn(e,n){for(qe[e]=n,e=0;e<n.length;e++)ln.add(n[e])}var $t=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},Be={};function ma(e){return rt.call(Be,e)?!0:rt.call(wn,e)?!1:$t.test(e)?Be[e]=!0:(wn[e]=!0,!1)}var me=!1;function As(){var e=me;return me=!1,e}function ri(e,n,a){if(ma(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function vi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function ye(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function ke(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Jn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function hn(e){if(!e._valueTracker){var n=Jn(e)?"checked":"value";e._valueTracker=$e(e,n,""+e[n])}}function oi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Jn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Il=/[\n"\\]/g;function _i(e){return e.replace(Il,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function lf(e,n,a,r,c,f,S,C){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ke(n)):e.value!==""+ke(n)&&(e.value=""+ke(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?S==="number"&&e.value==n?cf(e,ke(e.value)):cf(e,ke(n)):a!=null?cf(e,ke(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+ke(C):e.removeAttribute("name")}function wm(e,n,a,r,c,f,S,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){hn(e);return}a=a!=null?""+ke(a):"",n=n!=null?""+ke(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=C?e.checked:!!r,e.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),hn(e)}function cf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ur(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+ke(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Nm(e,n,a){if(n!=null&&(n=""+ke(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ke(a):""}function Dm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ke(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),hn(e)}function fr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var nS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||nS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Um(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",me=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Lm(e,c,r),me=!0)}else for(var f in n)n.hasOwnProperty(f)&&Lm(e,f,n[f])}function uf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var iS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),aS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(e){return aS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var ff=null;function df(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dr=null,hr=null;function Om(e){var n=ae(e);if(n&&(e=n.stateNode)){var a=e[Un]||null;t:switch(e=n.stateNode,n.type){case"input":if(lf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[Un]||null;if(!c)throw Error(s(90));lf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&oi(r)}break t;case"textarea":Nm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ur(e,!!a.multiple,n,!1)}}}var hf=!1;function Pm(e,n,a){if(hf)return e(n,a);hf=!0;try{var r=e(n);return r}finally{if(hf=!1,(dr!==null||hr!==null)&&(zc(),dr&&(n=dr,e=hr,hr=dr=null,Om(n),e)))for(n=0;n<e.length;n++)Om(e[n])}}function To(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Un]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pf=!1;if(ga)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){pf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{pf=!1}var Xa=null,mf=null,Fl=null;function Im(){if(Fl)return Fl;var e,n=mf,a=n.length,r,c="value"in Xa?Xa.value:Xa.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var S=a-e;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return Fl=c.slice(e,1<r?1-r:void 0)}function Bl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Hl(){return!0}function zm(){return!1}function Xn(e){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Hl:zm,this.isPropagationStopped=zm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Xn(Wa),Co=y({},Wa,{view:0,detail:0}),sS=Xn(Co),gf,xf,Ro,kl=y({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ro&&(Ro&&e.type==="mousemove"?(gf=e.screenX-Ro.screenX,xf=e.screenY-Ro.screenY):xf=gf=0,Ro=e),gf)},movementY:function(e){return"movementY"in e?e.movementY:xf}}),Fm=Xn(kl),rS=y({},kl,{dataTransfer:0}),oS=Xn(rS),lS=y({},Co,{relatedTarget:0}),vf=Xn(lS),cS=y({},Wa,{animationName:0,elapsedTime:0,pseudoElement:0}),uS=Xn(cS),fS=y({},Wa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dS=Xn(fS),hS=y({},Wa,{data:0}),Bm=Xn(hS),pS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=gS[e])?!!n[e]:!1}function _f(){return xS}var vS=y({},Co,{key:function(e){if(e.key){var n=pS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Bl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(e){return e.type==="keypress"?Bl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),_S=Xn(vS),yS=y({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=Xn(yS),SS=y({},Wa,{submitter:0}),MS=Xn(SS),bS=y({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),ES=Xn(bS),TS=y({},Wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),AS=Xn(TS),CS=y({},kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),RS=Xn(CS),wS=y({},Wa,{newState:0,oldState:0,source:0}),NS=Xn(wS),DS=[9,13,27,32],yf=ga&&"CompositionEvent"in window,wo=null;ga&&"documentMode"in document&&(wo=document.documentMode);var LS=ga&&"TextEvent"in window&&!wo,Gm=ga&&(!yf||wo&&8<wo&&11>=wo),km=" ",Vm=!1;function jm(e,n){switch(e){case"keyup":return DS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pr=!1;function US(e,n){switch(e){case"compositionend":return Xm(n);case"keypress":return n.which!==32?null:(Vm=!0,km);case"textInput":return e=n.data,e===km&&Vm?null:e;default:return null}}function OS(e,n){if(pr)return e==="compositionend"||!yf&&jm(e,n)?(e=Im(),Fl=mf=Xa=null,pr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Gm&&n.locale!=="ko"?null:n.data;default:return null}}var PS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!PS[e.type]:n==="textarea"}function qm(e,n,a,r){dr?hr?hr.push(r):hr=[r]:dr=r,n=Vc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var No=null,Do=null;function IS(e){Ox(e,0)}function Vl(e){var n=ue(e);if(oi(n))return e}function Ym(e,n){if(e==="change")return n}var Zm=!1;if(ga){var Sf;if(ga){var Mf="oninput"in document;if(!Mf){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),Mf=typeof Km.oninput=="function"}Sf=Mf}else Sf=!1;Zm=Sf&&(!document.documentMode||9<document.documentMode)}function Jm(){No&&(No.detachEvent("onpropertychange",Qm),Do=No=null)}function Qm(e){if(e.propertyName==="value"&&Vl(Do)){var n=[];qm(n,Do,e,df(e)),Pm(IS,n)}}function zS(e,n,a){e==="focusin"?(Jm(),No=n,Do=a,No.attachEvent("onpropertychange",Qm)):e==="focusout"&&Jm()}function FS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Vl(Do)}function BS(e,n){if(e==="click")return Vl(n)}function HS(e,n){if(e==="input"||e==="change")return Vl(n)}function GS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var li=typeof Object.is=="function"?Object.is:GS;function Lo(e,n){if(li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!rt.call(n,c)||!li(e[c],n[c]))return!1}return!0}function bf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $m(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function t0(e,n){var a=$m(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=$m(a)}}function e0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?e0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function n0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=bf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=bf(e.document)}return n}function Ef(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var kS=ga&&"documentMode"in document&&11>=document.documentMode,mr=null,Tf=null,Uo=null,Af=!1;function i0(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Af||mr==null||mr!==bf(r)||(r=mr,"selectionStart"in r&&Ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Uo&&Lo(Uo,r)||(Uo=r,r=Vc(Tf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=mr)))}function Cs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var gr={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionrun:Cs("Transition","TransitionRun"),transitionstart:Cs("Transition","TransitionStart"),transitioncancel:Cs("Transition","TransitionCancel"),transitionend:Cs("Transition","TransitionEnd")},Cf={},a0={};ga&&(a0=document.createElement("div").style,"AnimationEvent"in window||(delete gr.animationend.animation,delete gr.animationiteration.animation,delete gr.animationstart.animation),"TransitionEvent"in window||delete gr.transitionend.transition);function Rs(e){if(Cf[e])return Cf[e];if(!gr[e])return e;var n=gr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in a0)return Cf[e]=n[a];return e}var s0=Rs("animationend"),r0=Rs("animationiteration"),o0=Rs("animationstart"),VS=Rs("transitionrun"),jS=Rs("transitionstart"),XS=Rs("transitioncancel"),l0=Rs("transitionend"),c0=new Map,Rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rf.push("scrollEnd");function Oi(e,n){c0.set(e,n),ze(n,[e])}var WS=0;function xa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Fi.identifierPrefix;var a=WS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function u0(e){if(e==null||typeof e=="string")return e;var n=null,a=Ir;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function va(e,n){return e=u0(e),n=u0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var jl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yi=[],xr=0,wf=0;function Xl(){for(var e=xr,n=wf=xr=0;n<e;){var a=yi[n];yi[n++]=null;var r=yi[n];yi[n++]=null;var c=yi[n];yi[n++]=null;var f=yi[n];if(yi[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&f0(a,c,f)}}function Wl(e,n,a,r){yi[xr++]=e,yi[xr++]=n,yi[xr++]=a,yi[xr++]=r,wf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Nf(e,n,a,r){return Wl(e,n,a,r),ql(e)}function ws(e,n){return Wl(e,null,null,n),ql(e)}function f0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-ce(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function ql(e){if(50<el)throw el=0,Ic=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var vr={};function qS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,n,a,r){return new qS(e,n,a,r)}function Df(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,n){var a=e.alternate;return a===null?(a=Qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function d0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Yl(e,n,a,r,c,f){var S=0;if(r=e,typeof r=="function")Df(r)&&(S=1);else if(typeof r=="string")S=SM(e,a,we.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case Nt:return e=Qn(31,a,n,c),e.elementType=Nt,e.lanes=f,e;case Y:return Ns(a.children,c,f,n);case Q:S=8,c|=24;break;case V:return e=Qn(12,a,n,c|2),e.elementType=V,e.lanes=f,e;case G:return e=Qn(13,a,n,c),e.elementType=G,e.lanes=f,e;case nt:return e=Qn(19,a,n,c),e.elementType=nt,e.lanes=f,e;case Ut:case U:return e=c|32,e=Qn(30,a,n,e),e.elementType=U,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case et:S=10;break t;case it:S=9;break t;case j:S=11;break t;case at:S=14;break t;case ft:S=16,r=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Qn(S,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function Ns(e,n,a,r){return e=Qn(7,e,r,n),e.lanes=a,e}function Lf(e,n,a){return e=Qn(6,e,null,n),e.lanes=a,e}function h0(e){var n=Qn(18,null,null,0);return n.stateNode=e,n}function Uf(e,n,a){return n=Qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var p0=new WeakMap;function Si(e,n){if(typeof e=="object"&&e!==null){var a=p0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},p0.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var _r=[],yr=0,Zl=null,Oo=0,Mi=[],bi=0,qa=null,Yi=1,Zi="";function ya(e,n){_r[yr++]=Oo,_r[yr++]=Zl,Zl=e,Oo=n}function m0(e,n,a){Mi[bi++]=Yi,Mi[bi++]=Zi,Mi[bi++]=qa,qa=e;var r=Yi;e=Zi;var c=32-ce(r)-1;r&=~(1<<c),a+=1;var f=32-ce(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,Yi=1<<32-ce(n)+c|a<<c|r,Zi=f+e}else Yi=1<<f|a<<c|r,Zi=e}function Kl(e){e.return!==null&&(ya(e,1),m0(e,1,0))}function Of(e){for(;e===Zl;)Zl=_r[--yr],_r[yr]=null,Oo=_r[--yr],_r[yr]=null;for(;e===qa;)qa=Mi[--bi],Mi[bi]=null,Zi=Mi[--bi],Mi[bi]=null,Yi=Mi[--bi],Mi[bi]=null}function g0(e,n){Mi[bi++]=Yi,Mi[bi++]=Zi,Mi[bi++]=qa,Yi=n.id,Zi=n.overflow,qa=e}var Nn=null,an=null,Ae=!1,Ya=null,Ei=!1,Pf=Error(s(519));function Za(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Po(Si(n,e)),Pf}function x0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Tn]=e,n[Un]=r,a){case"dialog":De("cancel",n),De("close",n);break;case"iframe":case"object":case"embed":De("load",n);break;case"video":case"audio":for(a=0;a<il.length;a++)De(il[a],n);break;case"source":De("error",n);break;case"img":case"image":case"link":De("error",n),De("load",n);break;case"details":De("toggle",n);break;case"input":De("invalid",n),wm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":De("invalid",n);break;case"textarea":De("invalid",n),Dm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Fx(n.textContent,a)?(r.popover!=null&&(De("beforetoggle",n),De("toggle",n)),r.onScroll!=null&&De("scroll",n),r.onScrollEnd!=null&&De("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Za(e,!0)}function Jl(e){for(Nn=e.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Nn=Nn.return}}function Sr(e){if(e!==Nn)return!1;if(!Ae)return Jl(e),Ae=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||fh(e.type,e.memoizedProps)),a=!a),a&&an&&Za(e),Jl(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=iv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));an=iv(e)}else n===27?(n=an,fs(e.type)?(e=yh,yh=null,an=e):an=n):an=Nn?Ai(e.stateNode.nextSibling):null;return!0}function Ds(){an=Nn=null,Ae=!1}function If(){var e=Ya;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),Ya=null),e}function Po(e){Ya===null?Ya=[e]:Ya.push(e)}var zf=Zt(null),Ls=null,Sa=null;function Ka(e,n,a){Yt(zf,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=zf.current,fe(zf)}function Ql(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Ff(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=c;for(var B=0;B<n.length;B++)if(C.context===n[B]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),Ql(f.return,a,e),r||(S=null);break t}f=C.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Ql(S,a,e),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),Ql(c.return,a,e),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===e){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Us(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var C=c.type;li(c.pendingProps.value,S.value)||(e!==null?e.push(C):e=[C])}}else if(c===rn.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Wr):e=[Wr])}c=c.return}return e!==null&&Ff(n,e,a,r),n.flags|=262144,e!==null}function $l(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Os(e){Ls=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function On(e){return v0(Ls,e)}function tc(e,n){return Ls===null&&Os(e),v0(e,n)}function v0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var YS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ZS=o.unstable_scheduleCallback,KS=o.unstable_NormalPriority,yn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bf(){return{controller:new YS,data:new Map,refCount:0}}function Io(e){e.refCount--,e.refCount===0&&ZS(KS,function(){e.controller.abort()})}function _0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function JS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Fo=null,Hf=0,Ps=0,Mr=null;function QS(e,n){if(Fo===null){var a=Fo=[];Hf=0,Ps=nh(),Mr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Hf++,n.then(y0,y0),n}function y0(){if(--Hf===0&&(zo=null,Fo!==null)){Mr!==null&&(Mr.status="fulfilled");var e=Fo;Fo=null,Ps=0,Mr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function $S(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var S0=vt.S;vt.S=function(e,n){if(hx=gt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&QS(e,n),zo!==null)for(var a=Hr;a!==null;)_0(a,zo),a=a.next;if(a=e.types,a!==null){for(var r=Hr;r!==null;)_0(r,a),r=r.next;if(Ps!==0){r=zo,r===null&&(r=zo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}S0!==null&&S0(e,n)};var Is=Zt(null);function Gf(){var e=Is.current;return e!==null?e:tn.pooledCache}function ec(e,n){n===null?Yt(Is,Is.current):Yt(Is,n.pool)}function M0(){var e=Gf();return e===null?null:{parent:yn._currentValue,pool:e}}var br=Error(s(460)),kf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function b0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function E0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,A0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,A0(e),e}throw Fs=n,br}}function zs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,br):a}}var Fs=null;function T0(){if(Fs===null)throw Error(s(459));var e=Fs;return Fs=null,e}function A0(e){if(e===br||e===nc)throw Error(s(483))}var Er=null,Bo=0;function ac(e){var n=Bo;return Bo+=1,Er===null&&(Er=[]),E0(Er,e,n)}function Ja(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function sc(e,n){throw n.$$typeof===N?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function C0(e){function n($,X){if(e){var st=$.deletions;st===null?($.deletions=[X],$.flags|=16):st.push(X)}}function a($,X){if(!e)return null;for(;X!==null;)n($,X),X=X.sibling;return null}function r($){for(var X=new Map;$!==null;)$.key===null?X.set($.index,$):X.set($.key,$),$=$.sibling;return X}function c($,X){return $=_a($,X),$.index=0,$.sibling=null,$}function f($,X,st){return $.index=st,e?(st=$.alternate,st!==null?(st=st.index,st<X?($.flags|=2,X):st):($.flags|=134217730,X)):($.flags|=1048576,X)}function S($){return e&&$.alternate===null&&($.flags|=134217730),$}function C($,X,st,Mt){return X===null||X.tag!==6?(X=Lf(st,$.mode,Mt),X.return=$,X):(X=c(X,st),X.return=$,X)}function B($,X,st,Mt){var Jt=st.type;return Jt===Y?($=dt($,X,st.props.children,Mt,st.key),Ja($,st),$):X!==null&&(X.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ft&&zs(Jt)===X.type)?(X=c(X,st.props),Ja(X,st),X.return=$,X):(X=Yl(st.type,st.key,st.props,null,$.mode,Mt),Ja(X,st),X.return=$,X)}function tt($,X,st,Mt){return X===null||X.tag!==4||X.stateNode.containerInfo!==st.containerInfo||X.stateNode.implementation!==st.implementation?(X=Uf(st,$.mode,Mt),X.return=$,X):(X=c(X,st.children||[]),X.return=$,X)}function dt($,X,st,Mt,Jt){return X===null||X.tag!==7?(X=Ns(st,$.mode,Mt,Jt),X.return=$,X):(X=c(X,st),X.return=$,X)}function Et($,X,st){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Lf(""+X,$.mode,st),X.return=$,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case k:return st=Yl(X.type,X.key,X.props,null,$.mode,st),Ja(st,X),st.return=$,st;case F:return X=Uf(X,$.mode,st),X.return=$,X;case ft:return X=zs(X),Et($,X,st)}if(Bt(X)||lt(X))return X=Ns(X,$.mode,st,null),X.return=$,X;if(typeof X.then=="function")return Et($,ac(X),st);if(X.$$typeof===et)return Et($,tc($,X),st);sc($,X)}return null}function J($,X,st,Mt){var Jt=X!==null?X.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return Jt!==null?null:C($,X,""+st,Mt);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case k:return st.key===Jt?B($,X,st,Mt):null;case F:return st.key===Jt?tt($,X,st,Mt):null;case ft:return st=zs(st),J($,X,st,Mt)}if(Bt(st)||lt(st))return Jt!==null?null:dt($,X,st,Mt,null);if(typeof st.then=="function")return J($,X,ac(st),Mt);if(st.$$typeof===et)return J($,X,tc($,st),Mt);sc($,st)}return null}function ct($,X,st,Mt,Jt){if(typeof Mt=="string"&&Mt!==""||typeof Mt=="number"||typeof Mt=="bigint")return $=$.get(st)||null,C(X,$,""+Mt,Jt);if(typeof Mt=="object"&&Mt!==null){switch(Mt.$$typeof){case k:return $=$.get(Mt.key===null?st:Mt.key)||null,B(X,$,Mt,Jt);case F:return $=$.get(Mt.key===null?st:Mt.key)||null,tt(X,$,Mt,Jt);case ft:return Mt=zs(Mt),ct($,X,st,Mt,Jt)}if(Bt(Mt)||lt(Mt))return $=$.get(st)||null,dt(X,$,Mt,Jt,null);if(typeof Mt.then=="function")return ct($,X,st,ac(Mt),Jt);if(Mt.$$typeof===et)return ct($,X,st,tc(X,Mt),Jt);sc(X,Mt)}return null}function jt($,X,st,Mt){for(var Jt=null,Pe=null,oe=X,de=X=0,bn=null;oe!==null&&de<st.length;de++){oe.index>de?(bn=oe,oe=null):bn=oe.sibling;var He=J($,oe,st[de],Mt);if(He===null){oe===null&&(oe=bn);break}e&&oe&&He.alternate===null&&n($,oe),X=f(He,X,de),Pe===null?Jt=He:Pe.sibling=He,Pe=He,oe=bn}if(de===st.length)return a($,oe),Ae&&ya($,de),Jt;if(oe===null){for(;de<st.length;de++)oe=Et($,st[de],Mt),oe!==null&&(X=f(oe,X,de),Pe===null?Jt=oe:Pe.sibling=oe,Pe=oe);return Ae&&ya($,de),Jt}for(oe=r(oe);de<st.length;de++)bn=ct(oe,$,de,st[de],Mt),bn!==null&&(e&&(He=bn.alternate,He!==null&&oe.delete(He.key===null?de:He.key)),X=f(bn,X,de),Pe===null?Jt=bn:Pe.sibling=bn,Pe=bn);return e&&oe.forEach(function(gs){return n($,gs)}),Ae&&ya($,de),Jt}function ee($,X,st,Mt){if(st==null)throw Error(s(151));for(var Jt=null,Pe=null,oe=X,de=X=0,bn=null,He=st.next();oe!==null&&!He.done;de++,He=st.next()){oe.index>de?(bn=oe,oe=null):bn=oe.sibling;var gs=J($,oe,He.value,Mt);if(gs===null){oe===null&&(oe=bn);break}e&&oe&&gs.alternate===null&&n($,oe),X=f(gs,X,de),Pe===null?Jt=gs:Pe.sibling=gs,Pe=gs,oe=bn}if(He.done)return a($,oe),Ae&&ya($,de),Jt;if(oe===null){for(;!He.done;de++,He=st.next())He=Et($,He.value,Mt),He!==null&&(X=f(He,X,de),Pe===null?Jt=He:Pe.sibling=He,Pe=He);return Ae&&ya($,de),Jt}for(oe=r(oe);!He.done;de++,He=st.next())He=ct(oe,$,de,He.value,Mt),He!==null&&(e&&(bn=He.alternate,bn!==null&&oe.delete(bn.key===null?de:bn.key)),X=f(He,X,de),Pe===null?Jt=He:Pe.sibling=He,Pe=He);return e&&oe.forEach(function(UM){return n($,UM)}),Ae&&ya($,de),Jt}function be($,X,st,Mt){if(typeof st=="object"&&st!==null&&st.type===Y&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case k:t:{for(var Jt=st.key;X!==null;){if(X.key===Jt){if(Jt=st.type,Jt===Y){if(X.tag===7){a($,X.sibling),Mt=c(X,st.props.children),Ja(Mt,st),Mt.return=$,$=Mt;break t}}else if(X.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===ft&&zs(Jt)===X.type){a($,X.sibling),Mt=c(X,st.props),Ja(Mt,st),Mt.return=$,$=Mt;break t}a($,X);break}else n($,X);X=X.sibling}st.type===Y?(Mt=Ns(st.props.children,$.mode,Mt,st.key),Ja(Mt,st),Mt.return=$,$=Mt):(Mt=Yl(st.type,st.key,st.props,null,$.mode,Mt),Ja(Mt,st),Mt.return=$,$=Mt)}return S($);case F:t:{for(Jt=st.key;X!==null;){if(X.key===Jt)if(X.tag===4&&X.stateNode.containerInfo===st.containerInfo&&X.stateNode.implementation===st.implementation){a($,X.sibling),Mt=c(X,st.children||[]),Mt.return=$,$=Mt;break t}else{a($,X);break}else n($,X);X=X.sibling}Mt=Uf(st,$.mode,Mt),Mt.return=$,$=Mt}return S($);case ft:return st=zs(st),be($,X,st,Mt)}if(Bt(st))return jt($,X,st,Mt);if(lt(st)){if(Jt=lt(st),typeof Jt!="function")throw Error(s(150));return st=Jt.call(st),ee($,X,st,Mt)}if(typeof st.then=="function")return be($,X,ac(st),Mt);if(st.$$typeof===et)return be($,X,tc($,st),Mt);sc($,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,X!==null&&X.tag===6?(a($,X.sibling),Mt=c(X,st),Mt.return=$,$=Mt):(a($,X),Mt=Lf(st,$.mode,Mt),Mt.return=$,$=Mt),S($)):a($,X)}return function($,X,st,Mt){try{Bo=0;var Jt=be($,X,st,Mt);return Er=null,Jt}catch(oe){if(oe===br||oe===nc)throw oe;var Pe=Qn(29,oe,null,$.mode);return Pe.lanes=Mt,Pe.return=$,Pe}finally{}}}var Bs=C0(!0),R0=C0(!1),Qa=!1;function Vf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ts(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(je&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ql(e),f0(e,null,a),n}return Wl(e,r,n,a),ql(e)}function Ho(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Mo(e,a)}}function Xf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Wf=!1;function Go(){if(Wf){var e=Mr;if(e!==null)throw e}}function ko(e,n,a,r){Wf=!1;var c=e.updateQueue;Qa=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,C=c.shared.pending;if(C!==null){c.shared.pending=null;var B=C,tt=B.next;B.next=null,S===null?f=tt:S.next=tt,S=B;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,C=dt.lastBaseUpdate,C!==S&&(C===null?dt.firstBaseUpdate=tt:C.next=tt,dt.lastBaseUpdate=B))}if(f!==null){var Et=c.baseState;S=0,dt=tt=B=null,C=f;do{var J=C.lane&-536870913,ct=J!==C.lane;if(ct?(Oe&J)===J:(r&J)===J){J!==0&&J===Ps&&(Wf=!0),dt!==null&&(dt=dt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var jt=e,ee=C;J=n;var be=a;switch(ee.tag){case 1:if(jt=ee.payload,typeof jt=="function"){Et=jt.call(be,Et,J);break t}Et=jt;break t;case 3:jt.flags=jt.flags&-65537|128;case 0:if(jt=ee.payload,J=typeof jt=="function"?jt.call(be,Et,J):jt,J==null)break t;Et=y({},Et,J);break t;case 2:Qa=!0}}J=C.callback,J!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=c.callbacks,ct===null?c.callbacks=[J]:ct.push(J))}else ct={lane:J,tag:C.tag,payload:C.payload,callback:C.callback,next:null},dt===null?(tt=dt=ct,B=Et):dt=dt.next=ct,S|=J;if(C=C.next,C===null){if(C=c.shared.pending,C===null)break;ct=C,C=ct.next,ct.next=null,c.lastBaseUpdate=ct,c.shared.pending=null}}while(!0);dt===null&&(B=Et),c.baseState=B,c.firstBaseUpdate=tt,c.lastBaseUpdate=dt,f===null&&(c.shared.lanes=0),os|=S,e.lanes=S,e.memoizedState=Et}}function w0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function N0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)w0(a[e],n)}var es=Zt(null),rc=Zt(0);function D0(e,n){e=Ca,Yt(rc,e),Yt(es,n),Ca=e|n.baseLanes}function qf(){Yt(rc,Ca),Yt(es,es.current)}function Yf(){Ca=rc.current,fe(es),fe(rc)}var Pn=Zt(null),Gn=null;function ns(e){var n=e.alternate;Yt(In,In.current&1),Yt(Pn,e),Gn===null&&(n===null||es.current!==null||n.memoizedState!==null)&&(Gn=e)}function Zf(e){Yt(In,In.current),Yt(Pn,e),Gn===null&&(Gn=e)}function L0(e){e.tag===22?(Yt(In,In.current),Yt(Pn,e),Gn===null&&(Gn=e)):is()}function is(){Yt(In,In.current),Yt(Pn,Pn.current)}function ci(e){fe(Pn),Gn===e&&(Gn=null),fe(In)}var In=Zt(0);function Vo(e,n){Yt(Pn,Pn.current),Yt(In,n)}function Kf(e){fe(In),fe(Pn),Gn===e&&(Gn=null)}function oc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||vh(a)||_h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,Me=null,Qe=null,Sn=null,lc=!1,Tr=!1,Hs=!1,cc=0,jo=0,Ar=null,t1=0;function mn(){throw Error(s(321))}function Jf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!li(e[a],n[a]))return!1;return!0}function Qf(e,n,a,r,c,f){return ba=f,Me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,vt.H=e===null||e.memoizedState===null?mg:gg,Hs=!1,f=a(r,c),Hs=!1,Tr&&(f=O0(n,a,r,c)),U0(e),f}function U0(e){vt.H=gc;var n=Qe!==null&&Qe.next!==null;if(ba=0,Sn=Qe=Me=null,lc=!1,jo=0,Ar=null,n)throw Error(s(300));e===null||Mn||(e=e.dependencies,e!==null&&$l(e)&&(Mn=!0))}function O0(e,n,a,r){Me=e;var c=0;do{if(Tr&&(Ar=null),jo=0,Tr=!1,25<=c)throw Error(s(301));if(c+=1,Sn=Qe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}vt.H=l1,f=n(a,r)}while(Tr);return f}function e1(){var e=vt.H,n=e.useState()[0];return n=typeof n.then=="function"?Xo(n):n,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(Me.flags|=1024),n}function $f(){var e=cc!==0;return cc=0,e}function td(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function ed(e){if(lc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}lc=!1}ba=0,Sn=Qe=Me=null,Tr=!1,jo=cc=0,Ar=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Me.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function vn(){if(Qe===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var n=Sn===null?Me.memoizedState:Sn.next;if(n!==null)Sn=n,Qe=e;else{if(e===null)throw Me.alternate===null?Error(s(467)):Error(s(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},Sn===null?Me.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(e){var n=jo;return jo+=1,Ar===null&&(Ar=[]),e=E0(Ar,e,n),n=Me,(Sn===null?n.memoizedState:Sn.next)===null&&(n=n.alternate,vt.H=n===null||n.memoizedState===null?mg:gg),e}function fc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xo(e);if(e.$$typeof===K)return;if(e.$$typeof===et)return On(e)}throw Error(s(438,String(e)))}function nd(e){var n=null,a=Me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),Me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Ft;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function dc(e){var n=vn();return id(n,Qe,e)}function id(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var C=S=null,B=null,tt=n,dt=!1;do{var Et=tt.lane&-536870913;if(Et!==tt.lane?(Oe&Et)===Et:(ba&Et)===Et){var J=tt.revertLane;if(J===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),Et===Ps&&(dt=!0);else if((ba&J)===J){tt=tt.next,J===Ps&&(dt=!0);continue}else Et={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(C=B=Et,S=f):B=B.next=Et,Me.lanes|=J,os|=J;Et=tt.action,Hs&&a(f,Et),f=tt.hasEagerState?tt.eagerState:a(f,Et)}else J={lane:Et,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},B===null?(C=B=J,S=f):B=B.next=J,Me.lanes|=Et,os|=Et;tt=tt.next}while(tt!==null&&tt!==n);if(B===null?S=f:B.next=C,!li(f,e.memoizedState)&&(Mn=!0,dt&&(a=Mr,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ad(e){var n=vn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=e(f,S.action),S=S.next;while(S!==c);li(f,n.memoizedState)||(Mn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function P0(e,n,a){var r=Me,c=vn(),f=Ae;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!li((Qe||c).memoizedState,a);if(S&&(c.memoizedState=a,Mn=!0),c=c.queue,od(F0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||S||Sn!==null&&(Sn.memoizedState.tag&1)!==0,Cr(e?9:8,{destroy:void 0},z0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,tn===null)throw Error(s(349));f||(ba&127)!==0||I0(r,n,a)}return a}function I0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Me.updateQueue,n===null?(n=uc(),Me.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function z0(e,n,a,r){n.value=a,n.getSnapshot=r,B0(n)&&H0(e)}function F0(e,n,a){return a(function(){B0(n)&&H0(e)})}function B0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!li(e,a)}catch{return!0}}function H0(e){var n=ws(e,2);n!==null&&ni(n,e,2)}function sd(e){var n=Wn();if(typeof e=="function"){var a=e;if(e=a(),Hs){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function G0(e,n,a,r){return e.baseState=a,id(e,Qe,typeof r=="function"?r:Ea)}function n1(e,n,a,r,c){if(mc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};vt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,k0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function k0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=vt.T,S={};S.types=f!==null?f.types:null,vt.T=S;try{var C=a(c,r),B=vt.S;B!==null&&B(S,C),V0(e,n,C)}catch(tt){rd(e,n,tt)}finally{f!==null&&S.types!==null&&(f.types=S.types),vt.T=f}}else try{f=a(c,r),V0(e,n,f)}catch(tt){rd(e,n,tt)}}function V0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){j0(e,n,r)},function(r){return rd(e,n,r)}):j0(e,n,a)}function j0(e,n,a){n.status="fulfilled",n.value=a,X0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,k0(e,a)))}function rd(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,X0(n),n=n.next;while(n!==r)}e.action=null}function X0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function W0(e,n){return n}function q0(e,n){if(Ae){var a=tn.formState;if(a!==null){t:{var r=Me;if(Ae){if(an){e:{for(var c=an,f=Ei;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ai(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){an=Ai(c.nextSibling),r=c.data==="F!";break t}}Za(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:W0,lastRenderedState:n},a.queue=r,a=dg.bind(null,Me,r),r.dispatch=a,r=sd(!1),f=dd.bind(null,Me,!1,r.queue),r=Wn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=n1.bind(null,Me,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function Y0(e){var n=vn();return Z0(n,Qe,e)}function Z0(e,n,a){if(n=id(e,n,W0)[0],e=dc(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Xo(n)}catch(S){throw S===br?nc:S}else r=n;n=vn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Me.flags|=2048,Cr(9,{destroy:void 0},i1.bind(null,c,a),null)),[r,f,e]}function i1(e,n){e.action=n}function K0(e){var n=vn(),a=Qe;if(a!==null)return Z0(n,a,e);vn(),n=n.memoizedState,a=vn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Cr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=Me.updateQueue,n===null&&(n=uc(),Me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function J0(){return vn().memoizedState}function hc(e,n,a,r){var c=Wn();Me.flags|=e,c.memoizedState=Cr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(e,n,a,r){var c=vn();r=r===void 0?null:r;var f=c.memoizedState.inst;Qe!==null&&r!==null&&Jf(r,Qe.memoizedState.deps)?c.memoizedState=Cr(n,f,a,r):(Me.flags|=e,c.memoizedState=Cr(1|n,f,a,r))}function Q0(e,n){hc(8390656,8,e,n)}function od(e,n){pc(2048,8,e,n)}function a1(e){Me.flags|=4;var n=Me.updateQueue;if(n===null)n=uc(),Me.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function $0(e){var n=vn().memoizedState;return a1({ref:n,nextImpl:e}),function(){if((je&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function tg(e,n){return pc(4,2,e,n)}function eg(e,n){return pc(4,4,e,n)}function ng(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ig(e,n,a){a=a!=null?a.concat([e]):null,pc(4,4,ng.bind(null,n,e),a)}function ld(){}function ag(e,n){var a=vn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Jf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function sg(e,n){var a=vn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Jf(n,r[1]))return r[0];if(r=e(),Hs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r}function cd(e,n,a){return a===void 0||(ba&1073741824)!==0&&(Oe&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=mx(),Me.lanes|=e,os|=e,a)}function rg(e,n,a,r){return li(a,n)?a:es.current!==null?(e=cd(e,a,r),li(e,n)||(Mn=!0),e):(ba&106)===0||(ba&1073741824)!==0&&(Oe&261930)===0?(Mn=!0,e.memoizedState=a):(e=mx(),Me.lanes|=e,os|=e,n)}function og(e,n,a,r,c){var f=wt.p;wt.p=f!==0&&8>f?f:8;var S=vt.T,C={};C.types=S!==null?S.types:null,vt.T=C,dd(e,!1,n,a);try{var B=c(),tt=vt.S;if(tt!==null&&tt(C,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var dt=$S(B,r);Wo(e,n,dt,hi(e))}else Wo(e,n,r,hi(e))}catch(Et){Wo(e,n,{then:function(){},status:"rejected",reason:Et},hi())}finally{wt.p=f,S!==null&&C.types!==null&&(S.types=C.types),vt.T=S}}function s1(){}function ud(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=lg(e).queue;og(e,c,n,mt,a===null?s1:function(){return cg(e),a(r)})}function lg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:mt,baseState:mt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:mt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function cg(e){var n=lg(e);n.next===null&&(n=e.alternate.memoizedState),Wo(e,n.next.queue,{},hi())}function fd(){return On(Wr)}function ug(){return vn().memoizedState}function fg(){return vn().memoizedState}function r1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();e=$a(a);var r=ts(n,e,a);r!==null&&(ni(r,n,a),Ho(r,n,a)),n={cache:Bf()},e.payload=n;return}n=n.return}}function o1(e,n,a){var r=hi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(e)?hg(n,a):(a=Nf(e,n,a,r),a!==null&&(ni(a,e,r),pg(a,n,r)))}function dg(e,n,a){var r=hi();Wo(e,n,a,r)}function Wo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hg(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,C=f(S,a);if(c.hasEagerState=!0,c.eagerState=C,li(C,S))return Wl(e,n,c,0),tn===null&&Xl(),!1}catch{}finally{}if(a=Nf(e,n,c,r),a!==null)return ni(a,e,r),pg(a,n,r),!0}return!1}function dd(e,n,a,r){if(r={lane:2,revertLane:nh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(n)throw Error(s(479))}else n=Nf(e,a,r,2),n!==null&&ni(n,e,2)}function mc(e){var n=e.alternate;return e===Me||n!==null&&n===Me}function hg(e,n){Tr=lc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function pg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Mo(e,a)}}var gc={readContext:On,use:fc,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},mg={readContext:On,use:fc,useCallback:function(e,n){return Wn().memoizedState=[e,n===void 0?null:n],e},useContext:On,useEffect:Q0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,hc(4194308,4,ng.bind(null,n,e),a)},useLayoutEffect:function(e,n){return hc(4194308,4,e,n)},useInsertionEffect:function(e,n){hc(4,2,e,n)},useMemo:function(e,n){var a=Wn();n=n===void 0?null:n;var r=e();if(Hs){Tt(!0);try{e()}finally{Tt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Wn();if(a!==void 0){var c=a(n);if(Hs){Tt(!0);try{a(n)}finally{Tt(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=o1.bind(null,Me,e),[r.memoizedState,e]},useRef:function(e){var n=Wn();return e={current:e},n.memoizedState=e},useState:function(e){e=sd(e);var n=e.queue,a=dg.bind(null,Me,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:ld,useDeferredValue:function(e,n){var a=Wn();return cd(a,e,n)},useTransition:function(){var e=sd(!1);return e=og.bind(null,Me,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=Me,c=Wn();if(Ae){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),tn===null)throw Error(s(349));(Oe&127)!==0||I0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Q0(F0.bind(null,r,f,e),[e]),r.flags|=2048,Cr(9,{destroy:void 0},z0.bind(null,r,f,a,n),null),a},useId:function(){var e=Wn(),n=tn.identifierPrefix;if(Ae){var a=Zi,r=Yi;a=(r&~(1<<32-ce(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=t1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:fd,useFormState:q0,useActionState:q0,useOptimistic:function(e){var n=Wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=dd.bind(null,Me,!0,a),a.dispatch=n,[e,n]},useMemoCache:nd,useCacheRefresh:function(){return Wn().memoizedState=r1.bind(null,Me)},useEffectEvent:function(e){var n=Wn(),a={impl:e};return n.memoizedState=a,function(){if((je&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},gg={readContext:On,use:fc,useCallback:ag,useContext:On,useEffect:od,useImperativeHandle:ig,useInsertionEffect:tg,useLayoutEffect:eg,useMemo:sg,useReducer:dc,useRef:J0,useState:function(){return dc(Ea)},useDebugValue:ld,useDeferredValue:function(e,n){var a=vn();return rg(a,Qe.memoizedState,e,n)},useTransition:function(){var e=dc(Ea)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:P0,useId:ug,useHostTransitionStatus:fd,useFormState:Y0,useActionState:Y0,useOptimistic:function(e,n){var a=vn();return G0(a,Qe,e,n)},useMemoCache:nd,useCacheRefresh:fg,useEffectEvent:$0},l1={readContext:On,use:fc,useCallback:ag,useContext:On,useEffect:od,useImperativeHandle:ig,useInsertionEffect:tg,useLayoutEffect:eg,useMemo:sg,useReducer:ad,useRef:J0,useState:function(){return ad(Ea)},useDebugValue:ld,useDeferredValue:function(e,n){var a=vn();return Qe===null?cd(a,e,n):rg(a,Qe.memoizedState,e,n)},useTransition:function(){var e=ad(Ea)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Xo(e),n]},useSyncExternalStore:P0,useId:ug,useHostTransitionStatus:fd,useFormState:K0,useActionState:K0,useOptimistic:function(e,n){var a=vn();return Qe!==null?G0(a,Qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:nd,useCacheRefresh:fg,useEffectEvent:$0};function hd(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var pd={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=hi(),c=$a(r);c.payload=n,a!=null&&(c.callback=a),n=ts(e,c,r),n!==null&&(ni(n,e,r),Ho(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=hi(),c=$a(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ts(e,c,r),n!==null&&(ni(n,e,r),Ho(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=hi(),r=$a(a);r.tag=2,n!=null&&(r.callback=n),n=ts(e,r,a),n!==null&&(ni(n,e,a),Ho(n,e,a))}};function xg(e,n,a,r,c,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!Lo(a,r)||!Lo(c,f):!0}function vg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&pd.enqueueReplaceState(n,n.state,null)}function Gs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function _g(e){jl(e)}function yg(e){console.error(e)}function Sg(e){jl(e)}function xc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Mg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function md(e,n,a){return a=$a(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(e,n)},a}function bg(e){return e=$a(e),e.tag=3,e}function Eg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){Mg(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){Mg(n,a,r),typeof c!="function"&&(ls===null?ls=new Set([this]):ls.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function c1(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,c,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Fc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),$d(e,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),$d(e,r,c)),!1}throw Error(s(435,a.tag))}return $d(e,r,c),Fc(),!1}if(Ae)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Pf&&(e=Error(s(422),{cause:r}),Po(Si(e,a)))):(r!==Pf&&(n=Error(s(423),{cause:r}),Po(Si(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Si(r,a),c=md(e.stateNode,r,c),Xf(e,c),gn!==4&&(gn=2)),!1;var f=Error(s(520),{cause:r});if(f=Si(f,a),tl===null?tl=[f]:tl.push(f),gn!==4&&(gn=2),n===null)return!0;r=Si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=md(a.stateNode,r,e),Xf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ls===null||!ls.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=bg(c),Eg(c,e,a,r),Xf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var gd=Error(s(461)),Mn=!1;function An(e,n,a,r){n.child=e===null?R0(n,null,a,r):Bs(n,e.child,a,r)}function Tg(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var C in r)C!=="ref"&&(S[C]=r[C])}else S=r;return Os(n),r=Qf(e,n,a,S,f,c),C=$f(),e!==null&&!Mn?(td(e,n,c),Ta(e,n,c)):(Ae&&C&&Kl(n),n.flags|=1,An(e,n,r,c),n.child)}function Ag(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!Df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Cg(e,n,f,r,c)):(e=Yl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Ed(e,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:Lo,a(S,r)&&e.ref===n.ref)return Ta(e,n,c)}return n.flags|=1,e=_a(f,r),e.ref=n.ref,e.return=n,n.child=e}function Cg(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Lo(f,r)&&e.ref===n.ref)if(Mn=!1,n.pendingProps=r=f,Ed(e,c))(e.flags&131072)!==0&&(Mn=!0);else return n.lanes=e.lanes,Ta(e,n,c)}return xd(e,n,a,r,c)}function Rg(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return wg(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ec(n,f!==null?f.cachePool:null),f!==null?D0(n,f):qf(),L0(n);else return r=n.lanes=536870912,wg(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ec(n,f.cachePool),D0(n,f),is(),n.memoizedState=null):(e!==null&&ec(n,null),qf(),is());return An(e,n,c,a),n.child}function qo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function wg(e,n,a,r,c){var f=Gf();return f=f===null?null:{parent:yn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&ec(n,null),qf(),L0(n),e!==null&&Us(e,n,r,!0),n.childLanes=c,null}function vc(e,n){return n=_c({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ng(e,n,a){return Bs(n,e.child,null,a),e=vc(n,n.pendingProps),e.flags|=2,ci(n),n.memoizedState=null,e}function u1(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ae){if(r.mode==="hidden")return e=vc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},qo(null,e);if(Zf(n),(e=an)?(e=nv(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=h0(e),a.return=n,n.child=a,Nn=n,an=null)):e=null,e===null)throw Za(n);return n.lanes=536870912,null}return vc(n,r)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Zf(n),c)if(n.flags&256)n.flags&=-257,n=Ng(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Mn||Us(e,n,a,!1),c=(a&e.childLanes)!==0,Mn||c){if(es.current===null){if(r=tn,r!==null&&(S=ja(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,ws(e,S),ni(r,e,S),gd;Fc()}n=Ng(e,n,a)}else e=f.treeContext,an=Ai(S.nextSibling),Nn=n,Ae=!0,Ya=null,Ei=!1,e!==null&&g0(n,e),n=vc(n,r),n.flags|=134221824;return n}return e=_a(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Rr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function xd(e,n,a,r,c){return Os(n),a=Qf(e,n,a,r,void 0,c),r=$f(),e!==null&&!Mn?(td(e,n,c),Ta(e,n,c)):(Ae&&r&&Kl(n),n.flags|=1,An(e,n,a,c),n.child)}function Dg(e,n,a,r,c,f){return Os(n),n.updateQueue=null,a=O0(n,r,a,c),U0(e),r=$f(),e!==null&&!Mn?(td(e,n,f),Ta(e,n,f)):(Ae&&r&&Kl(n),n.flags|=1,An(e,n,a,f),n.child)}function Lg(e,n,a,r,c){if(Os(n),n.stateNode===null){var f=vr,S=a.contextType;typeof S=="object"&&S!==null&&(f=On(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=pd,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Vf(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?On(S):vr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(hd(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&pd.enqueueReplaceState(f,f.state,null),ko(n,r,f,c),Go(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,B=Gs(a,C);f.props=B;var tt=f.context,dt=a.contextType;S=vr,typeof dt=="object"&&dt!==null&&(S=On(dt));var Et=a.getDerivedStateFromProps;dt=typeof Et=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||tt!==S)&&vg(n,f,r,S),Qa=!1;var J=n.memoizedState;f.state=J,ko(n,r,f,c),Go(),tt=n.memoizedState,C||J!==tt||Qa?(typeof Et=="function"&&(hd(n,a,Et,r),tt=n.memoizedState),(B=Qa||xg(n,a,B,r,J,tt,S))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=S,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,jf(e,n),S=n.memoizedProps,dt=Gs(a,S),f.props=dt,Et=n.pendingProps,J=f.context,tt=a.contextType,B=vr,typeof tt=="object"&&tt!==null&&(B=On(tt)),C=a.getDerivedStateFromProps,(tt=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Et||J!==B)&&vg(n,f,r,B),Qa=!1,J=n.memoizedState,f.state=J,ko(n,r,f,c),Go();var ct=n.memoizedState;S!==Et||J!==ct||Qa||e!==null&&e.dependencies!==null&&$l(e.dependencies)?(typeof C=="function"&&(hd(n,a,C,r),ct=n.memoizedState),(dt=Qa||xg(n,a,dt,r,J,ct,B)||e!==null&&e.dependencies!==null&&$l(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ct,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ct,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ct),f.props=r,f.state=ct,f.context=B,r=dt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Rr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Bs(n,e.child,null,c),n.child=Bs(n,null,a,c)):An(e,n,a,c),n.memoizedState=f.state,e=n.child):e=Ta(e,n,c),e}function Ug(e,n,a,r){return Ds(),n.flags|=256,An(e,n,a,r),n.child}var vd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _d(e){return{baseLanes:e,cachePool:M0()}}function yd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=di),e}function Og(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ae){if(c?ns(n):is(),(e=an)?(e=nv(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=h0(e),a.return=n,n.child=a,Nn=n,an=null)):e=null,e===null)throw Za(n);return _h(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(is(),c=n.mode,f=_c({mode:"hidden",children:f},c),r=Ns(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=_d(a),r.childLanes=yd(e,S,a),n.memoizedState=vd,qo(null,r)):(ns(n),Sd(n,f))}var C=e.memoizedState;if(C!==null){var B=C.dehydrated;if(B!==null)return f1(e,n,f,S,r,B,C,a)}return c?(is(),c=r.fallback,f=n.mode,C=e.child,B=C.sibling,r=_a(C,{mode:"hidden",children:r.children}),r.subtreeFlags=C.subtreeFlags&1206910976,B!==null?c=_a(B,c):(c=Ns(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,qo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=_d(a):(f=c.cachePool,f!==null?(C=yn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=M0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=yd(e,S,a),n.memoizedState=vd,qo(e.child,r)):(ns(n),a=e.child,e=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function Sd(e,n){return n=_c({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function _c(e,n){return e=Qn(22,e,null,n),e.lanes=0,e}function yc(e,n,a){return Bs(n,e.child,null,a),e=Sd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function f1(e,n,a,r,c,f,S,C){if(a)return n.flags&256?(ns(n),n.flags&=-257,yc(e,n,C)):n.memoizedState!==null?(is(),n.child=e.child,n.flags|=128,null):(is(),f=c.fallback,S=n.mode,c=_c({mode:"visible",children:c.children},S),f=Ns(f,S,C,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Bs(n,e.child,null,C),c=n.child,c.memoizedState=_d(C),c.childLanes=yd(e,r,C),n.memoizedState=vd,qo(null,c));if(ns(n),_h(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Po({value:c,source:null,stack:null})),yc(e,n,C)}if(Mn||Us(e,n,C,!1),r=(C&e.childLanes)!==0,Mn||r){if(es.current!==null)return yc(e,n,C);if(r=tn,r!==null&&(c=ja(r,C),c!==0&&c!==S.retryLane))throw S.retryLane=c,ws(e,c),ni(r,e,c),gd;return vh(f)||Fc(),yc(e,n,C)}return vh(f)?(n.flags|=192,n.child=e.child,null):(e=S.treeContext,an=Ai(f.nextSibling),Nn=n,Ae=!0,Ya=null,Ei=!1,e!==null&&g0(n,e),n=Sd(n,c.children),n.flags|=134221824,n)}function Pg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ql(e.return,n,a)}function Ig(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&oc(a)===null&&(n=e),e=e.sibling}return n}function Sc(e,n,a,r,c,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function Md(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function bd(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=In.current;if(n.flags&128)return Vo(n,S),null;var C=(S&2)!==0;if(C?(S=S&1|2,n.flags|=128):S&=1,Vo(n,S),c==="backwards"&&e!==null?(Md(e),An(e,n,r,a),Md(e)):An(e,n,r,a),r=Ae?Oo:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pg(e,a,n);else if(e.tag===19)Pg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Ig(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Md(n)),Sc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&oc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Sc(n,!0,a,null,f,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ig(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,f,r)}return n.child}function zg(e,n,a){var r=n.pendingProps;return Ka(n,n.type,r.value),An(e,n,r.children,a),n.child}function Ta(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),os|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Us(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=_a(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ed(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&$l(e)))}function d1(e,n,a){switch(n.tag){case 3:en(n,n.stateNode.containerInfo),Ka(n,yn,e.memoizedState.cache),Ds();break;case 27:case 5:nn(n);break;case 4:en(n,n.stateNode.containerInfo);break;case 10:Ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Zf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ns(n),n.flags|=128,null;r=Us(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Og(e,n,a):(ns(n),e=Ta(e,n,a),e!==null?e.sibling:null)}ns(n);break;case 19:if(n.flags&128)return bd(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Us(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return bd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vo(n,In.current),r)break;return null;case 22:return n.lanes=0,Rg(e,n,a,n.pendingProps);case 24:Ka(n,yn,e.memoizedState.cache)}return Ta(e,n,a)}function Fg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Mn=!0;else{if(!Ed(e,a)&&(n.flags&128)===0)return Mn=!1,d1(e,n,a);Mn=(e.flags&131072)!==0}else Mn=!1,Ae&&(n.flags&1048576)!==0&&m0(n,Oo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=zs(n.elementType),n.type=e,typeof e=="function")Df(e)?(r=Gs(e,r),n.tag=1,n=Lg(null,n,e,r,a)):(n.tag=0,n=xd(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===j){n.tag=11,n=Tg(null,n,e,r,a);break t}else if(c===at){n.tag=14,n=Ag(null,n,e,r,a);break t}else if(c===et){n.tag=10,n.type=e,n=zg(null,n,a);break t}}throw n=xt(e)||e,Error(s(306,n,""))}}return n;case 0:return xd(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Gs(r,n.pendingProps),Lg(e,n,r,c,a);case 3:t:{if(en(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,jf(e,n),ko(n,r,null,a);var S=n.memoizedState;if(r=S.cache,Ka(n,yn,r),r!==f.cache&&Ff(n,[yn],a,!0),Go(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Ug(e,n,r,a);break t}else if(r!==c){c=Si(Error(s(424)),n),Po(c),n=Ug(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(an=Ai(e.firstChild),Nn=n,Ae=!0,Ya=null,Ei=!0,a=R0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ds(),r===c){n=Ta(e,n,a);break t}An(e,n,r,a)}n=n.child}return n;case 26:return Rr(e,n),e===null?(a=cv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ae||(n.stateNode=kx(n.type,n.pendingProps,Ge.current,n)):n.memoizedState=cv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return nn(n),e===null&&Ae&&(r=n.stateNode=sv(n.type,n.pendingProps,Ge.current),Nn=n,Ei=!0,c=an,fs(n.type)?(yh=c,an=Ai(r.firstChild)):an=c),An(e,n,n.pendingProps.children,a),Rr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ae&&((c=r=an)&&(r=rM(r,n.type,n.pendingProps,Ei),r!==null?(n.stateNode=r,Nn=n,an=Ai(r.firstChild),Ei=!1,c=!0):c=!1),c||Za(n)),nn(n),c=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,r=f.children,fh(c,f)?r=null:S!==null&&fh(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Qf(e,n,e1,null,null,a),Wr._currentValue=c),Rr(e,n),An(e,n,r,a),n.child;case 6:return e===null&&Ae&&((e=a=an)&&(a=oM(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,Nn=n,an=null,e=!0):e=!1),e||Za(n)),null;case 13:return Og(e,n,a);case 4:return en(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Bs(n,null,r,a):An(e,n,r,a),n.child;case 11:return Tg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Rr(e,n),An(e,n,r,a),n.child;case 8:return An(e,n,n.pendingProps.children,a),n.child;case 12:return An(e,n,n.pendingProps.children,a),n.child;case 10:return zg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Os(n),c=On(c),r=r(c),n.flags|=1,An(e,n,r,a),n.child;case 14:return Ag(e,n,n.type,n.pendingProps,a);case 15:return Cg(e,n,n.type,n.pendingProps,a);case 19:return bd(e,n,a);case 31:return u1(e,n,a);case 22:return Rg(e,n,a,n.pendingProps);case 24:return Os(n),r=On(yn),e===null?(c=Gf(),c===null&&(c=tn,f=Bf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Vf(n),Ka(n,yn,c)):((e.lanes&a)!==0&&(jf(e,n),ko(n,null,null,a),Go()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ka(n,yn,r)):(r=f.cache,Ka(n,yn,r),r!==c.cache&&Ff(n,[yn],a,!0))),An(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Ae&&Kl(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Rr(e,n),An(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Aa(e){e.flags|=4}function Td(e,n,a,r,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?hv(n,r):hv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(_x())e.flags|=8192;else throw Fs=ic,kf}else e.flags&=-16777217}function Bg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!pv(n))if(_x())e.flags|=8192;else throw Fs=ic,kf}function Mc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?rr():536870912,e.lanes|=n,Ur|=n)}function Yo(e,n){if(!Ae)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function h1(e,n,a){var r=n.pendingProps;switch(Of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ma(yn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Sr(n)?Aa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,If())),sn(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Aa(n),f!==null?(sn(n),Bg(n,f)):(sn(n),Td(n,c,null,r,a))):f?f!==e.memoizedState?(Aa(n),sn(n),Bg(n,f)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Aa(n),sn(n),Td(n,c,e,r,a)),null;case 27:if(Le(n),a=Ge.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}e=we.current,Sr(n)?x0(n):(e=sv(c,r,a),n.stateNode=e,Aa(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Le(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return sn(n),n.subtreeFlags&=-33554433,null}if(f=we.current,Sr(n))x0(n);else{var S=sl(Ge.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[Tn]=n,f[Un]=r;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(Fn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Aa(n)}}return sn(n),n.subtreeFlags&=-33554433,Td(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ge.current,Sr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Nn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Tn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Fx(e.nodeValue,a)),e||Za(n,!0)}else e=sl(e).createTextNode(r),e[Tn]=n,n.stateNode=e}return sn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Sr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Tn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else a=If(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(s(558))}return sn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Sr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Tn]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),c=!1}else c=If(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),sn(n),null);case 4:return q(),e===null&&rh(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return Ma(n.type),sn(n),null;case 19:if(Kf(n),r=n.memoizedState,r===null)return sn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Yo(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=oc(e),f!==null){for(n.flags|=128,Yo(r,!1),e=f.updateQueue,n.updateQueue=e,Mc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)d0(a,e),a=a.sibling;return Vo(n,In.current&1|2),Ae&&ya(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&gt()>Oc&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304)}else{if(!c)if(e=oc(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Mc(n,e),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Ae)return sn(n),null}else 2*gt()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=gt(),e.sibling=null,f=In.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Ae?Vo(n,f):(a=f,Yt(Pn,n),Yt(In,a),Gn===null&&(Gn=n)),Ae&&ya(n,r.treeForkCount),e}return sn(n),null;case 22:case 23:return ci(n),Yf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&fe(Is),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(yn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(s(156,n.tag))}function p1(e,n){switch(Of(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(yn),q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ci(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ds()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Kf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return Ma(n.type),null;case 22:case 23:return ci(n),Yf(),e!==null&&fe(Is),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(yn),null;case 25:return null;default:return null}}function Hg(e,n){switch(Of(n),n.tag){case 3:Ma(yn),q();break;case 26:case 27:case 5:Le(n);break;case 4:q();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Kf(n);break;case 10:Ma(n.type);break;case 22:case 23:ci(n),Yf(),e!==null&&fe(Is);break;case 24:Ma(yn)}}function Zo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(C){Ze(n,n.return,C)}}function as(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var S=r.inst,C=S.destroy;if(C!==void 0){S.destroy=void 0,c=n;var B=a,tt=C;try{tt()}catch(dt){Ze(c,B,dt)}}}r=r.next}while(r!==f)}}catch(dt){Ze(n,n.return,dt)}}function Gg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{N0(n,a)}catch(r){Ze(e,e.return,r)}}}function kg(e,n,a){a.props=Gs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ze(e,n,r)}}function Ki(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,f=xa(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Zx(f)),r=c.ref;break;case 7:if(e.stateNode===null){var S=new pi(e);x(e.child,!1,aM,S,void 0,void 0),e.stateNode=S}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(C){Ze(e,n,C)}}function zn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ze(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ze(e,n,c)}else a.current=null}function bc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)ev(e.stateNode,n[a])}function Vg(e){for(var n=e.return;n!==null&&(Cd(n)&&ev(e.stateNode,n.stateNode),!Ad(n));)n=n.return}function Ko(e){for(var n=e.return;n!==null&&(Cd(n)&&sM(e.stateNode,n.stateNode),!Ad(n));)n=n.return}function Ad(e){return e.tag===5||e.tag===3||e.tag===27}function Cd(e){return e&&e.tag===7&&e.stateNode!==null}function Rd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ze(e,e.return,c)}}function wd(e,n,a){try{var r=e.stateNode;H1(r,e.type,a,n),r[Un]=n}catch(c){Ze(e,e.return,c)}}function jg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fs(e.type)||e.tag===4}function Nd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||jg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dd(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),bc(e,r),me=!0;else if(c!==4&&(c===27&&(bc(e,r),r=null,fs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Dd(e,n,a,r),e=e.sibling;e!==null;)Dd(e,n,a,r),e=e.sibling}function Ec(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),bc(e,r),me=!0;else if(c!==4&&(c===27&&(bc(e,r),r=null,fs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Ec(e,n,a,r),e=e.sibling;e!==null;)Ec(e,n,a,r),e=e.sibling}function Xg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,r,a),n[Tn]=e,n[Un]=a}catch(f){Ze(e,e.return,f)}}var Tc=!1,ui=null;function Wg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Ji=null;function qg(){var e=Ji;return Ji=null,e}var $n=0;function wr(e,n,a,r,c){return $n=0,Yg(e.child,n,a,r,c)}function Yg(e,n,a,r,c){for(var f=!1;e!==null;){if(e.tag===5){var S=e.stateNode;if(r!==null){var C=ph(S);r.push(C),C.view&&(f=!0)}else f||ph(S).view&&(f=!0);Tc=!0,qx(S,$n===0?n:n+"_"+$n,a),$n++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Yg(e.child,n,a,r,c)&&(f=!0));e=e.sibling}return f}function Qi(e,n){for(;e!==null;)e.tag===5?Yx(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Qi(e.child,n)),e=e.sibling}function Ac(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ac(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=va(n.default,n.share),n!=="none"&&(wr(e,a,n,null,!1)||Qi(e.child,!1))}e=e.sibling}}function Ld(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=xa(r,a),f=va(r.default,a.paired?r.share:r.enter);f!=="none"?wr(e,c,f,null,!1)?(Ac(e),a.paired||n||zr(e,r.onEnter)):Qi(e.child,!1):Ac(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ld(e,n),e=e.sibling;else Ac(e)}function Ud(e){if(ui!==null&&ui.size!==0){var n=ui;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=va(a.default,a.share);if(f!=="none"&&(wr(e,r,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,zr(e,a.onShare)):Qi(e.child,!1)),n.delete(r),n.size===0)break}}}Ud(e)}e=e.sibling}}}function Od(e){if(e.tag===30){var n=e.memoizedProps,a=xa(n,e.stateNode),r=ui!==null?ui.get(a):void 0,c=va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(wr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,ui.delete(a),zr(e,n.onShare)):zr(e,n.onExit):Qi(e.child,!1)),ui!==null&&Ud(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Od(e),e=e.sibling;else ui!==null&&Ud(e)}function Zg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=xa(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&wr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Zg(e);e=e.sibling}}function Pd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Qi(e.child,!1))}Pd(e)}e=e.sibling}}function Cc(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),Pd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Cc(e),e=e.sibling;else Pd(e)}function Kg(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):(e.subtreeFlags&33554432)!==0&&Kg(e),e=e.sibling}function Id(e,n,a,r,c,f,S){for(var C=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&$n<f.length){var tt=f[$n],dt=ph(B);(tt.view||dt.view)&&(C=!0);var Et;if(Et=(e.flags&4)===0)if(dt.clip)Et=!0;else{Et=tt.rect;var J=dt.rect;Et=Et.y!==J.y||Et.x!==J.x||Et.height!==J.height||Et.width!==J.width}Et&&(e.flags|=4),dt.abs?dt=!tt.abs:(tt=tt.rect,dt=dt.rect,dt=tt.height!==dt.height||tt.width!==dt.width),dt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&qx(B,$n===0?a:a+"_"+$n,c),C&&(e.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(B,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?e.flags|=n.flags&32:Id(e,n.child,a,r,c,f,S)&&(C=!0));n=n.sibling}return C}function Jg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=xa(a,r),f=va(a.default,a.update),S;S=e.memoizedState,e.memoizedState=null,r=e;var C=e.child;$n=0,c=Id(r,C,c,c,f,S,!1),(e.flags&4)!==0&&c&&zr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Jg(e);e=e.sibling}}var Dn=!1,We=!1,$i=!1,zd=!1,Qg=typeof WeakSet=="function"?WeakSet:Set,Ln=null,ta=!1,Jo=!1,Rc=!1,Fd=!1;function m1(e,n,a){if(e=e.containerInfo,ch=qr,e=n0(e),Ef(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break t}var C=0,B=-1,tt=-1,dt=0,Et=0,J=e,ct=null;e:for(;;){for(var jt;J!==r||f!==0&&J.nodeType!==3||(B=C+f),J!==S||c!==0&&J.nodeType!==3||(tt=C+c),J.nodeType===3&&(C+=J.nodeValue.length),(jt=J.firstChild)!==null;)ct=J,J=jt;for(;;){if(J===e)break e;if(ct===r&&++dt===f&&(B=C),ct===S&&++Et===c&&(tt=C),(jt=J.nextSibling)!==null)break;J=ct,ct=J.parentNode}J=jt}r=B===-1||tt===-1?null:{start:B,end:tt}}else r=null}r=r||{start:0,end:0}}else r=null;for(uh={focusedElem:e,selectionRange:r},qr=!1,a=(a&335544064)===a,Ln=n,n=a?9270:1024;Ln!==null;){if(e=Ln,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&Od(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Wg(e),wc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Od(r),wc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Wg(e),wc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Ln=r):(a&&Zg(e),wc(a))}}ui=null}function wc(e){for(;Ln!==null;){var n=Ln,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=Gs(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Ze(n,n.return,C)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)xh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":xh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=va(c.default,c.update),c!=="none"&&wr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Ln=r;break}Ln=n.return}}function $g(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),r&4&&Zo(5,a);break;case 1:if(ea(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Ze(a,a.return,S)}else{var c=Gs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Ze(a,a.return,S)}}r&64&&Gg(a),r&512&&Ki(a,a.return);break;case 3:if(ea(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{N0(e,n)}catch(S){Ze(a,a.return,S)}}break;case 27:n===null&&r&4&&Xg(a);case 26:case 5:ea(e,a),n===null&&r&4&&Rd(a),r&512&&Ki(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),r&4&&ix(e,a);break;case 13:ea(e,a),r&4&&ax(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=C1.bind(null,a),lM(e,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var f=n!==null&&n.memoizedState!==null||We;n=Dn,c=We,Dn=r,(We=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),zi(e,a,r)):ea(e,a),Dn=n,We=c}break;case 30:ea(e,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ea(e,a)}}function Bd(e,n){for(e=e.child;e!==null;)tx(e,n),e=e.sibling}function tx(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(B){Ze(e,e.return,B)}Hd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,me=!0}catch(B){Ze(e,e.return,B)}break;case 18:try{var C=e.stateNode;n?Wx(C,!0):Wx(e.stateNode,!1)}catch(B){Ze(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&Bd(e,n);break;default:Bd(e,n)}}function Hd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:tx(a,r);break t;case 22:a.memoizedState===null&&Hd(a,r);break t;default:Hd(a,r)}}e=e.sibling}}function ex(e){var n=e.alternate;n!==null&&(e.alternate=null,ex(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&zt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var fn=null,ti=!1;function Pi(e,n,a){for(a=a.child;a!==null;)nx(e,n,a),a=a.sibling}function nx(e,n,a){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(Gt,a)}catch{}switch(a.tag){case 26:We||zn(a,n),Pi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!We&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:We||zn(a,n),Ko(a);var r=fn,c=ti;fs(a.type)&&(fn=a.stateNode,ti=!1),Pi(e,n,a),rv(a.stateNode,a.type,a.memoizedProps),fn=r,ti=c;break;case 5:We||zn(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),r=fn,c=ti,fn=null,Pi(e,n,a),fn=r,ti=c,fn!==null)if(ti)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(a.stateNode),me=!0}catch(f){Ze(a,n,f)}else try{fn.removeChild(a.stateNode),me=!0}catch(f){Ze(a,n,f)}break;case 18:fn!==null&&(ti?(e=fn,Xx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Yr(e)):Xx(fn,a.stateNode));break;case 4:r=fn,c=ti,fn=a.stateNode.containerInfo,ti=!0,Pi(e,n,a),fn=r,ti=c;break;case 0:case 11:case 14:case 15:as(2,a,n),We||as(4,a,n),Pi(e,n,a);break;case 1:We||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&kg(a,n,r)),Pi(e,n,a);break;case 21:Pi(e,n,a);break;case 22:We=(r=We)||a.memoizedState!==null,Pi(e,n,a),We=r;break;case 30:zn(a,n),Pi(e,n,a);break;case 7:We||zn(a,n),Pi(e,n,a);break;default:Pi(e,n,a)}}function ix(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Yr(e)}catch(a){Ze(n,n.return,a)}}}function ax(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Yr(e)}catch(a){Ze(n,n.return,a)}}function g1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Qg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Qg),n;default:throw Error(s(435,e.tag))}}function Nc(e,n){var a=g1(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=R1.bind(null,e,r);r.then(c,c)}})}function qn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=e,C=n,B=C;t:for(;B!==null;){switch(B.tag){case 27:if(fs(B.type)){fn=B.stateNode,ti=!1;break t}break;case 5:fn=B.stateNode,ti=!1;break t;case 3:case 4:fn=B.stateNode.containerInfo,ti=!0;break t}B=B.return}if(fn===null)throw Error(s(160));nx(S,C,f),fn=null,ti=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)sx(n,e,a),n=n.sibling}var Ii=null;function sx(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}qn(n,e,a),Yn(e),c&4&&(as(3,e,e.return),Zo(3,e),as(5,e,e.return));break;case 1:qn(n,e,a),Yn(e),c&512&&(We||r===null||zn(r,r.return)),c&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ii,qn(n,e,a),Yn(e),c&512&&(We||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Dn)e.stateNode=kx(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ot]||r[Tn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Fn(r,n,a),r[Tn]=e,Xt(r),n=r;break t;case"link":if(f=dv("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=dv("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break e}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tn]=e,Xt(r),n=r}e.stateNode=n}else Dn||Eh(f,e.type,e.stateNode);else e.stateNode=fv(f,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||We||n.parentNode.removeChild(n)):c.count--,a===null?Dn||Eh(f,e.type,e.stateNode):fv(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&wd(e,e.memoizedProps,r.memoizedProps);break;case 27:qn(n,e,a),Yn(e),c&512&&(We||r===null||zn(r,r.return)),r!==null&&c&4&&wd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=$i,$i=!1,qn(n,e,a),$i=f,Yn(e),c&512&&(We||r===null||zn(r,r.return)),e.flags&32){n=e.stateNode;try{fr(n,""),me=!0}catch(dt){Ze(e,e.return,dt)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,wd(e,n,r!==null?r.memoizedProps:n)),c&1024&&(zd=!0);break;case 6:if(qn(n,e,a),Yn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,me=!0}catch(dt){Ze(e,e.return,dt)}}break;case 3:if(me=!1,Xc=null,f=Ii,Ii=rl(n.containerInfo),qn(n,e,a),Ii=f,Yn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(dt){Ze(e,e.return,dt)}zd&&(zd=!1,rx(e)),me=!1;break;case 4:c=$i,$i=Dn,r=As(),f=Ii,Ii=rl(e.stateNode.containerInfo),qn(n,e,a),Yn(e),Ii=f,me&&Jo&&(Rc=!0),me=r,$i=c;break;case 12:qn(n,e,a),Yn(e);break;case 31:qn(n,e,a),Yn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Nc(e,n)));break;case 13:qn(n,e,a),Yn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Uc=gt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Nc(e,n)));break;case 22:f=e.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var C=Dn,B=We,tt=$i;Dn=C||f,$i=tt||f,We=B||S,qn(n,e,a),We=B,$i=tt,Dn=C,Yn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||Dn||We||(n=S||We,a=Dn,r=We,Dn=f||Dn,We=n,ss(e,2),Dn=a,We=r),!f&&$i||Bd(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Nc(e,a))));break;case 19:qn(n,e,a),Yn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Nc(e,n)));break;case 30:c&512&&(We||r===null||zn(r,r.return)),c=As(),f=Jo,S=(a&335544064)===a,C=e.memoizedProps,Jo=S&&va(C.default,C.update)!=="none",qn(n,e,a),Yn(e),S&&r!==null&&me&&(e.flags|=4),Jo=f,me=c;break;case 21:break;case 7:c&512&&(We||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:qn(n,e,a),Yn(e)}}function Yn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(jg(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(Cd(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Ad(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,B=Nd(e);Ec(e,B,C,S);break;case 5:var tt=a.stateNode;a.flags&32&&(fr(tt,""),a.flags&=-33);var dt=Nd(e);Ec(e,dt,tt,S);break;case 3:case 4:var Et=a.stateNode.containerInfo,J=Nd(e);Dd(e,J,Et,S);break;default:throw Error(s(161))}}catch(ct){Ze(e,e.return,ct)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function rx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;rx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qr=!0,n.reset(),qr=!1),e=e.sibling}}function Nr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)ox(n,e),n=n.sibling;else Jg(n)}function ox(e,n){var a=e.alternate;if(a===null)Ld(e,!1);else switch(e.tag){case 3:if(Fd=ta=!1,qg(),Nr(n,e),!ta&&!Rc){if(e=Ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];Yx(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fd=!0}Ji=null;break;case 5:Nr(n,e);break;case 4:r=ta,ta=!1,Nr(n,e),ta&&(Rc=!0),ta=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Ld(e,!1):Nr(n,e));break;case 30:r=ta,c=qg(),ta=!1,Nr(n,e),ta&&(e.flags|=4);var f=e.memoizedProps,S=e.stateNode;n=xa(f,S),S=xa(a.memoizedProps,S);var C=va(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,$n=0,n=Id(e,a,n,S,C,f,!0),$n!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(zr(e,e.memoizedProps.onUpdate),Ji=c):c!==null&&(c.push.apply(c,Ji),Ji=c),ta=(e.flags&32)!==0?!0:r;break;default:Nr(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)$g(e,n.alternate,n),n=n.sibling}function ss(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:as(4,a,a.return),ss(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&kg(a,a.return,c),ss(a,r);break;case 27:(r&2)!==0&&rv(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),ss(a,r);break;case 6:Ko(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||We||c.parentNode.removeChild(c),ss(a,r);break;case 22:a.memoizedState===null&&ss(a,r);break;case 30:zn(a,a.return),ss(a,r);break;case 7:zn(a,a.return);default:ss(a,r)}e=e.sibling}}function zi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,S=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:zi(c,f,a),Zo(4,f);break;case 1:if(zi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(dt){Ze(r,r.return,dt)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var tt=c.shared.hiddenCallbacks;if(tt!==null)for(c.shared.hiddenCallbacks=null,c=0;c<tt.length;c++)w0(tt[c],B)}catch(dt){Ze(r,r.return,dt)}}C&&S&64&&Gg(f),Ki(f,f.return);break;case 27:(a&2)!==0&&Xg(f);case 5:f.tag!==5&&f.tag!==27||Vg(f),zi(c,f,a),C&&r===null&&S&4&&Rd(f),Ki(f,f.return);break;case 6:Vg(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Dn||Eh(rl(B.ownerDocument),f.type,B),zi(c,f,a),C&&r===null&&S&4&&Rd(f),Ki(f,f.return);break;case 12:zi(c,f,a);break;case 31:zi(c,f,a),C&&S&4&&ix(c,f);break;case 13:zi(c,f,a),C&&S&4&&ax(c,f);break;case 22:f.memoizedState===null&&zi(c,f,a),Ki(f,f.return);break;case 30:zi(c,f,a),Ki(f,f.return);break;case 7:Ki(f,f.return);default:zi(c,f,a)}n=n.sibling}}function Gd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Io(a))}function kd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Io(e))}function Ti(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)lx(e,n,a,r),n=n.sibling;else c&&Kg(n)}function lx(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Cc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(e,n,a,r),f&2048&&Zo(9,n);break;case 1:Ti(e,n,a,r);break;case 3:Ti(e,n,a,r),c&&Fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Io(f)));break;case 12:if(f&2048){Ti(e,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,C=S.id,B=S.onPostCommit;typeof B=="function"&&B(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(tt){Ze(n,n.return,tt)}}else Ti(e,n,a,r);break;case 31:Ti(e,n,a,r);break;case 13:Ti(e,n,a,r);break;case 23:break;case 22:S=n.stateNode,C=n.alternate,n.memoizedState!==null?(c&&C!==null&&C.memoizedState===null&&Cc(C),S._visibility&2?Ti(e,n,a,r):Qo(e,n)):(c&&C!==null&&C.memoizedState!==null&&Cc(n),S._visibility&2?Ti(e,n,a,r):(S._visibility|=2,Dr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Gd(C,n);break;case 24:Ti(e,n,a,r),f&2048&&kd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Qi(f.child,!0),Qi(n.child,!0))),Ti(e,n,a,r);break;default:Ti(e,n,a,r)}}function Dr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,C=a,B=r,tt=S.flags;switch(S.tag){case 0:case 11:case 15:Dr(f,S,C,B,c),Zo(8,S);break;case 23:break;case 22:var dt=S.stateNode;S.memoizedState!==null?dt._visibility&2?Dr(f,S,C,B,c):Qo(f,S):(dt._visibility|=2,Dr(f,S,C,B,c)),c&&tt&2048&&Gd(S.alternate,S);break;case 24:Dr(f,S,C,B,c),c&&tt&2048&&kd(S.alternate,S);break;default:Dr(f,S,C,B,c)}n=n.sibling}}function Qo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:Qo(a,r),c&2048&&Gd(r.alternate,r);break;case 24:Qo(a,r),c&2048&&kd(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var ks=8192;function Vs(e,n,a){if(e.subtreeFlags&ks)for(e=e.child;e!==null;)cx(e,n,a),e=e.sibling}function cx(e,n,a){switch(e.tag){case 26:Vs(e,n,a),e.flags&ks&&(e.memoizedState!==null?MM(a,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&gv(a,e)));break;case 5:Vs(e,n,a),e.flags&ks&&(e=e.stateNode,(n&335544128)===n&&gv(a,e));break;case 3:case 4:var r=Ii;Ii=rl(e.stateNode.containerInfo),Vs(e,n,a),Ii=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=ks,ks=16777216,Vs(e,n,a),ks=r):Vs(e,n,a));break;case 30:if((e.flags&ks)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,ui===null&&(ui=new Map),ui.set(r,c)}Vs(e,n,a);break;default:Vs(e,n,a)}}function ux(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function $o(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,dx(r,e)}ux(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)fx(e),e=e.sibling}function fx(e){switch(e.tag){case 0:case 11:case 15:$o(e),e.flags&2048&&as(9,e,e.return);break;case 3:$o(e);break;case 12:$o(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Dc(e)):$o(e);break;default:$o(e)}}function Dc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,dx(r,e)}ux(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:as(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}e=e.sibling}}function dx(e,n){for(;Ln!==null;){var a=Ln;switch(a.tag){case 0:case 11:case 15:as(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Io(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Ln=r;else t:for(a=e;Ln!==null;){r=Ln;var c=r.sibling,f=r.return;if(ex(r),r===a){Ln=null;break t}if(c!==null){c.return=f,Ln=c;break t}Ln=f}}}var x1={getCacheForType:function(e){var n=On(yn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return On(yn).controller.signal}},v1=typeof WeakMap=="function"?WeakMap:Map,je=0,tn=null,Ne=null,Oe=0,Ye=0,fi=null,rs=!1,Lr=!1,Vd=!1,Ca=0,gn=0,os=0,js=0,Lc=0,di=0,Ur=0,tl=null,ei=null,jd=!1,Uc=0,hx=0,Oc=1/0,Pc=null,ls=null,pn=0,Fi=null,Xs=null,na=0,Xd=0,Wd=null,px=null,Or=null,Pr=null,Ir=null,el=0,Ic=null;function hi(){return(je&2)!==0&&Oe!==0?Oe&-Oe:vt.T!==null?nh():Eo()}function mx(){if(di===0)if((Oe&536870912)===0||Ae){var e=Hn;Hn<<=1,(Hn&3932160)===0&&(Hn=262144),di=e}else di=536870912;return e=Pn.current,e!==null&&(e.flags|=32),di}function zr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Zx(xa(e.memoizedProps,a))),Pr===null&&(Pr=[]),Pr.push(n.bind(null,r))}}function ni(e,n,a){(e===tn&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(Fr(e,0),cs(e,Oe,di,!1)),Va(e,a),((je&2)===0||e!==tn)&&(e===tn&&((je&2)===0&&(js|=a),gn===4&&cs(e,Oe,di,!1)),ia(e))}function gx(e,n,a){if((je&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ka(e,n),c=r?S1(e,n):Yd(e,n,!0),f=r;do{if(c===0){Lr&&!r&&cs(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!_1(a)){c=Yd(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var C=e;c=tl;var B=C.current.memoizedState.isDehydrated;if(B&&(Fr(C,S).flags|=256),S=Yd(C,S,!1),S!==2&&S!==6){if(Vd&&!B){C.errorRecoveryDisabledLanes|=f,js|=f,c=4;break t}f=ei,ei=c,f!==null&&(ei===null?ei=f:ei.push.apply(ei,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){Fr(e,0),cs(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cs(r,n,di,!rs);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Uc+300-gt(),10<c)){if(cs(r,n,di,!rs),sr(r,0,!0)!==0)break t;na=n,r.timeoutHandle=hh(xx.bind(null,r,a,ei,Pc,jd,n,di,js,Ur,rs,f,"Throttled",-0,0),c);break t}xx(r,a,ei,Pc,jd,n,di,js,Ur,rs,f,null,-0,0)}}break}while(!0);ia(e)}function xx(e,n,a,r,c,f,S,C,B,tt,dt,Et,J,ct){e.timeoutHandle=-1;var jt=n.subtreeFlags,ee=(f&335544064)===f;if(Et=null,(ee||jt&8192||(jt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ui=null,cx(n,f,Et),ee&&(jt=Et,ee=e.containerInfo,ee=(ee.nodeType===9?ee:ee.ownerDocument).__reactViewTransition,ee!=null&&(jt.count++,jt.waitingForViewTransition=!0,jt=cl.bind(jt),ee.finished.then(jt,jt))),jt=(f&62914560)===f?Uc-gt():(f&4194048)===f?hx-gt():0,jt=bM(Et,jt),jt!==null)){na=f,e.cancelPendingCommit=jt(Tx.bind(null,e,n,f,a,r,c,S,C,B,tt,dt,Et,null,J,ct)),cs(e,f,S,!tt);return}Tx(e,n,f,a,r,c,S,C,B,tt,dt,Et)}function _1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!li(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cs(e,n,a,r){n=yo(e,n),n&=~Lc,n&=~js,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-ce(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&So(e,a,n)}function zc(){return(je&6)===0?(nl(0),!1):!0}function qd(){if(Ne!==null){if(Ye===0)var e=Ne.return;else e=Ne,Sa=Ls=null,ed(e),Er=null,Bo=0,e=Ne;for(;e!==null;)Hg(e.alternate,e),e=e.return;Ne=null}}function Fr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,V1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,qd(),tn=e,Ne=a=_a(e.current,null),Oe=n,Ye=0,fi=null,rs=!1,Lr=ka(e,n),Vd=!1,Ur=di=Lc=js=os=gn=0,ei=tl=null,jd=!1,Ca=yo(e,n),Xl(),a}function vx(e,n){Me=null,vt.H=gc,n===br||n===nc?(n=T0(),Ye=3):n===kf?(n=T0(),Ye=4):Ye=n===gd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Ne===null&&(gn=1,xc(e,Si(n,e.current)))}function _x(){var e=Pn.current;return e===null?!0:(Oe&4194048)===Oe?Gn===null:(Oe&62914560)===Oe||(Oe&536870912)!==0?e===Gn:!1}function yx(){var e=vt.H;return vt.H=gc,e===null?gc:e}function Sx(){var e=vt.A;return vt.A=x1,e}function Fc(){gn=4,rs||(Oe&4194048)!==Oe&&Pn.current!==null||(Lr=!0),(os&134217727)===0&&(js&134217727)===0||tn===null||cs(tn,Oe,di,!1)}function Yd(e,n,a){var r=je;je|=2;var c=yx(),f=Sx();(tn!==e||Oe!==n)&&(Pc=null,Fr(e,n)),n=!1;var S=gn;t:do try{if(Ye!==0&&Ne!==null){var C=Ne,B=fi;switch(Ye){case 8:qd(),S=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var tt=Ye;if(Ye=0,fi=null,Br(e,C,B,tt),a&&Lr){S=0;break t}break;default:tt=Ye,Ye=0,fi=null,Br(e,C,B,tt)}}y1(),S=gn;break}catch(dt){vx(e,dt)}while(!0);return n&&e.shellSuspendCounter++,Sa=Ls=null,je=r,vt.H=c,vt.A=f,Ne===null&&(tn=null,Oe=0,Xl()),S}function y1(){for(;Ne!==null;)Mx(Ne)}function S1(e,n){var a=je;je|=2;var r=yx(),c=Sx();tn!==e||Oe!==n?(Pc=null,Oc=gt()+500,Fr(e,n)):Lr=ka(e,n);t:do try{if(Ye!==0&&Ne!==null){n=Ne;var f=fi;e:switch(Ye){case 1:Ye=0,fi=null,Br(e,n,f,1);break;case 2:case 9:if(b0(f)){Ye=0,fi=null,bx(n);break}n=function(){Ye!==2&&Ye!==9||tn!==e||(Ye=7),ia(e)},f.then(n,n);break t;case 3:Ye=7;break t;case 4:Ye=5;break t;case 7:b0(f)?(Ye=0,fi=null,bx(n)):(Ye=0,fi=null,Br(e,n,f,7));break;case 5:var S=null;switch(Ne.tag){case 26:S=Ne.memoizedState;case 5:case 27:var C=Ne;if(S?pv(S):C.stateNode.complete){Ye=0,fi=null;var B=C.sibling;if(B!==null)Ne=B;else{var tt=C.return;tt!==null?(Ne=tt,Bc(tt)):Ne=null}break e}}Ye=0,fi=null,Br(e,n,f,5);break;case 6:Ye=0,fi=null,Br(e,n,f,6);break;case 8:qd(),gn=6;break t;default:throw Error(s(462))}}M1();break}catch(dt){vx(e,dt)}while(!0);return Sa=Ls=null,vt.H=r,vt.A=c,je=a,Ne!==null?0:(tn=null,Oe=0,Xl(),gn)}function M1(){for(;Ne!==null&&!Pt();)Mx(Ne)}function Mx(e){var n=Fg(e.alternate,e,Ca);e.memoizedProps=e.pendingProps,n===null?Bc(e):Ne=n}function bx(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Dg(a,n,n.pendingProps,n.type,void 0,Oe);break;case 11:n=Dg(a,n,n.pendingProps,n.type.render,n.ref,Oe);break;case 5:ed(n);var r=n;r===Nn&&(Ae?(Jl(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(Jl(r),Ae=!0));default:Hg(a,n),n=Ne=d0(n,Ca),n=Fg(a,n,Ca)}e.memoizedProps=e.pendingProps,n===null?Bc(e):Ne=n}function Br(e,n,a,r){Sa=Ls=null,ed(n),Er=null,Bo=0;var c=n.return;try{if(c1(e,c,n,a,Oe)){gn=1,xc(e,Si(a,e.current)),Ne=null;return}}catch(f){if(c!==null)throw Ne=c,f;gn=1,xc(e,Si(a,e.current)),Ne=null;return}n.flags&32768?(Ae||r===1?e=!0:Lr||(Oe&536870912)!==0?e=!1:(rs=e=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Ex(n,e)):Bc(n)}function Bc(e){var n=e;do{if((n.flags&32768)!==0){Ex(n,rs);return}e=n.return;var a=h1(n.alternate,n,Ca);if(a!==null){Ne=a;return}if(n=n.sibling,n!==null){Ne=n;return}Ne=n=e}while(n!==null);gn===0&&(gn=5)}function Ex(e,n){do{var a=p1(e.alternate,e);if(a!==null){a.flags&=32767,Ne=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=a}while(e!==null);gn=6,Ne=null}function Tx(e,n,a,r,c,f,S,C,B,tt,dt,Et){e.cancelPendingCommit=null;do Hc();while(pn!==0);if((je&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===tn&&(Ne=tn=null,Oe=0),Xs=n,Fi=e,na=a,Wd=c,px=r,b1(e,n,a,S,C,B,Et)}}function b1(e,n,a,r,c,f,S){var C=n.lanes|n.childLanes;if(Xd=C,C|=wf,lr(e,a,C,r,c,f),Pr=null,(a&335544064)===a?(Ir=JS(e),r=10262):(Ir=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,w1(H,function(){return Qd(),null})):(e.callbackNode=null,e.callbackPriority=0),Tc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null,c=wt.p,wt.p=2,f=je,je|=4;try{m1(e,n,a)}finally{je=f,wt.p=c,vt.T=r}}pn=1,Tc?Or=Z1(S,e.containerInfo,Ir,Zd,Kd,T1,Jd,Qd,E1):(Zd(),Kd(),Jd())}function E1(e){if(pn!==0){var n=Fi.onRecoverableError;n(e,{componentStack:null})}}function T1(){pn===3&&(pn=0,ox(Xs,Fi),pn=4)}function Zd(){if(pn===1){pn=0;var e=Fi,n=Xs,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null;var c=wt.p;wt.p=2;var f=je;je|=4;try{Jo=Rc=!1,sx(n,e,a),a=uh;var S=n0(e.containerInfo),C=a.focusedElem,B=a.selectionRange;if(S!==C&&C&&C.ownerDocument&&e0(C.ownerDocument.documentElement,C)){if(B!==null&&Ef(C)){var tt=B.start,dt=B.end;if(dt===void 0&&(dt=tt),"selectionStart"in C)C.selectionStart=tt,C.selectionEnd=Math.min(dt,C.value.length);else{var Et=C.ownerDocument||document,J=Et&&Et.defaultView||window;if(J.getSelection){var ct=J.getSelection(),jt=C.textContent.length,ee=Math.min(B.start,jt),be=B.end===void 0?ee:Math.min(B.end,jt);!ct.extend&&ee>be&&(S=be,be=ee,ee=S);var $=t0(C,ee),X=t0(C,be);if($&&X&&(ct.rangeCount!==1||ct.anchorNode!==$.node||ct.anchorOffset!==$.offset||ct.focusNode!==X.node||ct.focusOffset!==X.offset)){var st=Et.createRange();st.setStart($.node,$.offset),ct.removeAllRanges(),ee>be?(ct.addRange(st),ct.extend(X.node,X.offset)):(st.setEnd(X.node,X.offset),ct.addRange(st))}}}}for(Et=[],ct=C;ct=ct.parentNode;)ct.nodeType===1&&Et.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<Et.length;C++){var Mt=Et[C];Mt.element.scrollLeft=Mt.left,Mt.element.scrollTop=Mt.top}}qr=!!ch,uh=ch=null}finally{je=f,wt.p=c,vt.T=r}}e.current=n,pn=2}}function Kd(){if(pn===2){pn=0;var e=Fi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=vt.T,vt.T=null;var r=wt.p;wt.p=2;var c=je;je|=4;try{$g(e,n.alternate,n)}finally{je=c,wt.p=r,vt.T=a}}pn=3}}function Jd(){if(pn===4||pn===3){pn=0;var e=Or;Or=null,Ht();var n=Fi,a=Xs,r=na,c=px,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?pn=5:(pn=0,Xs=Fi=null,Ax(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ls=null),cr(r),a=a.stateNode,ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(Gt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=vt.T,f=wt.p,wt.p=2,vt.T=null;try{for(var S=n.onRecoverableError,C=0;C<c.length;C++){var B=c[C];S(B.value,{componentStack:B.stack})}}finally{vt.T=a,wt.p=f}}if(c=Pr,S=Ir,Ir=null,c!==null&&(Pr=null,S===null&&(S=[]),e!==null))for(B=0;B<c.length;B++)a=(0,c[B])(S),a!==void 0&&e.finished.finally(a);(na&3)!==0&&Hc(),ia(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Ic?el++:(el=0,Ic=n):(el=0,Ic=null),nl(0)}}function Ax(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Io(n)))}function Hc(){return Or!==null&&(Or.skipTransition(),Or=null),Zd(),Kd(),Jd(),Qd()}function Qd(){if(pn!==5)return!1;var e=Fi,n=Xd;Xd=0;var a=cr(na),r=vt.T,c=wt.p;try{wt.p=32>a?32:a,vt.T=null,a=Wd,Wd=null;var f=Fi,S=na;if(pn=0,Xs=Fi=null,na=0,(je&6)!==0)throw Error(s(331));var C=je;if(je|=4,fx(f.current),lx(f,f.current,S,a),je=C,nl(0,!1),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(Gt,f)}catch{}return!0}finally{wt.p=c,vt.T=r,Ax(e,n)}}function Cx(e,n,a){n=Si(a,n),n=md(e.stateNode,n,2),e=ts(e,n,2),e!==null&&(Va(e,2),ia(e))}function Ze(e,n,a){if(e.tag===3)Cx(e,e,a);else for(;n!==null;){if(n.tag===3){Cx(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ls===null||!ls.has(r))){e=Si(a,e),a=bg(2),r=ts(n,a,2),r!==null&&(Eg(a,r,n,e),Va(r,2),ia(r));break}}n=n.return}}function $d(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new v1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Vd=!0,c.add(a),e=A1.bind(null,e,n,a),n.then(e,e))}function A1(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,tn===e&&(Oe&a)===a&&((gn===4||gn===3&&(Oe&62914560)===Oe&&300>gt()-Uc)&&(je&2)===0?Fr(e,0):Lc|=a,Ur===Oe&&(Ur=0)),ia(e)}function Rx(e,n){n===0&&(n=rr()),e=ws(e,n),e!==null&&(Va(e,n),ia(e))}function C1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Rx(e,a)}function R1(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Rx(e,a)}function w1(e,n){return At(e,n)}var Hr=null,Gr=null,th=!1,Gc=!1,eh=!1,us=0;function ia(e){e!==Gr&&e.next===null&&(Gr===null?Hr=Gr=e:Gr=Gr.next=e),Gc=!0,th||(th=!0,D1())}function nl(e,n){if(!eh&&Gc){eh=!0;do for(var a=!1,r=Hr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,C=r.pingedLanes;f=(1<<31-ce(42|e)+1)-1,f&=c&~(S&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Lx(r,f))}else f=Oe,f=sr(r,r===tn?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ka(r,f)||(a=!0,Lx(r,f));r=r.next}while(a);eh=!1}}function N1(){wx()}function wx(){Gc=th=!1;var e=0;us!==0&&k1()&&(e=us);for(var n=gt(),a=null,r=Hr;r!==null;){var c=r.next,f=Nx(r,n);f===0?(r.next=null,a===null?Hr=c:a.next=c,c===null&&(Gr=a)):(a=r,(e!==0||(f&3)!==0)&&(Gc=!0)),r=c}pn!==0&&pn!==5||nl(e),us!==0&&(us=0)}function Nx(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-ce(f),C=1<<S,B=c[S];B===-1?((C&a)===0||(C&r)!==0)&&(c[S]=pa(C,n)):B<=n&&(e.expiredLanes|=C),f&=~C}if(n=tn,a=Oe,a=sr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ka(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&bt(r),cr(a)){case 2:case 8:a=Qt;break;case 32:a=H;break;case 268435456:a=Rt;break;default:a=H}return r=Dx.bind(null,e),a=At(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&bt(r),e.callbackPriority=2,e.callbackNode=null,2}function Dx(e,n){if(pn!==0&&pn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Hc()&&e.callbackNode!==a)return null;var r=Oe;return r=sr(e,e===tn?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gx(e,r,n),Nx(e,gt()),e.callbackNode!=null&&e.callbackNode===a?Dx.bind(null,e):null)}function Lx(e,n){if(Hc())return null;gx(e,n,!0)}function D1(){j1(function(){(je&6)!==0?At(It,N1):wx()})}function nh(){if(us===0){var e=Ps;e===0&&(e=on,on<<=1,(on&261888)===0&&(on=256)),us=e}return us}function Ux(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:zl(e)}function L1(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Ux((c[Un]||null).action),S=r.submitter;S&&(n=(n=S[Un]||null)?Ux(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var C=new Gl("action","action",null,r,c);e.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(us!==0){var B=new FormData(c,S);ud(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(C.preventDefault(),B=new FormData(c,S),ud(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var ih=0;ih<Rf.length;ih++){var ah=Rf[ih],U1=ah.toLowerCase(),O1=ah[0].toUpperCase()+ah.slice(1);Oi(U1,"on"+O1)}Oi(s0,"onAnimationEnd"),Oi(r0,"onAnimationIteration"),Oi(o0,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(VS,"onTransitionRun"),Oi(jS,"onTransitionStart"),Oi(XS,"onTransitionCancel"),Oi(l0,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),P1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(il));function Ox(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var C=r[S],B=C.instance,tt=C.currentTarget;if(C=C.listener,B!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=tt;try{f(c)}catch(dt){jl(dt)}c.currentTarget=null,f=B}else for(S=0;S<r.length;S++){if(C=r[S],B=C.instance,tt=C.currentTarget,C=C.listener,B!==f&&c.isPropagationStopped())break t;f=C,c.currentTarget=tt;try{f(c)}catch(dt){jl(dt)}c.currentTarget=null,f=B}}}}function De(e,n){var a=n[W];a===void 0&&(a=n[W]=new Set);var r=e+"__bubble";a.has(r)||(Px(n,e,2,!1),a.add(r))}function sh(e,n,a){var r=0;n&&(r|=4),Px(a,e,r,n)}var kc="_reactListening"+Math.random().toString(36).slice(2);function rh(e){if(!e[kc]){e[kc]=!0,ln.forEach(function(a){a!=="selectionchange"&&(P1.has(a)||sh(a,!1,e),sh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[kc]||(n[kc]=!0,sh("selectionchange",!1,n))}}function Px(e,n,a,r){switch(Ev(n)){case 2:var c=CM;break;case 8:c=RM;break;default:c=Ah}a=c.bind(null,n,a,e),c=void 0,!pf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function oh(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var C=r.stateNode.containerInfo;if(C===c)break;if(S===4)for(S=r.return;S!==null;){var B=S.tag;if((B===3||B===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;C!==null;){if(S=Vt(C),S===null)return;if(B=S.tag,B===5||B===6||B===26||B===27){r=f=S;continue t}C=C.parentNode}}r=r.return}Pm(function(){var tt=f,dt=df(a),Et=[];t:{var J=c0.get(e);if(J!==void 0){var ct=Gl,jt=e;switch(e){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":ct=_S;break;case"focusin":jt="focus",ct=vf;break;case"focusout":jt="blur",ct=vf;break;case"beforeblur":case"afterblur":ct=vf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=oS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=ES;break;case s0:case r0:case o0:ct=uS;break;case l0:ct=AS;break;case"scroll":case"scrollend":ct=sS;break;case"wheel":ct=RS;break;case"copy":case"cut":case"paste":ct=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=Hm;break;case"submit":ct=MS;break;case"toggle":case"beforetoggle":ct=NS}var ee=(n&4)!==0,be=!ee&&(e==="scroll"||e==="scrollend"),$=ee?J!==null?J+"Capture":null:J;ee=[];for(var X=tt,st;X!==null;){var Mt=X;if(st=Mt.stateNode,Mt=Mt.tag,Mt!==5&&Mt!==26&&Mt!==27||st===null||$===null||(Mt=To(X,$),Mt!=null&&ee.push(al(X,Mt,st))),be)break;X=X.return}0<ee.length&&(J=new ct(J,jt,null,a,dt),Et.push({event:J,listeners:ee}))}}if((n&7)===0){t:{if(ct=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",ct&&a!==ff&&(jt=a.relatedTarget||a.fromElement)&&(Vt(jt)||jt[D]))break t;(J||ct)&&(jt=dt.window===dt?dt:(ct=dt.ownerDocument)?ct.defaultView||ct.parentWindow:window,J?(ct=a.relatedTarget||a.toElement,J=tt,ct=ct?Vt(ct):null,ct!==null&&(be=u(ct),ee=ct.tag,ct!==be||ee!==5&&ee!==27&&ee!==6)&&(ct=null)):(J=null,ct=tt),J!==ct&&(ee=Fm,Mt="onMouseLeave",$="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(ee=Hm,Mt="onPointerLeave",$="onPointerEnter",X="pointer"),be=J==null?jt:ue(J),st=ct==null?jt:ue(ct),jt=new ee(Mt,X+"leave",J,a,dt),jt.target=be,jt.relatedTarget=st,Mt=null,Vt(dt)===tt&&(ee=new ee($,X+"enter",ct,a,dt),ee.target=st,ee.relatedTarget=be,Mt=ee),be=Mt,ee=J&&ct?w(J,ct,I1):null,J!==null&&Ix(Et,jt,J,ee,!1),ct!==null&&be!==null&&Ix(Et,be,ct,ee,!0)))}t:{if(J=tt?ue(tt):window,ct=J.nodeName&&J.nodeName.toLowerCase(),ct==="select"||ct==="input"&&J.type==="file")var Jt=Ym;else if(Wm(J))if(Zm)Jt=HS;else{Jt=FS;var Pe=zS}else ct=J.nodeName,!ct||ct.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?tt&&uf(tt.elementType)&&(Jt=Ym):Jt=BS;if(Jt&&(Jt=Jt(e,tt))){qm(Et,Jt,a,dt);break t}Pe&&Pe(e,J,tt)}switch(Pe=tt?ue(tt):window,e){case"focusin":(Wm(Pe)||Pe.contentEditable==="true")&&(mr=Pe,Tf=tt,Uo=null);break;case"focusout":Uo=Tf=mr=null;break;case"mousedown":Af=!0;break;case"contextmenu":case"mouseup":case"dragend":Af=!1,i0(Et,a,dt);break;case"selectionchange":if(kS)break;case"keydown":case"keyup":i0(Et,a,dt)}var oe;if(yf)t:{switch(e){case"compositionstart":var de="onCompositionStart";break t;case"compositionend":de="onCompositionEnd";break t;case"compositionupdate":de="onCompositionUpdate";break t}de=void 0}else pr?jm(e,a)&&(de="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(de="onCompositionStart");de&&(Gm&&a.locale!=="ko"&&(pr||de!=="onCompositionStart"?de==="onCompositionEnd"&&pr&&(oe=Im()):(Xa=dt,mf="value"in Xa?Xa.value:Xa.textContent,pr=!0)),Pe=Vc(tt,de),0<Pe.length&&(de=new Bm(de,e,null,a,dt),Et.push({event:de,listeners:Pe}),oe?de.data=oe:(oe=Xm(a),oe!==null&&(de.data=oe)))),(oe=LS?US(e,a):OS(e,a))&&(de=Vc(tt,"onBeforeInput"),0<de.length&&(Pe=new Bm("onBeforeInput","beforeinput",null,a,dt),Et.push({event:Pe,listeners:de}),Pe.data=oe)),L1(Et,e,tt,a,dt)}Ox(Et,n)})}function al(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Vc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=To(e,a),c!=null&&r.unshift(al(e,c,f)),c=To(e,n),c!=null&&r.push(al(e,c,f))),e.tag===3)return r;e=e.return}return[]}function I1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ix(e,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var C=a,B=C.alternate,tt=C.stateNode;if(C=C.tag,B!==null&&B===r)break;C!==5&&C!==26&&C!==27||tt===null||(B=tt,c?(tt=To(a,f),tt!=null&&S.unshift(al(a,tt,B))):c||(tt=To(a,f),tt!=null&&S.push(al(a,tt,B)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var z1=/\r\n?/g,F1=/\u0000|\uFFFD/g;function zx(e){return(typeof e=="string"?e:""+e).replace(z1,`
`).replace(F1,"")}function Fx(e,n){return n=zx(n),zx(e)===n}function Ke(e,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||fr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&fr(e,""+r);else return;break;case"className":vi(e,"class",r);break;case"tabIndex":vi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(e,a,r);break;case"style":Um(e,r,f);return;case"data":if(n!=="object"){vi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=zl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ke(e,n,"name",c.name,c,null),Ke(e,n,"formEncType",c.formEncType,c,null),Ke(e,n,"formMethod",c.formMethod,c,null),Ke(e,n,"formTarget",c.formTarget,c,null)):(Ke(e,n,"encType",c.encType,c,null),Ke(e,n,"method",c.method,c,null),Ke(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=zl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=qi);return;case"onScroll":r!=null&&De("scroll",e);return;case"onScrollEnd":r!=null&&De("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=zl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":De("beforetoggle",e),De("toggle",e),ri(e,"popover",r);break;case"xlinkActuate":ye(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ye(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ye(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ye(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ye(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ye(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ye(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ye(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ye(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ri(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=iS.get(a)||a,ri(e,a,r);else return}me=!0}function lh(e,n,a,r,c,f){switch(a){case"style":Um(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")fr(e,r);else if(typeof r=="number"||typeof r=="bigint")fr(e,""+r);else return;break;case"onScroll":r!=null&&De("scroll",e);return;case"onScrollEnd":r!=null&&De("scrollend",e);return;case"onClick":r!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,c);break t}me=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ri(e,a,r)}return}me=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ke(e,n,f,S,a,null)}}c&&Ke(e,n,"srcSet",a.srcSet,a,null),r&&Ke(e,n,"src",a.src,a,null);return;case"input":De("invalid",e);var C=f=S=c=null,B=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var dt=a[r];if(dt!=null)switch(r){case"name":c=dt;break;case"type":S=dt;break;case"checked":B=dt;break;case"defaultChecked":tt=dt;break;case"value":f=dt;break;case"defaultValue":C=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:Ke(e,n,r,dt,a,null)}}wm(e,f,C,B,tt,S,c,!1);return;case"select":De("invalid",e),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(C=a[c],C!=null))switch(c){case"value":f=C;break;case"defaultValue":S=C;break;case"multiple":r=C;default:Ke(e,n,c,C,a,null)}n=f,a=S,e.multiple=!!r,n!=null?ur(e,!!r,n,!1):a!=null&&ur(e,!!r,a,!0);return;case"textarea":De("invalid",e),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(C=a[S],C!=null))switch(S){case"value":r=C;break;case"defaultValue":c=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:Ke(e,n,S,C,a,null)}Dm(e,r,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ke(e,n,B,r,a,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(r=0;r<il.length;r++)De(il[r],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ke(e,n,tt,r,a,null)}return;default:if(uf(n)){for(dt in a)a.hasOwnProperty(dt)&&(r=a[dt],r!==void 0&&lh(e,n,dt,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&Ke(e,n,C,r,a,null))}var B1={};function H1(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,C=null,B=null,tt=null,dt=null;for(ct in a){var Et=a[ct];if(a.hasOwnProperty(ct)&&Et!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":B=Et;default:r.hasOwnProperty(ct)||Ke(e,n,ct,null,r,Et)}}for(var J in r){var ct=r[J];if(Et=a[J],r.hasOwnProperty(J)&&(ct!=null||Et!=null))switch(J){case"type":ct!==Et&&(me=!0),f=ct;break;case"name":ct!==Et&&(me=!0),c=ct;break;case"checked":ct!==Et&&(me=!0),tt=ct;break;case"defaultChecked":ct!==Et&&(me=!0),dt=ct;break;case"value":ct!==Et&&(me=!0),S=ct;break;case"defaultValue":ct!==Et&&(me=!0),C=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:ct!==Et&&Ke(e,n,J,ct,r,Et)}}lf(e,S,C,B,tt,dt,f,c);return;case"select":ct=S=C=J=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":ct=B;default:r.hasOwnProperty(f)||Ke(e,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(me=!0),J=f;break;case"defaultValue":f!==B&&(me=!0),C=f;break;case"multiple":f!==B&&(me=!0),S=f;default:f!==B&&Ke(e,n,c,f,r,B)}n=C,a=S,r=ct,J!=null?ur(e,!!a,J,!1):!!r!=!!a&&(n!=null?ur(e,!!a,n,!0):ur(e,!!a,a?[]:"",!1));return;case"textarea":ct=J=null;for(C in a)if(c=a[C],a.hasOwnProperty(C)&&c!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ke(e,n,C,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(me=!0),J=c;break;case"defaultValue":c!==f&&(me=!0),ct=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ke(e,n,S,c,r,f)}Nm(e,J,ct);return;case"option":for(var jt in a)if(J=a[jt],a.hasOwnProperty(jt)&&J!=null&&!r.hasOwnProperty(jt))switch(jt){case"selected":e.selected=!1;break;default:Ke(e,n,jt,null,r,J)}for(B in r)if(J=r[B],ct=a[B],r.hasOwnProperty(B)&&J!==ct&&(J!=null||ct!=null))switch(B){case"selected":J!==ct&&(me=!0),e.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:Ke(e,n,B,J,r,ct)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in a)J=a[ee],a.hasOwnProperty(ee)&&J!=null&&!r.hasOwnProperty(ee)&&Ke(e,n,ee,null,r,J);for(tt in r)if(J=r[tt],ct=a[tt],r.hasOwnProperty(tt)&&J!==ct&&(J!=null||ct!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:Ke(e,n,tt,J,r,ct)}return;default:if(uf(n)){for(var be in a)J=a[be],a.hasOwnProperty(be)&&J!==void 0&&!r.hasOwnProperty(be)&&lh(e,n,be,void 0,r,J);for(dt in r)J=r[dt],ct=a[dt],!r.hasOwnProperty(dt)||J===ct||J===void 0&&ct===void 0||lh(e,n,dt,J,r,ct);return}}for(var $ in a)J=a[$],a.hasOwnProperty($)&&J!=null&&!r.hasOwnProperty($)&&Ke(e,n,$,null,r,J);for(Et in r)J=r[Et],ct=a[Et],!r.hasOwnProperty(Et)||J===ct||J==null&&ct==null||Ke(e,n,Et,J,r,ct)}function Bx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function G1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,C=c.duration;if(f&&C&&Bx(S)){for(S=0,C=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],tt=B.startTime;if(tt>C)break;var dt=B.transferSize,Et=B.initiatorType;dt&&Bx(Et)&&(B=B.responseEnd,S+=dt*(B<C?1:(C-tt)/(B-tt)))}if(--r,n+=8*(f+S)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ch=null,uh=null;function sl(e){return e.nodeType===9?e:e.ownerDocument}function Hx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Gx(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function kx(e,n,a,r){return a=sl(a).createElement(e),a[Tn]=r,a[Un]=n,Fn(a,e,n),Xt(a),a}function fh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dh=null;function k1(){var e=window.event;return e&&e.type==="popstate"?e===dh?!1:(dh=e,!0):(dh=null,!1)}var hh=typeof setTimeout=="function"?setTimeout:void 0,V1=typeof clearTimeout=="function"?clearTimeout:void 0,Vx=typeof Promise=="function"?Promise:void 0,jx=typeof requestAnimationFrame=="function"?requestAnimationFrame:hh,j1=typeof queueMicrotask=="function"?queueMicrotask:typeof Vx<"u"?function(e){return Vx.resolve(null).then(e).catch(X1)}:hh;function X1(e){setTimeout(function(){throw e})}function fs(e){return e==="head"}function Xx(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Yr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Sh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Sh(a);for(var f=a.firstChild;f;){var S=f.nextSibling,C=f.nodeName;f[Ot]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&Sh(e.ownerDocument.body);a=c}while(a);Yr(n)}function Wx(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function qx(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Yx(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function W1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function ph(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return W1(n,a,e)}function q1(e){return e.documentElement.clientHeight}function Y1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Z1(e,n,a,r,c,f,S,C,B){var tt=n.nodeType===9?n:n.ownerDocument;try{var dt=tt.startViewTransition({update:function(){var J=tt.defaultView,ct=J.navigation&&J.navigation.transition,jt=tt.fonts.status;r();var ee=[];if(jt==="loaded"&&(q1(tt),tt.fonts.status==="loading"&&ee.push(tt.fonts.ready)),jt=ee.length,e!==null)for(var be=e.suspenseyImages,$=0,X=0;X<be.length;X++){var st=be[X];if(!st.complete){var Mt=st.getBoundingClientRect();if(0<Mt.bottom&&0<Mt.right&&Mt.top<J.innerHeight&&Mt.left<J.innerWidth){if($+=mv(st),$>Wc){ee.length=jt;break}st=new Promise(Y1.bind(st)),ee.push(st)}}}if(0<ee.length)return J=Promise.race([Promise.all(ee),new Promise(function(Jt){return setTimeout(Jt,500)})]).then(c,c),(ct?Promise.allSettled([ct.finished,J]):J).then(f,f);if(c(),ct)return ct.finished.then(f,f);f()},types:a});tt.__reactViewTransition=dt;var Et=[];return dt.ready.then(function(){for(var J=tt.documentElement.getAnimations({subtree:!0}),ct=0;ct<J.length;ct++){var jt=J[ct],ee=jt.effect,be=ee.pseudoElement;if(be!=null&&be.startsWith("::view-transition")){Et.push(jt),jt=ee.getKeyframes();for(var $=be=void 0,X=!0,st=0;st<jt.length;st++){var Mt=jt[st],Jt=Mt.width;if(be===void 0)be=Jt;else if(be!==Jt){X=!1;break}if(Jt=Mt.height,$===void 0)$=Jt;else if($!==Jt){X=!1;break}delete Mt.width,delete Mt.height,Mt.transform==="none"&&delete Mt.transform}X&&be!==void 0&&$!==void 0&&(ee.setKeyframes(jt),X=getComputedStyle(ee.target,ee.pseudoElement),X.width!==be||X.height!==$)&&(X=jt[0],X.width=be,X.height=$,X=jt[jt.length-1],X.width=be,X.height=$,ee.setKeyframes(jt))}}S()},function(J){tt.__reactViewTransition===dt&&(tt.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&B(J)}finally{r(),c(),S()}}),dt.finished.finally(function(){for(var J=0;J<Et.length;J++)Et[J].cancel();tt.__reactViewTransition===dt&&(tt.__reactViewTransition=null),C()}),dt}catch{return r(),c(),S(),null}}function Ws(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ws.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ws.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[c])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Zx(e){return{name:e,group:new Ws("group",e),imagePair:new Ws("image-pair",e),old:new Ws("old",e),new:new Ws("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Jx(f,e,n,a)===-1){var S=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(B){S.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=S.removeEventListener.bind(S,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=kr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:c}),x(this._fragmentFiber.child,!1,K1,e,C,r)}this._eventListeners=f}};function K1(e,n,a,r){return M(e).addEventListener(n,a,r),!1}pi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Jx(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=kr(c.optionsOrUseCapture),x(this._fragmentFiber.child,!1,J1,e,a,c),r.splice(n,1),f!==null&&f()}};function J1(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function kr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Kx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Jx(e,n,a,r){if(e.length===0)return-1;r=Kx(r);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&Kx(f.optionsOrUseCapture)===r)return c}return-1}pi.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,kr(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,kr(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},pi.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Qx,e,void 0,void 0)};function Qx(e,n){return e.tag===6?!1:(e=M(e),cM(e,n))}pi.prototype.focusLast=function(e){var n=[];x(this._fragmentFiber.child,!0,mh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Qx(n[a],e);a--);};function mh(e,n){return n.push(e),!1}pi.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=M(e),e=sl(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,Q1,e,void 0,void 0))};function Q1(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,$1,e,void 0,void 0)};function $1(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),x(this._fragmentFiber.child,!1,tM,e,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var r=Bi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Bi[n++]=r}Bi.length=n}};function tM(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Bi=[],gh=!1;function eM(e,n,a){Bi.push({fragmentInstance:e,observer:n,instance:a}),gh||(gh=!0,uM(function(){gh=!1;var r=Bi;Bi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,nM,e,void 0,void 0),e};function nM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},pi.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];x(this._fragmentFiber.child,!1,mh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(e),C=c.compareDocumentPosition(e),B=S&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&c===e||B||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||iM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function iM(e,n,a,r,c){var f=Vt(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=w(a,f,z),n===null?n=!1:(x(n,!0,I,f,a),f=b,b=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=w(r,f,z),n===null?n=!1:(x(n,!0,L,f,r),f=b,O=b=null,n=f!==null)),n):!1}function $x(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];x(this._fragmentFiber.child,!1,mh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),$x(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),$x(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function aM(e,n){return e=M(e),tv(e,n),!1}function tv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function ev(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,C=0;C<Bi.length;C++){var B=Bi[C];(B.fragmentInstance!==n||B.observer!==f||B.instance!==e)&&(Bi[S++]=B)}Bi.length=S,f.observe(e)}),tv(e,n))}function sM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?eM(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function xh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":xh(a),zt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function rM(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ot])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function oM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ai(e.nextSibling),e===null))return null;return e}function nv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function vh(e){return e.data==="$?"||e.data==="$~"}function _h(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function lM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ai(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var yh=null;function iv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function av(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function cM(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function uM(e){jx(function(){jx(function(n){return e(n)})})}function sv(e,n,a){switch(n=sl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function rv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Ke(e,n,r,null,B1,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),zt(e)}function Sh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);zt(e)}var Ci=new Map,ov=new Set;function rl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=wt.d;wt.d={f:fM,r:dM,D:hM,C:pM,L:mM,m:gM,X:vM,S:xM,M:_M};function fM(){var e=Ra.f(),n=zc();return e||n}function dM(e){var n=ae(e);n!==null&&n.tag===5&&n.type==="form"?cg(n):Ra.r(e)}var Vr=typeof document>"u"?null:document;function lv(e,n,a){var r=Vr;if(r&&typeof n=="string"&&n){var c=_i(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),ov.has(c)||(ov.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Fn(n,"link",e),Xt(n),r.head.appendChild(n)))}}function hM(e){Ra.D(e),lv("dns-prefetch",e,null)}function pM(e,n){Ra.C(e,n),lv("preconnect",e,n)}function mM(e,n,a){Ra.L(e,n,a);var r=Vr;if(r&&e&&n){var c='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+_i(a.imageSizes)+'"]')):c+='[href="'+_i(e)+'"]';var f=c;switch(n){case"style":f=jr(e);break;case"script":f=Xr(e)}if(!(Ci.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ci.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(ol(f))||n==="script"&&r.querySelector(ll(f))))){var S=r.createElement("link");Fn(S,"link",e),n==="style"&&(S[Kt]=!0,S.onload=S.onerror=function(){Ee(S)}),Xt(S),r.head.appendChild(S)}}}function gM(e,n){Ra.m(e,n);var a=Vr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Xr(e)}if(!Ci.has(f)&&(e=y({rel:"modulepreload",href:e},n),Ci.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ll(f)))return}r=a.createElement("link"),Fn(r,"link",e),Xt(r),a.head.appendChild(r)}}}function xM(e,n,a){Ra.S(e,n,a);var r=Vr;if(r&&e){var c=_e(r).hoistableStyles,f=jr(e);n=n||"default";var S=c.get(f);if(!S){var C={loading:0,preload:null};if(S=r.querySelector(ol(f)))C.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ci.get(f))&&Mh(e,a);var B=S=r.createElement("link");Xt(B),Fn(B,"link",e),B._p=new Promise(function(tt,dt){B.onload=tt,B.onerror=dt}),B.addEventListener("load",function(){C.loading|=1}),B.addEventListener("error",function(){C.loading|=2}),C.loading|=4,jc(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:C},c.set(f,S)}}}function vM(e,n){Ra.X(e,n);var a=Vr;if(a&&e){var r=_e(a).hoistableScripts,c=Xr(e),f=r.get(c);f||(f=a.querySelector(ll(c)),f||(e=y({src:e,async:!0},n),(n=Ci.get(c))&&bh(e,n),f=a.createElement("script"),Xt(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function _M(e,n){Ra.M(e,n);var a=Vr;if(a&&e){var r=_e(a).hoistableScripts,c=Xr(e),f=r.get(c);f||(f=a.querySelector(ll(c)),f||(e=y({src:e,async:!0,type:"module"},n),(n=Ci.get(c))&&bh(e,n),f=a.createElement("script"),Xt(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function cv(e,n,a,r){var c=(c=Ge.current)?rl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=jr(a.href),n=_e(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=jr(a.href);var f=_e(c).hoistableStyles,S=f.get(e);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=c.querySelector(ol(e)))?f._p||(S.instance=f,S.state.loading=5):(f=Ci.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(e,f)),yM(c,e,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xr(a),n=_e(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function jr(e){return'href="'+_i(e)+'"'}function ol(e){return'link[rel="stylesheet"]['+e+"]"}function uv(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function yM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Kt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Kt]=!0,n.onload=n.onerror=Ee.bind(null,n),Fn(n,"link",a),Xt(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Xr(e){return'[src="'+_i(e)+'"]'}function ll(e){return"script[async]"+e}function fv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,Xt(r),r;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Xt(r),Fn(r,"style",c),jc(r,a.precedence,e),n.instance=r;case"stylesheet":c=jr(a.href);var f=e.querySelector(ol(c));if(f)return n.state.loading|=4,n.instance=f,Xt(f),f;r=uv(a),(c=Ci.get(c))&&Mh(r,c),f=(e.ownerDocument||e).createElement("link"),Xt(f);var S=f;return S._p=new Promise(function(C,B){S.onload=C,S.onerror=B}),Fn(f,"link",r),n.state.loading|=4,jc(f,a.precedence,e),n.instance=f;case"script":return f=Xr(a.src),(c=e.querySelector(ll(f)))?(n.instance=c,Xt(c),c):(r=a,(c=Ci.get(f))&&(r=y({},a),bh(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Xt(c),Fn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,jc(r,a.precedence,e));return n.instance}function jc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var C=r[S];if(C.dataset.precedence===n)f=C;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Mh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function bh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Xc=null;function dv(e,n,a){if(Xc===null){var r=new Map,c=Xc=new Map;c.set(a,r)}else c=Xc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Ot]||f[Tn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var C=r.get(S);C?C.push(f):r.set(S,[f])}}return r}function Eh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function SM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function hv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function pv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function mv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=mv(n),e.suspenseyImages.push(n)),e=EM.bind(e),n.decode().then(e,e))}function MM(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=jr(r.href),f=n.querySelector(ol(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=cl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Xt(f);return}f=n.ownerDocument||n,r=uv(r),(c=Ci.get(c))&&Mh(r,c),f=f.createElement("link"),Xt(f);var S=f;S._p=new Promise(function(C,B){S.onload=C,S.onerror=B}),Fn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wc=0;function bM(e,n){return e.stylesheets&&e.count===0&&Yc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Yc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Wc===0&&(Wc=62500*G1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Yc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Wc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function xv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Yc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function cl(){this.count--,xv(this)}function EM(){this.imgCount--,xv(this)}var qc=null;function Yc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,qc=new Map,n.forEach(TM,e),qc=null,cl.call(e))}function TM(e,n){if(!(n.state.loading&4)){var a=qc.get(e);if(a)var r=a.get(null);else{a=new Map,qc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=cl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Wr={$$typeof:et,Provider:null,Consumer:null,_currentValue:mt,_currentValue2:mt,_threadCount:0};function AM(e,n,a,r,c,f,S,C,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=or(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=or(0),this.hiddenUpdates=or(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function vv(e,n,a,r,c,f,S,C,B,tt,dt,Et){return e=new AM(e,n,a,S,B,tt,dt,Et,C),n=1,f===!0&&(n|=24),f=Qn(3,null,null,n),e.current=f,f.stateNode=e,n=Bf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Vf(f),e}function _v(e){return e?(e=vr,e):vr}function yv(e,n,a,r,c,f){c=_v(c),r.context===null?r.context=c:r.pendingContext=c,r=$a(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ts(e,r,n),a!==null&&(ni(a,e,n),Ho(a,e,n))}function Sv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Th(e,n){Sv(e,n),(e=e.alternate)&&Sv(e,n)}function Mv(e){if(e.tag===13||e.tag===31){var n=ws(e,67108864);n!==null&&ni(n,e,67108864),Th(e,67108864)}}function bv(e){if(e.tag===13||e.tag===31){var n=hi();n=bo(n);var a=ws(e,n);a!==null&&ni(a,e,n),Th(e,n)}}var qr=!0;function CM(e,n,a,r){var c=vt.T;vt.T=null;var f=wt.p;try{wt.p=2,Ah(e,n,a,r)}finally{wt.p=f,vt.T=c}}function RM(e,n,a,r){var c=vt.T;vt.T=null;var f=wt.p;try{wt.p=8,Ah(e,n,a,r)}finally{wt.p=f,vt.T=c}}function Ah(e,n,a,r){if(qr){var c=Ch(r);if(c===null)oh(e,n,r,Zc,a),Tv(e,r);else if(NM(c,e,n,a,r))r.stopPropagation();else if(Tv(e,r),n&4&&-1<wM.indexOf(e)){for(;c!==null;){var f=ae(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Li(f.pendingLanes);if(S!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;S;){var B=1<<31-ce(S);C.entanglements[1]|=B,S&=~B}ia(f),(je&6)===0&&(Oc=gt()+500,nl(0))}}break;case 31:case 13:C=ws(f,2),C!==null&&ni(C,f,2),zc(),Th(f,2)}if(f=Ch(r),f===null&&oh(e,n,r,Zc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else oh(e,n,r,null,a)}}function Ch(e){return e=df(e),Rh(e)}var Zc=null;function Rh(e){if(Zc=null,e=Vt(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Zc=e,null}function Ev(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yt()){case It:return 2;case Qt:return 8;case H:case _t:return 32;case Rt:return 268435456;default:return 32}default:return 32}}var wh=!1,ds=null,hs=null,ps=null,ul=new Map,fl=new Map,ms=[],wM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Tv(e,n){switch(e){case"focusin":case"focusout":ds=null;break;case"dragenter":case"dragleave":hs=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(n.pointerId)}}function dl(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=ae(n),n!==null&&Mv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function NM(e,n,a,r,c){switch(n){case"focusin":return ds=dl(ds,e,n,a,r,c),!0;case"dragenter":return hs=dl(hs,e,n,a,r,c),!0;case"mouseover":return ps=dl(ps,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return ul.set(f,dl(ul.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,fl.set(f,dl(fl.get(f)||null,e,n,a,r,c)),!0}return!1}function Av(e){var n=Vt(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Pl(e.priority,function(){bv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Pl(e.priority,function(){bv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Ch(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);ff=r,a.target.dispatchEvent(r),ff=null}else return n=ae(a),n!==null&&Mv(n),e.blockedOn=a,!1;n.shift()}return!0}function Cv(e,n,a){Kc(e)&&a.delete(n)}function DM(){wh=!1,ds!==null&&Kc(ds)&&(ds=null),hs!==null&&Kc(hs)&&(hs=null),ps!==null&&Kc(ps)&&(ps=null),ul.forEach(Cv),fl.forEach(Cv)}function Jc(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DM)))}var Qc=null;function Rv(e){Qc!==e&&(Qc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===e&&(Qc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Rh(r||a)===null)continue;break}var f=ae(a);f!==null&&(e.splice(n,3),n-=3,ud(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Yr(e){function n(B){return Jc(B,e)}ds!==null&&Jc(ds,e),hs!==null&&Jc(hs,e),ps!==null&&Jc(ps,e),ul.forEach(n),fl.forEach(n);for(var a=0;a<ms.length;a++){var r=ms[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<ms.length&&(a=ms[0],a.blockedOn===null);)Av(a),a.blockedOn===null&&ms.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[Un]||null;if(typeof f=="function")S||Rv(a);else if(S){var C=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[Un]||null)C=S.formAction;else if(Rh(c)!==null)continue}else C=S.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),Rv(a)}}}function wv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Nh(e){this._internalRoot=e}$c.prototype.render=Nh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=hi();yv(a,r,e,n,null,null)},$c.prototype.unmount=Nh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;yv(e.current,2,null,e,null,null),zc(),n[D]=null}};function $c(e){this._internalRoot=e}$c.prototype.unstable_scheduleHydration=function(e){if(e){var n=Eo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ms.length&&n!==0&&n<ms[a].priority;a++);ms.splice(a,0,e),a===0&&Av(e)}};var Nv=t.version;if(Nv!=="19.3.1")throw Error(s(527,Nv,"19.3.1"));wt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var LM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:vt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Gt=tu.inject(LM),ne=tu}catch{}}return pl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=_g,f=yg,S=Sg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=vv(e,1,!1,null,null,a,r,null,c,f,S,wv),e[D]=n.current,rh(e),new Nh(n)},pl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=_g,S=yg,C=Sg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=vv(e,1,!0,n,a??null,r,c,B,f,S,C,wv),n.context=_v(null),a=n.current,r=hi(),r=bo(r),c=$a(r),c.callback=null,ts(a,c,r),a=r,n.current.lanes=a,Va(n,a),ia(n),e[D]=n.current,rh(e),new $c(n)},pl.version="19.3.1",pl}var Hv;function kM(){if(Hv)return Uh.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Uh.exports=GM(),Uh.exports}var VM=kM();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),K_=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var XM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=se.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},p)=>se.createElement("svg",{ref:p,...XM,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:K_("lucide",l),...h},[...d.map(([g,v])=>se.createElement(g,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=(o,t)=>{const i=se.forwardRef(({className:s,...l},u)=>se.createElement(WM,{ref:u,iconNode:t,className:K_(`lucide-${jM(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ie("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=Ie("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=Ie("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=Ie("CameraOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16",key:"qmtpty"}],["path",{d:"M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5",key:"1ufyfc"}],["path",{d:"M14.121 15.121A3 3 0 1 1 9.88 10.88",key:"11zox6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=Ie("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=Ie("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=Ie("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qs=Ie("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ie("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=Ie("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=Ie("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rl=Ie("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=Ie("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=Ie("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Ie("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=Ie("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=Ie("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=Ie("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=Ie("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=Ie("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=Ie("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=Ie("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=Ie("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=Ie("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=Ie("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=Ie("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=Ie("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=Ie("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=Ie("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=Ie("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=Ie("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=Ie("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=Ie("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=Ie("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=Ie("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=Ie("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),Pu=[{id:"nominal",label:"Nominal Latch",shortTag:"PASS",description:"Clean synchronous register-to-register path with healthy setup and hold margins.",params:{tClk:10,tComb:4.2,tC2q:.8,tSkew:.2,tSetup:.6,tHold:.4,topology:"single_ff",tJitter:.15,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"setup_fail",label:"Overclock Setup Fail",shortTag:"SETUP",description:"High clock frequency + deep combinational logic causes data to arrive inside the setup window.",params:{tClk:4,tComb:3.8,tC2q:.8,tSkew:-.3,tSetup:.7,tHold:.4,topology:"single_ff",tJitter:.2,ocvDeratePct:6,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"hold_fail",label:"Fast-Path Hold Fail",shortTag:"HOLD",description:"Short combinational path with positive capture clock skew violates hold time at t=0.",params:{tClk:10,tComb:.2,tC2q:.4,tSkew:1.4,tSetup:.6,tHold:.7,topology:"single_ff",tJitter:.15,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!1}},{id:"mcp_2",label:"Multi-Cycle Path (MCP=2)",shortTag:"MCP×2",description:"Slow 12.5 ns datapath intentionally given 2 clock cycles (N=2) to settle cleanly.",params:{tClk:8,tComb:12.2,tC2q:.9,tSkew:.1,tSetup:.7,tHold:.4,topology:"single_ff",tJitter:.2,ocvDeratePct:5,mcp:2,tauPs:45,isAsyncDomain:!1}},{id:"async_cdc",label:"Async CDC Metastability",shortTag:"CDC",description:"Unsynchronized single-FF crossing between asynchronous clocks causes catastrophic metastability.",params:{tClk:6,tComb:1.4,tC2q:.7,tSkew:2.3,tSetup:.8,tHold:.6,topology:"single_ff",tJitter:.35,ocvDeratePct:8,mcp:1,tauPs:110,isAsyncDomain:!0}},{id:"two_ff_mtbf",label:"2-FF Sync + MTBF Fix",shortTag:"MTBF",description:"Dual-flop synchronizer provides a full resolution cycle Tr, boosting MTBF to >10^9 years.",params:{tClk:8,tComb:1,tC2q:.6,tSkew:0,tSetup:.5,tHold:.4,topology:"two_ff_sync",tJitter:.2,ocvDeratePct:5,mcp:1,tauPs:45,isAsyncDomain:!0}}];function xb(o){if(!Number.isFinite(o)||o>1e24)return"> 10¹⁶ yrs";if(o<.001)return`${(o*1e6).toFixed(1)} µs`;if(o<1)return`${(o*1e3).toFixed(1)} ms`;if(o<60)return`${o.toFixed(2)} s`;if(o<3600)return`${(o/60).toFixed(1)} min`;if(o<86400)return`${(o/3600).toFixed(1)} hrs`;const t=o/(86400*365.25);if(t<1e3)return`${t.toFixed(1)} yrs`;const i=Math.floor(Math.log10(t));return`${(t/Math.pow(10,i)).toFixed(1)} × 10^${i} yrs`}function vb(o,t){const i=t==="senior"?o.ocvDeratePct/100:0,s=t==="senior"?o.tJitter:0,l=t==="senior"?o.mcp:Math.max(1,o.mcp),u=1e3/o.tClk,d=o.tC2q+o.tComb,h=d*(1+i),p=l*o.tClk+o.tSkew,g=p-o.tSetup-s,v=g-h,x=v>=0,_=d*(1-i),E=o.tSkew,T=E+o.tHold+s,A=_-T,M=A>=0,b=1/(o.tClk*1e-9),O=b*.25,I=Math.max(.08,(o.tSetup+o.tHold)*.18)*1e-9,L=o.tauPs*1e-12,z=o.topology!=="single_ff",w=z?Math.max(.15,o.tClk-o.tC2q-o.tSetup-s):Math.max(.05,Math.min(.45,Math.max(0,v)*.25)),y=Math.min(60,w*1e-9/L),N=Math.exp(y)/(b*O*I),k=xb(N),F=N>=86400*365.25*100,Y=o.isAsyncDomain&&!z,Q=x&&M&&!Y,V=!Q||o.isAsyncDomain&&!F;let it="none";return Y?it="cdc_boundary":x?M||(it="clock_skew"):it="logic_cloud",{freqMhz:u,derateFactor:i,effectiveJitter:s,effectiveMcp:l,maxArrivalNs:h,captureEdgeSetupNs:p,requiredSetupNs:g,setupSlackNs:v,setupMet:x,minArrivalNs:_,captureEdgeHoldNs:E,requiredHoldNs:T,holdSlackNs:A,holdMet:M,timingMet:Q,metastableRisk:V,offendingSegment:it,resolutionTimeNs:w,mtbfSeconds:N,mtbfFormatted:k,mtbfSafe:F,apertureStartNs:p-o.tSetup-s,apertureEndNs:p+o.tHold+s,holdApertureStartNs:E-o.tSetup-s,holdApertureEndNs:E+o.tHold+s}}function _b(o,t,i){const s=["# ============================================================","# ChronoGate Signoff Constraints (.sdc)",`# Target Frequency: ${t.freqMhz.toFixed(1)} MHz (Period: ${o.tClk.toFixed(2)} ns)`,"# ============================================================","",`create_clock -name clk_launch -period ${o.tClk.toFixed(3)} [get_ports clk_launch]`];if(o.isAsyncDomain?(s.push(`create_clock -name clk_capture -period ${(o.tClk*1.13).toFixed(3)} [get_ports clk_capture]`),s.push("set_clock_groups -asynchronous -group {clk_launch} -group {clk_capture}")):s.push(`create_clock -name clk_capture -period ${o.tClk.toFixed(3)} [get_ports clk_capture]`),s.push(""),Math.abs(o.tSkew)>.001&&s.push(`set_clock_latency -source ${o.tSkew.toFixed(3)} [get_clocks clk_capture]`),i==="senior"&&o.tJitter>0&&(s.push(`set_clock_uncertainty -setup ${o.tJitter.toFixed(3)} [get_clocks clk_capture]`),s.push(`set_clock_uncertainty -hold ${o.tJitter.toFixed(3)} [get_clocks clk_capture]`)),i==="senior"&&o.ocvDeratePct>0){const l=(1+o.ocvDeratePct/100).toFixed(3),u=(1-o.ocvDeratePct/100).toFixed(3);s.push(`set_timing_derate -late ${l} [current_design]`),s.push(`set_timing_derate -early ${u} [current_design]`)}return t.effectiveMcp>1&&(s.push(""),s.push(`set_multicycle_path -setup ${t.effectiveMcp} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`),s.push(`set_multicycle_path -hold ${t.effectiveMcp-1} -from [get_clocks clk_launch] -to [get_clocks clk_capture]`)),o.topology==="two_ff_sync"?(s.push(""),s.push("# 2-FF Synchronizer CDC Constraints"),s.push("set_property ASYNC_REG TRUE [get_cells {u_sync_ff1 u_sync_ff2}]"),s.push(`set_max_delay -datapath_only -from [get_pins u_launch/C] -to [get_pins u_sync_ff1/D] ${(o.tClk*.8).toFixed(2)}`)):o.topology==="toggle_pulse_sync"&&(s.push(""),s.push("# Toggle-Pulse CDC Synchronizer Constraints"),s.push("set_property ASYNC_REG TRUE [get_cells {u_toggle_sync*}]"),s.push(`set_max_delay -datapath_only -from [get_cells u_launch_toggle] -to [get_cells u_toggle_sync_ff1] ${(o.tClk*.75).toFixed(2)}`)),s.join(`
`)}const kv=[{id:"ch_setup",title:"1. Close Setup Timing at 200+ MHz",difficulty:"Beginner",scenarioId:"setup_fail",objective:"Eliminate the Setup Violation while keeping Clock Period ≤ 5.0 ns (≥ 200 MHz).",hint:"Reduce Combinational Logic Delay (T_comb) via pipelining, or add useful positive Clock Skew.",criteriaText:"T_clk ≤ 5.0 ns, Setup Slack ≥ 0 ns, Hold Slack ≥ 0 ns",checkPassed:(o,t)=>o.tClk<=5&&t.setupMet&&t.holdMet&&!o.isAsyncDomain},{id:"ch_hold",title:"2. Fix Fast-Path Hold Violation",difficulty:"Intermediate",scenarioId:"hold_fail",objective:"Resolve the Hold Violation without changing the clock period (keep T_clk = 10.0 ns).",hint:"Insert delay buffers to increase T_comb or reduce excessive positive Clock Skew (T_skew).",criteriaText:"T_clk = 10.0 ns, Hold Slack ≥ +0.20 ns, Setup Slack ≥ 0 ns",checkPassed:(o,t)=>Math.abs(o.tClk-10)<.05&&t.holdSlackNs>=.2&&t.setupMet},{id:"ch_cdc",title:"3. Harden Async CDC to > 100 Yr MTBF",difficulty:"Signoff",scenarioId:"async_cdc",objective:"Fix the asynchronous crossing so MTBF exceeds 100 years and both Setup & Hold pass.",hint:"Switch topology to 2-FF CDC Sync (or Toggle Pulse Sync) and give FF1 enough resolution time (T_clk).",criteriaText:"Topology = 2-FF or Toggle Sync, MTBF ≥ 100 yrs, Setup & Hold Met",checkPassed:(o,t)=>o.topology!=="single_ff"&&t.mtbfSafe&&t.setupMet&&t.holdMet}],eu=({className:o=""})=>m.jsxs("svg",{viewBox:"0 0 12 12",className:`h-2.5 w-2.5 ${o}`,fill:"none",children:[m.jsx("circle",{cx:"6",cy:"6",r:"5",fill:"#d4d0c7",stroke:"#9e998e",strokeWidth:"1"}),m.jsx("line",{x1:"3.5",y1:"3.5",x2:"8.5",y2:"8.5",stroke:"#78746b",strokeWidth:"1.3",strokeLinecap:"round"})]}),yb=({mode:o,onModeChange:t,activeScenario:i,onSelectScenario:s,analysis:l,isPlaying:u,onTogglePlay:d,gameActive:h,onToggleGame:p,gameScore:g,onGoHome:v})=>m.jsxs("header",{className:"obsidian-glass relative z-20 rounded-2xl px-4 py-3 mb-3.5",children:[m.jsx(eu,{className:"absolute top-1.5 left-1.5"}),m.jsx(eu,{className:"absolute top-1.5 right-1.5"}),m.jsx(eu,{className:"absolute bottom-1.5 left-1.5"}),m.jsx(eu,{className:"absolute bottom-1.5 right-1.5"}),m.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between px-2",children:[m.jsxs("button",{type:"button",onClick:v,title:"Return to ChronoGate Main Page",className:"flex items-center gap-3.5 text-left group cursor-pointer focus:outline-none",children:[m.jsx("div",{className:"oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded group-hover:border-orange-500 transition-colors",children:m.jsxs("svg",{viewBox:"0 0 40 40",className:"h-7 w-7",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[m.jsx("path",{d:"M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z",stroke:"#2dd4bf",strokeWidth:"2",strokeLinejoin:"round",fill:"rgba(45, 212, 191, 0.1)"}),m.jsx("path",{d:"M9 24 L13.5 27 L9 30",stroke:"#2dd4bf",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),m.jsx("path",{d:"M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36",stroke:"#f97316",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round"}),m.jsx("circle",{cx:"24.5",cy:"17",r:"1.6",fill:"#fb923c"})]})}),m.jsxs("div",{className:"min-w-0",children:[m.jsxs("div",{className:"flex items-center gap-2.5",children:[m.jsx("h1",{className:"text-sm sm:text-base font-extrabold tracking-[0.08em] text-zinc-900 group-hover:text-orange-700 transition-colors uppercase",children:"ChronoGate"}),m.jsx("span",{className:"hidden sm:inline-flex items-center rounded border border-zinc-400 bg-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase",children:"CG-4000 STA/CDC"})]}),m.jsx("p",{className:"font-mono text-[10.5px] tracking-wide text-zinc-600 truncate uppercase",children:"Live Animated STA, Optical Probe & Timing Blitz Studio"})]})]}),m.jsxs("div",{className:"flex flex-wrap items-center justify-between sm:justify-end gap-2.5",children:[m.jsxs("button",{type:"button",onClick:v,className:"hw-key flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-zinc-800 uppercase",title:"Back to Main Page",children:[m.jsx(ib,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:"HOME"})]}),m.jsxs("button",{type:"button",onClick:d,className:`flex items-center gap-1.5 rounded px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${u?"hw-key-active text-emerald-400":"hw-key text-zinc-800"}`,children:[u?m.jsx(ab,{className:"h-3.5 w-3.5"}):m.jsx(ey,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:u?"LIVE RUN":"PAUSED"})]}),m.jsxs("button",{type:"button",onClick:p,className:`flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${h?"bg-orange-600 text-white border border-orange-700 shadow-inner":"hw-key text-orange-700 hover:text-orange-900"}`,children:[h?m.jsx(ny,{className:"h-3.5 w-3.5"}):m.jsx(ty,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:h?`BLITZ: ${g} PTS`:"TIMING BLITZ"})]}),m.jsxs("div",{className:"obsidian-subpanel inline-flex rounded p-1 gap-1",children:[m.jsxs("button",{type:"button",onClick:()=>t("student"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${o==="student"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-zinc-950"}`,children:[m.jsx(gp,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:"Guided"})]}),m.jsxs("button",{type:"button",onClick:()=>t("senior"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase transition-all ${o==="senior"?"hw-key-active text-amber-300":"hw-key text-zinc-700 hover:text-zinc-950"}`,children:[m.jsx(Rl,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:"Signoff"})]})]}),m.jsxs("div",{className:"oled-well flex items-center gap-2 rounded px-3 py-1.5 font-mono text-xs font-bold tabular-nums tracking-wider",children:[m.jsxs("span",{className:"relative flex h-2.5 w-2.5",children:[m.jsx("span",{className:`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${l.timingMet?"bg-emerald-400":"bg-rose-500"}`}),m.jsx("span",{className:`relative inline-flex h-2.5 w-2.5 rounded-full ${l.timingMet?"bg-emerald-400":"bg-rose-500"}`})]}),m.jsx("span",{className:l.timingMet?"text-emerald-400":"text-rose-400",children:l.timingMet?"TIMING MET":"VIOLATION"})]})]})]}),m.jsx("div",{className:"mt-3 pt-2.5 border-t border-[#c5c1b7] px-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2",children:Pu.map(x=>{const _=i===x.id,E=x.id==="setup_fail"||x.id==="hold_fail"||x.id==="async_cdc";return m.jsxs("button",{type:"button",onClick:()=>s(x.id),title:x.description,className:`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-[11px] font-bold transition-all ${_?"hw-key-active text-white":"hw-key text-zinc-800 hover:text-black"}`,children:[m.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[m.jsx("span",{className:`h-2.5 w-1 shrink-0 rounded-full ${_?E?"bg-rose-500":"bg-teal-400":"bg-zinc-400"}`}),m.jsx("span",{className:"truncate",children:x.label})]}),m.jsx("span",{className:`shrink-0 font-mono text-[9.5px] font-bold tracking-wider ${E?_?"text-rose-400":"text-rose-700":_?"text-emerald-400":"text-emerald-700"}`,children:x.shortTag})]},x.id)})})]}),nu=({title:o,icon:t,defaultOpen:i=!0,badge:s,children:l})=>{const[u,d]=se.useState(i);return m.jsxs("div",{className:"obsidian-subpanel rounded overflow-hidden transition-all",children:[m.jsxs("button",{type:"button",onClick:()=>d(h=>!h),className:"flex w-full items-center justify-between px-3 py-2 text-left hover:bg-black/[0.03] transition-colors border-b border-[#c5c1b7]",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[t,m.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:o}),s&&m.jsx("span",{className:"rounded border border-purple-700/30 bg-purple-600/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-purple-800",children:s})]}),m.jsx(KM,{className:`h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 ${u?"rotate-180":""}`})]}),u&&m.jsx("div",{className:"px-3 pb-3 pt-2.5 space-y-3",children:l})]})},aa=({label:o,symbol:t,value:i,min:s,max:l,step:u,unit:d,accent:h="#0f766e",extraBadge:p,hint:g,centerZero:v,onChange:x})=>{const _=u>=1?`${i.toFixed(0)}`:u>=.1?`${i.toFixed(1)}`:`${i.toFixed(2)}`,E=v&&i>0?"+":"",T=Math.max(0,Math.min(100,(i-s)/(l-s)*100));return m.jsxs("div",{className:"space-y-1.5",children:[m.jsxs("div",{className:"flex items-center justify-between gap-2",children:[m.jsxs("div",{className:"flex items-center gap-1.5 min-w-0",children:[m.jsx("span",{className:"text-[11px] font-bold tracking-wide text-zinc-800 truncate",children:o}),m.jsx("span",{className:"font-mono text-[10px] text-zinc-500",children:t})]}),m.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[p&&m.jsx("span",{className:"oled-well rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300 tabular-nums",children:p}),m.jsxs("span",{className:"oled-well rounded px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300 tabular-nums min-w-[66px] text-right",children:[E,_," ",d]})]})]}),m.jsxs("div",{className:"relative pt-1 pb-2",children:[v&&m.jsx("div",{className:"pointer-events-none absolute left-1/2 top-0.5 h-3 w-0.5 -translate-x-1/2 bg-orange-600 z-10"}),m.jsx("input",{type:"range",min:s,max:l,step:u,value:i,onChange:A=>x(parseFloat(A.target.value)),className:"chrono-slider relative z-20",style:{"--slider-accent":h,"--slider-pct":`${T}%`}}),m.jsx("div",{className:"mt-1 flex justify-between px-0.5 pointer-events-none",children:[0,1,2,3,4,5,6,7,8].map(A=>m.jsx("span",{className:`w-px ${A%4===0?"h-1.5 bg-zinc-600":"h-1 bg-zinc-400"}`},A))})]}),g&&m.jsx("p",{className:"text-[10.5px] leading-snug text-zinc-600",children:g})]})},Sb=({params:o,analysis:t,mode:i,onChange:s})=>{const l=[{id:"single_ff",label:"1-FF"},{id:"two_ff_sync",label:"2-FF CDC"},{id:"toggle_pulse_sync",label:"TOGGLE"}];return m.jsxs("aside",{className:"obsidian-glass rounded-md p-3 flex flex-col gap-2.5 h-full",children:[m.jsxs("div",{className:"flex items-center justify-between px-1 pb-2 border-b border-[#c5c1b7]",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx(ub,{className:"h-3.5 w-3.5 text-orange-600"}),m.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"Signal Controls"})]}),m.jsxs("span",{className:"oled-well rounded px-2 py-0.5 font-mono text-[10.5px] font-bold text-teal-300 tabular-nums",children:[t.freqMhz.toFixed(1)," MHz"]})]}),m.jsxs("div",{className:"obsidian-subpanel rounded p-2.5 space-y-2",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsxs("span",{className:"font-mono text-[10px] font-bold text-zinc-800 uppercase tracking-[0.12em] flex items-center gap-1.5",children:[m.jsx(Wu,{className:"h-3.5 w-3.5 text-teal-700"}),"Capture Stage"]}),m.jsxs("label",{className:"inline-flex items-center gap-1.5 cursor-pointer font-mono text-[10px] font-bold text-zinc-700 hover:text-zinc-950 uppercase",children:[m.jsx("input",{type:"checkbox",checked:o.isAsyncDomain,onChange:u=>s({isAsyncDomain:u.target.checked}),className:"h-3.5 w-3.5 rounded-sm border-zinc-500 accent-orange-600"}),m.jsx("span",{children:"Async"})]})]}),m.jsx("div",{className:"grid grid-cols-3 gap-1",children:l.map(u=>{const d=o.topology===u.id;return m.jsxs("button",{type:"button",onClick:()=>s({topology:u.id}),className:`flex items-center justify-center gap-1.5 rounded py-1.5 px-1 font-mono text-[10.5px] font-bold transition-all ${d?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx("span",{className:`h-1.5 w-1.5 rounded-full ${d?"bg-teal-400":"bg-zinc-400"}`}),m.jsx("span",{children:u.label})]},u.id)})})]}),m.jsxs(nu,{title:"Clock & Skew",icon:m.jsx(JM,{className:"h-3.5 w-3.5 text-teal-700"}),defaultOpen:!0,children:[m.jsx(aa,{label:"Clock Period",symbol:"T_clk",value:o.tClk,min:2,max:20,step:.1,unit:"ns",accent:"#0f766e",extraBadge:`${t.freqMhz.toFixed(0)} MHz`,hint:i==="student"?"Time between consecutive rising clock edges (1 / Frequency).":void 0,onChange:u=>s({tClk:u})}),m.jsx(aa,{label:"Clock Skew",symbol:"T_skew",value:o.tSkew,min:-3,max:3,step:.05,unit:"ns",centerZero:!0,accent:"#d97706",hint:i==="student"?"Positive skew delays capture clock (helps Setup, hurts Hold).":void 0,onChange:u=>s({tSkew:u})})]}),m.jsxs(nu,{title:"Datapath Delays",icon:m.jsx(Rl,{className:"h-3.5 w-3.5 text-emerald-700"}),defaultOpen:!0,children:[m.jsx(aa,{label:"Comb. Logic",symbol:"T_comb",value:o.tComb,min:.1,max:25,step:.1,unit:"ns",accent:"#15803d",hint:i==="student"?"Propagation delay through logic gates between Flip-Flops.":void 0,onChange:u=>s({tComb:u})}),m.jsx(aa,{label:"Clock-to-Q",symbol:"T_c2q",value:o.tC2q,min:.2,max:2.5,step:.05,unit:"ns",accent:"#0f766e",onChange:u=>s({tC2q:u})})]}),m.jsxs(nu,{title:"FF Cell Timing",icon:m.jsx(Wu,{className:"h-3.5 w-3.5 text-amber-700"}),defaultOpen:!0,children:[m.jsx(aa,{label:"Setup Time",symbol:"T_setup",value:o.tSetup,min:.2,max:2.5,step:.05,unit:"ns",accent:"#d97706",onChange:u=>s({tSetup:u})}),m.jsx(aa,{label:"Hold Time",symbol:"T_hold",value:o.tHold,min:.2,max:2.5,step:.05,unit:"ns",accent:"#d97706",onChange:u=>s({tHold:u})})]}),i==="senior"&&m.jsxs(nu,{title:"Signoff & CDC",icon:m.jsx(lb,{className:"h-3.5 w-3.5 text-purple-700"}),badge:"RTL",defaultOpen:!0,children:[m.jsx(aa,{label:"Clock Jitter",symbol:"T_jit",value:o.tJitter,min:0,max:1,step:.02,unit:"ns",accent:"#7e22ce",onChange:u=>s({tJitter:u})}),m.jsx(aa,{label:"OCV Derate",symbol:"OCV",value:o.ocvDeratePct,min:0,max:15,step:1,unit:"%",accent:"#7e22ce",onChange:u=>s({ocvDeratePct:u})}),m.jsx(aa,{label:"Multi-Cycle",symbol:"MCP",value:o.mcp,min:1,max:4,step:1,unit:"cyc",accent:"#7e22ce",onChange:u=>s({mcp:u})}),m.jsx(aa,{label:"CDC Tau",symbol:"τ",value:o.tauPs,min:20,max:150,step:5,unit:"ps",accent:"#be123c",onChange:u=>s({tauPs:u})})]})]})},ml=({x:o,y:t,w:i,h:s,accent:l,title:u,lines:d,hasClockNotch:h=!1,isLogicDie:p=!1,isAlert:g=!1,isHovered:v=!1,onHover:x})=>m.jsxs("g",{transform:`translate(${o}, ${t})`,onMouseEnter:()=>x==null?void 0:x(!0),onMouseLeave:()=>x==null?void 0:x(!1),className:"cursor-pointer",children:[m.jsx("rect",{x:"-12",y:"-11",width:i+24,height:s+22,rx:"2",fill:"none",stroke:v?l:"rgba(244, 243, 239, 0.22)",strokeWidth:v?1.2:.8,strokeDasharray:"3 2"}),m.jsx("polygon",{points:`14,15 ${i+10+4},15 ${i+10+4},${s+10+5} 14,${s+10+5}`,fill:"rgba(0, 0, 0, 0.52)"}),Array.from({length:4}).map((A,M)=>{const b=14+(s-28)*M/3;return m.jsxs("g",{children:[m.jsx("rect",{x:"-8",y:b-2,width:"8",height:"4.5",rx:"0.8",fill:"url(#leadTin)"}),m.jsx("rect",{x:i,y:b-2,width:"8",height:"4.5",rx:"0.8",fill:"url(#leadTin)"})]},`pv-${M}`)}),Array.from({length:5}).map((A,M)=>{const b=14+(i-28)*M/4;return m.jsxs("g",{children:[m.jsx("rect",{x:b-2,y:"-7",width:"4.5",height:"7",rx:"0.8",fill:"url(#leadTin)"}),m.jsx("rect",{x:b-2,y:s,width:"4.5",height:"7",rx:"0.8",fill:"url(#leadTin)"})]},`ph-${M}`)}),m.jsx("polygon",{points:`${i},0 ${i+10},10 ${i+10},${s+10} ${i},${s}`,fill:"#141416",stroke:"#27272a",strokeWidth:"0.8"}),m.jsx("polygon",{points:`0,${s} ${i},${s} ${i+10},${s+10} 10,${s+10}`,fill:"#1e1f24",stroke:"#27272a",strokeWidth:"0.8"}),m.jsx("rect",{width:i,height:s,rx:"4",fill:g?"url(#chipEpoxyAlert)":"url(#chipEpoxy)",stroke:l,strokeWidth:v||g?1.9:1.2}),p&&m.jsxs("g",{transform:`translate(${i*.12}, ${s*.42})`,children:[m.jsx("rect",{width:i*.76,height:s*.46,rx:"2",fill:"#11221b",stroke:"rgba(244, 243, 239, 0.35)",strokeWidth:"0.9"}),m.jsx("line",{x1:"4",y1:"9",x2:i*.76-4,y2:"9",stroke:"rgba(45,212,191,0.4)",strokeWidth:"1"}),m.jsx("line",{x1:"4",y1:"16",x2:i*.76-4,y2:"16",stroke:"rgba(249,115,22,0.45)",strokeWidth:"1"}),m.jsx("line",{x1:"4",y1:"23",x2:i*.76-4,y2:"23",stroke:"rgba(45,212,191,0.4)",strokeWidth:"1"})]}),m.jsx("circle",{cx:"10",cy:"10",r:"2.6",fill:"#09090b",stroke:"#52525b",strokeWidth:"0.8"}),h&&m.jsx("polygon",{points:`${i/2-6},${s} ${i/2},${s-9} ${i/2+6},${s}`,fill:"none",stroke:l,strokeWidth:"1.4"}),m.jsx("text",{x:i/2,y:"21",textAnchor:"middle",fill:"#f4f3ef",fontSize:"10",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:u}),d.map((A,M)=>m.jsx("text",{x:i/2,y:(p?55:41)+M*14,textAnchor:"middle",fill:A.color,fontSize:"9.5",fontWeight:"600",fontFamily:"JetBrains Mono, monospace",children:A.text},M))]}),Mb=({params:o,analysis:t,mode:i,simPhase:s,isPlaying:l})=>{const[u,d]=se.useState(null),h=o.topology==="two_ff_sync",p=o.topology==="toggle_pulse_sync",g=h||p,v=t.offendingSegment==="logic_cloud",x=t.offendingSegment==="clock_skew",_=t.offendingSegment==="cdc_boundary",E=t.timingMet,T=v||_?"#f43f5e":E?"#2dd4bf":"#14b8a6",A=x?"#f43f5e":"#f97316",M=v?`SETUP FAIL (${t.setupSlackNs.toFixed(2)} ns)`:x?`HOLD FAIL (${t.holdSlackNs.toFixed(2)} ns)`:_?"UNSYNCHRONIZED CDC":g?`SYNC SAFE • MTBF ${t.mtbfFormatted}`:`PATH CLEAN • SLACK +${Math.min(t.setupSlackNs,t.holdSlackNs).toFixed(2)} ns`,b=u==="U1"?`U1 Launch FF: Clock-to-Q = ${o.tC2q.toFixed(2)} ns`:u==="U2"?`U2 Comb LUT: Propagation = ${o.tComb.toFixed(1)} ns (Max Arrival ${t.maxArrivalNs.toFixed(2)} ns)`:u==="U3"?`U3 Capture FF: Setup = ${o.tSetup.toFixed(2)} ns, Hold = ${o.tHold.toFixed(2)} ns`:"Hover any IC package on the 3D PCB to inspect stage delay";return m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[m.jsx("span",{className:"font-mono text-[10px] font-bold tracking-wider text-zinc-600 uppercase",children:b}),m.jsx("div",{className:`oled-well inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 font-mono text-[10.5px] font-bold tabular-nums ${E?"text-emerald-400":"text-rose-400"}`,children:m.jsx("span",{children:M})})]}),m.jsx("div",{className:"rounded border border-[#8e8b82] bg-[#14281f] p-2 overflow-hidden shadow-[inset_0_3px_12px_rgba(0,0,0,0.55)]",style:{perspective:"1100px"},children:m.jsx("div",{style:{transform:"rotateX(12deg)",transformOrigin:"center center"},children:m.jsxs("svg",{viewBox:"0 0 760 205",className:"w-full h-auto max-h-[200px]",xmlns:"http://www.w3.org/2000/svg",children:[m.jsxs("defs",{children:[m.jsx("pattern",{id:"pcbGrid3d",width:"18",height:"18",patternUnits:"userSpaceOnUse",children:m.jsx("circle",{cx:"1",cy:"1",r:"0.7",fill:"rgba(244, 243, 239, 0.14)"})}),m.jsxs("linearGradient",{id:"chipEpoxy",x1:"0",y1:"0",x2:"1",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#2e3036"}),m.jsx("stop",{offset:"100%",stopColor:"#1b1c20"})]}),m.jsxs("linearGradient",{id:"chipEpoxyAlert",x1:"0",y1:"0",x2:"1",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#451a22"}),m.jsx("stop",{offset:"100%",stopColor:"#240d12"})]}),m.jsxs("linearGradient",{id:"leadTin",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#f4f4f5"}),m.jsx("stop",{offset:"50%",stopColor:"#d4d4d8"}),m.jsx("stop",{offset:"100%",stopColor:"#71717a"})]}),m.jsxs("linearGradient",{id:"oscMetal",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#f4f4f5"}),m.jsx("stop",{offset:"55%",stopColor:"#d4d4d8"}),m.jsx("stop",{offset:"100%",stopColor:"#71717a"})]})]}),m.jsx("rect",{width:"760",height:"205",fill:"url(#pcbGrid3d)"}),m.jsx("rect",{x:"38",y:"16",width:"684",height:"173",rx:"8",fill:"rgba(255, 255, 255, 0.025)",stroke:"rgba(212, 167, 74, 0.2)",strokeWidth:"1"}),[[16,16],[744,16],[16,189],[744,189]].map(([O,I],L)=>m.jsxs("g",{children:[m.jsx("circle",{cx:O,cy:I,r:"5.5",fill:"#102018",stroke:"#eab308",strokeWidth:"1.6"}),m.jsx("circle",{cx:O,cy:I,r:"2",fill:"#eab308"})]},L)),m.jsxs("g",{transform:"translate(22, 134)",children:[m.jsx("rect",{x:"3",y:"3",width:"46",height:"28",rx:"4",fill:"rgba(0,0,0,0.45)"}),m.jsx("rect",{width:"46",height:"28",rx:"4",fill:"url(#oscMetal)",stroke:"#e4e4e7",strokeWidth:"1"}),m.jsx("text",{x:"23",y:"13",textAnchor:"middle",fill:"#18181b",fontSize:"7.5",fontWeight:"800",fontFamily:"JetBrains Mono, monospace",children:"Y1:OSC"}),m.jsxs("text",{x:"23",y:"22",textAnchor:"middle",fill:"#3f3f46",fontSize:"7",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:[t.freqMhz.toFixed(0),"MHz"]})]}),[[172,146],[396,146]].map(([O,I],L)=>m.jsxs("g",{transform:`translate(${O}, ${I})`,children:[m.jsx("rect",{x:"0",y:"0",width:"4",height:"10",fill:"#e4e4e7"}),m.jsx("rect",{x:"4",y:"0",width:"12",height:"10",fill:"#c2410c"}),m.jsx("rect",{x:"16",y:"0",width:"4",height:"10",fill:"#e4e4e7"}),m.jsxs("text",{x:"10",y:"19",textAnchor:"middle",fill:"#e7e5df",fontSize:"7",fontFamily:"JetBrains Mono, monospace",children:["C",L+1]})]},`cap-${L}`)),m.jsx("path",{d:"M 68 148 L 104 148 L 118 134 L 118 122",fill:"none",stroke:"#5eead4",strokeWidth:"2.4",strokeDasharray:"6 5",className:"animate-wire-flow"}),m.jsx("text",{x:"74",y:"166",fill:"#99f6e4",fontSize:"9",fontFamily:"JetBrains Mono, monospace",children:"CLK_LAUNCH"}),m.jsx("path",{d:g?"M 422 156 L 474 156 L 488 142 L 488 122 M 474 156 L 622 156 L 636 142 L 636 122":"M 422 156 L 548 156 L 562 142 L 562 122",fill:"none",stroke:A,strokeWidth:x?3:2.3,strokeDasharray:"6 5",className:"animate-wire-flow"}),m.jsx("circle",{cx:"422",cy:"156",r:"3",fill:"#eab308"}),m.jsxs("text",{x:"428",y:"172",fill:"#fed7aa",fontSize:"9",fontFamily:"JetBrains Mono, monospace",children:["CLK_CAPTURE (",o.tSkew>=0?"+":"",o.tSkew.toFixed(2),"ns)"]}),m.jsx(ml,{x:76,y:30,w:84,h:88,accent:"#5eead4",title:p?"U1:T_FF":"U1:DFF_L",hasClockNotch:!0,isHovered:u==="U1",onHover:O=>d(O?"U1":null),lines:[{text:`Tc2q=${o.tC2q.toFixed(2)}`,color:"#5eead4"},{text:"LAUNCH",color:"#a1a1aa"}]}),m.jsx("line",{x1:"168",y1:"74",x2:"230",y2:"74",stroke:T,strokeWidth:"2.8",strokeDasharray:"8 5",className:v?"animate-wire-flow-fast":"animate-wire-flow"}),m.jsx(ml,{x:238,y:32,w:114,h:84,accent:v?"#f43f5e":"#86efac",title:"U2:COMB_LUT",isLogicDie:!0,isAlert:v,isHovered:u==="U2",onHover:O=>d(O?"U2":null),lines:[{text:`${o.tComb.toFixed(1)} ns`,color:v?"#fda4af":"#bbf7d0"}]}),o.isAsyncDomain&&m.jsxs("g",{children:[m.jsx("line",{x1:"406",y1:"20",x2:"406",y2:"138",stroke:_?"#f43f5e":"#d8b4fe",strokeWidth:"1.5",strokeDasharray:"4 4"}),m.jsx("text",{x:"406",y:"14",textAnchor:"middle",fill:_?"#fda4af":"#e9d5ff",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",children:"ASYNC CDC"})]}),m.jsx("line",{x1:"360",y1:"74",x2:g?"440":"510",y2:"74",stroke:T,strokeWidth:"2.8",strokeDasharray:"8 5",className:v||_?"animate-wire-flow-fast":"animate-wire-flow"}),g?m.jsxs(m.Fragment,{children:[m.jsx(ml,{x:448,y:30,w:80,h:88,accent:"#fb923c",title:"U3A:SYNC1",hasClockNotch:!0,isHovered:u==="U3",onHover:O=>d(O?"U3":null),lines:[{text:`Tr=${t.resolutionTimeNs.toFixed(2)}`,color:"#fdba74"}]}),m.jsx("line",{x1:"536",y1:"74",x2:"588",y2:"74",stroke:"#d8b4fe",strokeWidth:"2.5",strokeDasharray:"6 4",className:"animate-wire-flow"}),m.jsx(ml,{x:596,y:30,w:80,h:88,accent:"#86efac",title:p?"U3B:EDGE":"U3B:SYNC2",hasClockNotch:!0,isHovered:u==="U3",onHover:O=>d(O?"U3":null),lines:[{text:"LATCHED",color:"#bbf7d0"}]}),m.jsx("line",{x1:"684",y1:"74",x2:"732",y2:"74",stroke:E?"#4ade80":"#f43f5e",strokeWidth:"2.8"}),m.jsx("circle",{cx:"732",cy:"74",r:"3.5",fill:"#eab308"}),m.jsx("text",{x:"708",y:"64",textAnchor:"middle",fill:E?"#86efac":"#fda4af",fontSize:"9",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"FF2_Q"})]}):m.jsxs(m.Fragment,{children:[m.jsx(ml,{x:518,y:30,w:88,h:88,accent:_||v||x?"#f43f5e":"#fb923c",title:"U3:DFF_C",hasClockNotch:!0,isAlert:_||v||x,isHovered:u==="U3",onHover:O=>d(O?"U3":null),lines:[{text:`Ts=${o.tSetup.toFixed(2)}`,color:"#fdba74"},{text:`Th=${o.tHold.toFixed(2)}`,color:"#fdba74"}]}),m.jsx("line",{x1:"614",y1:"74",x2:"718",y2:"74",stroke:E?"#4ade80":"#f43f5e",strokeWidth:"2.8"}),m.jsx("circle",{cx:"718",cy:"74",r:"3.5",fill:"#eab308"}),m.jsx("text",{x:"666",y:"64",textAnchor:"middle",fill:E?"#86efac":"#fda4af",fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:E?"VALID Q":"META X"})]}),i==="senior"&&m.jsxs("text",{x:"28",y:"18",fill:"#e9d5ff",fontSize:"9.5",fontFamily:"JetBrains Mono, monospace",children:["OCV ±",o.ocvDeratePct,"% • JIT ",o.tJitter.toFixed(2),"ns • MCP=",t.effectiveMcp]}),l&&(()=>{const L=160+((g?726:714)-160)*s,z=E?"#4ade80":"#fb7185";return m.jsxs("g",{children:[m.jsx("circle",{cx:L,cy:74,r:"7",fill:z,opacity:"0.28"}),m.jsx("circle",{cx:L,cy:74,r:"4",fill:z,stroke:"#ffffff",strokeWidth:"1.2"}),m.jsx("text",{x:L,y:24,textAnchor:"middle",fill:z,fontSize:"8",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:E?"PKT OK":"GLITCH!"})]})})()]})})})]})},bb=({params:o,analysis:t,mode:i,simPhase:s,isPlaying:l})=>{const u=se.useRef(null),[d,h]=se.useState(null),[p,g]=se.useState(!0),[v,x]=se.useState(!1),_=820,E=408,T=116,A=24,M=_-T-A,b=se.useMemo(()=>{const mt=Math.max(o.tClk*2.5,t.captureEdgeSetupNs+o.tClk*.85,t.maxArrivalNs+3),Ct=Math.ceil(mt/2)*2;return v?Math.max(6,Math.ceil(Ct*.55)):Ct},[o.tClk,t.captureEdgeSetupNs,t.maxArrivalNs,v]),O=-1.5,I=b-O,L=mt=>T+(mt-O)/I*M,z=mt=>O+(mt-T)/M*I,w=(mt,Ct,te,Zt,fe=!1)=>{const Yt=mt/2,we=1.6;let he="";const Ge=Math.floor((O-Ct)/mt)-1,rn=Math.ceil((b-Ct)/mt)+1;for(let en=Ge;en<=rn;en++){const q=Ct+en*mt,nn=q+Yt,Le=q+mt,Ue=L(q),Lt=L(nn),Ve=L(Math.min(b,Le));if(q>=O&&q<=b)he?he+=` L ${Math.max(T,Ue-we)} ${te}`:he+=`M ${Math.max(T,Ue-we)} ${te}`,he+=` L ${Math.min(_-A,Ue+we)} ${Zt}`;else if(!he){const re=q<O&&nn>O;he+=`M ${T} ${re?Zt:te}`}if(nn>O&&nn<b&&(he+=` L ${Math.max(T,Lt-we)} ${Zt} L ${Math.min(_-A,Lt+we)} ${te}`),Le>O&&Ve>Math.max(T,Ue)){const re=Le<=b?te:nn>b?Zt:te;he+=` L ${Ve} ${re}`}}return fe&&(he+=` L ${_-A} ${te} L ${T} ${te} Z`),he},y={launch:{top:44,bot:86},capture:{top:126,bot:168},data:{top:214,bot:260},output:{top:304,bot:348}},N=o.isAsyncDomain?o.tClk*1.13:o.tClk,k=w(o.tClk,0,y.launch.bot,y.launch.top),F=w(o.tClk,0,y.launch.bot,y.launch.top,!0),Y=w(N,o.tSkew,y.capture.bot,y.capture.top),Q=w(N,o.tSkew,y.capture.bot,y.capture.top,!0),V=[];for(let mt=0;mt<=b;mt+=o.tClk)mt>=O&&V.push(mt);const it=[];for(let mt=-1;mt<=10;mt++){const Ct=o.tSkew+mt*N;Ct>=O&&Ct<=b&&it.push(Ct)}const et=Math.min(b,Math.max(O,o.tC2q)),j=Math.min(b,Math.max(et+.15,t.minArrivalNs)),G=Math.min(b,Math.max(j+.15,t.maxArrivalNs)),nt=L(O),at=L(j),ft=L(G),Nt=L(b),Ut=t.captureEdgeSetupNs,Ft=o.topology!=="single_ff",U=Ut+N,K=(mt,Ct,te,Zt)=>{const fe=L(Math.max(O,mt)),Yt=L(Math.min(b,Ct));if(Yt<=fe)return"";let we=`M ${fe} ${te}`;const he=18;for(let Ge=1;Ge<=he;Ge++){const rn=fe+(Yt-fe)*Ge/he,en=te+(Ge%2===0?-Zt:Zt)*(1-Ge/he*.25);we+=` L ${rn.toFixed(1)} ${en.toFixed(1)}`}return we},pt=I<=10?1:I<=20?2:4,lt=[];for(let mt=Math.ceil(O/pt)*pt;mt<=b;mt+=pt)lt.push(mt);const St=mt=>{if(!u.current)return;const Ct=u.current.getBoundingClientRect(),te=_/Ct.width,Zt=(mt.clientX-Ct.left)*te;Zt>=T&&Zt<=_-A?h(z(Zt)):h(null)},xt=se.useMemo(()=>{if(d===null)return null;const mt=d,Ct=(mt%o.tClk+o.tClk)%o.tClk<o.tClk/2,Zt=((mt-o.tSkew)%N+N)%N<N/2,fe=mt<j?"0 (PRE)":mt<=G?"SLEW / OCV":"1 (SETTLED)",Yt=mt>=t.apertureStartNs&&mt<=t.apertureEndNs||mt>=t.holdApertureStartNs&&mt<=t.holdApertureEndNs;return{tNs:mt,tPs:Math.round(mt*1e3),launchHigh:Ct,captureHigh:Zt,dataState:fe,inAperture:Yt}},[d,o.tClk,o.tSkew,N,j,G,t]),Bt=[{id:"CH1",name:"CLK_L",sub:"1.0V/div",y:65,color:"#2dd4bf"},{id:"CH2",name:"CLK_C",sub:"1.0V/div",y:147,color:"#fb923c"},{id:"CH3",name:"DATA_D",sub:"BUS",y:237,color:"#f4f3ef"},{id:"CH4",name:Ft?"SYNC_Q":"OUT_Q",sub:"LATCH",y:326,color:"#4ade80"}],vt=194,wt=40;return m.jsxs("div",{className:"obsidian-glass rounded-md p-3 relative flex-1 flex flex-col",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx(J_,{className:"h-3.5 w-3.5 text-orange-600"}),m.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"4-Ch Mixed-Signal Oscilloscope (MSO)"})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider",children:[m.jsxs("button",{type:"button",onClick:()=>g(mt=>!mt),className:`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${p?"hw-key-active text-teal-300":"hw-key text-zinc-700"}`,children:[m.jsx(ob,{className:"h-3 w-3"}),m.jsx("span",{children:"ΔT CURSORS"})]}),m.jsxs("button",{type:"button",onClick:()=>x(mt=>!mt),className:`inline-flex items-center gap-1 rounded px-2 py-0.5 font-bold transition-all ${v?"hw-key-active text-amber-300":"hw-key text-zinc-700"}`,children:[m.jsx(gb,{className:"h-3 w-3"}),m.jsx("span",{children:v?"2× ZOOM":"1× FULL"})]}),m.jsxs("span",{className:"text-zinc-600 hidden sm:inline",children:["TB: ",m.jsxs("strong",{className:"text-zinc-900",children:[pt,".0 ns/div"]})]})]})]}),m.jsxs("div",{className:"rounded border border-[#8e8b82] bg-[#14171a] p-2 relative overflow-hidden flex-1 flex flex-col justify-between shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]",children:[m.jsxs("svg",{ref:u,viewBox:`0 0 ${_} ${E}`,className:"w-full h-auto cursor-crosshair select-none",onMouseMove:St,onMouseLeave:()=>h(null),xmlns:"http://www.w3.org/2000/svg",children:[m.jsxs("defs",{children:[m.jsx("pattern",{id:"apertureHatch",width:"6",height:"6",patternTransform:"rotate(45 0 0)",patternUnits:"userSpaceOnUse",children:m.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"6",stroke:"rgba(244, 63, 94, 0.45)",strokeWidth:"2"})}),m.jsxs("linearGradient",{id:"apertureGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"rgba(249, 115, 22, 0.22)"}),m.jsx("stop",{offset:"100%",stopColor:"rgba(244, 63, 94, 0.22)"})]}),m.jsxs("linearGradient",{id:"tealTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"rgba(45, 212, 191, 0.16)"}),m.jsx("stop",{offset:"100%",stopColor:"rgba(45, 212, 191, 0.01)"})]}),m.jsxs("linearGradient",{id:"orangeTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"rgba(251, 146, 60, 0.16)"}),m.jsx("stop",{offset:"100%",stopColor:"rgba(251, 146, 60, 0.01)"})]}),m.jsxs("linearGradient",{id:"greenTraceFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"rgba(74, 222, 128, 0.16)"}),m.jsx("stop",{offset:"100%",stopColor:"rgba(74, 222, 128, 0.01)"})]})]}),m.jsx("rect",{x:T,y:22,width:M,height:346,fill:"#101316",stroke:"#2a3038",strokeWidth:"1.2"}),[22,65,108,151,194,237,280,323,368].map((mt,Ct)=>m.jsx("line",{x1:T,y1:mt,x2:_-A,y2:mt,stroke:Ct===4?"#2d353f":"#1d2228",strokeWidth:"1"},`hg-${Ct}`)),Array.from({length:wt+1}).map((mt,Ct)=>{const te=T+M*Ct/wt;return m.jsx("line",{x1:te,y1:vt-2.5,x2:te,y2:vt+2.5,stroke:"#374151",strokeWidth:"1"},`sub-${Ct}`)}),lt.map(mt=>{const Ct=L(mt),te=Math.abs(mt)<.001;return m.jsxs("g",{children:[m.jsx("line",{x1:Ct,y1:22,x2:Ct,y2:368,stroke:te?"rgba(45,212,191,0.4)":"#1d2228",strokeWidth:te?1.2:1}),m.jsxs("text",{x:Ct,y:386,textAnchor:"middle",fill:te?"#5eead4":"#9ca3af",fontSize:"9.5",fontFamily:"JetBrains Mono, monospace",children:[mt,"ns"]})]},mt)}),Bt.map(mt=>m.jsxs("g",{transform:`translate(8, ${mt.y-16})`,children:[m.jsx("rect",{width:"98",height:"32",rx:"3",fill:"#22262c",stroke:"#373c44",strokeWidth:"1"}),m.jsx("rect",{x:"0",y:"0",width:"3.5",height:"32",rx:"1",fill:mt.color}),m.jsxs("text",{x:"10",y:"13",fill:mt.color,fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:[mt.id," ",mt.name]}),m.jsx("text",{x:"10",y:"25",fill:"#9ca3af",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",children:mt.sub})]},mt.id)),m.jsx("polygon",{points:`${_-A+2},65 ${_-A+10},60 ${_-A+10},70`,fill:"#f97316"}),p&&t.maxArrivalNs<=b&&t.requiredSetupNs<=b&&m.jsxs("g",{children:[m.jsx("line",{x1:ft,y1:206,x2:ft,y2:288,stroke:"#5eead4",strokeWidth:"1",strokeDasharray:"2 2"}),m.jsx("line",{x1:L(t.requiredSetupNs),y1:206,x2:L(t.requiredSetupNs),y2:288,stroke:"#fb923c",strokeWidth:"1",strokeDasharray:"2 2"}),m.jsx("line",{x1:Math.min(ft,L(t.requiredSetupNs)),y1:282,x2:Math.max(ft,L(t.requiredSetupNs)),y2:282,stroke:t.setupMet?"#4ade80":"#fb7185",strokeWidth:"1.5"}),m.jsx("rect",{x:(ft+L(t.requiredSetupNs))/2-42,y:274,width:"84",height:"14",rx:"2",fill:"#181c20",stroke:t.setupMet?"#4ade80":"#fb7185",strokeWidth:"0.8"}),m.jsxs("text",{x:(ft+L(t.requiredSetupNs))/2,y:284,textAnchor:"middle",fill:t.setupMet?"#86efac":"#fda4af",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:["ΔT ",t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2),"ns"]})]}),i==="senior"&&o.tJitter>0&&it.map((mt,Ct)=>{const te=Math.max(T,L(mt-o.tJitter)),Zt=Math.min(_-A,L(mt+o.tJitter));return Zt<=te?null:m.jsx("rect",{x:te,y:y.capture.top-4,width:Zt-te,height:y.capture.bot-y.capture.top+8,fill:"rgba(192, 132, 252, 0.22)",stroke:"rgba(192, 132, 252, 0.55)",strokeWidth:"0.8"},`jit-${Ct}`)}),(()=>{const mt=Math.max(T,L(t.holdApertureStartNs)),Ct=Math.min(_-A,L(t.holdApertureEndNs));return Ct<=mt?null:m.jsxs("g",{children:[m.jsx("rect",{x:mt,y:y.data.top-6,width:Ct-mt,height:y.data.bot-y.data.top+12,fill:"url(#apertureHatch)",stroke:t.holdMet?"rgba(251,146,60,0.55)":"#f43f5e",strokeWidth:t.holdMet?1:1.5}),m.jsx("rect",{x:(mt+Ct)/2-22,y:y.data.top-20,width:"44",height:"12",rx:"2",fill:"#181c20"}),m.jsx("text",{x:(mt+Ct)/2,y:y.data.top-11,textAnchor:"middle",fill:t.holdMet?"#fdba74":"#fb7185",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"HOLD"})]})})(),(()=>{const mt=Math.max(T,L(t.apertureStartNs)),Ct=Math.min(_-A,L(t.apertureEndNs));if(Ct<=mt)return null;const te=t.effectiveMcp>1?`MCP×${t.effectiveMcp}`:"APERTURE";return m.jsxs("g",{children:[m.jsx("rect",{x:mt,y:y.data.top-6,width:Ct-mt,height:y.data.bot-y.data.top+12,fill:"url(#apertureGrad)",stroke:t.setupMet?"rgba(251,146,60,0.75)":"#f43f5e",strokeWidth:t.setupMet?1.1:1.8}),m.jsx("rect",{x:mt,y:y.data.top-6,width:Ct-mt,height:y.data.bot-y.data.top+12,fill:"url(#apertureHatch)"}),m.jsx("rect",{x:(mt+Ct)/2-28,y:y.data.top-20,width:"56",height:"12",rx:"2",fill:"#181c20"}),m.jsx("text",{x:(mt+Ct)/2,y:y.data.top-11,textAnchor:"middle",fill:t.setupMet?"#fdba74":"#fb7185",fontSize:"8.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:te})]})})(),m.jsx("path",{d:F,fill:"url(#tealTraceFill)"}),m.jsx("path",{d:k,fill:"none",stroke:"#2dd4bf",strokeWidth:"2.1"}),V.map((mt,Ct)=>m.jsx("circle",{cx:L(mt),cy:y.launch.top,r:"2.5",fill:"#5eead4"},`le-${Ct}`)),m.jsx("path",{d:Q,fill:"url(#orangeTraceFill)"}),m.jsx("path",{d:Y,fill:"none",stroke:"#fb923c",strokeWidth:"2.1"}),it.map((mt,Ct)=>m.jsx("circle",{cx:L(mt),cy:y.capture.top,r:"2.5",fill:"#fdba74"},`ce-${Ct}`)),m.jsx("path",{d:`M ${nt} ${y.data.bot} L ${at} ${y.data.bot} L ${ft} ${y.data.top} L ${Nt} ${y.data.top}`,fill:"none",stroke:t.setupMet&&t.holdMet?"#f4f3ef":"#fb7185",strokeWidth:"2.3"}),i==="senior"&&o.ocvDeratePct>0&&ft>at+2&&m.jsx("polygon",{points:`${at},${y.data.bot} ${ft},${y.data.top} ${at},${y.data.top}`,fill:"rgba(192, 132, 252, 0.25)"}),(()=>{const mt=y.output.bot,Ct=y.output.top,te=(mt+Ct)/2,Zt=Math.min(_-A,Math.max(T,L(Ut))),fe=L(b);if(!Ft){if(t.timingMet)return m.jsxs("g",{children:[m.jsx("path",{d:`M ${Zt+3} ${mt} L ${Zt+3} ${Ct} L ${fe} ${Ct} L ${fe} ${mt} Z`,fill:"url(#greenTraceFill)"}),m.jsx("path",{d:`M ${T} ${mt} L ${Zt} ${mt} L ${Zt+3} ${Ct} L ${fe} ${Ct}`,fill:"none",stroke:"#4ade80",strokeWidth:"2.2"})]});const he=K(Ut,b,te,16);return m.jsxs("g",{children:[m.jsx("path",{d:`M ${T} ${mt} L ${Zt} ${mt}`,fill:"none",stroke:"#4ade80",strokeWidth:"1.8"}),m.jsx("path",{d:he,fill:"none",stroke:"#fb7185",strokeWidth:"2.2"}),m.jsx("text",{x:Math.min(_-130,Zt+14),y:Ct-4,fill:"#fda4af",fontSize:"9.5",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"METASTABLE X"})]})}const Yt=Math.min(_-A,Math.max(Zt+12,L(U))),we=K(Ut,U,te,10);return m.jsxs("g",{children:[m.jsx("path",{d:`M ${T} ${mt} L ${Zt} ${mt}`,fill:"none",stroke:"#c084fc",strokeWidth:"1.5",strokeDasharray:"4 3"}),o.isAsyncDomain?m.jsx("path",{d:we,fill:"none",stroke:"#fb7185",strokeWidth:"1.8"}):m.jsx("path",{d:`M ${Zt} ${mt} L ${Zt+3} ${Ct+8} L ${fe} ${Ct+8}`,fill:"none",stroke:"#c084fc",strokeWidth:"1.5",strokeDasharray:"4 3"}),m.jsx("path",{d:`M ${T} ${mt} L ${Yt} ${mt} L ${Yt+3} ${Ct} L ${fe} ${Ct}`,fill:"none",stroke:"#4ade80",strokeWidth:"2.3"}),m.jsx("text",{x:Math.min(_-130,Yt+8),y:Ct-4,fill:"#86efac",fontSize:"9",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:"FF2_Q RESOLVED"})]})})(),d!==null&&m.jsx("line",{x1:L(d),y1:22,x2:L(d),y2:368,stroke:"rgba(251, 146, 60, 0.85)",strokeWidth:"1.2",strokeDasharray:"3 3"}),l&&m.jsxs("g",{children:[m.jsx("line",{x1:T+M*s,y1:22,x2:T+M*s,y2:368,stroke:t.timingMet?"rgba(74, 222, 128, 0.65)":"rgba(244, 63, 94, 0.75)",strokeWidth:"1.6"}),m.jsx("polygon",{points:`${T+M*s-4},22 ${T+M*s+4},22 ${T+M*s},28`,fill:t.timingMet?"#4ade80":"#f43f5e"})]})]}),m.jsx("div",{className:"mt-1.5 pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[10.5px] tabular-nums text-zinc-400",children:xt?m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"flex items-center gap-3",children:[m.jsxs("span",{className:"text-orange-400 font-bold",children:["CUR: ",xt.tNs.toFixed(2),"ns (",xt.tPs,"ps)"]}),m.jsxs("span",{className:"text-teal-300",children:["CH1:",xt.launchHigh?"H":"L"]}),m.jsxs("span",{className:"text-orange-300",children:["CH2:",xt.captureHigh?"H":"L"]}),m.jsxs("span",{className:"text-zinc-200",children:["D:",xt.dataState]})]}),m.jsx("span",{className:xt.inAperture?"text-rose-400 font-bold":"text-emerald-400",children:xt.inAperture?"APERTURE VIOLATION ZONE":"STABLE"})]}):m.jsxs(m.Fragment,{children:[m.jsx("span",{children:"MOVE CURSOR OVER GRATICULE FOR PS/NS MEASUREMENTS"}),m.jsxs("div",{className:"flex items-center gap-3",children:[m.jsxs("span",{children:["SETUP:"," ",m.jsxs("strong",{className:t.setupMet?"text-emerald-400":"text-rose-400",children:[t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2),"ns"]})]}),m.jsxs("span",{children:["HOLD:"," ",m.jsxs("strong",{className:t.holdMet?"text-emerald-400":"text-rose-400",children:[t.holdSlackNs>=0?"+":"",t.holdSlackNs.toFixed(2),"ns"]})]})]})]})})]})]})},iy=({mood:o="happy",size:t="md",caption:i})=>{const s=o==="alert",l=t==="sm"?"h-14 w-14":"h-20 w-20";return m.jsxs("div",{className:"inline-flex items-center gap-3",children:[m.jsx("div",{className:`relative shrink-0 ${l}`,children:m.jsxs("svg",{viewBox:"0 0 100 100",className:"w-full h-full drop-shadow-md",children:[m.jsxs("defs",{children:[m.jsxs("linearGradient",{id:"hairGrad",x1:"0",y1:"0",x2:"1",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#c4b5fd"}),m.jsx("stop",{offset:"100%",stopColor:"#a78bfa"})]}),m.jsxs("linearGradient",{id:"peachHoodie",x1:"0",y1:"0",x2:"1",y2:"1",children:[m.jsx("stop",{offset:"0%",stopColor:"#fda4af"}),m.jsx("stop",{offset:"100%",stopColor:"#fb923c"})]})]}),m.jsx("circle",{cx:"50",cy:"52",r:"44",fill:s?"rgba(251, 113, 133, 0.18)":"rgba(255, 200, 178, 0.35)"}),m.jsx("path",{d:"M 24 94 C 26 74 36 68 50 68 C 64 68 74 74 76 94 Z",fill:"url(#peachHoodie)",stroke:"#fff",strokeWidth:"2"}),m.jsx("ellipse",{cx:"50",cy:"48",rx:"30",ry:"29",fill:"url(#hairGrad)"}),m.jsx("circle",{cx:"50",cy:"50",r:"22",fill:"#fff1e6",stroke:"#fbcfe8",strokeWidth:"1.5"}),m.jsx("ellipse",{cx:"35",cy:"55",rx:"4.5",ry:"2.5",fill:"#fda4af",opacity:"0.7"}),m.jsx("ellipse",{cx:"65",cy:"55",rx:"4.5",ry:"2.5",fill:"#fda4af",opacity:"0.7"}),s?m.jsxs(m.Fragment,{children:[m.jsx("circle",{cx:"40",cy:"48",r:"4",fill:"none",stroke:"#4c1d95",strokeWidth:"2"}),m.jsx("circle",{cx:"40",cy:"48",r:"1.5",fill:"#4c1d95"}),m.jsx("circle",{cx:"60",cy:"48",r:"4",fill:"none",stroke:"#4c1d95",strokeWidth:"2"}),m.jsx("circle",{cx:"60",cy:"48",r:"1.5",fill:"#4c1d95"}),m.jsx("ellipse",{cx:"50",cy:"58",rx:"3",ry:"3.5",fill:"#f43f5e"})]}):m.jsxs(m.Fragment,{children:[m.jsx("ellipse",{cx:"40",cy:"48",rx:"3.4",ry:"4.4",fill:"#3b0764"}),m.jsx("circle",{cx:"38.8",cy:"46.4",r:"1.4",fill:"#ffffff"}),m.jsx("circle",{cx:"41.2",cy:"49.5",r:"0.8",fill:"#ffffff"}),m.jsx("ellipse",{cx:"60",cy:"48",rx:"3.4",ry:"4.4",fill:"#3b0764"}),m.jsx("circle",{cx:"58.8",cy:"46.4",r:"1.4",fill:"#ffffff"}),m.jsx("circle",{cx:"61.2",cy:"49.5",r:"0.8",fill:"#ffffff"}),m.jsx("path",{d:"M 46 56 Q 50 60 54 56",fill:"none",stroke:"#be185d",strokeWidth:"2",strokeLinecap:"round"})]}),m.jsx("path",{d:"M 24 44 C 28 24 72 24 76 44 C 66 36 58 42 50 35 C 42 42 34 36 24 44 Z",fill:"url(#hairGrad)"}),m.jsx("rect",{x:"62",y:"29",width:"10",height:"7",rx:"2",fill:"#fb923c",stroke:"#fff",strokeWidth:"1.2"}),m.jsx("path",{d:"M 22 48 C 22 22 78 22 78 48",fill:"none",stroke:"#ffffff",strokeWidth:"3.5",strokeLinecap:"round"}),m.jsx("rect",{x:"17",y:"42",width:"8",height:"15",rx:"4",fill:"#fb7185",stroke:"#fff",strokeWidth:"1.5"}),m.jsx("rect",{x:"75",y:"42",width:"8",height:"15",rx:"4",fill:"#fb7185",stroke:"#fff",strokeWidth:"1.5"})]})}),i&&m.jsx("div",{className:"rounded-2xl rounded-tl-sm bg-white/90 border border-rose-200 px-3 py-2 shadow-sm text-xs font-medium text-slate-700 max-w-[230px]",children:i})]})},Eb=({params:o,analysis:t,mode:i,onSelectScenario:s})=>{const[l,u]=se.useState("timing"),[d,h]=se.useState(!1),[p,g]=se.useState(null),v=se.useMemo(()=>_b(o,t,i),[o,t,i]),x=async()=>{try{await navigator.clipboard.writeText(v),h(!0),setTimeout(()=>h(!1),1800)}catch{}},_=()=>{const T=new Blob([v],{type:"text/plain;charset=utf-8"}),A=URL.createObjectURL(T),M=document.createElement("a");M.href=A,M.download="chronogate_signoff.sdc",M.click(),URL.revokeObjectURL(A)},E=kv.filter(T=>T.checkPassed(o,t)).length;return m.jsxs("aside",{className:"obsidian-glass rounded-md p-3 flex flex-col gap-3 h-full justify-between",children:[m.jsxs("div",{className:"space-y-3",children:[m.jsxs("div",{className:"obsidian-subpanel grid grid-cols-3 gap-1 rounded p-1",children:[m.jsxs("button",{type:"button",onClick:()=>u("timing"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="timing"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx(nb,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:"STA"})]}),m.jsxs("button",{type:"button",onClick:()=>u("sdc"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="sdc"?"hw-key-active text-purple-300":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx($_,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:".SDC"})]}),m.jsxs("button",{type:"button",onClick:()=>u("challenges"),className:`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${l==="challenges"?"hw-key-active text-amber-300":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx(qM,{className:"h-3.5 w-3.5"}),m.jsxs("span",{children:["LAB ",E,"/3"]})]})]}),l==="timing"&&m.jsxs("div",{className:"space-y-2.5",children:[m.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[m.jsxs("div",{className:"flex items-center justify-between mb-2",children:[m.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"Setup Slack (Max)"}),m.jsxs("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${t.setupMet?"text-emerald-400":"text-rose-400"}`,children:[t.setupSlackNs>=0?"+":"",t.setupSlackNs.toFixed(2)," ns"]})]}),i==="student"?m.jsx("p",{className:"text-[11.5px] text-zinc-700 leading-relaxed",children:t.setupMet?"Data arrives cleanly before the capture clock edge minus setup time.":"Data arrives too late. Lower T_comb, increase T_clk, or use Multi-Cycle Path."}):m.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"REQ (N·Tclk+Tsk-Tsu-Jit)"}),m.jsxs("span",{className:"text-amber-300",children:[t.requiredSetupNs.toFixed(2)," ns"]})]}),m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"ARR ((Tc2q+Tcomb)·OCV+)"}),m.jsxs("span",{className:"text-teal-300",children:[t.maxArrivalNs.toFixed(2)," ns"]})]})]})]}),m.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[m.jsxs("div",{className:"flex items-center justify-between mb-2",children:[m.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"Hold Slack (Min)"}),m.jsxs("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-sm font-bold tabular-nums ${t.holdMet?"text-emerald-400":"text-rose-400"}`,children:[t.holdSlackNs>=0?"+":"",t.holdSlackNs.toFixed(2)," ns"]})]}),i==="student"?m.jsx("p",{className:"text-[11.5px] text-zinc-700 leading-relaxed",children:t.holdMet?"New data holds steady long enough after the clock edge.":"Hold race condition! New data overwrites FF too fast. Increase T_comb or reduce +T_skew."}):m.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"ARR ((Tc2q+Tcomb)·OCV-)"}),m.jsxs("span",{className:"text-teal-300",children:[t.minArrivalNs.toFixed(2)," ns"]})]}),m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"REQ (Tskew+Thold+Jit)"}),m.jsxs("span",{className:"text-amber-300",children:[t.requiredHoldNs.toFixed(2)," ns"]})]})]})]}),m.jsxs("div",{className:"obsidian-subpanel rounded p-3",children:[m.jsxs("div",{className:"flex items-center justify-between mb-2",children:[m.jsx("span",{className:"font-mono text-[10.5px] font-bold tracking-[0.12em] text-zinc-800 uppercase",children:"CDC MTBF Meter"}),m.jsx("span",{className:`oled-well rounded px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${t.mtbfSafe?"text-emerald-400":"text-rose-400"}`,children:t.mtbfFormatted})]}),m.jsxs("div",{className:"oled-well rounded p-2 font-mono text-[10.5px] tabular-nums space-y-1 text-zinc-300",children:[m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"Resolution Tr"}),m.jsxs("span",{className:"text-purple-300",children:[t.resolutionTimeNs.toFixed(2)," ns"]})]}),m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"Flop Tau (τ)"}),m.jsxs("span",{children:[o.tauPs," ps"]})]}),m.jsxs("div",{className:"flex justify-between",children:[m.jsx("span",{className:"text-zinc-500",children:"CDC Signoff"}),m.jsx("span",{className:t.mtbfSafe?"text-emerald-400":"text-rose-400",children:o.isAsyncDomain&&o.topology==="single_ff"?"UNSYNCHRONIZED FAIL":t.mtbfSafe?"PASS (≥100 YRS)":"LOW MTBF RISK"})]})]})]}),i==="student"&&m.jsx("div",{className:"obsidian-subpanel rounded-xl p-2.5",children:m.jsx(iy,{mood:t.timingMet?"happy":"alert",size:"sm",caption:t.timingMet?"Timing is clean. Switch to Signoff for OCV, Jitter & .SDC export.":"Check Setup/Hold above and adjust the faders on the left."})})]}),l==="sdc"&&m.jsxs("div",{className:"space-y-2.5",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsx("span",{className:"font-mono text-[10.5px] font-bold text-zinc-800 uppercase tracking-[0.12em]",children:"Synopsys .SDC Output"}),m.jsxs("div",{className:"flex items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:x,className:"hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-zinc-800",children:[d?m.jsx(ZM,{className:"h-3 w-3 text-emerald-600"}):m.jsx(QM,{className:"h-3 w-3"}),m.jsx("span",{children:d?"COPIED":"COPY"})]}),m.jsxs("button",{type:"button",onClick:_,className:"hw-key inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-[10.5px] font-bold text-purple-800",children:[m.jsx(tb,{className:"h-3 w-3"}),m.jsx("span",{children:"SAVE .SDC"})]})]})]}),m.jsx("pre",{className:"oled-well rounded p-3 font-mono text-[10.5px] leading-relaxed text-emerald-300/90 overflow-x-auto whitespace-pre",children:v})]}),l==="challenges"&&m.jsx("div",{className:"space-y-2.5",children:kv.map(T=>{const A=T.checkPassed(o,t),M=p===T.id;return m.jsxs("div",{className:`obsidian-subpanel rounded p-2.5 space-y-2 border ${A?"border-emerald-600/50 bg-emerald-500/10":"border-[#c2beb4]"}`,children:[m.jsxs("div",{className:"flex items-start justify-between gap-2",children:[m.jsxs("div",{children:[m.jsxs("div",{className:"flex items-center gap-1.5",children:[A?m.jsx(Qs,{className:"h-3.5 w-3.5 text-emerald-600 shrink-0"}):m.jsx(hb,{className:"h-3.5 w-3.5 text-orange-600 shrink-0"}),m.jsx("h3",{className:"text-xs font-bold text-zinc-900",children:T.title})]}),m.jsxs("span",{className:"inline-block mt-1 font-mono text-[9.5px] text-zinc-600 uppercase",children:["[",T.difficulty,"]"]})]}),m.jsxs("button",{type:"button",onClick:()=>s(T.scenarioId),className:"hw-key inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 font-mono text-[10px] font-bold text-teal-800 uppercase",children:[m.jsx(ey,{className:"h-3 w-3"}),m.jsx("span",{children:"LOAD"})]})]}),m.jsx("p",{className:"text-[11px] text-zinc-700 leading-relaxed",children:T.objective}),m.jsxs("div",{className:"font-mono text-[10px] text-zinc-600 flex items-center gap-1.5",children:[m.jsx(cb,{className:"h-3 w-3 text-emerald-700 shrink-0"}),m.jsx("span",{children:T.criteriaText})]}),m.jsxs("div",{children:[m.jsxs("button",{type:"button",onClick:()=>g(M?null:T.id),className:"inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-700 hover:text-orange-900 uppercase",children:[m.jsx(Q_,{className:"h-3 w-3"}),m.jsx("span",{children:M?"HIDE HINT":"SHOW HINT"})]}),M&&m.jsx("p",{className:"oled-well mt-1.5 rounded p-2 text-[11px] text-amber-200/90 leading-relaxed",children:T.hint})]})]},T.id)})})]}),m.jsxs("div",{className:"oled-well rounded px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-400 tabular-nums uppercase",children:[m.jsxs("span",{children:["MODE: ",i==="senior"?"SIGNOFF_RTL":"GUIDED"]}),m.jsxs("span",{className:"text-teal-300",children:["F_MAX:"," ",(1e3/Math.max(.5,t.maxArrivalNs+o.tSetup+t.effectiveJitter-o.tSkew)).toFixed(0)," ","MHz"]})]})]})},Tb=({onApplyDetectedSignals:o})=>{const t=se.useRef(null),i=se.useRef(null),s=se.useRef(null),l=se.useRef(null),u=se.useRef(null),d=se.useRef(null),h=se.useRef(0),[p,g]=se.useState(!1),[v,x]=se.useState(!0),[_,E]=se.useState({edgeDensityPct:0,nodeCount:0,estTcomb:4.2,estTclk:10,estJitter:.15,status:"IDLE"}),T=se.useCallback((I,L)=>{const z=i.current;if(!z)return;const w=z.getContext("2d",{willReadFrequently:!0});if(!w)return;const y=z.width,N=z.height;w.drawImage(I,0,0,y,N);const F=w.getImageData(0,0,y,N).data,Y=16,Q=10,V=Math.floor(y/Y),it=Math.floor(N/Q),et=[];let j=0;for(let lt=0;lt<Q;lt++)for(let St=0;St<Y;St++){let xt=0;const Bt=St*V,vt=lt*it;for(let wt=vt+2;wt<vt+it-2;wt+=3)for(let mt=Bt+2;mt<Bt+V-2;mt+=3){const Ct=(wt*y+mt)*4,te=(wt*y+(mt+2))*4,Zt=((wt+2)*y+mt)*4,fe=.299*F[Ct]+.587*F[Ct+1]+.114*F[Ct+2],Yt=.299*F[te]+.587*F[te+1]+.114*F[te+2],we=.299*F[Zt]+.587*F[Zt+1]+.114*F[Zt+2],he=Math.abs(fe-Yt)+Math.abs(fe-we);he>30&&(xt+=he)}j+=xt,et.push({cx:Bt+V/2,cy:vt+it/2,score:xt})}w.fillStyle="rgba(20, 12, 28, 0.22)",w.fillRect(0,0,y,N),w.strokeStyle="rgba(255, 180, 162, 0.2)",w.lineWidth=1;for(let lt=1;lt<4;lt++)w.beginPath(),w.moveTo(y*lt/4,0),w.lineTo(y*lt/4,N),w.stroke();const G=[...et].sort((lt,St)=>St.score-lt.score),nt=[],at=["TP1: CLK_L","TP2: DATA_D","TP3: OUT_Q"],ft=["#a78bfa","#fb923c","#34d399"];for(const lt of G){if(nt.length>=3)break;if(!nt.some(xt=>Math.hypot(xt.cx-lt.cx,xt.cy-lt.cy)<55)&&lt.score>90){const xt=nt.length;nt.push({cx:lt.cx,cy:lt.cy,label:at[xt],color:ft[xt]})}}if(nt.length>=2){w.save(),w.strokeStyle="rgba(251, 146, 60, 0.85)",w.lineWidth=1.8,w.setLineDash([5,4]),w.lineDashOffset=-(L*18),w.beginPath(),w.moveTo(nt[0].cx,nt[0].cy);for(let lt=1;lt<nt.length;lt++)w.lineTo(nt[lt].cx,nt[lt].cy);w.stroke(),w.restore()}nt.forEach((lt,St)=>{w.strokeStyle=lt.color,w.lineWidth=1.8,w.strokeRect(lt.cx-14,lt.cy-14,28,28),w.beginPath(),w.arc(lt.cx,lt.cy,3.5,0,Math.PI*2),w.fillStyle=lt.color,w.fill(),w.fillStyle="rgba(24, 16, 36, 0.88)",w.fillRect(lt.cx-34,lt.cy-32,70,15),w.strokeStyle=lt.color,w.strokeRect(lt.cx-34,lt.cy-32,70,15),w.fillStyle=lt.color,w.font='bold 9px "JetBrains Mono", monospace',w.fillText(lt.label,lt.cx-30,lt.cy-21),w.beginPath();for(let xt=0;xt<=28;xt+=2){const Bt=(xt+Math.floor(L*10)+St*4)%12<6,vt=lt.cy+20+(Bt?-4:4);xt===0?w.moveTo(lt.cx-14+xt,vt):w.lineTo(lt.cx-14+xt,vt)}w.strokeStyle=lt.color,w.lineWidth=1.6,w.stroke()});const Nt=et.filter(lt=>lt.score>400).length,Ut=Math.min(98,Math.round(j/11e4*100)),Ft=Number((1.2+Ut/100*8.4).toFixed(1)),U=Number(Math.max(4,Ft+2.4).toFixed(1)),K=Number((.06+Ut/100*.28).toFixed(2));E(lt=>({...lt,edgeDensityPct:Ut,nodeCount:Nt,estTcomb:Ft,estTclk:U,estJitter:K}));const pt=performance.now();v&&pt-h.current>450&&(h.current=pt,o({tComb:Ft,tClk:U,tJitter:K}))},[o,v]),A=se.useCallback(()=>{d.current&&cancelAnimationFrame(d.current),d.current=null,l.current&&(l.current.getTracks().forEach(I=>I.stop()),l.current=null),t.current&&(t.current.srcObject=null),g(!1)},[]),M=async()=>{if(A(),u.current=null,!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){E(I=>({...I,status:"CAM_DENIED",errorMsg:"Camera API requires HTTPS or localhost permission. Use UPLOAD CIRCUIT or DEMO PCB below!"}));return}try{let I;try{I=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:640},height:{ideal:360}},audio:!1})}catch{I=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})}l.current=I;const L=t.current;L&&(L.srcObject=I,L.onloadedmetadata=()=>{L.play().catch(()=>{})},await L.play().catch(()=>{})),g(!0),E(z=>({...z,status:"CAM_LIVE",errorMsg:void 0}))}catch(I){g(!1),E(L=>({...L,status:"CAM_DENIED",errorMsg:I instanceof Error?`Camera blocked or not found (${I.message}). Click UPLOAD CIRCUIT or DEMO PCB!`:"Camera blocked or not found. Click UPLOAD CIRCUIT or DEMO PCB!"}))}},b=()=>{A();const I=document.createElement("canvas");I.width=560,I.height=180;const L=I.getContext("2d");L.fillStyle="#1b382b",L.fillRect(0,0,560,180),L.strokeStyle="#fbbf24",L.lineWidth=3,L.beginPath(),L.moveTo(40,90),L.lineTo(520,90),L.stroke(),[110,280,440].forEach(w=>{L.fillStyle="#1e1b2e",L.fillRect(w-32,52,64,76),L.strokeStyle="#f8fafc",L.strokeRect(w-32,52,64,76)});const z=new Image;z.onload=()=>{u.current=z,E(w=>({...w,status:"IMAGE_LOADED",errorMsg:void 0})),T(z,0)},z.src=I.toDataURL()};se.useEffect(()=>{if(!p&&!u.current)return;let I=!0,L=0;const z=()=>{if(I){if(L+=1,L%3===0){const w=L*.05;p&&t.current&&t.current.readyState>=2?T(t.current,w):u.current&&T(u.current,w)}d.current=requestAnimationFrame(z)}};return d.current=requestAnimationFrame(z),()=>{I=!1,d.current&&cancelAnimationFrame(d.current)}},[p,T]),se.useEffect(()=>()=>A(),[A]);const O=I=>{var y;const L=(y=I.target.files)==null?void 0:y[0];if(!L)return;A();const z=URL.createObjectURL(L),w=new Image;w.onload=()=>{u.current=w,E(N=>({...N,status:"IMAGE_LOADED",errorMsg:void 0})),T(w,0),URL.revokeObjectURL(z)},w.src=z};return m.jsxs("div",{className:"space-y-2.5",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rose-200/80",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx($M,{className:"h-3.5 w-3.5 text-rose-500"}),m.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.12em] text-slate-800 uppercase",children:"Optical Circuit Probe (Camera / Image)"})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:p?A:M,className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase transition-all ${p?"bg-rose-500 text-white shadow-md":"hw-key text-slate-800"}`,children:[p?m.jsx(YM,{className:"h-3.5 w-3.5"}):m.jsx(Xu,{className:"h-3.5 w-3.5 text-rose-500"}),m.jsx("span",{children:p?"STOP CAM":"CAMERA ON"})]}),m.jsxs("button",{type:"button",onClick:()=>{var I;return(I=s.current)==null?void 0:I.click()},className:"hw-key inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-slate-800 uppercase",children:[m.jsx(pb,{className:"h-3.5 w-3.5 text-violet-500"}),m.jsx("span",{children:"UPLOAD CIRCUIT"})]}),m.jsxs("button",{type:"button",onClick:b,className:"hw-key inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-amber-700 uppercase",children:[m.jsx(fb,{className:"h-3.5 w-3.5 text-amber-500"}),m.jsx("span",{children:"DEMO PCB"})]}),m.jsxs("label",{className:"hw-key inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 cursor-pointer font-mono text-[10px] font-bold text-slate-700 uppercase",children:[m.jsx("input",{type:"checkbox",checked:v,onChange:I=>x(I.target.checked),className:"h-3 w-3 accent-rose-500"}),m.jsx(sb,{className:"h-3 w-3 text-emerald-500"}),m.jsx("span",{children:"SYNC SCOPE"})]}),m.jsx("input",{ref:s,type:"file",accept:"image/*",onChange:O,className:"hidden"})]})]}),m.jsx("video",{ref:t,autoPlay:!0,playsInline:!0,muted:!0,className:"absolute w-px h-px opacity-0 pointer-events-none"}),m.jsxs("div",{className:"oled-well rounded-xl relative overflow-hidden",children:[m.jsx("canvas",{ref:i,width:560,height:180,className:"w-full h-[170px] object-cover block"}),_.status==="IDLE"&&m.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center px-4",children:[m.jsx("p",{className:"font-mono text-[11px] font-semibold text-rose-300 uppercase tracking-wider",children:"OPTICAL PROBE STANDBY"}),m.jsxs("p",{className:"font-mono text-[10px] text-slate-300 mt-1 max-w-md",children:["Click ",m.jsx("strong",{className:"text-white",children:"CAMERA ON"})," and show your circuit,"," ",m.jsx("strong",{className:"text-white",children:"UPLOAD CIRCUIT"}),", or try"," ",m.jsx("strong",{className:"text-amber-300",children:"DEMO PCB"})," to stream live probe signals!"]})]}),_.status==="CAM_DENIED"&&_.errorMsg&&m.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-[#1c1326]/90",children:m.jsx("p",{className:"font-mono text-[10.5px] text-rose-300 max-w-md",children:_.errorMsg})})]}),m.jsxs("div",{className:"oled-well rounded-lg px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-slate-200 uppercase",children:[m.jsxs("span",{children:["NODES: ",m.jsx("strong",{className:"text-violet-300",children:_.nodeCount})]}),m.jsxs("span",{children:["TRACE DENSITY: ",m.jsxs("strong",{className:"text-amber-300",children:[_.edgeDensityPct,"%"]})]}),m.jsxs("span",{children:["EST T_COMB: ",m.jsxs("strong",{className:"text-emerald-300",children:[_.estTcomb.toFixed(1)," ns"]})]}),m.jsxs("span",{children:["EST T_CLK: ",m.jsxs("strong",{className:"text-rose-300",children:[_.estTclk.toFixed(1)," ns"]})]})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const om="188",Ab=0,Vv=1,Cb=2,Iu=1,ay=2,Ml=3,tr=0,ai=1,Oa=2,co=0,Tl=1,jv=2,Xv=3,Wv=4,Rb=5,oo=100,wb=101,Nb=102,Db=103,Lb=104,Ub=200,Ob=201,Pb=202,Ib=203,sy=204,ry=205,zb=206,Fb=207,Bb=208,Hb=209,Gb=210,kb=211,Vb=212,jb=213,Xb=214,xp=0,vp=1,_p=2,wl=3,yp=4,Sp=5,Mp=6,bp=7,oy=0,Wb=1,qb=2,Fa=0,ly=1,cy=2,uy=3,lm=4,fy=5,dy=6,hy=7,py=300,bs=301,er=302,zu=303,Fu=304,Ep=1e3,za=1001,Tp=1002,xn=1003,zh=1004,qv=1005,ii=1006,Yb=1007,fo=1008,xi=1009,my=1010,gy=1011,Nl=1012,cm=1013,da=1014,ji=1015,ha=1016,um=1017,fm=1018,ho=1020,xy=35902,vy=35899,_y=1021,yy=1022,ua=1023,Ha=1026,Pa=1027,Sy=1028,dm=1029,nr=1030,hm=1031,pm=1033,Bu=33776,Hu=33777,Gu=33778,ku=33779,Ap=35840,Cp=35841,Rp=35842,wp=35843,Np=36196,Dp=37492,Lp=37496,Up=37488,Op=37489,qu=37490,Pp=37491,Ip=37808,zp=37809,Fp=37810,Bp=37811,Hp=37812,Gp=37813,kp=37814,Vp=37815,jp=37816,Xp=37817,Wp=37818,qp=37819,Yp=37820,Zp=37821,Kp=36492,Jp=36494,Qp=36495,$p=36283,tm=36284,Yu=36285,em=36286,Zb=3200,nm=0,Kb=1,Ms="",wi="srgb",Zu="srgb-linear",Ku="linear",Je="srgb",Fh=7680,Jb=519,Qb=512,$b=513,tE=514,My=515,eE=516,nE=517,by=518,Ey=519,iE=35044,Yv="300 es",Xi=2e3,Dl=2001;function aE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ju(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function sE(){const o=Ju("canvas");return o.style.display="block",o}const Zv={};function Kv(...o){const t="THREE."+o.shift();console.log(t,...o)}function Ty(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ge(...o){o=Ty(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Xe(...o){o=Ty(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Wi(...o){const t=o.join(" ");t in Zv||(Zv[t]=!0,ge(...o))}function rE(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const oE={[xp]:xp,[_p]:Mp,[yp]:yp,[wl]:Sp,[vp]:vp,[Mp]:_p,[bp]:bp,[Sp]:wl};class ar{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=Math.PI/180,im=180/Math.PI;function Ul(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Ce(o,t,i){return Math.max(t,Math.min(i,o))}function lE(o,t){return(o%t+t)%t}function Bh(o,t,i){return(1-i)*o+i*t}function am(o){return Math.pow(2,Math.floor(Math.log2(o)))}function mm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cE(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=mm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function uE(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=mm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Tm=class Tm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ce(this.x,t.x,i.x),this.y=Ce(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ce(this.x,t,i),this.y=Ce(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ce(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,d=this.y-t.y;return this.x=u*s-d*l+t.x,this.y=u*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tm.prototype.isVector2=!0;let le=Tm;class go{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,d,h){let p=s[l+0],g=s[l+1],v=s[l+2],x=s[l+3],_=u[d+0],E=u[d+1],T=u[d+2],A=u[d+3];if(x!==A||p!==_||g!==E||v!==T){let M=p*_+g*E+v*T+x*A;M<0&&(_=-_,E=-E,T=-T,A=-A,M=-M);let b=1-h;if(M<.9995){const O=Math.acos(M),I=Math.sin(O);b=Math.sin(b*O)/I,h=Math.sin(h*O)/I,p=p*b+_*h,g=g*b+E*h,v=v*b+T*h,x=x*b+A*h}else{p=p*b+_*h,g=g*b+E*h,v=v*b+T*h,x=x*b+A*h;const O=1/Math.sqrt(p*p+g*g+v*v+x*x);p*=O,g*=O,v*=O,x*=O}}t[i]=p,t[i+1]=g,t[i+2]=v,t[i+3]=x}static multiplyQuaternionsFlat(t,i,s,l,u,d){const h=s[l],p=s[l+1],g=s[l+2],v=s[l+3],x=u[d],_=u[d+1],E=u[d+2],T=u[d+3];return t[i]=h*T+v*x+p*E-g*_,t[i+1]=p*T+v*_+g*x-h*E,t[i+2]=g*T+v*E+h*_-p*x,t[i+3]=v*T-h*x-p*_-g*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,d=t._order,h=Math.cos,p=Math.sin,g=h(s/2),v=h(l/2),x=h(u/2),_=p(s/2),E=p(l/2),T=p(u/2);switch(d){case"XYZ":this._x=_*v*x+g*E*T,this._y=g*E*x-_*v*T,this._z=g*v*T+_*E*x,this._w=g*v*x-_*E*T;break;case"YXZ":this._x=_*v*x+g*E*T,this._y=g*E*x-_*v*T,this._z=g*v*T-_*E*x,this._w=g*v*x+_*E*T;break;case"ZXY":this._x=_*v*x-g*E*T,this._y=g*E*x+_*v*T,this._z=g*v*T+_*E*x,this._w=g*v*x-_*E*T;break;case"ZYX":this._x=_*v*x-g*E*T,this._y=g*E*x+_*v*T,this._z=g*v*T-_*E*x,this._w=g*v*x+_*E*T;break;case"YZX":this._x=_*v*x+g*E*T,this._y=g*E*x+_*v*T,this._z=g*v*T-_*E*x,this._w=g*v*x-_*E*T;break;case"XZY":this._x=_*v*x-g*E*T,this._y=g*E*x-_*v*T,this._z=g*v*T+_*E*x,this._w=g*v*x+_*E*T;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],g=i[2],v=i[6],x=i[10],_=s+h+x;if(_>0){const E=.5/Math.sqrt(_+1);this._w=.25/E,this._x=(v-p)*E,this._y=(u-g)*E,this._z=(d-l)*E}else if(s>h&&s>x){const E=2*Math.sqrt(1+s-h-x);this._w=(v-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+g)/E}else if(h>x){const E=2*Math.sqrt(1+h-s-x);this._w=(u-g)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+v)/E}else{const E=2*Math.sqrt(1+x-s-h);this._w=(d-l)/E,this._x=(u+g)/E,this._y=(p+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,d=t._w,h=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+d*h+l*g-u*p,this._y=l*v+d*p+u*h-s*g,this._z=u*v+d*g+s*p-l*h,this._w=d*v-s*h-l*p-u*g,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let p=1-i;if(h<.9995){const g=Math.acos(h),v=Math.sin(g);p=Math.sin(p*g)/v,i=Math.sin(i*g)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Am=class Am{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Jv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Jv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,d=t.y,h=t.z,p=t.w,g=2*(d*l-h*s),v=2*(h*i-u*l),x=2*(u*s-d*i);return this.x=i+p*g+d*x-h*v,this.y=s+p*v+h*g-u*x,this.z=l+p*x+u*v-d*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ce(this.x,t.x,i.x),this.y=Ce(this.y,t.y,i.y),this.z=Ce(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ce(this.x,t,i),this.y=Ce(this.y,t,i),this.z=Ce(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Ce(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Am.prototype.isVector3=!0;let Z=Am;const Hh=new Z,Jv=new go,Cm=class Cm{constructor(t,i,s,l,u,d,h,p,g){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,d,h,p,g)}set(t,i,s,l,u,d,h,p,g){const v=this.elements;return v[0]=t,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=p,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],g=s[1],v=s[4],x=s[7],_=s[2],E=s[5],T=s[8],A=l[0],M=l[3],b=l[6],O=l[1],I=l[4],L=l[7],z=l[2],w=l[5],y=l[8];return u[0]=d*A+h*O+p*z,u[3]=d*M+h*I+p*w,u[6]=d*b+h*L+p*y,u[1]=g*A+v*O+x*z,u[4]=g*M+v*I+x*w,u[7]=g*b+v*L+x*y,u[2]=_*A+E*O+T*z,u[5]=_*M+E*I+T*w,u[8]=_*b+E*L+T*y,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],v=t[8];return i*d*v-i*h*g-s*u*v+s*h*p+l*u*g-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],v=t[8],x=v*d-h*g,_=h*p-v*u,E=g*u-d*p,T=i*x+s*_+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(l*g-v*s)*A,t[2]=(h*s-l*d)*A,t[3]=_*A,t[4]=(v*i-l*p)*A,t[5]=(l*u-h*i)*A,t[6]=E*A,t[7]=(s*p-g*i)*A,t[8]=(d*i-s*u)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(s*p,s*g,-s*(p*d+g*h)+d+t,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(t,i){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,i)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,i){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cm.prototype.isMatrix3=!0;let ve=Cm;const Gh=new ve,Qv=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$v=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fE(){const o={enabled:!0,workingColorSpace:Zu,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Je&&(l.r=Ba(l.r),l.g=Ba(l.g),l.b=Ba(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Je&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ms?Ku:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Zu]:{primaries:t,whitePoint:s,transfer:Ku,toXYZ:Qv,fromXYZ:$v,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:s,transfer:Je,toXYZ:Qv,fromXYZ:$v,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),o}const Fe=fE();function Ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Zr;class dE{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Zr===void 0&&(Zr=Ju("canvas")),Zr.width=t.width,Zr.height=t.height;const l=Zr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Zr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ju("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ba(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ba(i[s]/255)*255):i[s]=Ba(i[s]);return{data:i,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hE=0;class gm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=Ul(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(kh(l[d].image)):u.push(kh(l[d]))}else u=kh(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function kh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?dE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let pE=0;const Vh=new Z;class jn extends ar{constructor(t=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=za,l=za,u=ii,d=fo,h=ua,p=xi,g=jn.DEFAULT_ANISOTROPY,v=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=Ul(),this.name="",this.source=new gm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ge(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==py)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ep:t.x=t.x-Math.floor(t.x);break;case za:t.x=t.x<0?0:1;break;case Tp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ep:t.y=t.y-Math.floor(t.y);break;case za:t.y=t.y<0?0:1;break;case Tp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=py;jn.DEFAULT_ANISOTROPY=1;const Rm=class Rm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Ce(t.w,-1,1);this.w=2*Math.acos(i);const s=Math.sqrt(1-i*i);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/s,this.y=t.y/s,this.z=t.z/s),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,g=p[0],v=p[4],x=p[8],_=p[1],E=p[5],T=p[9],A=p[2],M=p[6],b=p[10];if(Math.abs(v-_)<.01&&Math.abs(x-A)<.01&&Math.abs(T-M)<.01){if(Math.abs(v+_)<.1&&Math.abs(x+A)<.1&&Math.abs(T+M)<.1&&Math.abs(g+E+b-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(g+1)/2,L=(E+1)/2,z=(b+1)/2,w=(v+_)/4,y=(x+A)/4,N=(T+M)/4;return I>L&&I>z?I<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(I),l=w/s,u=y/s):L>z?L<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(L),s=w/l,u=N/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=y/u,l=N/u),this.set(s,l,u,i),this}let O=Math.sqrt((M-T)*(M-T)+(x-A)*(x-A)+(_-v)*(_-v));return Math.abs(O)<.001&&(O=1),this.x=(M-T)/O,this.y=(x-A)/O,this.z=(_-v)/O,this.w=Math.acos((g+E+b-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ce(this.x,t.x,i.x),this.y=Ce(this.y,t.y,i.y),this.z=Ce(this.z,t.z,i.z),this.w=Ce(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ce(this.x,t,i),this.y=Ce(this.y,t,i),this.z=Ce(this.z,t,i),this.w=Ce(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rm.prototype.isVector4=!0;let cn=Rm;class mE extends ar{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new cn(0,0,t,i),this.scissorTest=!1,this.viewport=new cn(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new jn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let u=0,d=this.textures.length;u<d;u++){const h=this.textures[u],p=h.images?h.images[0]:h.image;p.width=t,p.height=i,p.depth=s,h.isData3DTexture!==!0&&(h.isArrayTexture=p.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=s),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new gm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fa extends mE{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Ay extends jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gE extends jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const nf=class nf{constructor(t,i,s,l,u,d,h,p,g,v,x,_,E,T,A,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,d,h,p,g,v,x,_,E,T,A,M)}set(t,i,s,l,u,d,h,p,g,v,x,_,E,T,A,M){const b=this.elements;return b[0]=t,b[4]=i,b[8]=s,b[12]=l,b[1]=u,b[5]=d,b[9]=h,b[13]=p,b[2]=g,b[6]=v,b[10]=x,b[14]=_,b[3]=E,b[7]=T,b[11]=A,b[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Kr.setFromMatrixColumn(t,0).length(),u=1/Kr.setFromMatrixColumn(t,1).length(),d=1/Kr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(u),x=Math.sin(u);if(t.order==="XYZ"){const _=d*v,E=d*x,T=h*v,A=h*x;i[0]=p*v,i[4]=-p*x,i[8]=g,i[1]=E+T*g,i[5]=_-A*g,i[9]=-h*p,i[2]=A-_*g,i[6]=T+E*g,i[10]=d*p}else if(t.order==="YXZ"){const _=p*v,E=p*x,T=g*v,A=g*x;i[0]=_+A*h,i[4]=T*h-E,i[8]=d*g,i[1]=d*x,i[5]=d*v,i[9]=-h,i[2]=E*h-T,i[6]=A+_*h,i[10]=d*p}else if(t.order==="ZXY"){const _=p*v,E=p*x,T=g*v,A=g*x;i[0]=_-A*h,i[4]=-d*x,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*v,i[9]=A-_*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const _=d*v,E=d*x,T=h*v,A=h*x;i[0]=p*v,i[4]=T*g-E,i[8]=_*g+A,i[1]=p*x,i[5]=A*g+_,i[9]=E*g-T,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const _=d*p,E=d*g,T=h*p,A=h*g;i[0]=p*v,i[4]=A-_*x,i[8]=T*x+E,i[1]=x,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=E*x+T,i[10]=_-A*x}else if(t.order==="XZY"){const _=d*p,E=d*g,T=h*p,A=h*g;i[0]=p*v,i[4]=-x,i[8]=g*v,i[1]=_*x+A,i[5]=d*v,i[9]=E*x-T,i[2]=T*x-E,i[6]=h*v,i[10]=A*x+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xE,t,vE)}lookAt(t,i,s){const l=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),xs.crossVectors(s,mi),xs.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),xs.crossVectors(s,mi)),xs.normalize(),iu.crossVectors(mi,xs),l[0]=xs.x,l[4]=iu.x,l[8]=mi.x,l[1]=xs.y,l[5]=iu.y,l[9]=mi.y,l[2]=xs.z,l[6]=iu.z,l[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],g=s[12],v=s[1],x=s[5],_=s[9],E=s[13],T=s[2],A=s[6],M=s[10],b=s[14],O=s[3],I=s[7],L=s[11],z=s[15],w=l[0],y=l[4],N=l[8],k=l[12],F=l[1],Y=l[5],Q=l[9],V=l[13],it=l[2],et=l[6],j=l[10],G=l[14],nt=l[3],at=l[7],ft=l[11],Nt=l[15];return u[0]=d*w+h*F+p*it+g*nt,u[4]=d*y+h*Y+p*et+g*at,u[8]=d*N+h*Q+p*j+g*ft,u[12]=d*k+h*V+p*G+g*Nt,u[1]=v*w+x*F+_*it+E*nt,u[5]=v*y+x*Y+_*et+E*at,u[9]=v*N+x*Q+_*j+E*ft,u[13]=v*k+x*V+_*G+E*Nt,u[2]=T*w+A*F+M*it+b*nt,u[6]=T*y+A*Y+M*et+b*at,u[10]=T*N+A*Q+M*j+b*ft,u[14]=T*k+A*V+M*G+b*Nt,u[3]=O*w+I*F+L*it+z*nt,u[7]=O*y+I*Y+L*et+z*at,u[11]=O*N+I*Q+L*j+z*ft,u[15]=O*k+I*V+L*G+z*Nt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],d=t[1],h=t[5],p=t[9],g=t[13],v=t[2],x=t[6],_=t[10],E=t[14],T=t[3],A=t[7],M=t[11],b=t[15],O=p*E-g*_,I=h*E-g*x,L=h*_-p*x,z=d*E-g*v,w=d*_-p*v,y=d*x-h*v;return i*(A*O-M*I+b*L)-s*(T*O-M*z+b*w)+l*(T*I-A*z+b*y)-u*(T*L-A*w+M*y)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],g=t[6],v=t[10];return i*(d*v-h*g)-s*(u*v-h*p)+l*(u*g-d*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],v=t[8],x=t[9],_=t[10],E=t[11],T=t[12],A=t[13],M=t[14],b=t[15],O=i*h-s*d,I=i*p-l*d,L=i*g-u*d,z=s*p-l*h,w=s*g-u*h,y=l*g-u*p,N=v*A-x*T,k=v*M-_*T,F=v*b-E*T,Y=x*M-_*A,Q=x*b-E*A,V=_*b-E*M,it=O*V-I*Q+L*Y+z*F-w*k+y*N;if(it===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/it;return t[0]=(h*V-p*Q+g*Y)*et,t[1]=(l*Q-s*V-u*Y)*et,t[2]=(A*y-M*w+b*z)*et,t[3]=(_*w-x*y-E*z)*et,t[4]=(p*F-d*V-g*k)*et,t[5]=(i*V-l*F+u*k)*et,t[6]=(M*L-T*y-b*I)*et,t[7]=(v*y-_*L+E*I)*et,t[8]=(d*Q-h*F+g*N)*et,t[9]=(s*F-i*Q-u*N)*et,t[10]=(T*w-A*L+b*O)*et,t[11]=(x*L-v*w-E*O)*et,t[12]=(h*k-d*Y-p*N)*et,t[13]=(i*Y-s*k+l*N)*et,t[14]=(A*I-T*z-M*O)*et,t[15]=(v*z-x*I+_*O)*et,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=t.x,h=t.y,p=t.z,g=u*d,v=u*h;return this.set(g*d+s,g*h-l*p,g*p+l*h,0,g*h+l*p,v*h+s,v*p-l*d,0,g*p-l*h,v*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,d){return this.set(1,s,u,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,g=u+u,v=d+d,x=h+h,_=u*g,E=u*v,T=u*x,A=d*v,M=d*x,b=h*x,O=p*g,I=p*v,L=p*x,z=s.x,w=s.y,y=s.z;return l[0]=(1-(A+b))*z,l[1]=(E+L)*z,l[2]=(T-I)*z,l[3]=0,l[4]=(E-L)*w,l[5]=(1-(_+b))*w,l[6]=(M+O)*w,l[7]=0,l[8]=(T+I)*y,l[9]=(M-O)*y,l[10]=(1-(_+A))*y,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=Kr.set(l[0],l[1],l[2]).length();const h=Kr.set(l[4],l[5],l[6]).length(),p=Kr.set(l[8],l[9],l[10]).length();u<0&&(d=-d),Hi.copy(this);const g=1/d,v=1/h,x=1/p;return Hi.elements[0]*=g,Hi.elements[1]*=g,Hi.elements[2]*=g,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=x,Hi.elements[9]*=x,Hi.elements[10]*=x,i.setFromRotationMatrix(Hi),s.x=d,s.y=h,s.z=p,this}makePerspective(t,i,s,l,u,d,h=Xi,p=!1){const g=this.elements,v=2*u/(i-t),x=2*u/(s-l),_=(i+t)/(i-t),E=(s+l)/(s-l);let T,A;if(p)T=u/(d-u),A=d*u/(d-u);else if(h===Xi)T=-(d+u)/(d-u),A=-2*d*u/(d-u);else if(h===Dl)T=-d/(d-u),A=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=_,g[12]=0,g[1]=0,g[5]=x,g[9]=E,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=A,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(t,i,s,l,u,d,h=Xi,p=!1){const g=this.elements,v=2/(i-t),x=2/(s-l),_=-(i+t)/(i-t),E=-(s+l)/(s-l);let T,A;if(p)T=1/(d-u),A=d/(d-u);else if(h===Xi)T=-2/(d-u),A=-(d+u)/(d-u);else if(h===Dl)T=-1/(d-u),A=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=0,g[12]=_,g[1]=0,g[5]=x,g[9]=0,g[13]=E,g[2]=0,g[6]=0,g[10]=T,g[14]=A,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};nf.prototype.isMatrix4=!0;let un=nf;const Kr=new Z,Hi=new un,xE=new Z(0,0,0),vE=new Z(1,1,1),xs=new Z,iu=new Z,mi=new Z,t_=new un,e_=new go;class Es{constructor(t=0,i=0,s=0,l=Es.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],v=l[9],x=l[2],_=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-x,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-x,E),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ce(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(_,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-x,u)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,E),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return t_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return e_.setFromEuler(this),this.setFromQuaternion(e_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Es.DEFAULT_ORDER="XYZ";class Cy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _E=0;const n_=new Z,Jr=new go,wa=new un,au=new Z,gl=new Z,yE=new Z,SE=new go,i_=new Z(1,0,0),a_=new Z(0,1,0),s_=new Z(0,0,1),r_={type:"added"},ME={type:"removed"},Qr={type:"childadded",child:null},jh={type:"childremoved",child:null};let Xh=!0,Wh=!0;class si extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=Ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const t=new Z,i=new Es,s=new go,l=new Z(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new un},normalMatrix:{value:new ve}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Cy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Jr.setFromAxisAngle(t,i),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,i){return Jr.setFromAxisAngle(t,i),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(i_,t)}rotateY(t){return this.rotateOnAxis(a_,t)}rotateZ(t){return this.rotateOnAxis(s_,t)}translateOnAxis(t,i){return n_.copy(t).applyQuaternion(this.quaternion),this.position.add(n_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(i_,t)}translateY(t){return this.translateOnAxis(a_,t)}translateZ(t){return this.translateOnAxis(s_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?au.copy(t):au.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(gl,au,this.up):wa.lookAt(au,gl,this.up),this.quaternion.setFromRotationMatrix(wa),l&&(wa.extractRotation(l.matrixWorld),Jr.setFromRotationMatrix(wa),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r_),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ME),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wa.multiply(t.parent.matrixWorld)),t.applyMatrix4(wa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r_),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,t,yE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,SE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}return s}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const x=p[g];u(t.shapes,x)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(t.materials,this.material[p]));l.material=h}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),g=d(t.textures),v=d(t.images),x=d(t.shapes),_=d(t.skeletons),E=d(t.animations),T=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),_.length>0&&(s.skeletons=_),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const p=[];for(const g in h){const v=h[g];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=t}}si.DEFAULT_UP=new Z(0,1,0);class lo extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bE={type:"move"};class qh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){d=!0;for(const A of t.hand.values()){const M=i.getJointPose(A,s),b=this._getHandJoint(g,A);M!==null&&(b.matrix.fromArray(M.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=M.radius),b.visible=M!==null}const v=g.joints["index-finger-tip"],x=g.joints["thumb-tip"],_=v.position.distanceTo(x.position),E=.02,T=.005;g.inputState.pinching&&_>E+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&_<=E-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(bE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new lo;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Yh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Re{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Fe.workingColorSpace){return this.r=t,this.g=i,this.b=s,Fe.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Fe.workingColorSpace){if(t=lE(t,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=Yh(d,u,t+1/3),this.g=Yh(d,u,t),this.b=Yh(d,u,t-1/3)}return Fe.colorSpaceToWorking(this,l),this}setStyle(t,i=wi){function s(u){u!==void 0&&parseFloat(u)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:ge("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=wi){const s=Ry[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return Fe.workingToColorSpace(Vn.copy(this),t),Math.round(Ce(Vn.r*255,0,255))*65536+Math.round(Ce(Vn.g*255,0,255))*256+Math.round(Ce(Vn.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Fe.workingColorSpace){Fe.workingToColorSpace(Vn.copy(this),i);const s=Vn.r,l=Vn.g,u=Vn.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,g;const v=(h+d)/2;if(h===d)p=0,g=0;else{const x=d-h;switch(g=v<=.5?x/(d+h):x/(2-d-h),d){case s:p=(l-u)/x+(l<u?6:0);break;case l:p=(u-s)/x+2;break;case u:p=(s-l)/x+4;break}p/=6}return t.h=p,t.s=g,t.l=v,t}getRGB(t,i=Fe.workingColorSpace){return Fe.workingToColorSpace(Vn.copy(this),i),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=wi){Fe.workingToColorSpace(Vn.copy(this),t);const i=Vn.r,s=Vn.g,l=Vn.b;return t!==wi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+i,Gi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Gi),t.getHSL(qs),Gi.s===0&&(Gi.h=qs.h),qs.s===0&&(qs.h=Gi.h);const s=Bh(Gi.h,qs.h,i),l=Bh(Gi.s,qs.s,i),u=Bh(Gi.l,qs.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new Re;Re.NAMES=Ry;class EE extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new Z,Na=new Z,Zh=new Z,Da=new Z,$r=new Z,to=new Z,o_=new Z,Kh=new Z,Jh=new Z,Qh=new Z,$h=new cn,tp=new cn,ep=new cn;class Ia{constructor(t=new Z,i=new Z,s=new Z){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){ki.subVectors(l,i),Na.subVectors(s,i),Zh.subVectors(t,i);const d=ki.dot(ki),h=ki.dot(Na),p=ki.dot(Zh),g=Na.dot(Na),v=Na.dot(Zh),x=d*g-h*h;if(x===0)return u.set(0,0,0),null;const _=1/x,E=(g*p-h*v)*_,T=(d*v-h*p)*_;return u.set(1-E-T,T,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(t,i,s,l,u,d,h,p){return this.getBarycoord(t,i,s,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Da.x),p.addScaledVector(d,Da.y),p.addScaledVector(h,Da.z),p)}static getInterpolatedAttribute(t,i,s,l,u,d){return $h.setScalar(0),tp.setScalar(0),ep.setScalar(0),$h.fromBufferAttribute(t,i),tp.fromBufferAttribute(t,s),ep.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector($h,u.x),d.addScaledVector(tp,u.y),d.addScaledVector(ep,u.z),d}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),Na.subVectors(t,i),ki.cross(Na).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),Na.subVectors(this.a,this.b),ki.cross(Na).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ia.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ia.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return Ia.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return Ia.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ia.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let d,h;$r.subVectors(l,s),to.subVectors(u,s),Kh.subVectors(t,s);const p=$r.dot(Kh),g=to.dot(Kh);if(p<=0&&g<=0)return i.copy(s);Jh.subVectors(t,l);const v=$r.dot(Jh),x=to.dot(Jh);if(v>=0&&x<=v)return i.copy(l);const _=p*x-v*g;if(_<=0&&p>=0&&v<=0&&p-v>0)return d=p/(p-v),i.copy(s).addScaledVector($r,d);Qh.subVectors(t,u);const E=$r.dot(Qh),T=to.dot(Qh);if(T>=0&&E<=T)return i.copy(u);const A=E*g-p*T;if(A<=0&&g>=0&&T<=0)return h=g/(g-T),i.copy(s).addScaledVector(to,h);const M=v*T-E*x;if(M<=0&&x-v>=0&&E-T>=0)return o_.subVectors(u,l),h=(x-v)/(x-v+(E-T)),i.copy(l).addScaledVector(o_,h);const b=1/(M+A+_);return d=A*b,h=_*b,i.copy(s).addScaledVector($r,d).addScaledVector(to,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ol{constructor(t=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Vi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Vi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Vi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Vi):Vi.fromBufferAttribute(u,d),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),su.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),su.copy(s.boundingBox)),su.applyMatrix4(t.matrixWorld),this.union(su)}const l=t.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xl),ru.subVectors(this.max,xl),eo.subVectors(t.a,xl),no.subVectors(t.b,xl),io.subVectors(t.c,xl),!np(TE,eo,no,io,ru)))return!1;vs.subVectors(no,eo),_s.subVectors(io,no),Ys.subVectors(eo,io);let i=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return np(i,eo,no,io,ru)?(ou.crossVectors(vs,_s),i=[ou.x,ou.y,ou.z],np(i,eo,no,io,ru)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(La),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const La=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Vi=new Z,su=new Ol,eo=new Z,no=new Z,io=new Z,vs=new Z,_s=new Z,Ys=new Z,xl=new Z,ru=new Z,ou=new Z,Zs=new Z,TE=[1,0,0,0,1,0,0,0,1];function np(o,t,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){Zs.fromArray(o,u);const h=l.x*Math.abs(Zs.x)+l.y*Math.abs(Zs.y)+l.z*Math.abs(Zs.z),p=t.dot(Zs),g=i.dot(Zs),v=s.dot(Zs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>h)return!1}return!0}const En=new Z,lu=new le;let AE=0;class $s extends ar{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AE++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=iE,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=t!==void 0?mm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)lu.fromBufferAttribute(this,i),lu.applyMatrix3(t),this.setXY(i,lu.x,lu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix3(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(t),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.transformDirection(t),this.setXYZ(i,En.x,En.y,En.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):cE(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):uE(t,this.array)}}class wy extends $s{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Ny extends $s{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class _n extends $s{constructor(t,i,s){super(new Float32Array(t),i,s)}}const CE=new Ol,vl=new Z,ip=new Z;class af{constructor(t=new Z,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):CE.setFromPoints(t).getCenter(s);let l=0;for(let u=0,d=t.length;u<d;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ip.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(ip)),this.expandByPoint(vl.copy(t.center).sub(ip))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let RE=0;const Ri=new un,ap=new si,ao=new Z,gi=new Ol,_l=new Ol,sa=new Z,cu=new Z,uu=new Z;class Di extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(aE(t)?Ny:wy)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ve().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,s){return Ri.makeTranslation(t,i,s),this.applyMatrix4(Ri),this}scale(t,i,s){return Ri.makeScale(t,i,s),this.applyMatrix4(Ri),this}lookAt(t){return ap.lookAt(t),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new _n(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ol);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];gi.setFromBufferAttribute(u),this.morphTargetsRelative?(cu.addVectors(this.boundingBox.min,gi.min),uu.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(cu),this.boundingBox.expandByPoint(uu)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new af);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];_l.setFromBufferAttribute(h),this.morphTargetsRelative?(cu.addVectors(gi.min,_l.min),uu.addVectors(gi.max,_l.max),gi.expandByPoint(cu),gi.expandByPoint(uu)):(gi.expandByPoint(_l.min),gi.expandByPoint(_l.max))}gi.getCenter(s);let l=0;for(let u=0,d=t.count;u<d;u++)sa.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(sa));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)sa.fromBufferAttribute(h,g),p&&(ao.fromBufferAttribute(t,g),sa.add(ao)),l=Math.max(l,s.distanceToSquared(sa))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new $s(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],g=new Uint8Array(s.count);for(let k=0;k<s.count;k++)h[k]=new Z,p[k]=new Z;const v=new Z,x=new Z,_=new Z,E=new le,T=new le,A=new le,M=new Z,b=new Z;function O(k,F,Y){g[k]=g[F]=g[Y]=1,v.fromBufferAttribute(s,k),x.fromBufferAttribute(s,F),_.fromBufferAttribute(s,Y),E.fromBufferAttribute(u,k),T.fromBufferAttribute(u,F),A.fromBufferAttribute(u,Y),x.sub(v),_.sub(v),T.sub(E),A.sub(E);const Q=1/(T.x*A.y-A.x*T.y);isFinite(Q)&&(M.copy(x).multiplyScalar(A.y).addScaledVector(_,-T.y).multiplyScalar(Q),b.copy(_).multiplyScalar(T.x).addScaledVector(x,-A.x).multiplyScalar(Q),h[k].add(M),h[F].add(M),h[Y].add(M),p[k].add(b),p[F].add(b),p[Y].add(b))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let k=0,F=I.length;k<F;++k){const Y=I[k],Q=Y.start,V=Y.count;for(let it=Q,et=Math.min(t.count,Q+V);it<et;it+=3)O(t.getX(it+0),t.getX(it+1),t.getX(it+2))}const L=new Z,z=new Z,w=new Z,y=new Z;function N(k){w.fromBufferAttribute(l,k),y.copy(w);const F=h[k];L.copy(F),L.sub(w.multiplyScalar(w.dot(F))).normalize(),L.lengthSq()===0&&(Math.abs(y.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(y,L).normalize()),z.crossVectors(y,F);const Q=z.dot(p[k])<0?-1:1;d.setXYZW(k,L.x,L.y,L.z,Q)}for(let k=0,F=s.count;k<F;++k)g[k]&&N(k);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new $s(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,E=s.count;_<E;_++)s.setXYZ(_,0,0,0);const l=new Z,u=new Z,d=new Z,h=new Z,p=new Z,g=new Z,v=new Z,x=new Z;if(t)for(let _=0,E=t.count;_<E;_+=3){const T=t.getX(_+0),A=t.getX(_+1),M=t.getX(_+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),v.subVectors(d,u),x.subVectors(l,u),v.cross(x),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,M),h.add(v),p.add(v),g.add(v),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let _=0,E=i.count;_<E;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,u),x.subVectors(l,u),v.cross(x),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)sa.fromBufferAttribute(t,i),sa.normalize(),t.setXYZ(i,sa.x,sa.y,sa.z)}toNonIndexed(){function t(h,p){const g=h.array,v=h.itemSize,x=h.normalized,_=new g.constructor(p.length*v);let E=0,T=0;for(let A=0,M=p.length;A<M;A++){h.isInterleavedBufferAttribute?E=p[A]*h.data.stride+h.offset:E=p[A]*v;for(let b=0;b<v;b++)_[T++]=g[E++]}return new $s(_,v,x)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Di,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=t(p,s);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let v=0,x=g.length;v<x;v++){const _=g[v],E=t(_,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(t[g]=p[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];t.data.attributes[p]=g.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let x=0,_=g.length;x<_;x++){const E=g[x];v.push(E.toJSON(t.data))}v.length>0&&(l[p]=v,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const u=t.morphAttributes;for(const g in u){const v=[],x=u[g];for(let _=0,E=x.length;_<E;_++)v.push(x[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let g=0,v=d.length;g<v;g++){const x=d[g];this.addGroup(x.start,x.count,x.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sp=new Z,wE=new Z,NE=new ve;class Ss{constructor(t=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=sp.subVectors(s,i).cross(wE.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(sp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||NE.getNormalMatrix(t),l=this.coplanarPoint(sp).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let DE=0;class xo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DE++}),this.uuid=Ul(),this.name="",this.type="Material",this.blending=Tl,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sy,this.blendDst=ry,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=wl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fh,this.stencilZFail=Fh,this.stencilZPass=Fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ge(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ge(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(t.textures),d=l(t.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ss().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new le().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ua=new Z,rp=new Z,fu=new Z,du=new Z;class Dy{constructor(t=new Z,i=new Z(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ua)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ua.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){rp.copy(t).add(i).multiplyScalar(.5),fu.copy(i).sub(t).normalize(),du.copy(this.origin).sub(rp);const u=t.distanceTo(i)*.5,d=-this.direction.dot(fu),h=du.dot(this.direction),p=-du.dot(fu),g=du.lengthSq(),v=Math.abs(1-d*d);let x,_,E,T;if(v>0)if(x=d*p-h,_=d*h-p,T=u*v,x>=0)if(_>=-T)if(_<=T){const A=1/v;x*=A,_*=A,E=x*(x+d*_+2*h)+_*(d*x+_+2*p)+g}else _=u,x=Math.max(0,-(d*_+h)),E=-x*x+_*(_+2*p)+g;else _=-u,x=Math.max(0,-(d*_+h)),E=-x*x+_*(_+2*p)+g;else _<=-T?(x=Math.max(0,-(-d*u+h)),_=x>0?-u:Math.min(Math.max(-u,-p),u),E=-x*x+_*(_+2*p)+g):_<=T?(x=0,_=Math.min(Math.max(-u,-p),u),E=_*(_+2*p)+g):(x=Math.max(0,-(d*u+h)),_=x>0?u:Math.min(Math.max(-u,-p),u),E=-x*x+_*(_+2*p)+g);else _=d>0?-u:u,x=Math.max(0,-(d*_+h)),E=-x*x+_*(_+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(rp).addScaledVector(fu,_),E}intersectSphere(t,i){if(t.radius<0)return null;Ua.subVectors(t.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,u=t.radius*t.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,d,h,p;const g=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,_=this.origin;return g>=0?(s=(t.min.x-_.x)*g,l=(t.max.x-_.x)*g):(s=(t.max.x-_.x)*g,l=(t.min.x-_.x)*g),v>=0?(u=(t.min.y-_.y)*v,d=(t.max.y-_.y)*v):(u=(t.max.y-_.y)*v,d=(t.min.y-_.y)*v),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),x>=0?(h=(t.min.z-_.z)*x,p=(t.max.z-_.z)*x):(h=(t.max.z-_.z)*x,p=(t.min.z-_.z)*x),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ua)!==null}intersectTriangle(t,i,s,l,u){const d=this.origin,h=this.direction,p=h.x,g=h.y,v=h.z,x=t.x-d.x,_=t.y-d.y,E=t.z-d.z,T=i.x-d.x,A=i.y-d.y,M=i.z-d.z,b=s.x-d.x,O=s.y-d.y,I=s.z-d.z,L=Math.abs(p),z=Math.abs(g),w=Math.abs(v);let y,N,k,F,Y,Q,V,it,et,j,G,nt;if(L>=z&&L>=w?(k=p,Q=x,et=T,nt=b,p>=0?(y=g,N=v,F=_,Y=E,V=A,it=M,j=O,G=I):(y=v,N=g,F=E,Y=_,V=M,it=A,j=I,G=O)):z>=w?(k=g,Q=_,et=A,nt=O,g>=0?(y=v,N=p,F=E,Y=x,V=M,it=T,j=I,G=b):(y=p,N=v,F=x,Y=E,V=T,it=M,j=b,G=I)):(k=v,Q=E,et=M,nt=I,v>=0?(y=p,N=g,F=x,Y=_,V=T,it=A,j=b,G=O):(y=g,N=p,F=_,Y=x,V=A,it=T,j=O,G=b)),k===0)return null;const at=y/k,ft=N/k,Nt=1/k,Ut=F-at*Q,Ft=Y-ft*Q,U=V-at*et,K=it-ft*et,pt=j-at*nt,lt=G-ft*nt,St=pt*K-lt*U,xt=Ut*lt-Ft*pt,Bt=U*Ft-K*Ut;if(l){if(St<0||xt<0||Bt<0)return null}else if((St<0||xt<0||Bt<0)&&(St>0||xt>0||Bt>0))return null;const vt=St+xt+Bt;if(vt===0)return null;const wt=Nt*(St*Q+xt*et+Bt*nt);return(vt>0?wt<0:wt>0)?null:this.at(wt/vt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class LE extends xo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=oy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const l_=new un,Ks=new Dy,hu=new af,c_=new Z,pu=new Z,mu=new Z,gu=new Z,u_=new Z,f_=new Z,d_=new Z,xu=new le,vu=new le,_u=new le,op=new cn,yu=new cn,h_=new Z,Su=new Z;class Kn extends si{constructor(t=new Di,i=new LE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,s){const l=this.geometry,u=l.attributes[t],d=l.morphAttributes[t],h=l.morphTargetsRelative;s.fromBufferAttribute(u,i);const p=this.morphTargetInfluences;if(d&&p){yu.setScalar(0);for(let g=0,v=d.length;g<v;g++){const x=p[g];x!==0&&(op.fromBufferAttribute(d[g],i),h?yu.addScaledVector(op,x):yu.addScaledVector(op.sub(s),x))}s.add(yu)}return s}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hu.copy(s.boundingSphere),hu.applyMatrix4(u),Ks.copy(t.ray).recast(t.near),!(hu.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(hu,c_)===null||Ks.origin.distanceToSquared(c_)>(t.far-t.near)**2))&&(l_.copy(u).invert(),Ks.copy(t.ray).applyMatrix4(l_),!(s.boundingBox!==null&&Ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Ks)))}_computeIntersections(t,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,v=u.attributes.uv1,x=u.attributes.normal,_=u.groups,E=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,A=_.length;T<A;T++){const M=_[T],b=d[M.materialIndex],O=Math.max(M.start,E.start),I=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,z=I;L<z;L+=3){const w=h.getX(L),y=h.getX(L+1),N=h.getX(L+2);l=Mu(this,b,t,s,g,v,x,w,y,N),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),A=Math.min(h.count,E.start+E.count);for(let M=T,b=A;M<b;M+=3){const O=h.getX(M),I=h.getX(M+1),L=h.getX(M+2);l=Mu(this,d,t,s,g,v,x,O,I,L),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,A=_.length;T<A;T++){const M=_[T],b=d[M.materialIndex],O=Math.max(M.start,E.start),I=Math.min(p.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,z=I;L<z;L+=3){const w=L,y=L+1,N=L+2;l=Mu(this,b,t,s,g,v,x,w,y,N),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),A=Math.min(p.count,E.start+E.count);for(let M=T,b=A;M<b;M+=3){const O=M,I=M+1,L=M+2;l=Mu(this,d,t,s,g,v,x,O,I,L),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function UE(o,t,i,s,l,u,d,h){let p;if(t.side===ai?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,t.side===tr,h),p===null)return null;Su.copy(h),Su.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Su);return g<i.near||g>i.far?null:{distance:g,point:Su.clone(),object:o}}function Mu(o,t,i,s,l,u,d,h,p,g){o.getVertexAttribute("position",h,pu),o.getVertexAttribute("position",p,mu),o.getVertexAttribute("position",g,gu);const v=UE(o,t,i,s,pu,mu,gu,h_);if(v){const x=new Z;Ia.getBarycoord(h_,pu,mu,gu,x),l&&(o.getVertexAttribute("uv",h,xu),o.getVertexAttribute("uv",p,vu),o.getVertexAttribute("uv",g,_u),v.uv=new le().addScaledVector(xu,x.x).addScaledVector(vu,x.y).addScaledVector(_u,x.z)),u&&(o.getVertexAttribute("uv1",h,xu),o.getVertexAttribute("uv1",p,vu),o.getVertexAttribute("uv1",g,_u),v.uv1=new le().addScaledVector(xu,x.x).addScaledVector(vu,x.y).addScaledVector(_u,x.z)),d&&(o.getVertexAttribute("normal",h,u_),o.getVertexAttribute("normal",p,f_),o.getVertexAttribute("normal",g,d_),v.normal=new Z().addScaledVector(u_,x.x).addScaledVector(f_,x.y).addScaledVector(d_,x.z),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:p,c:g,normal:new Z,materialIndex:0};Ia.getNormal(pu,mu,gu,_.normal),v.face=_,v.barycoord=x}return v}class OE extends jn{constructor(t=null,i=1,s=1,l,u,d,h,p,g=xn,v=xn,x,_){super(null,d,h,p,g,v,l,u,x,_),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Js=new af,PE=new le(.5,.5),bu=new Z;class Ll{constructor(t=new Ss,i=new Ss,s=new Ss,l=new Ss,u=new Ss,d=new Ss){this.planes=[t,i,s,l,u,d]}set(t,i,s,l,u,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Xi,s=!1){const l=this.planes,u=t.elements,d=u[0],h=u[1],p=u[2],g=u[3],v=u[4],x=u[5],_=u[6],E=u[7],T=u[8],A=u[9],M=u[10],b=u[11],O=u[12],I=u[13],L=u[14],z=u[15];if(l[0].setComponents(g-d,E-v,b-T,z-O).normalize(),l[1].setComponents(g+d,E+v,b+T,z+O).normalize(),l[2].setComponents(g+h,E+x,b+A,z+I).normalize(),l[3].setComponents(g-h,E-x,b-A,z-I).normalize(),s)l[4].setComponents(p,_,M,L).normalize(),l[5].setComponents(g-p,E-_,b-M,z-L).normalize();else if(l[4].setComponents(g-p,E-_,b-M,z-L).normalize(),i===Xi)l[5].setComponents(g+p,E+_,b+M,z+L).normalize();else if(i===Dl)l[5].setComponents(p,_,M,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);const i=PE.distanceTo(t.center);return Js.radius=.7071067811865476+i,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(bu.x=l.normal.x>0?t.max.x:t.min.x,bu.y=l.normal.y>0?t.max.y:t.min.y,bu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(bu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const p_=new un;class xm{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];p_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Ll),s[l].setFromProjectionMatrix(p_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Ll),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new xm().copy(this)}}class Ly extends xo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qu=new Z,$u=new Z,m_=new un,yl=new Dy,Eu=new af,lp=new Z,g_=new Z;class IE extends si{constructor(t=new Di,i=new Ly){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)Qu.fromBufferAttribute(i,l-1),$u.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Qu.distanceTo($u);t.setAttribute("lineDistance",new _n(s,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Eu.copy(s.boundingSphere),Eu.applyMatrix4(l),Eu.radius+=u,t.ray.intersectsSphere(Eu)===!1)return;m_.copy(l).invert(),yl.copy(t.ray).applyMatrix4(m_);const h=u/l.getMaxScaleOnAxis(),p=h*h,g=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const E=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let A=E,M=T-1;A<M;A+=g){const b=v.getX(A),O=v.getX(A+1),I=Tu(this,t,yl,p,b,O,A);I&&i.push(I)}if(this.isLineLoop){const A=v.getX(T-1),M=v.getX(E),b=Tu(this,t,yl,p,A,M,T-1);b&&i.push(b)}}else{const E=Math.max(0,d.start),T=Math.min(_.count,d.start+d.count);for(let A=E,M=T-1;A<M;A+=g){const b=Tu(this,t,yl,p,A,A+1,A);b&&i.push(b)}if(this.isLineLoop){const A=Tu(this,t,yl,p,T-1,E,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function Tu(o,t,i,s,l,u,d){const h=o.geometry.attributes.position;if(Qu.fromBufferAttribute(h,l),$u.fromBufferAttribute(h,u),i.distanceSqToSegment(Qu,$u,lp,g_)>s)return;lp.applyMatrix4(o.matrixWorld);const g=t.ray.origin.distanceTo(lp);if(!(g<t.near||g>t.far))return{distance:g,point:g_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const x_=new Z,v_=new Z;class zE extends IE{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)x_.fromBufferAttribute(i,l),v_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+x_.distanceTo(v_);t.setAttribute("lineDistance",new _n(s,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uy extends jn{constructor(t=[],i=bs,s,l,u,d,h,p,g,v){super(t,i,s,l,u,d,h,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class FE extends jn{constructor(t,i,s,l,u,d,h,p,g){super(t,i,s,l,u,d,h,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class po extends jn{constructor(t,i,s=da,l,u,d,h=xn,p=xn,g,v=Ha,x=1){if(v!==Ha&&v!==Pa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:i,depth:x};super(_,l,u,d,h,p,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class Oy extends po{constructor(t,i=da,s=bs,l,u,d=xn,h=xn,p,g=Ha){const v={width:t,height:t,depth:1},x=[v,v,v,v,v,v];super(t,t,i,s,l,u,d,h,p,g),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Py extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ca extends Di{constructor(t=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],v=[],x=[];let _=0,E=0;T("z","y","x",-1,-1,s,i,t,d,u,0),T("z","y","x",1,-1,s,i,-t,d,u,1),T("x","z","y",1,1,t,s,i,l,d,2),T("x","z","y",1,-1,t,s,-i,l,d,3),T("x","y","z",1,-1,t,i,s,l,u,4),T("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(v,3)),this.setAttribute("uv",new _n(x,2));function T(A,M,b,O,I,L,z,w,y,N,k){const F=L/y,Y=z/N,Q=L/2,V=z/2,it=w/2,et=y+1,j=N+1;let G=0,nt=0;const at=new Z;for(let ft=0;ft<j;ft++){const Nt=ft*Y-V;for(let Ut=0;Ut<et;Ut++){const Ft=Ut*F-Q;at[A]=Ft*O,at[M]=Nt*I,at[b]=it,g.push(at.x,at.y,at.z),at[A]=0,at[M]=0,at[b]=w>0?1:-1,v.push(at.x,at.y,at.z),x.push(Ut/y),x.push(1-ft/N),G+=1}}for(let ft=0;ft<N;ft++)for(let Nt=0;Nt<y;Nt++){const Ut=_+Nt+et*ft,Ft=_+Nt+et*(ft+1),U=_+(Nt+1)+et*(ft+1),K=_+(Nt+1)+et*ft;p.push(Ut,Ft,K),p.push(Ft,U,K),nt+=6}h.addGroup(E,nt,k),E+=nt,_+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class vm extends Di{constructor(t=1,i=1,s=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),u=Math.floor(u);const v=[],x=[],_=[],E=[];let T=0;const A=[],M=s/2;let b=0;O(),d===!1&&(t>0&&I(!0),i>0&&I(!1)),this.setIndex(v),this.setAttribute("position",new _n(x,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(E,2));function O(){const L=new Z,z=new Z;let w=0;const y=(i-t)/s;for(let N=0;N<=u;N++){const k=[],F=N/u,Y=F*(i-t)+t;for(let Q=0;Q<=l;Q++){const V=Q/l,it=V*p+h,et=Math.sin(it),j=Math.cos(it);z.x=Y*et,z.y=-F*s+M,z.z=Y*j,x.push(z.x,z.y,z.z),L.set(et,y,j).normalize(),_.push(L.x,L.y,L.z),E.push(V,1-F),k.push(T++)}A.push(k)}for(let N=0;N<l;N++)for(let k=0;k<u;k++){const F=A[k][N],Y=A[k+1][N],Q=A[k+1][N+1],V=A[k][N+1];(t>0||k!==0)&&(v.push(F,Y,V),w+=3),(i>0||k!==u-1)&&(v.push(Y,Q,V),w+=3)}g.addGroup(b,w,0),b+=w}function I(L){const z=T,w=new le,y=new Z;let N=0;const k=L===!0?t:i,F=L===!0?1:-1;for(let Q=1;Q<=l;Q++)x.push(0,M*F,0),_.push(0,F,0),E.push(.5,.5),T++;const Y=T;for(let Q=0;Q<=l;Q++){const it=Q/l*p+h,et=Math.cos(it),j=Math.sin(it);y.x=k*j,y.y=M*F,y.z=k*et,x.push(y.x,y.y,y.z),_.push(0,F,0),w.x=et*.5+.5,w.y=j*.5*F+.5,E.push(w.x,w.y),T++}for(let Q=0;Q<l;Q++){const V=z+Q,it=Y+Q;L===!0?v.push(it,it+1,V):v.push(it+1,it,V),N+=3}g.addGroup(b,N,L===!0?1:2),b+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Au=new Z,Cu=new Z,cp=new Z,Ru=new Ia;class BE extends Di{constructor(t=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:i},t!==null){const l=Math.pow(10,4),u=Math.cos(Vu*i),d=t.getIndex(),h=t.getAttribute("position"),p=d?d.count:h.count,g=[0,0,0],v=["a","b","c"],x=new Array(3),_=new Map,E=[];for(let T=0;T<p;T+=3){d?(g[0]=d.getX(T),g[1]=d.getX(T+1),g[2]=d.getX(T+2)):(g[0]=T,g[1]=T+1,g[2]=T+2);const{a:A,b:M,c:b}=Ru;if(A.fromBufferAttribute(h,g[0]),M.fromBufferAttribute(h,g[1]),b.fromBufferAttribute(h,g[2]),Ru.getNormal(cp),x[0]=`${Math.round(A.x*l)},${Math.round(A.y*l)},${Math.round(A.z*l)}`,x[1]=`${Math.round(M.x*l)},${Math.round(M.y*l)},${Math.round(M.z*l)}`,x[2]=`${Math.round(b.x*l)},${Math.round(b.y*l)},${Math.round(b.z*l)}`,!(x[0]===x[1]||x[1]===x[2]||x[2]===x[0]))for(let O=0;O<3;O++){const I=(O+1)%3,L=x[O],z=x[I],w=Ru[v[O]],y=Ru[v[I]],N=`${L}_${z}`,k=`${z}_${L}`,F=_.get(k);F?(cp.dot(F.normal)<=u&&(E.push(w.x,w.y,w.z),E.push(y.x,y.y,y.z)),_.set(k,null)):_.has(N)||_.set(N,{index0:g[O],index1:g[I],normal:cp.clone()})}}for(const T of _.values())if(T){const{index0:A,index1:M}=T;Au.fromBufferAttribute(h,A),Cu.fromBufferAttribute(h,M),E.push(Au.x,Au.y,Au.z),E.push(Cu.x,Cu.y,Cu.z)}this.setAttribute("position",new _n(E,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ga{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let d=1;d<=t;d++)s=this.getPoint(d/t),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const u=s.length;let d;i?d=i:d=t*s[u-1];let h=0,p=u-1,g;for(;h<=p;)if(l=Math.floor(h+(p-h)/2),g=s[l]-d,g<0)h=l+1;else if(g>0)p=l-1;else{p=l;break}if(l=p,s[l]===d)return l/(u-1);const v=s[l],_=s[l+1]-v,E=(d-v)/_;return(l+E)/(u-1)}getTangent(t,i){let l=t-1e-4,u=t+1e-4;l<0&&(l=0),u>1&&(u=1);const d=this.getPoint(l),h=this.getPoint(u),p=i||(d.isVector2?new le:new Z);return p.copy(h).sub(d).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new Z,l=[],u=[],d=[],h=new Z,p=new un;for(let E=0;E<=t;E++){const T=E/t;l[E]=this.getTangentAt(T,new Z)}u[0]=new Z,d[0]=new Z;let g=Number.MAX_VALUE;const v=Math.abs(l[0].x),x=Math.abs(l[0].y),_=Math.abs(l[0].z);v<=g&&(g=v,s.set(1,0,0)),x<=g&&(g=x,s.set(0,1,0)),_<=g&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],h),d[0].crossVectors(l[0],u[0]);for(let E=1;E<=t;E++){if(u[E]=u[E-1].clone(),d[E]=d[E-1].clone(),h.crossVectors(l[E-1],l[E]),h.length()>Number.EPSILON){h.normalize();const T=Math.acos(Ce(l[E-1].dot(l[E]),-1,1));u[E].applyMatrix4(p.makeRotationAxis(h,T))}d[E].crossVectors(l[E],u[E])}if(i===!0){let E=Math.acos(Ce(u[0].dot(u[t]),-1,1));E/=t,l[0].dot(h.crossVectors(u[0],u[t]))>0&&(E=-E);for(let T=1;T<=t;T++)u[T].applyMatrix4(p.makeRotationAxis(l[T],E*T)),d[T].crossVectors(l[T],u[T])}return{tangents:l,normals:u,binormals:d}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Iy extends Ga{constructor(t=0,i=0,s=1,l=1,u=0,d=Math.PI*2,h=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=d,this.aClockwise=h,this.aRotation=p}getPoint(t,i=new le){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const d=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(d?u=0:u=l),this.aClockwise===!0&&!d&&(u===l?u=-l:u=u-l);const h=this.aStartAngle+t*u;let p=this.aX+this.xRadius*Math.cos(h),g=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const v=Math.cos(this.aRotation),x=Math.sin(this.aRotation),_=p-this.aX,E=g-this.aY;p=_*v-E*x+this.aX,g=_*x+E*v+this.aY}return s.set(p,g)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class HE extends Iy{constructor(t,i,s,l,u,d){super(t,i,s,s,l,u,d),this.isArcCurve=!0,this.type="ArcCurve"}}function _m(){let o=0,t=0,i=0,s=0;function l(u,d,h,p){o=u,t=h,i=-3*u+3*d-2*h-p,s=2*u-2*d+h+p}return{initCatmullRom:function(u,d,h,p,g){l(d,h,g*(h-u),g*(p-d))},initNonuniformCatmullRom:function(u,d,h,p,g,v,x){let _=(d-u)/g-(h-u)/(g+v)+(h-d)/v,E=(h-d)/v-(p-d)/(v+x)+(p-h)/x;_*=v,E*=v,l(d,h,_,E)},calc:function(u){const d=u*u,h=d*u;return o+t*u+i*d+s*h}}}const __=new Z,y_=new Z,up=new _m,fp=new _m,dp=new _m;class zy extends Ga{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new Z){const s=i,l=this.points,u=l.length,d=(u-(this.closed?0:1))*t;let h=Math.floor(d),p=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/u)+1)*u:p===0&&h===u-1&&(h=u-2,p=1);let g,v;this.closed||h>0?g=l[(h-1)%u]:(y_.subVectors(l[0],l[1]).add(l[0]),g=y_);const x=l[h%u],_=l[(h+1)%u];if(this.closed||h+2<u?v=l[(h+2)%u]:(__.subVectors(l[u-1],l[u-2]).add(l[u-1]),v=__),this.curveType==="centripetal"||this.curveType==="chordal"){const E=this.curveType==="chordal"?.5:.25;let T=Math.pow(g.distanceToSquared(x),E),A=Math.pow(x.distanceToSquared(_),E),M=Math.pow(_.distanceToSquared(v),E);A<1e-4&&(A=1),T<1e-4&&(T=A),M<1e-4&&(M=A),up.initNonuniformCatmullRom(g.x,x.x,_.x,v.x,T,A,M),fp.initNonuniformCatmullRom(g.y,x.y,_.y,v.y,T,A,M),dp.initNonuniformCatmullRom(g.z,x.z,_.z,v.z,T,A,M)}else this.curveType==="catmullrom"&&(up.initCatmullRom(g.x,x.x,_.x,v.x,this.tension),fp.initCatmullRom(g.y,x.y,_.y,v.y,this.tension),dp.initCatmullRom(g.z,x.z,_.z,v.z,this.tension));return s.set(up.calc(p),fp.calc(p),dp.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new Z().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function S_(o,t,i,s,l){const u=(s-t)*.5,d=(l-i)*.5,h=o*o,p=o*h;return(2*i-2*s+u+d)*p+(-3*i+3*s-2*u-d)*h+u*o+i}function GE(o,t){const i=1-o;return i*i*t}function kE(o,t){return 2*(1-o)*o*t}function VE(o,t){return o*o*t}function Al(o,t,i,s){return GE(o,t)+kE(o,i)+VE(o,s)}function jE(o,t){const i=1-o;return i*i*i*t}function XE(o,t){const i=1-o;return 3*i*i*o*t}function WE(o,t){return 3*(1-o)*o*o*t}function qE(o,t){return o*o*o*t}function Cl(o,t,i,s,l){return jE(o,t)+XE(o,i)+WE(o,s)+qE(o,l)}class YE extends Ga{constructor(t=new le,i=new le,s=new le,l=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new le){const s=i,l=this.v0,u=this.v1,d=this.v2,h=this.v3;return s.set(Cl(t,l.x,u.x,d.x,h.x),Cl(t,l.y,u.y,d.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ZE extends Ga{constructor(t=new Z,i=new Z,s=new Z,l=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new Z){const s=i,l=this.v0,u=this.v1,d=this.v2,h=this.v3;return s.set(Cl(t,l.x,u.x,d.x,h.x),Cl(t,l.y,u.y,d.y,h.y),Cl(t,l.z,u.z,d.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class KE extends Ga{constructor(t=new le,i=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new le){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new le){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class JE extends Ga{constructor(t=new Z,i=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new Z){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Z){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class QE extends Ga{constructor(t=new le,i=new le,s=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new le){const s=i,l=this.v0,u=this.v1,d=this.v2;return s.set(Al(t,l.x,u.x,d.x),Al(t,l.y,u.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fy extends Ga{constructor(t=new Z,i=new Z,s=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Z){const s=i,l=this.v0,u=this.v1,d=this.v2;return s.set(Al(t,l.x,u.x,d.x),Al(t,l.y,u.y,d.y),Al(t,l.z,u.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $E extends Ga{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new le){const s=i,l=this.points,u=(l.length-1)*t,d=Math.floor(u),h=u-d,p=l[d===0?d:d-1],g=l[d],v=l[d>l.length-2?l.length-1:d+1],x=l[d>l.length-3?l.length-1:d+2];return s.set(S_(h,p.x,g.x,v.x,x.x),S_(h,p.y,g.y,v.y,x.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new le().fromArray(l))}return this}}var tT=Object.freeze({__proto__:null,ArcCurve:HE,CatmullRomCurve3:zy,CubicBezierCurve:YE,CubicBezierCurve3:ZE,EllipseCurve:Iy,LineCurve:KE,LineCurve3:JE,QuadraticBezierCurve:QE,QuadraticBezierCurve3:Fy,SplineCurve:$E});class sf extends Di{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,v=p+1,x=t/h,_=i/p,E=[],T=[],A=[],M=[];for(let b=0;b<v;b++){const O=b*_-d;for(let I=0;I<g;I++){const L=I*x-u;T.push(L,-O,0),A.push(0,0,1),M.push(I/h),M.push(1-b/p)}}for(let b=0;b<p;b++)for(let O=0;O<h;O++){const I=O+g*b,L=O+g*(b+1),z=O+1+g*(b+1),w=O+1+g*b;E.push(I,L,w),E.push(L,z,w)}this.setIndex(E),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(A,3)),this.setAttribute("uv",new _n(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sf(t.width,t.height,t.widthSegments,t.heightSegments)}}class ym extends Di{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let g=0;const v=[],x=new Z,_=new Z,E=[],T=[],A=[],M=[];for(let b=0;b<=s;b++){const O=[],I=b/s,L=d+I*h,z=t*Math.cos(L),w=Math.sqrt(t*t-z*z);let y=0;b===0&&d===0?y=.5/i:b===s&&p===Math.PI&&(y=-.5/i);for(let N=0;N<=i;N++){const k=N/i,F=l+k*u;x.x=-w*Math.cos(F),x.y=z,x.z=w*Math.sin(F),T.push(x.x,x.y,x.z),_.copy(x).normalize(),A.push(_.x,_.y,_.z),M.push(k+y,1-I),O.push(g++)}v.push(O)}for(let b=0;b<s;b++)for(let O=0;O<i;O++){const I=v[b][O+1],L=v[b][O],z=v[b+1][O],w=v[b+1][O+1];(b!==0||d>0)&&E.push(I,L,w),(b!==s-1||p<Math.PI)&&E.push(L,z,w)}this.setIndex(E),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(A,3)),this.setAttribute("uv",new _n(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ym(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sm extends Di{constructor(t=new Fy(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),i=64,s=1,l=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:l,closed:u};const d=t.computeFrenetFrames(i,u);this.tangents=d.tangents,this.normals=d.normals,this.binormals=d.binormals;const h=new Z,p=new Z,g=new le;let v=new Z;const x=[],_=[],E=[],T=[];A(),this.setIndex(T),this.setAttribute("position",new _n(x,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(E,2));function A(){for(let I=0;I<i;I++)M(I);M(u===!1?i:0),O(),b()}function M(I){v=t.getPointAt(I/i,v);const L=d.normals[I],z=d.binormals[I];for(let w=0;w<=l;w++){const y=w/l*Math.PI*2,N=Math.sin(y),k=-Math.cos(y);p.x=k*L.x+N*z.x,p.y=k*L.y+N*z.y,p.z=k*L.z+N*z.z,p.normalize(),_.push(p.x,p.y,p.z),h.x=v.x+s*p.x,h.y=v.y+s*p.y,h.z=v.z+s*p.z,x.push(h.x,h.y,h.z)}}function b(){for(let I=1;I<=i;I++)for(let L=1;L<=l;L++){const z=(l+1)*(I-1)+(L-1),w=(l+1)*I+(L-1),y=(l+1)*I+L,N=(l+1)*(I-1)+L;T.push(z,w,N),T.push(w,y,N)}}function O(){for(let I=0;I<=i;I++)for(let L=0;L<=l;L++)g.x=I/i,g.y=L/l,E.push(g.x,g.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sm(new tT[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function mo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(M_(l))l.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(M_(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const s=mo(o[i]);for(const l in s)t[l]=s[l]}return t}function M_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function eT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function By(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}const nT={clone:mo,merge:Zn};var iT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends xo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mo(t.uniforms),this.uniformsGroups=eT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Re().setHex(l.value);break;case"v2":this.uniforms[s].value=new le().fromArray(l.value);break;case"v3":this.uniforms[s].value=new Z().fromArray(l.value);break;case"v4":this.uniforms[s].value=new cn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ve().fromArray(l.value);break;case"m4":this.uniforms[s].value=new un().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class sT extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bl extends xo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nm,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wu extends bl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rT extends xo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oT extends xo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Mm extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class lT extends Mm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const hp=new un,b_=new Z,E_=new Z;class Hy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;b_.setFromMatrixPosition(t.matrixWorld),i.position.copy(b_),E_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(E_),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){hp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(hp,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,p=l?l.x/u.x:0,g=l?l.y/u.y:0;t.coordinateSystem===Dl||t.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,.5,.5,0,0,0,1),i.multiply(hp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nu=new Z,Du=new go,ra=new Z;class Gy extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nu,Du,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Du,ra.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){const l=super.updateWorldMatrix(t,i,s);return this.matrixWorld.decompose(Nu,Du,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Du,ra.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const ys=new Z,T_=new le,A_=new le;class Ni extends Gy{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=im*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return im*2*Math.atan(Math.tan(Vu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,i){return this.getViewBounds(t,T_,A_),i.subVectors(A_,T_)}setViewOffset(t,i,s,l,u,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Vu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class cT extends Hy{constructor(){super(new Ni(90,1,.5,500)),this.isPointLightShadow=!0}}class C_ extends Mm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new cT}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class ky extends Gy{constructor(t=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class uT extends Hy{constructor(){super(new ky(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fT extends Mm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new uT}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const so=-90,ro=1;class bm extends si{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni(so,ro,t,i);l.layers=this.layers,this.add(l);const u=new Ni(so,ro,t,i);u.layers=this.layers,this.add(u);const d=new Ni(so,ro,t,i);d.layers=this.layers,this.add(d);const h=new Ni(so,ro,t,i);h.layers=this.layers,this.add(h);const p=new Ni(so,ro,t,i);p.layers=this.layers,this.add(p);const g=new Ni(so,ro,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const g of i)this.remove(g);if(t===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Dl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,v]=this.children,x=t.getRenderTarget(),_=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const A=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),s.texture.mipmapsAutoUpdate=A,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(x,_,E),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class dT extends Ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class hT{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function R_(o,t,i,s){const l=pT(s);switch(i){case _y:return o*t;case Sy:return o*t/l.components*l.byteLength;case dm:return o*t/l.components*l.byteLength;case nr:return o*t*2/l.components*l.byteLength;case hm:return o*t*2/l.components*l.byteLength;case yy:return o*t*3/l.components*l.byteLength;case ua:return o*t*4/l.components*l.byteLength;case pm:return o*t*4/l.components*l.byteLength;case Bu:case Hu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Gu:case ku:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Cp:case wp:return Math.max(o,16)*Math.max(t,8)/4;case Ap:case Rp:return Math.max(o,8)*Math.max(t,8)/2;case Np:case Dp:case Up:case Op:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Lp:case qu:case Pp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ip:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case zp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Fp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Bp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Hp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case kp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Vp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case jp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Xp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case qp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Yp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Zp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Kp:case Jp:case Qp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case $p:case tm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Yu:case em:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pT(o){switch(o){case xi:case my:return{byteLength:1,components:1};case Nl:case gy:case ha:return{byteLength:2,components:1};case um:case fm:return{byteLength:2,components:4};case da:case cm:case ji:return{byteLength:4,components:1};case xy:case vy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:om}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=om);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vy(){let o=null,t=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function mT(o){const t=new WeakMap;function i(p,g){const v=p.array,x=p.usage,_=v.byteLength,E=o.createBuffer();o.bindBuffer(g,E),o.bufferData(g,v,x),p.onUploadCallback();let T;if(v instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)T=o.HALF_FLOAT;else if(v instanceof Uint16Array)T=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)T=o.SHORT;else if(v instanceof Uint32Array)T=o.UNSIGNED_INT;else if(v instanceof Int32Array)T=o.INT;else if(v instanceof Int8Array)T=o.BYTE;else if(v instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:E,type:T,bytesPerElement:v.BYTES_PER_ELEMENT,version:p.version,size:_}}function s(p,g,v){const x=g.array,_=g.updateRanges;if(o.bindBuffer(v,p),_.length===0)o.bufferSubData(v,0,x);else{_.sort(l);let E=0;for(let T=1;T<_.length;T++){const A=_[E],M=_[T];M.start<=A.start+A.count+1?A.count=Math.max(A.count,M.start+M.count-A.start):(++E,_[E]=M)}_.length=E+1;for(let T=0,A=_.length;T<A;T++){const M=_[T];o.bufferSubData(v,M.start*x.BYTES_PER_ELEMENT,x,M.start,M.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(p,g){return p.start-g.start}function u(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const g=t.get(p);g&&(o.deleteBuffer(g.buffer),t.delete(p))}function h(p,g){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=t.get(p);(!x||x.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const v=t.get(p);if(v===void 0)t.set(p,i(p,g));else if(v.version<p.version){if(v.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,p,g),v.version=p.version}}return{get:u,remove:d,update:h}}var gT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ST=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ET=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,TT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,NT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,BT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,HT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,GT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XT="gl_FragColor = linearToOutputTexel( gl_FragColor );",WT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,YT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ZT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,KT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$T=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,l2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,p2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,v2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,T2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,eA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,MA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,EA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,NA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,OA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,IA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,HA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,YA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Te={alphahash_fragment:gT,alphahash_pars_fragment:xT,alphamap_fragment:vT,alphamap_pars_fragment:_T,alphatest_fragment:yT,alphatest_pars_fragment:ST,aomap_fragment:MT,aomap_pars_fragment:bT,batching_pars_vertex:ET,batching_vertex:TT,begin_vertex:AT,beginnormal_vertex:CT,bsdfs:RT,iridescence_fragment:wT,bumpmap_pars_fragment:NT,clipping_planes_fragment:DT,clipping_planes_pars_fragment:LT,clipping_planes_pars_vertex:UT,clipping_planes_vertex:OT,color_fragment:PT,color_pars_fragment:IT,color_pars_vertex:zT,color_vertex:FT,common:BT,defaultnormal_vertex:HT,displacementmap_pars_vertex:GT,displacementmap_vertex:kT,emissivemap_fragment:VT,emissivemap_pars_fragment:jT,colorspace_fragment:XT,colorspace_pars_fragment:WT,envmap_fragment:qT,envmap_common_pars_fragment:YT,envmap_pars_fragment:ZT,envmap_pars_vertex:KT,envmap_physical_pars_fragment:o2,envmap_vertex:JT,fog_vertex:QT,fog_pars_vertex:$T,fog_fragment:t2,fog_pars_fragment:e2,gradientmap_pars_fragment:n2,lightmap_pars_fragment:i2,lights_lambert_fragment:a2,lights_lambert_pars_fragment:s2,lights_pars_begin:r2,lights_toon_fragment:l2,lights_toon_pars_fragment:c2,lights_phong_fragment:u2,lights_phong_pars_fragment:f2,lights_physical_fragment:d2,lights_physical_pars_fragment:h2,lights_fragment_begin:p2,lights_fragment_maps:m2,lights_fragment_end:g2,lightprobes_pars_fragment:x2,logdepthbuf_fragment:v2,logdepthbuf_pars_fragment:_2,logdepthbuf_pars_vertex:y2,logdepthbuf_vertex:S2,map_fragment:M2,map_pars_fragment:b2,map_particle_fragment:E2,map_particle_pars_fragment:T2,metalnessmap_fragment:A2,metalnessmap_pars_fragment:C2,morphinstance_vertex:R2,morphcolor_vertex:w2,morphnormal_vertex:N2,morphtarget_pars_vertex:D2,morphtarget_vertex:L2,normal_fragment_begin:U2,normal_fragment_maps:O2,normal_pars_fragment:P2,normal_pars_vertex:I2,normal_vertex:z2,normalmap_pars_fragment:F2,clearcoat_normal_fragment_begin:B2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:G2,iridescence_pars_fragment:k2,opaque_fragment:V2,packing:j2,premultiplied_alpha_fragment:X2,project_vertex:W2,dithering_fragment:q2,dithering_pars_fragment:Y2,roughnessmap_fragment:Z2,roughnessmap_pars_fragment:K2,shadowmap_pars_fragment:J2,shadowmap_pars_vertex:Q2,shadowmap_vertex:$2,shadowmask_pars_fragment:tA,skinbase_vertex:eA,skinning_pars_vertex:nA,skinning_vertex:iA,skinnormal_vertex:aA,specularmap_fragment:sA,specularmap_pars_fragment:rA,tonemapping_fragment:oA,tonemapping_pars_fragment:lA,transmission_fragment:cA,transmission_pars_fragment:uA,uv_pars_fragment:fA,uv_pars_vertex:dA,uv_vertex:hA,worldpos_vertex:pA,background_vert:mA,background_frag:gA,backgroundCube_vert:xA,backgroundCube_frag:vA,cube_vert:_A,cube_frag:yA,depth_vert:SA,depth_frag:MA,distance_vert:bA,distance_frag:EA,equirect_vert:TA,equirect_frag:AA,linedashed_vert:CA,linedashed_frag:RA,meshbasic_vert:wA,meshbasic_frag:NA,meshlambert_vert:DA,meshlambert_frag:LA,meshmatcap_vert:UA,meshmatcap_frag:OA,meshnormal_vert:PA,meshnormal_frag:IA,meshphong_vert:zA,meshphong_frag:FA,meshphysical_vert:BA,meshphysical_frag:HA,meshtoon_vert:GA,meshtoon_frag:kA,points_vert:VA,points_frag:jA,shadow_vert:XA,shadow_frag:WA,sprite_vert:qA,sprite_frag:YA};class Em extends fa{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Uy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new ca(5,5,5),u=new ir({name:"CubemapFromEquirect",uniforms:mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ai,blending:co});u.uniforms.tEquirect.value=i;const d=new Kn(l,u),h=i.minFilter;return i.minFilter===fo&&(i.minFilter=ii),new bm(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(u)}}class jy{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new bm(1,10,null),this._boxMesh=new Kn(new ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let s;return t.mapping===bs||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=N_(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w_(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=t,this.render(i,0,s),i}render(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function tf(o,t,i){return new Em(o,{minFilter:fo,generateMipmaps:t,type:ha,colorSpace:Zu,depthBuffer:i})}function vo(o,t,i){return new ir({name:o,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:i,side:ai,blending:co,depthTest:!1,depthWrite:!1})}function w_(o){return vo(o+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function N_(o){return vo(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ZA=256,D_=256,KA=512;class JA{constructor(t){this._cubeMapGenerator=new jy(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,s=null){const l=i*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(am(6/u),16),ZA),h=Math.min(2*d,D_),p=2/h,g=2/d,v=Math.max(Math.sqrt(Math.max(u*u-g*g/3-p*p/6,0)),.25*g);s!==null&&s.width!==d&&(s.dispose(),s=null),s===null&&(s=tf(d,!1,!1),s.texture.minFilter=ii);const x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=QA());const _=this._blurMaterial.uniforms;return _.envMap.value=x.texture,_.falloff.value=-.5/(v*v),_.level.value=Math.log2(x.width/h),_.sourceSize.value=h,_.radius.value=d>16?Math.ceil(4*v/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===bs||t.mapping===er?i[0].width||i[0].image.width:i.width/8,u=Math.min(Math.max(am(l),D_),KA);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tf(u,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function QA(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const qt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},la={basic:{uniforms:Zn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Zn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Zn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Zn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Zn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Re(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Zn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Zn([qt.points,qt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Zn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Zn([qt.common,qt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Zn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Zn([qt.sprite,qt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Zn([qt.common,qt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Zn([qt.lights,qt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};la.physical={uniforms:Zn([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const Lu={r:0,b:0,g:0},$A=new un,Xy=new ve;Xy.set(-1,0,0,0,1,0,0,0,1);function t3(o,t,i,s,l,u){const d=new Re(0);let h=l===!0?0:1,p,g,v=null,x=0,_=null,E=new WeakMap,T=null;function A(z){let w=z.isScene===!0?z.background:null;if(w&&w.isTexture){const y=w.mapping;(y===bs||y===er||y===zu||y===Fu)&&z.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=M(z):w=t.get(w)}return w}function M(z){const w=z.background;let y=E.get(z);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},E.set(z,y));const N=z.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==N){const k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;T===null&&(T=new JA(o)),y.renderTarget=T.fromTexture(w,N,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=N}return y.renderTarget.texture}function b(z){let w=!1;const y=A(z);y===null?I(d,h):y&&y.isColor&&(I(y,1),w=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,u):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function O(z,w){const y=A(w);y&&y.isCubeTexture?(g===void 0&&(g=new Kn(new ca(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:mo(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(N,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=y,g.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4($A.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Xy),g.material.toneMapped=Fe.getTransfer(y.colorSpace)!==Je,(v!==y||x!==y.version||_!==o.toneMapping)&&(g.material.needsUpdate=!0,v=y,x=y.version,_=o.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):y&&y.isTexture&&(p===void 0&&(p=new Kn(new sf(2,2),new ir({name:"BackgroundMaterial",uniforms:mo(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=y,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=Fe.getTransfer(y.colorSpace)!==Je,y.matrixAutoUpdate===!0&&y.updateMatrix(),p.material.uniforms.uvTransform.value.copy(y.matrix),(v!==y||x!==y.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,v=y,x=y.version,_=o.toneMapping),p.layers.enableAll(),z.unshift(p,p.geometry,p.material,0,0,null))}function I(z,w){z.getRGB(Lu,By(o)),i.buffers.color.setClear(Lu.r,Lu.g,Lu.b,w,u)}function L(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),E=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return d},setClearColor:function(z,w=1){d.set(z),h=w,I(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(z){h=z,I(d,h)},render:b,addToRenderList:O,dispose:L}}function e3(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,d=!1;function h(Y,Q,V,it,et){let j=!1;const G=x(Y,it,V,Q);u!==G&&(u=G,g(u.object)),j=E(Y,it,V,et),j&&T(Y,it,V,et),et!==null&&t.update(et,o.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,L(Y,Q,V,it),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function p(){return o.createVertexArray()}function g(Y){return o.bindVertexArray(Y)}function v(Y){return o.deleteVertexArray(Y)}function x(Y,Q,V,it){const et=it.wireframe===!0;let j=s[Q.id];j===void 0&&(j={},s[Q.id]=j);const G=Y.isInstancedMesh===!0?Y.id:0;let nt=j[G];nt===void 0&&(nt={},j[G]=nt);let at=nt[V.id];at===void 0&&(at={},nt[V.id]=at);let ft=at[et];return ft===void 0&&(ft=_(p()),at[et]=ft),ft}function _(Y){const Q=[],V=[],it=[];for(let et=0;et<i;et++)Q[et]=0,V[et]=0,it[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:V,attributeDivisors:it,object:Y,attributes:{},index:null}}function E(Y,Q,V,it){const et=u.attributes,j=Q.attributes;let G=0;const nt=V.getAttributes();for(const at in nt)if(nt[at].location>=0){const Nt=et[at];let Ut=j[at];if(Ut===void 0&&(at==="instanceMatrix"&&Y.instanceMatrix&&(Ut=Y.instanceMatrix),at==="instanceColor"&&Y.instanceColor&&(Ut=Y.instanceColor)),Nt===void 0||Nt.attribute!==Ut||Ut&&Nt.data!==Ut.data)return!0;G++}return u.attributesNum!==G||u.index!==it}function T(Y,Q,V,it){const et={},j=Q.attributes;let G=0;const nt=V.getAttributes();for(const at in nt)if(nt[at].location>=0){let Nt=j[at];Nt===void 0&&(at==="instanceMatrix"&&Y.instanceMatrix&&(Nt=Y.instanceMatrix),at==="instanceColor"&&Y.instanceColor&&(Nt=Y.instanceColor));const Ut={};Ut.attribute=Nt,Nt&&Nt.data&&(Ut.data=Nt.data),et[at]=Ut,G++}u.attributes=et,u.attributesNum=G,u.index=it}function A(){const Y=u.newAttributes;for(let Q=0,V=Y.length;Q<V;Q++)Y[Q]=0}function M(Y){b(Y,0)}function b(Y,Q){const V=u.newAttributes,it=u.enabledAttributes,et=u.attributeDivisors;V[Y]=1,it[Y]===0&&(o.enableVertexAttribArray(Y),it[Y]=1),et[Y]!==Q&&(o.vertexAttribDivisor(Y,Q),et[Y]=Q)}function O(){const Y=u.newAttributes,Q=u.enabledAttributes;for(let V=0,it=Q.length;V<it;V++)Q[V]!==Y[V]&&(o.disableVertexAttribArray(V),Q[V]=0)}function I(Y,Q,V,it,et,j,G){G===!0?o.vertexAttribIPointer(Y,Q,V,et,j):o.vertexAttribPointer(Y,Q,V,it,et,j)}function L(Y,Q,V,it){A();const et=it.attributes,j=V.getAttributes(),G=Q.defaultAttributeValues;for(const nt in j){const at=j[nt];if(at.location>=0){let ft=et[nt];if(ft===void 0&&(nt==="instanceMatrix"&&Y.instanceMatrix&&(ft=Y.instanceMatrix),nt==="instanceColor"&&Y.instanceColor&&(ft=Y.instanceColor)),ft!==void 0){const Nt=ft.normalized,Ut=ft.itemSize,Ft=t.get(ft);if(Ft===void 0)continue;const U=Ft.buffer,K=Ft.type,pt=Ft.bytesPerElement,lt=K===o.INT||K===o.UNSIGNED_INT||ft.gpuType===cm;if(ft.isInterleavedBufferAttribute){const St=ft.data,xt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Bt=ft.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let vt=0;vt<at.locationSize;vt++)b(at.location+vt,St.meshPerAttribute);Y.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let vt=0;vt<at.locationSize;vt++)M(at.location+vt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let vt=0;vt<at.locationSize;vt++)I(at.location+vt,Ut/at.locationSize,K,Nt,xt*pt,(Bt+Ut/at.locationSize*vt)*pt,lt)}else{if(ft.isInstancedBufferAttribute){for(let St=0;St<at.locationSize;St++)b(at.location+St,ft.meshPerAttribute);Y.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let St=0;St<at.locationSize;St++)M(at.location+St);o.bindBuffer(o.ARRAY_BUFFER,U);for(let St=0;St<at.locationSize;St++)I(at.location+St,Ut/at.locationSize,K,Nt,Ut*pt,Ut/at.locationSize*St*pt,lt)}}else if(G!==void 0){const Nt=G[nt];if(Nt!==void 0)switch(Nt.length){case 2:o.vertexAttrib2fv(at.location,Nt);break;case 3:o.vertexAttrib3fv(at.location,Nt);break;case 4:o.vertexAttrib4fv(at.location,Nt);break;default:o.vertexAttrib1fv(at.location,Nt)}}}}O()}function z(){k();for(const Y in s){const Q=s[Y];for(const V in Q){const it=Q[V];for(const et in it){const j=it[et];for(const G in j)v(j[G].object),delete j[G];delete it[et]}}delete s[Y]}}function w(Y){if(s[Y.id]===void 0)return;const Q=s[Y.id];for(const V in Q){const it=Q[V];for(const et in it){const j=it[et];for(const G in j)v(j[G].object),delete j[G];delete it[et]}}delete s[Y.id]}function y(Y){for(const Q in s){const V=s[Q];for(const it in V){const et=V[it];if(et[Y.id]===void 0)continue;const j=et[Y.id];for(const G in j)v(j[G].object),delete j[G];delete et[Y.id]}}}function N(Y){for(const Q in s){const V=s[Q],it=Y.isInstancedMesh===!0?Y.id:0,et=V[it];if(et!==void 0){for(const j in et){const G=et[j];for(const nt in G)v(G[nt].object),delete G[nt];delete et[j]}delete V[it],Object.keys(V).length===0&&delete s[Q]}}}function k(){F(),d=!0,u!==l&&(u=l,g(u.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:k,resetDefaultState:F,dispose:z,releaseStatesOfGeometry:w,releaseStatesOfObject:N,releaseStatesOfProgram:y,initAttributes:A,enableAttribute:M,disableUnusedAttributes:O}}function n3(o,t,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function d(p,g,v){v!==0&&(o.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function h(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let _=0;for(let E=0;E<v;E++)_+=g[E];i.update(_,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function i3(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==ua&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const N=y===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==xi&&y!==ji&&!N&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(ge("WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const x=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&x===!1;i.reversedDepthBuffer===!0&&x===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&x===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),b=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),w=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:E,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:M,maxAttributes:b,maxVertexUniforms:O,maxVaryings:I,maxFragmentUniforms:L,maxSamples:z,samples:w}}function a3(o){const t=this;let i=null,s=0,l=!1,u=!1;const d=new Ss,h=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){const E=x.length!==0||_||s!==0||l;return l=_,s=x.length,E},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(x,_){i=v(x,_,0)},this.setState=function(x,_,E){const T=x.clippingPlanes,A=x.clipIntersection,M=x.clipShadows,b=o.get(x);if(!l||T===null||T.length===0||u&&!M)u?v(null):g();else{const O=u?0:s,I=O*4;let L=b.clippingState||null;p.value=L,L=v(T,_,I,E);for(let z=0;z!==I;++z)L[z]=i[z];b.clippingState=L,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(x,_,E,T){const A=x!==null?x.length:0;let M=null;if(A!==0){if(M=p.value,T!==!0||M===null){const b=E+A*4,O=_.matrixWorldInverse;h.getNormalMatrix(O),(M===null||M.length<b)&&(M=new Float32Array(b));for(let I=0,L=E;I!==A;++I,L+=4)d.copy(x[I]).applyMatrix4(O,h),d.normal.toArray(M,L),M[L+3]=d.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,M}}const L_=256,s3=3,r3=20,Wy=256,qy=16,o3=3,l3=new Z,c3=new Re;class ef{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jy(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=l3}=u,p=this._renderer;this._setSize(d);const g=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const x=p.autoClear,_=p.autoClearColor,E=p.autoClearDepth,T=p.autoClearStencil,A=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,A===null&&(t.background=p.getClearColor(c3));const M=new bm(s,l,v);return M.position.copy(h),M.update(p,t),p.autoClear=x,p.autoClearColor=_,p.autoClearDepth=E,p.autoClearStencil=T,t.background=A,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(L_,am(t))}_fromTexture(t,i){t.mapping===bs||t.mapping===er?this._setSize(t.image.length===0?L_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=tf(t,!1,!1),s=Math.log2(t)-s3;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=tf(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u3(),this._integrationMaterial=f3());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/qy);for(let d=0;d<=s;d++){const h=ef.lodToRoughness(d,s);if(d>s-o3)u.roughness.value=h,this._cubeMapGenerator.render(t,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(Wy*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._cubeMapGenerator.render(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=d3());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(t,0,s),l.envMap.value=t.texture,this._cubeMapGenerator.render(u,0,s)}}function u3(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f3(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d3(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function h3(o){let t=new WeakMap,i=new WeakMap,s=null;function l(_,E=!1){return _==null?null:E?d(_):u(_)}function u(_){if(_&&_.isTexture){const E=_.mapping;if(E===zu||E===Fu)if(t.has(_)){const T=t.get(_).texture;return h(T,_.mapping)}else{const T=_.image;if(T&&T.height>0){const A=new Em(T.height);return A.fromEquirectangularTexture(o,_),t.set(_,A),_.addEventListener("dispose",g),h(A.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const E=_.mapping,T=E===zu||E===Fu,A=E===bs||E===er;if(T||A){let M=i.get(_);const b=M!==void 0?M.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==b)return s===null&&(s=new ef(o)),M=T?s.fromEquirectangular(_,M):s.fromCubemap(_,M),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),M.texture;if(M!==void 0)return M.texture;{const O=_.image;return T&&O&&O.height>0||A&&O&&p(O)?(s===null&&(s=new ef(o)),M=T?s.fromEquirectangular(_):s.fromCubemap(_),M.texture.pmremVersion=_.pmremVersion,i.set(_,M),_.addEventListener("dispose",v),M.texture):null}}}return _}function h(_,E){return E===zu?_.mapping=bs:E===Fu&&(_.mapping=er),_}function p(_){let E=0;const T=6;for(let A=0;A<T;A++)_[A]!==void 0&&E++;return E===T}function g(_){const E=_.target;E.removeEventListener("dispose",g);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function v(_){const E=_.target;E.removeEventListener("dispose",v);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function x(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:x}}function p3(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Wi("WebGLRenderer: "+s+" extension not supported."),l}}}function m3(o,t,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const M in T.attributes)t.remove(T.attributes[M]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const A=u.get(T);A&&(t.remove(A),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function g(T,A){return l[A.id]!==void 0||(A.addEventListener("dispose",h),l[A.id]=new WeakRef(A),d.register(A,A.id,A),i.memory.geometries++),A}function v(T){const A=T.attributes;for(const M in A)t.update(A[M],o.ARRAY_BUFFER)}function x(T){const A=T.index,M=T.attributes.position;let b=0;if(M===void 0)return;const O=A!==null?A.count:M.count-1,I=M.count>=65535?Ny:wy,L=new I(Math.ceil(O/3)*6,1),z=L.array;if(A!==null){const y=A.array;b=A.version;for(let N=0,k=0;N<O;N+=3){const F=y[N+0],Y=y[N+1],Q=y[N+2];z[k++]=F,z[k++]=Y,z[k++]=Y,z[k++]=Q,z[k++]=Q,z[k++]=F}}else{b=M.version;for(let y=0,N=0;y<O;y+=3){const k=y+0,F=y+1,Y=y+2;z[N++]=k,z[N++]=F,z[N++]=F,z[N++]=Y,z[N++]=Y,z[N++]=k}}L.version=b;const w=u.get(T);w&&t.remove(w),u.set(T,L)}function _(T){const A=u.get(T);if(A){const M=T.index;M!==null&&A.version<M.version&&x(T)}else x(T);return u.get(T)}function E(){for(const T in l){const A=l[T].deref();A!==void 0&&p(A)}}return{get:g,update:v,getWireframeAttribute:_,dispose:E}}function g3(o,t,i){let s;function l(x){s=x}let u,d;function h(x){u=x.type,d=x.bytesPerElement}function p(x,_){o.drawElements(s,_,u,x*d),i.update(_,s,1)}function g(x,_,E){E!==0&&(o.drawElementsInstanced(s,_,u,x*d,E),i.update(_,s,E))}function v(x,_,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,u,x,0,E);let A=0;for(let M=0;M<E;M++)A+=_[M];i.update(A,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=v}function x3(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:Xe("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function v3(o,t,i){const s=new WeakMap,l=new cn;function u(d,h,p){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==x){let F=function(){N.dispose(),s.delete(h),h.removeEventListener("dispose",F)};var E=F;_!==void 0&&_.texture.dispose();const T=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let L=0;T===!0&&(L=1),A===!0&&(L=2),M===!0&&(L=3);let z=h.attributes.position.count*L,w=1;z>t.maxTextureSize&&(w=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);const y=new Float32Array(z*w*4*x),N=new Ay(y,z,w,x);N.type=ji,N.needsUpdate=!0;const k=L*4;for(let Y=0;Y<x;Y++){const Q=b[Y],V=O[Y],it=I[Y],et=z*w*4*Y;for(let j=0;j<Q.count;j++){const G=j*k;T===!0&&(l.fromBufferAttribute(Q,j),y[et+G+0]=l.x,y[et+G+1]=l.y,y[et+G+2]=l.z,y[et+G+3]=0),A===!0&&(l.fromBufferAttribute(V,j),y[et+G+4]=l.x,y[et+G+5]=l.y,y[et+G+6]=l.z,y[et+G+7]=0),M===!0&&(l.fromBufferAttribute(it,j),y[et+G+8]=l.x,y[et+G+9]=l.y,y[et+G+10]=l.z,y[et+G+11]=it.itemSize===4?l.w:1)}}_={count:x,texture:N,size:new le(z,w)},s.set(h,_),h.addEventListener("dispose",F)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let M=0;M<g.length;M++)T+=g[M];const A=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:u}}function _3(o,t,i,s,l){let u=new WeakMap;function d(g){const v=l.render.frame,x=g.geometry,_=t.get(g,x);if(u.get(_)!==v&&(t.update(_),u.set(_,v)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),u.get(g)!==v&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,v))),g.isSkinnedMesh){const E=g.skeleton;u.get(E)!==v&&(E.update(),u.set(E,v))}return _}function h(){u=new WeakMap}function p(g){const v=g.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:h}}const y3={[ly]:"LINEAR_TONE_MAPPING",[cy]:"REINHARD_TONE_MAPPING",[uy]:"CINEON_TONE_MAPPING",[lm]:"ACES_FILMIC_TONE_MAPPING",[dy]:"AGX_TONE_MAPPING",[hy]:"NEUTRAL_TONE_MAPPING",[fy]:"CUSTOM_TONE_MAPPING"};function S3(o,t,i,s,l,u){const d=new fa(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,g=null;const v=new Di;v.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new _n([0,2,0,0,2,0],2));const x=new sT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Kn(v,x),E=new ky(-1,1,1,-1,0,1);let T=null,A=null,M=!1,b,O=null,I=[],L=!1,z=performance.now();this.setSize=function(w,y){d.setSize(w,y),h!==null&&h.setSize(w,y),p!==null&&p.setSize(w,y);for(let N=0;N<I.length;N++){const k=I[N];k.setSize&&k.setSize(w,y)}},this.setEffects=function(w){I=w,L=I.length>0&&I[0].isRenderPass===!0;const y=d.width,N=d.height;I.length>0&&h===null&&(h=new fa(y,N,{type:ha,depthBuffer:!1,stencilBuffer:!1}),p=new fa(y,N,{type:ha,depthBuffer:!1,stencilBuffer:!1}));const k=l===!0&&I.some(F=>F.needsDepthTexture===!0);k!==(d.depthTexture!==null)&&(k===!0&&g===null&&(g=new po(y,N),u===!0&&(g.format=Pa,g.type=ho)),d.dispose(),d.depthTexture=k?g:null,d.resolveDepthBuffer=k,d.storeMultisampledDepthBuffer=k);for(let F=0;F<I.length;F++){const Y=I[F];Y.setSize&&Y.setSize(y,N),k&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(g)}},this.begin=function(w,y){if(M||w.toneMapping===Fa&&I.length===0)return!1;if(O=y,y!==null){const N=y.width,k=y.height;(d.width!==N||d.height!==k)&&this.setSize(N,k)}return L===!1&&w.setRenderTarget(d),b=w.toneMapping,w.toneMapping=Fa,!0},this.hasRenderPass=function(){return L},this.end=function(w){w.toneMapping=b,M=!0;const y=performance.now(),N=(y-z)/1e3;z=y;let k=d,F=h;for(let Y=0;Y<I.length;Y++){const Q=I[Y];Q.enabled!==!1&&(Q.render(w,F,k,N),Q.needsSwap!==!1&&(k=F,F=F===h?p:h))}if(T!==w.outputColorSpace||A!==w.toneMapping){T=w.outputColorSpace,A=w.toneMapping,x.defines={},Fe.getTransfer(T)===Je&&(x.defines.SRGB_TRANSFER="");const Y=y3[A];Y&&(x.defines[Y]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(O),w.render(_,E),O=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g!==null&&g.dispose(),v.dispose(),x.dispose()}}const Yy=new jn,Zy=new po(1,1),Ky=new Oy(1),Jy=new Ay,Qy=new gE,$y=new Uy,U_=[],O_=[],P_=new Float32Array(16),I_=new Float32Array(9),z_=new Float32Array(4);function _o(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=U_[l];if(u===void 0&&(u=new Float32Array(l),U_[l]=u),t!==0){s.toArray(u,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(u,h)}return u}function Cn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Rn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function rf(o,t){let i=O_[t];i===void 0&&(i=new Int32Array(t),O_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function M3(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function b3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2fv(this.addr,t),Rn(i,t)}}function E3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Cn(i,t))return;o.uniform3fv(this.addr,t),Rn(i,t)}}function T3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4fv(this.addr,t),Rn(i,t)}}function A3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;z_.set(s),o.uniformMatrix2fv(this.addr,!1,z_),Rn(i,s)}}function C3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;I_.set(s),o.uniformMatrix3fv(this.addr,!1,I_),Rn(i,s)}}function R3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Cn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Rn(i,t)}else{if(Cn(i,s))return;P_.set(s),o.uniformMatrix4fv(this.addr,!1,P_),Rn(i,s)}}function w3(o,t){const i=this.cache;t=Number(t),i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function N3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2iv(this.addr,t),Rn(i,t)}}function D3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3iv(this.addr,t),Rn(i,t)}}function L3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4iv(this.addr,t),Rn(i,t)}}function U3(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function O3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Cn(i,t))return;o.uniform2uiv(this.addr,t),Rn(i,t)}}function P3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Cn(i,t))return;o.uniform3uiv(this.addr,t),Rn(i,t)}}function I3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Cn(i,t))return;o.uniform4uiv(this.addr,t),Rn(i,t)}}function of(o){return o.version===0&&(o.compareFunction=Ey,o.needsUpdate=!0),o}function z3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=of(Zy):u=Yy,i.setTexture2D(t||u,l)}function F3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Qy,l)}function B3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=of(Ky):u=$y,i.setTextureCube(t||u,l)}function H3(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Jy,l)}function G3(o){switch(o){case 5126:return M3;case 35664:return b3;case 35665:return E3;case 35666:return T3;case 35674:return A3;case 35675:return C3;case 35676:return R3;case 5124:case 35670:return w3;case 35667:case 35671:return N3;case 35668:case 35672:return D3;case 35669:case 35673:return L3;case 5125:return U3;case 36294:return O3;case 36295:return P3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return z3;case 35679:case 36299:case 36307:return F3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return H3}}function k3(o,t){o.uniform1fv(this.addr,t)}function V3(o,t){const i=_o(t,this.size,2);o.uniform2fv(this.addr,i)}function j3(o,t){const i=_o(t,this.size,3);o.uniform3fv(this.addr,i)}function X3(o,t){const i=_o(t,this.size,4);o.uniform4fv(this.addr,i)}function W3(o,t){const i=_o(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function q3(o,t){const i=_o(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Y3(o,t){const i=_o(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Z3(o,t){o.uniform1iv(this.addr,t)}function K3(o,t){o.uniform2iv(this.addr,t)}function J3(o,t){o.uniform3iv(this.addr,t)}function Q3(o,t){o.uniform4iv(this.addr,t)}function $3(o,t){o.uniform1uiv(this.addr,t)}function tC(o,t){o.uniform2uiv(this.addr,t)}function eC(o,t){o.uniform3uiv(this.addr,t)}function nC(o,t){o.uniform4uiv(this.addr,t)}function iC(o,t,i){const s=this.cache,l=t.length,u=rf(i,l);Cn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=of(Zy):d=Yy;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,u[h])}function aC(o,t,i){const s=this.cache,l=t.length,u=rf(i,l);Cn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||Qy,u[d])}function sC(o,t,i){const s=this.cache,l=t.length,u=rf(i,l);Cn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=of(Ky):d=$y;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,u[h])}function rC(o,t,i){const s=this.cache,l=t.length,u=rf(i,l);Cn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||Jy,u[d])}function oC(o){switch(o){case 5126:return k3;case 35664:return V3;case 35665:return j3;case 35666:return X3;case 35674:return W3;case 35675:return q3;case 35676:return Y3;case 5124:case 35670:return Z3;case 35667:case 35671:return K3;case 35668:case 35672:return J3;case 35669:case 35673:return Q3;case 5125:return $3;case 36294:return tC;case 36295:return eC;case 36296:return nC;case 35678:case 36198:case 36298:case 36306:case 35682:return iC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return sC;case 36289:case 36303:case 36311:case 36292:return rC}}class lC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=G3(i.type)}}class cC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=oC(i.type)}}class uC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(t,i[h.id],s)}}}const pp=/(\w+)(\])?(\[|\.)?/g;function F_(o,t){o.seq.push(t),o.map[t.id]=t}function fC(o,t,i){const s=o.name,l=s.length;for(pp.lastIndex=0;;){const u=pp.exec(s),d=pp.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){F_(i,g===void 0?new lC(h,o,t):new cC(h,o,t));break}else{let x=i.map[h];x===void 0&&(x=new uC(h),F_(i,x)),i=x}}}class ju{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),p=t.getUniformLocation(i,h.name);fC(h,p,this)}const l=[],u=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function B_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const dC=37297;let hC=0;function pC(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const H_=new ve;function mC(o){Fe._getMatrix(H_,Fe.workingColorSpace,o);const t=`mat3( ${H_.elements.map(i=>i.toFixed(4))} )`;switch(Fe.getTransfer(o)){case Ku:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function G_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+pC(o.getShaderSource(t),h)}else return u}function gC(o,t){const i=mC(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xC={[ly]:"Linear",[cy]:"Reinhard",[uy]:"Cineon",[lm]:"ACESFilmic",[dy]:"AgX",[hy]:"Neutral",[fy]:"Custom"};function vC(o,t){const i=xC[t];return i===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Uu=new Z;function _C(){Fe.getLuminanceCoefficients(Uu);const o=Uu.x.toFixed(4),t=Uu.y.toFixed(4),i=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function SC(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function MC(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function El(o){return o!==""}function k_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function V_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bC=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(o){return o.replace(bC,EC)}function EC(o,t){const i=Te[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sm(i)}const TC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j_(o){return o.replace(TC,AC)}function AC(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function X_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const CC={[Iu]:"SHADOWMAP_TYPE_PCF",[Ml]:"SHADOWMAP_TYPE_VSM"};function RC(o){return CC[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wC={[er]:"ENVMAP_MODE_REFRACTION"};function NC(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":wC[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const DC={[oy]:"ENVMAP_BLENDING_MULTIPLY",[Wb]:"ENVMAP_BLENDING_MIX",[qb]:"ENVMAP_BLENDING_ADD"};function LC(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":DC[o.combine]||"ENVMAP_BLENDING_NONE"}function UC(o,t,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=RC(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=NC(i),x=LC(i),_=yC(i),E=SC(u),T=l.createProgram();let A,M,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(A=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(El).join(`
`),A.length>0&&(A+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(El).join(`
`),M.length>0&&(M+=`
`)):(A=[X_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),M=[X_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+x:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Fa?"#define TONE_MAPPING":"",i.toneMapping!==Fa?Te.tonemapping_pars_fragment:"",i.toneMapping!==Fa?vC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,gC("linearToOutputTexel",i.outputColorSpace),_C(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(El).join(`
`)),d=sm(d),d=k_(d,i),d=V_(d,i),h=sm(h),h=k_(h,i),h=V_(h,i),d=j_(d),h=j_(h),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,A=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,M=["#define varying in",i.glslVersion===Yv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const O=b+A+d,I=b+M+h,L=B_(l,l.VERTEX_SHADER,O),z=B_(l,l.FRAGMENT_SHADER,I);l.attachShader(T,L),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function w(F){if(o.debug.checkShaderErrors){const Y=l.getProgramInfoLog(T)||"",Q=l.getShaderInfoLog(L)||"",V=l.getShaderInfoLog(z)||"",it=Y.trim(),et=Q.trim(),j=V.trim();let G=!0,nt=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(G=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,L,z);else{const at=G_(l,L,"vertex"),ft=G_(l,z,"fragment");Xe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+it+`
`+at+`
`+ft)}else it!==""?ge("WebGLProgram: Program Info Log:",it):(et===""||j==="")&&(nt=!1);nt&&(F.diagnostics={runnable:G,programLog:it,vertexShader:{log:et,prefix:A},fragmentShader:{log:j,prefix:M}})}l.deleteShader(L),l.deleteShader(z),y=new ju(l,T),N=MC(l,T)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let N;this.getAttributes=function(){return N===void 0&&w(this),N};let k=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=l.getProgramParameter(T,dC)),k},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=hC++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=z,this}let OC=0;class PC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new IC(t),i.set(t,s)),s}}class IC{constructor(t){this.id=OC++,this.code=t,this.usedTimes=0}}function zC(o){return o===nr||o===qu||o===Yu}function FC(o,t,i,s,l,u){const d=new Cy,h=new PC,p=new Set,g=[],v=new Map,x=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return p.add(y),y===0?"uv":`uv${y}`}function T(y,N,k,F,Y,Q){const V=F.fog,it=Y.geometry,et=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||et,j),nt=_[y.type];let at=s.precision;y.precision!==null&&(at=s.getMaxPrecision(y.precision),at!==y.precision&&ge("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));const ft=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Nt=ft!==void 0?ft.length:0;let Ut=0;it.morphAttributes.position!==void 0&&(Ut=1),it.morphAttributes.normal!==void 0&&(Ut=2),it.morphAttributes.color!==void 0&&(Ut=3);let Ft,U,K,pt;if(nt){const Wt=la[nt];Ft=Wt.vertexShader,U=Wt.fragmentShader}else{Ft=y.vertexShader,U=y.fragmentShader;const Wt=h.getVertexShaderStage(y),Se=h.getFragmentShaderStage(y);h.update(y,Wt,Se),K=Wt.id,pt=Se.id}const lt=o.getRenderTarget(),St=o.state.buffers.depth.getReversed(),xt=Y.isInstancedMesh===!0,Bt=Y.isBatchedMesh===!0,vt=!!y.map,wt=!!y.matcap,mt=!!G,Ct=mt&&G.isPMREMTexture===!0,te=!!y.aoMap,Zt=!!y.lightMap,fe=!!y.bumpMap&&y.wireframe===!1,Yt=!!y.normalMap,we=!!y.displacementMap,he=!!y.emissiveMap,Ge=!!y.metalnessMap,rn=!!y.roughnessMap,en=y.anisotropy>0,q=y.clearcoat>0,nn=y.diffuseRoughness>0,Le=y.dispersion>0,Ue=y.retroreflectivity>0,Lt=y.iridescence>0,Ve=y.sheen>0,re=y.transmission>0,pe=en&&!!y.anisotropyMap,P=q&&!!y.clearcoatMap,R=q&&!!y.clearcoatNormalMap,rt=q&&!!y.clearcoatRoughnessMap,At=nn&&!!y.diffuseRoughnessMap,bt=Lt&&!!y.iridescenceMap,Pt=Lt&&!!y.iridescenceThicknessMap,Ht=Ve&&!!y.sheenColorMap,gt=Ve&&!!y.sheenRoughnessMap,yt=!!y.specularMap,It=!!y.specularColorMap,Qt=!!y.specularIntensityMap,H=re&&!!y.transmissionMap,_t=re&&!!y.thicknessMap,Rt=!!y.gradientMap,Dt=!!y.alphaMap,kt=y.alphaTest>0,Gt=!!y.alphaHash,ne=!!y.extensions;let Tt=Fa;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const ce=Ct?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ie={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Ft,fragmentShader:U,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:Bt,batchingColor:Bt&&Y._colorsTexture!==null,instancing:xt,instancingColor:xt&&Y.instanceColor!==null,instancingMorph:xt&&Y.morphTexture!==null,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:vt,matcap:wt,envMap:mt,envMapMode:mt&&G.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?ce.length-1:null,envMapSize:Ct?ce[0].width:null,aoMap:te,lightMap:Zt,bumpMap:fe,normalMap:Yt,displacementMap:we,emissiveMap:he,normalMapObjectSpace:Yt&&y.normalMapType===Kb,normalMapTangentSpace:Yt&&y.normalMapType===nm,packedNormalMap:Yt&&y.normalMapType===nm&&zC(y.normalMap.format),metalnessMap:Ge,roughnessMap:rn,anisotropy:en,anisotropyMap:pe,clearcoat:q,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:rt,diffuseRoughness:nn,diffuseRoughnessMap:At,dispersion:Le,retroreflection:Ue,iridescence:Lt,iridescenceMap:bt,iridescenceThicknessMap:Pt,sheen:Ve,sheenColorMap:Ht,sheenRoughnessMap:gt,specularMap:yt,specularColorMap:It,specularIntensityMap:Qt,transmission:re,transmissionMap:H,thicknessMap:_t,gradientMap:Rt,opaque:y.transparent===!1&&y.blending===Tl&&y.alphaToCoverage===!1,alphaMap:Dt,alphaTest:kt,alphaHash:Gt,combine:y.combine,mapUv:vt&&E(y.map.channel),aoMapUv:te&&E(y.aoMap.channel),lightMapUv:Zt&&E(y.lightMap.channel),bumpMapUv:fe&&E(y.bumpMap.channel),normalMapUv:Yt&&E(y.normalMap.channel),displacementMapUv:we&&E(y.displacementMap.channel),emissiveMapUv:he&&E(y.emissiveMap.channel),metalnessMapUv:Ge&&E(y.metalnessMap.channel),roughnessMapUv:rn&&E(y.roughnessMap.channel),anisotropyMapUv:pe&&E(y.anisotropyMap.channel),clearcoatMapUv:P&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:gt&&E(y.sheenRoughnessMap.channel),specularMapUv:yt&&E(y.specularMap.channel),specularColorMapUv:It&&E(y.specularColorMap.channel),specularIntensityMapUv:Qt&&E(y.specularIntensityMap.channel),transmissionMapUv:H&&E(y.transmissionMap.channel),thicknessMapUv:_t&&E(y.thicknessMap.channel),alphaMapUv:Dt&&E(y.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Yt||en),vertexNormals:!!it.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!it.attributes.uv&&(vt||Dt),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||it.attributes.normal===void 0&&Yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:St,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:it.attributes.position!==void 0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Ut,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:vt&&y.map.isVideoTexture===!0&&Fe.getTransfer(y.map.colorSpace)===Je,decodeVideoTextureEmissive:he&&y.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(y.emissiveMap.colorSpace)===Je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oa,flipSided:y.side===ai,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ie.vertexUv1s=p.has(1),ie.vertexUv2s=p.has(2),ie.vertexUv3s=p.has(3),p.clear(),ie}function A(y){const N=[];if(y.shaderID?N.push(y.shaderID):(N.push(y.customVertexShaderID),N.push(y.customFragmentShaderID)),y.defines!==void 0)for(const k in y.defines)N.push(k),N.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(M(N,y),b(N,y)),N.push(y.customProgramCacheKey),N.join()}function M(y,N){y.push(N.precision),y.push(N.outputColorSpace),y.push(N.envMapMode),y.push(N.envMapPMREM),y.push(N.envMapMaxLod),y.push(N.envMapSize),y.push(N.mapUv),y.push(N.alphaMapUv),y.push(N.lightMapUv),y.push(N.aoMapUv),y.push(N.bumpMapUv),y.push(N.normalMapUv),y.push(N.displacementMapUv),y.push(N.emissiveMapUv),y.push(N.metalnessMapUv),y.push(N.roughnessMapUv),y.push(N.anisotropyMapUv),y.push(N.clearcoatMapUv),y.push(N.clearcoatNormalMapUv),y.push(N.clearcoatRoughnessMapUv),y.push(N.diffuseRoughnessMapUv),y.push(N.iridescenceMapUv),y.push(N.iridescenceThicknessMapUv),y.push(N.sheenColorMapUv),y.push(N.sheenRoughnessMapUv),y.push(N.specularMapUv),y.push(N.specularColorMapUv),y.push(N.specularIntensityMapUv),y.push(N.transmissionMapUv),y.push(N.thicknessMapUv),y.push(N.combine),y.push(N.fogExp2),y.push(N.sizeAttenuation),y.push(N.morphTargetsCount),y.push(N.numSunLights),y.push(N.numDirLights),y.push(N.numPointLights),y.push(N.numSpotLights),y.push(N.numSpotLightMaps),y.push(N.numHemiLights),y.push(N.numRectAreaLights),y.push(N.numSunLightShadows),y.push(N.numDirLightShadows),y.push(N.numPointLightShadows),y.push(N.numSpotLightShadows),y.push(N.numSpotLightShadowsWithMaps),y.push(N.numLightProbeGrids),y.push(N.shadowMapType),y.push(N.toneMapping),y.push(N.numClippingPlanes),y.push(N.numClipIntersection),y.push(N.depthPacking)}function b(y,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function O(y){const N=_[y.type];let k;if(N){const F=la[N];k=nT.clone(F.uniforms)}else k=y.uniforms;return k}function I(y,N){let k=v.get(N);return k!==void 0?++k.usedTimes:(k=new UC(o,N,y,l),g.push(k),v.set(N,k)),k}function L(y){if(--y.usedTimes===0){const N=g.indexOf(y);g[N]=g[g.length-1],g.pop(),v.delete(y.cacheKey),y.destroy()}}function z(y){h.remove(y)}function w(){h.dispose()}return{getParameters:T,getProgramCacheKey:A,getUniforms:O,acquireProgram:I,releaseProgram:L,releaseShaderCache:z,programs:g,dispose:w}}function BC(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function HC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function W_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function q_(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function d(_){let E=0;return _.isInstancedMesh&&(E+=2),_.isSkinnedMesh&&(E+=1),E}function h(_,E,T,A,M,b){let O=o[t];return O===void 0?(O={id:_.id,object:_,geometry:E,material:T,materialVariant:d(_),groupOrder:A,renderOrder:_.renderOrder,z:M,group:b},o[t]=O):(O.id=_.id,O.object=_,O.geometry=E,O.material=T,O.materialVariant=d(_),O.groupOrder=A,O.renderOrder=_.renderOrder,O.z=M,O.group=b),t++,O}function p(_,E,T,A,M,b,O){O.reversedDepth===!0&&(M=-M);const I=h(_,E,T,A,M,b);T.transmission>0?s.push(I):T.transparent===!0?l.push(I):i.push(I)}function g(_,E,T,A,M,b){const O=h(_,E,T,A,M,b);T.transmission>0?s.unshift(O):T.transparent===!0?l.unshift(O):i.unshift(O)}function v(_,E){i.length>1&&i.sort(_||HC),s.length>1&&s.sort(E||W_),l.length>1&&l.sort(E||W_)}function x(){for(let _=t,E=o.length;_<E;_++){const T=o[_];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:g,finish:x,sort:v}}function GC(){let o=new WeakMap;function t(s,l){const u=o.get(s);let d;return u===void 0?(d=new q_,o.set(s,[d])):l>=u.length?(d=new q_,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function kC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new Z,color:new Re};break;case"SpotLight":i={position:new Z,direction:new Z,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return o[t.id]=i,i}}}function VC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let jC=0;function XC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function WC(o){const t=new kC,i=VC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new Z,u=new un,d=new un;function h(g){let v=0,x=0,_=0,E=0,T=0,A=0,M=0,b=0,O=0,I=0,L=0,z=0,w=0,y=0,N=0,k=0;g.sort(XC);for(let Y=0,Q=g.length;Y<Q;Y++){const V=g[Y],it=V.color,et=V.intensity,j=V.distance;let G=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===nr?G=V.shadow.map.texture:G=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)v+=it.r*et,x+=it.g*et,_+=it.b*et;else if(V.isSunLight){const nt=t.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const at=V.shadow,ft=i.get(V);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),s.sunShadow[T]=ft,s.sunShadowMap[T]=G;const Nt=at.getViewportCount();for(let Ut=0;Ut<Nt;Ut++)s.sunShadowMatrix[A+Ut]=at.getMatrix(Ut),s.sunShadowCascade[A+Ut]=at._cascadeData[Ut];A+=Nt,T++}s.sun[E]=nt,E++}else if(V.isDirectionalLight){const nt=t.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const at=V.shadow,ft=i.get(V);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,s.directionalShadow[M]=ft,s.directionalShadowMap[M]=G,s.directionalShadowMatrix[M]=V.shadow.matrix,z++}s.directional[M]=nt,M++}else if(V.isSpotLight){const nt=t.get(V);nt.position.setFromMatrixPosition(V.matrixWorld),nt.color.copy(it).multiplyScalar(et),nt.distance=j,nt.coneCos=Math.cos(V.angle),nt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),nt.decay=V.decay,s.spot[O]=nt;const at=V.shadow;if(V.map&&(s.spotLightMap[N]=V.map,N++,at.updateMatrices(V),V.castShadow&&k++),s.spotLightMatrix[O]=at.matrix,V.castShadow){const ft=i.get(V);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,s.spotShadow[O]=ft,s.spotShadowMap[O]=G,y++}O++}else if(V.isRectAreaLight){const nt=t.get(V);nt.color.copy(it).multiplyScalar(et),nt.halfWidth.set(V.width*.5,0,0),nt.halfHeight.set(0,V.height*.5,0),s.rectArea[I]=nt,I++}else if(V.isPointLight){const nt=t.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity),nt.distance=V.distance,nt.decay=V.decay,V.castShadow){const at=V.shadow,ft=i.get(V);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,ft.shadowCameraNear=at.camera.near,ft.shadowCameraFar=at.camera.far,s.pointShadow[b]=ft,s.pointShadowMap[b]=G,s.pointShadowMatrix[b]=V.shadow.matrix,w++}s.point[b]=nt,b++}else if(V.isHemisphereLight){const nt=t.get(V);nt.skyColor.copy(V.color).multiplyScalar(et),nt.groundColor.copy(V.groundColor).multiplyScalar(et),s.hemi[L]=nt,L++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qt.LTC_FLOAT_1,s.rectAreaLTC2=qt.LTC_FLOAT_2):(s.rectAreaLTC1=qt.LTC_HALF_1,s.rectAreaLTC2=qt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=x,s.ambient[2]=_;const F=s.hash;(F.sunLength!==E||F.directionalLength!==M||F.pointLength!==b||F.spotLength!==O||F.rectAreaLength!==I||F.hemiLength!==L||F.numSunShadows!==T||F.numDirectionalShadows!==z||F.numPointShadows!==w||F.numSpotShadows!==y||F.numSpotMaps!==N)&&(s.sun.length=E,s.directional.length=M,s.spot.length=O,s.rectArea.length=I,s.point.length=b,s.hemi.length=L,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=A,s.sunShadowCascade.length=A,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=w,s.pointShadowMap.length=w,s.pointShadowMatrix.length=w,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+N-k,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=k,F.sunLength=E,F.directionalLength=M,F.pointLength=b,F.spotLength=O,F.rectAreaLength=I,F.hemiLength=L,F.numSunShadows=T,F.numDirectionalShadows=z,F.numPointShadows=w,F.numSpotShadows=y,F.numSpotMaps=N,s.version=jC++)}function p(g,v){let x=0,_=0,E=0,T=0,A=0,M=0;const b=v.matrixWorldInverse;for(let O=0,I=g.length;O<I;O++){const L=g[O];if(L.isSunLight){const z=s.sun[x];z.direction.setFromMatrixPosition(L.matrixWorld),z.direction.transformDirection(b),x++}else if(L.isDirectionalLight){const z=s.directional[_];z.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(b),_++}else if(L.isSpotLight){const z=s.spot[T];z.position.setFromMatrixPosition(L.matrixWorld),z.position.applyMatrix4(b),z.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(b),T++}else if(L.isRectAreaLight){const z=s.rectArea[A];z.position.setFromMatrixPosition(L.matrixWorld),z.position.applyMatrix4(b),d.identity(),u.copy(L.matrixWorld),u.premultiply(b),d.extractRotation(u),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),A++}else if(L.isPointLight){const z=s.point[E];z.position.setFromMatrixPosition(L.matrixWorld),z.position.applyMatrix4(b),E++}else if(L.isHemisphereLight){const z=s.hemi[M];z.direction.setFromMatrixPosition(L.matrixWorld),z.direction.transformDirection(b),M++}}}return{setup:h,setupView:p,state:s}}function Y_(o){const t=new WC(o),i=[],s=[],l=[];function u(x){v.camera=x,i.length=0,s.length=0,l.length=0}function d(x){x.isLightProbeGrid?l.push(x):i.push(x)}function h(x){s.push(x)}function p(){t.setup(i),l.sort((x,_)=>x.priority-_.priority||x.id-_.id)}function g(x){t.setupView(i,x)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:g,pushLight:d,pushShadow:h}}function qC(o){let t=new WeakMap;function i(l,u=0){const d=t.get(l);let h;return d===void 0?(h=new Y_(o),t.set(l,[h])):u>=d.length?(h=new Y_(o),d.push(h)):h=d[u],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const YC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,KC=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],JC=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Z_=new un,Sl=new Z,mp=new Z;function QC(o,t,i){let s=new Ll;const l=new le,u=new le,d=new cn,h=new rT,p=new oT,g={},v=i.maxTextureSize,x={[tr]:ai,[ai]:tr,[Oa]:Oa},_=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:YC,fragmentShader:ZC}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const T=new Di;T.setAttribute("position",new $s(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Kn(T,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let b=this.type;this.render=function(w,y,N){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||w.length===0)return;this.type===ay&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Iu);const k=o.getRenderTarget(),F=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(co),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const V=b!==this.type;V&&y.traverse(function(it){it.material&&(Array.isArray(it.material)?it.material.forEach(et=>et.needsUpdate=!0):it.material.needsUpdate=!0)});for(let it=0,et=w.length;it<et;it++){const j=w[it],G=j.shadow;if(G===void 0){ge("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const nt=G.getFrameExtents();l.multiply(nt),u.copy(G.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/nt.x),l.x=u.x*nt.x,G.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/nt.y),l.y=u.y*nt.y,G.mapSize.y=u.y));const at=o.state.buffers.depth.getReversed();if(G.camera._reversedDepth=at,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ml){if(j.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fa(l.x,l.y,{format:nr,type:ha,minFilter:ii,magFilter:ii,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new po(l.x,l.y,ji),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Ha,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn}else j.isPointLight?(G.map=new Em(l.x),G.map.depthTexture=new Oy(l.x,da)):(G.map=new fa(l.x,l.y),G.map.depthTexture=new po(l.x,l.y,da)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Ha,this.type===Iu?(G.map.depthTexture.compareFunction=at?by:My,G.map.depthTexture.minFilter=ii,G.map.depthTexture.magFilter=ii):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const ft=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,N);const Nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:N.layers;for(let Ut=0;Ut<ft;Ut++){const Ft=G.getCamera(Ut);if(j.isPointLight){const U=G.camera,K=G.matrix,pt=j.distance||U.far;pt!==U.far&&(U.far=pt,U.updateProjectionMatrix()),Sl.setFromMatrixPosition(j.matrixWorld),U.position.copy(Sl),mp.copy(U.position),mp.add(KC[Ut]),U.up.copy(JC[Ut]),U.lookAt(mp),U.updateMatrixWorld(),K.makeTranslation(-Sl.x,-Sl.y,-Sl.z),Z_.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Z_,U.coordinateSystem,U.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)o.setRenderTarget(G.map,Ut),o.clear();else{Ut===0&&(o.setRenderTarget(G.map),o.clear());const U=G.getViewport(Ut);d.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),Q.viewport(d)}s=G.getFrustum(Ut),L(y,N,Ft,j,Nt,this.type)}G.isPointLightShadow!==!0&&this.type===Ml&&O(G,N),G.needsUpdate=!1}b=this.type,M.needsUpdate=!1,o.setRenderTarget(k,F,Y)};function O(w,y){const N=t.update(A);_.defines.VSM_SAMPLES!==w.blurSamples&&(_.defines.VSM_SAMPLES=w.blurSamples,E.defines.VSM_SAMPLES=w.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),w.mapPass===null?w.mapPass=new fa(l.x,l.y,{format:nr,type:ha}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),_.uniforms.shadow_pass.value=w.map.depthTexture,_.uniforms.resolution.value.set(w.map.width,w.map.height),_.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(y,null,N,_,A,null),E.uniforms.shadow_pass.value=w.mapPass.texture,E.uniforms.resolution.value.set(w.map.width,w.map.height),E.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(y,null,N,E,A,null)}function I(w,y,N,k){let F=null;const Y=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Y!==void 0)F=Y;else if(F=N.isPointLight===!0?p:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const Q=F.uuid,V=y.uuid;let it=g[Q];it===void 0&&(it={},g[Q]=it);let et=it[V];et===void 0&&(et=F.clone(),it[V]=et,y.addEventListener("dispose",z)),F=et}if(F.visible=y.visible,F.wireframe=y.wireframe,k===Ml?F.side=y.shadowSide!==null?y.shadowSide:y.side:F.side=y.shadowSide!==null?y.shadowSide:x[y.side],F.alphaMap=y.alphaMap,F.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,F.map=y.map,F.clipShadows=y.clipShadows,F.clippingPlanes=y.clippingPlanes,F.clipIntersection=y.clipIntersection,F.displacementMap=y.displacementMap,F.displacementScale=y.displacementScale,F.displacementBias=y.displacementBias,F.wireframeLinewidth=y.wireframeLinewidth,F.linewidth=y.linewidth,N.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const Q=o.properties.get(F);Q.light=N}return F}function L(w,y,N,k,F,Y){if(w.visible===!1)return;if(w.layers.test(F)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&Y===Ml)&&(!w.frustumCulled||w.intersectsFrustum(s))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);const it=t.update(w),et=w.material;if(Array.isArray(et)){const j=it.groups;for(let G=0,nt=j.length;G<nt;G++){const at=j[G],ft=et[at.materialIndex];if(ft&&ft.visible){const Nt=I(w,ft,k,Y);w.onBeforeShadow(o,w,y,N,it,Nt,at),o.renderBufferDirect(N,null,it,Nt,w,at),w.onAfterShadow(o,w,y,N,it,Nt,at)}}}else if(et.visible){const j=I(w,et,k,Y);w.onBeforeShadow(o,w,y,N,it,j,null),o.renderBufferDirect(N,null,it,j,w,null),w.onAfterShadow(o,w,y,N,it,j,null)}}const V=w.children;for(let it=0,et=V.length;it<et;it++)L(V[it],y,N,k,F,Y)}function z(w){w.target.removeEventListener("dispose",z);for(const N in g){const k=g[N],F=w.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function $C(o,t){function i(){let H=!1;const _t=new cn;let Rt=null;const Dt=new cn(0,0,0,0);return{setMask:function(kt){Rt!==kt&&!H&&(o.colorMask(kt,kt,kt,kt),Rt=kt)},setLocked:function(kt){H=kt},setClear:function(kt,Gt,ne,Tt,ce){ce===!0&&(kt*=Tt,Gt*=Tt,ne*=Tt),_t.set(kt,Gt,ne,Tt),Dt.equals(_t)===!1&&(o.clearColor(kt,Gt,ne,Tt),Dt.copy(_t))},reset:function(){H=!1,Rt=null,Dt.set(-1,0,0,0)}}}function s(){let H=!1,_t=!1,Rt=null,Dt=null,kt=null;return{setReversed:function(Gt){if(_t!==Gt){const ne=t.get("EXT_clip_control");Gt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),_t=Gt;const Tt=kt;kt=null,this.setClear(Tt)}},getReversed:function(){return _t},setTest:function(Gt){Gt?St(o.DEPTH_TEST):xt(o.DEPTH_TEST)},setMask:function(Gt){Rt!==Gt&&!H&&(o.depthMask(Gt),Rt=Gt)},setFunc:function(Gt){if(_t&&(Gt=oE[Gt]),Dt!==Gt){switch(Gt){case xp:o.depthFunc(o.NEVER);break;case vp:o.depthFunc(o.ALWAYS);break;case _p:o.depthFunc(o.LESS);break;case wl:o.depthFunc(o.LEQUAL);break;case yp:o.depthFunc(o.EQUAL);break;case Sp:o.depthFunc(o.GEQUAL);break;case Mp:o.depthFunc(o.GREATER);break;case bp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Dt=Gt}},setLocked:function(Gt){H=Gt},setClear:function(Gt){kt!==Gt&&(kt=Gt,_t&&(Gt=1-Gt),o.clearDepth(Gt))},reset:function(){H=!1,Rt=null,Dt=null,kt=null,_t=!1}}}function l(){let H=!1,_t=null,Rt=null,Dt=null,kt=null,Gt=null,ne=null,Tt=null,ce=null;return{setTest:function(ie){H||(ie?St(o.STENCIL_TEST):xt(o.STENCIL_TEST))},setMask:function(ie){_t!==ie&&!H&&(o.stencilMask(ie),_t=ie)},setFunc:function(ie,Wt,Se){(Rt!==ie||Dt!==Wt||kt!==Se)&&(o.stencilFunc(ie,Wt,Se),Rt=ie,Dt=Wt,kt=Se)},setOp:function(ie,Wt,Se){(Gt!==ie||ne!==Wt||Tt!==Se)&&(o.stencilOp(ie,Wt,Se),Gt=ie,ne=Wt,Tt=Se)},setLocked:function(ie){H=ie},setClear:function(ie){ce!==ie&&(o.clearStencil(ie),ce=ie)},reset:function(){H=!1,_t=null,Rt=null,Dt=null,kt=null,Gt=null,ne=null,Tt=null,ce=null}}}const u=new i,d=new s,h=new l;let p={};const g=new WeakMap;let v={},x={},_={},E=new WeakMap,T=[],A=null,M=!1,b=null,O=null,I=null,L=null,z=null,w=null,y=null,N=new Re(0,0,0),k=0,F=!1,Y=null,Q=null,V=null,it=null,et=null;const j=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,nt=0;const at=o.getParameter(o.VERSION);at.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(at)[1]),G=nt>=1):at.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),G=nt>=2);let ft=null,Nt={};const Ut=o.getParameter(o.SCISSOR_BOX),Ft=o.getParameter(o.VIEWPORT),U=new cn().fromArray(Ut),K=new cn().fromArray(Ft);function pt(H,_t,Rt,Dt){const kt=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(H,Gt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ne=0;ne<Rt;ne++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(_t,0,o.RGBA,1,1,Dt,0,o.RGBA,o.UNSIGNED_BYTE,kt):o.texImage2D(_t+ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,kt);return Gt}const lt={};lt[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),lt[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),lt[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),St(o.DEPTH_TEST),d.setFunc(wl),Yt(!1),we(Vv),St(o.CULL_FACE),Zt(co);function St(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function xt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Bt(H,_t){return H===o.FRAMEBUFFER?_[o.DRAW_FRAMEBUFFER]===_t&&_[o.READ_FRAMEBUFFER]===_t?!1:(o.bindFramebuffer(o.FRAMEBUFFER,_t),_[o.DRAW_FRAMEBUFFER]=_t,_[o.READ_FRAMEBUFFER]=_t,!0):_[H]===_t?!1:(o.bindFramebuffer(H,_t),_[H]=_t,!0)}function vt(H){return H===o.FRAMEBUFFER&&(H=o.DRAW_FRAMEBUFFER),_[H]||null}function wt(H,_t){let Rt=T,Dt=!1;if(H){Rt=E.get(_t),Rt===void 0&&(Rt=[],E.set(_t,Rt));const kt=H.textures;if(Rt.length!==kt.length||Rt[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,ne=kt.length;Gt<ne;Gt++)Rt[Gt]=o.COLOR_ATTACHMENT0+Gt;Rt.length=kt.length,Dt=!0}}else Rt[0]!==o.BACK&&(Rt[0]=o.BACK,Dt=!0);Dt&&o.drawBuffers(Rt)}function mt(H){return A!==H?(o.useProgram(H),A=H,!0):!1}const Ct={[oo]:o.FUNC_ADD,[wb]:o.FUNC_SUBTRACT,[Nb]:o.FUNC_REVERSE_SUBTRACT};Ct[Db]=o.MIN,Ct[Lb]=o.MAX;const te={[Ub]:o.ZERO,[Ob]:o.ONE,[Pb]:o.SRC_COLOR,[sy]:o.SRC_ALPHA,[Gb]:o.SRC_ALPHA_SATURATE,[Bb]:o.DST_COLOR,[zb]:o.DST_ALPHA,[Ib]:o.ONE_MINUS_SRC_COLOR,[ry]:o.ONE_MINUS_SRC_ALPHA,[Hb]:o.ONE_MINUS_DST_COLOR,[Fb]:o.ONE_MINUS_DST_ALPHA,[kb]:o.CONSTANT_COLOR,[Vb]:o.ONE_MINUS_CONSTANT_COLOR,[jb]:o.CONSTANT_ALPHA,[Xb]:o.ONE_MINUS_CONSTANT_ALPHA};function Zt(H,_t,Rt,Dt,kt,Gt,ne,Tt,ce,ie){if(H===co){M===!0&&(xt(o.BLEND),M=!1);return}if(M===!1&&(St(o.BLEND),M=!0),H!==Rb){if(H!==b||ie!==F){if((O!==oo||z!==oo)&&(o.blendEquation(o.FUNC_ADD),O=oo,z=oo),ie)switch(H){case Tl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jv:o.blendFunc(o.ONE,o.ONE);break;case Xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Wv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Xe("WebGLState: Invalid blending: ",H);break}else switch(H){case Tl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Xv:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wv:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",H);break}I=null,L=null,w=null,y=null,N.set(0,0,0),k=0,b=H,F=ie}return}kt=kt||_t,Gt=Gt||Rt,ne=ne||Dt,(_t!==O||kt!==z)&&(o.blendEquationSeparate(Ct[_t],Ct[kt]),O=_t,z=kt),(Rt!==I||Dt!==L||Gt!==w||ne!==y)&&(o.blendFuncSeparate(te[Rt],te[Dt],te[Gt],te[ne]),I=Rt,L=Dt,w=Gt,y=ne),(Tt.equals(N)===!1||ce!==k)&&(o.blendColor(Tt.r,Tt.g,Tt.b,ce),N.copy(Tt),k=ce),b=H,F=!1}function fe(H,_t){H.side===Oa?xt(o.CULL_FACE):St(o.CULL_FACE);let Rt=H.side===ai;_t&&(Rt=!Rt),Yt(Rt),H.blending===Tl&&H.transparent===!1?Zt(co):Zt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),u.setMask(H.colorWrite);const Dt=H.stencilWrite;h.setTest(Dt),Dt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ge(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?St(o.SAMPLE_ALPHA_TO_COVERAGE):xt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(H){Y!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),Y=H)}function we(H){H!==Ab?(St(o.CULL_FACE),H!==Q&&(H===Vv?o.cullFace(o.BACK):H===Cb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xt(o.CULL_FACE),Q=H}function he(H){H!==V&&(G&&o.lineWidth(H),V=H)}function Ge(H,_t,Rt){H?(St(o.POLYGON_OFFSET_FILL),(it!==_t||et!==Rt)&&(it=_t,et=Rt,d.getReversed()&&(_t=-_t,Rt=-Rt),o.polygonOffset(_t,Rt))):xt(o.POLYGON_OFFSET_FILL)}function rn(H){H?St(o.SCISSOR_TEST):xt(o.SCISSOR_TEST)}function en(H){H===void 0&&(H=o.TEXTURE0+j-1),ft!==H&&(o.activeTexture(H),ft=H)}function q(H,_t,Rt){Rt===void 0&&(ft===null?Rt=o.TEXTURE0+j-1:Rt=ft);let Dt=Nt[Rt];Dt===void 0&&(Dt={type:void 0,texture:void 0},Nt[Rt]=Dt),(Dt.type!==H||Dt.texture!==_t)&&(ft!==Rt&&(o.activeTexture(Rt),ft=Rt),o.bindTexture(H,_t||lt[H]),Dt.type=H,Dt.texture=_t)}function nn(){const H=Nt[ft];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Le(){try{o.compressedTexImage2D(...arguments)}catch(H){Xe("WebGLState:",H)}}function Ue(){try{o.compressedTexImage3D(...arguments)}catch(H){Xe("WebGLState:",H)}}function Lt(){try{o.texSubImage2D(...arguments)}catch(H){Xe("WebGLState:",H)}}function Ve(){try{o.texSubImage3D(...arguments)}catch(H){Xe("WebGLState:",H)}}function re(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Xe("WebGLState:",H)}}function pe(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Xe("WebGLState:",H)}}function P(){try{o.texStorage2D(...arguments)}catch(H){Xe("WebGLState:",H)}}function R(){try{o.texStorage3D(...arguments)}catch(H){Xe("WebGLState:",H)}}function rt(){try{o.texImage2D(...arguments)}catch(H){Xe("WebGLState:",H)}}function At(){try{o.texImage3D(...arguments)}catch(H){Xe("WebGLState:",H)}}function bt(H){return x[H]!==void 0?x[H]:o.getParameter(H)}function Pt(H,_t){x[H]!==_t&&(o.pixelStorei(H,_t),x[H]=_t)}function Ht(H){U.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),U.copy(H))}function gt(H){K.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function yt(H,_t){let Rt=g.get(_t);Rt===void 0&&(Rt=new WeakMap,g.set(_t,Rt));let Dt=Rt.get(H);Dt===void 0&&(Dt=o.getUniformBlockIndex(_t,H.name),o.uniformBlockBinding(_t,Dt,Dt),Rt.set(H,Dt))}function It(H,_t,Rt){const kt=g.get(_t).get(H);p[kt]!==Rt&&(o.bindBufferBase(o.UNIFORM_BUFFER,kt,Rt),p[kt]=Rt)}function Qt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},x={},ft=null,Nt={},_={},p={},E=new WeakMap,T=[],A=null,M=!1,b=null,O=null,I=null,L=null,z=null,w=null,y=null,N=new Re(0,0,0),k=0,F=!1,Y=null,Q=null,V=null,it=null,et=null,U.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:St,disable:xt,bindFramebuffer:Bt,getBoundFramebuffer:vt,drawBuffers:wt,useProgram:mt,setBlending:Zt,setMaterial:fe,setFlipSided:Yt,setCullFace:we,setLineWidth:he,setPolygonOffset:Ge,setScissorTest:rn,activeTexture:en,bindTexture:q,unbindTexture:nn,compressedTexImage2D:Le,compressedTexImage3D:Ue,texImage2D:rt,texImage3D:At,pixelStorei:Pt,getParameter:bt,updateUBOMapping:yt,uniformBlockBinding:It,texStorage2D:P,texStorage3D:R,texSubImage2D:Lt,texSubImage3D:Ve,compressedTexSubImage2D:re,compressedTexSubImage3D:pe,scissor:Ht,viewport:gt,reset:Qt}}function tR(o,t,i,s,l,u,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new le,v=new WeakMap,x=new Set;let _;const E=new WeakMap,T=new Set,A=new FinalizationRegistry(P=>T.delete(P));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,R){return M?new OffscreenCanvas(P,R):Ju("canvas")}function O(P,R,rt){let At=1;const bt=pe(P);if((bt.width>rt||bt.height>rt)&&(At=rt/Math.max(bt.width,bt.height)),At<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Pt=Math.floor(At*bt.width),Ht=Math.floor(At*bt.height);_===void 0&&(_=b(Pt,Ht));const gt=R?b(Pt,Ht):_;return gt.width=Pt,gt.height=Ht,gt.getContext("2d").drawImage(P,0,0,Pt,Ht),ge("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Pt+"x"+Ht+")."),gt}else return"data"in P&&ge("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),P;return P}function I(P){return P.type===ji&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function L(P){o.generateMipmap(P)}function z(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(P,R,rt,At,bt,Pt=!1){if(P!==null){if(o[P]!==void 0)return o[P];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ht;At&&(Ht=t.get("EXT_texture_norm16"),Ht||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=R;if(R===o.RED&&(rt===o.FLOAT&&(gt=o.R32F),rt===o.HALF_FLOAT&&(gt=o.R16F),rt===o.UNSIGNED_BYTE&&(gt=o.R8),rt===o.UNSIGNED_SHORT&&Ht&&(gt=Ht.R16_EXT),rt===o.SHORT&&Ht&&(gt=Ht.R16_SNORM_EXT)),R===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.R8UI),rt===o.UNSIGNED_SHORT&&(gt=o.R16UI),rt===o.UNSIGNED_INT&&(gt=o.R32UI),rt===o.BYTE&&(gt=o.R8I),rt===o.SHORT&&(gt=o.R16I),rt===o.INT&&(gt=o.R32I)),R===o.RG&&(rt===o.FLOAT&&(gt=o.RG32F),rt===o.HALF_FLOAT&&(gt=o.RG16F),rt===o.UNSIGNED_BYTE&&(gt=o.RG8),rt===o.UNSIGNED_SHORT&&Ht&&(gt=Ht.RG16_EXT),rt===o.SHORT&&Ht&&(gt=Ht.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),rt===o.UNSIGNED_INT&&(gt=o.RG32UI),rt===o.BYTE&&(gt=o.RG8I),rt===o.SHORT&&(gt=o.RG16I),rt===o.INT&&(gt=o.RG32I)),R===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),rt===o.UNSIGNED_INT&&(gt=o.RGB32UI),rt===o.BYTE&&(gt=o.RGB8I),rt===o.SHORT&&(gt=o.RGB16I),rt===o.INT&&(gt=o.RGB32I)),R===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),rt===o.BYTE&&(gt=o.RGBA8I),rt===o.SHORT&&(gt=o.RGBA16I),rt===o.INT&&(gt=o.RGBA32I)),R===o.RGB&&(rt===o.UNSIGNED_SHORT&&Ht&&(gt=Ht.RGB16_EXT),rt===o.SHORT&&Ht&&(gt=Ht.RGB16_SNORM_EXT),rt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),rt===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),R===o.RGBA){const yt=Pt?Ku:Fe.getTransfer(bt);rt===o.FLOAT&&(gt=o.RGBA32F),rt===o.HALF_FLOAT&&(gt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(gt=yt===Je?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT&&Ht&&(gt=Ht.RGBA16_EXT),rt===o.SHORT&&Ht&&(gt=Ht.RGBA16_SNORM_EXT),rt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function y(P,R){let rt;return P?R===null||R===da||R===ho?rt=o.DEPTH24_STENCIL8:R===ji?rt=o.DEPTH32F_STENCIL8:R===Nl&&(rt=o.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===da||R===ho?rt=o.DEPTH_COMPONENT24:R===ji?rt=o.DEPTH_COMPONENT32F:R===Nl&&(rt=o.DEPTH_COMPONENT16),rt}function N(P,R){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==ii?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function k(P){const R=new WeakRef(P);s.get(P).__ref=R,T.add(R),A.register(P,R,R)}function F(P){const R=s.get(P).__ref;R!==void 0&&(T.delete(R),A.unregister(R))}function Y(P){V(P.target)}function Q(P){it(P.target)}function V(P){P.removeEventListener("dispose",Y),F(P),j(P),P.isVideoTexture&&v.delete(P),P.isHTMLTexture&&x.delete(P)}function it(P){P.removeEventListener("dispose",Q),F(P),nt(P)}function et(){for(const P of T){const R=P.deref();R!==void 0&&(R.isRenderTarget===!0?it(R):V(R))}T.clear(),x.clear()}function j(P){const R=s.get(P);if(R.__webglInit===void 0)return;const rt=P.source,At=E.get(rt);if(At){const bt=At[R.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&G(P),Object.keys(At).length===0&&E.delete(rt)}s.remove(P)}function G(P){const R=s.get(P);o.deleteTexture(R.__webglTexture);const rt=P.source,At=E.get(rt);delete At[R.__cacheKey],d.memory.textures--}function nt(P){const R=s.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();const rt=P.depthTexture;if(rt&&rt.renderTarget===P&&V(rt),P.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(R.__webglFramebuffer[bt]))for(let Pt=0;Pt<R.__webglFramebuffer[bt].length;Pt++)o.deleteFramebuffer(R.__webglFramebuffer[bt][Pt]);else o.deleteFramebuffer(R.__webglFramebuffer[bt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[bt])}else{if(Array.isArray(R.__webglFramebuffer))for(let bt=0;bt<R.__webglFramebuffer.length;bt++)o.deleteFramebuffer(R.__webglFramebuffer[bt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let bt=0;bt<R.__webglColorRenderbuffer.length;bt++)R.__webglColorRenderbuffer[bt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[bt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const At=P.textures;for(let bt=0,Pt=At.length;bt<Pt;bt++){const Ht=s.get(At[bt]);Ht.__webglTexture&&(o.deleteTexture(Ht.__webglTexture),d.memory.textures--),s.remove(At[bt])}s.remove(P)}let at=0;function ft(){at=0}function Nt(){return at}function Ut(P){at=P}function Ft(){const P=at;return P>=l.maxTextures&&ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),at+=1,P}function U(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function K(P,R){const rt=s.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&rt.__version!==P.version){const At=P.image;if(At===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(rt,P,R);return}}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+R)}function pt(P,R){const rt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){Zt(rt,P,R);return}else P.isExternalTexture&&(rt.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+R)}function lt(P,R){const rt=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&rt.__version!==P.version){Zt(rt,P,R);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+R)}function St(P,R){const rt=s.get(P);if(P.version>0&&rt.__version!==P.version){fe(rt,P,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+R)}const xt={[Ep]:o.REPEAT,[za]:o.CLAMP_TO_EDGE,[Tp]:o.MIRRORED_REPEAT},Bt={[xn]:o.NEAREST,[zh]:o.NEAREST_MIPMAP_NEAREST,[qv]:o.NEAREST_MIPMAP_LINEAR,[ii]:o.LINEAR,[Yb]:o.LINEAR_MIPMAP_NEAREST,[fo]:o.LINEAR_MIPMAP_LINEAR},vt={[Qb]:o.NEVER,[Ey]:o.ALWAYS,[$b]:o.LESS,[My]:o.LEQUAL,[tE]:o.EQUAL,[by]:o.GEQUAL,[eE]:o.GREATER,[nE]:o.NOTEQUAL};function wt(P,R){let rt=R.magFilter,At=R.minFilter;if(R.type===ji&&R.format!==Ha&&R.format!==Pa&&t.has("OES_texture_float_linear")===!1&&((rt!==xn||At!==xn&&At!==zh)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=xn,At=At!==xn&&At!==ii&&R.mipmaps.length>0?zh:xn),o.texParameteri(P,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,xt[R.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,Bt[rt]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,Bt[At]),R.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,vt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==qv&&R.minFilter!==fo||R.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const bt=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,bt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function mt(P,R){let rt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",Y),k(R));const At=R.source;let bt=E.get(At);bt===void 0&&(bt={},E.set(At,bt));const Pt=U(R);if(Pt!==P.__cacheKey){bt[Pt]===void 0&&(bt[Pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,rt=!0),bt[Pt].usedTimes++;const Ht=bt[P.__cacheKey];Ht!==void 0&&(bt[P.__cacheKey].usedTimes--,Ht.usedTimes===0&&G(R)),P.__cacheKey=Pt,P.__webglTexture=bt[Pt].texture}return rt}function Ct(P,R,rt){return Math.floor(Math.floor(P/rt)/R)}function te(P,R,rt,At){const Pt=P.updateRanges;if(Pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,rt,At,R.data);else{Pt.sort((Qt,H)=>Qt.start-H.start);let Ht=0;for(let Qt=1;Qt<Pt.length;Qt++){const H=Pt[Ht],_t=Pt[Qt],Rt=H.start+H.count,Dt=Ct(_t.start,R.width,4),kt=Ct(H.start,R.width,4);_t.start<=Rt+1&&Dt===kt&&Ct(_t.start+_t.count-1,R.width,4)===Dt?H.count=Math.max(H.count,_t.start+_t.count-H.start):(++Ht,Pt[Ht]=_t)}Pt.length=Ht+1;const gt=i.getParameter(o.UNPACK_ROW_LENGTH),yt=i.getParameter(o.UNPACK_SKIP_PIXELS),It=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let Qt=0,H=Pt.length;Qt<H;Qt++){const _t=Pt[Qt],Rt=Math.floor(_t.start/4),Dt=Math.ceil(_t.count/4),kt=Rt%R.width,Gt=Math.floor(Rt/R.width),ne=Dt,Tt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Gt),i.texSubImage2D(o.TEXTURE_2D,0,kt,Gt,ne,Tt,rt,At,R.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,gt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(o.UNPACK_SKIP_ROWS,It)}}function Zt(P,R,rt){let At=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(At=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(At=o.TEXTURE_3D);const bt=mt(P,R),Pt=R.source;i.bindTexture(At,P.__webglTexture,o.TEXTURE0+rt);const Ht=s.get(Pt);if(Pt.version!==Ht.__version||bt===!0){if(i.activeTexture(o.TEXTURE0+rt),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Tt=Fe.getPrimaries(Fe.workingColorSpace),ce=R.colorSpace===Ms?null:Fe.getPrimaries(R.colorSpace),ie=R.colorSpace===Ms||Tt===ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let yt=O(R.image,!1,l.maxTextureSize);yt=re(R,yt);const It=u.convert(R.format,R.colorSpace),Qt=u.convert(R.type);let H=w(R.internalFormat,It,Qt,R.normalized,R.colorSpace,R.isVideoTexture);wt(At,R);let _t;const Rt=R.mipmaps,Dt=R.isVideoTexture!==!0,kt=Ht.__version===void 0||bt===!0,Gt=Pt.dataReady,ne=N(R,yt);if(R.isDepthTexture)H=y(R.format===Pa,R.type),kt&&(Dt?i.texStorage2D(o.TEXTURE_2D,1,H,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,H,yt.width,yt.height,0,It,Qt,null));else if(R.isDataTexture)if(Rt.length>0){Dt&&kt&&i.texStorage2D(o.TEXTURE_2D,ne,H,Rt[0].width,Rt[0].height);for(let Tt=0,ce=Rt.length;Tt<ce;Tt++)_t=Rt[Tt],Dt?Gt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,_t.width,_t.height,It,Qt,_t.data):i.texImage2D(o.TEXTURE_2D,Tt,H,_t.width,_t.height,0,It,Qt,_t.data);R.generateMipmaps=!1}else Dt?(kt&&i.texStorage2D(o.TEXTURE_2D,ne,H,yt.width,yt.height),Gt&&te(R,yt,It,Qt)):i.texImage2D(o.TEXTURE_2D,0,H,yt.width,yt.height,0,It,Qt,yt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Dt&&kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,H,Rt[0].width,Rt[0].height,yt.depth);for(let Tt=0,ce=Rt.length;Tt<ce;Tt++)if(_t=Rt[Tt],R.format!==ua)if(It!==null)if(Dt){if(Gt)if(R.layerUpdates.size>0){const ie=R_(_t.width,_t.height,R.format,R.type);for(const Wt of R.layerUpdates){const Se=_t.data.subarray(Wt*ie/_t.data.BYTES_PER_ELEMENT,(Wt+1)*ie/_t.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Wt,_t.width,_t.height,1,It,Se)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,_t.width,_t.height,yt.depth,It,_t.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,H,_t.width,_t.height,yt.depth,0,_t.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Gt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,_t.width,_t.height,yt.depth,It,Qt,_t.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,H,_t.width,_t.height,yt.depth,0,It,Qt,_t.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Dt&&kt&&i.texStorage2D(o.TEXTURE_2D,ne,H,Rt[0].width,Rt[0].height);for(let Tt=0,ce=Rt.length;Tt<ce;Tt++)_t=Rt[Tt],R.format!==ua?It!==null?Dt?Gt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,_t.width,_t.height,It,_t.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,H,_t.width,_t.height,0,_t.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Gt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,_t.width,_t.height,It,Qt,_t.data):i.texImage2D(o.TEXTURE_2D,Tt,H,_t.width,_t.height,0,It,Qt,_t.data)}else if(R.isDataArrayTexture)if(Dt){if(kt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ne,H,yt.width,yt.height,yt.depth),Gt)if(R.layerUpdates.size>0){const Tt=R_(yt.width,yt.height,R.format,R.type);for(const ce of R.layerUpdates){const ie=yt.data.subarray(ce*Tt/yt.data.BYTES_PER_ELEMENT,(ce+1)*Tt/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ce,yt.width,yt.height,1,It,Qt,ie)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,It,Qt,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,H,yt.width,yt.height,yt.depth,0,It,Qt,yt.data);else if(R.isData3DTexture)Dt?(kt&&i.texStorage3D(o.TEXTURE_3D,ne,H,yt.width,yt.height,yt.depth),Gt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,It,Qt,yt.data)):i.texImage3D(o.TEXTURE_3D,0,H,yt.width,yt.height,yt.depth,0,It,Qt,yt.data);else if(R.isFramebufferTexture){if(kt)if(Dt)i.texStorage2D(o.TEXTURE_2D,ne,H,yt.width,yt.height);else{let Tt=yt.width,ce=yt.height;for(let ie=0;ie<ne;ie++)i.texImage2D(o.TEXTURE_2D,ie,H,Tt,ce,0,It,Qt,null),Tt>>=1,ce>>=1}}else if(R.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const Tt=o.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==Tt){Tt.appendChild(yt),x.add(R),Tt.onpaint=Se=>{const on=Se.changedElements;for(const Hn of x)on.includes(Hn.image)&&(Hn.needsUpdate=!0)},Tt.requestPaint();return}let ce;try{ce=Tt.getElementImageDefaultSize(yt)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;Tt.requestPaint();return}const ie=Math.ceil(ce.width),Wt=Math.ceil(ce.height);if(ie===0||Wt===0)return;(kt||P.__width!==ie||P.__height!==Wt)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,ie,Wt,0,o.RGBA,o.UNSIGNED_BYTE,null),P.__width=ie,P.__height=Wt),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,yt,{width:ie,height:Wt}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Dt&&kt){const Tt=pe(Rt[0]);i.texStorage2D(o.TEXTURE_2D,ne,H,Tt.width,Tt.height)}for(let Tt=0,ce=Rt.length;Tt<ce;Tt++)_t=Rt[Tt],Dt?Gt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,It,Qt,_t):i.texImage2D(o.TEXTURE_2D,Tt,H,It,Qt,_t);R.generateMipmaps=!1}else if(Dt){if(kt){const Tt=pe(yt);i.texStorage2D(o.TEXTURE_2D,ne,H,Tt.width,Tt.height)}Gt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,Qt,yt)}else i.texImage2D(o.TEXTURE_2D,0,H,It,Qt,yt);I(R)&&R.mipmapsAutoUpdate===!0&&L(At),Ht.__version=Pt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function fe(P,R,rt){if(R.image.length!==6)return;const At=mt(P,R),bt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+rt);const Pt=s.get(bt);if(bt.version!==Pt.__version||At===!0){i.activeTexture(o.TEXTURE0+rt);const Ht=Fe.getPrimaries(Fe.workingColorSpace),gt=R.colorSpace===Ms?null:Fe.getPrimaries(R.colorSpace),yt=R.colorSpace===Ms||Ht===gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const It=R.isCompressedTexture||R.image[0].isCompressedTexture,Qt=R.image[0]&&R.image[0].isDataTexture,H=[];for(let Wt=0;Wt<6;Wt++)!It&&!Qt?H[Wt]=O(R.image[Wt],!0,l.maxCubemapSize):H[Wt]=Qt?R.image[Wt].image:R.image[Wt],H[Wt]=re(R,H[Wt]);const _t=H[0],Rt=u.convert(R.format,R.colorSpace),Dt=u.convert(R.type);let kt=w(R.internalFormat,Rt,Dt,R.normalized,R.colorSpace);const Gt=R.isVideoTexture!==!0,ne=Pt.__version===void 0||At===!0,Tt=bt.dataReady;let ce=N(R,_t);wt(o.TEXTURE_CUBE_MAP,R);let ie;if(R.isDepthTexture){if(kt=y(R.format===Pa,R.type),ne)if(Gt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,kt,_t.width,_t.height);else for(let Wt=0;Wt<6;Wt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,_t.width,_t.height,0,Rt,Dt,null)}else if(It){Gt&&ne&&i.texStorage2D(o.TEXTURE_CUBE_MAP,ce,kt,_t.width,_t.height);for(let Wt=0;Wt<6;Wt++){ie=H[Wt].mipmaps;for(let Se=0;Se<ie.length;Se++){const on=ie[Se];R.format!==ua?Rt!==null?Gt?Tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se,0,0,on.width,on.height,Rt,on.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se,kt,on.width,on.height,0,on.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se,0,0,on.width,on.height,Rt,Dt,on.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se,kt,on.width,on.height,0,Rt,Dt,on.data)}}}else{if(ie=R.mipmaps,Gt&&ne){ie.length>0&&ce++;const Wt=pe(H[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,ce,kt,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(Qt){Gt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,H[Wt].width,H[Wt].height,Rt,Dt,H[Wt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,H[Wt].width,H[Wt].height,0,Rt,Dt,H[Wt].data);for(let Se=0;Se<ie.length;Se++){const Hn=ie[Se].image[Wt].image;Gt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se+1,0,0,Hn.width,Hn.height,Rt,Dt,Hn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se+1,kt,Hn.width,Hn.height,0,Rt,Dt,Hn.data)}}else{Gt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Rt,Dt,H[Wt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,Rt,Dt,H[Wt]);for(let Se=0;Se<ie.length;Se++){const on=ie[Se];Gt?Tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se+1,0,0,Rt,Dt,on.image[Wt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Se+1,kt,Rt,Dt,on.image[Wt])}}}I(R)&&R.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),Pt.__version=bt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Yt(P,R,rt,At,bt,Pt){const Ht=u.convert(rt.format,rt.colorSpace),gt=u.convert(rt.type),yt=w(rt.internalFormat,Ht,gt,rt.normalized,rt.colorSpace),It=s.get(R),Qt=s.get(rt);if(Qt.__renderTarget=R,!It.__hasExternalTextures){const H=Math.max(1,R.width>>Pt),_t=Math.max(1,R.height>>Pt);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,Pt,yt,H,_t,R.depth,0,Ht,gt,null):i.texImage2D(bt,Pt,yt,H,_t,0,Ht,gt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Lt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,bt,Qt.__webglTexture,0,Ue(R)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,At,bt,Qt.__webglTexture,Pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function we(P,R,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,P),R.depthBuffer){const At=R.depthTexture,bt=At&&At.isDepthTexture?At.type:null,Pt=y(R.stencilBuffer,bt),Ht=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Lt(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ue(R),Pt,R.width,R.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ue(R),Pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ht,o.RENDERBUFFER,P)}else{const At=R.textures;for(let bt=0;bt<At.length;bt++){const Pt=At[bt],Ht=u.convert(Pt.format,Pt.colorSpace),gt=u.convert(Pt.type),yt=w(Pt.internalFormat,Ht,gt,Pt.normalized,Pt.colorSpace);Lt(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ue(R),yt,R.width,R.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ue(R),yt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,yt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function he(P,R,rt){const At=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const bt=s.get(R.depthTexture);bt.__renderTarget=R;const Pt=At?R.depthTexture.image[0]:R.depthTexture.image;(!bt.__webglTexture||Pt.width!==R.width||Pt.height!==R.height)&&(Pt.width=R.width,Pt.height=R.height,R.depthTexture.needsUpdate=!0),At?St(R.depthTexture,0):K(R.depthTexture,0);const Ht=bt.__webglTexture,gt=Ue(R),yt=At?o.TEXTURE_CUBE_MAP_POSITIVE_X+rt:o.TEXTURE_2D,It=R.depthTexture.format===Pa?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ha)Lt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,yt,Ht,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,It,yt,Ht,0);else if(R.depthTexture.format===Pa)Lt(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,It,yt,Ht,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,It,yt,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(P){const R=s.get(P),rt=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const At=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),At){const bt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,At.removeEventListener("dispose",bt)};At.addEventListener("dispose",bt),R.__depthDisposeCallback=bt}R.__boundDepthTexture=At}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if(rt)for(let At=0;At<6;At++)he(R.__webglFramebuffer[At],P,At);else P.texture.mipmaps.length>0?he(R.__webglFramebuffer[0],P,0):he(R.__webglFramebuffer,P,0);else if(rt){R.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[At]),R.__webglDepthbuffer[At]===void 0)R.__webglDepthbuffer[At]=o.createRenderbuffer(),we(R.__webglDepthbuffer[At],P,!1);else{const bt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer[At];o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),we(R.__webglDepthbuffer,P,!1);else{const bt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,Pt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function rn(P,R,rt){const At=s.get(P);R!==void 0&&Yt(At.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&Ge(P)}function en(P){const R=P.texture,rt=s.get(P),At=s.get(R);P.addEventListener("dispose",Q),k(P);const bt=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Ht=bt.length>1;if(Ht||(At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture()),At.__version=R.version,d.memory.textures++),Pt){rt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(R.mipmaps.length>0){rt.__webglFramebuffer[gt]=[];for(let yt=0;yt<R.mipmaps.length;yt++)rt.__webglFramebuffer[gt][yt]=o.createFramebuffer()}else rt.__webglFramebuffer[gt]=o.createFramebuffer()}else{if(R.mipmaps.length>0){rt.__webglFramebuffer=[];for(let gt=0;gt<R.mipmaps.length;gt++)rt.__webglFramebuffer[gt]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(Ht)for(let gt=0,yt=bt.length;gt<yt;gt++){const It=s.get(bt[gt]);It.__webglTexture===void 0&&(It.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Lt(P)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let gt=0;gt<bt.length;gt++){const yt=bt[gt];rt.__webglColorRenderbuffer[gt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[gt]);const It=u.convert(yt.format,yt.colorSpace),Qt=u.convert(yt.type),H=w(yt.internalFormat,It,Qt,yt.normalized,yt.colorSpace,P.isXRRenderTarget===!0),_t=Ue(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,_t,H,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,rt.__webglColorRenderbuffer[gt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),we(rt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Pt){i.bindTexture(o.TEXTURE_CUBE_MAP,At.__webglTexture),wt(o.TEXTURE_CUBE_MAP,R);for(let gt=0;gt<6;gt++)if(R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)Yt(rt.__webglFramebuffer[gt][yt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else Yt(rt.__webglFramebuffer[gt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);I(R)?L(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(Ht){for(let gt=0,yt=bt.length;gt<yt;gt++){const It=bt[gt],Qt=s.get(It);let H=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(H,Qt.__webglTexture),wt(H,It),Yt(rt.__webglFramebuffer,P,It,o.COLOR_ATTACHMENT0+gt,H,0),I(It)&&L(H)}i.unbindTexture()}else{let gt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(gt,At.__webglTexture),wt(gt,R),R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)Yt(rt.__webglFramebuffer[yt],P,R,o.COLOR_ATTACHMENT0,gt,yt);else Yt(rt.__webglFramebuffer,P,R,o.COLOR_ATTACHMENT0,gt,0);I(R)?L(gt):R.mipmaps.length>0&&o.texParameteri(gt,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&Ge(P)}function q(P){const R=P.textures;for(let rt=0,At=R.length;rt<At;rt++){const bt=R[rt];if(I(bt)&&bt.mipmapsAutoUpdate===!0){const Pt=z(P),Ht=s.get(bt).__webglTexture;i.bindTexture(Pt,Ht),L(Pt),i.unbindTexture()}}}const nn=[];function Le(P){if(P.samples>0){if(Lt(P)===!1){const R=P.textures,rt=P.width,At=P.height;let bt=o.COLOR_BUFFER_BIT;const Pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=s.get(P),gt=R.length>1;if(gt)for(let It=0;It<R.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let It=0;It<R.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),gt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[It]);const Qt=s.get(R[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Qt,0)}o.blitFramebuffer(0,0,rt,At,0,0,rt,At,bt,o.NEAREST),p===!0&&(nn.length=0,nn.push(o.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&nn.push(Pt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,nn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),gt)for(let It=0;It<R.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Ht.__webglColorRenderbuffer[It]);const Qt=s.get(R[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ht.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,Qt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const R=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ue(P){return Math.min(l.maxSamples,P.samples)}function Lt(P){const R=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ve(P){const R=d.render.frame;v.get(P)!==R&&(v.set(P,R),P.update())}function re(P,R){const rt=P.colorSpace,At=P.format,bt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||rt!==Zu&&rt!==Ms&&(Fe.getTransfer(rt)===Je?(At!==ua||bt!==xi)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",rt)),R}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=Ft,this.resetTextureUnits=ft,this.getTextureUnits=Nt,this.setTextureUnits=Ut,this.setTexture2D=K,this.setTexture2DArray=pt,this.setTexture3D=lt,this.setTextureCube=St,this.rebindTextures=rn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Lt,this.dispose=et}function eR(o,t){function i(s,l=Ms){let u;const d=Fe.getTransfer(l);if(s===xi)return o.UNSIGNED_BYTE;if(s===um)return o.UNSIGNED_SHORT_4_4_4_4;if(s===fm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===xy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===my)return o.BYTE;if(s===gy)return o.SHORT;if(s===Nl)return o.UNSIGNED_SHORT;if(s===cm)return o.INT;if(s===da)return o.UNSIGNED_INT;if(s===ji)return o.FLOAT;if(s===ha)return o.HALF_FLOAT;if(s===_y)return o.ALPHA;if(s===yy)return o.RGB;if(s===ua)return o.RGBA;if(s===Ha)return o.DEPTH_COMPONENT;if(s===Pa)return o.DEPTH_STENCIL;if(s===Sy)return o.RED;if(s===dm)return o.RED_INTEGER;if(s===nr)return o.RG;if(s===hm)return o.RG_INTEGER;if(s===pm)return o.RGBA_INTEGER;if(s===Bu||s===Hu||s===Gu||s===ku)if(d===Je)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Bu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Gu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ku)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Bu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Gu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ku)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ap||s===Cp||s===Rp||s===wp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Ap)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Cp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Rp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Np||s===Dp||s===Lp||s===Up||s===Op||s===qu||s===Pp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Np||s===Dp)return d===Je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Lp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Up)return u.COMPRESSED_R11_EAC;if(s===Op)return u.COMPRESSED_SIGNED_R11_EAC;if(s===qu)return u.COMPRESSED_RG11_EAC;if(s===Pp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Ip||s===zp||s===Fp||s===Bp||s===Hp||s===Gp||s===kp||s===Vp||s===jp||s===Xp||s===Wp||s===qp||s===Yp||s===Zp)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Ip)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===zp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Fp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Bp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Hp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Gp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===kp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Vp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===jp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Wp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===qp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Yp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Zp)return d===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Kp||s===Jp||s===Qp)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Kp)return d===Je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Qp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===$p||s===tm||s===Yu||s===em)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===$p)return u.COMPRESSED_RED_RGTC1_EXT;if(s===tm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Yu)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===em)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const nR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class aR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Py(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ir({vertexShader:nR,fragmentShader:iR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Kn(new sf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sR extends ar{constructor(t,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,v=null,x=null,_=null,E=null,T=null;const A=typeof XRWebGLBinding<"u",M=new aR,b={},O=i.getContextAttributes();let I=null,L=null;const z=[],w=[],y=new le;let N=null,k=null;const F=new Ni;F.viewport=new cn;const Y=new Ni;Y.viewport=new cn;const Q=[F,Y],V=new dT;let it=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=z[U];return K===void 0&&(K=new qh,z[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=z[U];return K===void 0&&(K=new qh,z[U]=K),K.getGripSpace()},this.getHand=function(U){let K=z[U];return K===void 0&&(K=new qh,z[U]=K),K.getHandSpace()};function j(U){const K=w.indexOf(U.inputSource);if(K===-1)return;const pt=z[K];pt!==void 0&&(pt.update(U.inputSource,U.frame,g||d),pt.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",nt);for(let U=0;U<z.length;U++){const K=w[U];K!==null&&(w[U]=null,z[U].disconnect(K))}it=null,et=null,M.reset();for(const U in b)delete b[U];if(t.setRenderTarget(I),E=null,_=null,x=null,l=null,L=null,Ft.stop(),s.isPresenting=!1,t.setPixelRatio(N),t.setSize(y.width,y.height,!1),k!==null){const U=k.camera;U.fov=k.fov,U.zoom=k.zoom,U.updateProjectionMatrix(),k=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,s.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){h=U,s.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return x===null&&A&&(x=new XRWebGLBinding(l,i)),x},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",G),l.addEventListener("inputsourceschange",nt),O.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(y),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,lt=null,St=null;O.depth&&(St=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=O.stencil?Pa:Ha,lt=O.stencil?ho:da);const xt={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:u};x=this.getBinding(),_=x.createProjectionLayer(xt),l.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),L=new fa(_.textureWidth,_.textureHeight,{format:ua,type:xi,depthTexture:new po(_.textureWidth,_.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:O.stencil,colorSpace:t.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const pt={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new fa(E.framebufferWidth,E.framebufferHeight,{format:ua,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),Ft.setContext(l),Ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function nt(U){for(let K=0;K<U.removed.length;K++){const pt=U.removed[K],lt=w.indexOf(pt);lt>=0&&(w[lt]=null,z[lt].disconnect(pt))}for(let K=0;K<U.added.length;K++){const pt=U.added[K];let lt=w.indexOf(pt);if(lt===-1){for(let xt=0;xt<z.length;xt++)if(xt>=w.length){w.push(pt),lt=xt;break}else if(w[xt]===null){w[xt]=pt,lt=xt;break}if(lt===-1)break}const St=z[lt];St&&St.connect(pt)}}function at(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let K=U.near,pt=U.far;M.texture!==null&&(M.depthNear>0&&(K=M.depthNear),M.depthFar>0&&(pt=M.depthFar)),V.near=Y.near=F.near=K,V.far=Y.far=F.far=pt,(it!==V.near||et!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),it=V.near,et=V.far),V.layers.mask=U.layers.mask|6,F.layers.mask=V.layers.mask&-5,Y.layers.mask=V.layers.mask&-3;const lt=U.parent,St=V.cameras;at(V,lt);for(let xt=0;xt<St.length;xt++)at(St[xt],lt);V.projectionMatrix.copy(F.projectionMatrix),V.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&U.isPerspectiveCamera&&(k={camera:U,fov:U.fov,zoom:U.zoom}),ft(U,V,lt)};function ft(U,K,pt){pt===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(pt.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=im*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(_===null&&E===null))return p},this.setFoveation=function(U){p=U,_!==null&&(_.fixedFoveation=U),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=U)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(V)},this.getCameraTexture=function(U){return b[U]};let Nt=null;function Ut(U,K){if(v=K.getViewerPose(g||d),T=K,v!==null){const pt=v.views;E!==null&&(t.setRenderTargetFramebuffer(L,E.framebuffer),t.setRenderTarget(L));let lt=!1;pt.length!==V.cameras.length&&(V.cameras.length=0,lt=!0);for(let vt=0;vt<pt.length;vt++){const wt=pt[vt];let mt=null;if(E!==null)mt=E.getViewport(wt);else{const te=x.getViewSubImage(_,wt);mt=te.viewport,vt===0&&(t.setRenderTargetTextures(L,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(L))}let Ct=Q[vt];Ct===void 0&&(Ct=new Ni,Ct.layers.enable(vt),Ct.viewport=new cn,Q[vt]=Ct),Ct.matrix.fromArray(wt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(wt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(mt.x,mt.y,mt.width,mt.height),vt===0&&(V.matrix.copy(Ct.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),lt===!0&&V.cameras.push(Ct)}const St=l.enabledFeatures;if(St&&St.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){x=s.getBinding();const vt=x.getDepthInformation(pt[0]);vt&&vt.isValid&&vt.texture&&M.init(vt,l.renderState)}if(St&&St.includes("camera-access")&&A){t.state.unbindTexture(),x=s.getBinding();for(let vt=0;vt<pt.length;vt++){const wt=pt[vt].camera;if(wt){let mt=b[wt];mt||(mt=new Py,b[wt]=mt);const Ct=x.getCameraImage(wt);mt.sourceTexture=Ct}}}}for(let pt=0;pt<z.length;pt++){const lt=w[pt],St=z[pt];lt!==null&&St!==void 0&&St.update(lt,K,g||d)}Nt&&Nt(U,K),K.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:K}),T=null}const Ft=new Vy;Ft.setAnimationLoop(Ut),this.setAnimationLoop=function(U){Nt=U},this.dispose=function(){}}}const rR=new un,tS=new ve;tS.set(-1,0,0,0,1,0,0,0,1);function oR(o,t){function i(M,b){M.matrixAutoUpdate===!0&&M.updateMatrix(),b.value.copy(M.matrix)}function s(M,b){b.color.getRGB(M.fogColor.value,By(o)),b.isFog?(M.fogNear.value=b.near,M.fogFar.value=b.far):b.isFogExp2&&(M.fogDensity.value=b.density)}function l(M,b,O,I,L){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?u(M,b):b.isMeshLambertMaterial?(u(M,b),b.envMap&&(M.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(u(M,b),x(M,b)):b.isMeshPhongMaterial?(u(M,b),v(M,b),b.envMap&&(M.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(u(M,b),_(M,b),b.isMeshPhysicalMaterial&&E(M,b,L)):b.isMeshMatcapMaterial?(u(M,b),T(M,b)):b.isMeshDepthMaterial?u(M,b):b.isMeshDistanceMaterial?(u(M,b),A(M,b)):b.isMeshNormalMaterial?u(M,b):b.isLineBasicMaterial?(d(M,b),b.isLineDashedMaterial&&h(M,b)):b.isPointsMaterial?p(M,b,O,I):b.isSpriteMaterial?g(M,b):b.isShadowMaterial?(M.color.value.copy(b.color),M.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function u(M,b){M.opacity.value=b.opacity,b.color&&M.diffuse.value.copy(b.color),b.emissive&&M.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(M.map.value=b.map,i(b.map,M.mapTransform)),b.alphaMap&&(M.alphaMap.value=b.alphaMap,i(b.alphaMap,M.alphaMapTransform)),b.bumpMap&&(M.bumpMap.value=b.bumpMap,i(b.bumpMap,M.bumpMapTransform),M.bumpScale.value=b.bumpScale,b.side===ai&&(M.bumpScale.value*=-1)),b.normalMap&&(M.normalMap.value=b.normalMap,i(b.normalMap,M.normalMapTransform),M.normalScale.value.copy(b.normalScale),b.side===ai&&M.normalScale.value.negate()),b.displacementMap&&(M.displacementMap.value=b.displacementMap,i(b.displacementMap,M.displacementMapTransform),M.displacementScale.value=b.displacementScale,M.displacementBias.value=b.displacementBias),b.emissiveMap&&(M.emissiveMap.value=b.emissiveMap,i(b.emissiveMap,M.emissiveMapTransform)),b.specularMap&&(M.specularMap.value=b.specularMap,i(b.specularMap,M.specularMapTransform)),b.alphaTest>0&&(M.alphaTest.value=b.alphaTest);const O=t.get(b),I=O.envMap,L=O.envMapRotation;I&&(M.envMap.value=I,M.envMapRotation.value.setFromMatrix4(rR.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(tS),M.reflectivity.value=b.reflectivity,M.ior.value=b.ior,M.refractionRatio.value=b.refractionRatio),b.lightMap&&(M.lightMap.value=b.lightMap,M.lightMapIntensity.value=b.lightMapIntensity,i(b.lightMap,M.lightMapTransform)),b.aoMap&&(M.aoMap.value=b.aoMap,M.aoMapIntensity.value=b.aoMapIntensity,i(b.aoMap,M.aoMapTransform))}function d(M,b){M.diffuse.value.copy(b.color),M.opacity.value=b.opacity,b.map&&(M.map.value=b.map,i(b.map,M.mapTransform))}function h(M,b){M.dashSize.value=b.dashSize,M.totalSize.value=b.dashSize+b.gapSize,M.scale.value=b.scale}function p(M,b,O,I){M.diffuse.value.copy(b.color),M.opacity.value=b.opacity,M.size.value=b.size*O,M.scale.value=I*.5,b.map&&(M.map.value=b.map,i(b.map,M.uvTransform)),b.alphaMap&&(M.alphaMap.value=b.alphaMap,i(b.alphaMap,M.alphaMapTransform)),b.alphaTest>0&&(M.alphaTest.value=b.alphaTest)}function g(M,b){M.diffuse.value.copy(b.color),M.opacity.value=b.opacity,M.rotation.value=b.rotation,b.map&&(M.map.value=b.map,i(b.map,M.mapTransform)),b.alphaMap&&(M.alphaMap.value=b.alphaMap,i(b.alphaMap,M.alphaMapTransform)),b.alphaTest>0&&(M.alphaTest.value=b.alphaTest)}function v(M,b){M.specular.value.copy(b.specular),M.shininess.value=Math.max(b.shininess,1e-4)}function x(M,b){b.gradientMap&&(M.gradientMap.value=b.gradientMap)}function _(M,b){M.metalness.value=b.metalness,b.metalnessMap&&(M.metalnessMap.value=b.metalnessMap,i(b.metalnessMap,M.metalnessMapTransform)),M.roughness.value=b.roughness,b.roughnessMap&&(M.roughnessMap.value=b.roughnessMap,i(b.roughnessMap,M.roughnessMapTransform)),b.envMap&&(M.envMapIntensity.value=b.envMapIntensity)}function E(M,b,O){M.ior.value=b.ior,b.diffuseRoughness>0&&(M.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=b.diffuseRoughnessMap,i(b.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),b.sheen>0&&(M.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),M.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(M.sheenColorMap.value=b.sheenColorMap,i(b.sheenColorMap,M.sheenColorMapTransform)),b.sheenRoughnessMap&&(M.sheenRoughnessMap.value=b.sheenRoughnessMap,i(b.sheenRoughnessMap,M.sheenRoughnessMapTransform))),b.clearcoat>0&&(M.clearcoat.value=b.clearcoat,M.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(M.clearcoatMap.value=b.clearcoatMap,i(b.clearcoatMap,M.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,i(b.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(M.clearcoatNormalMap.value=b.clearcoatNormalMap,i(b.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===ai&&M.clearcoatNormalScale.value.negate())),b.dispersion>0&&(M.dispersion.value=b.dispersion),b.retroreflectivity>0&&(M.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(M.iridescence.value=b.iridescence,M.iridescenceIOR.value=b.iridescenceIOR,M.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(M.iridescenceMap.value=b.iridescenceMap,i(b.iridescenceMap,M.iridescenceMapTransform)),b.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=b.iridescenceThicknessMap,i(b.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),b.transmission>0&&(M.transmission.value=b.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),b.transmissionMap&&(M.transmissionMap.value=b.transmissionMap,i(b.transmissionMap,M.transmissionMapTransform)),M.thickness.value=b.thickness,b.thicknessMap&&(M.thicknessMap.value=b.thicknessMap,i(b.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=b.attenuationDistance,M.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(M.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(M.anisotropyMap.value=b.anisotropyMap,i(b.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=b.specularIntensity,M.specularColor.value.copy(b.specularColor),b.specularColorMap&&(M.specularColorMap.value=b.specularColorMap,i(b.specularColorMap,M.specularColorMapTransform)),b.specularIntensityMap&&(M.specularIntensityMap.value=b.specularIntensityMap,i(b.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,b){b.matcap&&(M.matcap.value=b.matcap)}function A(M,b){const O=t.get(b).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function lR(o,t,i,s){let l={},u={};function d(O,I){const L=I.program;s.uniformBlockBinding(O,L,l[O.id])}function h(O,I){let L=l[O.id];L===void 0&&(T(O),L=p(O),l[O.id]=L,O.addEventListener("dispose",M));const z=I.program;s.updateUBOMapping(O,z);const w=t.render.frame;u[O.id]!==w&&(g(O),u[O.id]=w)}function p(O){const I=o.createBuffer(),L=O.__size,z=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,L,z),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function g(O){const I=l[O.id],L=O.uniforms,z=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let w=0,y=L.length;w<y;w++){const N=L[w];if(Array.isArray(N))for(let k=0,F=N.length;k<F;k++)v(N[k],w,k,z);else v(N,w,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(O,I,L,z){if(_(O,I,L,z)===!0){const w=O.__offset,y=O.value;if(Array.isArray(y)){let N=0;for(let k=0;k<y.length;k++){const F=y[k],Y=A(F,!0);x(F,O.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else x(y,O.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,w,O.__data)}}function x(O,I,L){typeof O=="number"||typeof O=="boolean"?I[L]=O:O.isMatrix3?(I[L]=O.elements[0],I[L+1]=O.elements[1],I[L+2]=O.elements[2],I[L+3]=0,I[L+4]=O.elements[3],I[L+5]=O.elements[4],I[L+6]=O.elements[5],I[L+7]=0,I[L+8]=O.elements[6],I[L+9]=O.elements[7],I[L+10]=O.elements[8],I[L+11]=0):ArrayBuffer.isView(O)?I.set(O.subarray(0,I.length-L),L):O.toArray(I,L)}function _(O,I,L,z){const w=O.value,y=I+"_"+L;if(Array.isArray(w)){z[y]===void 0&&(z[y]=[]);const N=z[y];let k=!1;for(let F=0;F<w.length;F++)E(w[F],N,F)===!0&&(k=!0);return k}return E(w,z,y)}function E(O,I,L){if(I[L]===void 0)return typeof O=="number"||typeof O=="boolean"?I[L]=O:ArrayBuffer.isView(O)?I[L]=O.slice():I[L]=O.clone(),!0;{const z=I[L];if(typeof O=="number"||typeof O=="boolean"){if(z!==O)return I[L]=O,!0}else{if(ArrayBuffer.isView(O))return!0;if(z.equals(O)===!1)return z.copy(O),!0}}return!1}function T(O){const I=O.uniforms;let L=0;const z=16;for(let y=0,N=I.length;y<N;y++){const k=Array.isArray(I[y])?I[y]:[I[y]];for(let F=0,Y=k.length;F<Y;F++){const Q=k[F],V=Array.isArray(Q.value)?Q.value:[Q.value],it=Array.isArray(I[y])||Array.isArray(Q.value);let et=L;for(let G=0,nt=V.length;G<nt;G++){const at=V[G],ft=A(at,it),Nt=L%z,Ut=Nt%ft.boundary,Ft=Nt+Ut;L+=Ut,Ft!==0&&z-Ft<ft.storage&&(L+=z-Ft),G===0&&(et=L),L+=ft.storage}const j=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new j((L-et)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=et}}const w=L%z;return w>0&&(L+=z-w),O.__size=L,O.__cache={},this}function A(O,I){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=16,L.storage=48):O.isMatrix4?(L.boundary=16,L.storage=64):O.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(O)?(L.boundary=16,L.storage=O.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",O),I===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function M(O){const I=O.target;I.removeEventListener("dispose",M),o.deleteBuffer(l[I.id]),delete l[I.id],delete u[I.id]}function b(){for(const O in l)o.deleteBuffer(l[O]);l={},u={}}return{bind:d,update:h,dispose:b}}const cR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oa=null;function uR(){return oa===null&&(oa=new OE(cR,16,16,nr,ha),oa.name="DFG_LUT",oa.minFilter=ii,oa.magFilter=ii,oa.wrapS=za,oa.wrapT=za,oa.generateMipmaps=!1,oa.needsUpdate=!0),oa}class fR{constructor(t={}){const{canvas:i=sE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:_=!1,outputBufferType:E=xi}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const A=E,M=new Set([pm,hm,dm]),b=new Set([xi,da,Nl,ho,um,fm]),O=new Uint32Array(4),I=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let z=null,w=null;const y=[],N=[];let k=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let Y=!1,Q=null,V=null,it=null,et=null;this._outputColorSpace=wi;let j=0,G=0,nt=null,at=-1,ft=null;const Nt=new cn,Ut=new cn;let Ft=null;const U=new Re(0);let K=0,pt=i.width,lt=i.height,St=1,xt=null,Bt=null;const vt=new cn(0,0,pt,lt),wt=new cn(0,0,pt,lt);let mt=!1;const Ct=new Ll,te=new xm;let Zt=!1,fe=!1;const Yt=new un,we=new Z,he=new cn,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rn=!1;function en(){return nt===null?St:1}let q=s;function nn(D,W){return i.getContext(D,W)}let Le,Ue,Lt,Ve,re,pe,P,R,rt,At,bt,Pt,Ht,gt,yt,It,Qt,H,_t,Rt,Dt,kt,Gt;try{const D={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${om}`),i.addEventListener("webglcontextlost",ce,!1),i.addEventListener("webglcontextrestored",ie,!1),i.addEventListener("webglcontextcreationerror",Wt,!1),q===null){const W="webgl2";if(q=nn(W,D),q===null)throw nn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(D){throw i.removeEventListener("webglcontextlost",ce,!1),i.removeEventListener("webglcontextrestored",ie,!1),i.removeEventListener("webglcontextcreationerror",Wt,!1),Xe("WebGLRenderer: "+D.message),D}function ne(){Le=new p3(q),Le.init(),Dt=new eR(q,Le),Ue=new i3(q,Le,t,Dt),Lt=new $C(q,Le),Ue.reversedDepthBuffer&&_&&Lt.buffers.depth.setReversed(!0),V=q.createFramebuffer(),it=q.createFramebuffer(),et=q.createFramebuffer(),Ve=new x3(q),re=new BC,pe=new tR(q,Le,Lt,re,Ue,Dt,Ve),P=new h3(F),R=new mT(q),kt=new e3(q,R),rt=new m3(q,R,Ve,kt),At=new _3(q,rt,R,kt,Ve),H=new v3(q,Ue,pe),yt=new a3(re),bt=new FC(F,P,Le,Ue,kt,yt),Pt=new oR(F,re),Ht=new GC,gt=new qC(Le),Qt=new t3(F,P,Lt,At,T,p),It=new QC(F,At,Ue),Gt=new lR(q,Ve,Ue,Lt),_t=new n3(q,Le,Ve),Rt=new g3(q,Le,Ve),Ve.programs=bt.programs,F.capabilities=Ue,F.extensions=Le,F.properties=re,F.renderLists=Ht,F.shadowMap=It,F.state=Lt,F.info=Ve}A!==xi&&(k=new S3(A,i.width,i.height,h,l,u));const Tt=new sR(F,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=Le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(D){D===void 0||D===St||(St=D,this.setSize(pt,lt,!1))},this.getSize=function(D){return D.set(pt,lt)},this.setSize=function(D,W,ht=!0){if(Tt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=D,lt=W,i.width=Math.floor(D*St),i.height=Math.floor(W*St),ht===!0&&(i.style.width=D+"px",i.style.height=W+"px"),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(pt*St,lt*St).floor()},this.setDrawingBufferSize=function(D,W,ht){pt=D,lt=W,St=ht,i.width=Math.floor(D*ht),i.height=Math.floor(W*ht),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(A===xi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Nt)},this.getViewport=function(D){return D.copy(vt)},this.setViewport=function(D,W,ht,ot){D.isVector4?vt.set(D.x,D.y,D.z,D.w):vt.set(D,W,ht,ot),Lt.viewport(Nt.copy(vt).multiplyScalar(en()).round())},this.getScissor=function(D){return D.copy(wt)},this.setScissor=function(D,W,ht,ot){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,W,ht,ot),Lt.scissor(Ut.copy(wt).multiplyScalar(en()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(D){Lt.setScissorTest(mt=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){Bt=D},this.getClearColor=function(D){return D.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,ht=!0){let ot=0;if(D){let ut=!1;if(nt!==null){const Ot=nt.texture.format;ut=M.has(Ot)}if(ut){const Ot=nt.texture.type,Kt=b.has(Ot),zt=Qt.getClearColor(),Vt=Qt.getClearAlpha(),ae=zt.r,ue=zt.g,_e=zt.b;Kt?(O[0]=ae,O[1]=ue,O[2]=_e,O[3]=Vt,q.clearBufferuiv(q.COLOR,0,O)):(I[0]=ae,I[1]=ue,I[2]=_e,I[3]=Vt,q.clearBufferiv(q.COLOR,0,I))}else ot|=q.COLOR_BUFFER_BIT}W&&(ot|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(ot|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Q=D},this.dispose=function(){i.removeEventListener("webglcontextlost",ce,!1),i.removeEventListener("webglcontextrestored",ie,!1),i.removeEventListener("webglcontextcreationerror",Wt,!1),k!==null&&k.dispose(),Qt.dispose(),Ht.dispose(),gt.dispose(),pe.dispose(),re.dispose(),P.dispose(),At.dispose(),rt.dispose(),kt.dispose(),Gt.dispose(),bt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",ka),Tt.removeEventListener("sessionend",yo),pa.stop()};function ce(D){D.preventDefault(),Kv("WebGLRenderer: Context Lost."),Y=!0}function ie(){Kv("WebGLRenderer: Context Restored."),Y=!1;const D=Ve.autoReset,W=It.enabled,ht=It.autoUpdate,ot=It.needsUpdate,ut=It.type;ne(),Ve.autoReset=D,It.enabled=W,It.autoUpdate=ht,It.needsUpdate=ot,It.type=ut}function Wt(D){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Se(D){const W=D.target;W.removeEventListener("dispose",Se),on(W)}function on(D){Hn(D),re.remove(D)}function Hn(D){const W=re.get(D).programs;W!==void 0&&(W.forEach(function(ht){bt.releaseProgram(ht)}),(D.isShaderMaterial||D.isNodeMaterial)&&bt.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,ht,ot,ut,Ot){W===null&&(W=Ge);const Kt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,zt=Pl(D,W,ht,ot,ut);Lt.setMaterial(ot,Kt);let Vt=ht.index,ae=1;if(ot.wireframe===!0){if(Vt=rt.getWireframeAttribute(ht),Vt===void 0)return;ae=2}const ue=ht.drawRange,_e=ht.attributes.position;let Xt=ue.start*ae,Ee=(ue.start+ue.count)*ae;Ot!==null&&(Xt=Math.max(Xt,Ot.start*ae),Ee=Math.min(Ee,(Ot.start+Ot.count)*ae)),Vt!==null?(Xt=Math.max(Xt,0),Ee=Math.min(Ee,Vt.count)):_e!=null&&(Xt=Math.max(Xt,0),Ee=Math.min(Ee,_e.count));const ln=Ee-Xt;if(ln<0||ln===1/0)return;kt.setup(ut,ot,zt,ht,Vt);let qe,ze=_t;if(Vt!==null&&(qe=R.get(Vt),ze=Rt,ze.setIndex(qe)),ut.isMesh)ot.wireframe===!0?(Lt.setLineWidth(ot.wireframeLinewidth*en()),ze.setMode(q.LINES)):ze.setMode(q.TRIANGLES);else if(ut.isLine){let dn=ot.linewidth;dn===void 0&&(dn=1),Lt.setLineWidth(dn*en()),ut.isLineSegments?ze.setMode(q.LINES):ut.isLineLoop?ze.setMode(q.LINE_LOOP):ze.setMode(q.LINE_STRIP)}else ut.isPoints?ze.setMode(q.POINTS):ut.isSprite&&ze.setMode(q.TRIANGLES);if(ut.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))ze.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const dn=ut._multiDrawStarts,$t=ut._multiDrawCounts,wn=ut._multiDrawCount,Be=Vt?R.get(Vt).bytesPerElement:1,ma=re.get(ot).currentProgram.getUniforms();for(let me=0;me<wn;me++)ma.setValue(q,"_gl_DrawID",me),ze.render(dn[me]/Be,$t[me])}else if(ut.isInstancedMesh)ze.renderInstances(Xt,ln,ut.count);else if(ht.isInstancedBufferGeometry){const dn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,$t=Math.min(ht.instanceCount,dn);ze.renderInstances(Xt,ln,$t)}else ze.render(Xt,ln)};function Ts(D,W,ht,ot){Q!==null&&D.isNodeMaterial&&Q.setObject(ot,D),Zt===!0&&yt.setState(D,ht,!1),D.transparent===!0&&D.side===Oa&&D.forceSinglePass===!1?(D.side=ai,D.needsUpdate=!0,ja(D,W,ot),D.side=tr,D.needsUpdate=!0,ja(D,W,ot),D.side=Oa):ja(D,W,ot)}this.compile=function(D,W,ht=null){ht===null&&(ht=D),Q!==null&&Q.renderStart(D,W,ht),w=gt.get(ht),w.init(W),N.push(w),ht.traverseVisible(function(ut){ut.isLight&&ut.layers.test(W.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),D!==ht&&D.traverseVisible(function(ut){ut.isLight&&ut.layers.test(W.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights(),Q!==null&&Q.updateLights(w.state.lightsArray),fe=this.localClippingEnabled,Zt=yt.init(this.clippingPlanes,fe),Zt===!0&&yt.setGlobalState(this.clippingPlanes,W),Q!==null&&It.render(w.state.shadowsArray,ht,W);const ot=new Set;return D.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Ot=ut.material;if(Ot)if(Array.isArray(Ot))for(let Kt=0;Kt<Ot.length;Kt++){const zt=Ot[Kt];Ts(zt,ht,W,ut),ot.add(zt)}else Ts(Ot,ht,W,ut),ot.add(Ot)}),w=N.pop(),Q!==null&&Q.renderEnd(),ot},this.compileAsync=function(D,W,ht=null){const ot=this.compile(D,W,ht);return new Promise(ut=>{function Ot(){if(ot.forEach(function(Kt){const Vt=re.get(Kt).currentProgram;(Vt===void 0||Vt.isReady())&&ot.delete(Kt)}),ot.size===0){ut(D);return}setTimeout(Ot,10)}Le.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Li=null;function sr(D){Li&&Li(D)}function ka(){pa.stop()}function yo(){pa.start()}const pa=new Vy;pa.setAnimationLoop(sr),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(D){Li=D,Tt.setAnimationLoop(D),D===null?pa.stop():pa.start()},Tt.addEventListener("sessionstart",ka),Tt.addEventListener("sessionend",yo),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;Q!==null&&Q.renderStart(D,W);const ht=Tt.enabled===!0&&Tt.isPresenting===!0,ot=k!==null&&(nt===null||ht)&&k.begin(F,nt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(W),W=Tt.getCamera()),D.isScene===!0&&D.onBeforeRender(F,D,W,nt),w=gt.get(D,N.length),w.init(W),w.state.textureUnits=pe.getTextureUnits(),N.push(w),Yt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?te.setFromArrayCamera(W):Ct.setFromProjectionMatrix(Yt,Xi,W.reversedDepth),fe=this.localClippingEnabled,Zt=yt.init(this.clippingPlanes,fe),z=Ht.get(D,y.length),z.init(),y.push(z),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Kt=F.xr.getDepthSensingMesh();Kt!==null&&rr(Kt,W,-1/0,F.sortObjects)}rr(D,W,0,F.sortObjects),z.finish(),Q!==null&&Q.updateLights(w.state.lightsArray),F.sortObjects===!0&&z.sort(xt,Bt),rn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,rn&&Qt.addToRenderList(z,D),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&yt.beginShadows();const ut=w.state.shadowsArray;if(It.render(ut,D,W),Zt===!0&&yt.endShadows(),(ot&&k.hasRenderPass())===!1){const Kt=z.opaque,zt=z.transmissive;if(w.setupLights(),W.isArrayCamera){const Vt=W.cameras;if(zt.length>0)for(let ae=0,ue=Vt.length;ae<ue;ae++){const _e=Vt[ae];Va(Kt,zt,D,_e)}rn&&Qt.render(D);for(let ae=0,ue=Vt.length;ae<ue;ae++){const _e=Vt[ae];or(z,D,_e,_e.viewport)}}else zt.length>0&&Va(Kt,zt,D,W),rn&&Qt.render(D),or(z,D,W)}nt!==null&&G===0&&(pe.updateMultisampleRenderTarget(nt),pe.updateRenderTargetMipmap(nt)),ot&&k.end(F),D.isScene===!0&&D.onAfterRender(F,D,W),kt.resetDefaultState(),at=-1,ft=null,N.pop(),N.length>0?(w=N[N.length-1],pe.setTextureUnits(w.state.textureUnits),Zt===!0&&yt.setGlobalState(F.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?z=y[y.length-1]:z=null,Q!==null&&Q.renderEnd()};function rr(D,W,ht,ot){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)ht=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)w.pushLight(D),D.castShadow&&w.pushShadow(D);else if(D.isSprite){const Kt=W.isArrayCamera?te:Ct;if(!D.frustumCulled||D.intersectsFrustum(Kt)){ot&&he.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Yt);const zt=At.update(D),Vt=D.material;Vt.visible&&z.push(D,zt,Vt,ht,he.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){const Kt=W.isArrayCamera?te:Ct;if(!D.frustumCulled||D.intersectsFrustum(Kt)){const zt=At.update(D),Vt=D.material;if(ot&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),he.copy(D.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),he.copy(zt.boundingSphere.center)),he.applyMatrix4(D.matrixWorld).applyMatrix4(Yt)),Array.isArray(Vt)){const ae=zt.groups;for(let ue=0,_e=ae.length;ue<_e;ue++){const Xt=ae[ue],Ee=Vt[Xt.materialIndex];Ee&&Ee.visible&&z.push(D,zt,Ee,ht,he.z,Xt,W)}}else Vt.visible&&z.push(D,zt,Vt,ht,he.z,null,W)}}}const Ot=D.children;for(let Kt=0,zt=Ot.length;Kt<zt;Kt++)rr(Ot[Kt],W,ht,ot)}function or(D,W,ht,ot){const{opaque:ut,transmissive:Ot,transparent:Kt}=D;w.setupLightsView(ht),Zt===!0&&yt.setGlobalState(F.clippingPlanes,ht),ot&&Lt.viewport(Nt.copy(ot)),ut.length>0&&lr(ut,W,ht),Ot.length>0&&lr(Ot,W,ht),Kt.length>0&&lr(Kt,W,ht),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Va(D,W,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ot.id]===void 0){const Xt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ot.id]=new fa(1,1,{generateMipmaps:!0,type:Xt?ha:xi,minFilter:fo,samples:Math.max(4,Ue.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}const Ot=w.state.transmissionRenderTarget[ot.id],Kt=ot.viewport||Nt;Ot.setSize(Kt.z*F.transmissionResolutionScale,Kt.w*F.transmissionResolutionScale);const zt=F.getRenderTarget(),Vt=F.getActiveCubeFace(),ae=F.getActiveMipmapLevel();F.setRenderTarget(Ot),F.getClearColor(U),K=F.getClearAlpha(),K<1&&F.setClearColor(16777215,.5),F.clear(),rn&&Qt.render(ht);const ue=F.toneMapping;F.toneMapping=Fa;const _e=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),w.setupLightsView(ot),Zt===!0&&yt.setGlobalState(F.clippingPlanes,ot),lr(D,ht,ot),pe.updateMultisampleRenderTarget(Ot),pe.updateRenderTargetMipmap(Ot),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ee=0,ln=W.length;Ee<ln;Ee++){const qe=W[Ee],{object:ze,geometry:dn,material:$t,group:wn}=qe;if($t.side===Oa&&ze.layers.test(ot.layers)){const Be=$t.side;$t.side=ai,$t.needsUpdate=!0,So(ze,ht,ot,dn,$t,wn),$t.side=Be,$t.needsUpdate=!0,Xt=!0}}Xt===!0&&(pe.updateMultisampleRenderTarget(Ot),pe.updateRenderTargetMipmap(Ot))}F.setRenderTarget(zt,Vt,ae),F.setClearColor(U,K),_e!==void 0&&(ot.viewport=_e),F.toneMapping=ue}function lr(D,W,ht){const ot=W.isScene===!0?W.overrideMaterial:null;for(let ut=0,Ot=D.length;ut<Ot;ut++){const Kt=D[ut],{object:zt,geometry:Vt,group:ae}=Kt;let ue=Kt.material;ue.allowOverride===!0&&ot!==null&&(ue=ot),zt.layers.test(ht.layers)&&So(zt,W,ht,Vt,ue,ae)}}function So(D,W,ht,ot,ut,Ot){Q!==null&&ut.isNodeMaterial&&Q.setObject(D,ut),D.onBeforeRender(F,W,ht,ot,ut,Ot),D.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ut.onBeforeRender(F,W,ht,ot,D,Ot),ut.transparent===!0&&ut.side===Oa&&ut.forceSinglePass===!1?(ut.side=ai,ut.needsUpdate=!0,F.renderBufferDirect(ht,W,ot,ut,D,Ot),ut.side=tr,ut.needsUpdate=!0,F.renderBufferDirect(ht,W,ot,ut,D,Ot),ut.side=Oa):F.renderBufferDirect(ht,W,ot,ut,D,Ot),D.onAfterRender(F,W,ht,ot,ut,Ot)}function Mo(D){let W=0;for(const ht of D)ht.texture!==null&&W++;return W}function ja(D,W,ht){W.isScene!==!0&&(W=Ge);const ot=re.get(D),ut=w.state.lights,Ot=w.state.shadowsArray,Kt=ut.state.version,zt=bt.getParameters(D,ut.state,Ot,W,ht,w.state.lightProbeGridArray),Vt=bt.getProgramCacheKey(zt);let ae=ot.programs;ot.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,ot.fog=W.fog;const ue=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ot.envMap=P.get(D.envMap||ot.environment,ue),ot.envMapRotation=ot.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,ae===void 0&&(D.addEventListener("dispose",Se),ae=new Map,ot.programs=ae,ot.programVariants=new Map);let _e=ae.get(Vt);if(_e!==void 0){if(ot.currentProgram===_e&&ot.lightsStateVersion===Kt)return Eo(D,zt),_e}else zt.uniforms=bt.getUniforms(D),Q!==null&&D.isNodeMaterial&&Q.build(D,ht,zt),D.onBeforeCompile(zt,F),_e=bt.acquireProgram(zt,Vt),ae.set(Vt,_e),ot.uniforms=zt.uniforms;const Xt=ot.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=yt.uniform),Eo(D,zt),ot.needsLights=Tn(D),ot.lightsStateVersion=Kt,ot.needsLights&&(Xt.ambientLightColor.value=ut.state.ambient,Xt.sunLights.value=ut.state.sun,Xt.sunLightShadows.value=ut.state.sunShadow,Xt.directionalLights.value=ut.state.directional,Xt.directionalLightShadows.value=ut.state.directionalShadow,Xt.spotLights.value=ut.state.spot,Xt.spotLightShadows.value=ut.state.spotShadow,Xt.rectAreaLights.value=ut.state.rectArea,Xt.ltc_1.value=ut.state.rectAreaLTC1,Xt.ltc_2.value=ut.state.rectAreaLTC2,Xt.pointLights.value=ut.state.point,Xt.pointLightShadows.value=ut.state.pointShadow,Xt.hemisphereLights.value=ut.state.hemi,Xt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Xt.sunShadowCascade.value=ut.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ut.state.spotLightMatrix,Xt.spotLightMap.value=ut.state.spotLightMap,Xt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ot.numLightProbeGrids=Mo(w.state.lightProbeGridArray),ot.currentProgram=_e,ot.uniformsList=null,_e}function bo(D,W,ht,ot,ut){const Ot=re.get(D),Kt=Ot.currentProgram.id+","+ot+","+ut;let zt=Ot.programVariants.get(Kt);return zt===void 0?(zt=ja(D,W,ht),Ot.programVariants.set(Kt,zt)):(Ot.currentProgram=zt,Ot.uniformsList=null,Ot.outputColorSpace=ot,Ot.toneMapping=ut),zt}function cr(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=ju.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Eo(D,W){const ht=re.get(D);ht.outputColorSpace=W.outputColorSpace,ht.batching=W.batching,ht.batchingColor=W.batchingColor,ht.instancing=W.instancing,ht.instancingColor=W.instancingColor,ht.instancingMorph=W.instancingMorph,ht.skinning=W.skinning,ht.morphTargets=W.morphTargets,ht.morphNormals=W.morphNormals,ht.morphColors=W.morphColors,ht.morphTargetsCount=W.morphTargetsCount,ht.numClippingPlanes=W.numClippingPlanes,ht.numIntersection=W.numClipIntersection,ht.vertexAlphas=W.vertexAlphas,ht.vertexTangents=W.vertexTangents,ht.toneMapping=W.toneMapping}function Pl(D,W,ht,ot,ut){W.isScene!==!0&&(W=Ge),pe.resetTextureUnits();const Ot=W.fog,Kt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?W.environment:null,zt=nt===null?F.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Fe.workingColorSpace,Vt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,ae=P.get(ot.envMap||Kt,Vt),ue=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,_e=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Xt=!!ht.morphAttributes.position,Ee=!!ht.morphAttributes.normal,ln=!!ht.morphAttributes.color;let qe=Fa;ot.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qe=F.toneMapping);const ze=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,dn=ze!==void 0?ze.length:0,$t=re.get(ot),wn=w.state.lights;if(Zt===!0&&(fe===!0||D!==ft)){const $e=D===ft&&ot.id===at;yt.setState(ot,D,$e)}let Be=!1,ma=!1;ot.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==wn.state.version||ut.isBatchedMesh&&$t.batching===!1||!ut.isBatchedMesh&&$t.batching===!0||ut.isBatchedMesh&&$t.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&$t.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&$t.instancing===!1||!ut.isInstancedMesh&&$t.instancing===!0||ut.isSkinnedMesh&&$t.skinning===!1||!ut.isSkinnedMesh&&$t.skinning===!0||ut.isInstancedMesh&&$t.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&$t.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&$t.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&$t.instancingMorph===!1&&ut.morphTexture!==null||$t.envMap!==ae||ot.fog===!0&&$t.fog!==Ot||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==yt.numPlanes||$t.numIntersection!==yt.numIntersection)||$t.vertexAlphas!==ue||$t.vertexTangents!==_e||$t.morphTargets!==Xt||$t.morphNormals!==Ee||$t.morphColors!==ln||$t.morphTargetsCount!==dn||$t.numLightProbeGrids!==Mo(w.state.lightProbeGridArray)?Be=!0:($t.outputColorSpace!==zt||$t.toneMapping!==qe)&&(ma=!0):(Be=!0,$t.__version=ot.version);let me=$t.currentProgram;(Be===!0||ma===!0)&&(me=ma===!0?bo(ot,W,ut,zt,qe):ja(ot,W,ut),Q&&ot.isNodeMaterial&&Q.onUpdateProgram(ot,me,$t));let As=!1,ri=!1,vi=!1;const ye=me.getUniforms(),ke=$t.uniforms;if(Lt.useProgram(me.program)&&(As=!0,ri=!0,vi=!0),ot.id!==at&&(at=ot.id,ri=!0),As||ft!==D){Lt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),ye.setValue(q,"projectionMatrix",D.projectionMatrix),ye.setValue(q,"viewMatrix",D.matrixWorldInverse);const hn=ye.map.cameraPosition;hn!==void 0&&hn.setValue(q,we.setFromMatrixPosition(D.matrixWorld)),Ue.logarithmicDepthBuffer&&ye.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ye.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),ft!==D&&(ft=D,ri=!0,vi=!0)}if($t.needsLights&&(wn.state.sunShadowMap.length>0&&ye.setValue(q,"sunShadowMap",wn.state.sunShadowMap,pe),wn.state.directionalShadowMap.length>0&&ye.setValue(q,"directionalShadowMap",wn.state.directionalShadowMap,pe),wn.state.spotShadowMap.length>0&&ye.setValue(q,"spotShadowMap",wn.state.spotShadowMap,pe),wn.state.pointShadowMap.length>0&&ye.setValue(q,"pointShadowMap",wn.state.pointShadowMap,pe)),ut.isSkinnedMesh){ye.setOptional(q,ut,"bindMatrix"),ye.setOptional(q,ut,"bindMatrixInverse");const $e=ut.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ye.setValue(q,"boneTexture",$e.boneTexture,pe))}ut.isBatchedMesh&&(ye.setOptional(q,ut,"batchingTexture"),ye.setValue(q,"batchingTexture",ut._matricesTexture,pe),ye.setOptional(q,ut,"batchingIdTexture"),ye.setValue(q,"batchingIdTexture",ut._indirectTexture,pe),ye.setOptional(q,ut,"batchingColorTexture"),ut._colorsTexture!==null&&ye.setValue(q,"batchingColorTexture",ut._colorsTexture,pe));const Jn=ht.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&H.update(ut,ht,me),(ri||$t.receiveShadow!==ut.receiveShadow)&&($t.receiveShadow=ut.receiveShadow,ye.setValue(q,"receiveShadow",ut.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&W.environment!==null&&(ke.envMapIntensity.value=W.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=uR()),ri){if(ye.setValue(q,"toneMappingExposure",F.toneMappingExposure),$t.needsLights&&Ui(ke,vi),Ot&&ot.fog===!0&&Pt.refreshFogUniforms(ke,Ot),Pt.refreshMaterialUniforms(ke,ot,St,lt,w.state.transmissionRenderTarget[D.id]),$t.needsLights&&$t.numLightProbeGrids>0){const $e=L;let hn=0;for(const oi of w.state.lightProbeGridArray)oi.texture!==null&&($e.textures[hn]=oi.texture,$e.min[hn]=oi.boundingBox.min,$e.max[hn]=oi.boundingBox.max,$e.resolution[hn]=oi.resolution,$e.intensity[hn]=oi.intensity,hn++);for(const oi in $e)$e[oi].length=hn;ke.probesSH.value=$e.textures,ke.probesMin.value=$e.min,ke.probesMax.value=$e.max,ke.probesResolution.value=$e.resolution,ke.probesIntensity.value=$e.intensity}ju.upload(q,cr($t),ke,pe)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ju.upload(q,cr($t),ke,pe),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ye.setValue(q,"center",ut.center),ye.setValue(q,"modelViewMatrix",ut.modelViewMatrix),ye.setValue(q,"normalMatrix",ut.normalMatrix),ye.setValue(q,"modelMatrix",ut.matrixWorld),ot.uniformsGroups!==void 0){const $e=ot.uniformsGroups;for(let hn=0,oi=$e.length;hn<oi;hn++){const Il=$e[hn];Gt.update(Il,me),Gt.bind(Il,me)}}return me}function Ui(D,W){D.ambientLightColor.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Tn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(D,W,ht){const ot=re.get(D);ot.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),re.get(D.texture).__webglTexture=W,re.get(D.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const ht=re.get(D);ht.__webglFramebuffer=W,ht.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,ht=0){nt=D,j=W,G=ht;let ot=null,ut=!1,Ot=!1;if(D){const zt=re.get(D);if(zt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(q.FRAMEBUFFER,zt.__webglFramebuffer),Nt.copy(D.viewport),Ut.copy(D.scissor),Ft=D.scissorTest,Lt.viewport(Nt),Lt.scissor(Ut),Lt.setScissorTest(Ft),at=-1;return}else if(zt.__webglFramebuffer===void 0)pe.setupRenderTarget(D);else if(zt.__hasExternalTextures)pe.rebindTextures(D,re.get(D.texture).__webglTexture,re.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ue=D.depthTexture;if(zt.__boundDepthTexture!==ue){if(ue!==null&&re.has(ue)&&(D.width!==ue.image.width||D.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(D)}}const Vt=D.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ot=!0);const ae=re.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ae[W])?ot=ae[W][ht]:ot=ae[W],ut=!0):D.samples>0&&pe.useMultisampledRTT(D)===!1?ot=re.get(D).__webglMultisampledFramebuffer:Array.isArray(ae)?ot=ae[ht]:ot=ae,Nt.copy(D.viewport),Ut.copy(D.scissor),Ft=D.scissorTest}else Nt.copy(vt).multiplyScalar(St).round(),Ut.copy(wt).multiplyScalar(St).round(),Ft=mt;if(ht!==0&&(ot=V),Lt.bindFramebuffer(q.FRAMEBUFFER,ot)&&Lt.drawBuffers(D,ot),Lt.viewport(Nt),Lt.scissor(Ut),Lt.setScissorTest(Ft),ut){const zt=re.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,ht)}else if(Ot){const zt=W;for(let Vt=0;Vt<D.textures.length;Vt++){const ae=re.get(D.textures[Vt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Vt,ae.__webglTexture,ht,zt)}}else if(D!==null&&ht!==0){const zt=re.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,zt.__webglTexture,ht)}at=-1};function Un(D){const W=re.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=Ue.textureFormatReadable(D.format),W.__typeReadable=Ue.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,ht,ot,ut,Ot,Kt,zt=0){if(!(D&&D.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(Vt=Vt[Kt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){const ae=Lt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,Vt);try{const ue=D.textures[zt],_e=ue.format,Xt=ue.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt);const Ee=Un(ue);if(Ee.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-ot&&ht>=0&&ht<=D.height-ut&&q.readPixels(W,ht,ot,ut,Dt.convert(_e),Dt.convert(Xt),Ot)}finally{Lt.bindFramebuffer(q.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(D,W,ht,ot,ut,Ot,Kt,zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(Vt=Vt[Kt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(W>=0&&W<=D.width-ot&&ht>=0&&ht<=D.height-ut){const ae=Lt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,Vt);const ue=D.textures[zt],_e=ue.format,Xt=ue.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt);const Ee=Un(ue);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ln=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ln),q.bufferData(q.PIXEL_PACK_BUFFER,Ot.byteLength,q.STREAM_READ),q.readPixels(W,ht,ot,ut,Dt.convert(_e),Dt.convert(Xt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(q.READ_FRAMEBUFFER,ae);const qe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await rE(q,qe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ln),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ot),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ln),q.deleteSync(qe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,ht=0){const ot=Math.pow(2,-ht),ut=Math.floor(D.image.width*ot),Ot=Math.floor(D.image.height*ot),Kt=W!==null?W.x:0,zt=W!==null?W.y:0;pe.setTexture2D(D,0),Lt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ht,0,0,Kt,zt,ut,Ot),Lt.unbindTexture()},this.copyTextureToTexture=function(D,W,ht=null,ot=null,ut=0,Ot=0){let Kt,zt,Vt,ae,ue,_e,Xt,Ee,ln;const qe=D.isCompressedTexture?D.mipmaps[Ot]:D.image;if(ht!==null)Kt=ht.max.x-ht.min.x,zt=ht.max.y-ht.min.y,Vt=ht.isBox3?ht.max.z-ht.min.z:1,ae=ht.min.x,ue=ht.min.y,_e=ht.isBox3?ht.min.z:0;else{const ye=Math.pow(2,-ut);Kt=Math.floor(D.width*ye),zt=Math.floor(D.height*ye),D.isDataArrayTexture?Vt=qe.depth:D.isData3DTexture?Vt=Math.floor(qe.depth*ye):Vt=1,ae=0,ue=0,_e=0}ot!==null?(Xt=ot.x,Ee=ot.y,ln=ot.z):(Xt=0,Ee=0,ln=0);const ze=Dt.convert(W.format),dn=Dt.convert(W.type);let $t;W.isData3DTexture?(pe.setTexture3D(W,0),$t=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(pe.setTexture2DArray(W,0),$t=q.TEXTURE_2D_ARRAY):(pe.setTexture2D(W,0),$t=q.TEXTURE_2D),Lt.activeTexture(q.TEXTURE0),Lt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),Lt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Lt.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const wn=Lt.getParameter(q.UNPACK_ROW_LENGTH),Be=Lt.getParameter(q.UNPACK_IMAGE_HEIGHT),ma=Lt.getParameter(q.UNPACK_SKIP_PIXELS),me=Lt.getParameter(q.UNPACK_SKIP_ROWS),As=Lt.getParameter(q.UNPACK_SKIP_IMAGES);Lt.pixelStorei(q.UNPACK_ROW_LENGTH,qe.width),Lt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,qe.height),Lt.pixelStorei(q.UNPACK_SKIP_PIXELS,ae),Lt.pixelStorei(q.UNPACK_SKIP_ROWS,ue),Lt.pixelStorei(q.UNPACK_SKIP_IMAGES,_e);const ri=D.isDataArrayTexture||D.isData3DTexture,vi=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const ye=re.get(D),ke=re.get(W),Jn=re.get(ye.__renderTarget),$e=re.get(ke.__renderTarget);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let hn=0;hn<Vt;hn++)ri&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,re.get(D).__webglTexture,ut,_e+hn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,re.get(W).__webglTexture,Ot,ln+hn)),q.blitFramebuffer(ae,ue,ae+Kt,ue+zt,Xt,Ee,Xt+Kt,Ee+zt,q.DEPTH_BUFFER_BIT,q.NEAREST);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ut!==0||D.isRenderTargetTexture||re.has(D)){const ye=re.get(D),ke=re.get(W);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,it),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,et);for(let Jn=0;Jn<Vt;Jn++)ri?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ye.__webglTexture,ut,_e+Jn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ye.__webglTexture,ut),vi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ke.__webglTexture,Ot,ln+Jn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ke.__webglTexture,Ot),ut!==0?q.blitFramebuffer(ae,ue,ae+Kt,ue+zt,Xt,Ee,Xt+Kt,Ee+zt,q.COLOR_BUFFER_BIT,q.NEAREST):vi?q.copyTexSubImage3D($t,Ot,Xt,Ee,ln+Jn,ae,ue,Kt,zt):q.copyTexSubImage2D($t,Ot,Xt,Ee,ae,ue,Kt,zt);Lt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else vi?D.isDataTexture||D.isData3DTexture?q.texSubImage3D($t,Ot,Xt,Ee,ln,Kt,zt,Vt,ze,dn,qe.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D($t,Ot,Xt,Ee,ln,qe.width,qe.height,Vt,ze,qe.data):q.texSubImage3D($t,Ot,Xt,Ee,ln,Kt,zt,Vt,ze,dn,qe):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ot,Xt,Ee,Kt,zt,ze,dn,qe.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ot,Xt,Ee,qe.width,qe.height,ze,qe.data):q.texSubImage2D(q.TEXTURE_2D,Ot,Xt,Ee,Kt,zt,ze,dn,qe);Lt.pixelStorei(q.UNPACK_ROW_LENGTH,wn),Lt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Be),Lt.pixelStorei(q.UNPACK_SKIP_PIXELS,ma),Lt.pixelStorei(q.UNPACK_SKIP_ROWS,me),Lt.pixelStorei(q.UNPACK_SKIP_IMAGES,As),Ot===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap($t),Lt.unbindTexture()},this.initRenderTarget=function(D){re.get(D).__webglFramebuffer===void 0&&pe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?pe.setTextureCube(D,0):D.isData3DTexture?pe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?pe.setTexture2DArray(D,0):pe.setTexture2D(D,0),Lt.unbindTexture()},this.resetState=function(){j=0,G=0,nt=null,Lt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),i.unpackColorSpace=Fe._getUnpackColorSpace()}}function dR(o,t,i){const s=document.createElement("canvas");s.width=512,s.height=512;const l=s.getContext("2d"),u=l.createLinearGradient(0,0,512,512);u.addColorStop(0,"#fff7f5"),u.addColorStop(1,"#f3e8ff"),l.fillStyle=u,l.fillRect(0,0,512,512),l.strokeStyle=i,l.lineWidth=12,l.strokeRect(24,24,464,464),l.beginPath(),l.arc(68,68,16,0,Math.PI*2),l.fillStyle=i,l.fill(),l.fillStyle="#312342",l.font='800 50px "Plus Jakarta Sans", Inter, sans-serif',l.textAlign="center",l.fillText(o,256,232),l.fillStyle=i,l.font='700 38px "JetBrains Mono", monospace',l.fillText(t,256,306);const d=new FE(s);return d.anisotropy=8,d}const hR=({faultInjected:o,onToggleFault:t,fullBackground:i=!1})=>{const s=se.useRef(null),l=se.useRef(o);return se.useEffect(()=>{l.current=o},[o]),se.useEffect(()=>{const u=s.current;if(!u)return;const d=new EE,h=u.clientWidth||640,p=u.clientHeight||400,g=new Ni(h<500?48:38,h/p,.1,100);g.position.set(0,h<500?5.8:4.8,h<500?10.8:8.4),g.lookAt(0,.15,0);const v=new fR({antialias:!0,alpha:!0,powerPreference:"high-performance"});v.setSize(h,p),v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.shadowMap.enabled=!0,v.shadowMap.type=ay,v.toneMapping=lm,v.toneMappingExposure=1.1,u.appendChild(v.domElement);const x=new lT(16774640,14202110,1.3);d.add(x);const _=new fT(16777215,1.7);_.position.set(5,10,6),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),d.add(_);const E=new C_(16758183,2.2,16);E.position.set(-4,3,4),d.add(E);const T=new C_(12891645,2.2,16);T.position.set(4,3,-3),d.add(T);const A=new lo;d.add(A);const M=new ca(10.2,.28,5),b=new wu({color:16763827,roughness:.22,metalness:.08,clearcoat:.85,clearcoatRoughness:.14}),O=new Kn(M,b);O.receiveShadow=!0,A.add(O);const I=new bl({color:16486972,roughness:.25,metalness:.45}),L=new BE(M);A.add(new zE(L,new Ly({color:16347926})));const z=new zy([new Z(-4.2,.25,1.4),new Z(-2.4,.9,-1.3),new Z(0,.45,1.5),new Z(2.4,1,-1.2),new Z(4.2,.25,1.2)]),w=new Sm(z,64,.09,16,!1),y=new wu({color:16747109,emissive:16347926,emissiveIntensity:.28,roughness:.2,clearcoat:.9}),N=new Kn(w,y);N.castShadow=!0,A.add(N);const k=new bl({color:16628340,roughness:.25,metalness:.75});function F(xt,Bt,vt,wt,mt,Ct,te,Zt,fe){const Yt=new lo;Yt.position.set(xt,.14,Bt);const we=dR(Ct,te,Zt),he=new wu({color:16574451,roughness:.25,clearcoat:.6}),Ge=new wu({map:we,roughness:.22,clearcoat:.7}),rn=new Kn(new ca(vt,mt,wt),[he,he,Ge,he,he,he]);rn.position.y=mt/2+.05,rn.castShadow=!0,Yt.add(rn);const en=new bl({color:fe,emissive:fe,emissiveIntensity:.55}),q=new Kn(new ca(vt+.08,.05,wt+.08),en);q.position.y=.03,Yt.add(q);for(let nn=-2;nn<=2;nn++){const Le=nn/2.5*(wt*.42),Ue=new Kn(new ca(.22,.07,.1),k);Ue.position.set(-vt/2-.1,.07,Le),Yt.add(Ue);const Lt=new Kn(new ca(.22,.07,.1),k);Lt.position.set(vt/2+.1,.07,Le),Yt.add(Lt)}return A.add(Yt),{chip:Yt,haloMat:en}}const Y=F(-3.1,0,1.5,1.5,.36,"LAUNCH","CLK_L","#8b5cf6",10980346),Q=F(0,0,1.95,1.7,.42,"LOGIC","4.2 ns","#10b981",3462041),V=F(3.1,0,1.5,1.5,.36,"CAPTURE","CLK_C","#f97316",16486972);[[-4.6,-2],[4.6,-2],[-4.6,2],[4.6,2]].forEach(([xt,Bt])=>{const vt=new Kn(new vm(.16,.16,.36,24),I);vt.position.set(xt,.18,Bt),A.add(vt)});const it=new bl({color:3462041,emissive:3462041,emissiveIntensity:1.4}),et=[];for(let xt=0;xt<3;xt++){const Bt=new Kn(new ym(.16,24,24),it);A.add(Bt),et.push(Bt)}let j=.08,G=-.1,nt=!1,at=0,ft=0;const Nt=xt=>{const Bt=v.domElement.getBoundingClientRect();if(nt){const vt=xt.clientX-at,wt=xt.clientY-ft;G+=vt*.007,j=Math.max(-.4,Math.min(.5,j+wt*.005)),at=xt.clientX,ft=xt.clientY}else{const vt=(xt.clientX-Bt.left)/Bt.width-.5,wt=(xt.clientY-Bt.top)/Bt.height-.5;G=vt*.42,j=.08+wt*.25}},Ut=xt=>{nt=!0,at=xt.clientX,ft=xt.clientY},Ft=()=>{nt=!1},U=v.domElement;U.addEventListener("pointermove",Nt),U.addEventListener("pointerdown",Ut),window.addEventListener("pointerup",Ft);const K=()=>{if(!u)return;const xt=u.clientWidth,Bt=u.clientHeight;g.fov=xt<500?48:38,g.position.set(0,xt<500?5.8:4.8,xt<500?10.8:8.4),g.aspect=xt/Bt,g.updateProjectionMatrix(),v.setSize(xt,Bt)};window.addEventListener("resize",K);let pt=0;const lt=new hT,St=()=>{pt=requestAnimationFrame(St);const xt=lt.getElapsedTime(),Bt=l.current;A.rotation.x+=(j-A.rotation.x)*.055,A.rotation.y+=(G-A.rotation.y)*.055;const vt=i&&(u.clientWidth||640)>=900?1.8:0;A.position.x+=(vt-A.position.x)*.06,A.position.y=Math.sin(xt*1.2)*.06;const wt=Bt?16007006:3462041;it.color.setHex(wt),it.emissive.setHex(wt),y.color.setHex(Bt?16007006:16747109),Q.haloMat.color.setHex(Bt?16007006:3462041),Q.haloMat.emissive.setHex(Bt?16007006:3462041),V.haloMat.color.setHex(Bt?16007006:16486972),V.haloMat.emissive.setHex(Bt?16007006:16486972),Y.haloMat.emissiveIntensity=.5+Math.sin(xt*3.5)*.18,et.forEach((mt,Ct)=>{const te=(xt*(Bt?.75:.38)+Ct*.333)%1,Zt=z.getPointAt(te);mt.position.copy(Zt),Bt&&te>.65&&(mt.position.y+=Math.sin(xt*30)*.12)}),v.render(d,g)};return St(),()=>{cancelAnimationFrame(pt),U.removeEventListener("pointermove",Nt),U.removeEventListener("pointerdown",Ut),window.removeEventListener("pointerup",Ft),window.removeEventListener("resize",K),v.dispose(),U.parentNode===u&&u.removeChild(U)}},[]),m.jsxs("div",{className:i?"relative w-full h-full overflow-hidden":"relative w-full h-[270px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden border border-white/80 shadow-inner",style:{background:"linear-gradient(135deg, #fff1e6 0%, #ffd8c4 52%, #ffc0a6 100%)"},children:[m.jsx("div",{ref:s,className:"w-full h-full cursor-grab active:cursor-grabbing touch-none"}),!i&&m.jsx("div",{className:"pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2",children:m.jsx("span",{className:"rounded-full bg-white/85 border border-orange-200 px-3 py-1 font-mono text-[9.5px] sm:text-[10px] font-bold text-orange-700 uppercase backdrop-blur shadow-sm",children:"LIVE 3D SILICON STAGE • DRAG TO ORBIT"})}),t&&m.jsx("button",{type:"button",onClick:t,className:`absolute bottom-3 right-3 z-20 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase shadow-md transition-all ${o?"bg-rose-500 hover:bg-rose-600 text-white border border-rose-300":"bg-white/90 hover:bg-white text-orange-600 border border-orange-200"}`,children:o?"FAULT ACTIVE: CLICK TO FIX":"INJECT 3D TIMING FAULT"})]})},eS=()=>{const o=se.useRef(null);return se.useEffect(()=>{const t=o.current;if(!t)return;const i=t.getContext("2d");if(!i)return;let s=0;const l=()=>{t.width=window.innerWidth,t.height=window.innerHeight};l(),window.addEventListener("resize",l);const u=[{x:.16,y:.2,r:240,vx:18e-5,vy:12e-5,color:"rgba(255, 178, 146, 0.42)"},{x:.82,y:.28,r:280,vx:-15e-5,vy:14e-5,color:"rgba(255, 198, 176, 0.45)"},{x:.48,y:.78,r:260,vx:14e-5,vy:-16e-5,color:"rgba(253, 164, 175, 0.32)"},{x:.78,y:.82,r:210,vx:-12e-5,vy:-11e-5,color:"rgba(254, 215, 170, 0.42)"}];let d=0;const h=()=>{s=requestAnimationFrame(h),d+=.008;const p=t.width,g=t.height;i.clearRect(0,0,p,g);for(const v of u){v.x+=v.vx,v.y+=v.vy,(v.x<.05||v.x>.95)&&(v.vx*=-1),(v.y<.05||v.y>.95)&&(v.vy*=-1);const x=v.x*p,_=v.y*g,E=i.createRadialGradient(x,_,0,x,_,v.r);E.addColorStop(0,v.color),E.addColorStop(1,"rgba(255, 230, 217, 0)"),i.fillStyle=E,i.beginPath(),i.arc(x,_,v.r,0,Math.PI*2),i.fill()}for(let v=0;v<2;v++){i.beginPath();for(let x=0;x<=p;x+=24){const _=g*(.38+v*.28)+Math.sin(x*.0035+d+v*1.4)*38+Math.cos(x*.0018-d*.7)*22;x===0?i.moveTo(x,_):i.lineTo(x,_)}i.strokeStyle=v===0?"rgba(255, 255, 255, 0.45)":"rgba(251, 146, 60, 0.16)",i.lineWidth=2,i.stroke()}};return h(),()=>{cancelAnimationFrame(s),window.removeEventListener("resize",l)}},[]),m.jsx("canvas",{ref:o,className:"pointer-events-none fixed inset-0 z-0 w-full h-full"})},pR=({onEnterStudio:o})=>{const[t,i]=se.useState(!1),s=[{title:"3D Silicon PCB & Die View",desc:"Inspect extruded QFP packages, metallic leads, crystal oscillators, and live racing data packets.",icon:m.jsx(Wu,{className:"h-4 w-4 text-orange-600"}),action:()=>o({mode:"student"}),cta:"Open 3D PCB"},{title:"4-Ch MSO Oscilloscope",desc:"Sweep live square waves with ΔT slack cursors, 2× zoom, setup/hold apertures, and metastable alerts.",icon:m.jsx(J_,{className:"h-4 w-4 text-rose-500"}),action:()=>o({mode:"senior"}),cta:"Open MSO Scope"},{title:"Optical Camera Probe",desc:"Use your webcam, upload a circuit image, or load Demo PCB to stream live signals to the scope.",icon:m.jsx(Xu,{className:"h-4 w-4 text-emerald-600"}),action:()=>o({openProbe:!0}),cta:"Launch Camera Probe"},{title:"Timing Blitz & .SDC Signoff",desc:"Clear 4 live silicon defense waves with guided hints or export Synopsys .sdc constraints.",icon:m.jsx($_,{className:"h-4 w-4 text-amber-600"}),action:()=>o({startGame:!0}),cta:"Play Timing Blitz"}];return m.jsxs("div",{className:"silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-[#2e1a12] flex flex-col",children:[m.jsx(eS,{}),m.jsxs("div",{className:"relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-4 space-y-5 flex-1 flex flex-col justify-between",children:[m.jsxs("div",{className:"space-y-5",children:[m.jsxs("header",{className:"obsidian-glass rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3",children:[m.jsxs("div",{className:"flex items-center gap-3",children:[m.jsx("div",{className:"oled-well flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",children:m.jsxs("svg",{viewBox:"0 0 40 40",className:"h-6 w-6",fill:"none",children:[m.jsx("path",{d:"M9 8 H20 C27.5 8 32 13 32 20 C32 27 27.5 32 20 32 H9 Z",stroke:"#fda4af",strokeWidth:"2.2",strokeLinejoin:"round",fill:"rgba(253, 164, 175, 0.16)"}),m.jsx("path",{d:"M4 20 H13 L16.5 13 L21 26 L24.5 17 L27.5 20 H36",stroke:"#fb923c",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round"})]})}),m.jsxs("div",{children:[m.jsx("span",{className:"font-extrabold tracking-tight text-[#2e1a12] text-base sm:text-lg block leading-tight",children:"ChronoGate"}),m.jsx("span",{className:"font-mono text-[10px] text-[#7c5643] uppercase tracking-wider",children:"Interactive STA & CDC Studio"})]})]}),m.jsxs("button",{type:"button",onClick:()=>o({mode:"student"}),className:"inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all",children:[m.jsx("span",{children:"Enter Studio"}),m.jsx(Gv,{className:"h-3.5 w-3.5"})]})]}),m.jsxs("section",{className:"obsidian-glass relative rounded-2xl overflow-hidden min-h-[460px] lg:min-h-[500px] flex items-center",children:[m.jsx("div",{className:"absolute inset-0 z-0",children:m.jsx(hR,{fullBackground:!0,faultInjected:t,onToggleFault:()=>i(l=>!l)})}),m.jsx("div",{className:"pointer-events-none absolute inset-0 z-[1]",style:{background:"linear-gradient(90deg, rgba(255,245,238,0.82) 0%, rgba(255,235,224,0.45) 44%, rgba(255,220,202,0.0) 76%)"}}),m.jsxs("div",{className:"relative z-10 w-full p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pointer-events-none",children:[m.jsxs("div",{className:"lg:col-span-6 space-y-4 pointer-events-auto",children:[m.jsxs("h1",{className:"text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#2e1a12] leading-[1.08]",children:["Precision Silicon Timing."," ",m.jsx("span",{className:"bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent",children:"Zero Metastability."})]}),m.jsxs("p",{className:"text-xs sm:text-sm text-[#5c3d2e] leading-relaxed max-w-xl",children:["Designed for ",m.jsx("strong",{children:"beginners"})," learning Setup & Hold with guided visuals and ",m.jsx("strong",{children:"senior RTL engineers"})," signing off OCV, Jitter, Multi-Cycle Paths, 2-FF CDC MTBF, and Synopsys ",m.jsx("code",{children:".sdc"})," constraints."]}),m.jsx(iy,{mood:t?"alert":"happy",size:"sm",caption:t?"Timing violation detected on the 3D board. Click fix or open Studio.":"Drag the 3D board behind me or choose a mode below to begin."}),m.jsxs("div",{className:"grid grid-cols-2 gap-2.5 pt-1 max-w-md",children:[m.jsxs("button",{type:"button",onClick:()=>o({mode:"student"}),className:"inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-rose-400 hover:from-orange-500 hover:to-rose-500 text-white px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-md transition-all",children:[m.jsx(gp,{className:"h-4 w-4 shrink-0"}),m.jsx("span",{children:"Beginner"})]}),m.jsxs("button",{type:"button",onClick:()=>o({mode:"senior"}),className:"hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-[#3b2318] uppercase tracking-wider",children:[m.jsx(Rl,{className:"h-4 w-4 text-orange-600 shrink-0"}),m.jsx("span",{children:"Pro Signoff"})]}),m.jsxs("button",{type:"button",onClick:()=>o({startGame:!0}),className:"hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-rose-600 uppercase tracking-wider",children:[m.jsx(ty,{className:"h-4 w-4 shrink-0"}),m.jsx("span",{children:"Timing Blitz"})]}),m.jsxs("button",{type:"button",onClick:()=>o({openProbe:!0}),className:"hw-key inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[11px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider",children:[m.jsx(Xu,{className:"h-4 w-4 shrink-0"}),m.jsx("span",{children:"Camera Probe"})]})]})]}),m.jsx("div",{className:"lg:col-span-6 hidden lg:block"})]})]}),m.jsx("section",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5",children:s.map(l=>m.jsxs("div",{className:"obsidian-glass rounded-2xl p-6 flex flex-col justify-between gap-4 h-full",children:[m.jsxs("div",{className:"space-y-2.5",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsx("h2",{className:"text-base font-extrabold text-[#2e1a12]",children:l.title}),l.icon]}),m.jsx("p",{className:"text-xs text-[#5c3d2e] leading-relaxed",children:l.desc})]}),m.jsxs("button",{type:"button",onClick:l.action,className:"hw-key w-full rounded-full py-2.5 px-4 font-mono text-[11px] font-bold text-[#3b2318] uppercase flex items-center justify-between",children:[m.jsx("span",{children:l.cta}),m.jsx(Gv,{className:"h-3.5 w-3.5 text-orange-500"})]})]},l.title))}),m.jsxs("section",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[m.jsxs("div",{className:"obsidian-glass rounded-2xl p-6 space-y-3 h-full",children:[m.jsxs("div",{className:"flex items-center justify-between border-b border-orange-200/80 pb-2.5",children:[m.jsx("span",{className:"font-mono text-xs font-bold text-orange-700 uppercase tracking-wider",children:"Beginner Guided Mode"}),m.jsx(gp,{className:"h-4 w-4 text-orange-500"})]}),m.jsxs("ul",{className:"space-y-2.5 text-xs text-[#5c3d2e]",children:[m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-emerald-600 shrink-0 mt-0.5"}),m.jsx("span",{children:"Chrono-chan guided tips and plain-English Setup/Hold diagnostics."})]}),m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-emerald-600 shrink-0 mt-0.5"}),m.jsx("span",{children:"4-Wave Timing Blitz game with live actionable slider hints."})]}),m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-emerald-600 shrink-0 mt-0.5"}),m.jsx("span",{children:"Optical Camera & Demo PCB Probe to scan real circuits onto the scope."})]})]})]}),m.jsxs("div",{className:"obsidian-glass rounded-2xl p-6 space-y-3 h-full",children:[m.jsxs("div",{className:"flex items-center justify-between border-b border-rose-200/80 pb-2.5",children:[m.jsx("span",{className:"font-mono text-xs font-bold text-rose-700 uppercase tracking-wider",children:"Professional Signoff Mode"}),m.jsx(Rl,{className:"h-4 w-4 text-rose-500"})]}),m.jsxs("ul",{className:"space-y-2.5 text-xs text-[#5c3d2e]",children:[m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-rose-500 shrink-0 mt-0.5"}),m.jsx("span",{children:"OCV late/early derating (0–15%), Clock Jitter bands, and Multi-Cycle Paths."})]}),m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-rose-500 shrink-0 mt-0.5"}),m.jsx("span",{children:"2-FF & Toggle-Pulse CDC MTBF calculator with tunable flop Tau (20–150 ps)."})]}),m.jsxs("li",{className:"flex items-start gap-2.5",children:[m.jsx(Qs,{className:"h-4 w-4 text-rose-500 shrink-0 mt-0.5"}),m.jsxs("span",{children:["One-click Copy & Download of PrimeTime-ready Synopsys ",m.jsx("code",{children:".sdc"})," files."]})]})]})]})]})]}),m.jsx("footer",{className:"obsidian-glass rounded-2xl p-6 mt-2",children:m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 items-start",children:[m.jsxs("div",{className:"space-y-2",children:[m.jsx("div",{className:"font-extrabold text-base text-[#2e1a12]",children:"ChronoGate"}),m.jsx("p",{className:"text-xs text-[#5c3d2e] leading-relaxed",children:"Interactive Static Timing Analysis, Clock Domain Crossing, and Optical Circuit Probe studio for VLSI learners and RTL engineers."})]}),m.jsxs("div",{className:"space-y-2",children:[m.jsx("div",{className:"font-mono text-xs font-bold text-orange-700 uppercase tracking-wider",children:"Quick Launch"}),m.jsxs("div",{className:"grid grid-cols-2 gap-1.5 text-xs font-medium text-[#5c3d2e]",children:[m.jsx("button",{type:"button",onClick:()=>o({mode:"student"}),className:"text-left hover:text-orange-600 transition-colors",children:"Beginner Studio"}),m.jsx("button",{type:"button",onClick:()=>o({mode:"senior"}),className:"text-left hover:text-orange-600 transition-colors",children:"Pro Signoff RTL"}),m.jsx("button",{type:"button",onClick:()=>o({startGame:!0}),className:"text-left hover:text-orange-600 transition-colors",children:"Timing Blitz"}),m.jsx("button",{type:"button",onClick:()=>o({openProbe:!0}),className:"text-left hover:text-orange-600 transition-colors",children:"Camera Probe"})]})]}),m.jsxs("div",{className:"space-y-2 md:text-right",children:[m.jsx("div",{className:"font-mono text-xs font-bold text-orange-700 uppercase tracking-wider",children:"Repository & Credits"}),m.jsx("p",{className:"text-xs text-[#5c3d2e]",children:"Built by Saanyu Varma"}),m.jsx("a",{href:"https://github.com/saanyuvarma-sys/chronogate",target:"_blank",rel:"noreferrer",className:"inline-block font-mono text-xs font-semibold text-rose-600 hover:underline",children:"github.com/saanyuvarma-sys/chronogate"})]})]})})]})]})},Ou=[{title:"WAVE 1: OVERCLOCK SETUP",scenarioId:"setup_fail",brief:"Eliminate the Setup Violation! Lower T_comb or increase T_clk until TIMING MET.",check:(o,t)=>t},{title:"WAVE 2: HOLD RACE CONDITION",scenarioId:"hold_fail",brief:"Fix the Fast-Path Hold Fail! Increase T_comb or reduce positive T_skew.",check:(o,t)=>t},{title:"WAVE 3: ASYNC CDC STORM",scenarioId:"async_cdc",brief:"Switch Capture Stage to 2-FF CDC (or TOGGLE) and reach MTBF ≥ 100 yrs!",check:(o,t,i)=>o.topology!=="single_ff"&&t&&i},{title:"WAVE 4: SLOW DATAPATH (MCP)",scenarioId:"setup_fail",brief:"Close timing while keeping Clock Period ≤ 5.0 ns!",check:(o,t)=>o.tClk<=5&&t}];function mR(){const[o,t]=se.useState("landing"),[i,s]=se.useState("student"),[l,u]=se.useState("nominal"),[d,h]=se.useState(Pu[0].params),[p,g]=se.useState("pcb"),[v,x]=se.useState(!0),[_,E]=se.useState(0),[T,A]=se.useState(!1),[M,b]=se.useState(!0),[O,I]=se.useState(!1),[L,z]=se.useState(0),[w,y]=se.useState(0),[N,k]=se.useState(1),[F,Y]=se.useState(30),[Q,V]=se.useState(0),[it,et]=se.useState(null),j=se.useMemo(()=>vb(d,i),[d,i]);se.useEffect(()=>{if(!v)return;let Ft=0,U=performance.now();const K=pt=>{const lt=(pt-U)/1e3;U=pt,E(St=>(St+lt*.42)%1),Ft=requestAnimationFrame(K)};return Ft=requestAnimationFrame(K),()=>cancelAnimationFrame(Ft)},[v]);const G=Ft=>{if(Ft>=Ou.length){I(!0);return}const U=Ou[Ft],K=Pu.find(pt=>pt.id===U.scenarioId);z(Ft),u(U.scenarioId),h({...K.params}),Y(30),V(0)},nt=()=>{T?(A(!1),et(null),I(!1)):(A(!0),b(!0),I(!1),y(0),k(1),x(!0),g("pcb"),G(0))};se.useEffect(()=>{if(!T||M||O)return;const U=Ou[L].check(d,j.timingMet,j.mtbfSafe),K=setInterval(()=>{Y(pt=>pt<=.1?(k(1),et("TIME UP — RETRYING WAVE!"),setTimeout(()=>et(null),1800),G(L),30):Number((pt-.1).toFixed(1))),V(pt=>{if(U){const lt=pt+10;if(lt>=100){const St=250*N;return y(xt=>xt+St),k(xt=>xt+1),et(`WAVE CLEARED! +${St} PTS`),setTimeout(()=>et(null),1800),G(L+1),0}return lt}return Math.max(0,pt-8)})},100);return()=>clearInterval(K)},[T,M,O,L,d,j.timingMet,j.mtbfSafe,N]);const at=Ft=>{const U=Pu.find(K=>K.id===Ft);U&&(u(Ft),h({...U.params}))},ft=Ft=>{u(null),h(U=>({...U,...Ft}))},Nt=Ou[L],Ut=Ft=>{Ft!=null&&Ft.mode&&s(Ft.mode),Ft!=null&&Ft.openProbe?g("probe"):g("pcb"),Ft!=null&&Ft.startGame?(A(!0),y(0),k(1),x(!0),G(0)):A(!1),t("studio")};return o==="landing"?m.jsx(pR,{onEnterStudio:Ut}):m.jsxs("div",{className:"silicon-wafer-bg relative min-h-screen w-full overflow-x-hidden text-slate-800",children:[m.jsx(eS,{}),m.jsxs("div",{className:"relative z-10 w-full px-3 sm:px-5 py-3.5",children:[m.jsx(yb,{mode:i,onModeChange:s,activeScenario:l,onSelectScenario:at,analysis:j,isPlaying:v,onTogglePlay:()=>x(Ft=>!Ft),gameActive:T,onToggleGame:nt,gameScore:w,onGoHome:()=>t("landing")}),T&&m.jsxs("div",{className:"oled-well rounded-md px-4 py-3 mb-3.5 space-y-2.5 border-2 border-orange-500/80",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[m.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[m.jsx("span",{className:"rounded bg-orange-600 px-2 py-0.5 font-mono text-[10.5px] font-bold text-white uppercase",children:O?"ALL 4 WAVES CLEARED!":`${Nt.title} (${L+1}/4)`}),m.jsx("span",{className:"font-mono text-xs text-zinc-200 truncate",children:it?m.jsx("strong",{className:"text-emerald-400",children:it}):O?m.jsxs("strong",{className:"text-amber-300",children:["FINAL SCORE: ",w," PTS — SILICON SIGNOFF CHAMPION!"]}):Nt.brief})]}),m.jsxs("div",{className:"flex items-center gap-3 font-mono text-xs tabular-nums shrink-0",children:[m.jsxs("button",{type:"button",onClick:()=>b(Ft=>!Ft),className:"inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-amber-300 hover:text-white",children:[m.jsx(Q_,{className:"h-3 w-3"}),m.jsx("span",{children:M?"HIDE GUIDE":"HOW TO PLAY"})]}),m.jsxs("button",{type:"button",onClick:()=>{I(!1),y(0),k(1),G(0)},className:"inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-teal-300 hover:text-white",children:[m.jsx(rb,{className:"h-3 w-3"}),m.jsx("span",{children:"RESTART"})]}),m.jsxs("div",{className:"flex items-center gap-1 text-amber-300",children:[m.jsx(ny,{className:"h-3.5 w-3.5"}),m.jsx("span",{children:w})]}),m.jsxs("div",{className:"flex items-center gap-1 text-orange-400",children:[m.jsx(eb,{className:"h-3.5 w-3.5"}),m.jsxs("span",{children:["×",N]})]}),m.jsxs("div",{className:"flex items-center gap-1 text-teal-300",children:[m.jsx(db,{className:"h-3.5 w-3.5"}),m.jsxs("span",{children:[F.toFixed(0),"s"]})]}),m.jsx("div",{className:"w-24 h-2.5 rounded bg-zinc-800 overflow-hidden border border-zinc-700",title:"Hold TIMING MET to fill Lock Bar",children:m.jsx("div",{className:"h-full bg-emerald-400 transition-all duration-100",style:{width:`${Q}%`}})}),m.jsx("button",{type:"button",onClick:nt,className:"text-zinc-400 hover:text-white",title:"Exit Timing Blitz",children:m.jsx(mb,{className:"h-4 w-4"})})]})]}),M&&m.jsxs("div",{className:"rounded bg-zinc-900/90 border border-zinc-700 p-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-200",children:[m.jsxs("div",{className:"space-y-1 font-mono text-[11px]",children:[m.jsx("div",{className:"text-amber-300 font-bold uppercase",children:"HOW TO PLAY TIMING BLITZ:"}),m.jsxs("div",{children:["1. Look at the ",m.jsx("strong",{className:"text-rose-400",children:"VIOLATION"})," badge on the top-right."]}),m.jsxs("div",{children:["2. Use the ",m.jsx("strong",{children:"Left Signal Controls"})," (slide"," ",m.jsx("span",{className:"text-emerald-300",children:"Comb. Logic"}),","," ",m.jsx("span",{className:"text-teal-300",children:"Clock Period"}),","," ",m.jsx("span",{className:"text-amber-300",children:"Clock Skew"}),", or click"," ",m.jsx("span",{className:"text-teal-300",children:"2-FF CDC"}),") until the status turns"," ",m.jsx("strong",{className:"text-emerald-400",children:"TIMING MET"}),"."]}),m.jsxs("div",{children:["3. Hold ",m.jsx("strong",{className:"text-emerald-400",children:"TIMING MET"})," for 1 second so the green Lock Bar hits 100% to clear the wave!"]})]}),m.jsx("button",{type:"button",onClick:()=>b(!1),className:"rounded bg-orange-600 hover:bg-orange-700 px-4 py-2 font-mono text-xs font-bold text-white uppercase",children:"START WAVE!"})]}),!M&&!O&&m.jsxs("div",{className:"font-mono text-[10.5px] text-teal-300 flex items-center justify-between border-t border-zinc-800 pt-1.5",children:[m.jsxs("span",{children:["LIVE HINT:"," ",Nt.check(d,j.timingMet,j.mtbfSafe)?"✓ LOCKING SIGNAL... HOLD STEADY!":j.setupMet?j.holdMet?d.isAsyncDomain&&d.topology==="single_ff"?"Async CDC Hazard → Click [2-FF CDC] button under Capture Stage on the left panel.":"Keep Clock Period ≤ 5.0 ns and fix Setup Slack ≥ 0!":"Hold Violation → Slide [Comb. Logic T_comb] RIGHT or reduce [Clock Skew T_skew] on the left panel.":"Setup Violation → Slide [Comb. Logic T_comb] LEFT or [Clock Period T_clk] RIGHT on the left panel."]}),m.jsxs("span",{className:"text-zinc-400",children:["LOCK: ",Q,"%"]})]})]}),m.jsxs("main",{className:"grid grid-cols-1 gap-3.5 xl:grid-cols-[310px_minmax(0,1fr)_360px] items-stretch",children:[m.jsx(Sb,{params:d,analysis:j,mode:i,onChange:ft}),m.jsxs("section",{className:"flex flex-col gap-3.5 min-w-0 h-full",children:[m.jsxs("div",{className:"obsidian-glass rounded-md p-3",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#c5c1b7]",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx(Rl,{className:"h-3.5 w-3.5 text-teal-700"}),m.jsx("h2",{className:"font-mono text-[11px] font-bold tracking-[0.14em] text-zinc-900 uppercase",children:"Hardware Stage & Optical Probe"})]}),m.jsxs("div",{className:"obsidian-subpanel inline-flex rounded p-1 gap-1",children:[m.jsxs("button",{type:"button",onClick:()=>g("pcb"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${p==="pcb"?"hw-key-active text-teal-300":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx(Wu,{className:"h-3 w-3"}),m.jsx("span",{children:"3D Silicon PCB"})]}),m.jsxs("button",{type:"button",onClick:()=>g("probe"),className:`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all ${p==="probe"?"hw-key-active text-orange-400":"hw-key text-zinc-700 hover:text-black"}`,children:[m.jsx(Xu,{className:"h-3 w-3"}),m.jsx("span",{children:"Camera / Upload Probe"})]})]})]}),p==="pcb"?m.jsx(Mb,{params:d,analysis:j,mode:i,simPhase:_,isPlaying:v}):m.jsx(Tb,{onApplyDetectedSignals:ft})]}),m.jsx(bb,{params:d,analysis:j,mode:i,simPhase:_,isPlaying:v})]}),m.jsx(Eb,{params:d,analysis:j,mode:i,onSelectScenario:at})]})]})]})}VM.createRoot(document.getElementById("root")).render(m.jsx(se.StrictMode,{children:m.jsx(mR,{})}));
