function hk(t,i){for(var r=0;r<i.length;r++){const l=i[r];if(typeof l!="string"&&!Array.isArray(l)){for(const o in l)if(o!=="default"&&!(o in t)){const u=Object.getOwnPropertyDescriptor(l,o);u&&Object.defineProperty(t,o,u.get?u:{enumerable:!0,get:()=>l[o]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))l(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&l(c)}).observe(document,{childList:!0,subtree:!0});function r(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function l(o){if(o.ep)return;o.ep=!0;const u=r(o);fetch(o.href,u)}})();function Fi(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var xc={exports:{}},Fr={};var rg;function gk(){if(rg)return Fr;rg=1;var t=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function r(l,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var p in o)p!=="key"&&(u[p]=o[p])}else u=o;return o=u.ref,{$$typeof:t,type:l,key:c,ref:o!==void 0?o:null,props:u}}return Fr.Fragment=i,Fr.jsx=r,Fr.jsxs=r,Fr}var lg;function yk(){return lg||(lg=1,xc.exports=gk()),xc.exports}var b=yk(),Sc={exports:{}},ye={};var sg;function bk(){if(sg)return ye;sg=1;var t=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),S=Symbol.iterator;function x(C){return C===null||typeof C!="object"?null:(C=S&&C[S]||C["@@iterator"],typeof C=="function"?C:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N=Object.assign,D={};function E(C,H,w){this.props=C,this.context=H,this.refs=D,this.updater=w||A}E.prototype.isReactComponent={},E.prototype.setState=function(C,H){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,H,"setState")},E.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function P(){}P.prototype=E.prototype;function I(C,H,w){this.props=C,this.context=H,this.refs=D,this.updater=w||A}var K=I.prototype=new P;K.constructor=I,N(K,E.prototype),K.isPureReactComponent=!0;var te=Array.isArray;function _(){}var Q={H:null,A:null,T:null,S:null},le=Object.prototype.hasOwnProperty;function de(C,H,w){var ie=w.ref;return{$$typeof:t,type:C,key:H,ref:ie!==void 0?ie:null,props:w}}function R(C,H){return de(C.type,H,C.props)}function ee(C){return typeof C=="object"&&C!==null&&C.$$typeof===t}function J(C){var H={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(w){return H[w]})}var re=/\/+/g;function ae(C,H){return typeof C=="object"&&C!==null&&C.key!=null?J(""+C.key):H.toString(36)}function Z(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(_,_):(C.status="pending",C.then(function(H){C.status==="pending"&&(C.status="fulfilled",C.value=H)},function(H){C.status==="pending"&&(C.status="rejected",C.reason=H)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function B(C,H,w,ie,pe){var ce=typeof C;(ce==="undefined"||ce==="boolean")&&(C=null);var ke=!1;if(C===null)ke=!0;else switch(ce){case"bigint":case"string":case"number":ke=!0;break;case"object":switch(C.$$typeof){case t:case i:ke=!0;break;case g:return ke=C._init,B(ke(C._payload),H,w,ie,pe)}}if(ke)return pe=pe(C),ke=ie===""?"."+ae(C,0):ie,te(pe)?(w="",ke!=null&&(w=ke.replace(re,"$&/")+"/"),B(pe,H,w,"",function(Ot){return Ot})):pe!=null&&(ee(pe)&&(pe=R(pe,w+(pe.key==null||C&&C.key===pe.key?"":(""+pe.key).replace(re,"$&/")+"/")+ke)),H.push(pe)),1;ke=0;var Ue=ie===""?".":ie+":";if(te(C))for(var Me=0;Me<C.length;Me++)ie=C[Me],ce=Ue+ae(ie,Me),ke+=B(ie,H,w,ce,pe);else if(Me=x(C),typeof Me=="function")for(C=Me.call(C),Me=0;!(ie=C.next()).done;)ie=ie.value,ce=Ue+ae(ie,Me++),ke+=B(ie,H,w,ce,pe);else if(ce==="object"){if(typeof C.then=="function")return B(Z(C),H,w,ie,pe);throw H=String(C),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return ke}function X(C,H,w){if(C==null)return C;var ie=[],pe=0;return B(C,ie,"","",function(ce){return H.call(w,ce,pe++)}),ie}function se(C){if(C._status===-1){var H=C._result;H=H(),H.then(function(w){(C._status===0||C._status===-1)&&(C._status=1,C._result=w)},function(w){(C._status===0||C._status===-1)&&(C._status=2,C._result=w)}),C._status===-1&&(C._status=0,C._result=H)}if(C._status===1)return C._result.default;throw C._result}var be=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)},j={map:X,forEach:function(C,H,w){X(C,function(){H.apply(this,arguments)},w)},count:function(C){var H=0;return X(C,function(){H++}),H},toArray:function(C){return X(C,function(H){return H})||[]},only:function(C){if(!ee(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ye.Activity=y,ye.Children=j,ye.Component=E,ye.Fragment=r,ye.Profiler=o,ye.PureComponent=I,ye.StrictMode=l,ye.Suspense=m,ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Q,ye.__COMPILER_RUNTIME={__proto__:null,c:function(C){return Q.H.useMemoCache(C)}},ye.cache=function(C){return function(){return C.apply(null,arguments)}},ye.cacheSignal=function(){return null},ye.cloneElement=function(C,H,w){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ie=N({},C.props),pe=C.key;if(H!=null)for(ce in H.key!==void 0&&(pe=""+H.key),H)!le.call(H,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&H.ref===void 0||(ie[ce]=H[ce]);var ce=arguments.length-2;if(ce===1)ie.children=w;else if(1<ce){for(var ke=Array(ce),Ue=0;Ue<ce;Ue++)ke[Ue]=arguments[Ue+2];ie.children=ke}return de(C.type,pe,ie)},ye.createContext=function(C){return C={$$typeof:c,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:u,_context:C},C},ye.createElement=function(C,H,w){var ie,pe={},ce=null;if(H!=null)for(ie in H.key!==void 0&&(ce=""+H.key),H)le.call(H,ie)&&ie!=="key"&&ie!=="__self"&&ie!=="__source"&&(pe[ie]=H[ie]);var ke=arguments.length-2;if(ke===1)pe.children=w;else if(1<ke){for(var Ue=Array(ke),Me=0;Me<ke;Me++)Ue[Me]=arguments[Me+2];pe.children=Ue}if(C&&C.defaultProps)for(ie in ke=C.defaultProps,ke)pe[ie]===void 0&&(pe[ie]=ke[ie]);return de(C,ce,pe)},ye.createRef=function(){return{current:null}},ye.forwardRef=function(C){return{$$typeof:p,render:C}},ye.isValidElement=ee,ye.lazy=function(C){return{$$typeof:g,_payload:{_status:-1,_result:C},_init:se}},ye.memo=function(C,H){return{$$typeof:h,type:C,compare:H===void 0?null:H}},ye.startTransition=function(C){var H=Q.T,w={};Q.T=w;try{var ie=C(),pe=Q.S;pe!==null&&pe(w,ie),typeof ie=="object"&&ie!==null&&typeof ie.then=="function"&&ie.then(_,be)}catch(ce){be(ce)}finally{H!==null&&w.types!==null&&(H.types=w.types),Q.T=H}},ye.unstable_useCacheRefresh=function(){return Q.H.useCacheRefresh()},ye.use=function(C){return Q.H.use(C)},ye.useActionState=function(C,H,w){return Q.H.useActionState(C,H,w)},ye.useCallback=function(C,H){return Q.H.useCallback(C,H)},ye.useContext=function(C){return Q.H.useContext(C)},ye.useDebugValue=function(){},ye.useDeferredValue=function(C,H){return Q.H.useDeferredValue(C,H)},ye.useEffect=function(C,H){return Q.H.useEffect(C,H)},ye.useEffectEvent=function(C){return Q.H.useEffectEvent(C)},ye.useId=function(){return Q.H.useId()},ye.useImperativeHandle=function(C,H,w){return Q.H.useImperativeHandle(C,H,w)},ye.useInsertionEffect=function(C,H){return Q.H.useInsertionEffect(C,H)},ye.useLayoutEffect=function(C,H){return Q.H.useLayoutEffect(C,H)},ye.useMemo=function(C,H){return Q.H.useMemo(C,H)},ye.useOptimistic=function(C,H){return Q.H.useOptimistic(C,H)},ye.useReducer=function(C,H,w){return Q.H.useReducer(C,H,w)},ye.useRef=function(C){return Q.H.useRef(C)},ye.useState=function(C){return Q.H.useState(C)},ye.useSyncExternalStore=function(C,H,w){return Q.H.useSyncExternalStore(C,H,w)},ye.useTransition=function(){return Q.H.useTransition()},ye.version="19.2.4",ye}var og;function Td(){return og||(og=1,Sc.exports=bk()),Sc.exports}var $=Td();const Re=Fi($),vk=hk({__proto__:null,default:Re},[$]);var kc={exports:{}},Vr={},wc={exports:{}},Ac={};var ug;function xk(){return ug||(ug=1,(function(t){function i(B,X){var se=B.length;B.push(X);e:for(;0<se;){var be=se-1>>>1,j=B[be];if(0<o(j,X))B[be]=X,B[se]=j,se=be;else break e}}function r(B){return B.length===0?null:B[0]}function l(B){if(B.length===0)return null;var X=B[0],se=B.pop();if(se!==X){B[0]=se;e:for(var be=0,j=B.length,C=j>>>1;be<C;){var H=2*(be+1)-1,w=B[H],ie=H+1,pe=B[ie];if(0>o(w,se))ie<j&&0>o(pe,w)?(B[be]=pe,B[ie]=se,be=ie):(B[be]=w,B[H]=se,be=H);else if(ie<j&&0>o(pe,se))B[be]=pe,B[ie]=se,be=ie;else break e}}return X}function o(B,X){var se=B.sortIndex-X.sortIndex;return se!==0?se:B.id-X.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;t.unstable_now=function(){return u.now()}}else{var c=Date,p=c.now();t.unstable_now=function(){return c.now()-p}}var m=[],h=[],g=1,y=null,S=3,x=!1,A=!1,N=!1,D=!1,E=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function K(B){for(var X=r(h);X!==null;){if(X.callback===null)l(h);else if(X.startTime<=B)l(h),X.sortIndex=X.expirationTime,i(m,X);else break;X=r(h)}}function te(B){if(N=!1,K(B),!A)if(r(m)!==null)A=!0,_||(_=!0,J());else{var X=r(h);X!==null&&Z(te,X.startTime-B)}}var _=!1,Q=-1,le=5,de=-1;function R(){return D?!0:!(t.unstable_now()-de<le)}function ee(){if(D=!1,_){var B=t.unstable_now();de=B;var X=!0;try{e:{A=!1,N&&(N=!1,P(Q),Q=-1),x=!0;var se=S;try{t:{for(K(B),y=r(m);y!==null&&!(y.expirationTime>B&&R());){var be=y.callback;if(typeof be=="function"){y.callback=null,S=y.priorityLevel;var j=be(y.expirationTime<=B);if(B=t.unstable_now(),typeof j=="function"){y.callback=j,K(B),X=!0;break t}y===r(m)&&l(m),K(B)}else l(m);y=r(m)}if(y!==null)X=!0;else{var C=r(h);C!==null&&Z(te,C.startTime-B),X=!1}}break e}finally{y=null,S=se,x=!1}X=void 0}}finally{X?J():_=!1}}}var J;if(typeof I=="function")J=function(){I(ee)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ae=re.port2;re.port1.onmessage=ee,J=function(){ae.postMessage(null)}}else J=function(){E(ee,0)};function Z(B,X){Q=E(function(){B(t.unstable_now())},X)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return S},t.unstable_next=function(B){switch(S){case 1:case 2:case 3:var X=3;break;default:X=S}var se=S;S=X;try{return B()}finally{S=se}},t.unstable_requestPaint=function(){D=!0},t.unstable_runWithPriority=function(B,X){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var se=S;S=B;try{return X()}finally{S=se}},t.unstable_scheduleCallback=function(B,X,se){var be=t.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?be+se:be):se=be,B){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=se+j,B={id:g++,callback:X,priorityLevel:B,startTime:se,expirationTime:j,sortIndex:-1},se>be?(B.sortIndex=se,i(h,B),r(m)===null&&B===r(h)&&(N?(P(Q),Q=-1):N=!0,Z(te,se-be))):(B.sortIndex=j,i(m,B),A||x||(A=!0,_||(_=!0,J()))),B},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(B){var X=S;return function(){var se=S;S=X;try{return B.apply(this,arguments)}finally{S=se}}}})(Ac)),Ac}var cg;function Sk(){return cg||(cg=1,wc.exports=xk()),wc.exports}var jc={exports:{}},St={};var dg;function kk(){if(dg)return St;dg=1;var t=Td();function i(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)h+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var l={d:{f:r,r:function(){throw Error(i(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for("react.portal");function u(m,h,g){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:y==null?null:""+y,children:m,containerInfo:h,implementation:g}}var c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return St.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,St.createPortal=function(m,h){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(i(299));return u(m,h,null,g)},St.flushSync=function(m){var h=c.T,g=l.p;try{if(c.T=null,l.p=2,m)return m()}finally{c.T=h,l.p=g,l.d.f()}},St.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,l.d.C(m,h))},St.prefetchDNS=function(m){typeof m=="string"&&l.d.D(m)},St.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var g=h.as,y=p(g,h.crossOrigin),S=typeof h.integrity=="string"?h.integrity:void 0,x=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;g==="style"?l.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:y,integrity:S,fetchPriority:x}):g==="script"&&l.d.X(m,{crossOrigin:y,integrity:S,fetchPriority:x,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},St.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var g=p(h.as,h.crossOrigin);l.d.M(m,{crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&l.d.M(m)},St.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var g=h.as,y=p(g,h.crossOrigin);l.d.L(m,g,{crossOrigin:y,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},St.preloadModule=function(m,h){if(typeof m=="string")if(h){var g=p(h.as,h.crossOrigin);l.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else l.d.m(m)},St.requestFormReset=function(m){l.d.r(m)},St.unstable_batchedUpdates=function(m,h){return m(h)},St.useFormState=function(m,h,g){return c.H.useFormState(m,h,g)},St.useFormStatus=function(){return c.H.useHostTransitionStatus()},St.version="19.2.4",St}var fg;function tb(){if(fg)return jc.exports;fg=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(i){console.error(i)}}return t(),jc.exports=kk(),jc.exports}var pg;function wk(){if(pg)return Vr;pg=1;var t=Sk(),i=Td(),r=tb();function l(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function c(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(u(e)!==e)throw Error(l(188))}function h(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(l(188));return n!==e?null:e}for(var a=e,s=n;;){var d=a.return;if(d===null)break;var f=d.alternate;if(f===null){if(s=d.return,s!==null){a=s;continue}break}if(d.child===f.child){for(f=d.child;f;){if(f===a)return m(d),e;if(f===s)return m(d),n;f=f.sibling}throw Error(l(188))}if(a.return!==s.return)a=d,s=f;else{for(var v=!1,k=d.child;k;){if(k===a){v=!0,a=d,s=f;break}if(k===s){v=!0,s=d,a=f;break}k=k.sibling}if(!v){for(k=f.child;k;){if(k===a){v=!0,a=f,s=d;break}if(k===s){v=!0,s=f,a=d;break}k=k.sibling}if(!v)throw Error(l(189))}}if(a.alternate!==s)throw Error(l(190))}if(a.tag!==3)throw Error(l(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var y=Object.assign,S=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),I=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),de=Symbol.for("react.activity"),R=Symbol.for("react.memo_cache_sentinel"),ee=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=ee&&e[ee]||e["@@iterator"],typeof e=="function"?e:null)}var re=Symbol.for("react.client.reference");function ae(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===re?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case N:return"Fragment";case E:return"Profiler";case D:return"StrictMode";case te:return"Suspense";case _:return"SuspenseList";case de:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case I:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case K:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Q:return n=e.displayName||null,n!==null?n:ae(e.type)||"Memo";case le:n=e._payload,e=e._init;try{return ae(e(n))}catch{}}return null}var Z=Array.isArray,B=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},be=[],j=-1;function C(e){return{current:e}}function H(e){0>j||(e.current=be[j],be[j]=null,j--)}function w(e,n){j++,be[j]=e.current,e.current=n}var ie=C(null),pe=C(null),ce=C(null),ke=C(null);function Ue(e,n){switch(w(ce,n),w(pe,e),w(ie,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Eh(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Eh(n),e=Oh(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}H(ie),w(ie,e)}function Me(){H(ie),H(pe),H(ce)}function Ot(e){e.memoizedState!==null&&w(ke,e);var n=ie.current,a=Oh(n,e.type);n!==a&&(w(pe,e),w(ie,a))}function cn(e){pe.current===e&&(H(ie),H(pe)),ke.current===e&&(H(ke),Ur._currentValue=se)}var $i,fl;function An(e){if($i===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);$i=n&&n[1]||"",fl=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$i+e+fl}var Ya=!1;function Qa(e,n){if(!e||Ya)return"";Ya=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(q){var U=q}Reflect.construct(e,[],Y)}else{try{Y.call()}catch(q){U=q}e.call(Y.prototype)}}else{try{throw Error()}catch(q){U=q}(Y=e())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(q){if(q&&U&&typeof q.stack=="string")return[q.stack,U.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var d=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");d&&d.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],k=f[1];if(v&&k){var T=v.split(`
`),z=k.split(`
`);for(d=s=0;s<T.length&&!T[s].includes("DetermineComponentFrameRoot");)s++;for(;d<z.length&&!z[d].includes("DetermineComponentFrameRoot");)d++;if(s===T.length||d===z.length)for(s=T.length-1,d=z.length-1;1<=s&&0<=d&&T[s]!==z[d];)d--;for(;1<=s&&0<=d;s--,d--)if(T[s]!==z[d]){if(s!==1||d!==1)do if(s--,d--,0>d||T[s]!==z[d]){var F=`
`+T[s].replace(" at new "," at ");return e.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",e.displayName)),F}while(1<=s&&0<=d);break}}}finally{Ya=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?An(a):""}function pl(e,n){switch(e.tag){case 26:case 27:case 5:return An(e.type);case 16:return An("Lazy");case 13:return e.child!==n&&n!==null?An("Suspense Fallback"):An("Suspense");case 19:return An("SuspenseList");case 0:case 15:return Qa(e.type,!1);case 11:return Qa(e.type.render,!1);case 1:return Qa(e.type,!0);case 31:return An("Activity");default:return""}}function ml(e){try{var n="",a=null;do n+=pl(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ka=Object.prototype.hasOwnProperty,Xa=t.unstable_scheduleCallback,Zi=t.unstable_cancelCallback,io=t.unstable_shouldYield,ro=t.unstable_requestPaint,jt=t.unstable_now,lo=t.unstable_getCurrentPriorityLevel,V=t.unstable_ImmediatePriority,ne=t.unstable_UserBlockingPriority,ge=t.unstable_NormalPriority,we=t.unstable_LowPriority,ze=t.unstable_IdlePriority,Pt=t.log,jn=t.unstable_setDisableYieldValue,Tt=null,ot=null;function Dt(e){if(typeof Pt=="function"&&jn(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(Tt,e)}catch{}}var Fe=Math.clz32?Math.clz32:tx,Gn=Math.log,dn=Math.LN2;function tx(e){return e>>>=0,e===0?32:31-(Gn(e)/dn|0)|0}var hl=256,gl=262144,yl=4194304;function wa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bl(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var d=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var k=s&134217727;return k!==0?(s=k&~f,s!==0?d=wa(s):(v&=k,v!==0?d=wa(v):a||(a=k&~e,a!==0&&(d=wa(a))))):(k=s&~f,k!==0?d=wa(k):v!==0?d=wa(v):a||(a=s&~e,a!==0&&(d=wa(a)))),d===0?0:n!==0&&n!==d&&(n&f)===0&&(f=d&-d,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:d}function Wi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function nx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uf(){var e=yl;return yl<<=1,(yl&62914560)===0&&(yl=4194304),e}function so(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ji(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ax(e,n,a,s,d,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var k=e.entanglements,T=e.expirationTimes,z=e.hiddenUpdates;for(a=v&~a;0<a;){var F=31-Fe(a),Y=1<<F;k[F]=0,T[F]=-1;var U=z[F];if(U!==null)for(z[F]=null,F=0;F<U.length;F++){var q=U[F];q!==null&&(q.lane&=-536870913)}a&=~Y}s!==0&&cf(e,s,0),f!==0&&d===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function cf(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Fe(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function df(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Fe(a),d=1<<s;d&n|e[s]&n&&(e[s]|=n),a&=~d}}function ff(e,n){var a=n&-n;return a=(a&42)!==0?1:oo(a),(a&(e.suspendedLanes|n))!==0?0:a}function oo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function uo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function pf(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:Wh(e.type))}function mf(e,n){var a=X.p;try{return X.p=e,n()}finally{X.p=a}}var Yn=Math.random().toString(36).slice(2),mt="__reactFiber$"+Yn,Nt="__reactProps$"+Yn,$a="__reactContainer$"+Yn,co="__reactEvents$"+Yn,ix="__reactListeners$"+Yn,rx="__reactHandles$"+Yn,hf="__reactResources$"+Yn,er="__reactMarker$"+Yn;function fo(e){delete e[mt],delete e[Nt],delete e[co],delete e[ix],delete e[rx]}function Za(e){var n=e[mt];if(n)return n;for(var a=e.parentNode;a;){if(n=a[$a]||a[mt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Rh(e);e!==null;){if(a=e[mt])return a;e=Rh(e)}return n}e=a,a=e.parentNode}return null}function Wa(e){if(e=e[mt]||e[$a]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function tr(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(l(33))}function Ja(e){var n=e[hf];return n||(n=e[hf]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function dt(e){e[er]=!0}var gf=new Set,yf={};function Aa(e,n){ei(e,n),ei(e+"Capture",n)}function ei(e,n){for(yf[e]=n,e=0;e<n.length;e++)gf.add(n[e])}var lx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bf={},vf={};function sx(e){return Ka.call(vf,e)?!0:Ka.call(bf,e)?!1:lx.test(e)?vf[e]=!0:(bf[e]=!0,!1)}function vl(e,n,a){if(sx(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function xl(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Tn(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xf(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ox(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var d=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return d.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function po(e){if(!e._valueTracker){var n=xf(e)?"checked":"value";e._valueTracker=ox(e,n,""+e[n])}}function Sf(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=xf(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function Sl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ux=/[\n"\\]/g;function Zt(e){return e.replace(ux,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function mo(e,n,a,s,d,f,v,k){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+$t(n)):e.value!==""+$t(n)&&(e.value=""+$t(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?ho(e,v,$t(n)):a!=null?ho(e,v,$t(a)):s!=null&&e.removeAttribute("value"),d==null&&f!=null&&(e.defaultChecked=!!f),d!=null&&(e.checked=d&&typeof d!="function"&&typeof d!="symbol"),k!=null&&typeof k!="function"&&typeof k!="symbol"&&typeof k!="boolean"?e.name=""+$t(k):e.removeAttribute("name")}function kf(e,n,a,s,d,f,v,k){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){po(e);return}a=a!=null?""+$t(a):"",n=n!=null?""+$t(n):a,k||n===e.value||(e.value=n),e.defaultValue=n}s=s??d,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=k?e.checked:!!s,e.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),po(e)}function ho(e,n,a){n==="number"&&Sl(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function ti(e,n,a,s){if(e=e.options,n){n={};for(var d=0;d<a.length;d++)n["$"+a[d]]=!0;for(a=0;a<e.length;a++)d=n.hasOwnProperty("$"+e[a].value),e[a].selected!==d&&(e[a].selected=d),d&&s&&(e[a].defaultSelected=!0)}else{for(a=""+$t(a),n=null,d=0;d<e.length;d++){if(e[d].value===a){e[d].selected=!0,s&&(e[d].defaultSelected=!0);return}n!==null||e[d].disabled||(n=e[d])}n!==null&&(n.selected=!0)}}function wf(e,n,a){if(n!=null&&(n=""+$t(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+$t(a):""}function Af(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(l(92));if(Z(s)){if(1<s.length)throw Error(l(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=$t(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),po(e)}function ni(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var cx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jf(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||cx.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Tf(e,n,a){if(n!=null&&typeof n!="object")throw Error(l(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var d in n)s=n[d],n.hasOwnProperty(d)&&a[d]!==s&&jf(e,d,s)}else for(var f in n)n.hasOwnProperty(f)&&jf(e,f,n[f])}function go(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(e){return fx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Cn(){}var yo=null;function bo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ai=null,ii=null;function Cf(e){var n=Wa(e);if(n&&(e=n.stateNode)){var a=e[Nt]||null;e:switch(e=n.stateNode,n.type){case"input":if(mo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Zt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var d=s[Nt]||null;if(!d)throw Error(l(90));mo(s,d.value,d.defaultValue,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&Sf(s)}break e;case"textarea":wf(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ti(e,!!a.multiple,n,!1)}}}var vo=!1;function Ef(e,n,a){if(vo)return e(n,a);vo=!0;try{var s=e(n);return s}finally{if(vo=!1,(ai!==null||ii!==null)&&(us(),ai&&(n=ai,e=ii,ii=ai=null,Cf(n),e)))for(n=0;n<e.length;n++)Cf(e[n])}}function nr(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Nt]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(l(231,n,typeof a));return a}var En=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xo=!1;if(En)try{var ar={};Object.defineProperty(ar,"passive",{get:function(){xo=!0}}),window.addEventListener("test",ar,ar),window.removeEventListener("test",ar,ar)}catch{xo=!1}var Qn=null,So=null,wl=null;function Of(){if(wl)return wl;var e,n=So,a=n.length,s,d="value"in Qn?Qn.value:Qn.textContent,f=d.length;for(e=0;e<a&&n[e]===d[e];e++);var v=a-e;for(s=1;s<=v&&n[a-s]===d[f-s];s++);return wl=d.slice(e,1<s?1-s:void 0)}function Al(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function jl(){return!0}function Df(){return!1}function _t(e){function n(a,s,d,f,v){this._reactName=a,this._targetInst=d,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var k in e)e.hasOwnProperty(k)&&(a=e[k],this[k]=a?a(f):f[k]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jl:Df,this.isPropagationStopped=Df,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tl=_t(ja),ir=y({},ja,{view:0,detail:0}),px=_t(ir),ko,wo,rr,Cl=y({},ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==rr&&(rr&&e.type==="mousemove"?(ko=e.screenX-rr.screenX,wo=e.screenY-rr.screenY):wo=ko=0,rr=e),ko)},movementY:function(e){return"movementY"in e?e.movementY:wo}}),Nf=_t(Cl),mx=y({},Cl,{dataTransfer:0}),hx=_t(mx),gx=y({},ir,{relatedTarget:0}),Ao=_t(gx),yx=y({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),bx=_t(yx),vx=y({},ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xx=_t(vx),Sx=y({},ja,{data:0}),_f=_t(Sx),kx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ax={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ax[e])?!!n[e]:!1}function jo(){return jx}var Tx=y({},ir,{key:function(e){if(e.key){var n=kx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Al(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jo,charCode:function(e){return e.type==="keypress"?Al(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Al(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Cx=_t(Tx),Ex=y({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lf=_t(Ex),Ox=y({},ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jo}),Dx=_t(Ox),Nx=y({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),_x=_t(Nx),Lx=y({},Cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mx=_t(Lx),zx=y({},ja,{newState:0,oldState:0}),Rx=_t(zx),Bx=[9,13,27,32],To=En&&"CompositionEvent"in window,lr=null;En&&"documentMode"in document&&(lr=document.documentMode);var Ix=En&&"TextEvent"in window&&!lr,Mf=En&&(!To||lr&&8<lr&&11>=lr),zf=" ",Rf=!1;function Bf(e,n){switch(e){case"keyup":return Bx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function If(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ri=!1;function Ux(e,n){switch(e){case"compositionend":return If(n);case"keypress":return n.which!==32?null:(Rf=!0,zf);case"textInput":return e=n.data,e===zf&&Rf?null:e;default:return null}}function Px(e,n){if(ri)return e==="compositionend"||!To&&Bf(e,n)?(e=Of(),wl=So=Qn=null,ri=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mf&&n.locale!=="ko"?null:n.data;default:return null}}var qx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Uf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!qx[e.type]:n==="textarea"}function Pf(e,n,a,s){ai?ii?ii.push(s):ii=[s]:ai=s,n=gs(n,"onChange"),0<n.length&&(a=new Tl("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var sr=null,or=null;function Hx(e){kh(e,0)}function El(e){var n=tr(e);if(Sf(n))return e}function qf(e,n){if(e==="change")return n}var Hf=!1;if(En){var Co;if(En){var Eo="oninput"in document;if(!Eo){var Ff=document.createElement("div");Ff.setAttribute("oninput","return;"),Eo=typeof Ff.oninput=="function"}Co=Eo}else Co=!1;Hf=Co&&(!document.documentMode||9<document.documentMode)}function Vf(){sr&&(sr.detachEvent("onpropertychange",Gf),or=sr=null)}function Gf(e){if(e.propertyName==="value"&&El(or)){var n=[];Pf(n,or,e,bo(e)),Ef(Hx,n)}}function Fx(e,n,a){e==="focusin"?(Vf(),sr=n,or=a,sr.attachEvent("onpropertychange",Gf)):e==="focusout"&&Vf()}function Vx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return El(or)}function Gx(e,n){if(e==="click")return El(n)}function Yx(e,n){if(e==="input"||e==="change")return El(n)}function Qx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var qt=typeof Object.is=="function"?Object.is:Qx;function ur(e,n){if(qt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var d=a[s];if(!Ka.call(n,d)||!qt(e[d],n[d]))return!1}return!0}function Yf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qf(e,n){var a=Yf(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Yf(a)}}function Kf(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Kf(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Xf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Sl(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Sl(e.document)}return n}function Oo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Kx=En&&"documentMode"in document&&11>=document.documentMode,li=null,Do=null,cr=null,No=!1;function $f(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;No||li==null||li!==Sl(s)||(s=li,"selectionStart"in s&&Oo(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),cr&&ur(cr,s)||(cr=s,s=gs(Do,"onSelect"),0<s.length&&(n=new Tl("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=li)))}function Ta(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var si={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionrun:Ta("Transition","TransitionRun"),transitionstart:Ta("Transition","TransitionStart"),transitioncancel:Ta("Transition","TransitionCancel"),transitionend:Ta("Transition","TransitionEnd")},_o={},Zf={};En&&(Zf=document.createElement("div").style,"AnimationEvent"in window||(delete si.animationend.animation,delete si.animationiteration.animation,delete si.animationstart.animation),"TransitionEvent"in window||delete si.transitionend.transition);function Ca(e){if(_o[e])return _o[e];if(!si[e])return e;var n=si[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zf)return _o[e]=n[a];return e}var Wf=Ca("animationend"),Jf=Ca("animationiteration"),ep=Ca("animationstart"),Xx=Ca("transitionrun"),$x=Ca("transitionstart"),Zx=Ca("transitioncancel"),tp=Ca("transitionend"),np=new Map,Lo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lo.push("scrollEnd");function fn(e,n){np.set(e,n),Aa(n,[e])}var Ol=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Wt=[],oi=0,Mo=0;function Dl(){for(var e=oi,n=Mo=oi=0;n<e;){var a=Wt[n];Wt[n++]=null;var s=Wt[n];Wt[n++]=null;var d=Wt[n];Wt[n++]=null;var f=Wt[n];if(Wt[n++]=null,s!==null&&d!==null){var v=s.pending;v===null?d.next=d:(d.next=v.next,v.next=d),s.pending=d}f!==0&&ap(a,d,f)}}function Nl(e,n,a,s){Wt[oi++]=e,Wt[oi++]=n,Wt[oi++]=a,Wt[oi++]=s,Mo|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function zo(e,n,a,s){return Nl(e,n,a,s),_l(e)}function Ea(e,n){return Nl(e,null,null,n),_l(e)}function ap(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var d=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(d=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,d&&n!==null&&(d=31-Fe(a),e=f.hiddenUpdates,s=e[d],s===null?e[d]=[n]:s.push(n),n.lane=a|536870912),f):null}function _l(e){if(50<_r)throw _r=0,Vu=null,Error(l(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ui={};function Wx(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(e,n,a,s){return new Wx(e,n,a,s)}function Ro(e){return e=e.prototype,!(!e||!e.isReactComponent)}function On(e,n){var a=e.alternate;return a===null?(a=Ht(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function ip(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ll(e,n,a,s,d,f){var v=0;if(s=e,typeof e=="function")Ro(e)&&(v=1);else if(typeof e=="string")v=ak(e,a,ie.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case de:return e=Ht(31,a,n,d),e.elementType=de,e.lanes=f,e;case N:return Oa(a.children,d,f,n);case D:v=8,d|=24;break;case E:return e=Ht(12,a,n,d|2),e.elementType=E,e.lanes=f,e;case te:return e=Ht(13,a,n,d),e.elementType=te,e.lanes=f,e;case _:return e=Ht(19,a,n,d),e.elementType=_,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case I:v=10;break e;case P:v=9;break e;case K:v=11;break e;case Q:v=14;break e;case le:v=16,s=null;break e}v=29,a=Error(l(130,e===null?"null":typeof e,"")),s=null}return n=Ht(v,a,n,d),n.elementType=e,n.type=s,n.lanes=f,n}function Oa(e,n,a,s){return e=Ht(7,e,s,n),e.lanes=a,e}function Bo(e,n,a){return e=Ht(6,e,null,n),e.lanes=a,e}function rp(e){var n=Ht(18,null,null,0);return n.stateNode=e,n}function Io(e,n,a){return n=Ht(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var lp=new WeakMap;function Jt(e,n){if(typeof e=="object"&&e!==null){var a=lp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:ml(n)},lp.set(e,n),n)}return{value:e,source:n,stack:ml(n)}}var ci=[],di=0,Ml=null,dr=0,en=[],tn=0,Kn=null,yn=1,bn="";function Dn(e,n){ci[di++]=dr,ci[di++]=Ml,Ml=e,dr=n}function sp(e,n,a){en[tn++]=yn,en[tn++]=bn,en[tn++]=Kn,Kn=e;var s=yn;e=bn;var d=32-Fe(s)-1;s&=~(1<<d),a+=1;var f=32-Fe(n)+d;if(30<f){var v=d-d%5;f=(s&(1<<v)-1).toString(32),s>>=v,d-=v,yn=1<<32-Fe(n)+d|a<<d|s,bn=f+e}else yn=1<<f|a<<d|s,bn=e}function Uo(e){e.return!==null&&(Dn(e,1),sp(e,1,0))}function Po(e){for(;e===Ml;)Ml=ci[--di],ci[di]=null,dr=ci[--di],ci[di]=null;for(;e===Kn;)Kn=en[--tn],en[tn]=null,bn=en[--tn],en[tn]=null,yn=en[--tn],en[tn]=null}function op(e,n){en[tn++]=yn,en[tn++]=bn,en[tn++]=Kn,yn=n.id,bn=n.overflow,Kn=e}var ht=null,Qe=null,Oe=!1,Xn=null,nn=!1,qo=Error(l(519));function $n(e){var n=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fr(Jt(n,e)),qo}function up(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[mt]=e,n[Nt]=s,a){case"dialog":je("cancel",n),je("close",n);break;case"iframe":case"object":case"embed":je("load",n);break;case"video":case"audio":for(a=0;a<Mr.length;a++)je(Mr[a],n);break;case"source":je("error",n);break;case"img":case"image":case"link":je("error",n),je("load",n);break;case"details":je("toggle",n);break;case"input":je("invalid",n),kf(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":je("invalid",n);break;case"textarea":je("invalid",n),Af(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Th(n.textContent,a)?(s.popover!=null&&(je("beforetoggle",n),je("toggle",n)),s.onScroll!=null&&je("scroll",n),s.onScrollEnd!=null&&je("scrollend",n),s.onClick!=null&&(n.onclick=Cn),n=!0):n=!1,n||$n(e,!0)}function cp(e){for(ht=e.return;ht;)switch(ht.tag){case 5:case 31:case 13:nn=!1;return;case 27:case 3:nn=!0;return;default:ht=ht.return}}function fi(e){if(e!==ht)return!1;if(!Oe)return cp(e),Oe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||rc(e.type,e.memoizedProps)),a=!a),a&&Qe&&$n(e),cp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Qe=zh(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Qe=zh(e)}else n===27?(n=Qe,ca(e.type)?(e=cc,cc=null,Qe=e):Qe=n):Qe=ht?rn(e.stateNode.nextSibling):null;return!0}function Da(){Qe=ht=null,Oe=!1}function Ho(){var e=Xn;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),Xn=null),e}function fr(e){Xn===null?Xn=[e]:Xn.push(e)}var Fo=C(null),Na=null,Nn=null;function Zn(e,n,a){w(Fo,n._currentValue),n._currentValue=a}function _n(e){e._currentValue=Fo.current,H(Fo)}function Vo(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function Go(e,n,a,s){var d=e.child;for(d!==null&&(d.return=e);d!==null;){var f=d.dependencies;if(f!==null){var v=d.child;f=f.firstContext;e:for(;f!==null;){var k=f;f=d;for(var T=0;T<n.length;T++)if(k.context===n[T]){f.lanes|=a,k=f.alternate,k!==null&&(k.lanes|=a),Vo(f.return,a,e),s||(v=null);break e}f=k.next}}else if(d.tag===18){if(v=d.return,v===null)throw Error(l(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Vo(v,a,e),v=null}else v=d.child;if(v!==null)v.return=d;else for(v=d;v!==null;){if(v===e){v=null;break}if(d=v.sibling,d!==null){d.return=v.return,v=d;break}v=v.return}d=v}}function pi(e,n,a,s){e=null;for(var d=n,f=!1;d!==null;){if(!f){if((d.flags&524288)!==0)f=!0;else if((d.flags&262144)!==0)break}if(d.tag===10){var v=d.alternate;if(v===null)throw Error(l(387));if(v=v.memoizedProps,v!==null){var k=d.type;qt(d.pendingProps.value,v.value)||(e!==null?e.push(k):e=[k])}}else if(d===ke.current){if(v=d.alternate,v===null)throw Error(l(387));v.memoizedState.memoizedState!==d.memoizedState.memoizedState&&(e!==null?e.push(Ur):e=[Ur])}d=d.return}e!==null&&Go(n,e,a,s),n.flags|=262144}function zl(e){for(e=e.firstContext;e!==null;){if(!qt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _a(e){Na=e,Nn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gt(e){return dp(Na,e)}function Rl(e,n){return Na===null&&_a(e),dp(e,n)}function dp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Nn===null){if(e===null)throw Error(l(308));Nn=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Nn=Nn.next=n;return a}var Jx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},eS=t.unstable_scheduleCallback,tS=t.unstable_NormalPriority,at={$$typeof:I,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yo(){return{controller:new Jx,data:new Map,refCount:0}}function pr(e){e.refCount--,e.refCount===0&&eS(tS,function(){e.controller.abort()})}var mr=null,Qo=0,mi=0,hi=null;function nS(e,n){if(mr===null){var a=mr=[];Qo=0,mi=$u(),hi={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Qo++,n.then(fp,fp),n}function fp(){if(--Qo===0&&mr!==null){hi!==null&&(hi.status="fulfilled");var e=mr;mr=null,mi=0,hi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function aS(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(d){a.push(d)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var d=0;d<a.length;d++)(0,a[d])(n)},function(d){for(s.status="rejected",s.reason=d,d=0;d<a.length;d++)(0,a[d])(void 0)}),s}var pp=B.S;B.S=function(e,n){$m=jt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&nS(e,n),pp!==null&&pp(e,n)};var La=C(null);function Ko(){var e=La.current;return e!==null?e:Ve.pooledCache}function Bl(e,n){n===null?w(La,La.current):w(La,n.pool)}function mp(){var e=Ko();return e===null?null:{parent:at._currentValue,pool:e}}var gi=Error(l(460)),Xo=Error(l(474)),Il=Error(l(542)),Ul={then:function(){}};function hp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function gp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Cn,Cn),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,bp(e),e;default:if(typeof n.status=="string")n.then(Cn,Cn);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(l(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var d=n;d.status="fulfilled",d.value=s}},function(s){if(n.status==="pending"){var d=n;d.status="rejected",d.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,bp(e),e}throw za=n,gi}}function Ma(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(za=a,gi):a}}var za=null;function yp(){if(za===null)throw Error(l(459));var e=za;return za=null,e}function bp(e){if(e===gi||e===Il)throw Error(l(483))}var yi=null,hr=0;function Pl(e){var n=hr;return hr+=1,yi===null&&(yi=[]),gp(yi,e,n)}function gr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function ql(e,n){throw n.$$typeof===S?Error(l(525)):(e=Object.prototype.toString.call(n),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function vp(e){function n(L,O){if(e){var M=L.deletions;M===null?(L.deletions=[O],L.flags|=16):M.push(O)}}function a(L,O){if(!e)return null;for(;O!==null;)n(L,O),O=O.sibling;return null}function s(L){for(var O=new Map;L!==null;)L.key!==null?O.set(L.key,L):O.set(L.index,L),L=L.sibling;return O}function d(L,O){return L=On(L,O),L.index=0,L.sibling=null,L}function f(L,O,M){return L.index=M,e?(M=L.alternate,M!==null?(M=M.index,M<O?(L.flags|=67108866,O):M):(L.flags|=67108866,O)):(L.flags|=1048576,O)}function v(L){return e&&L.alternate===null&&(L.flags|=67108866),L}function k(L,O,M,G){return O===null||O.tag!==6?(O=Bo(M,L.mode,G),O.return=L,O):(O=d(O,M),O.return=L,O)}function T(L,O,M,G){var fe=M.type;return fe===N?F(L,O,M.props.children,G,M.key):O!==null&&(O.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===le&&Ma(fe)===O.type)?(O=d(O,M.props),gr(O,M),O.return=L,O):(O=Ll(M.type,M.key,M.props,null,L.mode,G),gr(O,M),O.return=L,O)}function z(L,O,M,G){return O===null||O.tag!==4||O.stateNode.containerInfo!==M.containerInfo||O.stateNode.implementation!==M.implementation?(O=Io(M,L.mode,G),O.return=L,O):(O=d(O,M.children||[]),O.return=L,O)}function F(L,O,M,G,fe){return O===null||O.tag!==7?(O=Oa(M,L.mode,G,fe),O.return=L,O):(O=d(O,M),O.return=L,O)}function Y(L,O,M){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return O=Bo(""+O,L.mode,M),O.return=L,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case x:return M=Ll(O.type,O.key,O.props,null,L.mode,M),gr(M,O),M.return=L,M;case A:return O=Io(O,L.mode,M),O.return=L,O;case le:return O=Ma(O),Y(L,O,M)}if(Z(O)||J(O))return O=Oa(O,L.mode,M,null),O.return=L,O;if(typeof O.then=="function")return Y(L,Pl(O),M);if(O.$$typeof===I)return Y(L,Rl(L,O),M);ql(L,O)}return null}function U(L,O,M,G){var fe=O!==null?O.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return fe!==null?null:k(L,O,""+M,G);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case x:return M.key===fe?T(L,O,M,G):null;case A:return M.key===fe?z(L,O,M,G):null;case le:return M=Ma(M),U(L,O,M,G)}if(Z(M)||J(M))return fe!==null?null:F(L,O,M,G,null);if(typeof M.then=="function")return U(L,O,Pl(M),G);if(M.$$typeof===I)return U(L,O,Rl(L,M),G);ql(L,M)}return null}function q(L,O,M,G,fe){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return L=L.get(M)||null,k(O,L,""+G,fe);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case x:return L=L.get(G.key===null?M:G.key)||null,T(O,L,G,fe);case A:return L=L.get(G.key===null?M:G.key)||null,z(O,L,G,fe);case le:return G=Ma(G),q(L,O,M,G,fe)}if(Z(G)||J(G))return L=L.get(M)||null,F(O,L,G,fe,null);if(typeof G.then=="function")return q(L,O,M,Pl(G),fe);if(G.$$typeof===I)return q(L,O,M,Rl(O,G),fe);ql(O,G)}return null}function oe(L,O,M,G){for(var fe=null,Ne=null,ue=O,xe=O=0,Ee=null;ue!==null&&xe<M.length;xe++){ue.index>xe?(Ee=ue,ue=null):Ee=ue.sibling;var _e=U(L,ue,M[xe],G);if(_e===null){ue===null&&(ue=Ee);break}e&&ue&&_e.alternate===null&&n(L,ue),O=f(_e,O,xe),Ne===null?fe=_e:Ne.sibling=_e,Ne=_e,ue=Ee}if(xe===M.length)return a(L,ue),Oe&&Dn(L,xe),fe;if(ue===null){for(;xe<M.length;xe++)ue=Y(L,M[xe],G),ue!==null&&(O=f(ue,O,xe),Ne===null?fe=ue:Ne.sibling=ue,Ne=ue);return Oe&&Dn(L,xe),fe}for(ue=s(ue);xe<M.length;xe++)Ee=q(ue,L,xe,M[xe],G),Ee!==null&&(e&&Ee.alternate!==null&&ue.delete(Ee.key===null?xe:Ee.key),O=f(Ee,O,xe),Ne===null?fe=Ee:Ne.sibling=Ee,Ne=Ee);return e&&ue.forEach(function(ha){return n(L,ha)}),Oe&&Dn(L,xe),fe}function he(L,O,M,G){if(M==null)throw Error(l(151));for(var fe=null,Ne=null,ue=O,xe=O=0,Ee=null,_e=M.next();ue!==null&&!_e.done;xe++,_e=M.next()){ue.index>xe?(Ee=ue,ue=null):Ee=ue.sibling;var ha=U(L,ue,_e.value,G);if(ha===null){ue===null&&(ue=Ee);break}e&&ue&&ha.alternate===null&&n(L,ue),O=f(ha,O,xe),Ne===null?fe=ha:Ne.sibling=ha,Ne=ha,ue=Ee}if(_e.done)return a(L,ue),Oe&&Dn(L,xe),fe;if(ue===null){for(;!_e.done;xe++,_e=M.next())_e=Y(L,_e.value,G),_e!==null&&(O=f(_e,O,xe),Ne===null?fe=_e:Ne.sibling=_e,Ne=_e);return Oe&&Dn(L,xe),fe}for(ue=s(ue);!_e.done;xe++,_e=M.next())_e=q(ue,L,xe,_e.value,G),_e!==null&&(e&&_e.alternate!==null&&ue.delete(_e.key===null?xe:_e.key),O=f(_e,O,xe),Ne===null?fe=_e:Ne.sibling=_e,Ne=_e);return e&&ue.forEach(function(mk){return n(L,mk)}),Oe&&Dn(L,xe),fe}function He(L,O,M,G){if(typeof M=="object"&&M!==null&&M.type===N&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case x:e:{for(var fe=M.key;O!==null;){if(O.key===fe){if(fe=M.type,fe===N){if(O.tag===7){a(L,O.sibling),G=d(O,M.props.children),G.return=L,L=G;break e}}else if(O.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===le&&Ma(fe)===O.type){a(L,O.sibling),G=d(O,M.props),gr(G,M),G.return=L,L=G;break e}a(L,O);break}else n(L,O);O=O.sibling}M.type===N?(G=Oa(M.props.children,L.mode,G,M.key),G.return=L,L=G):(G=Ll(M.type,M.key,M.props,null,L.mode,G),gr(G,M),G.return=L,L=G)}return v(L);case A:e:{for(fe=M.key;O!==null;){if(O.key===fe)if(O.tag===4&&O.stateNode.containerInfo===M.containerInfo&&O.stateNode.implementation===M.implementation){a(L,O.sibling),G=d(O,M.children||[]),G.return=L,L=G;break e}else{a(L,O);break}else n(L,O);O=O.sibling}G=Io(M,L.mode,G),G.return=L,L=G}return v(L);case le:return M=Ma(M),He(L,O,M,G)}if(Z(M))return oe(L,O,M,G);if(J(M)){if(fe=J(M),typeof fe!="function")throw Error(l(150));return M=fe.call(M),he(L,O,M,G)}if(typeof M.then=="function")return He(L,O,Pl(M),G);if(M.$$typeof===I)return He(L,O,Rl(L,M),G);ql(L,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,O!==null&&O.tag===6?(a(L,O.sibling),G=d(O,M),G.return=L,L=G):(a(L,O),G=Bo(M,L.mode,G),G.return=L,L=G),v(L)):a(L,O)}return function(L,O,M,G){try{hr=0;var fe=He(L,O,M,G);return yi=null,fe}catch(ue){if(ue===gi||ue===Il)throw ue;var Ne=Ht(29,ue,null,L.mode);return Ne.lanes=G,Ne.return=L,Ne}}}var Ra=vp(!0),xp=vp(!1),Wn=!1;function $o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zo(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Jn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ea(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var d=s.pending;return d===null?n.next=n:(n.next=d.next,d.next=n),s.pending=n,n=_l(e),ap(e,null,a),n}return Nl(e,s,n,a),_l(e)}function yr(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,df(e,a)}}function Wo(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var d=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?d=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?d=f=n:f=f.next=n}else d=f=n;a={baseState:s.baseState,firstBaseUpdate:d,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Jo=!1;function br(){if(Jo){var e=hi;if(e!==null)throw e}}function vr(e,n,a,s){Jo=!1;var d=e.updateQueue;Wn=!1;var f=d.firstBaseUpdate,v=d.lastBaseUpdate,k=d.shared.pending;if(k!==null){d.shared.pending=null;var T=k,z=T.next;T.next=null,v===null?f=z:v.next=z,v=T;var F=e.alternate;F!==null&&(F=F.updateQueue,k=F.lastBaseUpdate,k!==v&&(k===null?F.firstBaseUpdate=z:k.next=z,F.lastBaseUpdate=T))}if(f!==null){var Y=d.baseState;v=0,F=z=T=null,k=f;do{var U=k.lane&-536870913,q=U!==k.lane;if(q?(Ce&U)===U:(s&U)===U){U!==0&&U===mi&&(Jo=!0),F!==null&&(F=F.next={lane:0,tag:k.tag,payload:k.payload,callback:null,next:null});e:{var oe=e,he=k;U=n;var He=a;switch(he.tag){case 1:if(oe=he.payload,typeof oe=="function"){Y=oe.call(He,Y,U);break e}Y=oe;break e;case 3:oe.flags=oe.flags&-65537|128;case 0:if(oe=he.payload,U=typeof oe=="function"?oe.call(He,Y,U):oe,U==null)break e;Y=y({},Y,U);break e;case 2:Wn=!0}}U=k.callback,U!==null&&(e.flags|=64,q&&(e.flags|=8192),q=d.callbacks,q===null?d.callbacks=[U]:q.push(U))}else q={lane:U,tag:k.tag,payload:k.payload,callback:k.callback,next:null},F===null?(z=F=q,T=Y):F=F.next=q,v|=U;if(k=k.next,k===null){if(k=d.shared.pending,k===null)break;q=k,k=q.next,q.next=null,d.lastBaseUpdate=q,d.shared.pending=null}}while(!0);F===null&&(T=Y),d.baseState=T,d.firstBaseUpdate=z,d.lastBaseUpdate=F,f===null&&(d.shared.lanes=0),ra|=v,e.lanes=v,e.memoizedState=Y}}function Sp(e,n){if(typeof e!="function")throw Error(l(191,e));e.call(n)}function kp(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Sp(a[e],n)}var bi=C(null),Hl=C(0);function wp(e,n){e=qn,w(Hl,e),w(bi,n),qn=e|n.baseLanes}function eu(){w(Hl,qn),w(bi,bi.current)}function tu(){qn=Hl.current,H(bi),H(Hl)}var Ft=C(null),an=null;function ta(e){var n=e.alternate;w(et,et.current&1),w(Ft,e),an===null&&(n===null||bi.current!==null||n.memoizedState!==null)&&(an=e)}function nu(e){w(et,et.current),w(Ft,e),an===null&&(an=e)}function Ap(e){e.tag===22?(w(et,et.current),w(Ft,e),an===null&&(an=e)):na()}function na(){w(et,et.current),w(Ft,Ft.current)}function Vt(e){H(Ft),an===e&&(an=null),H(et)}var et=C(0);function Fl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||oc(a)||uc(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ln=0,ve=null,Pe=null,it=null,Vl=!1,vi=!1,Ba=!1,Gl=0,xr=0,xi=null,iS=0;function We(){throw Error(l(321))}function au(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!qt(e[a],n[a]))return!1;return!0}function iu(e,n,a,s,d,f){return Ln=f,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?sm:vu,Ba=!1,f=a(s,d),Ba=!1,vi&&(f=Tp(n,a,s,d)),jp(e),f}function jp(e){B.H=wr;var n=Pe!==null&&Pe.next!==null;if(Ln=0,it=Pe=ve=null,Vl=!1,xr=0,xi=null,n)throw Error(l(300));e===null||rt||(e=e.dependencies,e!==null&&zl(e)&&(rt=!0))}function Tp(e,n,a,s){ve=e;var d=0;do{if(vi&&(xi=null),xr=0,vi=!1,25<=d)throw Error(l(301));if(d+=1,it=Pe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=om,f=n(a,s)}while(vi);return f}function rS(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?Sr(n):n,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(ve.flags|=1024),n}function ru(){var e=Gl!==0;return Gl=0,e}function lu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function su(e){if(Vl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Vl=!1}Ln=0,it=Pe=ve=null,vi=!1,xr=Gl=0,xi=null}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return it===null?ve.memoizedState=it=e:it=it.next=e,it}function tt(){if(Pe===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var n=it===null?ve.memoizedState:it.next;if(n!==null)it=n,Pe=e;else{if(e===null)throw ve.alternate===null?Error(l(467)):Error(l(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},it===null?ve.memoizedState=it=e:it=it.next=e}return it}function Yl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sr(e){var n=xr;return xr+=1,xi===null&&(xi=[]),e=gp(xi,e,n),n=ve,(it===null?n.memoizedState:it.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?sm:vu),e}function Ql(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sr(e);if(e.$$typeof===I)return gt(e)}throw Error(l(438,String(e)))}function ou(e){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ve.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(d){return d.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Yl(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=R;return n.index++,a}function Mn(e,n){return typeof n=="function"?n(e):n}function Kl(e){var n=tt();return uu(n,Pe,e)}function uu(e,n,a){var s=e.queue;if(s===null)throw Error(l(311));s.lastRenderedReducer=a;var d=e.baseQueue,f=s.pending;if(f!==null){if(d!==null){var v=d.next;d.next=f.next,f.next=v}n.baseQueue=d=f,s.pending=null}if(f=e.baseState,d===null)e.memoizedState=f;else{n=d.next;var k=v=null,T=null,z=n,F=!1;do{var Y=z.lane&-536870913;if(Y!==z.lane?(Ce&Y)===Y:(Ln&Y)===Y){var U=z.revertLane;if(U===0)T!==null&&(T=T.next={lane:0,revertLane:0,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),Y===mi&&(F=!0);else if((Ln&U)===U){z=z.next,U===mi&&(F=!0);continue}else Y={lane:0,revertLane:z.revertLane,gesture:null,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},T===null?(k=T=Y,v=f):T=T.next=Y,ve.lanes|=U,ra|=U;Y=z.action,Ba&&a(f,Y),f=z.hasEagerState?z.eagerState:a(f,Y)}else U={lane:Y,revertLane:z.revertLane,gesture:z.gesture,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null},T===null?(k=T=U,v=f):T=T.next=U,ve.lanes|=Y,ra|=Y;z=z.next}while(z!==null&&z!==n);if(T===null?v=f:T.next=k,!qt(f,e.memoizedState)&&(rt=!0,F&&(a=hi,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=T,s.lastRenderedState=f}return d===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function cu(e){var n=tt(),a=n.queue;if(a===null)throw Error(l(311));a.lastRenderedReducer=e;var s=a.dispatch,d=a.pending,f=n.memoizedState;if(d!==null){a.pending=null;var v=d=d.next;do f=e(f,v.action),v=v.next;while(v!==d);qt(f,n.memoizedState)||(rt=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Cp(e,n,a){var s=ve,d=tt(),f=Oe;if(f){if(a===void 0)throw Error(l(407));a=a()}else a=n();var v=!qt((Pe||d).memoizedState,a);if(v&&(d.memoizedState=a,rt=!0),d=d.queue,pu(Dp.bind(null,s,d,e),[e]),d.getSnapshot!==n||v||it!==null&&it.memoizedState.tag&1){if(s.flags|=2048,Si(9,{destroy:void 0},Op.bind(null,s,d,a,n),null),Ve===null)throw Error(l(349));f||(Ln&127)!==0||Ep(s,n,a)}return a}function Ep(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=Yl(),ve.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Op(e,n,a,s){n.value=a,n.getSnapshot=s,Np(n)&&_p(e)}function Dp(e,n,a){return a(function(){Np(n)&&_p(e)})}function Np(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!qt(e,a)}catch{return!0}}function _p(e){var n=Ea(e,2);n!==null&&Bt(n,e,2)}function du(e){var n=Ct();if(typeof e=="function"){var a=e;if(e=a(),Ba){Dt(!0);try{a()}finally{Dt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:e},n}function Lp(e,n,a,s){return e.baseState=a,uu(e,Pe,typeof s=="function"?s:Mn)}function lS(e,n,a,s,d){if(Zl(e))throw Error(l(485));if(e=n.action,e!==null){var f={payload:d,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};B.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Mp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Mp(e,n){var a=n.action,s=n.payload,d=e.state;if(n.isTransition){var f=B.T,v={};B.T=v;try{var k=a(d,s),T=B.S;T!==null&&T(v,k),zp(e,n,k)}catch(z){fu(e,n,z)}finally{f!==null&&v.types!==null&&(f.types=v.types),B.T=f}}else try{f=a(d,s),zp(e,n,f)}catch(z){fu(e,n,z)}}function zp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Rp(e,n,s)},function(s){return fu(e,n,s)}):Rp(e,n,a)}function Rp(e,n,a){n.status="fulfilled",n.value=a,Bp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Mp(e,a)))}function fu(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Bp(n),n=n.next;while(n!==s)}e.action=null}function Bp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Ip(e,n){return n}function Up(e,n){if(Oe){var a=Ve.formState;if(a!==null){e:{var s=ve;if(Oe){if(Qe){t:{for(var d=Qe,f=nn;d.nodeType!==8;){if(!f){d=null;break t}if(d=rn(d.nextSibling),d===null){d=null;break t}}f=d.data,d=f==="F!"||f==="F"?d:null}if(d){Qe=rn(d.nextSibling),s=d.data==="F!";break e}}$n(s)}s=!1}s&&(n=a[0])}}return a=Ct(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ip,lastRenderedState:n},a.queue=s,a=im.bind(null,ve,s),s.dispatch=a,s=du(!1),f=bu.bind(null,ve,!1,s.queue),s=Ct(),d={state:n,dispatch:null,action:e,pending:null},s.queue=d,a=lS.bind(null,ve,d,f,a),d.dispatch=a,s.memoizedState=e,[n,a,!1]}function Pp(e){var n=tt();return qp(n,Pe,e)}function qp(e,n,a){if(n=uu(e,n,Ip)[0],e=Kl(Mn)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Sr(n)}catch(v){throw v===gi?Il:v}else s=n;n=tt();var d=n.queue,f=d.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,Si(9,{destroy:void 0},sS.bind(null,d,a),null)),[s,f,e]}function sS(e,n){e.action=n}function Hp(e){var n=tt(),a=Pe;if(a!==null)return qp(n,a,e);tt(),n=n.memoizedState,a=tt();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Si(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=ve.updateQueue,n===null&&(n=Yl(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function Fp(){return tt().memoizedState}function Xl(e,n,a,s){var d=Ct();ve.flags|=e,d.memoizedState=Si(1|n,{destroy:void 0},a,s===void 0?null:s)}function $l(e,n,a,s){var d=tt();s=s===void 0?null:s;var f=d.memoizedState.inst;Pe!==null&&s!==null&&au(s,Pe.memoizedState.deps)?d.memoizedState=Si(n,f,a,s):(ve.flags|=e,d.memoizedState=Si(1|n,f,a,s))}function Vp(e,n){Xl(8390656,8,e,n)}function pu(e,n){$l(2048,8,e,n)}function oS(e){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=Yl(),ve.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Gp(e){var n=tt().memoizedState;return oS({ref:n,nextImpl:e}),function(){if((Le&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}function Yp(e,n){return $l(4,2,e,n)}function Qp(e,n){return $l(4,4,e,n)}function Kp(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Xp(e,n,a){a=a!=null?a.concat([e]):null,$l(4,4,Kp.bind(null,n,e),a)}function mu(){}function $p(e,n){var a=tt();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&au(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function Zp(e,n){var a=tt();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&au(n,s[1]))return s[0];if(s=e(),Ba){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[s,n],s}function hu(e,n,a){return a===void 0||(Ln&1073741824)!==0&&(Ce&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Wm(),ve.lanes|=e,ra|=e,a)}function Wp(e,n,a,s){return qt(a,n)?a:bi.current!==null?(e=hu(e,a,s),qt(e,n)||(rt=!0),e):(Ln&42)===0||(Ln&1073741824)!==0&&(Ce&261930)===0?(rt=!0,e.memoizedState=a):(e=Wm(),ve.lanes|=e,ra|=e,n)}function Jp(e,n,a,s,d){var f=X.p;X.p=f!==0&&8>f?f:8;var v=B.T,k={};B.T=k,bu(e,!1,n,a);try{var T=d(),z=B.S;if(z!==null&&z(k,T),T!==null&&typeof T=="object"&&typeof T.then=="function"){var F=aS(T,s);kr(e,n,F,Qt(e))}else kr(e,n,s,Qt(e))}catch(Y){kr(e,n,{then:function(){},status:"rejected",reason:Y},Qt())}finally{X.p=f,v!==null&&k.types!==null&&(v.types=k.types),B.T=v}}function uS(){}function gu(e,n,a,s){if(e.tag!==5)throw Error(l(476));var d=em(e).queue;Jp(e,d,n,se,a===null?uS:function(){return tm(e),a(s)})}function em(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function tm(e){var n=em(e);n.next===null&&(n=e.alternate.memoizedState),kr(e,n.next.queue,{},Qt())}function yu(){return gt(Ur)}function nm(){return tt().memoizedState}function am(){return tt().memoizedState}function cS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Qt();e=Jn(a);var s=ea(n,e,a);s!==null&&(Bt(s,n,a),yr(s,n,a)),n={cache:Yo()},e.payload=n;return}n=n.return}}function dS(e,n,a){var s=Qt();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Zl(e)?rm(n,a):(a=zo(e,n,a,s),a!==null&&(Bt(a,e,s),lm(a,n,s)))}function im(e,n,a){var s=Qt();kr(e,n,a,s)}function kr(e,n,a,s){var d={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Zl(e))rm(n,d);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,k=f(v,a);if(d.hasEagerState=!0,d.eagerState=k,qt(k,v))return Nl(e,n,d,0),Ve===null&&Dl(),!1}catch{}if(a=zo(e,n,d,s),a!==null)return Bt(a,e,s),lm(a,n,s),!0}return!1}function bu(e,n,a,s){if(s={lane:2,revertLane:$u(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Zl(e)){if(n)throw Error(l(479))}else n=zo(e,a,s,2),n!==null&&Bt(n,e,2)}function Zl(e){var n=e.alternate;return e===ve||n!==null&&n===ve}function rm(e,n){vi=Vl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function lm(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,df(e,a)}}var wr={readContext:gt,use:Ql,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We};wr.useEffectEvent=We;var sm={readContext:gt,use:Ql,useCallback:function(e,n){return Ct().memoizedState=[e,n===void 0?null:n],e},useContext:gt,useEffect:Vp,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Xl(4194308,4,Kp.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Xl(4194308,4,e,n)},useInsertionEffect:function(e,n){Xl(4,2,e,n)},useMemo:function(e,n){var a=Ct();n=n===void 0?null:n;var s=e();if(Ba){Dt(!0);try{e()}finally{Dt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Ct();if(a!==void 0){var d=a(n);if(Ba){Dt(!0);try{a(n)}finally{Dt(!1)}}}else d=n;return s.memoizedState=s.baseState=d,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:d},s.queue=e,e=e.dispatch=dS.bind(null,ve,e),[s.memoizedState,e]},useRef:function(e){var n=Ct();return e={current:e},n.memoizedState=e},useState:function(e){e=du(e);var n=e.queue,a=im.bind(null,ve,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:mu,useDeferredValue:function(e,n){var a=Ct();return hu(a,e,n)},useTransition:function(){var e=du(!1);return e=Jp.bind(null,ve,e.queue,!0,!1),Ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=ve,d=Ct();if(Oe){if(a===void 0)throw Error(l(407));a=a()}else{if(a=n(),Ve===null)throw Error(l(349));(Ce&127)!==0||Ep(s,n,a)}d.memoizedState=a;var f={value:a,getSnapshot:n};return d.queue=f,Vp(Dp.bind(null,s,f,e),[e]),s.flags|=2048,Si(9,{destroy:void 0},Op.bind(null,s,f,a,n),null),a},useId:function(){var e=Ct(),n=Ve.identifierPrefix;if(Oe){var a=bn,s=yn;a=(s&~(1<<32-Fe(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Gl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=iS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:yu,useFormState:Up,useActionState:Up,useOptimistic:function(e){var n=Ct();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=bu.bind(null,ve,!0,a),a.dispatch=n,[e,n]},useMemoCache:ou,useCacheRefresh:function(){return Ct().memoizedState=cS.bind(null,ve)},useEffectEvent:function(e){var n=Ct(),a={impl:e};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(l(440));return a.impl.apply(void 0,arguments)}}},vu={readContext:gt,use:Ql,useCallback:$p,useContext:gt,useEffect:pu,useImperativeHandle:Xp,useInsertionEffect:Yp,useLayoutEffect:Qp,useMemo:Zp,useReducer:Kl,useRef:Fp,useState:function(){return Kl(Mn)},useDebugValue:mu,useDeferredValue:function(e,n){var a=tt();return Wp(a,Pe.memoizedState,e,n)},useTransition:function(){var e=Kl(Mn)[0],n=tt().memoizedState;return[typeof e=="boolean"?e:Sr(e),n]},useSyncExternalStore:Cp,useId:nm,useHostTransitionStatus:yu,useFormState:Pp,useActionState:Pp,useOptimistic:function(e,n){var a=tt();return Lp(a,Pe,e,n)},useMemoCache:ou,useCacheRefresh:am};vu.useEffectEvent=Gp;var om={readContext:gt,use:Ql,useCallback:$p,useContext:gt,useEffect:pu,useImperativeHandle:Xp,useInsertionEffect:Yp,useLayoutEffect:Qp,useMemo:Zp,useReducer:cu,useRef:Fp,useState:function(){return cu(Mn)},useDebugValue:mu,useDeferredValue:function(e,n){var a=tt();return Pe===null?hu(a,e,n):Wp(a,Pe.memoizedState,e,n)},useTransition:function(){var e=cu(Mn)[0],n=tt().memoizedState;return[typeof e=="boolean"?e:Sr(e),n]},useSyncExternalStore:Cp,useId:nm,useHostTransitionStatus:yu,useFormState:Hp,useActionState:Hp,useOptimistic:function(e,n){var a=tt();return Pe!==null?Lp(a,Pe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ou,useCacheRefresh:am};om.useEffectEvent=Gp;function xu(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Su={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=Qt(),d=Jn(s);d.payload=n,a!=null&&(d.callback=a),n=ea(e,d,s),n!==null&&(Bt(n,e,s),yr(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=Qt(),d=Jn(s);d.tag=1,d.payload=n,a!=null&&(d.callback=a),n=ea(e,d,s),n!==null&&(Bt(n,e,s),yr(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Qt(),s=Jn(a);s.tag=2,n!=null&&(s.callback=n),n=ea(e,s,a),n!==null&&(Bt(n,e,a),yr(n,e,a))}};function um(e,n,a,s,d,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!ur(a,s)||!ur(d,f):!0}function cm(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&Su.enqueueReplaceState(n,n.state,null)}function Ia(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var d in e)a[d]===void 0&&(a[d]=e[d])}return a}function dm(e){Ol(e)}function fm(e){console.error(e)}function pm(e){Ol(e)}function Wl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function mm(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(d){setTimeout(function(){throw d})}}function ku(e,n,a){return a=Jn(a),a.tag=3,a.payload={element:null},a.callback=function(){Wl(e,n)},a}function hm(e){return e=Jn(e),e.tag=3,e}function gm(e,n,a,s){var d=a.type.getDerivedStateFromError;if(typeof d=="function"){var f=s.value;e.payload=function(){return d(f)},e.callback=function(){mm(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){mm(n,a,s),typeof d!="function"&&(la===null?la=new Set([this]):la.add(this));var k=s.stack;this.componentDidCatch(s.value,{componentStack:k!==null?k:""})})}function fS(e,n,a,s,d){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&pi(n,a,d,!0),a=Ft.current,a!==null){switch(a.tag){case 31:case 13:return an===null?cs():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=d,s===Ul?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Qu(e,s,d)),!1;case 22:return a.flags|=65536,s===Ul?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Qu(e,s,d)),!1}throw Error(l(435,a.tag))}return Qu(e,s,d),cs(),!1}if(Oe)return n=Ft.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=d,s!==qo&&(e=Error(l(422),{cause:s}),fr(Jt(e,a)))):(s!==qo&&(n=Error(l(423),{cause:s}),fr(Jt(n,a))),e=e.current.alternate,e.flags|=65536,d&=-d,e.lanes|=d,s=Jt(s,a),d=ku(e.stateNode,s,d),Wo(e,d),Je!==4&&(Je=2)),!1;var f=Error(l(520),{cause:s});if(f=Jt(f,a),Nr===null?Nr=[f]:Nr.push(f),Je!==4&&(Je=2),n===null)return!0;s=Jt(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=d&-d,a.lanes|=e,e=ku(a.stateNode,s,e),Wo(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(la===null||!la.has(f))))return a.flags|=65536,d&=-d,a.lanes|=d,d=hm(d),gm(d,e,a,s),Wo(a,d),!1}a=a.return}while(a!==null);return!1}var wu=Error(l(461)),rt=!1;function yt(e,n,a,s){n.child=e===null?xp(n,null,a,s):Ra(n,e.child,a,s)}function ym(e,n,a,s,d){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var k in s)k!=="ref"&&(v[k]=s[k])}else v=s;return _a(n),s=iu(e,n,a,v,f,d),k=ru(),e!==null&&!rt?(lu(e,n,d),zn(e,n,d)):(Oe&&k&&Uo(n),n.flags|=1,yt(e,n,s,d),n.child)}function bm(e,n,a,s,d){if(e===null){var f=a.type;return typeof f=="function"&&!Ro(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,vm(e,n,f,s,d)):(e=Ll(a.type,null,s,n,n.mode,d),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Nu(e,d)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:ur,a(v,s)&&e.ref===n.ref)return zn(e,n,d)}return n.flags|=1,e=On(f,s),e.ref=n.ref,e.return=n,n.child=e}function vm(e,n,a,s,d){if(e!==null){var f=e.memoizedProps;if(ur(f,s)&&e.ref===n.ref)if(rt=!1,n.pendingProps=s=f,Nu(e,d))(e.flags&131072)!==0&&(rt=!0);else return n.lanes=e.lanes,zn(e,n,d)}return Au(e,n,a,s,d)}function xm(e,n,a,s){var d=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,d=0;s!==null;)d=d|s.lanes|s.childLanes,s=s.sibling;s=d&~f}else s=0,n.child=null;return Sm(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Bl(n,f!==null?f.cachePool:null),f!==null?wp(n,f):eu(),Ap(n);else return s=n.lanes=536870912,Sm(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(Bl(n,f.cachePool),wp(n,f),na(),n.memoizedState=null):(e!==null&&Bl(n,null),eu(),na());return yt(e,n,d,a),n.child}function Ar(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Sm(e,n,a,s,d){var f=Ko();return f=f===null?null:{parent:at._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Bl(n,null),eu(),Ap(n),e!==null&&pi(e,n,s,!0),n.childLanes=d,null}function Jl(e,n){return n=ts({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function km(e,n,a){return Ra(n,e.child,null,a),e=Jl(n,n.pendingProps),e.flags|=2,Vt(n),n.memoizedState=null,e}function pS(e,n,a){var s=n.pendingProps,d=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Oe){if(s.mode==="hidden")return e=Jl(n,s),n.lanes=536870912,Ar(null,e);if(nu(n),(e=Qe)?(e=Mh(e,nn),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Kn!==null?{id:yn,overflow:bn}:null,retryLane:536870912,hydrationErrors:null},a=rp(e),a.return=n,n.child=a,ht=n,Qe=null)):e=null,e===null)throw $n(n);return n.lanes=536870912,null}return Jl(n,s)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(nu(n),d)if(n.flags&256)n.flags&=-257,n=km(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(l(558));else if(rt||pi(e,n,a,!1),d=(a&e.childLanes)!==0,rt||d){if(s=Ve,s!==null&&(v=ff(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ea(e,v),Bt(s,e,v),wu;cs(),n=km(e,n,a)}else e=f.treeContext,Qe=rn(v.nextSibling),ht=n,Oe=!0,Xn=null,nn=!1,e!==null&&op(n,e),n=Jl(n,s),n.flags|=4096;return n}return e=On(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function es(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(l(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Au(e,n,a,s,d){return _a(n),a=iu(e,n,a,s,void 0,d),s=ru(),e!==null&&!rt?(lu(e,n,d),zn(e,n,d)):(Oe&&s&&Uo(n),n.flags|=1,yt(e,n,a,d),n.child)}function wm(e,n,a,s,d,f){return _a(n),n.updateQueue=null,a=Tp(n,s,a,d),jp(e),s=ru(),e!==null&&!rt?(lu(e,n,f),zn(e,n,f)):(Oe&&s&&Uo(n),n.flags|=1,yt(e,n,a,f),n.child)}function Am(e,n,a,s,d){if(_a(n),n.stateNode===null){var f=ui,v=a.contextType;typeof v=="object"&&v!==null&&(f=gt(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Su,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},$o(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?gt(v):ui,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(xu(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Su.enqueueReplaceState(f,f.state,null),vr(n,s,f,d),br(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var k=n.memoizedProps,T=Ia(a,k);f.props=T;var z=f.context,F=a.contextType;v=ui,typeof F=="object"&&F!==null&&(v=gt(F));var Y=a.getDerivedStateFromProps;F=typeof Y=="function"||typeof f.getSnapshotBeforeUpdate=="function",k=n.pendingProps!==k,F||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(k||z!==v)&&cm(n,f,s,v),Wn=!1;var U=n.memoizedState;f.state=U,vr(n,s,f,d),br(),z=n.memoizedState,k||U!==z||Wn?(typeof Y=="function"&&(xu(n,a,Y,s),z=n.memoizedState),(T=Wn||um(n,a,T,s,U,z,v))?(F||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=z),f.props=s,f.state=z,f.context=v,s=T):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Zo(e,n),v=n.memoizedProps,F=Ia(a,v),f.props=F,Y=n.pendingProps,U=f.context,z=a.contextType,T=ui,typeof z=="object"&&z!==null&&(T=gt(z)),k=a.getDerivedStateFromProps,(z=typeof k=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==Y||U!==T)&&cm(n,f,s,T),Wn=!1,U=n.memoizedState,f.state=U,vr(n,s,f,d),br();var q=n.memoizedState;v!==Y||U!==q||Wn||e!==null&&e.dependencies!==null&&zl(e.dependencies)?(typeof k=="function"&&(xu(n,a,k,s),q=n.memoizedState),(F=Wn||um(n,a,F,s,U,q,T)||e!==null&&e.dependencies!==null&&zl(e.dependencies))?(z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,q,T),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,q,T)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&U===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&U===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=q),f.props=s,f.state=q,f.context=T,s=F):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&U===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&U===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,es(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=Ra(n,e.child,null,d),n.child=Ra(n,null,a,d)):yt(e,n,a,d),n.memoizedState=f.state,e=n.child):e=zn(e,n,d),e}function jm(e,n,a,s){return Da(),n.flags|=256,yt(e,n,a,s),n.child}var ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Tu(e){return{baseLanes:e,cachePool:mp()}}function Cu(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Yt),e}function Tm(e,n,a){var s=n.pendingProps,d=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(et.current&2)!==0),v&&(d=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(Oe){if(d?ta(n):na(),(e=Qe)?(e=Mh(e,nn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Kn!==null?{id:yn,overflow:bn}:null,retryLane:536870912,hydrationErrors:null},a=rp(e),a.return=n,n.child=a,ht=n,Qe=null)):e=null,e===null)throw $n(n);return uc(e)?n.lanes=32:n.lanes=536870912,null}var k=s.children;return s=s.fallback,d?(na(),d=n.mode,k=ts({mode:"hidden",children:k},d),s=Oa(s,d,a,null),k.return=n,s.return=n,k.sibling=s,n.child=k,s=n.child,s.memoizedState=Tu(a),s.childLanes=Cu(e,v,a),n.memoizedState=ju,Ar(null,s)):(ta(n),Eu(n,k))}var T=e.memoizedState;if(T!==null&&(k=T.dehydrated,k!==null)){if(f)n.flags&256?(ta(n),n.flags&=-257,n=Ou(e,n,a)):n.memoizedState!==null?(na(),n.child=e.child,n.flags|=128,n=null):(na(),k=s.fallback,d=n.mode,s=ts({mode:"visible",children:s.children},d),k=Oa(k,d,a,null),k.flags|=2,s.return=n,k.return=n,s.sibling=k,n.child=s,Ra(n,e.child,null,a),s=n.child,s.memoizedState=Tu(a),s.childLanes=Cu(e,v,a),n.memoizedState=ju,n=Ar(null,s));else if(ta(n),uc(k)){if(v=k.nextSibling&&k.nextSibling.dataset,v)var z=v.dgst;v=z,s=Error(l(419)),s.stack="",s.digest=v,fr({value:s,source:null,stack:null}),n=Ou(e,n,a)}else if(rt||pi(e,n,a,!1),v=(a&e.childLanes)!==0,rt||v){if(v=Ve,v!==null&&(s=ff(v,a),s!==0&&s!==T.retryLane))throw T.retryLane=s,Ea(e,s),Bt(v,e,s),wu;oc(k)||cs(),n=Ou(e,n,a)}else oc(k)?(n.flags|=192,n.child=e.child,n=null):(e=T.treeContext,Qe=rn(k.nextSibling),ht=n,Oe=!0,Xn=null,nn=!1,e!==null&&op(n,e),n=Eu(n,s.children),n.flags|=4096);return n}return d?(na(),k=s.fallback,d=n.mode,T=e.child,z=T.sibling,s=On(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&65011712,z!==null?k=On(z,k):(k=Oa(k,d,a,null),k.flags|=2),k.return=n,s.return=n,s.sibling=k,n.child=s,Ar(null,s),s=n.child,k=e.child.memoizedState,k===null?k=Tu(a):(d=k.cachePool,d!==null?(T=at._currentValue,d=d.parent!==T?{parent:T,pool:T}:d):d=mp(),k={baseLanes:k.baseLanes|a,cachePool:d}),s.memoizedState=k,s.childLanes=Cu(e,v,a),n.memoizedState=ju,Ar(e.child,s)):(ta(n),a=e.child,e=a.sibling,a=On(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function Eu(e,n){return n=ts({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function ts(e,n){return e=Ht(22,e,null,n),e.lanes=0,e}function Ou(e,n,a){return Ra(n,e.child,null,a),e=Eu(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Cm(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Vo(e.return,n,a)}function Du(e,n,a,s,d,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:d,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=d,v.treeForkCount=f)}function Em(e,n,a){var s=n.pendingProps,d=s.revealOrder,f=s.tail;s=s.children;var v=et.current,k=(v&2)!==0;if(k?(v=v&1|2,n.flags|=128):v&=1,w(et,v),yt(e,n,s,a),s=Oe?dr:0,!k&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cm(e,a,n);else if(e.tag===19)Cm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(d){case"forwards":for(a=n.child,d=null;a!==null;)e=a.alternate,e!==null&&Fl(e)===null&&(d=a),a=a.sibling;a=d,a===null?(d=n.child,n.child=null):(d=a.sibling,a.sibling=null),Du(n,!1,d,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,d=n.child,n.child=null;d!==null;){if(e=d.alternate,e!==null&&Fl(e)===null){n.child=d;break}e=d.sibling,d.sibling=a,a=d,d=e}Du(n,!0,a,null,f,s);break;case"together":Du(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function zn(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ra|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(pi(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(l(153));if(n.child!==null){for(e=n.child,a=On(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=On(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Nu(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&zl(e)))}function mS(e,n,a){switch(n.tag){case 3:Ue(n,n.stateNode.containerInfo),Zn(n,at,e.memoizedState.cache),Da();break;case 27:case 5:Ot(n);break;case 4:Ue(n,n.stateNode.containerInfo);break;case 10:Zn(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,nu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(ta(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Tm(e,n,a):(ta(n),e=zn(e,n,a),e!==null?e.sibling:null);ta(n);break;case 19:var d=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(pi(e,n,a,!1),s=(a&n.childLanes)!==0),d){if(s)return Em(e,n,a);n.flags|=128}if(d=n.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),w(et,et.current),s)break;return null;case 22:return n.lanes=0,xm(e,n,a,n.pendingProps);case 24:Zn(n,at,e.memoizedState.cache)}return zn(e,n,a)}function Om(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)rt=!0;else{if(!Nu(e,a)&&(n.flags&128)===0)return rt=!1,mS(e,n,a);rt=(e.flags&131072)!==0}else rt=!1,Oe&&(n.flags&1048576)!==0&&sp(n,dr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Ma(n.elementType),n.type=e,typeof e=="function")Ro(e)?(s=Ia(e,s),n.tag=1,n=Am(null,n,e,s,a)):(n.tag=0,n=Au(null,n,e,s,a));else{if(e!=null){var d=e.$$typeof;if(d===K){n.tag=11,n=ym(null,n,e,s,a);break e}else if(d===Q){n.tag=14,n=bm(null,n,e,s,a);break e}}throw n=ae(e)||e,Error(l(306,n,""))}}return n;case 0:return Au(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,d=Ia(s,n.pendingProps),Am(e,n,s,d,a);case 3:e:{if(Ue(n,n.stateNode.containerInfo),e===null)throw Error(l(387));s=n.pendingProps;var f=n.memoizedState;d=f.element,Zo(e,n),vr(n,s,null,a);var v=n.memoizedState;if(s=v.cache,Zn(n,at,s),s!==f.cache&&Go(n,[at],a,!0),br(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=jm(e,n,s,a);break e}else if(s!==d){d=Jt(Error(l(424)),n),fr(d),n=jm(e,n,s,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=rn(e.firstChild),ht=n,Oe=!0,Xn=null,nn=!0,a=xp(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Da(),s===d){n=zn(e,n,a);break e}yt(e,n,s,a)}n=n.child}return n;case 26:return es(e,n),e===null?(a=Ph(n.type,null,n.pendingProps,null))?n.memoizedState=a:Oe||(a=n.type,e=n.pendingProps,s=ys(ce.current).createElement(a),s[mt]=n,s[Nt]=e,bt(s,a,e),dt(s),n.stateNode=s):n.memoizedState=Ph(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ot(n),e===null&&Oe&&(s=n.stateNode=Bh(n.type,n.pendingProps,ce.current),ht=n,nn=!0,d=Qe,ca(n.type)?(cc=d,Qe=rn(s.firstChild)):Qe=d),yt(e,n,n.pendingProps.children,a),es(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Oe&&((d=s=Qe)&&(s=VS(s,n.type,n.pendingProps,nn),s!==null?(n.stateNode=s,ht=n,Qe=rn(s.firstChild),nn=!1,d=!0):d=!1),d||$n(n)),Ot(n),d=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,s=f.children,rc(d,f)?s=null:v!==null&&rc(d,v)&&(n.flags|=32),n.memoizedState!==null&&(d=iu(e,n,rS,null,null,a),Ur._currentValue=d),es(e,n),yt(e,n,s,a),n.child;case 6:return e===null&&Oe&&((e=a=Qe)&&(a=GS(a,n.pendingProps,nn),a!==null?(n.stateNode=a,ht=n,Qe=null,e=!0):e=!1),e||$n(n)),null;case 13:return Tm(e,n,a);case 4:return Ue(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=Ra(n,null,s,a):yt(e,n,s,a),n.child;case 11:return ym(e,n,n.type,n.pendingProps,a);case 7:return yt(e,n,n.pendingProps,a),n.child;case 8:return yt(e,n,n.pendingProps.children,a),n.child;case 12:return yt(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,Zn(n,n.type,s.value),yt(e,n,s.children,a),n.child;case 9:return d=n.type._context,s=n.pendingProps.children,_a(n),d=gt(d),s=s(d),n.flags|=1,yt(e,n,s,a),n.child;case 14:return bm(e,n,n.type,n.pendingProps,a);case 15:return vm(e,n,n.type,n.pendingProps,a);case 19:return Em(e,n,a);case 31:return pS(e,n,a);case 22:return xm(e,n,a,n.pendingProps);case 24:return _a(n),s=gt(at),e===null?(d=Ko(),d===null&&(d=Ve,f=Yo(),d.pooledCache=f,f.refCount++,f!==null&&(d.pooledCacheLanes|=a),d=f),n.memoizedState={parent:s,cache:d},$o(n),Zn(n,at,d)):((e.lanes&a)!==0&&(Zo(e,n),vr(n,null,null,a),br()),d=e.memoizedState,f=n.memoizedState,d.parent!==s?(d={parent:s,cache:s},n.memoizedState=d,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=d),Zn(n,at,s)):(s=f.cache,Zn(n,at,s),s!==d.cache&&Go(n,[at],a,!0))),yt(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(l(156,n.tag))}function Rn(e){e.flags|=4}function _u(e,n,a,s,d){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(d&335544128)===d)if(e.stateNode.complete)e.flags|=8192;else if(nh())e.flags|=8192;else throw za=Ul,Xo}else e.flags&=-16777217}function Dm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gh(n))if(nh())e.flags|=8192;else throw za=Ul,Xo}function ns(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?uf():536870912,e.lanes|=n,ji|=n)}function jr(e,n){if(!Oe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var d=e.child;d!==null;)a|=d.lanes|d.childLanes,s|=d.subtreeFlags&65011712,s|=d.flags&65011712,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)a|=d.lanes|d.childLanes,s|=d.subtreeFlags,s|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function hS(e,n,a){var s=n.pendingProps;switch(Po(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),_n(at),Me(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(fi(n)?Rn(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ho())),Ke(n),null;case 26:var d=n.type,f=n.memoizedState;return e===null?(Rn(n),f!==null?(Ke(n),Dm(n,f)):(Ke(n),_u(n,d,null,s,a))):f?f!==e.memoizedState?(Rn(n),Ke(n),Dm(n,f)):(Ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Rn(n),Ke(n),_u(n,d,e,s,a)),null;case 27:if(cn(n),a=ce.current,d=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Rn(n);else{if(!s){if(n.stateNode===null)throw Error(l(166));return Ke(n),null}e=ie.current,fi(n)?up(n):(e=Bh(d,s,a),n.stateNode=e,Rn(n))}return Ke(n),null;case 5:if(cn(n),d=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Rn(n);else{if(!s){if(n.stateNode===null)throw Error(l(166));return Ke(n),null}if(f=ie.current,fi(n))up(n);else{var v=ys(ce.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",d);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",d);break;default:switch(d){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",d);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",d);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(d,{is:s.is}):v.createElement(d)}}f[mt]=n,f[Nt]=s;e:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break e;for(;v.sibling===null;){if(v.return===null||v.return===n)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;e:switch(bt(f,d,s),d){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Rn(n)}}return Ke(n),_u(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Rn(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(l(166));if(e=ce.current,fi(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,d=ht,d!==null)switch(d.tag){case 27:case 5:s=d.memoizedProps}e[mt]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Th(e.nodeValue,a)),e||$n(n,!0)}else e=ys(e).createTextNode(s),e[mt]=n,n.stateNode=e}return Ke(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=fi(n),a!==null){if(e===null){if(!s)throw Error(l(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(557));e[mt]=n}else Da(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),e=!1}else a=Ho(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Vt(n),n):(Vt(n),null);if((n.flags&128)!==0)throw Error(l(558))}return Ke(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(d=fi(n),s!==null&&s.dehydrated!==null){if(e===null){if(!d)throw Error(l(318));if(d=n.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(l(317));d[mt]=n}else Da(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),d=!1}else d=Ho(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=d),d=!0;if(!d)return n.flags&256?(Vt(n),n):(Vt(n),null)}return Vt(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,d=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(d=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==d&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),ns(n,n.updateQueue),Ke(n),null);case 4:return Me(),e===null&&ec(n.stateNode.containerInfo),Ke(n),null;case 10:return _n(n.type),Ke(n),null;case 19:if(H(et),s=n.memoizedState,s===null)return Ke(n),null;if(d=(n.flags&128)!==0,f=s.rendering,f===null)if(d)jr(s,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Fl(e),f!==null){for(n.flags|=128,jr(s,!1),e=f.updateQueue,n.updateQueue=e,ns(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)ip(a,e),a=a.sibling;return w(et,et.current&1|2),Oe&&Dn(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&jt()>ss&&(n.flags|=128,d=!0,jr(s,!1),n.lanes=4194304)}else{if(!d)if(e=Fl(f),e!==null){if(n.flags|=128,d=!0,e=e.updateQueue,n.updateQueue=e,ns(n,e),jr(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!Oe)return Ke(n),null}else 2*jt()-s.renderingStartTime>ss&&a!==536870912&&(n.flags|=128,d=!0,jr(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=jt(),e.sibling=null,a=et.current,w(et,d?a&1|2:a&1),Oe&&Dn(n,s.treeForkCount),e):(Ke(n),null);case 22:case 23:return Vt(n),tu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&ns(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&H(La),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),_n(at),Ke(n),null;case 25:return null;case 30:return null}throw Error(l(156,n.tag))}function gS(e,n){switch(Po(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return _n(at),Me(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return cn(n),null;case 31:if(n.memoizedState!==null){if(Vt(n),n.alternate===null)throw Error(l(340));Da()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Vt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(l(340));Da()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return H(et),null;case 4:return Me(),null;case 10:return _n(n.type),null;case 22:case 23:return Vt(n),tu(),e!==null&&H(La),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return _n(at),null;case 25:return null;default:return null}}function Nm(e,n){switch(Po(n),n.tag){case 3:_n(at),Me();break;case 26:case 27:case 5:cn(n);break;case 4:Me();break;case 31:n.memoizedState!==null&&Vt(n);break;case 13:Vt(n);break;case 19:H(et);break;case 10:_n(n.type);break;case 22:case 23:Vt(n),tu(),e!==null&&H(La);break;case 24:_n(at)}}function Tr(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var d=s.next;a=d;do{if((a.tag&e)===e){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==d)}}catch(k){Ie(n,n.return,k)}}function aa(e,n,a){try{var s=n.updateQueue,d=s!==null?s.lastEffect:null;if(d!==null){var f=d.next;s=f;do{if((s.tag&e)===e){var v=s.inst,k=v.destroy;if(k!==void 0){v.destroy=void 0,d=n;var T=a,z=k;try{z()}catch(F){Ie(d,T,F)}}}s=s.next}while(s!==f)}}catch(F){Ie(n,n.return,F)}}function _m(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{kp(n,a)}catch(s){Ie(e,e.return,s)}}}function Lm(e,n,a){a.props=Ia(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Ie(e,n,s)}}function Cr(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(d){Ie(e,n,d)}}function vn(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(d){Ie(e,n,d)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(d){Ie(e,n,d)}else a.current=null}function Mm(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(d){Ie(e,e.return,d)}}function Lu(e,n,a){try{var s=e.stateNode;IS(s,e.type,a,n),s[Nt]=n}catch(d){Ie(e,e.return,d)}}function zm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ca(e.type)||e.tag===4}function Mu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ca(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zu(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Cn));else if(s!==4&&(s===27&&ca(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(zu(e,n,a),e=e.sibling;e!==null;)zu(e,n,a),e=e.sibling}function as(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&ca(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(as(e,n,a),e=e.sibling;e!==null;)as(e,n,a),e=e.sibling}function Rm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,d=n.attributes;d.length;)n.removeAttributeNode(d[0]);bt(n,s,a),n[mt]=e,n[Nt]=a}catch(f){Ie(e,e.return,f)}}var Bn=!1,lt=!1,Ru=!1,Bm=typeof WeakSet=="function"?WeakSet:Set,ft=null;function yS(e,n){if(e=e.containerInfo,ac=As,e=Xf(e),Oo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var d=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var v=0,k=-1,T=-1,z=0,F=0,Y=e,U=null;t:for(;;){for(var q;Y!==a||d!==0&&Y.nodeType!==3||(k=v+d),Y!==f||s!==0&&Y.nodeType!==3||(T=v+s),Y.nodeType===3&&(v+=Y.nodeValue.length),(q=Y.firstChild)!==null;)U=Y,Y=q;for(;;){if(Y===e)break t;if(U===a&&++z===d&&(k=v),U===f&&++F===s&&(T=v),(q=Y.nextSibling)!==null)break;Y=U,U=Y.parentNode}Y=q}a=k===-1||T===-1?null:{start:k,end:T}}else a=null}a=a||{start:0,end:0}}else a=null;for(ic={focusedElem:e,selectionRange:a},As=!1,ft=n;ft!==null;)if(n=ft,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,ft=e;else for(;ft!==null;){switch(n=ft,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)d=e[a],d.ref.impl=d.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,d=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var oe=Ia(a.type,d);e=s.getSnapshotBeforeUpdate(oe,f),s.__reactInternalSnapshotBeforeUpdate=e}catch(he){Ie(a,a.return,he)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)sc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":sc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(l(163))}if(e=n.sibling,e!==null){e.return=n.return,ft=e;break}ft=n.return}}function Im(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Un(e,a),s&4&&Tr(5,a);break;case 1:if(Un(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){Ie(a,a.return,v)}else{var d=Ia(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(d,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){Ie(a,a.return,v)}}s&64&&_m(a),s&512&&Cr(a,a.return);break;case 3:if(Un(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{kp(e,n)}catch(v){Ie(a,a.return,v)}}break;case 27:n===null&&s&4&&Rm(a);case 26:case 5:Un(e,a),n===null&&s&4&&Mm(a),s&512&&Cr(a,a.return);break;case 12:Un(e,a);break;case 31:Un(e,a),s&4&&qm(e,a);break;case 13:Un(e,a),s&4&&Hm(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=TS.bind(null,a),YS(e,a))));break;case 22:if(s=a.memoizedState!==null||Bn,!s){n=n!==null&&n.memoizedState!==null||lt,d=Bn;var f=lt;Bn=s,(lt=n)&&!f?Pn(e,a,(a.subtreeFlags&8772)!==0):Un(e,a),Bn=d,lt=f}break;case 30:break;default:Un(e,a)}}function Um(e){var n=e.alternate;n!==null&&(e.alternate=null,Um(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&fo(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Lt=!1;function In(e,n,a){for(a=a.child;a!==null;)Pm(e,n,a),a=a.sibling}function Pm(e,n,a){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(Tt,a)}catch{}switch(a.tag){case 26:lt||vn(a,n),In(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:lt||vn(a,n);var s=$e,d=Lt;ca(a.type)&&($e=a.stateNode,Lt=!1),In(e,n,a),Rr(a.stateNode),$e=s,Lt=d;break;case 5:lt||vn(a,n);case 6:if(s=$e,d=Lt,$e=null,In(e,n,a),$e=s,Lt=d,$e!==null)if(Lt)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode)}catch(f){Ie(a,n,f)}else try{$e.removeChild(a.stateNode)}catch(f){Ie(a,n,f)}break;case 18:$e!==null&&(Lt?(e=$e,_h(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Li(e)):_h($e,a.stateNode));break;case 4:s=$e,d=Lt,$e=a.stateNode.containerInfo,Lt=!0,In(e,n,a),$e=s,Lt=d;break;case 0:case 11:case 14:case 15:aa(2,a,n),lt||aa(4,a,n),In(e,n,a);break;case 1:lt||(vn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Lm(a,n,s)),In(e,n,a);break;case 21:In(e,n,a);break;case 22:lt=(s=lt)||a.memoizedState!==null,In(e,n,a),lt=s;break;default:In(e,n,a)}}function qm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Li(e)}catch(a){Ie(n,n.return,a)}}}function Hm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Li(e)}catch(a){Ie(n,n.return,a)}}function bS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Bm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Bm),n;default:throw Error(l(435,e.tag))}}function is(e,n){var a=bS(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var d=CS.bind(null,e,s);s.then(d,d)}})}function Mt(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var d=a[s],f=e,v=n,k=v;e:for(;k!==null;){switch(k.tag){case 27:if(ca(k.type)){$e=k.stateNode,Lt=!1;break e}break;case 5:$e=k.stateNode,Lt=!1;break e;case 3:case 4:$e=k.stateNode.containerInfo,Lt=!0;break e}k=k.return}if($e===null)throw Error(l(160));Pm(f,v,d),$e=null,Lt=!1,f=d.alternate,f!==null&&(f.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Fm(n,e),n=n.sibling}var pn=null;function Fm(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Mt(n,e),zt(e),s&4&&(aa(3,e,e.return),Tr(3,e),aa(5,e,e.return));break;case 1:Mt(n,e),zt(e),s&512&&(lt||a===null||vn(a,a.return)),s&64&&Bn&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var d=pn;if(Mt(n,e),zt(e),s&512&&(lt||a===null||vn(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){e:{s=e.type,a=e.memoizedProps,d=d.ownerDocument||d;t:switch(s){case"title":f=d.getElementsByTagName("title")[0],(!f||f[er]||f[mt]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=d.createElement(s),d.head.insertBefore(f,d.querySelector("head > title"))),bt(f,s,a),f[mt]=e,dt(f),s=f;break e;case"link":var v=Fh("link","href",d).get(s+(a.href||""));if(v){for(var k=0;k<v.length;k++)if(f=v[k],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){v.splice(k,1);break t}}f=d.createElement(s),bt(f,s,a),d.head.appendChild(f);break;case"meta":if(v=Fh("meta","content",d).get(s+(a.content||""))){for(k=0;k<v.length;k++)if(f=v[k],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){v.splice(k,1);break t}}f=d.createElement(s),bt(f,s,a),d.head.appendChild(f);break;default:throw Error(l(468,s))}f[mt]=e,dt(f),s=f}e.stateNode=s}else Vh(d,e.type,e.stateNode);else e.stateNode=Hh(d,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?Vh(d,e.type,e.stateNode):Hh(d,s,e.memoizedProps)):s===null&&e.stateNode!==null&&Lu(e,e.memoizedProps,a.memoizedProps)}break;case 27:Mt(n,e),zt(e),s&512&&(lt||a===null||vn(a,a.return)),a!==null&&s&4&&Lu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Mt(n,e),zt(e),s&512&&(lt||a===null||vn(a,a.return)),e.flags&32){d=e.stateNode;try{ni(d,"")}catch(oe){Ie(e,e.return,oe)}}s&4&&e.stateNode!=null&&(d=e.memoizedProps,Lu(e,d,a!==null?a.memoizedProps:d)),s&1024&&(Ru=!0);break;case 6:if(Mt(n,e),zt(e),s&4){if(e.stateNode===null)throw Error(l(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(oe){Ie(e,e.return,oe)}}break;case 3:if(xs=null,d=pn,pn=bs(n.containerInfo),Mt(n,e),pn=d,zt(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{Li(n.containerInfo)}catch(oe){Ie(e,e.return,oe)}Ru&&(Ru=!1,Vm(e));break;case 4:s=pn,pn=bs(e.stateNode.containerInfo),Mt(n,e),zt(e),pn=s;break;case 12:Mt(n,e),zt(e);break;case 31:Mt(n,e),zt(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,is(e,s)));break;case 13:Mt(n,e),zt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ls=jt()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,is(e,s)));break;case 22:d=e.memoizedState!==null;var T=a!==null&&a.memoizedState!==null,z=Bn,F=lt;if(Bn=z||d,lt=F||T,Mt(n,e),lt=F,Bn=z,zt(e),s&8192)e:for(n=e.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,d&&(a===null||T||Bn||lt||Ua(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){T=a=n;try{if(f=T.stateNode,d)v=f.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{k=T.stateNode;var Y=T.memoizedProps.style,U=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;k.style.display=U==null||typeof U=="boolean"?"":(""+U).trim()}}catch(oe){Ie(T,T.return,oe)}}}else if(n.tag===6){if(a===null){T=n;try{T.stateNode.nodeValue=d?"":T.memoizedProps}catch(oe){Ie(T,T.return,oe)}}}else if(n.tag===18){if(a===null){T=n;try{var q=T.stateNode;d?Lh(q,!0):Lh(T.stateNode,!1)}catch(oe){Ie(T,T.return,oe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,is(e,a))));break;case 19:Mt(n,e),zt(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,is(e,s)));break;case 30:break;case 21:break;default:Mt(n,e),zt(e)}}function zt(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(zm(s)){a=s;break}s=s.return}if(a==null)throw Error(l(160));switch(a.tag){case 27:var d=a.stateNode,f=Mu(e);as(e,f,d);break;case 5:var v=a.stateNode;a.flags&32&&(ni(v,""),a.flags&=-33);var k=Mu(e);as(e,k,v);break;case 3:case 4:var T=a.stateNode.containerInfo,z=Mu(e);zu(e,z,T);break;default:throw Error(l(161))}}catch(F){Ie(e,e.return,F)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Vm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Vm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Un(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Im(e,n.alternate,n),n=n.sibling}function Ua(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:aa(4,n,n.return),Ua(n);break;case 1:vn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Lm(n,n.return,a),Ua(n);break;case 27:Rr(n.stateNode);case 26:case 5:vn(n,n.return),Ua(n);break;case 22:n.memoizedState===null&&Ua(n);break;case 30:Ua(n);break;default:Ua(n)}e=e.sibling}}function Pn(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,d=e,f=n,v=f.flags;switch(f.tag){case 0:case 11:case 15:Pn(d,f,a),Tr(4,f);break;case 1:if(Pn(d,f,a),s=f,d=s.stateNode,typeof d.componentDidMount=="function")try{d.componentDidMount()}catch(z){Ie(s,s.return,z)}if(s=f,d=s.updateQueue,d!==null){var k=s.stateNode;try{var T=d.shared.hiddenCallbacks;if(T!==null)for(d.shared.hiddenCallbacks=null,d=0;d<T.length;d++)Sp(T[d],k)}catch(z){Ie(s,s.return,z)}}a&&v&64&&_m(f),Cr(f,f.return);break;case 27:Rm(f);case 26:case 5:Pn(d,f,a),a&&s===null&&v&4&&Mm(f),Cr(f,f.return);break;case 12:Pn(d,f,a);break;case 31:Pn(d,f,a),a&&v&4&&qm(d,f);break;case 13:Pn(d,f,a),a&&v&4&&Hm(d,f);break;case 22:f.memoizedState===null&&Pn(d,f,a),Cr(f,f.return);break;case 30:break;default:Pn(d,f,a)}n=n.sibling}}function Bu(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&pr(a))}function Iu(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&pr(e))}function mn(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Gm(e,n,a,s),n=n.sibling}function Gm(e,n,a,s){var d=n.flags;switch(n.tag){case 0:case 11:case 15:mn(e,n,a,s),d&2048&&Tr(9,n);break;case 1:mn(e,n,a,s);break;case 3:mn(e,n,a,s),d&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&pr(e)));break;case 12:if(d&2048){mn(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,v=f.id,k=f.onPostCommit;typeof k=="function"&&k(v,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(T){Ie(n,n.return,T)}}else mn(e,n,a,s);break;case 31:mn(e,n,a,s);break;case 13:mn(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,v=n.alternate,n.memoizedState!==null?f._visibility&2?mn(e,n,a,s):Er(e,n):f._visibility&2?mn(e,n,a,s):(f._visibility|=2,ki(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),d&2048&&Bu(v,n);break;case 24:mn(e,n,a,s),d&2048&&Iu(n.alternate,n);break;default:mn(e,n,a,s)}}function ki(e,n,a,s,d){for(d=d&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,k=a,T=s,z=v.flags;switch(v.tag){case 0:case 11:case 15:ki(f,v,k,T,d),Tr(8,v);break;case 23:break;case 22:var F=v.stateNode;v.memoizedState!==null?F._visibility&2?ki(f,v,k,T,d):Er(f,v):(F._visibility|=2,ki(f,v,k,T,d)),d&&z&2048&&Bu(v.alternate,v);break;case 24:ki(f,v,k,T,d),d&&z&2048&&Iu(v.alternate,v);break;default:ki(f,v,k,T,d)}n=n.sibling}}function Er(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,d=s.flags;switch(s.tag){case 22:Er(a,s),d&2048&&Bu(s.alternate,s);break;case 24:Er(a,s),d&2048&&Iu(s.alternate,s);break;default:Er(a,s)}n=n.sibling}}var Or=8192;function wi(e,n,a){if(e.subtreeFlags&Or)for(e=e.child;e!==null;)Ym(e,n,a),e=e.sibling}function Ym(e,n,a){switch(e.tag){case 26:wi(e,n,a),e.flags&Or&&e.memoizedState!==null&&ik(a,pn,e.memoizedState,e.memoizedProps);break;case 5:wi(e,n,a);break;case 3:case 4:var s=pn;pn=bs(e.stateNode.containerInfo),wi(e,n,a),pn=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Or,Or=16777216,wi(e,n,a),Or=s):wi(e,n,a));break;default:wi(e,n,a)}}function Qm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Dr(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];ft=s,Xm(s,e)}Qm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Km(e),e=e.sibling}function Km(e){switch(e.tag){case 0:case 11:case 15:Dr(e),e.flags&2048&&aa(9,e,e.return);break;case 3:Dr(e);break;case 12:Dr(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,rs(e)):Dr(e);break;default:Dr(e)}}function rs(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];ft=s,Xm(s,e)}Qm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:aa(8,n,n.return),rs(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,rs(n));break;default:rs(n)}e=e.sibling}}function Xm(e,n){for(;ft!==null;){var a=ft;switch(a.tag){case 0:case 11:case 15:aa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:pr(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,ft=s;else e:for(a=e;ft!==null;){s=ft;var d=s.sibling,f=s.return;if(Um(s),s===a){ft=null;break e}if(d!==null){d.return=f,ft=d;break e}ft=f}}}var vS={getCacheForType:function(e){var n=gt(at),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return gt(at).controller.signal}},xS=typeof WeakMap=="function"?WeakMap:Map,Le=0,Ve=null,Ae=null,Ce=0,Be=0,Gt=null,ia=!1,Ai=!1,Uu=!1,qn=0,Je=0,ra=0,Pa=0,Pu=0,Yt=0,ji=0,Nr=null,Rt=null,qu=!1,ls=0,$m=0,ss=1/0,os=null,la=null,ut=0,sa=null,Ti=null,Hn=0,Hu=0,Fu=null,Zm=null,_r=0,Vu=null;function Qt(){return(Le&2)!==0&&Ce!==0?Ce&-Ce:B.T!==null?$u():pf()}function Wm(){if(Yt===0)if((Ce&536870912)===0||Oe){var e=gl;gl<<=1,(gl&3932160)===0&&(gl=262144),Yt=e}else Yt=536870912;return e=Ft.current,e!==null&&(e.flags|=32),Yt}function Bt(e,n,a){(e===Ve&&(Be===2||Be===9)||e.cancelPendingCommit!==null)&&(Ci(e,0),oa(e,Ce,Yt,!1)),Ji(e,a),((Le&2)===0||e!==Ve)&&(e===Ve&&((Le&2)===0&&(Pa|=a),Je===4&&oa(e,Ce,Yt,!1)),xn(e))}function Jm(e,n,a){if((Le&6)!==0)throw Error(l(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Wi(e,n),d=s?wS(e,n):Yu(e,n,!0),f=s;do{if(d===0){Ai&&!s&&oa(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!SS(a)){d=Yu(e,n,!1),f=!1;continue}if(d===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;e:{var k=e;d=Nr;var T=k.current.memoizedState.isDehydrated;if(T&&(Ci(k,v).flags|=256),v=Yu(k,v,!1),v!==2){if(Uu&&!T){k.errorRecoveryDisabledLanes|=f,Pa|=f,d=4;break e}f=Rt,Rt=d,f!==null&&(Rt===null?Rt=f:Rt.push.apply(Rt,f))}d=v}if(f=!1,d!==2)continue}}if(d===1){Ci(e,0),oa(e,n,0,!0);break}e:{switch(s=e,f=d,f){case 0:case 1:throw Error(l(345));case 4:if((n&4194048)!==n)break;case 6:oa(s,n,Yt,!ia);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(l(329))}if((n&62914560)===n&&(d=ls+300-jt(),10<d)){if(oa(s,n,Yt,!ia),bl(s,0,!0)!==0)break e;Hn=n,s.timeoutHandle=Dh(eh.bind(null,s,a,Rt,os,qu,n,Yt,Pa,ji,ia,f,"Throttled",-0,0),d);break e}eh(s,a,Rt,os,qu,n,Yt,Pa,ji,ia,f,null,-0,0)}}break}while(!0);xn(e)}function eh(e,n,a,s,d,f,v,k,T,z,F,Y,U,q){if(e.timeoutHandle=-1,Y=n.subtreeFlags,Y&8192||(Y&16785408)===16785408){Y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Cn},Ym(n,f,Y);var oe=(f&62914560)===f?ls-jt():(f&4194048)===f?$m-jt():0;if(oe=rk(Y,oe),oe!==null){Hn=f,e.cancelPendingCommit=oe(oh.bind(null,e,n,f,a,s,d,v,k,T,F,Y,null,U,q)),oa(e,f,v,!z);return}}oh(e,n,f,a,s,d,v,k,T)}function SS(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var d=a[s],f=d.getSnapshot;d=d.value;try{if(!qt(f(),d))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function oa(e,n,a,s){n&=~Pu,n&=~Pa,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var d=n;0<d;){var f=31-Fe(d),v=1<<f;s[f]=-1,d&=~v}a!==0&&cf(e,a,n)}function us(){return(Le&6)===0?(Lr(0),!1):!0}function Gu(){if(Ae!==null){if(Be===0)var e=Ae.return;else e=Ae,Nn=Na=null,su(e),yi=null,hr=0,e=Ae;for(;e!==null;)Nm(e.alternate,e),e=e.return;Ae=null}}function Ci(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,qS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Hn=0,Gu(),Ve=e,Ae=a=On(e.current,null),Ce=n,Be=0,Gt=null,ia=!1,Ai=Wi(e,n),Uu=!1,ji=Yt=Pu=Pa=ra=Je=0,Rt=Nr=null,qu=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var d=31-Fe(s),f=1<<d;n|=e[d],s&=~f}return qn=n,Dl(),a}function th(e,n){ve=null,B.H=wr,n===gi||n===Il?(n=yp(),Be=3):n===Xo?(n=yp(),Be=4):Be=n===wu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Gt=n,Ae===null&&(Je=1,Wl(e,Jt(n,e.current)))}function nh(){var e=Ft.current;return e===null?!0:(Ce&4194048)===Ce?an===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?e===an:!1}function ah(){var e=B.H;return B.H=wr,e===null?wr:e}function ih(){var e=B.A;return B.A=vS,e}function cs(){Je=4,ia||(Ce&4194048)!==Ce&&Ft.current!==null||(Ai=!0),(ra&134217727)===0&&(Pa&134217727)===0||Ve===null||oa(Ve,Ce,Yt,!1)}function Yu(e,n,a){var s=Le;Le|=2;var d=ah(),f=ih();(Ve!==e||Ce!==n)&&(os=null,Ci(e,n)),n=!1;var v=Je;e:do try{if(Be!==0&&Ae!==null){var k=Ae,T=Gt;switch(Be){case 8:Gu(),v=6;break e;case 3:case 2:case 9:case 6:Ft.current===null&&(n=!0);var z=Be;if(Be=0,Gt=null,Ei(e,k,T,z),a&&Ai){v=0;break e}break;default:z=Be,Be=0,Gt=null,Ei(e,k,T,z)}}kS(),v=Je;break}catch(F){th(e,F)}while(!0);return n&&e.shellSuspendCounter++,Nn=Na=null,Le=s,B.H=d,B.A=f,Ae===null&&(Ve=null,Ce=0,Dl()),v}function kS(){for(;Ae!==null;)rh(Ae)}function wS(e,n){var a=Le;Le|=2;var s=ah(),d=ih();Ve!==e||Ce!==n?(os=null,ss=jt()+500,Ci(e,n)):Ai=Wi(e,n);e:do try{if(Be!==0&&Ae!==null){n=Ae;var f=Gt;t:switch(Be){case 1:Be=0,Gt=null,Ei(e,n,f,1);break;case 2:case 9:if(hp(f)){Be=0,Gt=null,lh(n);break}n=function(){Be!==2&&Be!==9||Ve!==e||(Be=7),xn(e)},f.then(n,n);break e;case 3:Be=7;break e;case 4:Be=5;break e;case 7:hp(f)?(Be=0,Gt=null,lh(n)):(Be=0,Gt=null,Ei(e,n,f,7));break;case 5:var v=null;switch(Ae.tag){case 26:v=Ae.memoizedState;case 5:case 27:var k=Ae;if(v?Gh(v):k.stateNode.complete){Be=0,Gt=null;var T=k.sibling;if(T!==null)Ae=T;else{var z=k.return;z!==null?(Ae=z,ds(z)):Ae=null}break t}}Be=0,Gt=null,Ei(e,n,f,5);break;case 6:Be=0,Gt=null,Ei(e,n,f,6);break;case 8:Gu(),Je=6;break e;default:throw Error(l(462))}}AS();break}catch(F){th(e,F)}while(!0);return Nn=Na=null,B.H=s,B.A=d,Le=a,Ae!==null?0:(Ve=null,Ce=0,Dl(),Je)}function AS(){for(;Ae!==null&&!io();)rh(Ae)}function rh(e){var n=Om(e.alternate,e,qn);e.memoizedProps=e.pendingProps,n===null?ds(e):Ae=n}function lh(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=wm(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=wm(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:su(n);default:Nm(a,n),n=Ae=ip(n,qn),n=Om(a,n,qn)}e.memoizedProps=e.pendingProps,n===null?ds(e):Ae=n}function Ei(e,n,a,s){Nn=Na=null,su(n),yi=null,hr=0;var d=n.return;try{if(fS(e,d,n,a,Ce)){Je=1,Wl(e,Jt(a,e.current)),Ae=null;return}}catch(f){if(d!==null)throw Ae=d,f;Je=1,Wl(e,Jt(a,e.current)),Ae=null;return}n.flags&32768?(Oe||s===1?e=!0:Ai||(Ce&536870912)!==0?e=!1:(ia=e=!0,(s===2||s===9||s===3||s===6)&&(s=Ft.current,s!==null&&s.tag===13&&(s.flags|=16384))),sh(n,e)):ds(n)}function ds(e){var n=e;do{if((n.flags&32768)!==0){sh(n,ia);return}e=n.return;var a=hS(n.alternate,n,qn);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=e}while(n!==null);Je===0&&(Je=5)}function sh(e,n){do{var a=gS(e.alternate,e);if(a!==null){a.flags&=32767,Ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=a}while(e!==null);Je=6,Ae=null}function oh(e,n,a,s,d,f,v,k,T){e.cancelPendingCommit=null;do fs();while(ut!==0);if((Le&6)!==0)throw Error(l(327));if(n!==null){if(n===e.current)throw Error(l(177));if(f=n.lanes|n.childLanes,f|=Mo,ax(e,a,f,v,k,T),e===Ve&&(Ae=Ve=null,Ce=0),Ti=n,sa=e,Hn=a,Hu=f,Fu=d,Zm=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ES(ge,function(){return ph(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=B.T,B.T=null,d=X.p,X.p=2,v=Le,Le|=4;try{yS(e,n,a)}finally{Le=v,X.p=d,B.T=s}}ut=1,uh(),ch(),dh()}}function uh(){if(ut===1){ut=0;var e=sa,n=Ti,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var s=X.p;X.p=2;var d=Le;Le|=4;try{Fm(n,e);var f=ic,v=Xf(e.containerInfo),k=f.focusedElem,T=f.selectionRange;if(v!==k&&k&&k.ownerDocument&&Kf(k.ownerDocument.documentElement,k)){if(T!==null&&Oo(k)){var z=T.start,F=T.end;if(F===void 0&&(F=z),"selectionStart"in k)k.selectionStart=z,k.selectionEnd=Math.min(F,k.value.length);else{var Y=k.ownerDocument||document,U=Y&&Y.defaultView||window;if(U.getSelection){var q=U.getSelection(),oe=k.textContent.length,he=Math.min(T.start,oe),He=T.end===void 0?he:Math.min(T.end,oe);!q.extend&&he>He&&(v=He,He=he,he=v);var L=Qf(k,he),O=Qf(k,He);if(L&&O&&(q.rangeCount!==1||q.anchorNode!==L.node||q.anchorOffset!==L.offset||q.focusNode!==O.node||q.focusOffset!==O.offset)){var M=Y.createRange();M.setStart(L.node,L.offset),q.removeAllRanges(),he>He?(q.addRange(M),q.extend(O.node,O.offset)):(M.setEnd(O.node,O.offset),q.addRange(M))}}}}for(Y=[],q=k;q=q.parentNode;)q.nodeType===1&&Y.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof k.focus=="function"&&k.focus(),k=0;k<Y.length;k++){var G=Y[k];G.element.scrollLeft=G.left,G.element.scrollTop=G.top}}As=!!ac,ic=ac=null}finally{Le=d,X.p=s,B.T=a}}e.current=n,ut=2}}function ch(){if(ut===2){ut=0;var e=sa,n=Ti,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var s=X.p;X.p=2;var d=Le;Le|=4;try{Im(e,n.alternate,n)}finally{Le=d,X.p=s,B.T=a}}ut=3}}function dh(){if(ut===4||ut===3){ut=0,ro();var e=sa,n=Ti,a=Hn,s=Zm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ut=5:(ut=0,Ti=sa=null,fh(e,e.pendingLanes));var d=e.pendingLanes;if(d===0&&(la=null),uo(a),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(Tt,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=B.T,d=X.p,X.p=2,B.T=null;try{for(var f=e.onRecoverableError,v=0;v<s.length;v++){var k=s[v];f(k.value,{componentStack:k.stack})}}finally{B.T=n,X.p=d}}(Hn&3)!==0&&fs(),xn(e),d=e.pendingLanes,(a&261930)!==0&&(d&42)!==0?e===Vu?_r++:(_r=0,Vu=e):_r=0,Lr(0)}}function fh(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,pr(n)))}function fs(){return uh(),ch(),dh(),ph()}function ph(){if(ut!==5)return!1;var e=sa,n=Hu;Hu=0;var a=uo(Hn),s=B.T,d=X.p;try{X.p=32>a?32:a,B.T=null,a=Fu,Fu=null;var f=sa,v=Hn;if(ut=0,Ti=sa=null,Hn=0,(Le&6)!==0)throw Error(l(331));var k=Le;if(Le|=4,Km(f.current),Gm(f,f.current,v,a),Le=k,Lr(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(Tt,f)}catch{}return!0}finally{X.p=d,B.T=s,fh(e,n)}}function mh(e,n,a){n=Jt(a,n),n=ku(e.stateNode,n,2),e=ea(e,n,2),e!==null&&(Ji(e,2),xn(e))}function Ie(e,n,a){if(e.tag===3)mh(e,e,a);else for(;n!==null;){if(n.tag===3){mh(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(la===null||!la.has(s))){e=Jt(a,e),a=hm(2),s=ea(n,a,2),s!==null&&(gm(a,s,n,e),Ji(s,2),xn(s));break}}n=n.return}}function Qu(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new xS;var d=new Set;s.set(n,d)}else d=s.get(n),d===void 0&&(d=new Set,s.set(n,d));d.has(a)||(Uu=!0,d.add(a),e=jS.bind(null,e,n,a),n.then(e,e))}function jS(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ve===e&&(Ce&a)===a&&(Je===4||Je===3&&(Ce&62914560)===Ce&&300>jt()-ls?(Le&2)===0&&Ci(e,0):Pu|=a,ji===Ce&&(ji=0)),xn(e)}function hh(e,n){n===0&&(n=uf()),e=Ea(e,n),e!==null&&(Ji(e,n),xn(e))}function TS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),hh(e,a)}function CS(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,d=e.memoizedState;d!==null&&(a=d.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(l(314))}s!==null&&s.delete(n),hh(e,a)}function ES(e,n){return Xa(e,n)}var ps=null,Oi=null,Ku=!1,ms=!1,Xu=!1,ua=0;function xn(e){e!==Oi&&e.next===null&&(Oi===null?ps=Oi=e:Oi=Oi.next=e),ms=!0,Ku||(Ku=!0,DS())}function Lr(e,n){if(!Xu&&ms){Xu=!0;do for(var a=!1,s=ps;s!==null;){if(e!==0){var d=s.pendingLanes;if(d===0)var f=0;else{var v=s.suspendedLanes,k=s.pingedLanes;f=(1<<31-Fe(42|e)+1)-1,f&=d&~(v&~k),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,vh(s,f))}else f=Ce,f=bl(s,s===Ve?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Wi(s,f)||(a=!0,vh(s,f));s=s.next}while(a);Xu=!1}}function OS(){gh()}function gh(){ms=Ku=!1;var e=0;ua!==0&&PS()&&(e=ua);for(var n=jt(),a=null,s=ps;s!==null;){var d=s.next,f=yh(s,n);f===0?(s.next=null,a===null?ps=d:a.next=d,d===null&&(Oi=a)):(a=s,(e!==0||(f&3)!==0)&&(ms=!0)),s=d}ut!==0&&ut!==5||Lr(e),ua!==0&&(ua=0)}function yh(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,d=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-Fe(f),k=1<<v,T=d[v];T===-1?((k&a)===0||(k&s)!==0)&&(d[v]=nx(k,n)):T<=n&&(e.expiredLanes|=k),f&=~k}if(n=Ve,a=Ce,a=bl(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Be===2||Be===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Zi(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Wi(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&Zi(s),uo(a)){case 2:case 8:a=ne;break;case 32:a=ge;break;case 268435456:a=ze;break;default:a=ge}return s=bh.bind(null,e),a=Xa(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&Zi(s),e.callbackPriority=2,e.callbackNode=null,2}function bh(e,n){if(ut!==0&&ut!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(fs()&&e.callbackNode!==a)return null;var s=Ce;return s=bl(e,e===Ve?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Jm(e,s,n),yh(e,jt()),e.callbackNode!=null&&e.callbackNode===a?bh.bind(null,e):null)}function vh(e,n){if(fs())return null;Jm(e,n,!0)}function DS(){HS(function(){(Le&6)!==0?Xa(V,OS):gh()})}function $u(){if(ua===0){var e=mi;e===0&&(e=hl,hl<<=1,(hl&261888)===0&&(hl=256)),ua=e}return ua}function xh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:kl(""+e)}function Sh(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function NS(e,n,a,s,d){if(n==="submit"&&a&&a.stateNode===d){var f=xh((d[Nt]||null).action),v=s.submitter;v&&(n=(n=v[Nt]||null)?xh(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var k=new Tl("action","action",null,s,d);e.push({event:k,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ua!==0){var T=v?Sh(d,v):new FormData(d);gu(a,{pending:!0,data:T,method:d.method,action:f},null,T)}}else typeof f=="function"&&(k.preventDefault(),T=v?Sh(d,v):new FormData(d),gu(a,{pending:!0,data:T,method:d.method,action:f},f,T))},currentTarget:d}]})}}for(var Zu=0;Zu<Lo.length;Zu++){var Wu=Lo[Zu],_S=Wu.toLowerCase(),LS=Wu[0].toUpperCase()+Wu.slice(1);fn(_S,"on"+LS)}fn(Wf,"onAnimationEnd"),fn(Jf,"onAnimationIteration"),fn(ep,"onAnimationStart"),fn("dblclick","onDoubleClick"),fn("focusin","onFocus"),fn("focusout","onBlur"),fn(Xx,"onTransitionRun"),fn($x,"onTransitionStart"),fn(Zx,"onTransitionCancel"),fn(tp,"onTransitionEnd"),ei("onMouseEnter",["mouseout","mouseover"]),ei("onMouseLeave",["mouseout","mouseover"]),ei("onPointerEnter",["pointerout","pointerover"]),ei("onPointerLeave",["pointerout","pointerover"]),Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mr));function kh(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],d=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var k=s[v],T=k.instance,z=k.currentTarget;if(k=k.listener,T!==f&&d.isPropagationStopped())break e;f=k,d.currentTarget=z;try{f(d)}catch(F){Ol(F)}d.currentTarget=null,f=T}else for(v=0;v<s.length;v++){if(k=s[v],T=k.instance,z=k.currentTarget,k=k.listener,T!==f&&d.isPropagationStopped())break e;f=k,d.currentTarget=z;try{f(d)}catch(F){Ol(F)}d.currentTarget=null,f=T}}}}function je(e,n){var a=n[co];a===void 0&&(a=n[co]=new Set);var s=e+"__bubble";a.has(s)||(wh(n,e,2,!1),a.add(s))}function Ju(e,n,a){var s=0;n&&(s|=4),wh(a,e,s,n)}var hs="_reactListening"+Math.random().toString(36).slice(2);function ec(e){if(!e[hs]){e[hs]=!0,gf.forEach(function(a){a!=="selectionchange"&&(MS.has(a)||Ju(a,!1,e),Ju(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[hs]||(n[hs]=!0,Ju("selectionchange",!1,n))}}function wh(e,n,a,s){switch(Wh(n)){case 2:var d=ok;break;case 8:d=uk;break;default:d=hc}a=d.bind(null,n,a,e),d=void 0,!xo||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(d=!0),s?d!==void 0?e.addEventListener(n,a,{capture:!0,passive:d}):e.addEventListener(n,a,!0):d!==void 0?e.addEventListener(n,a,{passive:d}):e.addEventListener(n,a,!1)}function tc(e,n,a,s,d){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var k=s.stateNode.containerInfo;if(k===d)break;if(v===4)for(v=s.return;v!==null;){var T=v.tag;if((T===3||T===4)&&v.stateNode.containerInfo===d)return;v=v.return}for(;k!==null;){if(v=Za(k),v===null)return;if(T=v.tag,T===5||T===6||T===26||T===27){s=f=v;continue e}k=k.parentNode}}s=s.return}Ef(function(){var z=f,F=bo(a),Y=[];e:{var U=np.get(e);if(U!==void 0){var q=Tl,oe=e;switch(e){case"keypress":if(Al(a)===0)break e;case"keydown":case"keyup":q=Cx;break;case"focusin":oe="focus",q=Ao;break;case"focusout":oe="blur",q=Ao;break;case"beforeblur":case"afterblur":q=Ao;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=Nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=Dx;break;case Wf:case Jf:case ep:q=bx;break;case tp:q=_x;break;case"scroll":case"scrollend":q=px;break;case"wheel":q=Mx;break;case"copy":case"cut":case"paste":q=xx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=Lf;break;case"toggle":case"beforetoggle":q=Rx}var he=(n&4)!==0,He=!he&&(e==="scroll"||e==="scrollend"),L=he?U!==null?U+"Capture":null:U;he=[];for(var O=z,M;O!==null;){var G=O;if(M=G.stateNode,G=G.tag,G!==5&&G!==26&&G!==27||M===null||L===null||(G=nr(O,L),G!=null&&he.push(zr(O,G,M))),He)break;O=O.return}0<he.length&&(U=new q(U,oe,null,a,F),Y.push({event:U,listeners:he}))}}if((n&7)===0){e:{if(U=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",U&&a!==yo&&(oe=a.relatedTarget||a.fromElement)&&(Za(oe)||oe[$a]))break e;if((q||U)&&(U=F.window===F?F:(U=F.ownerDocument)?U.defaultView||U.parentWindow:window,q?(oe=a.relatedTarget||a.toElement,q=z,oe=oe?Za(oe):null,oe!==null&&(He=u(oe),he=oe.tag,oe!==He||he!==5&&he!==27&&he!==6)&&(oe=null)):(q=null,oe=z),q!==oe)){if(he=Nf,G="onMouseLeave",L="onMouseEnter",O="mouse",(e==="pointerout"||e==="pointerover")&&(he=Lf,G="onPointerLeave",L="onPointerEnter",O="pointer"),He=q==null?U:tr(q),M=oe==null?U:tr(oe),U=new he(G,O+"leave",q,a,F),U.target=He,U.relatedTarget=M,G=null,Za(F)===z&&(he=new he(L,O+"enter",oe,a,F),he.target=M,he.relatedTarget=He,G=he),He=G,q&&oe)t:{for(he=zS,L=q,O=oe,M=0,G=L;G;G=he(G))M++;G=0;for(var fe=O;fe;fe=he(fe))G++;for(;0<M-G;)L=he(L),M--;for(;0<G-M;)O=he(O),G--;for(;M--;){if(L===O||O!==null&&L===O.alternate){he=L;break t}L=he(L),O=he(O)}he=null}else he=null;q!==null&&Ah(Y,U,q,he,!1),oe!==null&&He!==null&&Ah(Y,He,oe,he,!0)}}e:{if(U=z?tr(z):window,q=U.nodeName&&U.nodeName.toLowerCase(),q==="select"||q==="input"&&U.type==="file")var Ne=qf;else if(Uf(U))if(Hf)Ne=Yx;else{Ne=Vx;var ue=Fx}else q=U.nodeName,!q||q.toLowerCase()!=="input"||U.type!=="checkbox"&&U.type!=="radio"?z&&go(z.elementType)&&(Ne=qf):Ne=Gx;if(Ne&&(Ne=Ne(e,z))){Pf(Y,Ne,a,F);break e}ue&&ue(e,U,z),e==="focusout"&&z&&U.type==="number"&&z.memoizedProps.value!=null&&ho(U,"number",U.value)}switch(ue=z?tr(z):window,e){case"focusin":(Uf(ue)||ue.contentEditable==="true")&&(li=ue,Do=z,cr=null);break;case"focusout":cr=Do=li=null;break;case"mousedown":No=!0;break;case"contextmenu":case"mouseup":case"dragend":No=!1,$f(Y,a,F);break;case"selectionchange":if(Kx)break;case"keydown":case"keyup":$f(Y,a,F)}var xe;if(To)e:{switch(e){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else ri?Bf(e,a)&&(Ee="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ee="onCompositionStart");Ee&&(Mf&&a.locale!=="ko"&&(ri||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&ri&&(xe=Of()):(Qn=F,So="value"in Qn?Qn.value:Qn.textContent,ri=!0)),ue=gs(z,Ee),0<ue.length&&(Ee=new _f(Ee,e,null,a,F),Y.push({event:Ee,listeners:ue}),xe?Ee.data=xe:(xe=If(a),xe!==null&&(Ee.data=xe)))),(xe=Ix?Ux(e,a):Px(e,a))&&(Ee=gs(z,"onBeforeInput"),0<Ee.length&&(ue=new _f("onBeforeInput","beforeinput",null,a,F),Y.push({event:ue,listeners:Ee}),ue.data=xe)),NS(Y,e,z,a,F)}kh(Y,n)})}function zr(e,n,a){return{instance:e,listener:n,currentTarget:a}}function gs(e,n){for(var a=n+"Capture",s=[];e!==null;){var d=e,f=d.stateNode;if(d=d.tag,d!==5&&d!==26&&d!==27||f===null||(d=nr(e,a),d!=null&&s.unshift(zr(e,d,f)),d=nr(e,n),d!=null&&s.push(zr(e,d,f))),e.tag===3)return s;e=e.return}return[]}function zS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ah(e,n,a,s,d){for(var f=n._reactName,v=[];a!==null&&a!==s;){var k=a,T=k.alternate,z=k.stateNode;if(k=k.tag,T!==null&&T===s)break;k!==5&&k!==26&&k!==27||z===null||(T=z,d?(z=nr(a,f),z!=null&&v.unshift(zr(a,z,T))):d||(z=nr(a,f),z!=null&&v.push(zr(a,z,T)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var RS=/\r\n?/g,BS=/\u0000|\uFFFD/g;function jh(e){return(typeof e=="string"?e:""+e).replace(RS,`
`).replace(BS,"")}function Th(e,n){return n=jh(n),jh(e)===n}function qe(e,n,a,s,d,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||ni(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&ni(e,""+s);break;case"className":xl(e,"class",s);break;case"tabIndex":xl(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":xl(e,a,s);break;case"style":Tf(e,s,f);break;case"data":if(n!=="object"){xl(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=kl(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&qe(e,n,"name",d.name,d,null),qe(e,n,"formEncType",d.formEncType,d,null),qe(e,n,"formMethod",d.formMethod,d,null),qe(e,n,"formTarget",d.formTarget,d,null)):(qe(e,n,"encType",d.encType,d,null),qe(e,n,"method",d.method,d,null),qe(e,n,"target",d.target,d,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=kl(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Cn);break;case"onScroll":s!=null&&je("scroll",e);break;case"onScrollEnd":s!=null&&je("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(l(61));if(a=s.__html,a!=null){if(d.children!=null)throw Error(l(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=kl(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":je("beforetoggle",e),je("toggle",e),vl(e,"popover",s);break;case"xlinkActuate":Tn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Tn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Tn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Tn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Tn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Tn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":vl(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=dx.get(a)||a,vl(e,a,s))}}function nc(e,n,a,s,d,f){switch(a){case"style":Tf(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(l(61));if(a=s.__html,a!=null){if(d.children!=null)throw Error(l(60));e.innerHTML=a}}break;case"children":typeof s=="string"?ni(e,s):(typeof s=="number"||typeof s=="bigint")&&ni(e,""+s);break;case"onScroll":s!=null&&je("scroll",e);break;case"onScrollEnd":s!=null&&je("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Cn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!yf.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(d=a.endsWith("Capture"),n=a.slice(2,d?a.length-7:void 0),f=e[Nt]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,d),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,d);break e}a in e?e[a]=s:s===!0?e.setAttribute(a,""):vl(e,a,s)}}}function bt(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":je("error",e),je("load",e);var s=!1,d=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":d=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,n));default:qe(e,n,f,v,a,null)}}d&&qe(e,n,"srcSet",a.srcSet,a,null),s&&qe(e,n,"src",a.src,a,null);return;case"input":je("invalid",e);var k=f=v=d=null,T=null,z=null;for(s in a)if(a.hasOwnProperty(s)){var F=a[s];if(F!=null)switch(s){case"name":d=F;break;case"type":v=F;break;case"checked":T=F;break;case"defaultChecked":z=F;break;case"value":f=F;break;case"defaultValue":k=F;break;case"children":case"dangerouslySetInnerHTML":if(F!=null)throw Error(l(137,n));break;default:qe(e,n,s,F,a,null)}}kf(e,f,k,T,z,v,d,!1);return;case"select":je("invalid",e),s=v=f=null;for(d in a)if(a.hasOwnProperty(d)&&(k=a[d],k!=null))switch(d){case"value":f=k;break;case"defaultValue":v=k;break;case"multiple":s=k;default:qe(e,n,d,k,a,null)}n=f,a=v,e.multiple=!!s,n!=null?ti(e,!!s,n,!1):a!=null&&ti(e,!!s,a,!0);return;case"textarea":je("invalid",e),f=d=s=null;for(v in a)if(a.hasOwnProperty(v)&&(k=a[v],k!=null))switch(v){case"value":s=k;break;case"defaultValue":d=k;break;case"children":f=k;break;case"dangerouslySetInnerHTML":if(k!=null)throw Error(l(91));break;default:qe(e,n,v,k,a,null)}Af(e,s,d,f);return;case"option":for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null)&&(T==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":qe(e,n,T,s,a,null));return;case"dialog":je("beforetoggle",e),je("toggle",e),je("cancel",e),je("close",e);break;case"iframe":case"object":je("load",e);break;case"video":case"audio":for(s=0;s<Mr.length;s++)je(Mr[s],e);break;case"image":je("error",e),je("load",e);break;case"details":je("toggle",e);break;case"embed":case"source":case"link":je("error",e),je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(z in a)if(a.hasOwnProperty(z)&&(s=a[z],s!=null))switch(z){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,n));default:qe(e,n,z,s,a,null)}return;default:if(go(n)){for(F in a)a.hasOwnProperty(F)&&(s=a[F],s!==void 0&&nc(e,n,F,s,a,void 0));return}}for(k in a)a.hasOwnProperty(k)&&(s=a[k],s!=null&&qe(e,n,k,s,a,null))}function IS(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var d=null,f=null,v=null,k=null,T=null,z=null,F=null;for(q in a){var Y=a[q];if(a.hasOwnProperty(q)&&Y!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":T=Y;default:s.hasOwnProperty(q)||qe(e,n,q,null,s,Y)}}for(var U in s){var q=s[U];if(Y=a[U],s.hasOwnProperty(U)&&(q!=null||Y!=null))switch(U){case"type":f=q;break;case"name":d=q;break;case"checked":z=q;break;case"defaultChecked":F=q;break;case"value":v=q;break;case"defaultValue":k=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(l(137,n));break;default:q!==Y&&qe(e,n,U,q,s,Y)}}mo(e,v,k,T,z,F,f,d);return;case"select":q=v=k=U=null;for(f in a)if(T=a[f],a.hasOwnProperty(f)&&T!=null)switch(f){case"value":break;case"multiple":q=T;default:s.hasOwnProperty(f)||qe(e,n,f,null,s,T)}for(d in s)if(f=s[d],T=a[d],s.hasOwnProperty(d)&&(f!=null||T!=null))switch(d){case"value":U=f;break;case"defaultValue":k=f;break;case"multiple":v=f;default:f!==T&&qe(e,n,d,f,s,T)}n=k,a=v,s=q,U!=null?ti(e,!!a,U,!1):!!s!=!!a&&(n!=null?ti(e,!!a,n,!0):ti(e,!!a,a?[]:"",!1));return;case"textarea":q=U=null;for(k in a)if(d=a[k],a.hasOwnProperty(k)&&d!=null&&!s.hasOwnProperty(k))switch(k){case"value":break;case"children":break;default:qe(e,n,k,null,s,d)}for(v in s)if(d=s[v],f=a[v],s.hasOwnProperty(v)&&(d!=null||f!=null))switch(v){case"value":U=d;break;case"defaultValue":q=d;break;case"children":break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(l(91));break;default:d!==f&&qe(e,n,v,d,s,f)}wf(e,U,q);return;case"option":for(var oe in a)U=a[oe],a.hasOwnProperty(oe)&&U!=null&&!s.hasOwnProperty(oe)&&(oe==="selected"?e.selected=!1:qe(e,n,oe,null,s,U));for(T in s)U=s[T],q=a[T],s.hasOwnProperty(T)&&U!==q&&(U!=null||q!=null)&&(T==="selected"?e.selected=U&&typeof U!="function"&&typeof U!="symbol":qe(e,n,T,U,s,q));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var he in a)U=a[he],a.hasOwnProperty(he)&&U!=null&&!s.hasOwnProperty(he)&&qe(e,n,he,null,s,U);for(z in s)if(U=s[z],q=a[z],s.hasOwnProperty(z)&&U!==q&&(U!=null||q!=null))switch(z){case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(l(137,n));break;default:qe(e,n,z,U,s,q)}return;default:if(go(n)){for(var He in a)U=a[He],a.hasOwnProperty(He)&&U!==void 0&&!s.hasOwnProperty(He)&&nc(e,n,He,void 0,s,U);for(F in s)U=s[F],q=a[F],!s.hasOwnProperty(F)||U===q||U===void 0&&q===void 0||nc(e,n,F,U,s,q);return}}for(var L in a)U=a[L],a.hasOwnProperty(L)&&U!=null&&!s.hasOwnProperty(L)&&qe(e,n,L,null,s,U);for(Y in s)U=s[Y],q=a[Y],!s.hasOwnProperty(Y)||U===q||U==null&&q==null||qe(e,n,Y,U,s,q)}function Ch(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function US(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var d=a[s],f=d.transferSize,v=d.initiatorType,k=d.duration;if(f&&k&&Ch(v)){for(v=0,k=d.responseEnd,s+=1;s<a.length;s++){var T=a[s],z=T.startTime;if(z>k)break;var F=T.transferSize,Y=T.initiatorType;F&&Ch(Y)&&(T=T.responseEnd,v+=F*(T<k?1:(k-z)/(T-z)))}if(--s,n+=8*(f+v)/(d.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ac=null,ic=null;function ys(e){return e.nodeType===9?e:e.ownerDocument}function Eh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Oh(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function rc(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var lc=null;function PS(){var e=window.event;return e&&e.type==="popstate"?e===lc?!1:(lc=e,!0):(lc=null,!1)}var Dh=typeof setTimeout=="function"?setTimeout:void 0,qS=typeof clearTimeout=="function"?clearTimeout:void 0,Nh=typeof Promise=="function"?Promise:void 0,HS=typeof queueMicrotask=="function"?queueMicrotask:typeof Nh<"u"?function(e){return Nh.resolve(null).then(e).catch(FS)}:Dh;function FS(e){setTimeout(function(){throw e})}function ca(e){return e==="head"}function _h(e,n){var a=n,s=0;do{var d=a.nextSibling;if(e.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(d),Li(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Rr(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Rr(a);for(var f=a.firstChild;f;){var v=f.nextSibling,k=f.nodeName;f[er]||k==="SCRIPT"||k==="STYLE"||k==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Rr(e.ownerDocument.body);a=d}while(a);Li(n)}function Lh(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function sc(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":sc(a),fo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function VS(e,n,a,s){for(;e.nodeType===1;){var d=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[er])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==d.rel||e.getAttribute("href")!==(d.href==null||d.href===""?null:d.href)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin)||e.getAttribute("title")!==(d.title==null?null:d.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(d.src==null?null:d.src)||e.getAttribute("type")!==(d.type==null?null:d.type)||e.getAttribute("crossorigin")!==(d.crossOrigin==null?null:d.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=d.name==null?null:""+d.name;if(d.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=rn(e.nextSibling),e===null)break}return null}function GS(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=rn(e.nextSibling),e===null))return null;return e}function Mh(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=rn(e.nextSibling),e===null))return null;return e}function oc(e){return e.data==="$?"||e.data==="$~"}function uc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function YS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function rn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var cc=null;function zh(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return rn(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Rh(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Bh(e,n,a){switch(n=ys(a),e){case"html":if(e=n.documentElement,!e)throw Error(l(452));return e;case"head":if(e=n.head,!e)throw Error(l(453));return e;case"body":if(e=n.body,!e)throw Error(l(454));return e;default:throw Error(l(451))}}function Rr(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);fo(e)}var ln=new Map,Ih=new Set;function bs(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Fn=X.d;X.d={f:QS,r:KS,D:XS,C:$S,L:ZS,m:WS,X:ek,S:JS,M:tk};function QS(){var e=Fn.f(),n=us();return e||n}function KS(e){var n=Wa(e);n!==null&&n.tag===5&&n.type==="form"?tm(n):Fn.r(e)}var Di=typeof document>"u"?null:document;function Uh(e,n,a){var s=Di;if(s&&typeof n=="string"&&n){var d=Zt(n);d='link[rel="'+e+'"][href="'+d+'"]',typeof a=="string"&&(d+='[crossorigin="'+a+'"]'),Ih.has(d)||(Ih.add(d),e={rel:e,crossOrigin:a,href:n},s.querySelector(d)===null&&(n=s.createElement("link"),bt(n,"link",e),dt(n),s.head.appendChild(n)))}}function XS(e){Fn.D(e),Uh("dns-prefetch",e,null)}function $S(e,n){Fn.C(e,n),Uh("preconnect",e,n)}function ZS(e,n,a){Fn.L(e,n,a);var s=Di;if(s&&e&&n){var d='link[rel="preload"][as="'+Zt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(d+='[imagesrcset="'+Zt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(d+='[imagesizes="'+Zt(a.imageSizes)+'"]')):d+='[href="'+Zt(e)+'"]';var f=d;switch(n){case"style":f=Ni(e);break;case"script":f=_i(e)}ln.has(f)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),ln.set(f,e),s.querySelector(d)!==null||n==="style"&&s.querySelector(Br(f))||n==="script"&&s.querySelector(Ir(f))||(n=s.createElement("link"),bt(n,"link",e),dt(n),s.head.appendChild(n)))}}function WS(e,n){Fn.m(e,n);var a=Di;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",d='link[rel="modulepreload"][as="'+Zt(s)+'"][href="'+Zt(e)+'"]',f=d;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=_i(e)}if(!ln.has(f)&&(e=y({rel:"modulepreload",href:e},n),ln.set(f,e),a.querySelector(d)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ir(f)))return}s=a.createElement("link"),bt(s,"link",e),dt(s),a.head.appendChild(s)}}}function JS(e,n,a){Fn.S(e,n,a);var s=Di;if(s&&e){var d=Ja(s).hoistableStyles,f=Ni(e);n=n||"default";var v=d.get(f);if(!v){var k={loading:0,preload:null};if(v=s.querySelector(Br(f)))k.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=ln.get(f))&&dc(e,a);var T=v=s.createElement("link");dt(T),bt(T,"link",e),T._p=new Promise(function(z,F){T.onload=z,T.onerror=F}),T.addEventListener("load",function(){k.loading|=1}),T.addEventListener("error",function(){k.loading|=2}),k.loading|=4,vs(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:k},d.set(f,v)}}}function ek(e,n){Fn.X(e,n);var a=Di;if(a&&e){var s=Ja(a).hoistableScripts,d=_i(e),f=s.get(d);f||(f=a.querySelector(Ir(d)),f||(e=y({src:e,async:!0},n),(n=ln.get(d))&&fc(e,n),f=a.createElement("script"),dt(f),bt(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(d,f))}}function tk(e,n){Fn.M(e,n);var a=Di;if(a&&e){var s=Ja(a).hoistableScripts,d=_i(e),f=s.get(d);f||(f=a.querySelector(Ir(d)),f||(e=y({src:e,async:!0,type:"module"},n),(n=ln.get(d))&&fc(e,n),f=a.createElement("script"),dt(f),bt(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(d,f))}}function Ph(e,n,a,s){var d=(d=ce.current)?bs(d):null;if(!d)throw Error(l(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Ni(a.href),a=Ja(d).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Ni(a.href);var f=Ja(d).hoistableStyles,v=f.get(e);if(v||(d=d.ownerDocument||d,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=d.querySelector(Br(e)))&&!f._p&&(v.instance=f,v.state.loading=5),ln.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ln.set(e,a),f||nk(d,e,a,v.state))),n&&s===null)throw Error(l(528,""));return v}if(n&&s!==null)throw Error(l(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=_i(a),a=Ja(d).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,e))}}function Ni(e){return'href="'+Zt(e)+'"'}function Br(e){return'link[rel="stylesheet"]['+e+"]"}function qh(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function nk(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),bt(n,"link",a),dt(n),e.head.appendChild(n))}function _i(e){return'[src="'+Zt(e)+'"]'}function Ir(e){return"script[async]"+e}function Hh(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+Zt(a.href)+'"]');if(s)return n.instance=s,dt(s),s;var d=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),dt(s),bt(s,"style",d),vs(s,a.precedence,e),n.instance=s;case"stylesheet":d=Ni(a.href);var f=e.querySelector(Br(d));if(f)return n.state.loading|=4,n.instance=f,dt(f),f;s=qh(a),(d=ln.get(d))&&dc(s,d),f=(e.ownerDocument||e).createElement("link"),dt(f);var v=f;return v._p=new Promise(function(k,T){v.onload=k,v.onerror=T}),bt(f,"link",s),n.state.loading|=4,vs(f,a.precedence,e),n.instance=f;case"script":return f=_i(a.src),(d=e.querySelector(Ir(f)))?(n.instance=d,dt(d),d):(s=a,(d=ln.get(f))&&(s=y({},a),fc(s,d)),e=e.ownerDocument||e,d=e.createElement("script"),dt(d),bt(d,"link",s),e.head.appendChild(d),n.instance=d);case"void":return null;default:throw Error(l(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,vs(s,a.precedence,e));return n.instance}function vs(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),d=s.length?s[s.length-1]:null,f=d,v=0;v<s.length;v++){var k=s[v];if(k.dataset.precedence===n)f=k;else if(f!==d)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function dc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function fc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var xs=null;function Fh(e,n,a){if(xs===null){var s=new Map,d=xs=new Map;d.set(a,s)}else d=xs,s=d.get(a),s||(s=new Map,d.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),d=0;d<a.length;d++){var f=a[d];if(!(f[er]||f[mt]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var k=s.get(v);k?k.push(f):s.set(v,[f])}}return s}function Vh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function ak(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Gh(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ik(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var d=Ni(s.href),f=n.querySelector(Br(d));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ss.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,dt(f);return}f=n.ownerDocument||n,s=qh(s),(d=ln.get(d))&&dc(s,d),f=f.createElement("link"),dt(f);var v=f;v._p=new Promise(function(k,T){v.onload=k,v.onerror=T}),bt(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ss.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var pc=0;function rk(e,n){return e.stylesheets&&e.count===0&&ws(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&ws(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&pc===0&&(pc=62500*US());var d=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ws(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>pc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(d)}}:null}function Ss(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ws(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var ks=null;function ws(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ks=new Map,n.forEach(lk,e),ks=null,Ss.call(e))}function lk(e,n){if(!(n.state.loading&4)){var a=ks.get(e);if(a)var s=a.get(null);else{a=new Map,ks.set(e,a);for(var d=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<d.length;f++){var v=d[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}d=n.instance,v=d.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,d),a.set(v,d),this.count++,s=Ss.bind(this),d.addEventListener("load",s),d.addEventListener("error",s),f?f.parentNode.insertBefore(d,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(d,e.firstChild)),n.state.loading|=4}}var Ur={$$typeof:I,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function sk(e,n,a,s,d,f,v,k,T){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=so(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=so(0),this.hiddenUpdates=so(null),this.identifierPrefix=s,this.onUncaughtError=d,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=T,this.incompleteTransitions=new Map}function Yh(e,n,a,s,d,f,v,k,T,z,F,Y){return e=new sk(e,n,a,v,T,z,F,Y,k),n=1,f===!0&&(n|=24),f=Ht(3,null,null,n),e.current=f,f.stateNode=e,n=Yo(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},$o(f),e}function Qh(e){return e?(e=ui,e):ui}function Kh(e,n,a,s,d,f){d=Qh(d),s.context===null?s.context=d:s.pendingContext=d,s=Jn(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ea(e,s,n),a!==null&&(Bt(a,e,n),yr(a,e,n))}function Xh(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function mc(e,n){Xh(e,n),(e=e.alternate)&&Xh(e,n)}function $h(e){if(e.tag===13||e.tag===31){var n=Ea(e,67108864);n!==null&&Bt(n,e,67108864),mc(e,67108864)}}function Zh(e){if(e.tag===13||e.tag===31){var n=Qt();n=oo(n);var a=Ea(e,n);a!==null&&Bt(a,e,n),mc(e,n)}}var As=!0;function ok(e,n,a,s){var d=B.T;B.T=null;var f=X.p;try{X.p=2,hc(e,n,a,s)}finally{X.p=f,B.T=d}}function uk(e,n,a,s){var d=B.T;B.T=null;var f=X.p;try{X.p=8,hc(e,n,a,s)}finally{X.p=f,B.T=d}}function hc(e,n,a,s){if(As){var d=gc(s);if(d===null)tc(e,n,s,js,a),Jh(e,s);else if(dk(d,e,n,a,s))s.stopPropagation();else if(Jh(e,s),n&4&&-1<ck.indexOf(e)){for(;d!==null;){var f=Wa(d);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=wa(f.pendingLanes);if(v!==0){var k=f;for(k.pendingLanes|=2,k.entangledLanes|=2;v;){var T=1<<31-Fe(v);k.entanglements[1]|=T,v&=~T}xn(f),(Le&6)===0&&(ss=jt()+500,Lr(0))}}break;case 31:case 13:k=Ea(f,2),k!==null&&Bt(k,f,2),us(),mc(f,2)}if(f=gc(s),f===null&&tc(e,n,s,js,a),f===d)break;d=f}d!==null&&s.stopPropagation()}else tc(e,n,s,null,a)}}function gc(e){return e=bo(e),yc(e)}var js=null;function yc(e){if(js=null,e=Za(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=c(n),e!==null)return e;e=null}else if(a===31){if(e=p(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return js=e,null}function Wh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lo()){case V:return 2;case ne:return 8;case ge:case we:return 32;case ze:return 268435456;default:return 32}default:return 32}}var bc=!1,da=null,fa=null,pa=null,Pr=new Map,qr=new Map,ma=[],ck="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jh(e,n){switch(e){case"focusin":case"focusout":da=null;break;case"dragenter":case"dragleave":fa=null;break;case"mouseover":case"mouseout":pa=null;break;case"pointerover":case"pointerout":Pr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":qr.delete(n.pointerId)}}function Hr(e,n,a,s,d,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[d]},n!==null&&(n=Wa(n),n!==null&&$h(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,d!==null&&n.indexOf(d)===-1&&n.push(d),e)}function dk(e,n,a,s,d){switch(n){case"focusin":return da=Hr(da,e,n,a,s,d),!0;case"dragenter":return fa=Hr(fa,e,n,a,s,d),!0;case"mouseover":return pa=Hr(pa,e,n,a,s,d),!0;case"pointerover":var f=d.pointerId;return Pr.set(f,Hr(Pr.get(f)||null,e,n,a,s,d)),!0;case"gotpointercapture":return f=d.pointerId,qr.set(f,Hr(qr.get(f)||null,e,n,a,s,d)),!0}return!1}function eg(e){var n=Za(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=c(a),n!==null){e.blockedOn=n,mf(e.priority,function(){Zh(a)});return}}else if(n===31){if(n=p(a),n!==null){e.blockedOn=n,mf(e.priority,function(){Zh(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ts(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=gc(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);yo=s,a.target.dispatchEvent(s),yo=null}else return n=Wa(a),n!==null&&$h(n),e.blockedOn=a,!1;n.shift()}return!0}function tg(e,n,a){Ts(e)&&a.delete(n)}function fk(){bc=!1,da!==null&&Ts(da)&&(da=null),fa!==null&&Ts(fa)&&(fa=null),pa!==null&&Ts(pa)&&(pa=null),Pr.forEach(tg),qr.forEach(tg)}function Cs(e,n){e.blockedOn===n&&(e.blockedOn=null,bc||(bc=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,fk)))}var Es=null;function ng(e){Es!==e&&(Es=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Es===e&&(Es=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],d=e[n+2];if(typeof s!="function"){if(yc(s||a)===null)continue;break}var f=Wa(a);f!==null&&(e.splice(n,3),n-=3,gu(f,{pending:!0,data:d,method:a.method,action:s},s,d))}}))}function Li(e){function n(T){return Cs(T,e)}da!==null&&Cs(da,e),fa!==null&&Cs(fa,e),pa!==null&&Cs(pa,e),Pr.forEach(n),qr.forEach(n);for(var a=0;a<ma.length;a++){var s=ma[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<ma.length&&(a=ma[0],a.blockedOn===null);)eg(a),a.blockedOn===null&&ma.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var d=a[s],f=a[s+1],v=d[Nt]||null;if(typeof f=="function")v||ng(a);else if(v){var k=null;if(f&&f.hasAttribute("formAction")){if(d=f,v=f[Nt]||null)k=v.formAction;else if(yc(d)!==null)continue}else k=v.action;typeof k=="function"?a[s+1]=k:(a.splice(s,3),s-=3),ng(a)}}}function ag(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return d=v})},focusReset:"manual",scroll:"manual"})}function n(){d!==null&&(d(),d=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,d=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),d!==null&&(d(),d=null)}}}function vc(e){this._internalRoot=e}Os.prototype.render=vc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(l(409));var a=n.current,s=Qt();Kh(a,s,e,n,null,null)},Os.prototype.unmount=vc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Kh(e.current,2,null,e,null,null),us(),n[$a]=null}};function Os(e){this._internalRoot=e}Os.prototype.unstable_scheduleHydration=function(e){if(e){var n=pf();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ma.length&&n!==0&&n<ma[a].priority;a++);ma.splice(a,0,e),a===0&&eg(e)}};var ig=i.version;if(ig!=="19.2.4")throw Error(l(527,ig,"19.2.4"));X.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=h(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var pk={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ds=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ds.isDisabled&&Ds.supportsFiber)try{Tt=Ds.inject(pk),ot=Ds}catch{}}return Vr.createRoot=function(e,n){if(!o(e))throw Error(l(299));var a=!1,s="",d=dm,f=fm,v=pm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(d=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Yh(e,1,!1,null,null,a,s,null,d,f,v,ag),e[$a]=n.current,ec(e),new vc(n)},Vr.hydrateRoot=function(e,n,a){if(!o(e))throw Error(l(299));var s=!1,d="",f=dm,v=fm,k=pm,T=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(d=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(k=a.onRecoverableError),a.formState!==void 0&&(T=a.formState)),n=Yh(e,1,!0,n,a??null,s,d,T,f,v,k,ag),n.context=Qh(null),a=n.current,s=Qt(),s=oo(s),d=Jn(s),d.callback=null,ea(a,d,s),a=s,n.current.lanes=a,Ji(n,a),xn(n),e[$a]=n.current,ec(e),new Os(n)},Vr.version="19.2.4",Vr}var mg;function Ak(){if(mg)return kc.exports;mg=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(i){console.error(i)}}return t(),kc.exports=wk(),kc.exports}var hg=Ak();tb();function tl(){return tl=Object.assign?Object.assign.bind():function(t){for(var i=1;i<arguments.length;i++){var r=arguments[i];for(var l in r)Object.prototype.hasOwnProperty.call(r,l)&&(t[l]=r[l])}return t},tl.apply(this,arguments)}var ya;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(ya||(ya={}));const gg="popstate";function jk(t){t===void 0&&(t={});function i(l,o){let{pathname:u,search:c,hash:p}=l.location;return Jc("",{pathname:u,search:c,hash:p},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function r(l,o){return typeof o=="string"?o:Fs(o)}return Ck(i,r,null,t)}function nt(t,i){if(t===!1||t===null||typeof t>"u")throw new Error(i)}function Cd(t,i){if(!t){typeof console<"u"&&console.warn(i);try{throw new Error(i)}catch{}}}function Tk(){return Math.random().toString(36).substr(2,8)}function yg(t,i){return{usr:t.state,key:t.key,idx:i}}function Jc(t,i,r,l){return r===void 0&&(r=null),tl({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof i=="string"?Vi(i):i,{state:r,key:i&&i.key||l||Tk()})}function Fs(t){let{pathname:i="/",search:r="",hash:l=""}=t;return r&&r!=="?"&&(i+=r.charAt(0)==="?"?r:"?"+r),l&&l!=="#"&&(i+=l.charAt(0)==="#"?l:"#"+l),i}function Vi(t){let i={};if(t){let r=t.indexOf("#");r>=0&&(i.hash=t.substr(r),t=t.substr(0,r));let l=t.indexOf("?");l>=0&&(i.search=t.substr(l),t=t.substr(0,l)),t&&(i.pathname=t)}return i}function Ck(t,i,r,l){l===void 0&&(l={});let{window:o=document.defaultView,v5Compat:u=!1}=l,c=o.history,p=ya.Pop,m=null,h=g();h==null&&(h=0,c.replaceState(tl({},c.state,{idx:h}),""));function g(){return(c.state||{idx:null}).idx}function y(){p=ya.Pop;let D=g(),E=D==null?null:D-h;h=D,m&&m({action:p,location:N.location,delta:E})}function S(D,E){p=ya.Push;let P=Jc(N.location,D,E);h=g()+1;let I=yg(P,h),K=N.createHref(P);try{c.pushState(I,"",K)}catch(te){if(te instanceof DOMException&&te.name==="DataCloneError")throw te;o.location.assign(K)}u&&m&&m({action:p,location:N.location,delta:1})}function x(D,E){p=ya.Replace;let P=Jc(N.location,D,E);h=g();let I=yg(P,h),K=N.createHref(P);c.replaceState(I,"",K),u&&m&&m({action:p,location:N.location,delta:0})}function A(D){let E=o.location.origin!=="null"?o.location.origin:o.location.href,P=typeof D=="string"?D:Fs(D);return P=P.replace(/ $/,"%20"),nt(E,"No window.location.(origin|href) available to create URL for href: "+P),new URL(P,E)}let N={get action(){return p},get location(){return t(o,c)},listen(D){if(m)throw new Error("A history only accepts one active listener");return o.addEventListener(gg,y),m=D,()=>{o.removeEventListener(gg,y),m=null}},createHref(D){return i(o,D)},createURL:A,encodeLocation(D){let E=A(D);return{pathname:E.pathname,search:E.search,hash:E.hash}},push:S,replace:x,go(D){return c.go(D)}};return N}var bg;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(bg||(bg={}));function Ek(t,i,r){return r===void 0&&(r="/"),Ok(t,i,r)}function Ok(t,i,r,l){let o=typeof i=="string"?Vi(i):i,u=Ed(o.pathname||"/",r);if(u==null)return null;let c=nb(t);Dk(c);let p=null;for(let m=0;p==null&&m<c.length;++m){let h=Hk(u);p=Uk(c[m],h)}return p}function nb(t,i,r,l){i===void 0&&(i=[]),r===void 0&&(r=[]),l===void 0&&(l="");let o=(u,c,p)=>{let m={relativePath:p===void 0?u.path||"":p,caseSensitive:u.caseSensitive===!0,childrenIndex:c,route:u};m.relativePath.startsWith("/")&&(nt(m.relativePath.startsWith(l),'Absolute route path "'+m.relativePath+'" nested under path '+('"'+l+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),m.relativePath=m.relativePath.slice(l.length));let h=va([l,m.relativePath]),g=r.concat(m);u.children&&u.children.length>0&&(nt(u.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+h+'".')),nb(u.children,i,g,h)),!(u.path==null&&!u.index)&&i.push({path:h,score:Bk(h,u.index),routesMeta:g})};return t.forEach((u,c)=>{var p;if(u.path===""||!((p=u.path)!=null&&p.includes("?")))o(u,c);else for(let m of ab(u.path))o(u,c,m)}),i}function ab(t){let i=t.split("/");if(i.length===0)return[];let[r,...l]=i,o=r.endsWith("?"),u=r.replace(/\?$/,"");if(l.length===0)return o?[u,""]:[u];let c=ab(l.join("/")),p=[];return p.push(...c.map(m=>m===""?u:[u,m].join("/"))),o&&p.push(...c),p.map(m=>t.startsWith("/")&&m===""?"/":m)}function Dk(t){t.sort((i,r)=>i.score!==r.score?r.score-i.score:Ik(i.routesMeta.map(l=>l.childrenIndex),r.routesMeta.map(l=>l.childrenIndex)))}const Nk=/^:[\w-]+$/,_k=3,Lk=2,Mk=1,zk=10,Rk=-2,vg=t=>t==="*";function Bk(t,i){let r=t.split("/"),l=r.length;return r.some(vg)&&(l+=Rk),i&&(l+=Lk),r.filter(o=>!vg(o)).reduce((o,u)=>o+(Nk.test(u)?_k:u===""?Mk:zk),l)}function Ik(t,i){return t.length===i.length&&t.slice(0,-1).every((l,o)=>l===i[o])?t[t.length-1]-i[i.length-1]:0}function Uk(t,i,r){let{routesMeta:l}=t,o={},u="/",c=[];for(let p=0;p<l.length;++p){let m=l[p],h=p===l.length-1,g=u==="/"?i:i.slice(u.length)||"/",y=Pk({path:m.relativePath,caseSensitive:m.caseSensitive,end:h},g),S=m.route;if(!y)return null;Object.assign(o,y.params),c.push({params:o,pathname:va([u,y.pathname]),pathnameBase:Qk(va([u,y.pathnameBase])),route:S}),y.pathnameBase!=="/"&&(u=va([u,y.pathnameBase]))}return c}function Pk(t,i){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[r,l]=qk(t.path,t.caseSensitive,t.end),o=i.match(r);if(!o)return null;let u=o[0],c=u.replace(/(.)\/+$/,"$1"),p=o.slice(1);return{params:l.reduce((h,g,y)=>{let{paramName:S,isOptional:x}=g;if(S==="*"){let N=p[y]||"";c=u.slice(0,u.length-N.length).replace(/(.)\/+$/,"$1")}const A=p[y];return x&&!A?h[S]=void 0:h[S]=(A||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:c,pattern:t}}function qk(t,i,r){i===void 0&&(i=!1),r===void 0&&(r=!0),Cd(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let l=[],o="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,p,m)=>(l.push({paramName:p,isOptional:m!=null}),m?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(l.push({paramName:"*"}),o+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?o+="\\/*$":t!==""&&t!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,i?void 0:"i"),l]}function Hk(t){try{return t.split("/").map(i=>decodeURIComponent(i).replace(/\//g,"%2F")).join("/")}catch(i){return Cd(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+i+").")),t}}function Ed(t,i){if(i==="/")return t;if(!t.toLowerCase().startsWith(i.toLowerCase()))return null;let r=i.endsWith("/")?i.length-1:i.length,l=t.charAt(r);return l&&l!=="/"?null:t.slice(r)||"/"}const Fk=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Vk=t=>Fk.test(t);function Gk(t,i){i===void 0&&(i="/");let{pathname:r,search:l="",hash:o=""}=typeof t=="string"?Vi(t):t,u;if(r)if(Vk(r))u=r;else{if(r.includes("//")){let c=r;r=r.replace(/\/\/+/g,"/"),Cd(!1,"Pathnames cannot have embedded double slashes - normalizing "+(c+" -> "+r))}r.startsWith("/")?u=xg(r.substring(1),"/"):u=xg(r,i)}else u=i;return{pathname:u,search:Kk(l),hash:Xk(o)}}function xg(t,i){let r=i.replace(/\/+$/,"").split("/");return t.split("/").forEach(o=>{o===".."?r.length>1&&r.pop():o!=="."&&r.push(o)}),r.length>1?r.join("/"):"/"}function Tc(t,i,r,l){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+i+"` field ["+JSON.stringify(l)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Yk(t){return t.filter((i,r)=>r===0||i.route.path&&i.route.path.length>0)}function Od(t,i){let r=Yk(t);return i?r.map((l,o)=>o===r.length-1?l.pathname:l.pathnameBase):r.map(l=>l.pathnameBase)}function Dd(t,i,r,l){l===void 0&&(l=!1);let o;typeof t=="string"?o=Vi(t):(o=tl({},t),nt(!o.pathname||!o.pathname.includes("?"),Tc("?","pathname","search",o)),nt(!o.pathname||!o.pathname.includes("#"),Tc("#","pathname","hash",o)),nt(!o.search||!o.search.includes("#"),Tc("#","search","hash",o)));let u=t===""||o.pathname==="",c=u?"/":o.pathname,p;if(c==null)p=r;else{let y=i.length-1;if(!l&&c.startsWith("..")){let S=c.split("/");for(;S[0]==="..";)S.shift(),y-=1;o.pathname=S.join("/")}p=y>=0?i[y]:"/"}let m=Gk(o,p),h=c&&c!=="/"&&c.endsWith("/"),g=(u||c===".")&&r.endsWith("/");return!m.pathname.endsWith("/")&&(h||g)&&(m.pathname+="/"),m}const va=t=>t.join("/").replace(/\/\/+/g,"/"),Qk=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),Kk=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,Xk=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function $k(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const ib=["post","put","patch","delete"];new Set(ib);const Zk=["get",...ib];new Set(Zk);function nl(){return nl=Object.assign?Object.assign.bind():function(t){for(var i=1;i<arguments.length;i++){var r=arguments[i];for(var l in r)Object.prototype.hasOwnProperty.call(r,l)&&(t[l]=r[l])}return t},nl.apply(this,arguments)}const Nd=$.createContext(null),Wk=$.createContext(null),xa=$.createContext(null),Xs=$.createContext(null),kn=$.createContext({outlet:null,matches:[],isDataRoute:!1}),rb=$.createContext(null);function Jk(t,i){let{relative:r}=i===void 0?{}:i;Gi()||nt(!1);let{basename:l,navigator:o}=$.useContext(xa),{hash:u,pathname:c,search:p}=ob(t,{relative:r}),m=c;return l!=="/"&&(m=c==="/"?l:va([l,c])),o.createHref({pathname:m,search:p,hash:u})}function Gi(){return $.useContext(Xs)!=null}function Sa(){return Gi()||nt(!1),$.useContext(Xs).location}function lb(t){$.useContext(xa).static||$.useLayoutEffect(t)}function sb(){let{isDataRoute:t}=$.useContext(kn);return t?m1():e1()}function e1(){Gi()||nt(!1);let t=$.useContext(Nd),{basename:i,future:r,navigator:l}=$.useContext(xa),{matches:o}=$.useContext(kn),{pathname:u}=Sa(),c=JSON.stringify(Od(o,r.v7_relativeSplatPath)),p=$.useRef(!1);return lb(()=>{p.current=!0}),$.useCallback(function(h,g){if(g===void 0&&(g={}),!p.current)return;if(typeof h=="number"){l.go(h);return}let y=Dd(h,JSON.parse(c),u,g.relative==="path");t==null&&i!=="/"&&(y.pathname=y.pathname==="/"?i:va([i,y.pathname])),(g.replace?l.replace:l.push)(y,g.state,g)},[i,l,c,u,t])}const t1=$.createContext(null);function n1(t){let i=$.useContext(kn).outlet;return i&&$.createElement(t1.Provider,{value:t},i)}function Yi(){let{matches:t}=$.useContext(kn),i=t[t.length-1];return i?i.params:{}}function ob(t,i){let{relative:r}=i===void 0?{}:i,{future:l}=$.useContext(xa),{matches:o}=$.useContext(kn),{pathname:u}=Sa(),c=JSON.stringify(Od(o,l.v7_relativeSplatPath));return $.useMemo(()=>Dd(t,JSON.parse(c),u,r==="path"),[t,c,u,r])}function a1(t,i){return i1(t,i)}function i1(t,i,r,l){Gi()||nt(!1);let{navigator:o}=$.useContext(xa),{matches:u}=$.useContext(kn),c=u[u.length-1],p=c?c.params:{};c&&c.pathname;let m=c?c.pathnameBase:"/";c&&c.route;let h=Sa(),g;if(i){var y;let D=typeof i=="string"?Vi(i):i;m==="/"||(y=D.pathname)!=null&&y.startsWith(m)||nt(!1),g=D}else g=h;let S=g.pathname||"/",x=S;if(m!=="/"){let D=m.replace(/^\//,"").split("/");x="/"+S.replace(/^\//,"").split("/").slice(D.length).join("/")}let A=Ek(t,{pathname:x}),N=u1(A&&A.map(D=>Object.assign({},D,{params:Object.assign({},p,D.params),pathname:va([m,o.encodeLocation?o.encodeLocation(D.pathname).pathname:D.pathname]),pathnameBase:D.pathnameBase==="/"?m:va([m,o.encodeLocation?o.encodeLocation(D.pathnameBase).pathname:D.pathnameBase])})),u,r,l);return i&&N?$.createElement(Xs.Provider,{value:{location:nl({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:ya.Pop}},N):N}function r1(){let t=p1(),i=$k(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),r=t instanceof Error?t.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return $.createElement($.Fragment,null,$.createElement("h2",null,"Unexpected Application Error!"),$.createElement("h3",{style:{fontStyle:"italic"}},i),r?$.createElement("pre",{style:o},r):null,null)}const l1=$.createElement(r1,null);class s1 extends $.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,r){return r.location!==i.location||r.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:r.error,location:r.location,revalidation:i.revalidation||r.revalidation}}componentDidCatch(i,r){console.error("React Router caught the following error during render",i,r)}render(){return this.state.error!==void 0?$.createElement(kn.Provider,{value:this.props.routeContext},$.createElement(rb.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function o1(t){let{routeContext:i,match:r,children:l}=t,o=$.useContext(Nd);return o&&o.static&&o.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=r.route.id),$.createElement(kn.Provider,{value:i},l)}function u1(t,i,r,l){var o;if(i===void 0&&(i=[]),r===void 0&&(r=null),l===void 0&&(l=null),t==null){var u;if(!r)return null;if(r.errors)t=r.matches;else if((u=l)!=null&&u.v7_partialHydration&&i.length===0&&!r.initialized&&r.matches.length>0)t=r.matches;else return null}let c=t,p=(o=r)==null?void 0:o.errors;if(p!=null){let g=c.findIndex(y=>y.route.id&&p?.[y.route.id]!==void 0);g>=0||nt(!1),c=c.slice(0,Math.min(c.length,g+1))}let m=!1,h=-1;if(r&&l&&l.v7_partialHydration)for(let g=0;g<c.length;g++){let y=c[g];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(h=g),y.route.id){let{loaderData:S,errors:x}=r,A=y.route.loader&&S[y.route.id]===void 0&&(!x||x[y.route.id]===void 0);if(y.route.lazy||A){m=!0,h>=0?c=c.slice(0,h+1):c=[c[0]];break}}}return c.reduceRight((g,y,S)=>{let x,A=!1,N=null,D=null;r&&(x=p&&y.route.id?p[y.route.id]:void 0,N=y.route.errorElement||l1,m&&(h<0&&S===0?(h1("route-fallback"),A=!0,D=null):h===S&&(A=!0,D=y.route.hydrateFallbackElement||null)));let E=i.concat(c.slice(0,S+1)),P=()=>{let I;return x?I=N:A?I=D:y.route.Component?I=$.createElement(y.route.Component,null):y.route.element?I=y.route.element:I=g,$.createElement(o1,{match:y,routeContext:{outlet:g,matches:E,isDataRoute:r!=null},children:I})};return r&&(y.route.ErrorBoundary||y.route.errorElement||S===0)?$.createElement(s1,{location:r.location,revalidation:r.revalidation,component:N,error:x,children:P(),routeContext:{outlet:null,matches:E,isDataRoute:!0}}):P()},null)}var ub=(function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t})(ub||{}),cb=(function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t})(cb||{});function c1(t){let i=$.useContext(Nd);return i||nt(!1),i}function d1(t){let i=$.useContext(Wk);return i||nt(!1),i}function f1(t){let i=$.useContext(kn);return i||nt(!1),i}function db(t){let i=f1(),r=i.matches[i.matches.length-1];return r.route.id||nt(!1),r.route.id}function p1(){var t;let i=$.useContext(rb),r=d1(),l=db();return i!==void 0?i:(t=r.errors)==null?void 0:t[l]}function m1(){let{router:t}=c1(ub.UseNavigateStable),i=db(cb.UseNavigateStable),r=$.useRef(!1);return lb(()=>{r.current=!0}),$.useCallback(function(o,u){u===void 0&&(u={}),r.current&&(typeof o=="number"?t.navigate(o):t.navigate(o,nl({fromRouteId:i},u)))},[t,i])}const Sg={};function h1(t,i,r){Sg[t]||(Sg[t]=!0)}function g1(t,i){t?.v7_startTransition,t?.v7_relativeSplatPath}function fb(t){let{to:i,replace:r,state:l,relative:o}=t;Gi()||nt(!1);let{future:u,static:c}=$.useContext(xa),{matches:p}=$.useContext(kn),{pathname:m}=Sa(),h=sb(),g=Dd(i,Od(p,u.v7_relativeSplatPath),m,o==="path"),y=JSON.stringify(g);return $.useEffect(()=>h(JSON.parse(y),{replace:r,state:l,relative:o}),[h,y,o,r,l]),null}function y1(t){return n1(t.context)}function vt(t){nt(!1)}function b1(t){let{basename:i="/",children:r=null,location:l,navigationType:o=ya.Pop,navigator:u,static:c=!1,future:p}=t;Gi()&&nt(!1);let m=i.replace(/^\/*/,"/"),h=$.useMemo(()=>({basename:m,navigator:u,static:c,future:nl({v7_relativeSplatPath:!1},p)}),[m,p,u,c]);typeof l=="string"&&(l=Vi(l));let{pathname:g="/",search:y="",hash:S="",state:x=null,key:A="default"}=l,N=$.useMemo(()=>{let D=Ed(g,m);return D==null?null:{location:{pathname:D,search:y,hash:S,state:x,key:A},navigationType:o}},[m,g,y,S,x,A,o]);return N==null?null:$.createElement(xa.Provider,{value:h},$.createElement(Xs.Provider,{children:r,value:N}))}function v1(t){let{children:i,location:r}=t;return a1(ed(i),r)}new Promise(()=>{});function ed(t,i){i===void 0&&(i=[]);let r=[];return $.Children.forEach(t,(l,o)=>{if(!$.isValidElement(l))return;let u=[...i,o];if(l.type===$.Fragment){r.push.apply(r,ed(l.props.children,u));return}l.type!==vt&&nt(!1),!l.props.index||!l.props.children||nt(!1);let c={id:l.props.id||u.join("-"),caseSensitive:l.props.caseSensitive,element:l.props.element,Component:l.props.Component,index:l.props.index,path:l.props.path,loader:l.props.loader,action:l.props.action,errorElement:l.props.errorElement,ErrorBoundary:l.props.ErrorBoundary,hasErrorBoundary:l.props.ErrorBoundary!=null||l.props.errorElement!=null,shouldRevalidate:l.props.shouldRevalidate,handle:l.props.handle,lazy:l.props.lazy};l.props.children&&(c.children=ed(l.props.children,u)),r.push(c)}),r}function td(){return td=Object.assign?Object.assign.bind():function(t){for(var i=1;i<arguments.length;i++){var r=arguments[i];for(var l in r)Object.prototype.hasOwnProperty.call(r,l)&&(t[l]=r[l])}return t},td.apply(this,arguments)}function x1(t,i){if(t==null)return{};var r={},l=Object.keys(t),o,u;for(u=0;u<l.length;u++)o=l[u],!(i.indexOf(o)>=0)&&(r[o]=t[o]);return r}function S1(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function k1(t,i){return t.button===0&&(!i||i==="_self")&&!S1(t)}const w1=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],A1="6";try{window.__reactRouterVersion=A1}catch{}const j1="startTransition",kg=vk[j1];function T1(t){let{basename:i,children:r,future:l,window:o}=t,u=$.useRef();u.current==null&&(u.current=jk({window:o,v5Compat:!0}));let c=u.current,[p,m]=$.useState({action:c.action,location:c.location}),{v7_startTransition:h}=l||{},g=$.useCallback(y=>{h&&kg?kg(()=>m(y)):m(y)},[m,h]);return $.useLayoutEffect(()=>c.listen(g),[c,g]),$.useEffect(()=>g1(l),[l]),$.createElement(b1,{basename:i,children:r,location:p.location,navigationType:p.action,navigator:c,future:l})}const C1=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",E1=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ze=$.forwardRef(function(i,r){let{onClick:l,relative:o,reloadDocument:u,replace:c,state:p,target:m,to:h,preventScrollReset:g,viewTransition:y}=i,S=x1(i,w1),{basename:x}=$.useContext(xa),A,N=!1;if(typeof h=="string"&&E1.test(h)&&(A=h,C1))try{let I=new URL(window.location.href),K=h.startsWith("//")?new URL(I.protocol+h):new URL(h),te=Ed(K.pathname,x);K.origin===I.origin&&te!=null?h=te+K.search+K.hash:N=!0}catch{}let D=Jk(h,{relative:o}),E=O1(h,{replace:c,state:p,target:m,preventScrollReset:g,relative:o,viewTransition:y});function P(I){l&&l(I),I.defaultPrevented||E(I)}return $.createElement("a",td({},S,{href:A||D,onClick:N||u?l:P,ref:r,target:m}))});var wg;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(wg||(wg={}));var Ag;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Ag||(Ag={}));function O1(t,i){let{target:r,replace:l,state:o,preventScrollReset:u,relative:c,viewTransition:p}=i===void 0?{}:i,m=sb(),h=Sa(),g=ob(t,{relative:c});return $.useCallback(y=>{if(k1(y,r)){y.preventDefault();let S=l!==void 0?l:Fs(h)===Fs(g);m(t,{replace:S,state:o,preventScrollReset:u,relative:c,viewTransition:p})}},[h,m,g,l,o,r,t,u,c,p])}var Cc,jg;function D1(){if(jg)return Cc;jg=1;var t=typeof Element<"u",i=typeof Map=="function",r=typeof Set=="function",l=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function o(u,c){if(u===c)return!0;if(u&&c&&typeof u=="object"&&typeof c=="object"){if(u.constructor!==c.constructor)return!1;var p,m,h;if(Array.isArray(u)){if(p=u.length,p!=c.length)return!1;for(m=p;m--!==0;)if(!o(u[m],c[m]))return!1;return!0}var g;if(i&&u instanceof Map&&c instanceof Map){if(u.size!==c.size)return!1;for(g=u.entries();!(m=g.next()).done;)if(!c.has(m.value[0]))return!1;for(g=u.entries();!(m=g.next()).done;)if(!o(m.value[1],c.get(m.value[0])))return!1;return!0}if(r&&u instanceof Set&&c instanceof Set){if(u.size!==c.size)return!1;for(g=u.entries();!(m=g.next()).done;)if(!c.has(m.value[0]))return!1;return!0}if(l&&ArrayBuffer.isView(u)&&ArrayBuffer.isView(c)){if(p=u.length,p!=c.length)return!1;for(m=p;m--!==0;)if(u[m]!==c[m])return!1;return!0}if(u.constructor===RegExp)return u.source===c.source&&u.flags===c.flags;if(u.valueOf!==Object.prototype.valueOf&&typeof u.valueOf=="function"&&typeof c.valueOf=="function")return u.valueOf()===c.valueOf();if(u.toString!==Object.prototype.toString&&typeof u.toString=="function"&&typeof c.toString=="function")return u.toString()===c.toString();if(h=Object.keys(u),p=h.length,p!==Object.keys(c).length)return!1;for(m=p;m--!==0;)if(!Object.prototype.hasOwnProperty.call(c,h[m]))return!1;if(t&&u instanceof Element)return!1;for(m=p;m--!==0;)if(!((h[m]==="_owner"||h[m]==="__v"||h[m]==="__o")&&u.$$typeof)&&!o(u[h[m]],c[h[m]]))return!1;return!0}return u!==u&&c!==c}return Cc=function(c,p){try{return o(c,p)}catch(m){if((m.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw m}},Cc}var N1=D1();const _1=Fi(N1);var Ec,Tg;function L1(){if(Tg)return Ec;Tg=1;var t=function(i,r,l,o,u,c,p,m){if(!i){var h;if(r===void 0)h=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var g=[l,o,u,c,p,m],y=0;h=new Error(r.replace(/%s/g,function(){return g[y++]})),h.name="Invariant Violation"}throw h.framesToPop=1,h}};return Ec=t,Ec}var M1=L1();const Cg=Fi(M1);var Oc,Eg;function z1(){return Eg||(Eg=1,Oc=function(i,r,l,o){var u=l?l.call(o,i,r):void 0;if(u!==void 0)return!!u;if(i===r)return!0;if(typeof i!="object"||!i||typeof r!="object"||!r)return!1;var c=Object.keys(i),p=Object.keys(r);if(c.length!==p.length)return!1;for(var m=Object.prototype.hasOwnProperty.bind(r),h=0;h<c.length;h++){var g=c[h];if(!m(g))return!1;var y=i[g],S=r[g];if(u=l?l.call(o,y,S,g):void 0,u===!1||u===void 0&&y!==S)return!1}return!0}),Oc}var R1=z1();const B1=Fi(R1);var pb=(t=>(t.BASE="base",t.BODY="body",t.HEAD="head",t.HTML="html",t.LINK="link",t.META="meta",t.NOSCRIPT="noscript",t.SCRIPT="script",t.STYLE="style",t.TITLE="title",t.FRAGMENT="Symbol(react.fragment)",t))(pb||{}),Dc={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},Og=Object.values(pb),$s={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},mb=Object.entries($s).reduce((t,[i,r])=>(t[r]=i,t),{}),hn="data-rh",Ui={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},Pi=(t,i)=>{for(let r=t.length-1;r>=0;r-=1){const l=t[r];if(Object.prototype.hasOwnProperty.call(l,i))return l[i]}return null},I1=t=>{let i=Pi(t,"title");const r=Pi(t,Ui.TITLE_TEMPLATE);if(Array.isArray(i)&&(i=i.join("")),r&&i)return r.replace(/%s/g,()=>i);const l=Pi(t,Ui.DEFAULT_TITLE);return i||l||void 0},U1=t=>Pi(t,Ui.ON_CHANGE_CLIENT_STATE)||(()=>{}),Nc=(t,i)=>i.filter(r=>typeof r[t]<"u").map(r=>r[t]).reduce((r,l)=>({...r,...l}),{}),P1=(t,i)=>i.filter(r=>typeof r.base<"u").map(r=>r.base).reverse().reduce((r,l)=>{if(!r.length){const o=Object.keys(l);for(let u=0;u<o.length;u+=1){const p=o[u].toLowerCase();if(t.indexOf(p)!==-1&&l[p])return r.concat(l)}}return r},[]),q1=t=>console&&typeof console.warn=="function"&&console.warn(t),Gr=(t,i,r)=>{const l={};return r.filter(o=>Array.isArray(o[t])?!0:(typeof o[t]<"u"&&q1(`Helmet: ${t} should be of type "Array". Instead found type "${typeof o[t]}"`),!1)).map(o=>o[t]).reverse().reduce((o,u)=>{const c={};u.filter(m=>{let h;const g=Object.keys(m);for(let S=0;S<g.length;S+=1){const x=g[S],A=x.toLowerCase();i.indexOf(A)!==-1&&!(h==="rel"&&m[h].toLowerCase()==="canonical")&&!(A==="rel"&&m[A].toLowerCase()==="stylesheet")&&(h=A),i.indexOf(x)!==-1&&(x==="innerHTML"||x==="cssText"||x==="itemprop")&&(h=x)}if(!h||!m[h])return!1;const y=m[h].toLowerCase();return l[h]||(l[h]={}),c[h]||(c[h]={}),l[h][y]?!1:(c[h][y]=!0,!0)}).reverse().forEach(m=>o.push(m));const p=Object.keys(c);for(let m=0;m<p.length;m+=1){const h=p[m],g={...l[h],...c[h]};l[h]=g}return o},[]).reverse()},H1=(t,i)=>{if(Array.isArray(t)&&t.length){for(let r=0;r<t.length;r+=1)if(t[r][i])return!0}return!1},F1=t=>({baseTag:P1(["href"],t),bodyAttributes:Nc("bodyAttributes",t),defer:Pi(t,Ui.DEFER),encode:Pi(t,Ui.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:Nc("htmlAttributes",t),linkTags:Gr("link",["rel","href"],t),metaTags:Gr("meta",["name","charset","http-equiv","property","itemprop"],t),noscriptTags:Gr("noscript",["innerHTML"],t),onChangeClientState:U1(t),scriptTags:Gr("script",["src","innerHTML"],t),styleTags:Gr("style",["cssText"],t),title:I1(t),titleAttributes:Nc("titleAttributes",t),prioritizeSeoTags:H1(t,Ui.PRIORITIZE_SEO_TAGS)}),hb=t=>Array.isArray(t)?t.join(""):t,V1=(t,i)=>{const r=Object.keys(t);for(let l=0;l<r.length;l+=1)if(i[r[l]]&&i[r[l]].includes(t[r[l]]))return!0;return!1},_c=(t,i)=>Array.isArray(t)?t.reduce((r,l)=>(V1(l,i)?r.priority.push(l):r.default.push(l),r),{priority:[],default:[]}):{default:t,priority:[]},Dg=(t,i)=>({...t,[i]:void 0}),G1=["noscript","script","style"],nd=(t,i=!0)=>i===!1?String(t):String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),gb=t=>Object.keys(t).reduce((i,r)=>{const l=typeof t[r]<"u"?`${r}="${t[r]}"`:`${r}`;return i?`${i} ${l}`:l},""),Y1=(t,i,r,l)=>{const o=gb(r),u=hb(i);return o?`<${t} ${hn}="true" ${o}>${nd(u,l)}</${t}>`:`<${t} ${hn}="true">${nd(u,l)}</${t}>`},Q1=(t,i,r=!0)=>i.reduce((l,o)=>{const u=o,c=Object.keys(u).filter(h=>!(h==="innerHTML"||h==="cssText")).reduce((h,g)=>{const y=typeof u[g]>"u"?g:`${g}="${nd(u[g],r)}"`;return h?`${h} ${y}`:y},""),p=u.innerHTML||u.cssText||"",m=G1.indexOf(t)===-1;return`${l}<${t} ${hn}="true" ${c}${m?"/>":`>${p}</${t}>`}`},""),yb=(t,i={})=>Object.keys(t).reduce((r,l)=>{const o=$s[l];return r[o||l]=t[l],r},i),K1=(t,i,r)=>{const l={key:i,[hn]:!0},o=yb(r,l);return[Re.createElement("title",o,i)]},Bs=(t,i)=>i.map((r,l)=>{const o={key:l,[hn]:!0};return Object.keys(r).forEach(u=>{const p=$s[u]||u;if(p==="innerHTML"||p==="cssText"){const m=r.innerHTML||r.cssText;o.dangerouslySetInnerHTML={__html:m}}else o[p]=r[u]}),Re.createElement(t,o)}),sn=(t,i,r=!0)=>{switch(t){case"title":return{toComponent:()=>K1(t,i.title,i.titleAttributes),toString:()=>Y1(t,i.title,i.titleAttributes,r)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>yb(i),toString:()=>gb(i)};default:return{toComponent:()=>Bs(t,i),toString:()=>Q1(t,i,r)}}},X1=({metaTags:t,linkTags:i,scriptTags:r,encode:l})=>{const o=_c(t,Dc.meta),u=_c(i,Dc.link),c=_c(r,Dc.script);return{priorityMethods:{toComponent:()=>[...Bs("meta",o.priority),...Bs("link",u.priority),...Bs("script",c.priority)],toString:()=>`${sn("meta",o.priority,l)} ${sn("link",u.priority,l)} ${sn("script",c.priority,l)}`},metaTags:o.default,linkTags:u.default,scriptTags:c.default}},$1=t=>{const{baseTag:i,bodyAttributes:r,encode:l=!0,htmlAttributes:o,noscriptTags:u,styleTags:c,title:p="",titleAttributes:m,prioritizeSeoTags:h}=t;let{linkTags:g,metaTags:y,scriptTags:S}=t,x={toComponent:()=>[],toString:()=>""};return h&&({priorityMethods:x,linkTags:g,metaTags:y,scriptTags:S}=X1(t)),{priority:x,base:sn("base",i,l),bodyAttributes:sn("bodyAttributes",r,l),htmlAttributes:sn("htmlAttributes",o,l),link:sn("link",g,l),meta:sn("meta",y,l),noscript:sn("noscript",u,l),script:sn("script",S,l),style:sn("style",c,l),title:sn("title",{title:p,titleAttributes:m},l)}},ad=$1,Ns=[],_d=!!(typeof window<"u"&&window.document&&window.document.createElement),id=class{instances=[];canUseDOM=_d;context;value={setHelmet:t=>{this.context.helmet=t},helmetInstances:{get:()=>this.canUseDOM?Ns:this.instances,add:t=>{(this.canUseDOM?Ns:this.instances).push(t)},remove:t=>{const i=(this.canUseDOM?Ns:this.instances).indexOf(t);(this.canUseDOM?Ns:this.instances).splice(i,1)}}};constructor(t,i){this.context=t,this.canUseDOM=i||!1,i||(t.helmet=ad({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},Z1=parseInt(Re.version.split(".")[0],10),rd=Z1>=19,W1={},bb=Re.createContext(W1),vb=class xb extends $.Component{static canUseDOM=_d;helmetData;constructor(i){super(i),rd?this.helmetData=null:this.helmetData=new id(this.props.context||{},xb.canUseDOM)}render(){return rd?Re.createElement(Re.Fragment,null,this.props.children):Re.createElement(bb.Provider,{value:this.helmetData.value},this.props.children)}},Mi=(t,i)=>{const r=document.head||document.querySelector("head"),l=r.querySelectorAll(`${t}[${hn}]`),o=[].slice.call(l),u=[];let c;return i&&i.length&&i.forEach(p=>{const m=document.createElement(t);for(const h in p)if(Object.prototype.hasOwnProperty.call(p,h))if(h==="innerHTML")m.innerHTML=p.innerHTML;else if(h==="cssText"){const g=p.cssText;m.appendChild(document.createTextNode(g))}else{const g=h,y=typeof p[g]>"u"?"":p[g];m.setAttribute(h,y)}m.setAttribute(hn,"true"),o.some((h,g)=>(c=g,m.isEqualNode(h)))?o.splice(c,1):u.push(m)}),o.forEach(p=>p.parentNode?.removeChild(p)),u.forEach(p=>r.appendChild(p)),{oldTags:o,newTags:u}},ld=(t,i)=>{const r=document.getElementsByTagName(t)[0];if(!r)return;const l=r.getAttribute(hn),o=l?l.split(","):[],u=[...o],c=Object.keys(i);for(const p of c){const m=i[p]||"";r.getAttribute(p)!==m&&r.setAttribute(p,m),o.indexOf(p)===-1&&o.push(p);const h=u.indexOf(p);h!==-1&&u.splice(h,1)}for(let p=u.length-1;p>=0;p-=1)r.removeAttribute(u[p]);o.length===u.length?r.removeAttribute(hn):r.getAttribute(hn)!==c.join(",")&&r.setAttribute(hn,c.join(","))},J1=(t,i)=>{typeof t<"u"&&document.title!==t&&(document.title=hb(t)),ld("title",i)},Ng=(t,i)=>{const{baseTag:r,bodyAttributes:l,htmlAttributes:o,linkTags:u,metaTags:c,noscriptTags:p,onChangeClientState:m,scriptTags:h,styleTags:g,title:y,titleAttributes:S}=t;ld("body",l),ld("html",o),J1(y,S);const x={baseTag:Mi("base",r),linkTags:Mi("link",u),metaTags:Mi("meta",c),noscriptTags:Mi("noscript",p),scriptTags:Mi("script",h),styleTags:Mi("style",g)},A={},N={};Object.keys(x).forEach(D=>{const{newTags:E,oldTags:P}=x[D];E.length&&(A[D]=E),P.length&&(N[D]=x[D].oldTags)}),i&&i(),m(t,A,N)},Yr=null,ew=t=>{Yr&&cancelAnimationFrame(Yr),t.defer?Yr=requestAnimationFrame(()=>{Ng(t,()=>{Yr=null})}):(Ng(t),Yr=null)},tw=ew,_g=class extends $.Component{rendered=!1;shouldComponentUpdate(t){return!B1(t,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:t}=this.props.context;t.remove(this),this.emitChange()}emitChange(){const{helmetInstances:t,setHelmet:i}=this.props.context;let r=null;const l=F1(t.get().map(o=>{const{context:u,...c}=o.props;return c}));vb.canUseDOM?tw(l):ad&&(r=ad(l)),i(r)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:t}=this.props.context;t.add(this),this.emitChange()}render(){return this.init(),null}},Is=[],Lg=t=>{const i={};for(const r of Object.keys(t))i[mb[r]||r]=t[r];return i},qa=t=>{const i={};for(const r of Object.keys(t)){const l=$s[r];i[l||r]=t[r]}return i},Mg=(t,i)=>{if(!_d)return;const r=document.getElementsByTagName(t)[0];if(!r)return;const l="data-rh-managed",o=r.getAttribute(l),u=o?o.split(","):[],c=Object.keys(i);for(const p of u)c.includes(p)||r.removeAttribute(p);for(const p of c){const m=i[p];m==null||m===!1?r.removeAttribute(p):m===!0?r.setAttribute(p,""):r.setAttribute(p,String(m))}c.length>0?r.setAttribute(l,c.join(",")):r.removeAttribute(l)},Lc=()=>{const t={},i={};for(const r of Is){const{htmlAttributes:l,bodyAttributes:o}=r.props;l&&Object.assign(t,Lg(l)),o&&Object.assign(i,Lg(o))}Mg("html",t),Mg("body",i)},nw=class extends $.Component{componentDidMount(){Is.push(this),Lc()}componentDidUpdate(){Lc()}componentWillUnmount(){const t=Is.indexOf(this);t!==-1&&Is.splice(t,1),Lc()}resolveTitle(){const{title:t,titleTemplate:i,defaultTitle:r}=this.props;return t&&i?i.replace(/%s/g,()=>Array.isArray(t)?t.join(""):t):t||r||void 0}renderTitle(){const t=this.resolveTitle();if(t===void 0)return null;const i=this.props.titleAttributes||{};return Re.createElement("title",qa(i),t)}renderBase(){const{base:t}=this.props;return t?Re.createElement("base",qa(t)):null}renderMeta(){const{meta:t}=this.props;return!t||!Array.isArray(t)?null:t.map((i,r)=>Re.createElement("meta",{key:r,...qa(i)}))}renderLink(){const{link:t}=this.props;return!t||!Array.isArray(t)?null:t.map((i,r)=>Re.createElement("link",{key:r,...qa(i)}))}renderScript(){const{script:t}=this.props;return!t||!Array.isArray(t)?null:t.map((i,r)=>{const{innerHTML:l,...o}=i,u=qa(o);return l&&(u.dangerouslySetInnerHTML={__html:l}),Re.createElement("script",{key:r,...u})})}renderStyle(){const{style:t}=this.props;return!t||!Array.isArray(t)?null:t.map((i,r)=>{const{cssText:l,...o}=i,u=qa(o);return l&&(u.dangerouslySetInnerHTML={__html:l}),Re.createElement("style",{key:r,...u})})}renderNoscript(){const{noscript:t}=this.props;return!t||!Array.isArray(t)?null:t.map((i,r)=>{const{innerHTML:l,...o}=i,u=qa(o);return l&&(u.dangerouslySetInnerHTML={__html:l}),Re.createElement("noscript",{key:r,...u})})}render(){return Re.createElement(Re.Fragment,null,this.renderTitle(),this.renderBase(),this.renderMeta(),this.renderLink(),this.renderScript(),this.renderStyle(),this.renderNoscript())}},un=class extends $.Component{static defaultProps={defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1};shouldComponentUpdate(t){return!_1(Dg(this.props,"helmetData"),Dg(t,"helmetData"))}mapNestedChildrenToProps(t,i){if(!i)return null;switch(t.type){case"script":case"noscript":return{innerHTML:i};case"style":return{cssText:i};default:throw new Error(`<${t.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(t,i,r,l){return{...i,[t.type]:[...i[t.type]||[],{...r,...this.mapNestedChildrenToProps(t,l)}]}}mapObjectTypeChildren(t,i,r,l){switch(t.type){case"title":return{...i,[t.type]:l,titleAttributes:{...r}};case"body":return{...i,bodyAttributes:{...r}};case"html":return{...i,htmlAttributes:{...r}};default:return{...i,[t.type]:{...r}}}}mapArrayTypeChildrenToProps(t,i){let r={...i};return Object.keys(t).forEach(l=>{r={...r,[l]:t[l]}}),r}warnOnInvalidChildren(t,i){return Cg(Og.some(r=>t.type===r),typeof t.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${Og.join(", ")} are allowed. Helmet does not support rendering <${t.type}> elements. Refer to our API for more information.`),Cg(!i||typeof i=="string"||Array.isArray(i)&&!i.some(r=>typeof r!="string"),`Helmet expects a string as a child of <${t.type}>. Did you forget to wrap your children in braces? ( <${t.type}>{\`\`}</${t.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(t,i){let r={};return Re.Children.forEach(t,l=>{if(!l||!l.props)return;const{children:o,...u}=l.props,c=Object.keys(u).reduce((m,h)=>(m[mb[h]||h]=u[h],m),{});let{type:p}=l;switch(typeof p=="symbol"?p=p.toString():this.warnOnInvalidChildren(l,o),p){case"Symbol(react.fragment)":i=this.mapChildrenToProps(o,i);break;case"link":case"meta":case"noscript":case"script":case"style":r=this.flattenArrayTypeChildren(l,r,c,o);break;default:i=this.mapObjectTypeChildren(l,i,c,o);break}}),this.mapArrayTypeChildrenToProps(r,i)}render(){const{children:t,...i}=this.props;let r={...i},{helmetData:l}=i;if(t&&(r=this.mapChildrenToProps(t,r)),l&&!(l instanceof id)){const o=l;l=new id(o.context,!0),delete r.helmetData}return rd?Re.createElement(nw,{...r}):l?Re.createElement(_g,{...r,context:l.value}):Re.createElement(bb.Consumer,null,o=>Re.createElement(_g,{...r,context:o}))}};const Xe="Agus Dev Notes",Us="https://agustiyan.dev",aw={site:{description:"Learn data structures, algorithms, design patterns and OOP with interactive visualizations and code examples in Swift, Kotlin, TypeScript, Python and Java."},nav:{dsa:"DSA",patterns:"Patterns",oop:"OOP",articles:"Articles",about:"About",toggleTheme:"Toggle light/dark mode",switchLanguage:"Switch language"},footer:{builtBy:"Built by"},home:{hero:"Learn the fundamentals every software engineer relies on: data structures, algorithms, design patterns and object-oriented design. Every topic comes with visual explanations and code in Swift, Kotlin, TypeScript, Python & Java.",dsaTitle:"Data Structures & Algorithms",dsaDescription:"Arrays to graphs, sorting to searching, with complexity tables, visualizers and practice problems.",dsaUnit:"topics",patternsTitle:"Design Patterns",patternsDescription:"Creational, structural and behavioral patterns with real-world examples from mobile and web apps.",patternsUnit:"patterns",oopTitle:"OOP Concepts",oopDescription:"The four pillars, object relationships and SOLID principles explained with runnable code.",oopUnit:"concepts",articlesTitle:"Articles",articlesDescription:"Hands-on write-ups on Swift, SwiftUI, iOS and everyday engineering problems.",articlesUnit:"articles",latestArticles:"Latest articles",viewAll:"View all →",authorTitle:"Who writes these notes",authorBody:"Hi, I'm Agus, a software engineer building iOS, Android and web apps since 2021. These notes come from what I use at work.",authorLink:"More about me →"},about:{title:"About",metaDescription:"Agustiyansyah Syam is a product-focused software engineer working across mobile (iOS/Android), backend systems and AI integrations. Work experience and personal apps.",role:"Software Engineer · Mobile, Backend & AI",intro:"Product-focused software engineer specializing in turning complex ideas into intuitive applications. Combining mobile expertise (iOS/Android), scalable backend systems, and practical AI integrations, I design and ship high-impact software built to scale.",experience:"Experience",current:"Current",present:"Present",clientsFrom:"Clients from",employmentType:{fullTime:"Full-time",freelance:"Freelance",internship:"Internship"},workMode:{remote:"Remote",onSite:"On-site"},personalApps:"Personal apps",personalAppsIntro:"Small apps I build and ship on the App Store in my own time.",hubPitch:"I share what I learn on the job as free notes on DSA, design patterns and OOP.",hubLink:"Browse the notes →"},dsa:{title:"Data Structures & Algorithms",metaDescription:"Interactive data structures and algorithms learning hub with visualizations, code examples in Swift, Kotlin, TypeScript and Python, and curated practice problems.",ogDescription:"Learn data structures and algorithms interactively.",intro:"Interactive visualizations, code examples in Swift, Kotlin, TypeScript, Python & Java, and curated LeetCode problems, one topic at a time.",notFound:"Topic not found.",back:"← Back to DSA",visualizerBadge:"Visualizer",time:"Time",space:"Space",complexity:"Complexity",timeBest:"Time (Best)",timeAvg:"Time (Avg)",timeWorst:"Time (Worst)",keyPoints:"Key Points",interactiveVisualizer:"Interactive Visualizer",practiceProblems:"Practice Problems",difficulty:{easy:"Easy",medium:"Medium",hard:"Hard"}},patterns:{title:"Design Patterns",metaDescription:"Gang of Four design patterns with code examples in Swift, Kotlin, TypeScript and Python. Creational, Structural, and Behavioral patterns.",ogDescription:"Learn GoF design patterns interactively.",intro:"Gang of Four patterns with real-world context, code examples in Swift, Kotlin, TypeScript, Python & Java, and practical use cases for every scenario.",notFound:"Pattern not found.",back:"← Back to Design Patterns",titleSuffix:"Pattern"},oop:{title:"OOP Concepts",metaDescription:"Object-oriented programming concepts with code examples in Swift, Kotlin, TypeScript, Python and Java. The 4 pillars, object relationships, and SOLID principles.",ogDescription:"Learn object-oriented programming concepts interactively.",intro:"Core object-oriented programming concepts with real-world context, code examples in Swift, Kotlin, TypeScript, Python & Java, and practical guidance for every scenario.",notFound:"Concept not found.",back:"← Back to OOP Concepts"},concept:{problem:"The Problem",howItWorks:"How It Works",whenToUse:"When to Use",realWorldExamples:"Real-World Examples",codeExamples:"Code Examples"},articles:{title:"Articles",metaDescription:"Hands-on articles on Swift, SwiftUI, iOS and software engineering.",noArticlesForTag:"No articles for this tag.",notFound:"Article not found.",backShort:"Back to articles",back:"← Back to articles",englishOnly:"This article is only available in English."},apps:{notFound:"App not found.",backShort:"Back to About",back:"← Back to About",viewOnAppStore:"View on App Store",englishOnly:"This page is only available in English."},visualizer:{step:"Step",sorted:"✓ Sorted!",reset:"Reset",play:"▶ Play",pause:"⏸ Pause",newArray:"New Array",slow:"Slow",fast:"Fast",legendDefault:"Default",legendComparing:"Comparing",legendSwapping:"Swapping",legendSorted:"Sorted"}},iw={site:{description:"Belajar struktur data, algoritma, design pattern, dan OOP lewat visualisasi interaktif dan contoh kode dalam Swift, Kotlin, TypeScript, Python, dan Java."},nav:{dsa:"DSA",patterns:"Pattern",oop:"OOP",articles:"Artikel",about:"Tentang",toggleTheme:"Ganti mode terang/gelap",switchLanguage:"Ganti bahasa"},footer:{builtBy:"Dibuat oleh"},home:{hero:"Pelajari dasar-dasar yang diandalkan setiap software engineer: struktur data, algoritma, design pattern, dan desain berorientasi objek. Setiap topik dilengkapi penjelasan visual dan kode dalam Swift, Kotlin, TypeScript, Python & Java.",dsaTitle:"Struktur Data & Algoritma",dsaDescription:"Dari array hingga graph, dari sorting hingga searching, lengkap dengan tabel kompleksitas, visualizer, dan latihan soal.",dsaUnit:"topik",patternsTitle:"Design Pattern",patternsDescription:"Pattern creational, structural, dan behavioral dengan contoh nyata dari aplikasi mobile dan web.",patternsUnit:"pattern",oopTitle:"Konsep OOP",oopDescription:"Empat pilar, relasi antar objek, dan prinsip SOLID, dijelaskan dengan kode yang bisa dijalankan.",oopUnit:"konsep",articlesTitle:"Artikel",articlesDescription:"Tulisan praktis seputar Swift, SwiftUI, iOS, dan masalah engineering sehari-hari.",articlesUnit:"artikel",latestArticles:"Artikel terbaru",viewAll:"Lihat semua →",authorTitle:"Siapa yang menulis catatan ini",authorBody:"Halo, saya Agus, software engineer yang membangun aplikasi iOS, Android, dan web sejak 2021. Catatan ini berasal dari hal-hal yang saya pakai di pekerjaan.",authorLink:"Kenalan lebih lanjut →"},about:{title:"Tentang",metaDescription:"Agustiyansyah Syam adalah software engineer yang berfokus pada produk, mencakup mobile (iOS/Android), sistem backend, dan integrasi AI. Pengalaman kerja dan aplikasi pribadi.",role:"Software Engineer · Mobile, Backend & AI",intro:"Software engineer yang berfokus pada produk, terbiasa mengubah ide yang kompleks menjadi aplikasi yang intuitif. Dengan menggabungkan keahlian mobile (iOS/Android), sistem backend yang scalable, dan integrasi AI yang praktis, saya merancang dan merilis software berdampak tinggi yang siap berkembang.",experience:"Pengalaman",current:"Saat ini",present:"Sekarang",clientsFrom:"Klien dari",employmentType:{fullTime:"Penuh waktu",freelance:"Freelance",internship:"Magang"},workMode:{remote:"Remote",onSite:"Di kantor"},personalApps:"Aplikasi pribadi",personalAppsIntro:"Aplikasi kecil yang saya buat dan rilis di App Store di waktu luang.",hubPitch:"Saya membagikan hal yang saya pelajari di pekerjaan sebagai catatan gratis tentang DSA, design pattern, dan OOP.",hubLink:"Lihat catatannya →"},dsa:{title:"Struktur Data & Algoritma",metaDescription:"Tempat belajar struktur data dan algoritma secara interaktif, dengan visualisasi, contoh kode dalam Swift, Kotlin, TypeScript, dan Python, serta kumpulan latihan soal.",ogDescription:"Belajar struktur data dan algoritma secara interaktif.",intro:"Visualisasi interaktif, contoh kode dalam Swift, Kotlin, TypeScript, Python & Java, serta soal LeetCode pilihan, satu topik dalam satu waktu.",notFound:"Topik tidak ditemukan.",back:"← Kembali ke DSA",visualizerBadge:"Visualizer",time:"Waktu",space:"Memori",complexity:"Kompleksitas",timeBest:"Waktu (Terbaik)",timeAvg:"Waktu (Rata-rata)",timeWorst:"Waktu (Terburuk)",keyPoints:"Poin Penting",interactiveVisualizer:"Visualizer Interaktif",practiceProblems:"Latihan Soal",difficulty:{easy:"Mudah",medium:"Sedang",hard:"Sulit"}},patterns:{title:"Design Pattern",metaDescription:"Design pattern Gang of Four dengan contoh kode dalam Swift, Kotlin, TypeScript, dan Python. Pattern Creational, Structural, dan Behavioral.",ogDescription:"Belajar design pattern GoF secara interaktif.",intro:"Pattern Gang of Four dengan konteks dunia nyata, contoh kode dalam Swift, Kotlin, TypeScript, Python & Java, serta kasus penggunaan praktis untuk setiap skenario.",notFound:"Pattern tidak ditemukan.",back:"← Kembali ke Design Pattern",titleSuffix:"Pattern"},oop:{title:"Konsep OOP",metaDescription:"Konsep pemrograman berorientasi objek dengan contoh kode dalam Swift, Kotlin, TypeScript, Python, dan Java. Empat pilar, relasi antar objek, dan prinsip SOLID.",ogDescription:"Belajar konsep pemrograman berorientasi objek secara interaktif.",intro:"Konsep inti pemrograman berorientasi objek dengan konteks dunia nyata, contoh kode dalam Swift, Kotlin, TypeScript, Python & Java, serta panduan praktis untuk setiap skenario.",notFound:"Konsep tidak ditemukan.",back:"← Kembali ke Konsep OOP"},concept:{problem:"Masalahnya",howItWorks:"Cara Kerja",whenToUse:"Kapan Digunakan",realWorldExamples:"Contoh di Dunia Nyata",codeExamples:"Contoh Kode"},articles:{title:"Artikel",metaDescription:"Artikel praktis seputar Swift, SwiftUI, iOS, dan software engineering.",noArticlesForTag:"Belum ada artikel untuk tag ini.",notFound:"Artikel tidak ditemukan.",backShort:"Kembali ke artikel",back:"← Kembali ke artikel",englishOnly:"Artikel ini hanya tersedia dalam bahasa Inggris."},apps:{notFound:"Aplikasi tidak ditemukan.",backShort:"Kembali ke Tentang",back:"← Kembali ke Tentang",viewOnAppStore:"Lihat di App Store",englishOnly:"Halaman ini hanya tersedia dalam bahasa Inggris."},visualizer:{step:"Langkah",sorted:"✓ Selesai diurutkan!",reset:"Reset",play:"▶ Putar",pause:"⏸ Jeda",newArray:"Array Baru",slow:"Lambat",fast:"Cepat",legendDefault:"Normal",legendComparing:"Dibandingkan",legendSwapping:"Ditukar",legendSorted:"Terurut"}},Sb=["en","id"],rw="locale",lw={en:aw,id:iw},kb=$.createContext("en");function wb(t){return t==="/id"?"/":t.startsWith("/id/")?t.slice(3):t}function Ld(t,i){return i==="en"?t:t==="/"?"/id":`/id${t}`}function wt(){const t=$.useContext(kb);return{locale:t,t:lw[t],path:i=>Ld(i,t)}}function sw(t){try{localStorage.setItem(rw,t)}catch{}}function ow({onToggle:t}){const{pathname:i}=Sa(),{locale:r,t:l,path:o}=wt(),u=wb(i),c=[{to:"/dsa",label:l.nav.dsa},{to:"/patterns",label:l.nav.patterns},{to:"/oop",label:l.nav.oop},{to:"/articles",label:l.nav.articles},{to:"/about",label:l.nav.about}];return b.jsx("nav",{className:"backdrop-blur-md bg-cardBackground border-b border-cardBorder px-4 pt-3 pb-2 sm:py-4 fixed w-full top-0 z-10",children:b.jsxs("div",{className:"max-w-3xl mx-auto flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-1",children:[b.jsx(Ze,{to:o("/"),className:"font-semibold whitespace-nowrap hover:text-accent",children:Xe}),b.jsx("ul",{className:"order-last sm:order-none w-full sm:w-auto flex justify-between sm:justify-start sm:space-x-6 items-center text-sm sm:text-base",children:c.map(p=>b.jsx("li",{children:b.jsx(Ze,{to:o(p.to),"aria-current":u.startsWith(p.to)?"page":void 0,className:`block py-1.5 sm:py-0 transition-colors ${u.startsWith(p.to)?"text-accent":"hover:text-accent"}`,children:p.label})},p.to))}),b.jsxs("div",{className:"flex items-center gap-3 shrink-0",children:[b.jsx("div",{role:"group","aria-label":l.nav.switchLanguage,className:"flex rounded-full border border-cardBorder bg-cardBackground p-px text-xs font-medium",children:Sb.map(p=>b.jsx(Ze,{to:Ld(u,p),onClick:()=>sw(p),hrefLang:p,"aria-current":p===r?"true":void 0,className:`px-2 py-0.5 rounded-full uppercase transition-colors ${p===r?"bg-accent text-white":"text-textTertiary hover:text-accent"}`,children:p},p))}),b.jsx("button",{onClick:t,"aria-label":l.nav.toggleTheme,className:"cursor-pointer shrink-0 flex",children:b.jsx("span",{className:"relative inline-flex h-6 w-11 rounded-full border border-cardBorder bg-cardBackground",children:b.jsxs("span",{className:"absolute top-px flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 translate-x-0.5 bg-accent text-white dark:translate-x-5 dark:bg-textTertiary dark:text-backgroundTop",children:[b.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",className:"hidden dark:block",children:b.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})}),b.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",className:"dark:hidden",children:[b.jsx("circle",{cx:"12",cy:"12",r:"5"}),b.jsx("line",{x1:"12",y1:"1",x2:"12",y2:"3"}),b.jsx("line",{x1:"12",y1:"21",x2:"12",y2:"23"}),b.jsx("line",{x1:"4.22",y1:"4.22",x2:"5.64",y2:"5.64"}),b.jsx("line",{x1:"18.36",y1:"18.36",x2:"19.78",y2:"19.78"}),b.jsx("line",{x1:"1",y1:"12",x2:"3",y2:"12"}),b.jsx("line",{x1:"21",y1:"12",x2:"23",y2:"12"}),b.jsx("line",{x1:"4.22",y1:"19.78",x2:"5.64",y2:"18.36"}),b.jsx("line",{x1:"18.36",y1:"5.64",x2:"19.78",y2:"4.22"})]})]})})})]})]})})}const uw=[{label:"GitHub",href:"https://github.com/agustiyann",icon:"M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"},{label:"Upwork",href:"https://www.upwork.com/freelancers/~01ce2a8efb8a027bd1",icon:"M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.917 2.37 5.295 5.281 5.295 2.913 0 5.283-2.378 5.283-5.295v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"},{label:"LinkedIn",href:"https://www.linkedin.com/in/agustiyan/",icon:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"},{label:"YouTube",href:"https://www.youtube.com/c/agustiyan",icon:"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"},{label:"Instagram",href:"https://www.instagram.com/agustiyan.dev/",icon:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"},{label:"X",href:"https://x.com/SyamTiyansyah",icon:"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"}];function Ab({size:t=16,className:i=""}){return b.jsx("div",{className:`flex gap-4 ${i}`,children:uw.map(r=>b.jsx("a",{href:r.href,target:"_blank",rel:"noopener noreferrer","aria-label":r.label,title:r.label,className:"text-textTertiary hover:text-textPrimary transition-colors",children:b.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:b.jsx("path",{d:r.icon})})},r.label))})}function cw(){const{t,path:i}=wt();return b.jsx("footer",{className:"mt-16 border-t border-cardBorder",children:b.jsxs("div",{className:"max-w-3xl mx-auto px-4 py-8 text-center text-textTertiary text-sm space-y-3",children:[b.jsxs("p",{suppressHydrationWarning:!0,children:["© ",new Date().getFullYear()," ",Xe," · ",t.footer.builtBy," ",b.jsx(Ze,{to:i("/about"),className:"hover:text-accent transition-colors",children:"Agustiyansyah Syam"})]}),b.jsx(Ab,{className:"justify-center"})]})})}const Zs=[{slug:"array",title:"Array",emoji:"📦",category:"Data Structures",description:"A contiguous block of memory storing elements of the same type, accessible by index in O(1) time.",complexity:{time:{best:"O(1)",average:"O(n)",worst:"O(n)"},space:"O(n)"},keyPoints:["Random access in O(1) — any element by index instantly","Cache-friendly: elements stored contiguously in memory","Insertion/deletion at the front is O(n) — all elements must shift","Dynamic arrays (ArrayList, Vec) double capacity when full — O(1) amortized append","Best choice when index-based access is the primary operation"],codeExamples:[{language:"swift",code:`var arr = [1, 2, 3, 4, 5]

// Access — O(1)
let val = arr[2]           // 3

// Append — O(1) amortized
arr.append(6)

// Insert at index — O(n)
arr.insert(0, at: 0)

// Remove at index — O(n)
arr.remove(at: 0)

// Search — O(n)
if let idx = arr.firstIndex(of: 3) {
    print("Found at index \\(idx)")
}

// Slice
let sub = arr[1...3]       // [2, 3, 4]

// Iterate — O(n)
for num in arr { print(num) }`},{language:"kotlin",code:`val arr = mutableListOf(1, 2, 3, 4, 5)

// Access — O(1)
val val_ = arr[2]          // 3

// Append — O(1) amortized
arr.add(6)

// Insert at index — O(n)
arr.add(0, 0)

// Remove at index — O(n)
arr.removeAt(0)

// Search — O(n)
val idx = arr.indexOf(3)
if (idx != -1) println("Found at index $idx")

// Slice
val sub = arr.subList(1, 4) // [2, 3, 4]

// Iterate — O(n)
for (num in arr) println(num)`},{language:"typescript",code:`const arr: number[] = [1, 2, 3, 4, 5];

// Access — O(1)
const val = arr[2];           // 3

// Append — O(1) amortized
arr.push(6);

// Insert at index — O(n)
arr.splice(0, 0, 0);

// Remove at index — O(n)
arr.splice(0, 1);

// Search — O(n)
const idx = arr.indexOf(3);
if (idx !== -1) console.log(\`Found at index \${idx}\`);

// Slice
const sub = arr.slice(1, 4); // [2, 3, 4]

// Iterate — O(n)
for (const num of arr) console.log(num);`},{language:"python",code:`arr = [1, 2, 3, 4, 5]

# Access — O(1)
val = arr[2]               # 3

# Append — O(1) amortized
arr.append(6)

# Insert at index — O(n)
arr.insert(0, 0)

# Remove at index — O(n)
arr.pop(0)

# Search — O(n)
try:
    idx = arr.index(3)
    print(f"Found at index {idx}")
except ValueError:
    pass

# Slice
sub = arr[1:4]             # [2, 3, 4]

# Iterate — O(n)
for num in arr:
    print(num)`},{language:"java",code:`import java.util.*;

int[] arr = {1, 2, 3, 4, 5};

// Access — O(1)
int val = arr[2];           // 3

// Append — use ArrayList for dynamic arrays — O(1) amortized
List<Integer> list = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));
list.add(6);

// Insert at index — O(n)
list.add(0, 0);

// Remove at index — O(n)
list.remove(0);

// Search — O(n)
int idx = list.indexOf(3);
if (idx != -1) System.out.println("Found at index " + idx);

// Slice
List<Integer> sub = list.subList(1, 4); // [2, 3, 4]

// Iterate — O(n)
for (int num : list) System.out.println(num);`}],problems:[{title:"Two Sum",difficulty:"easy",link:"https://leetcode.com/problems/two-sum/"},{title:"Best Time to Buy and Sell Stock",difficulty:"easy",link:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"},{title:"Maximum Subarray",difficulty:"medium",link:"https://leetcode.com/problems/maximum-subarray/"},{title:"Product of Array Except Self",difficulty:"medium",link:"https://leetcode.com/problems/product-of-array-except-self/"}]},{slug:"linked-list",title:"Linked List",emoji:"🔗",category:"Data Structures",description:"A sequence of nodes where each node holds a value and a pointer to the next node.",complexity:{time:{best:"O(1)",average:"O(n)",worst:"O(n)"},space:"O(n)"},keyPoints:["O(1) insertion/deletion at head (or any node with a pointer)","O(n) search — must traverse from head, no random access","More memory per element than arrays (extra pointer per node)","No shifting required for insertion/deletion — just re-link pointers","Doubly linked list adds prev pointer for O(1) backwards traversal"],codeExamples:[{language:"swift",code:`class Node<T> {
    var value: T
    var next: Node<T>?
    init(_ value: T) { self.value = value }
}

class LinkedList<T: Equatable> {
    var head: Node<T>?

    func append(_ value: T) {
        let node = Node(value)
        guard var curr = head else { head = node; return }
        while curr.next != nil { curr = curr.next! }
        curr.next = node
    }

    func prepend(_ value: T) {
        let node = Node(value)
        node.next = head
        head = node
    }

    func delete(_ value: T) {
        if head?.value == value { head = head?.next; return }
        var curr = head
        while curr?.next != nil {
            if curr?.next?.value == value {
                curr?.next = curr?.next?.next; return
            }
            curr = curr?.next
        }
    }
}`},{language:"kotlin",code:`class Node<T>(var value: T, var next: Node<T>? = null)

class LinkedList<T> {
    var head: Node<T>? = null

    fun append(value: T) {
        val node = Node(value)
        if (head == null) { head = node; return }
        var curr = head
        while (curr?.next != null) curr = curr?.next
        curr?.next = node
    }

    fun prepend(value: T) {
        head = Node(value, head)
    }

    fun delete(value: T) {
        if (head?.value == value) { head = head?.next; return }
        var curr = head
        while (curr?.next != null) {
            if (curr?.next?.value == value) {
                curr?.next = curr?.next?.next; return
            }
            curr = curr?.next
        }
    }
}`},{language:"typescript",code:`class ListNode<T> {
    value: T;
    next: ListNode<T> | null = null;
    constructor(value: T) { this.value = value; }
}

class LinkedList<T> {
    head: ListNode<T> | null = null;

    append(value: T): void {
        const node = new ListNode(value);
        if (!this.head) { this.head = node; return; }
        let curr = this.head;
        while (curr.next) curr = curr.next;
        curr.next = node;
    }

    prepend(value: T): void {
        const node = new ListNode(value);
        node.next = this.head;
        this.head = node;
    }

    delete(value: T): void {
        if (this.head?.value === value) { this.head = this.head.next; return; }
        let curr = this.head;
        while (curr?.next) {
            if (curr.next.value === value) { curr.next = curr.next.next; return; }
            curr = curr.next;
        }
    }
}`},{language:"python",code:`class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        node = Node(value)
        if not self.head:
            self.head = node; return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = node

    def prepend(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node

    def delete(self, value):
        if self.head and self.head.value == value:
            self.head = self.head.next; return
        curr = self.head
        while curr and curr.next:
            if curr.next.value == value:
                curr.next = curr.next.next; return
            curr = curr.next`},{language:"java",code:`class Node<T> {
    T value;
    Node<T> next;
    Node(T value) { this.value = value; }
}

class LinkedList<T> {
    Node<T> head;

    void append(T value) {
        Node<T> node = new Node<>(value);
        if (head == null) { head = node; return; }
        Node<T> curr = head;
        while (curr.next != null) curr = curr.next;
        curr.next = node;
    }

    void prepend(T value) {
        Node<T> node = new Node<>(value);
        node.next = head;
        head = node;
    }

    void delete(T value) {
        if (head != null && head.value.equals(value)) { head = head.next; return; }
        Node<T> curr = head;
        while (curr != null && curr.next != null) {
            if (curr.next.value.equals(value)) { curr.next = curr.next.next; return; }
            curr = curr.next;
        }
    }
}`}],problems:[{title:"Reverse Linked List",difficulty:"easy",link:"https://leetcode.com/problems/reverse-linked-list/"},{title:"Linked List Cycle",difficulty:"easy",link:"https://leetcode.com/problems/linked-list-cycle/"},{title:"Merge Two Sorted Lists",difficulty:"easy",link:"https://leetcode.com/problems/merge-two-sorted-lists/"},{title:"Remove Nth Node From End of List",difficulty:"medium",link:"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"}]},{slug:"stack",title:"Stack",emoji:"📚",category:"Data Structures",description:"A LIFO (Last In, First Out) structure where elements are added and removed from the same end (top).",complexity:{time:{best:"O(1)",average:"O(1)",worst:"O(1)"},space:"O(n)"},keyPoints:["LIFO: the last element pushed is the first popped","Push, Pop, and Peek are all O(1)","Typically implemented with a dynamic array or linked list","Powers the function call stack, undo/redo, and expression evaluation","Many recursive problems can be rewritten iteratively using an explicit stack"],codeExamples:[{language:"swift",code:`struct Stack<T> {
    private var elements: [T] = []

    mutating func push(_ element: T) {
        elements.append(element)
    }

    @discardableResult
    mutating func pop() -> T? {
        elements.popLast()
    }

    func peek() -> T? { elements.last }
    var isEmpty: Bool { elements.isEmpty }
    var count: Int { elements.count }
}

var stack = Stack<Int>()
stack.push(1); stack.push(2); stack.push(3)
print(stack.peek()!)  // 3
stack.pop()
print(stack.count)    // 2`},{language:"kotlin",code:`class Stack<T> {
    private val elements = mutableListOf<T>()

    fun push(element: T) = elements.add(element)

    fun pop(): T? = if (isEmpty()) null else elements.removeLast()

    fun peek(): T? = elements.lastOrNull()

    fun isEmpty() = elements.isEmpty()

    val size get() = elements.size
}

val stack = Stack<Int>()
stack.push(1); stack.push(2); stack.push(3)
println(stack.peek())  // 3
stack.pop()
println(stack.size)    // 2`},{language:"typescript",code:`class Stack<T> {
    private elements: T[] = [];

    push(element: T): void {
        this.elements.push(element);
    }

    pop(): T | undefined {
        return this.elements.pop();
    }

    peek(): T | undefined {
        return this.elements[this.elements.length - 1];
    }

    get isEmpty(): boolean { return this.elements.length === 0; }
    get size(): number { return this.elements.length; }
}

const stack = new Stack<number>();
stack.push(1); stack.push(2); stack.push(3);
console.log(stack.peek()); // 3
stack.pop();
console.log(stack.size);   // 2`},{language:"python",code:`class Stack:
    def __init__(self):
        self._elements = []

    def push(self, element):
        self._elements.append(element)

    def pop(self):
        return self._elements.pop() if self._elements else None

    def peek(self):
        return self._elements[-1] if self._elements else None

    def is_empty(self):
        return len(self._elements) == 0

    @property
    def size(self):
        return len(self._elements)

stack = Stack()
stack.push(1); stack.push(2); stack.push(3)
print(stack.peek())  # 3
stack.pop()
print(stack.size)    # 2`},{language:"java",code:`import java.util.*;

Deque<Integer> stack = new ArrayDeque<>();

stack.push(1); stack.push(2); stack.push(3);
System.out.println(stack.peek());  // 3
stack.pop();
System.out.println(stack.size());  // 2

// Custom generic stack
class Stack<T> {
    private final List<T> elements = new ArrayList<>();

    void push(T element) { elements.add(element); }

    T pop() {
        return elements.isEmpty() ? null : elements.remove(elements.size() - 1);
    }

    T peek() {
        return elements.isEmpty() ? null : elements.get(elements.size() - 1);
    }

    boolean isEmpty() { return elements.isEmpty(); }
    int size() { return elements.size(); }
}`}],problems:[{title:"Valid Parentheses",difficulty:"easy",link:"https://leetcode.com/problems/valid-parentheses/"},{title:"Min Stack",difficulty:"medium",link:"https://leetcode.com/problems/min-stack/"},{title:"Evaluate Reverse Polish Notation",difficulty:"medium",link:"https://leetcode.com/problems/evaluate-reverse-polish-notation/"},{title:"Daily Temperatures",difficulty:"medium",link:"https://leetcode.com/problems/daily-temperatures/"}]},{slug:"queue",title:"Queue",emoji:"🚦",category:"Data Structures",description:"A FIFO (First In, First Out) structure where elements are added at the back and removed from the front.",complexity:{time:{best:"O(1)",average:"O(1)",worst:"O(1)"},space:"O(n)"},keyPoints:["FIFO: first element enqueued is the first dequeued","Enqueue (add to back) and Dequeue (remove from front) are O(1)","Use a deque (double-ended queue) for O(1) on both ends","Array-based queue has O(n) dequeue unless using a circular buffer or deque","Essential for BFS, task scheduling, and buffering"],codeExamples:[{language:"swift",code:`struct Queue<T> {
    private var elements: [T] = []

    mutating func enqueue(_ element: T) {
        elements.append(element)
    }

    @discardableResult
    mutating func dequeue() -> T? {
        guard !elements.isEmpty else { return nil }
        return elements.removeFirst()  // O(n) — use a proper deque for O(1)
    }

    func peek() -> T? { elements.first }
    var isEmpty: Bool { elements.isEmpty }
    var count: Int { elements.count }
}

var queue = Queue<Int>()
queue.enqueue(1); queue.enqueue(2); queue.enqueue(3)
print(queue.peek()!)  // 1
queue.dequeue()
print(queue.count)    // 2`},{language:"kotlin",code:`import java.util.ArrayDeque

// Kotlin: use ArrayDeque for O(1) both ends
val queue = ArrayDeque<Int>()

queue.addLast(1)    // enqueue
queue.addLast(2)
queue.addLast(3)
println(queue.first())   // peek: 1
queue.removeFirst()      // dequeue
println(queue.size)      // 2

// Custom generic queue
class Queue<T> {
    private val elements = ArrayDeque<T>()
    fun enqueue(e: T) = elements.addLast(e)
    fun dequeue(): T? = elements.removeFirstOrNull()
    fun peek(): T? = elements.firstOrNull()
    fun isEmpty() = elements.isEmpty()
}`},{language:"typescript",code:`class Queue<T> {
    private elements: T[] = [];

    enqueue(element: T): void {
        this.elements.push(element);
    }

    dequeue(): T | undefined {
        return this.elements.shift(); // O(n) — consider a linked-list queue for O(1)
    }

    peek(): T | undefined {
        return this.elements[0];
    }

    get isEmpty(): boolean { return this.elements.length === 0; }
    get size(): number { return this.elements.length; }
}

const queue = new Queue<number>();
queue.enqueue(1); queue.enqueue(2); queue.enqueue(3);
console.log(queue.peek()); // 1
queue.dequeue();
console.log(queue.size);   // 2`},{language:"python",code:`from collections import deque

# Use deque for O(1) append and popleft
queue = deque()
queue.append(1)     # enqueue
queue.append(2)
queue.append(3)
print(queue[0])     # peek: 1
queue.popleft()     # dequeue
print(len(queue))   # 2

# Custom class
class Queue:
    def __init__(self):
        self._q = deque()

    def enqueue(self, element):
        self._q.append(element)

    def dequeue(self):
        return self._q.popleft() if self._q else None

    def peek(self):
        return self._q[0] if self._q else None

    def is_empty(self):
        return len(self._q) == 0`},{language:"java",code:`import java.util.*;

Deque<Integer> queue = new ArrayDeque<>();

queue.addLast(1);   // enqueue
queue.addLast(2);
queue.addLast(3);
System.out.println(queue.peekFirst());  // peek: 1
queue.removeFirst();                    // dequeue
System.out.println(queue.size());       // 2

// Custom generic queue
class Queue<T> {
    private final Deque<T> elements = new ArrayDeque<>();
    void enqueue(T e) { elements.addLast(e); }
    T dequeue() { return elements.pollFirst(); }
    T peek() { return elements.peekFirst(); }
    boolean isEmpty() { return elements.isEmpty(); }
}`}],problems:[{title:"Implement Queue using Stacks",difficulty:"easy",link:"https://leetcode.com/problems/implement-queue-using-stacks/"},{title:"Design Circular Queue",difficulty:"medium",link:"https://leetcode.com/problems/design-circular-queue/"},{title:"Number of Recent Calls",difficulty:"easy",link:"https://leetcode.com/problems/number-of-recent-calls/"},{title:"Sliding Window Maximum",difficulty:"hard",link:"https://leetcode.com/problems/sliding-window-maximum/"}]},{slug:"hash-table",title:"Hash Table",emoji:"#️⃣",category:"Data Structures",description:"A key-value store that uses a hash function to map keys to bucket indices, enabling O(1) average lookups.",complexity:{time:{best:"O(1)",average:"O(1)",worst:"O(n)"},space:"O(n)"},keyPoints:["O(1) average for insert, delete, and lookup","Hash collisions (two keys → same bucket) degrade to O(n) in the worst case","Common collision strategies: chaining (linked list per bucket) or open addressing","Load factor (n/capacity) triggers a resize when too high (typically > 0.75)","Keys must be hashable; order is not guaranteed (use LinkedHashMap for insertion order)"],codeExamples:[{language:"swift",code:`// Swift uses Dictionary as its hash table
var table: [String: Int] = [:]

// Insert/Update — O(1) avg
table["apple"] = 5
table["banana"] = 3
table["cherry"] = 8

// Lookup — O(1) avg
if let count = table["apple"] {
    print("apple: \\(count)")   // apple: 5
}

// Delete — O(1) avg
table.removeValue(forKey: "banana")

// Check existence — O(1) avg
let exists = table["cherry"] != nil

// Iterate — O(n)
for (key, value) in table {
    print("\\(key): \\(value)")
}

print(table.count)  // 2`},{language:"kotlin",code:`// Kotlin uses HashMap
val table = HashMap<String, Int>()

// Insert/Update — O(1) avg
table["apple"] = 5
table["banana"] = 3
table["cherry"] = 8

// Lookup — O(1) avg
table["apple"]?.let { println("apple: $it") }  // apple: 5

// Delete — O(1) avg
table.remove("banana")

// Check existence — O(1) avg
val exists = table.containsKey("cherry")

// Iterate — O(n)
for ((key, value) in table) {
    println("$key: $value")
}

println(table.size)  // 2`},{language:"typescript",code:`// TypeScript uses Map for proper hash table behavior
const table = new Map<string, number>();

// Insert/Update — O(1) avg
table.set("apple", 5);
table.set("banana", 3);
table.set("cherry", 8);

// Lookup — O(1) avg
const count = table.get("apple");
if (count !== undefined) console.log(\`apple: \${count}\`); // apple: 5

// Delete — O(1) avg
table.delete("banana");

// Check existence — O(1) avg
const exists = table.has("cherry");

// Iterate — O(n)
for (const [key, value] of table) {
    console.log(\`\${key}: \${value}\`);
}

console.log(table.size);  // 2`},{language:"python",code:`# Python dict is a hash table
table = {}

# Insert/Update — O(1) avg
table["apple"] = 5
table["banana"] = 3
table["cherry"] = 8

# Lookup — O(1) avg
count = table.get("apple")
if count is not None:
    print(f"apple: {count}")   # apple: 5

# Delete — O(1) avg
del table["banana"]

# Check existence — O(1) avg
exists = "cherry" in table

# Iterate — O(n)
for key, value in table.items():
    print(f"{key}: {value}")

print(len(table))  # 2`},{language:"java",code:`import java.util.*;

Map<String, Integer> table = new HashMap<>();

// Insert/Update — O(1) avg
table.put("apple", 5);
table.put("banana", 3);
table.put("cherry", 8);

// Lookup — O(1) avg
Integer count = table.get("apple");
if (count != null) System.out.println("apple: " + count);  // apple: 5

// Delete — O(1) avg
table.remove("banana");

// Check existence — O(1) avg
boolean exists = table.containsKey("cherry");

// Iterate — O(n)
for (Map.Entry<String, Integer> entry : table.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

System.out.println(table.size());  // 2`}],problems:[{title:"Two Sum",difficulty:"easy",link:"https://leetcode.com/problems/two-sum/"},{title:"Contains Duplicate",difficulty:"easy",link:"https://leetcode.com/problems/contains-duplicate/"},{title:"Group Anagrams",difficulty:"medium",link:"https://leetcode.com/problems/group-anagrams/"},{title:"Longest Consecutive Sequence",difficulty:"medium",link:"https://leetcode.com/problems/longest-consecutive-sequence/"}]},{slug:"bubble-sort",title:"Bubble Sort",emoji:"🫧",category:"Sorting",description:'Repeatedly swaps adjacent elements that are out of order, "bubbling" the largest unsorted element to its correct position each pass.',complexity:{time:{best:"O(n)",average:"O(n²)",worst:"O(n²)"},space:"O(1)"},keyPoints:["Simple to implement but inefficient for large datasets","Each full pass places one more element in its final sorted position","Optimizable: if no swaps occur in a pass, the array is already sorted — exit early","Stable sort: preserves relative order of equal elements","In-place: requires only O(1) extra space"],hasVisualizer:!0,codeExamples:[{language:"swift",code:`func bubbleSort(_ arr: inout [Int]) {
    let n = arr.count
    for i in 0..<n - 1 {
        var swapped = false
        for j in 0..<n - i - 1 {
            if arr[j] > arr[j + 1] {
                arr.swapAt(j, j + 1)
                swapped = true
            }
        }
        if !swapped { break }  // early exit optimisation
    }
}

var nums = [64, 34, 25, 12, 22, 11, 90]
bubbleSort(&nums)
print(nums)  // [11, 12, 22, 25, 34, 64, 90]`},{language:"kotlin",code:`fun bubbleSort(arr: IntArray) {
    val n = arr.size
    for (i in 0 until n - 1) {
        var swapped = false
        for (j in 0 until n - i - 1) {
            if (arr[j] > arr[j + 1]) {
                val tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp
                swapped = true
            }
        }
        if (!swapped) break  // early exit optimisation
    }
}

val nums = intArrayOf(64, 34, 25, 12, 22, 11, 90)
bubbleSort(nums)
println(nums.toList())  // [11, 12, 22, 25, 34, 64, 90]`},{language:"typescript",code:`function bubbleSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                swapped = true;
            }
        }
        if (!swapped) break;  // early exit optimisation
    }
    return a;
}

console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90]));
// [11, 12, 22, 25, 34, 64, 90]`},{language:"python",code:`def bubble_sort(arr):
    a = arr.copy()
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break  # early exit optimisation
    return a

print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))
# [11, 12, 22, 25, 34, 64, 90]`},{language:"java",code:`static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;  // early exit optimisation
    }
}

int[] nums = {64, 34, 25, 12, 22, 11, 90};
bubbleSort(nums);
System.out.println(Arrays.toString(nums));  // [11, 12, 22, 25, 34, 64, 90]`}],problems:[{title:"Sort Colors",difficulty:"medium",link:"https://leetcode.com/problems/sort-colors/"},{title:"Sort an Array",difficulty:"medium",link:"https://leetcode.com/problems/sort-an-array/"}]},{slug:"selection-sort",title:"Selection Sort",emoji:"🎯",category:"Sorting",description:"Repeatedly finds the minimum element from the unsorted portion and moves it to the sorted boundary.",complexity:{time:{best:"O(n²)",average:"O(n²)",worst:"O(n²)"},space:"O(1)"},keyPoints:["Makes exactly n−1 swaps regardless of input — useful when writes are expensive","Always O(n²) — does not benefit from pre-sorted data","In-place and simple to implement","Not stable by default (swapping can change relative order of equal elements)","Best suited for small arrays or when minimising swaps matters"],hasVisualizer:!0,codeExamples:[{language:"swift",code:`func selectionSort(_ arr: inout [Int]) {
    let n = arr.count
    for i in 0..<n - 1 {
        var minIdx = i
        for j in i + 1..<n {
            if arr[j] < arr[minIdx] { minIdx = j }
        }
        if minIdx != i { arr.swapAt(i, minIdx) }
    }
}

var nums = [64, 25, 12, 22, 11]
selectionSort(&nums)
print(nums)  // [11, 12, 22, 25, 64]`},{language:"kotlin",code:`fun selectionSort(arr: IntArray) {
    val n = arr.size
    for (i in 0 until n - 1) {
        var minIdx = i
        for (j in i + 1 until n) {
            if (arr[j] < arr[minIdx]) minIdx = j
        }
        if (minIdx != i) {
            val tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp
        }
    }
}

val nums = intArrayOf(64, 25, 12, 22, 11)
selectionSort(nums)
println(nums.toList())  // [11, 12, 22, 25, 64]`},{language:"typescript",code:`function selectionSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];
    }
    return a;
}

console.log(selectionSort([64, 25, 12, 22, 11]));
// [11, 12, 22, 25, 64]`},{language:"python",code:`def selection_sort(arr):
    a = arr.copy()
    n = len(a)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if a[j] < a[min_idx]:
                min_idx = j
        if min_idx != i:
            a[i], a[min_idx] = a[min_idx], a[i]
    return a

print(selection_sort([64, 25, 12, 22, 11]))
# [11, 12, 22, 25, 64]`},{language:"java",code:`static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;
        }
    }
}

int[] nums = {64, 25, 12, 22, 11};
selectionSort(nums);
System.out.println(Arrays.toString(nums));  // [11, 12, 22, 25, 64]`}],problems:[{title:"Sort Colors",difficulty:"medium",link:"https://leetcode.com/problems/sort-colors/"},{title:"Sort an Array",difficulty:"medium",link:"https://leetcode.com/problems/sort-an-array/"}]},{slug:"insertion-sort",title:"Insertion Sort",emoji:"🃏",category:"Sorting",description:"Builds a sorted sub-array one element at a time by inserting each new element into its correct position.",complexity:{time:{best:"O(n)",average:"O(n²)",worst:"O(n²)"},space:"O(1)"},keyPoints:["Best case O(n) on nearly sorted data — very practical","Online algorithm: can sort elements as they arrive one by one","Stable sort: equal elements retain their original order","Used as the final pass in hybrid sorts like Timsort (Python, Java) for small subarrays","Efficient for small inputs (n < 20) due to low overhead"],hasVisualizer:!0,codeExamples:[{language:"swift",code:`func insertionSort(_ arr: inout [Int]) {
    let n = arr.count
    for i in 1..<n {
        let key = arr[i]
        var j = i - 1
        while j >= 0 && arr[j] > key {
            arr[j + 1] = arr[j]
            j -= 1
        }
        arr[j + 1] = key
    }
}

var nums = [12, 11, 13, 5, 6]
insertionSort(&nums)
print(nums)  // [5, 6, 11, 12, 13]`},{language:"kotlin",code:`fun insertionSort(arr: IntArray) {
    val n = arr.size
    for (i in 1 until n) {
        val key = arr[i]
        var j = i - 1
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]
            j--
        }
        arr[j + 1] = key
    }
}

val nums = intArrayOf(12, 11, 13, 5, 6)
insertionSort(nums)
println(nums.toList())  // [5, 6, 11, 12, 13]`},{language:"typescript",code:`function insertionSort(arr: number[]): number[] {
    const a = [...arr];
    const n = a.length;
    for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
    return a;
}

console.log(insertionSort([12, 11, 13, 5, 6]));
// [5, 6, 11, 12, 13]`},{language:"python",code:`def insertion_sort(arr):
    a = arr.copy()
    n = len(a)
    for i in range(1, n):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a

print(insertion_sort([12, 11, 13, 5, 6]))
# [5, 6, 11, 12, 13]`},{language:"java",code:`static void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int[] nums = {12, 11, 13, 5, 6};
insertionSort(nums);
System.out.println(Arrays.toString(nums));  // [5, 6, 11, 12, 13]`}],problems:[{title:"Insertion Sort List",difficulty:"medium",link:"https://leetcode.com/problems/insertion-sort-list/"},{title:"Sort an Array",difficulty:"medium",link:"https://leetcode.com/problems/sort-an-array/"}]},{slug:"merge-sort",title:"Merge Sort",emoji:"🔀",category:"Sorting",description:"A divide-and-conquer algorithm that recursively splits the array in half, sorts each half, then merges them back.",complexity:{time:{best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)"},space:"O(n)"},keyPoints:["Guaranteed O(n log n) in all cases — no worst-case degradation","Stable sort: preserves relative order of equal elements","Requires O(n) extra space for the merge step","Preferred for sorting linked lists (no random access needed)","Basis for external sorting (sorting data too large for RAM)"],hasVisualizer:!0,codeExamples:[{language:"swift",code:`func mergeSort(_ arr: [Int]) -> [Int] {
    guard arr.count > 1 else { return arr }
    let mid = arr.count / 2
    let left  = mergeSort(Array(arr[..<mid]))
    let right = mergeSort(Array(arr[mid...]))
    return merge(left, right)
}

func merge(_ left: [Int], _ right: [Int]) -> [Int] {
    var result = [Int]()
    var i = 0, j = 0
    while i < left.count && j < right.count {
        if left[i] <= right[j] { result.append(left[i]); i += 1 }
        else                   { result.append(right[j]); j += 1 }
    }
    return result + Array(left[i...]) + Array(right[j...])
}

print(mergeSort([38, 27, 43, 3, 9, 82, 10]))
// [3, 9, 10, 27, 38, 43, 82]`},{language:"kotlin",code:`fun mergeSort(arr: IntArray): IntArray {
    if (arr.size <= 1) return arr
    val mid = arr.size / 2
    val left  = mergeSort(arr.copyOfRange(0, mid))
    val right = mergeSort(arr.copyOfRange(mid, arr.size))
    return merge(left, right)
}

fun merge(left: IntArray, right: IntArray): IntArray {
    val result = mutableListOf<Int>()
    var i = 0; var j = 0
    while (i < left.size && j < right.size) {
        if (left[i] <= right[j]) result.add(left[i++])
        else                     result.add(right[j++])
    }
    while (i < left.size)  result.add(left[i++])
    while (j < right.size) result.add(right[j++])
    return result.toIntArray()
}

println(mergeSort(intArrayOf(38, 27, 43, 3, 9, 82, 10)).toList())
// [3, 9, 10, 27, 38, 43, 82]`},{language:"typescript",code:`function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left  = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left: number[], right: number[]): number[] {
    const result: number[] = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) result.push(left[i++]);
        else                     result.push(right[j++]);
    }
    return [...result, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
// [3, 9, 10, 27, 38, 43, 82]`},{language:"python",code:`def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
# [3, 9, 10, 27, 38, 43, 82]`},{language:"java",code:`static int[] mergeSort(int[] arr) {
    if (arr.length <= 1) return arr;
    int mid = arr.length / 2;
    int[] left  = mergeSort(Arrays.copyOfRange(arr, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(arr, mid, arr.length));
    return merge(left, right);
}

static int[] merge(int[] left, int[] right) {
    int[] result = new int[left.length + right.length];
    int i = 0, j = 0, k = 0;
    while (i < left.length && j < right.length) {
        result[k++] = left[i] <= right[j] ? left[i++] : right[j++];
    }
    while (i < left.length)  result[k++] = left[i++];
    while (j < right.length) result[k++] = right[j++];
    return result;
}

int[] nums = {38, 27, 43, 3, 9, 82, 10};
System.out.println(Arrays.toString(mergeSort(nums)));
// [3, 9, 10, 27, 38, 43, 82]`}],problems:[{title:"Sort List",difficulty:"medium",link:"https://leetcode.com/problems/sort-list/"},{title:"Merge Sorted Array",difficulty:"easy",link:"https://leetcode.com/problems/merge-sorted-array/"},{title:"Merge k Sorted Lists",difficulty:"hard",link:"https://leetcode.com/problems/merge-k-sorted-lists/"}]},{slug:"quick-sort",title:"Quick Sort",emoji:"⚡",category:"Sorting",description:"A divide-and-conquer algorithm that picks a pivot, partitions elements around it, then recursively sorts each partition.",complexity:{time:{best:"O(n log n)",average:"O(n log n)",worst:"O(n²)"},space:"O(log n)"},keyPoints:["Average O(n log n) with very low constant factor — fastest in practice for most inputs","Worst case O(n²) occurs with sorted/reverse-sorted input and a bad pivot choice","Randomized pivot or median-of-three strategy prevents worst case","In-place: O(log n) stack space from recursion only","Not stable by default; used in most standard library sort implementations"],hasVisualizer:!0,codeExamples:[{language:"swift",code:`func quickSort(_ arr: inout [Int], _ low: Int, _ high: Int) {
    guard low < high else { return }
    let pi = partition(&arr, low, high)
    quickSort(&arr, low, pi - 1)
    quickSort(&arr, pi + 1, high)
}

func partition(_ arr: inout [Int], _ low: Int, _ high: Int) -> Int {
    let pivot = arr[high]
    var i = low - 1
    for j in low..<high {
        if arr[j] <= pivot { i += 1; arr.swapAt(i, j) }
    }
    arr.swapAt(i + 1, high)
    return i + 1
}

var nums = [10, 7, 8, 9, 1, 5]
quickSort(&nums, 0, nums.count - 1)
print(nums)  // [1, 5, 7, 8, 9, 10]`},{language:"kotlin",code:`fun quickSort(arr: IntArray, low: Int, high: Int) {
    if (low < high) {
        val pi = partition(arr, low, high)
        quickSort(arr, low, pi - 1)
        quickSort(arr, pi + 1, high)
    }
}

fun partition(arr: IntArray, low: Int, high: Int): Int {
    val pivot = arr[high]; var i = low - 1
    for (j in low until high) {
        if (arr[j] <= pivot) {
            i++
            val tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
        }
    }
    val tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp
    return i + 1
}

val nums = intArrayOf(10, 7, 8, 9, 1, 5)
quickSort(nums, 0, nums.size - 1)
println(nums.toList())  // [1, 5, 7, 8, 9, 10]`},{language:"typescript",code:`function quickSort(arr: number[], low: number, high: number): void {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

const nums = [10, 7, 8, 9, 1, 5];
quickSort(nums, 0, nums.length - 1);
console.log(nums);  // [1, 5, 7, 8, 9, 10]`},{language:"python",code:`def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    pivot = arr[high]; i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

nums = [10, 7, 8, 9, 1, 5]
quick_sort(nums, 0, len(nums) - 1)
print(nums)  # [1, 5, 7, 8, 9, 10]`},{language:"java",code:`static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
    }
    int tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp;
    return i + 1;
}

int[] nums = {10, 7, 8, 9, 1, 5};
quickSort(nums, 0, nums.length - 1);
System.out.println(Arrays.toString(nums));  // [1, 5, 7, 8, 9, 10]`}],problems:[{title:"Kth Largest Element in an Array",difficulty:"medium",link:"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{title:"Sort an Array",difficulty:"medium",link:"https://leetcode.com/problems/sort-an-array/"},{title:"Wiggle Sort II",difficulty:"medium",link:"https://leetcode.com/problems/wiggle-sort-ii/"}]},{slug:"linear-search",title:"Linear Search",emoji:"🔍",category:"Searching",description:"Scans every element from the start until the target is found or the end is reached. Works on any unsorted collection.",complexity:{time:{best:"O(1)",average:"O(n)",worst:"O(n)"},space:"O(1)"},keyPoints:["Works on unsorted data — no preprocessing required","O(1) space — no additional memory needed","Simple and reliable but slow for large datasets","Best when the list is small or you expect the element near the front","Necessary when the collection cannot be sorted"],codeExamples:[{language:"swift",code:`func linearSearch<T: Equatable>(_ arr: [T], target: T) -> Int? {
    for (index, element) in arr.enumerated() {
        if element == target { return index }
    }
    return nil
}

let nums = [4, 2, 7, 1, 9, 3, 5]
if let idx = linearSearch(nums, target: 7) {
    print("Found at index \\(idx)")  // Found at index 2
} else {
    print("Not found")
}`},{language:"kotlin",code:`fun <T> linearSearch(arr: List<T>, target: T): Int {
    for (i in arr.indices) {
        if (arr[i] == target) return i
    }
    return -1
}

val nums = listOf(4, 2, 7, 1, 9, 3, 5)
val idx = linearSearch(nums, 7)
if (idx != -1) println("Found at index $idx")  // Found at index 2
else           println("Not found")`},{language:"typescript",code:`function linearSearch<T>(arr: T[], target: T): number {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

const nums = [4, 2, 7, 1, 9, 3, 5];
const idx = linearSearch(nums, 7);
if (idx !== -1) console.log(\`Found at index \${idx}\`);  // Found at index 2
else            console.log("Not found");`},{language:"python",code:`def linear_search(arr, target):
    for i, element in enumerate(arr):
        if element == target:
            return i
    return -1

nums = [4, 2, 7, 1, 9, 3, 5]
idx = linear_search(nums, 7)
if idx != -1:
    print(f"Found at index {idx}")  # Found at index 2
else:
    print("Not found")`},{language:"java",code:`static <T> int linearSearch(T[] arr, T target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i].equals(target)) return i;
    }
    return -1;
}

Integer[] nums = {4, 2, 7, 1, 9, 3, 5};
int idx = linearSearch(nums, 7);
if (idx != -1) System.out.println("Found at index " + idx);  // Found at index 2
else           System.out.println("Not found");`}],problems:[{title:"Find the Index of the First Occurrence in a String",difficulty:"easy",link:"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{title:"Search in a Binary Search Tree",difficulty:"easy",link:"https://leetcode.com/problems/search-in-a-binary-search-tree/"}]},{slug:"binary-search",title:"Binary Search",emoji:"🎯",category:"Searching",description:"Halves the search space each step by comparing the target to the middle element. Requires a sorted collection.",complexity:{time:{best:"O(1)",average:"O(log n)",worst:"O(log n)"},space:"O(1)"},keyPoints:["Requires sorted input — cannot work on unsorted data","Eliminates half the remaining search space every comparison","O(log n) is dramatically faster than O(n) for large inputs","Calculate mid as low + (high - low) / 2 to avoid integer overflow","Template applies to many problems: find first/last occurrence, boundary conditions"],codeExamples:[{language:"swift",code:`func binarySearch(_ arr: [Int], target: Int) -> Int? {
    var low = 0, high = arr.count - 1
    while low <= high {
        let mid = low + (high - low) / 2
        if      arr[mid] == target { return mid }
        else if arr[mid] < target  { low  = mid + 1 }
        else                       { high = mid - 1 }
    }
    return nil
}

let sorted = [1, 3, 5, 7, 9, 11, 13, 15]
if let idx = binarySearch(sorted, target: 7) {
    print("Found at index \\(idx)")  // Found at index 3
}`},{language:"kotlin",code:`fun binarySearch(arr: IntArray, target: Int): Int {
    var low = 0; var high = arr.size - 1
    while (low <= high) {
        val mid = low + (high - low) / 2
        when {
            arr[mid] == target -> return mid
            arr[mid] < target  -> low  = mid + 1
            else               -> high = mid - 1
        }
    }
    return -1
}

val sorted = intArrayOf(1, 3, 5, 7, 9, 11, 13, 15)
val idx = binarySearch(sorted, 7)
if (idx != -1) println("Found at index $idx")  // Found at index 3`},{language:"typescript",code:`function binarySearch(arr: number[], target: number): number {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor(low + (high - low) / 2);
        if      (arr[mid] === target) return mid;
        else if (arr[mid] < target)   low  = mid + 1;
        else                          high = mid - 1;
    }
    return -1;
}

const sorted = [1, 3, 5, 7, 9, 11, 13, 15];
const idx = binarySearch(sorted, 7);
if (idx !== -1) console.log(\`Found at index \${idx}\`);  // Found at index 3`},{language:"python",code:`def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if   arr[mid] == target: return mid
        elif arr[mid] < target:  low  = mid + 1
        else:                    high = mid - 1
    return -1

sorted_arr = [1, 3, 5, 7, 9, 11, 13, 15]
idx = binary_search(sorted_arr, 7)
if idx != -1:
    print(f"Found at index {idx}")  # Found at index 3`},{language:"java",code:`static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if      (arr[mid] == target) return mid;
        else if (arr[mid] < target)  low  = mid + 1;
        else                          high = mid - 1;
    }
    return -1;
}

int[] sorted = {1, 3, 5, 7, 9, 11, 13, 15};
int idx = binarySearch(sorted, 7);
if (idx != -1) System.out.println("Found at index " + idx);  // Found at index 3`}],problems:[{title:"Binary Search",difficulty:"easy",link:"https://leetcode.com/problems/binary-search/"},{title:"First Bad Version",difficulty:"easy",link:"https://leetcode.com/problems/first-bad-version/"},{title:"Search a 2D Matrix",difficulty:"medium",link:"https://leetcode.com/problems/search-a-2d-matrix/"},{title:"Find Minimum in Rotated Sorted Array",difficulty:"medium",link:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"}]},{slug:"bfs",title:"Breadth-First Search",emoji:"🌊",category:"Graph Algorithms",description:"Explores all neighbors at the current depth before moving deeper, using a queue to process nodes level by level.",complexity:{time:{worst:"O(V + E)"},space:"O(V)"},keyPoints:["Processes nodes level by level — guarantees shortest path in unweighted graphs","Uses a queue (FIFO) to maintain the frontier","Mark nodes as visited before enqueuing to avoid processing the same node twice","Space O(V) — the queue can hold up to all vertices in the worst case","Applications: shortest path, level-order traversal, nearest neighbor, bipartiteness check"],codeExamples:[{language:"swift",code:`func bfs(graph: [Int: [Int]], start: Int) -> [Int] {
    var visited = Set<Int>()
    var queue = [start]
    var result = [Int]()

    visited.insert(start)

    while !queue.isEmpty {
        let node = queue.removeFirst()
        result.append(node)
        for neighbor in graph[node] ?? [] where !visited.contains(neighbor) {
            visited.insert(neighbor)
            queue.append(neighbor)
        }
    }
    return result
}

let graph = [0: [1, 2], 1: [0, 3, 4], 2: [0, 5], 3: [1], 4: [1], 5: [2]]
print(bfs(graph: graph, start: 0))  // [0, 1, 2, 3, 4, 5]`},{language:"kotlin",code:`fun bfs(graph: Map<Int, List<Int>>, start: Int): List<Int> {
    val visited = mutableSetOf<Int>()
    val queue   = ArrayDeque<Int>()
    val result  = mutableListOf<Int>()

    queue.add(start); visited.add(start)

    while (queue.isNotEmpty()) {
        val node = queue.removeFirst()
        result.add(node)
        for (neighbor in graph[node] ?: emptyList()) {
            if (neighbor !in visited) {
                visited.add(neighbor); queue.add(neighbor)
            }
        }
    }
    return result
}

val graph = mapOf(0 to listOf(1, 2), 1 to listOf(0, 3, 4),
                  2 to listOf(0, 5), 3 to listOf(1), 4 to listOf(1), 5 to listOf(2))
println(bfs(graph, 0))  // [0, 1, 2, 3, 4, 5]`},{language:"typescript",code:`function bfs(graph: Map<number, number[]>, start: number): number[] {
    const visited = new Set<number>();
    const queue: number[] = [start];
    const result: number[] = [];

    visited.add(start);

    while (queue.length > 0) {
        const node = queue.shift()!;
        result.push(node);
        for (const neighbor of graph.get(node) ?? []) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
    return result;
}

const graph = new Map([[0,[1,2]],[1,[0,3,4]],[2,[0,5]],[3,[1]],[4,[1]],[5,[2]]]);
console.log(bfs(graph, 0));  // [0, 1, 2, 3, 4, 5]`},{language:"python",code:`from collections import deque

def bfs(graph, start):
    visited = set()
    queue   = deque([start])
    result  = []

    visited.add(start)

    while queue:
        node = queue.popleft()
        result.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return result

graph = {0:[1,2], 1:[0,3,4], 2:[0,5], 3:[1], 4:[1], 5:[2]}
print(bfs(graph, 0))  # [0, 1, 2, 3, 4, 5]`},{language:"java",code:`import java.util.*;

static List<Integer> bfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer> visited = new HashSet<>();
    Deque<Integer> queue = new ArrayDeque<>();
    List<Integer> result = new ArrayList<>();

    queue.add(start); visited.add(start);

    while (!queue.isEmpty()) {
        int node = queue.poll();
        result.add(node);
        for (int neighbor : graph.getOrDefault(node, List.of())) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor); queue.add(neighbor);
            }
        }
    }
    return result;
}

Map<Integer, List<Integer>> graph = Map.of(
    0, List.of(1, 2), 1, List.of(0, 3, 4),
    2, List.of(0, 5), 3, List.of(1), 4, List.of(1), 5, List.of(2));
System.out.println(bfs(graph, 0));  // [0, 1, 2, 3, 4, 5]`}],problems:[{title:"Binary Tree Level Order Traversal",difficulty:"medium",link:"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{title:"Number of Islands",difficulty:"medium",link:"https://leetcode.com/problems/number-of-islands/"},{title:"Course Schedule",difficulty:"medium",link:"https://leetcode.com/problems/course-schedule/"},{title:"Word Ladder",difficulty:"hard",link:"https://leetcode.com/problems/word-ladder/"}]},{slug:"dfs",title:"Depth-First Search",emoji:"🕳️",category:"Graph Algorithms",description:"Explores as deep as possible along each branch before backtracking, using recursion or an explicit stack.",complexity:{time:{worst:"O(V + E)"},space:"O(V)"},keyPoints:["Explores one path completely before exploring alternatives","Can be implemented recursively (call stack) or with an explicit stack","O(V) space for the recursion stack in the worst case (path graph)","Does not guarantee shortest path — use BFS for that","Applications: topological sort, cycle detection, connected components, maze solving"],codeExamples:[{language:"swift",code:`func dfs(graph: [Int: [Int]], start: Int) -> [Int] {
    var visited = Set<Int>()
    var result  = [Int]()

    func explore(_ node: Int) {
        visited.insert(node)
        result.append(node)
        for neighbor in graph[node] ?? [] where !visited.contains(neighbor) {
            explore(neighbor)
        }
    }

    explore(start)
    return result
}

let graph = [0: [1, 2], 1: [0, 3, 4], 2: [0, 5], 3: [1], 4: [1], 5: [2]]
print(dfs(graph: graph, start: 0))  // [0, 1, 3, 4, 2, 5]`},{language:"kotlin",code:`fun dfs(graph: Map<Int, List<Int>>, start: Int): List<Int> {
    val visited = mutableSetOf<Int>()
    val result  = mutableListOf<Int>()

    fun explore(node: Int) {
        visited.add(node); result.add(node)
        for (neighbor in graph[node] ?: emptyList()) {
            if (neighbor !in visited) explore(neighbor)
        }
    }

    explore(start)
    return result
}

val graph = mapOf(0 to listOf(1, 2), 1 to listOf(0, 3, 4),
                  2 to listOf(0, 5), 3 to listOf(1), 4 to listOf(1), 5 to listOf(2))
println(dfs(graph, 0))  // [0, 1, 3, 4, 2, 5]`},{language:"typescript",code:`function dfs(graph: Map<number, number[]>, start: number): number[] {
    const visited = new Set<number>();
    const result: number[] = [];

    function explore(node: number): void {
        visited.add(node);
        result.push(node);
        for (const neighbor of graph.get(node) ?? []) {
            if (!visited.has(neighbor)) explore(neighbor);
        }
    }

    explore(start);
    return result;
}

const graph = new Map([[0,[1,2]],[1,[0,3,4]],[2,[0,5]],[3,[1]],[4,[1]],[5,[2]]]);
console.log(dfs(graph, 0));  // [0, 1, 3, 4, 2, 5]`},{language:"python",code:`def dfs(graph, start):
    visited = set()
    result  = []

    def explore(node):
        visited.add(node)
        result.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                explore(neighbor)

    explore(start)
    return result

graph = {0:[1,2], 1:[0,3,4], 2:[0,5], 3:[1], 4:[1], 5:[2]}
print(dfs(graph, 0))  # [0, 1, 3, 4, 2, 5]`},{language:"java",code:`import java.util.*;

static List<Integer> dfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer> visited = new HashSet<>();
    List<Integer> result = new ArrayList<>();
    explore(graph, start, visited, result);
    return result;
}

static void explore(Map<Integer, List<Integer>> graph, int node,
                     Set<Integer> visited, List<Integer> result) {
    visited.add(node);
    result.add(node);
    for (int neighbor : graph.getOrDefault(node, List.of())) {
        if (!visited.contains(neighbor)) explore(graph, neighbor, visited, result);
    }
}

Map<Integer, List<Integer>> graph = Map.of(
    0, List.of(1, 2), 1, List.of(0, 3, 4),
    2, List.of(0, 5), 3, List.of(1), 4, List.of(1), 5, List.of(2));
System.out.println(dfs(graph, 0));  // [0, 1, 3, 4, 2, 5]`}],problems:[{title:"Number of Islands",difficulty:"medium",link:"https://leetcode.com/problems/number-of-islands/"},{title:"Clone Graph",difficulty:"medium",link:"https://leetcode.com/problems/clone-graph/"},{title:"Path Sum",difficulty:"easy",link:"https://leetcode.com/problems/path-sum/"},{title:"Course Schedule II",difficulty:"medium",link:"https://leetcode.com/problems/course-schedule-ii/"}]}],zg=[...new Set(Zs.map(t=>t.category))],Md=[{slug:"singleton",title:"Singleton",emoji:"🔒",category:"Creational",intent:"Ensures a class has only one instance and provides a global access point to it.",problem:"Some resources — database connections, configuration, caches — should exist only once. Without Singleton, calling `new Manager()` in multiple places creates separate instances that can get out of sync.",keyPoints:["Only one instance exists for the entire application lifetime","Lazy initialization: the instance is created on first access","Thread safety is required in concurrent environments — use dispatch queues or synchronized blocks","Difficult to unit-test because it carries global state across tests","Prefer dependency injection over Singleton where testability matters"],whenToUse:["Shared resources like a database connection, logger, or analytics tracker","Configuration managers that should read settings only once","In-memory cache shared across the whole app","Hardware interface wrappers (serial port, Bluetooth manager)"],realWorldExamples:[{platform:"iOS",example:"URLSession.shared, UserDefaults.standard, NotificationCenter.default"},{platform:"Android",example:"Room database instance, Retrofit client, SharedPreferences"},{platform:"Web",example:"Database connection pool, logger instance, event bus"}],codeExamples:[{language:"swift",code:`final class AppSettings {
    static let shared = AppSettings()
    private init() {}   // prevents external instantiation

    var theme: String = "light"
    var language: String = "en"
}

// Usage — always the same instance
AppSettings.shared.theme = "dark"
print(AppSettings.shared.theme) // "dark"

// Real-world equivalents:
// URLSession.shared
// UserDefaults.standard
// NotificationCenter.default`},{language:"kotlin",code:`// Kotlin object declaration is a Singleton by definition
object AppSettings {
    var theme: String = "light"
    var language: String = "en"
}

// Usage
AppSettings.theme = "dark"
println(AppSettings.theme) // "dark"

// Companion object factory for lazy initialization
class Database private constructor() {
    companion object {
        @Volatile private var instance: Database? = null
        fun getInstance() = instance ?: synchronized(this) {
            instance ?: Database().also { instance = it }
        }
    }
}`},{language:"typescript",code:`class AppSettings {
    private static instance: AppSettings;
    private constructor() {}

    static getInstance(): AppSettings {
        if (!AppSettings.instance) {
            AppSettings.instance = new AppSettings();
        }
        return AppSettings.instance;
    }

    theme: string = "light";
    language: string = "en";
}

// Usage — always the same instance
const s1 = AppSettings.getInstance();
const s2 = AppSettings.getInstance();
s1.theme = "dark";
console.log(s2.theme);         // "dark" — same object
console.log(s1 === s2);        // true`},{language:"python",code:`class AppSettings:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.theme = "light"
            cls._instance.language = "en"
        return cls._instance

# Usage — always the same instance
s1 = AppSettings()
s2 = AppSettings()
s1.theme = "dark"
print(s2.theme)        # "dark" — same object
print(s1 is s2)        # True`},{language:"java",code:`public final class AppSettings {
    private static volatile AppSettings instance;

    public String theme = "light";
    public String language = "en";

    private AppSettings() {}

    public static AppSettings getInstance() {
        if (instance == null) {
            synchronized (AppSettings.class) {
                if (instance == null) instance = new AppSettings();
            }
        }
        return instance;
    }
}

// Usage — always the same instance
AppSettings s1 = AppSettings.getInstance();
AppSettings s2 = AppSettings.getInstance();
s1.theme = "dark";
System.out.println(s2.theme);        // "dark" — same object
System.out.println(s1 == s2);        // true`}]},{slug:"factory-method",title:"Factory Method",emoji:"🏭",category:"Creational",intent:"Defines an interface for creating objects but lets subclasses or a factory function decide which class to instantiate.",problem:"Client code needs objects but shouldn't be coupled to their concrete classes. Hard-coding `new ConcreteType()` everywhere makes switching implementations painful.",keyPoints:["Decouples client code from concrete class implementations","Open/Closed: add new product types without modifying existing code","The factory encapsulates all knowledge of which class to create","Can return different subclasses based on input parameters","Abstract Factory extends this by creating families of related objects"],whenToUse:["When you don't know ahead of time which class to instantiate","When you want to centralize and control object creation logic","When subclasses should decide what objects to create","When creating objects of different types based on runtime config or environment"],realWorldExamples:[{platform:"iOS",example:"UITableView.dequeueReusableCell(withIdentifier:), UICollectionView cell registration"},{platform:"Android",example:"ViewModelProvider.Factory, RecyclerView.ViewHolder creation in onCreateViewHolder"},{platform:"Web",example:"React.createElement, document.createElement, Knex query builder"}],codeExamples:[{language:"swift",code:`protocol Notification {
    func send(to recipient: String)
}

struct EmailNotification: Notification {
    func send(to recipient: String) { print("Email → \\(recipient)") }
}

struct PushNotification: Notification {
    func send(to recipient: String) { print("Push → \\(recipient)") }
}

struct SMSNotification: Notification {
    func send(to recipient: String) { print("SMS → \\(recipient)") }
}

// Factory function
enum Channel { case email, push, sms }

func makeNotification(for channel: Channel) -> Notification {
    switch channel {
    case .email: return EmailNotification()
    case .push:  return PushNotification()
    case .sms:   return SMSNotification()
    }
}

let n = makeNotification(for: .push)
n.send(to: "agus@example.com")  // "Push → agus@example.com"`},{language:"kotlin",code:`interface Notification {
    fun send(recipient: String)
}

class EmailNotification : Notification {
    override fun send(recipient: String) = println("Email → $recipient")
}

class PushNotification : Notification {
    override fun send(recipient: String) = println("Push → $recipient")
}

class SMSNotification : Notification {
    override fun send(recipient: String) = println("SMS → $recipient")
}

enum class Channel { EMAIL, PUSH, SMS }

fun createNotification(channel: Channel): Notification = when (channel) {
    Channel.EMAIL -> EmailNotification()
    Channel.PUSH  -> PushNotification()
    Channel.SMS   -> SMSNotification()
}

val notification = createNotification(Channel.PUSH)
notification.send("agus@example.com")  // "Push → agus@example.com"`},{language:"typescript",code:`interface Notification {
    send(recipient: string): void;
}

class EmailNotification implements Notification {
    send(recipient: string) { console.log(\`Email → \${recipient}\`); }
}

class PushNotification implements Notification {
    send(recipient: string) { console.log(\`Push → \${recipient}\`); }
}

class SMSNotification implements Notification {
    send(recipient: string) { console.log(\`SMS → \${recipient}\`); }
}

type Channel = "email" | "push" | "sms";

function createNotification(channel: Channel): Notification {
    const map: Record<Channel, new () => Notification> = {
        email: EmailNotification,
        push:  PushNotification,
        sms:   SMSNotification,
    };
    return new map[channel]();
}

const n = createNotification("push");
n.send("agus@example.com");  // "Push → agus@example.com"`},{language:"python",code:`from abc import ABC, abstractmethod

class Notification(ABC):
    @abstractmethod
    def send(self, recipient: str) -> None: pass

class EmailNotification(Notification):
    def send(self, recipient: str) -> None:
        print(f"Email → {recipient}")

class PushNotification(Notification):
    def send(self, recipient: str) -> None:
        print(f"Push → {recipient}")

class SMSNotification(Notification):
    def send(self, recipient: str) -> None:
        print(f"SMS → {recipient}")

def create_notification(channel: str) -> Notification:
    registry = {
        "email": EmailNotification,
        "push":  PushNotification,
        "sms":   SMSNotification,
    }
    cls = registry.get(channel)
    if not cls: raise ValueError(f"Unknown channel: {channel}")
    return cls()

n = create_notification("push")
n.send("agus@example.com")  # "Push → agus@example.com"`},{language:"java",code:`interface Notification {
    void send(String recipient);
}

class EmailNotification implements Notification {
    public void send(String recipient) { System.out.println("Email → " + recipient); }
}

class PushNotification implements Notification {
    public void send(String recipient) { System.out.println("Push → " + recipient); }
}

class SMSNotification implements Notification {
    public void send(String recipient) { System.out.println("SMS → " + recipient); }
}

enum Channel { EMAIL, PUSH, SMS }

class NotificationFactory {
    static Notification create(Channel channel) {
        switch (channel) {
            case EMAIL: return new EmailNotification();
            case PUSH:  return new PushNotification();
            case SMS:   return new SMSNotification();
            default: throw new IllegalArgumentException("Unknown channel");
        }
    }
}

Notification n = NotificationFactory.create(Channel.PUSH);
n.send("agus@example.com");  // "Push → agus@example.com"`}]},{slug:"builder",title:"Builder",emoji:"🔨",category:"Creational",intent:"Constructs complex objects step by step using a fluent interface, separating construction from representation.",problem:"A class with many optional parameters leads to telescoping constructors or long init calls that are hard to read. You need a clean way to build objects incrementally.",keyPoints:["Method chaining (fluent interface) makes construction readable","Same builder can produce different representations","Validates required fields only at build() time","Immutable result: once built, the object is complete",'Avoids the "telescoping constructor" anti-pattern'],whenToUse:["Objects with many optional or configurable fields","When the object requires multi-step construction","When you want to create different configurations of the same object type","HTTP request builders, query builders, notification payloads"],realWorldExamples:[{platform:"iOS",example:"URLComponents, NSAttributedString, UIAlertController + addAction calls"},{platform:"Android",example:"AlertDialog.Builder, Notification.Builder, OkHttpClient.Builder"},{platform:"Web",example:"URLSearchParams, axios config, Knex/TypeORM query builders"}],codeExamples:[{language:"swift",code:`struct PushPayload {
    let title: String
    let body: String
    let badge: Int
    let sound: String
    let category: String?
}

final class PushPayloadBuilder {
    private var title = ""
    private var body  = ""
    private var badge = 0
    private var sound = "default"
    private var category: String?

    func title(_ v: String)    -> Self { title    = v; return self }
    func body(_ v: String)     -> Self { body     = v; return self }
    func badge(_ v: Int)       -> Self { badge    = v; return self }
    func sound(_ v: String)    -> Self { sound    = v; return self }
    func category(_ v: String) -> Self { category = v; return self }

    func build() -> PushPayload {
        PushPayload(title: title, body: body, badge: badge,
                    sound: sound, category: category)
    }
}

let payload = PushPayloadBuilder()
    .title("New Message")
    .body("You have 3 unread messages")
    .badge(3)
    .category("MESSAGE")
    .build()`},{language:"kotlin",code:`data class PushPayload(
    val title: String,
    val body: String,
    val badge: Int = 0,
    val sound: String = "default",
    val category: String? = null
)

class PushPayloadBuilder {
    private var title    = ""
    private var body     = ""
    private var badge    = 0
    private var sound    = "default"
    private var category: String? = null

    fun title(v: String)    = apply { title    = v }
    fun body(v: String)     = apply { body     = v }
    fun badge(v: Int)       = apply { badge    = v }
    fun sound(v: String)    = apply { sound    = v }
    fun category(v: String) = apply { category = v }

    fun build() = PushPayload(title, body, badge, sound, category)
}

val payload = PushPayloadBuilder()
    .title("New Message")
    .body("You have 3 unread messages")
    .badge(3)
    .category("MESSAGE")
    .build()`},{language:"typescript",code:`interface PushPayload {
    title: string;
    body: string;
    badge: number;
    sound: string;
    category?: string;
}

class PushPayloadBuilder {
    private config: Partial<PushPayload> = { badge: 0, sound: "default" };

    title(v: string): this    { this.config.title    = v; return this; }
    body(v: string): this     { this.config.body     = v; return this; }
    badge(v: number): this    { this.config.badge    = v; return this; }
    sound(v: string): this    { this.config.sound    = v; return this; }
    category(v: string): this { this.config.category = v; return this; }

    build(): PushPayload {
        if (!this.config.title || !this.config.body)
            throw new Error("title and body are required");
        return this.config as PushPayload;
    }
}

const payload = new PushPayloadBuilder()
    .title("New Message")
    .body("You have 3 unread messages")
    .badge(3)
    .category("MESSAGE")
    .build();`},{language:"python",code:`from dataclasses import dataclass
from typing import Optional

@dataclass
class PushPayload:
    title: str
    body: str
    badge: int = 0
    sound: str = "default"
    category: Optional[str] = None

class PushPayloadBuilder:
    def __init__(self):
        self._title    = ""
        self._body     = ""
        self._badge    = 0
        self._sound    = "default"
        self._category = None

    def title(self, v: str) -> "PushPayloadBuilder":
        self._title = v; return self

    def body(self, v: str) -> "PushPayloadBuilder":
        self._body = v; return self

    def badge(self, v: int) -> "PushPayloadBuilder":
        self._badge = v; return self

    def category(self, v: str) -> "PushPayloadBuilder":
        self._category = v; return self

    def build(self) -> PushPayload:
        return PushPayload(self._title, self._body,
                           self._badge, self._sound, self._category)

payload = (PushPayloadBuilder()
    .title("New Message")
    .body("You have 3 unread messages")
    .badge(3)
    .category("MESSAGE")
    .build())`},{language:"java",code:`class PushPayload {
    final String title, body, sound, category;
    final int badge;

    private PushPayload(Builder b) {
        this.title = b.title; this.body = b.body;
        this.badge = b.badge; this.sound = b.sound; this.category = b.category;
    }

    static class Builder {
        private String title = "", body = "", sound = "default", category;
        private int badge = 0;

        Builder title(String v)    { this.title = v; return this; }
        Builder body(String v)     { this.body = v; return this; }
        Builder badge(int v)       { this.badge = v; return this; }
        Builder sound(String v)    { this.sound = v; return this; }
        Builder category(String v) { this.category = v; return this; }

        PushPayload build() {
            if (title.isEmpty() || body.isEmpty())
                throw new IllegalStateException("title and body are required");
            return new PushPayload(this);
        }
    }
}

PushPayload payload = new PushPayload.Builder()
    .title("New Message")
    .body("You have 3 unread messages")
    .badge(3)
    .category("MESSAGE")
    .build();`}]},{slug:"prototype",title:"Prototype",emoji:"🧬",category:"Creational",intent:"Creates new objects by cloning an existing instance rather than constructing from scratch.",problem:"Creating a new object is expensive or complex. You need a copy that starts as an exact replica of an existing one, with only a few differences.",keyPoints:["Cloning is often faster than constructing from scratch","Deep copy duplicates nested objects; shallow copy shares them — know the difference","Clone preserves the internal state that may be hard to reconstruct externally","The client does not need to know the concrete class of the object",'Useful for creating "template" objects with preset defaults'],whenToUse:["Object construction is costly and a similar object already exists","Config or template objects shared as a starting point with minor variations","When you need to copy objects without depending on their concrete classes","Undo/redo — snapshot the state by cloning before modification"],realWorldExamples:[{platform:"iOS",example:"NSCopying / NSMutableCopying, UIImage copy, deep copy via NSKeyedArchiver"},{platform:"Android",example:"Kotlin data class .copy(), Parcelable, Bundle.clone()"},{platform:"Web",example:"structuredClone(), spread { ...obj }, Object.assign({}, obj)"}],codeExamples:[{language:"swift",code:`final class Theme: NSCopying {
    var primaryColor: String
    var font: String
    var isDark: Bool

    init(color: String, font: String, dark: Bool) {
        primaryColor = color; self.font = font; isDark = dark
    }

    func copy(with zone: NSZone? = nil) -> Any {
        Theme(color: primaryColor, font: font, dark: isDark)
    }
}

let light = Theme(color: "#FF4D1C", font: "SF Pro", dark: false)
let dark   = light.copy() as! Theme
dark.isDark       = true
dark.primaryColor = "#FF6B47"

print(light.isDark)        // false — original unchanged
print(dark.isDark)         // true`},{language:"kotlin",code:`// Kotlin data classes get copy() for free
data class Theme(
    val primaryColor: String,
    val font: String,
    val isDark: Boolean
)

val light = Theme("#FF4D1C", "Roboto", isDark = false)

// copy() creates a shallow clone with optional overrides
val dark = light.copy(isDark = true, primaryColor = "#FF6B47")

println(light.isDark)        // false — original unchanged
println(dark.isDark)         // true
println(light === dark)      // false — different objects`},{language:"typescript",code:`interface Theme {
    primaryColor: string;
    font: string;
    isDark: boolean;
}

class ThemePrototype implements Theme {
    constructor(
        public primaryColor: string,
        public font: string,
        public isDark: boolean
    ) {}

    clone(): ThemePrototype {
        return new ThemePrototype(this.primaryColor, this.font, this.isDark);
    }
}

const light = new ThemePrototype("#FF4D1C", "Inter", false);
const dark   = light.clone();
dark.isDark       = true;
dark.primaryColor = "#FF6B47";

console.log(light.isDark);   // false — original unchanged
console.log(dark.isDark);    // true`},{language:"python",code:`import copy
from dataclasses import dataclass

@dataclass
class Theme:
    primary_color: str
    font: str
    is_dark: bool

    def clone(self) -> "Theme":
        return copy.deepcopy(self)

light = Theme("#FF4D1C", "Inter", is_dark=False)
dark  = light.clone()
dark.is_dark       = True
dark.primary_color = "#FF6B47"

print(light.is_dark)    # False — original unchanged
print(dark.is_dark)     # True
print(light is dark)    # False — different objects`},{language:"java",code:`class Theme implements Cloneable {
    String primaryColor;
    String font;
    boolean isDark;

    Theme(String color, String font, boolean dark) {
        this.primaryColor = color; this.font = font; this.isDark = dark;
    }

    @Override
    public Theme clone() {
        try {
            return (Theme) super.clone();
        } catch (CloneNotSupportedException e) {
            throw new AssertionError(e);
        }
    }
}

Theme light = new Theme("#FF4D1C", "Roboto", false);
Theme dark  = light.clone();
dark.isDark       = true;
dark.primaryColor = "#FF6B47";

System.out.println(light.isDark);   // false — original unchanged
System.out.println(dark.isDark);    // true
System.out.println(light == dark);  // false — different objects`}]},{slug:"adapter",title:"Adapter",emoji:"🔌",category:"Structural",intent:"Wraps an incompatible interface so it can work with existing code without modification.",problem:"You want to use a third-party library or legacy class, but its interface doesn't match what your code expects. You can't (or don't want to) modify either side.",keyPoints:["Bridges two incompatible interfaces without changing their source code","Object adapter wraps the instance (composition); class adapter uses inheritance","The client only ever sees the target interface — not the adapted class","Common when integrating third-party SDKs or legacy code","Can adapt multiple adaptees if needed (multi-adapter)"],whenToUse:["Using a third-party library with a different interface than what your code expects","Reusing legacy code that cannot be modified","Multiple classes with incompatible interfaces need to collaborate","Providing a stable interface while underlying implementations change"],realWorldExamples:[{platform:"iOS",example:"UITableViewDataSource & UICollectionViewDataSource adapting model arrays to views"},{platform:"Android",example:"RecyclerView.Adapter adapting List<T> to RecyclerView cells"},{platform:"Web",example:"Axios adapters (browser/node), ORM adapters for different databases"}],codeExamples:[{language:"swift",code:`// Legacy payment SDK (cannot modify)
class LegacyPaymentSDK {
    func makePayment(amount: Double, cardNumber: String) -> Bool {
        print("Legacy: charging $\\(amount) to \\(cardNumber)")
        return true
    }
}

// Modern interface our app depends on
protocol PaymentProcessor {
    func process(amount: Double, method: String) -> Bool
}

// Adapter: wraps legacy to match our interface
class PaymentAdapter: PaymentProcessor {
    private let sdk = LegacyPaymentSDK()

    func process(amount: Double, method: String) -> Bool {
        sdk.makePayment(amount: amount, cardNumber: method)
    }
}

// App code only knows about PaymentProcessor
let processor: PaymentProcessor = PaymentAdapter()
processor.process(amount: 99.99, method: "4111-1111-1111-1111")`},{language:"kotlin",code:`// Legacy SDK
class LegacyPaymentSDK {
    fun makePayment(amount: Double, cardNumber: String): Boolean {
        println("Legacy: charging $$amount to $cardNumber")
        return true
    }
}

// Modern interface
interface PaymentProcessor {
    fun process(amount: Double, method: String): Boolean
}

// Adapter
class PaymentAdapter : PaymentProcessor {
    private val sdk = LegacyPaymentSDK()
    override fun process(amount: Double, method: String) =
        sdk.makePayment(amount, method)
}

// Usage
val processor: PaymentProcessor = PaymentAdapter()
processor.process(99.99, "4111-1111-1111-1111")`},{language:"typescript",code:`// Legacy logger (cannot modify)
class LegacyLogger {
    log(severity: number, message: string): void {
        console.log(\`[\${severity}] \${message}\`);
    }
}

// Modern interface our app expects
interface AppLogger {
    info(msg: string): void;
    warn(msg: string): void;
    error(msg: string): void;
}

// Adapter
class LoggerAdapter implements AppLogger {
    constructor(private legacy: LegacyLogger) {}

    info(msg: string): void  { this.legacy.log(1, msg); }
    warn(msg: string): void  { this.legacy.log(2, msg); }
    error(msg: string): void { this.legacy.log(3, msg); }
}

const logger: AppLogger = new LoggerAdapter(new LegacyLogger());
logger.info("App started");   // [1] App started
logger.error("Crash!");       // [3] Crash!`},{language:"python",code:`# Legacy SDK
class LegacyPaymentSDK:
    def make_payment(self, amount: float, card_number: str) -> bool:
        print(f"Legacy: charging \${amount} to {card_number}")
        return True

# Modern interface
class PaymentProcessor:
    def process(self, amount: float, method: str) -> bool:
        raise NotImplementedError

# Adapter
class PaymentAdapter(PaymentProcessor):
    def __init__(self):
        self._sdk = LegacyPaymentSDK()

    def process(self, amount: float, method: str) -> bool:
        return self._sdk.make_payment(amount, method)

processor = PaymentAdapter()
processor.process(99.99, "4111-1111-1111-1111")`},{language:"java",code:`// Legacy SDK (cannot modify)
class LegacyPaymentSDK {
    boolean makePayment(double amount, String cardNumber) {
        System.out.println("Legacy: charging $" + amount + " to " + cardNumber);
        return true;
    }
}

// Modern interface our app depends on
interface PaymentProcessor {
    boolean process(double amount, String method);
}

// Adapter
class PaymentAdapter implements PaymentProcessor {
    private final LegacyPaymentSDK sdk = new LegacyPaymentSDK();

    public boolean process(double amount, String method) {
        return sdk.makePayment(amount, method);
    }
}

PaymentProcessor processor = new PaymentAdapter();
processor.process(99.99, "4111-1111-1111-1111");`}]},{slug:"decorator",title:"Decorator",emoji:"🎀",category:"Structural",intent:"Wraps an object to add new behavior dynamically, without subclassing.",problem:"You need to add responsibilities to individual objects, not the whole class. Subclassing leads to a combinatorial explosion when features are mixed (e.g. bold + italic + underline text).",keyPoints:["Each decorator wraps the component and delegates the core call to it","Decorators can be stacked in any order — highly composable","Follows Open/Closed Principle: extend behavior without modifying existing code","More flexible than inheritance — applied at runtime per object, not per class","Watch for deep nesting — too many layers can be hard to debug"],whenToUse:["Adding behavior to individual objects at runtime without affecting others","When subclassing would produce an explosion of classes for every combination","When extending with inheritance isn't possible (sealed/final classes)","Logging, validation, caching, and compression wrappers"],realWorldExamples:[{platform:"iOS",example:"Combine operators (.map, .filter, .debounce chain), SwiftUI view modifiers"},{platform:"Android",example:"Compose Modifier chaining, Kotlin extension functions, OkHttp interceptors"},{platform:"Web",example:"Express middleware, React Higher-Order Components, Redux enhancers"}],codeExamples:[{language:"swift",code:`protocol DataSource {
    func fetchData() -> String
}

class RemoteDataSource: DataSource {
    func fetchData() -> String { "raw data" }
}

class CachingDecorator: DataSource {
    private let wrapped: DataSource
    private var cache: String?
    init(_ ds: DataSource) { wrapped = ds }

    func fetchData() -> String {
        if let cached = cache { print("Cache hit"); return cached }
        let data = wrapped.fetchData()
        cache = data; return data
    }
}

class LoggingDecorator: DataSource {
    private let wrapped: DataSource
    init(_ ds: DataSource) { wrapped = ds }

    func fetchData() -> String {
        print("Fetching data...")
        let data = wrapped.fetchData()
        print("Got: \\(data)")
        return data
    }
}

// Stack decorators — order matters
let source: DataSource = LoggingDecorator(CachingDecorator(RemoteDataSource()))
_ = source.fetchData()  // "Fetching..." → cache miss → "Got: raw data"
_ = source.fetchData()  // "Fetching..." → Cache hit → "Got: raw data"`},{language:"kotlin",code:`interface DataSource {
    fun fetchData(): String
}

class RemoteDataSource : DataSource {
    override fun fetchData() = "raw data"
}

class CachingDecorator(private val wrapped: DataSource) : DataSource {
    private var cache: String? = null
    override fun fetchData(): String {
        return cache ?: run {
            println("Cache miss")
            wrapped.fetchData().also { cache = it }
        }
    }
}

class LoggingDecorator(private val wrapped: DataSource) : DataSource {
    override fun fetchData(): String {
        println("Fetching data...")
        return wrapped.fetchData().also { println("Got: $it") }
    }
}

val source: DataSource = LoggingDecorator(CachingDecorator(RemoteDataSource()))
source.fetchData()  // miss → logs
source.fetchData()  // cache hit → logs`},{language:"typescript",code:`interface DataSource {
    fetchData(): string;
}

class RemoteDataSource implements DataSource {
    fetchData(): string { return "raw data"; }
}

class CachingDecorator implements DataSource {
    private cache: string | null = null;
    constructor(private wrapped: DataSource) {}

    fetchData(): string {
        if (this.cache) { console.log("Cache hit"); return this.cache; }
        this.cache = this.wrapped.fetchData();
        return this.cache;
    }
}

class LoggingDecorator implements DataSource {
    constructor(private wrapped: DataSource) {}

    fetchData(): string {
        console.log("Fetching...");
        const data = this.wrapped.fetchData();
        console.log(\`Got: \${data}\`);
        return data;
    }
}

const source: DataSource = new LoggingDecorator(new CachingDecorator(new RemoteDataSource()));
source.fetchData(); // miss
source.fetchData(); // cache hit`},{language:"python",code:`from abc import ABC, abstractmethod

class DataSource(ABC):
    @abstractmethod
    def fetch_data(self) -> str: pass

class RemoteDataSource(DataSource):
    def fetch_data(self) -> str: return "raw data"

class CachingDecorator(DataSource):
    def __init__(self, wrapped: DataSource):
        self._wrapped = wrapped
        self._cache: str | None = None

    def fetch_data(self) -> str:
        if self._cache is not None:
            print("Cache hit"); return self._cache
        self._cache = self._wrapped.fetch_data()
        return self._cache

class LoggingDecorator(DataSource):
    def __init__(self, wrapped: DataSource):
        self._wrapped = wrapped

    def fetch_data(self) -> str:
        print("Fetching...")
        data = self._wrapped.fetch_data()
        print(f"Got: {data}"); return data

source = LoggingDecorator(CachingDecorator(RemoteDataSource()))
source.fetch_data()  # miss
source.fetch_data()  # cache hit`},{language:"java",code:`interface DataSource {
    String fetchData();
}

class RemoteDataSource implements DataSource {
    public String fetchData() { return "raw data"; }
}

class CachingDecorator implements DataSource {
    private final DataSource wrapped;
    private String cache;
    CachingDecorator(DataSource ds) { this.wrapped = ds; }

    public String fetchData() {
        if (cache != null) { System.out.println("Cache hit"); return cache; }
        cache = wrapped.fetchData();
        return cache;
    }
}

class LoggingDecorator implements DataSource {
    private final DataSource wrapped;
    LoggingDecorator(DataSource ds) { this.wrapped = ds; }

    public String fetchData() {
        System.out.println("Fetching...");
        String data = wrapped.fetchData();
        System.out.println("Got: " + data);
        return data;
    }
}

DataSource source = new LoggingDecorator(new CachingDecorator(new RemoteDataSource()));
source.fetchData();  // miss
source.fetchData();  // cache hit`}]},{slug:"facade",title:"Facade",emoji:"🏛️",category:"Structural",intent:"Provides a simplified interface to a complex subsystem, hiding its internals.",problem:"A complex library or set of services has many classes, configurations, and entry points. Client code becomes tangled managing all of them directly.",keyPoints:["Reduces coupling between client and complex subsystem","Doesn't seal the subsystem — advanced users can bypass the facade when needed","Single entry point makes the subsystem easier to use correctly","Simplifies testing — you can mock the facade instead of every subsystem class","Common when wrapping third-party SDKs to limit exposure to your app"],whenToUse:["Simplifying a complex library or set of services behind one clean interface","Layering subsystems to reduce dependencies between them","Providing sensible defaults for the common case","Wrapping a third-party SDK so your app is not tightly coupled to it"],realWorldExamples:[{platform:"iOS",example:"Alamofire (facade over URLSession stack), AVPlayer wrapper classes"},{platform:"Android",example:"Glide/Picasso (facade over Bitmap/network ops), Retrofit"},{platform:"Web",example:"jQuery (facade over DOM APIs), axios (facade over XMLHttpRequest/fetch)"}],codeExamples:[{language:"swift",code:`// Complex subsystems
class AuthService {
    func login(user: String, pass: String) -> String { "token_abc" }
}
class ProfileService {
    func fetch(token: String) -> [String: String] { ["name": "Agus"] }
}
class CacheService {
    func store(_ key: String, _ value: Any) { }
}

// Facade: one entry point for the whole auth + profile flow
class AppFacade {
    private let auth    = AuthService()
    private let profile = ProfileService()
    private let cache   = CacheService()

    func signIn(username: String, password: String) -> [String: String] {
        let token   = auth.login(user: username, pass: password)
        let data    = profile.fetch(token: token)
        cache.store("profile", data)
        return data
    }
}

// Client only deals with one object
let app = AppFacade()
print(app.signIn(username: "agus", password: "secret"))
// ["name": "Agus"]`},{language:"kotlin",code:`class AuthService {
    fun login(user: String, pass: String) = "token_abc"
}
class ProfileService {
    fun fetch(token: String) = mapOf("name" to "Agus")
}
class CacheService {
    fun store(key: String, value: Any) {}
}

class AppFacade {
    private val auth    = AuthService()
    private val profile = ProfileService()
    private val cache   = CacheService()

    fun signIn(username: String, password: String): Map<String, String> {
        val token = auth.login(username, password)
        val data  = profile.fetch(token)
        cache.store("profile", data)
        return data
    }
}

val app = AppFacade()
println(app.signIn("agus", "secret"))  // {name=Agus}`},{language:"typescript",code:`class AuthService {
    login(user: string, pass: string): string { return "token_abc"; }
}
class ProfileService {
    fetch(token: string): Record<string, string> { return { name: "Agus" }; }
}
class CacheService {
    store(key: string, value: unknown): void {}
}

class AppFacade {
    private auth    = new AuthService();
    private profile = new ProfileService();
    private cache   = new CacheService();

    signIn(username: string, password: string): Record<string, string> {
        const token = this.auth.login(username, password);
        const data  = this.profile.fetch(token);
        this.cache.store("profile", data);
        return data;
    }
}

const app = new AppFacade();
console.log(app.signIn("agus", "secret"));  // { name: "Agus" }`},{language:"python",code:`class AuthService:
    def login(self, user: str, password: str) -> str:
        return "token_abc"

class ProfileService:
    def fetch(self, token: str) -> dict:
        return {"name": "Agus"}

class CacheService:
    def store(self, key: str, value) -> None:
        pass

class AppFacade:
    def __init__(self):
        self._auth    = AuthService()
        self._profile = ProfileService()
        self._cache   = CacheService()

    def sign_in(self, username: str, password: str) -> dict:
        token = self._auth.login(username, password)
        data  = self._profile.fetch(token)
        self._cache.store("profile", data)
        return data

app = AppFacade()
print(app.sign_in("agus", "secret"))  # {"name": "Agus"}`},{language:"java",code:`import java.util.*;

class AuthService {
    String login(String user, String pass) { return "token_abc"; }
}
class ProfileService {
    Map<String, String> fetch(String token) { return Map.of("name", "Agus"); }
}
class CacheService {
    void store(String key, Object value) {}
}

class AppFacade {
    private final AuthService auth = new AuthService();
    private final ProfileService profile = new ProfileService();
    private final CacheService cache = new CacheService();

    Map<String, String> signIn(String username, String password) {
        String token = auth.login(username, password);
        Map<String, String> data = profile.fetch(token);
        cache.store("profile", data);
        return data;
    }
}

AppFacade app = new AppFacade();
System.out.println(app.signIn("agus", "secret"));  // {name=Agus}`}]},{slug:"proxy",title:"Proxy",emoji:"🪞",category:"Structural",intent:"Provides a placeholder that controls access to another object — adding lazy loading, caching, or access checks.",problem:"A heavyweight object (network call, database, large file) should not be created or accessed until absolutely needed. You want to add access control or caching without touching the original class.",keyPoints:["Client talks to the proxy through the same interface as the real object","Virtual proxy: defers expensive creation until first use (lazy initialization)","Caching proxy: remembers results and returns cached copies","Protection proxy: checks permissions before delegating","Remote proxy: represents an object in a different address space"],whenToUse:["Lazy initialization of a resource-heavy object","Caching to avoid repeated expensive operations","Access control — verify permissions before allowing an operation","Logging or monitoring access to a sensitive object"],realWorldExamples:[{platform:"iOS",example:"lazy var properties, SDWebImage lazy image loading, CoreData faulting"},{platform:"Android",example:"by lazy delegate, Glide placeholder images, ViewModel lazy init"},{platform:"Web",example:"ES6 Proxy, service workers as network proxies, memoization helpers"}],codeExamples:[{language:"swift",code:`protocol ImageLoader {
    func load(url: String) -> String
}

class RealImageLoader: ImageLoader {
    func load(url: String) -> String {
        print("Network: loading \\(url)")
        return "ImageData(\\(url))"
    }
}

// Caching proxy
class ImageLoaderProxy: ImageLoader {
    private let real  = RealImageLoader()
    private var cache = [String: String]()

    func load(url: String) -> String {
        if let cached = cache[url] { print("Cache hit"); return cached }
        let data = real.load(url: url)
        cache[url] = data
        return data
    }
}

let loader: ImageLoader = ImageLoaderProxy()
loader.load(url: "https://example.com/photo.jpg")  // Network load
loader.load(url: "https://example.com/photo.jpg")  // Cache hit`},{language:"kotlin",code:`interface ImageLoader {
    fun load(url: String): String
}

class RealImageLoader : ImageLoader {
    override fun load(url: String): String {
        println("Network: loading $url")
        return "ImageData($url)"
    }
}

class ImageLoaderProxy : ImageLoader {
    private val real  = RealImageLoader()
    private val cache = mutableMapOf<String, String>()

    override fun load(url: String): String =
        cache.getOrPut(url) {
            println("Cache miss"); real.load(url)
        }.also { println("Returning cached") }
}

val loader: ImageLoader = ImageLoaderProxy()
loader.load("https://example.com/photo.jpg")  // network
loader.load("https://example.com/photo.jpg")  // cached`},{language:"typescript",code:`interface ImageLoader {
    load(url: string): string;
}

class RealImageLoader implements ImageLoader {
    load(url: string): string {
        console.log(\`Network: loading \${url}\`);
        return \`ImageData(\${url})\`;
    }
}

class ImageLoaderProxy implements ImageLoader {
    private real  = new RealImageLoader();
    private cache = new Map<string, string>();

    load(url: string): string {
        if (this.cache.has(url)) {
            console.log("Cache hit");
            return this.cache.get(url)!;
        }
        const data = this.real.load(url);
        this.cache.set(url, data);
        return data;
    }
}

const loader: ImageLoader = new ImageLoaderProxy();
loader.load("https://example.com/photo.jpg");  // network
loader.load("https://example.com/photo.jpg");  // cached`},{language:"python",code:`from abc import ABC, abstractmethod

class ImageLoader(ABC):
    @abstractmethod
    def load(self, url: str) -> str: pass

class RealImageLoader(ImageLoader):
    def load(self, url: str) -> str:
        print(f"Network: loading {url}")
        return f"ImageData({url})"

class ImageLoaderProxy(ImageLoader):
    def __init__(self):
        self._real  = RealImageLoader()
        self._cache: dict[str, str] = {}

    def load(self, url: str) -> str:
        if url in self._cache:
            print("Cache hit"); return self._cache[url]
        data = self._real.load(url)
        self._cache[url] = data
        return data

loader = ImageLoaderProxy()
loader.load("https://example.com/photo.jpg")  # network
loader.load("https://example.com/photo.jpg")  # cached`},{language:"java",code:`import java.util.*;

interface ImageLoader {
    String load(String url);
}

class RealImageLoader implements ImageLoader {
    public String load(String url) {
        System.out.println("Network: loading " + url);
        return "ImageData(" + url + ")";
    }
}

class ImageLoaderProxy implements ImageLoader {
    private final RealImageLoader real = new RealImageLoader();
    private final Map<String, String> cache = new HashMap<>();

    public String load(String url) {
        if (cache.containsKey(url)) { System.out.println("Cache hit"); return cache.get(url); }
        String data = real.load(url);
        cache.put(url, data);
        return data;
    }
}

ImageLoader loader = new ImageLoaderProxy();
loader.load("https://example.com/photo.jpg");  // network
loader.load("https://example.com/photo.jpg");  // cached`}]},{slug:"composite",title:"Composite",emoji:"🌳",category:"Structural",intent:"Composes objects into tree structures and lets clients treat individual objects and compositions uniformly.",problem:"You have a tree hierarchy (UI components, file system, org chart) where operations should work the same way on both leaf nodes and containers, without special-casing in client code.",keyPoints:["Leaf and Composite share the same interface — clients need no instanceof checks","Recursive structure: containers can hold both leaves and other containers","Simplifies client code that works with tree structures","Easy to add new kinds of components without changing client code","May be overly general when you need restrictions on what can compose what"],whenToUse:["UI component trees, file system trees, org charts, menu hierarchies","When client code should treat individual items and groups identically","Any recursive part-whole hierarchy","Rendering nested components uniformly"],realWorldExamples:[{platform:"iOS",example:"UIView hierarchy (every UIView can contain child views), SwiftUI View tree"},{platform:"Android",example:"ViewGroup containing Views and other ViewGroups, Jetpack Compose UI tree"},{platform:"Web",example:"DOM tree, React component tree, virtual DOM diffing"}],codeExamples:[{language:"swift",code:`protocol UIComponent {
    var name: String { get }
    func render(indent: String)
}

class UILeaf: UIComponent {
    let name: String
    init(_ name: String) { self.name = name }
    func render(indent: String = "") { print("\\(indent)[\\(name)]") }
}

class UIContainer: UIComponent {
    let name: String
    private var children = [UIComponent]()
    init(_ name: String) { self.name = name }

    func add(_ child: UIComponent) { children.append(child) }

    func render(indent: String = "") {
        print("\\(indent)<\\(name)>")
        children.forEach { $0.render(indent: indent + "  ") }
    }
}

let screen = UIContainer("Screen")
let header = UIContainer("Header")
header.add(UILeaf("Logo")); header.add(UILeaf("NavTitle"))
screen.add(header)
screen.add(UILeaf("HeroImage"))
screen.add(UILeaf("CTAButton"))
screen.render()
// <Screen>
//   <Header>
//     [Logo]
//     [NavTitle]
//   [HeroImage]
//   [CTAButton]`},{language:"kotlin",code:`interface UIComponent {
    val name: String
    fun render(indent: String = "")
}

class UILeaf(override val name: String) : UIComponent {
    override fun render(indent: String) = println("$indent[$name]")
}

class UIContainer(override val name: String) : UIComponent {
    private val children = mutableListOf<UIComponent>()

    fun add(child: UIComponent) = children.add(child)

    override fun render(indent: String) {
        println("$indent<$name>")
        children.forEach { it.render("$indent  ") }
    }
}

val screen = UIContainer("Screen")
val header = UIContainer("Header")
header.add(UILeaf("Logo")); header.add(UILeaf("NavTitle"))
screen.add(header)
screen.add(UILeaf("HeroImage"))
screen.render()`},{language:"typescript",code:`interface UIComponent {
    name: string;
    render(indent?: string): void;
}

class UILeaf implements UIComponent {
    constructor(public name: string) {}
    render(indent = ""): void { console.log(\`\${indent}[\${this.name}]\`); }
}

class UIContainer implements UIComponent {
    private children: UIComponent[] = [];
    constructor(public name: string) {}

    add(child: UIComponent): void { this.children.push(child); }

    render(indent = ""): void {
        console.log(\`\${indent}<\${this.name}>\`);
        this.children.forEach(c => c.render(indent + "  "));
    }
}

const screen = new UIContainer("Screen");
const header = new UIContainer("Header");
header.add(new UILeaf("Logo")); header.add(new UILeaf("NavTitle"));
screen.add(header);
screen.add(new UILeaf("HeroImage"));
screen.render();`},{language:"python",code:`from abc import ABC, abstractmethod

class UIComponent(ABC):
    def __init__(self, name: str): self.name = name
    @abstractmethod
    def render(self, indent: str = "") -> None: pass

class UILeaf(UIComponent):
    def render(self, indent: str = "") -> None:
        print(f"{indent}[{self.name}]")

class UIContainer(UIComponent):
    def __init__(self, name: str):
        super().__init__(name)
        self._children: list[UIComponent] = []

    def add(self, child: UIComponent) -> None:
        self._children.append(child)

    def render(self, indent: str = "") -> None:
        print(f"{indent}<{self.name}>")
        for child in self._children:
            child.render(indent + "  ")

screen = UIContainer("Screen")
header = UIContainer("Header")
header.add(UILeaf("Logo")); header.add(UILeaf("NavTitle"))
screen.add(header); screen.add(UILeaf("HeroImage"))
screen.render()`},{language:"java",code:`import java.util.*;

interface UIComponent {
    String getName();
    void render(String indent);
}

class UILeaf implements UIComponent {
    private final String name;
    UILeaf(String name) { this.name = name; }
    public String getName() { return name; }
    public void render(String indent) { System.out.println(indent + "[" + name + "]"); }
}

class UIContainer implements UIComponent {
    private final String name;
    private final List<UIComponent> children = new ArrayList<>();
    UIContainer(String name) { this.name = name; }
    public String getName() { return name; }
    void add(UIComponent child) { children.add(child); }

    public void render(String indent) {
        System.out.println(indent + "<" + name + ">");
        for (UIComponent child : children) child.render(indent + "  ");
    }
}

UIContainer screen = new UIContainer("Screen");
UIContainer header = new UIContainer("Header");
header.add(new UILeaf("Logo")); header.add(new UILeaf("NavTitle"));
screen.add(header);
screen.add(new UILeaf("HeroImage"));
screen.render("");`}]},{slug:"observer",title:"Observer",emoji:"👁️",category:"Behavioral",intent:"Defines a one-to-many dependency so that when one object changes state, all its dependents are notified automatically.",problem:"Multiple parts of an app need to react when some shared data changes, but you don't want the data source to be aware of or tightly coupled to its consumers.",keyPoints:["Subject (publisher) maintains a list of observers (subscribers)","Loose coupling: subject does not know concrete observer classes","Push model sends data with the notification; pull model lets observers fetch it","Risk of memory leaks if observers are not unsubscribed (use weak references)","Also known as Publish/Subscribe or Event Listener pattern"],whenToUse:["UI that must update when underlying data changes (data binding)","Event systems where multiple components react to the same event","Notification systems, analytics tracking, logging across multiple targets","Reactive programming foundations (Combine, RxSwift, LiveData)"],realWorldExamples:[{platform:"iOS",example:"NotificationCenter, Combine Publisher/Subscriber, KVO, @Published + @ObservedObject"},{platform:"Android",example:"LiveData.observe(), StateFlow.collect(), RxJava Observable, EventBus"},{platform:"Web",example:"EventEmitter (Node.js), RxJS Observable, Vue reactivity, React useEffect"}],codeExamples:[{language:"swift",code:`protocol StoreObserver: AnyObject {
    func storeDidUpdate<T>(_ newValue: T)
}

class Store<T> {
    private var observers = [WeakBox]()
    var value: T { didSet { notify(value) } }

    init(_ value: T) { self.value = value }

    func subscribe(_ observer: StoreObserver) {
        observers.append(WeakBox(observer))
    }

    private func notify(_ newValue: T) {
        observers.forEach { $0.value?.storeDidUpdate(newValue) }
    }

    private class WeakBox {
        weak var value: StoreObserver?
        init(_ v: StoreObserver) { value = v }
    }
}

class CounterLabel: StoreObserver {
    func storeDidUpdate<T>(_ newValue: T) {
        print("Label updated: \\(newValue)")
    }
}

let store = Store(0)
let label = CounterLabel()
store.subscribe(label)
store.value = 5   // "Label updated: 5"
store.value = 10  // "Label updated: 10"`},{language:"kotlin",code:`interface StoreObserver<T> {
    fun onUpdate(value: T)
}

class Store<T>(initialValue: T) {
    private val observers = mutableListOf<StoreObserver<T>>()

    var value: T = initialValue
        set(new) { field = new; observers.forEach { it.onUpdate(new) } }

    fun subscribe(observer: StoreObserver<T>) = observers.add(observer)
    fun unsubscribe(observer: StoreObserver<T>) = observers.remove(observer)
}

class CounterLabel : StoreObserver<Int> {
    override fun onUpdate(value: Int) = println("Label updated: $value")
}

val store = Store(0)
val label = CounterLabel()
store.subscribe(label)
store.value = 5   // "Label updated: 5"
store.value = 10  // "Label updated: 10"`},{language:"typescript",code:`type Observer<T> = (value: T) => void;

class Store<T> {
    private observers: Observer<T>[] = [];
    private _value: T;

    constructor(initial: T) { this._value = initial; }

    subscribe(observer: Observer<T>): () => void {
        this.observers.push(observer);
        return () => { this.observers = this.observers.filter(o => o !== observer); };
    }

    set value(newValue: T) {
        this._value = newValue;
        this.observers.forEach(o => o(newValue));
    }
    get value(): T { return this._value; }
}

const store = new Store<number>(0);
const unsub = store.subscribe(v => console.log(\`Updated: \${v}\`));

store.value = 5;   // "Updated: 5"
store.value = 10;  // "Updated: 10"
unsub();
store.value = 99;  // (silent — unsubscribed)`},{language:"python",code:`from typing import Callable, Generic, TypeVar

T = TypeVar("T")

class Store(Generic[T]):
    def __init__(self, initial: T):
        self._value = initial
        self._observers: list[Callable[[T], None]] = []

    def subscribe(self, observer: Callable[[T], None]) -> Callable:
        self._observers.append(observer)
        return lambda: self._observers.remove(observer)

    @property
    def value(self) -> T: return self._value

    @value.setter
    def value(self, new_value: T) -> None:
        self._value = new_value
        for obs in self._observers: obs(new_value)

store: Store[int] = Store(0)
unsub = store.subscribe(lambda v: print(f"Updated: {v}"))

store.value = 5   # Updated: 5
store.value = 10  # Updated: 10
unsub()
store.value = 99  # (silent — unsubscribed)`},{language:"java",code:`import java.util.*;
import java.util.function.Consumer;

class Store<T> {
    private T value;
    private final List<Consumer<T>> observers = new ArrayList<>();

    Store(T initial) { this.value = initial; }

    Runnable subscribe(Consumer<T> observer) {
        observers.add(observer);
        return () -> observers.remove(observer);
    }

    void setValue(T newValue) {
        this.value = newValue;
        for (Consumer<T> obs : observers) obs.accept(newValue);
    }

    T getValue() { return value; }
}

Store<Integer> store = new Store<>(0);
Runnable unsub = store.subscribe(v -> System.out.println("Updated: " + v));

store.setValue(5);   // "Updated: 5"
store.setValue(10);  // "Updated: 10"
unsub.run();
store.setValue(99);  // (silent — unsubscribed)`}]},{slug:"strategy",title:"Strategy",emoji:"♟️",category:"Behavioral",intent:"Defines a family of interchangeable algorithms and lets you swap them at runtime.",problem:"A class has multiple variants of an algorithm, selected with a big if/else or switch. Adding a new variant requires modifying the class itself.",keyPoints:["Encapsulates each algorithm behind a common interface","Algorithms can be swapped at runtime without changing the context class","Eliminates large conditional blocks for algorithm selection","Context delegates work to the strategy — it does not perform the algorithm itself","Closely related to dependency injection — inject the strategy from outside"],whenToUse:["Multiple related algorithms that differ only in their behavior","Swappable behaviors: sorting, compression, payment, validation","Replacing large if/else chains that select an algorithm","When you want to let users configure or extend behavior"],realWorldExamples:[{platform:"iOS",example:"JSONEncoder.dateEncodingStrategy, URLSessionConfiguration, UICollectionViewLayout"},{platform:"Android",example:"RecyclerView.LayoutManager (Linear/Grid/Staggered), Room TypeConverter"},{platform:"Web",example:"Passport.js strategies (local, OAuth), webpack's loader config, sorting comparators"}],codeExamples:[{language:"swift",code:`protocol ValidationStrategy {
    func validate(_ input: String) -> Bool
}

struct EmailValidator: ValidationStrategy {
    func validate(_ input: String) -> Bool {
        input.contains("@") && input.contains(".")
    }
}

struct PhoneValidator: ValidationStrategy {
    func validate(_ input: String) -> Bool {
        input.allSatisfy { $0.isNumber } && input.count >= 10
    }
}

struct MinLengthValidator: ValidationStrategy {
    let minLength: Int
    func validate(_ input: String) -> Bool { input.count >= minLength }
}

class InputField {
    var strategy: ValidationStrategy

    init(strategy: ValidationStrategy) { self.strategy = strategy }

    func isValid(_ input: String) -> Bool { strategy.validate(input) }
}

let emailField = InputField(strategy: EmailValidator())
print(emailField.isValid("agus@example.com"))  // true
print(emailField.isValid("not-an-email"))      // false

emailField.strategy = MinLengthValidator(minLength: 6)
print(emailField.isValid("hello"))             // false`},{language:"kotlin",code:`fun interface ValidationStrategy {
    fun validate(input: String): Boolean
}

val emailValidator    = ValidationStrategy { it.contains("@") && it.contains(".") }
val phoneValidator    = ValidationStrategy { it.all(Char::isDigit) && it.length >= 10 }
val minLength6        = ValidationStrategy { it.length >= 6 }

class InputField(var strategy: ValidationStrategy) {
    fun isValid(input: String) = strategy.validate(input)
}

val emailField = InputField(emailValidator)
println(emailField.isValid("agus@example.com"))  // true
println(emailField.isValid("not-an-email"))      // false

emailField.strategy = minLength6
println(emailField.isValid("hello"))             // false`},{language:"typescript",code:`type ValidationStrategy = (input: string) => boolean;

const emailValidator: ValidationStrategy = (s) =>
    s.includes("@") && s.includes(".");

const phoneValidator: ValidationStrategy = (s) =>
    /^d{10,}$/.test(s);

const minLength = (n: number): ValidationStrategy => (s) => s.length >= n;

class InputField {
    constructor(private strategy: ValidationStrategy) {}

    setStrategy(strategy: ValidationStrategy): void { this.strategy = strategy; }
    isValid(input: string): boolean { return this.strategy(input); }
}

const field = new InputField(emailValidator);
console.log(field.isValid("agus@example.com"));  // true
console.log(field.isValid("not-an-email"));      // false

field.setStrategy(minLength(6));
console.log(field.isValid("hello"));             // false`},{language:"python",code:`from typing import Callable

ValidationStrategy = Callable[[str], bool]

def email_validator(s: str) -> bool:
    return "@" in s and "." in s

def phone_validator(s: str) -> bool:
    return s.isdigit() and len(s) >= 10

def min_length(n: int) -> ValidationStrategy:
    return lambda s: len(s) >= n

class InputField:
    def __init__(self, strategy: ValidationStrategy):
        self._strategy = strategy

    def set_strategy(self, strategy: ValidationStrategy) -> None:
        self._strategy = strategy

    def is_valid(self, input_: str) -> bool:
        return self._strategy(input_)

field = InputField(email_validator)
print(field.is_valid("agus@example.com"))  # True
print(field.is_valid("not-an-email"))      # False

field.set_strategy(min_length(6))
print(field.is_valid("hello"))             # False`},{language:"java",code:`interface ValidationStrategy {
    boolean validate(String input);
}

class InputField {
    private ValidationStrategy strategy;
    InputField(ValidationStrategy strategy) { this.strategy = strategy; }

    void setStrategy(ValidationStrategy strategy) { this.strategy = strategy; }
    boolean isValid(String input) { return strategy.validate(input); }
}

ValidationStrategy emailValidator = s -> s.contains("@") && s.contains(".");
ValidationStrategy minLength6     = s -> s.length() >= 6;

InputField field = new InputField(emailValidator);
System.out.println(field.isValid("agus@example.com"));  // true
System.out.println(field.isValid("not-an-email"));      // false

field.setStrategy(minLength6);
System.out.println(field.isValid("hello"));             // false`}]},{slug:"command",title:"Command",emoji:"📜",category:"Behavioral",intent:"Encapsulates a request as an object, enabling undo/redo, queuing, and logging of operations.",problem:"You need to issue requests without knowing what operation is performed, who performs it, or when. You also want to support undo/redo.",keyPoints:["Request is wrapped as an object with execute() and undo() methods","Decouples the invoker (who sends the command) from the receiver (who handles it)","Commands can be queued, logged, or replayed","undo() reverses the effect of execute() — enables full history management","Macro commands compose multiple commands into one"],whenToUse:["Undo/redo functionality (text editors, drawing apps)","Transaction-based systems where rollback is needed","Queuing or scheduling actions for deferred execution","Logging and auditing all operations performed"],realWorldExamples:[{platform:"iOS",example:"NSUndoManager, UIAction, SwiftUI .onTapGesture closures"},{platform:"Android",example:"Room database transactions, WorkManager Tasks, MenuItem.setOnMenuItemClickListener"},{platform:"Web",example:"Redux actions & reducers, CQRS command objects, job queues (Bull, Celery)"}],codeExamples:[{language:"swift",code:`protocol Command {
    func execute()
    func undo()
}

class TextEditor {
    private(set) var content = ""
    private var history = [Command]()

    func run(_ cmd: Command) { cmd.execute(); history.append(cmd) }
    func undoLast() { history.popLast()?.undo() }

    func appendCommand(_ text: String) -> Command {
        AppendCommand(editor: self, text: text)
    }

    fileprivate func append(_ t: String)    { content += t }
    fileprivate func removeLast(_ n: Int)   { content = String(content.dropLast(n)) }
}

class AppendCommand: Command {
    private let editor: TextEditor
    private let text: String
    init(editor: TextEditor, text: String) { self.editor = editor; self.text = text }
    func execute() { editor.append(text) }
    func undo()    { editor.removeLast(text.count) }
}

let ed = TextEditor()
ed.run(ed.appendCommand("Hello"))
ed.run(ed.appendCommand(" World"))
print(ed.content)   // "Hello World"
ed.undoLast()
print(ed.content)   // "Hello"`},{language:"kotlin",code:`interface Command {
    fun execute()
    fun undo()
}

class TextEditor {
    private val sb      = StringBuilder()
    private val history = mutableListOf<Command>()

    fun run(cmd: Command) { cmd.execute(); history.add(cmd) }
    fun undoLast() = history.removeLastOrNull()?.undo()
    fun content()  = sb.toString()

    internal fun append(text: String)     { sb.append(text) }
    internal fun removeLast(n: Int)       { sb.delete(sb.length - n, sb.length) }
}

class AppendCommand(private val editor: TextEditor, private val text: String) : Command {
    override fun execute() = editor.append(text)
    override fun undo()    = editor.removeLast(text.length)
}

val ed = TextEditor()
ed.run(AppendCommand(ed, "Hello"))
ed.run(AppendCommand(ed, " World"))
println(ed.content())  // "Hello World"
ed.undoLast()
println(ed.content())  // "Hello"`},{language:"typescript",code:`interface Command {
    execute(): void;
    undo(): void;
}

class TextEditor {
    private _content = "";
    private history: Command[] = [];

    run(cmd: Command): void { cmd.execute(); this.history.push(cmd); }
    undoLast(): void { this.history.pop()?.undo(); }
    get content(): string { return this._content; }

    append(text: string): void    { this._content += text; }
    removeLast(n: number): void   { this._content = this._content.slice(0, -n); }
}

class AppendCommand implements Command {
    constructor(private editor: TextEditor, private text: string) {}
    execute(): void { this.editor.append(this.text); }
    undo(): void    { this.editor.removeLast(this.text.length); }
}

const ed = new TextEditor();
ed.run(new AppendCommand(ed, "Hello"));
ed.run(new AppendCommand(ed, " World"));
console.log(ed.content);  // "Hello World"
ed.undoLast();
console.log(ed.content);  // "Hello"`},{language:"python",code:`from abc import ABC, abstractmethod

class Command(ABC):
    @abstractmethod
    def execute(self) -> None: pass
    @abstractmethod
    def undo(self) -> None: pass

class TextEditor:
    def __init__(self):
        self._content = ""
        self._history: list[Command] = []

    def run(self, cmd: Command) -> None:
        cmd.execute(); self._history.append(cmd)

    def undo_last(self) -> None:
        if self._history: self._history.pop().undo()

    @property
    def content(self) -> str: return self._content

    def append(self, text: str) -> None: self._content += text
    def remove_last(self, n: int) -> None: self._content = self._content[:-n]

class AppendCommand(Command):
    def __init__(self, editor: TextEditor, text: str):
        self._editor = editor; self._text = text
    def execute(self) -> None: self._editor.append(self._text)
    def undo(self)    -> None: self._editor.remove_last(len(self._text))

ed = TextEditor()
ed.run(AppendCommand(ed, "Hello"))
ed.run(AppendCommand(ed, " World"))
print(ed.content)   # "Hello World"
ed.undo_last()
print(ed.content)   # "Hello"`},{language:"java",code:`import java.util.*;

interface Command {
    void execute();
    void undo();
}

class TextEditor {
    private final StringBuilder content = new StringBuilder();
    private final Deque<Command> history = new ArrayDeque<>();

    void run(Command cmd) { cmd.execute(); history.push(cmd); }
    void undoLast() { if (!history.isEmpty()) history.pop().undo(); }
    String getContent() { return content.toString(); }

    void append(String text) { content.append(text); }
    void removeLast(int n)    { content.delete(content.length() - n, content.length()); }
}

class AppendCommand implements Command {
    private final TextEditor editor;
    private final String text;
    AppendCommand(TextEditor editor, String text) { this.editor = editor; this.text = text; }
    public void execute() { editor.append(text); }
    public void undo()    { editor.removeLast(text.length()); }
}

TextEditor ed = new TextEditor();
ed.run(new AppendCommand(ed, "Hello"));
ed.run(new AppendCommand(ed, " World"));
System.out.println(ed.getContent());  // "Hello World"
ed.undoLast();
System.out.println(ed.getContent());  // "Hello"`}]},{slug:"state",title:"State",emoji:"🚦",category:"Behavioral",intent:"Allows an object to change its behavior when its internal state changes — appears to change class.",problem:"An object's behavior depends on its current state, leading to large if/else or switch statements scattered throughout methods that all check the current state.",keyPoints:["Each state is a separate class that encapsulates behavior for that state","State transitions happen by replacing the current state object","Eliminates complex conditional logic scattered across methods","New states can be added without modifying existing state classes (Open/Closed)","Context delegates all state-dependent behavior to the current state object"],whenToUse:["Object's behavior must change based on its state at runtime","Finite state machines: order lifecycle, connection states, player states","When state-specific code is duplicated across many conditional branches","When transitions between states need to be explicit and well-defined"],realWorldExamples:[{platform:"iOS",example:"UIViewController lifecycle (viewDidLoad → viewWillAppear → viewDidAppear), AVPlayer state"},{platform:"Android",example:"Fragment backstack, MediaPlayer states (Idle→Initialized→Prepared→Started), ViewModel state flows"},{platform:"Web",example:"Promise states (pending/fulfilled/rejected), XState FSM, React component lifecycle"}],codeExamples:[{language:"swift",code:`protocol OrderState {
    var label: String { get }
    func next(order: Order)
}

class Order {
    var state: OrderState = PendingState()
    func advance() { state.next(order: self) }
    func status()  { print("Order: \\(state.label)") }
}

class PendingState: OrderState {
    var label = "Pending"
    func next(order: Order) { order.state = ProcessingState() }
}
class ProcessingState: OrderState {
    var label = "Processing"
    func next(order: Order) { order.state = ShippedState() }
}
class ShippedState: OrderState {
    var label = "Shipped"
    func next(order: Order) { order.state = DeliveredState() }
}
class DeliveredState: OrderState {
    var label = "Delivered"
    func next(order: Order) { print("Already delivered") }
}

let order = Order()
order.status()   // "Order: Pending"
order.advance(); order.status()   // "Order: Processing"
order.advance(); order.status()   // "Order: Shipped"
order.advance(); order.status()   // "Order: Delivered"`},{language:"kotlin",code:`interface OrderState {
    val label: String
    fun next(order: Order)
}

class Order {
    var state: OrderState = PendingState()
    fun advance() = state.next(this)
    fun status()  = println("Order: \${state.label}")
}

class PendingState : OrderState {
    override val label = "Pending"
    override fun next(order: Order) { order.state = ProcessingState() }
}
class ProcessingState : OrderState {
    override val label = "Processing"
    override fun next(order: Order) { order.state = ShippedState() }
}
class ShippedState : OrderState {
    override val label = "Shipped"
    override fun next(order: Order) { order.state = DeliveredState() }
}
class DeliveredState : OrderState {
    override val label = "Delivered"
    override fun next(order: Order) = println("Already delivered")
}

val order = Order()
repeat(4) { order.status(); order.advance() }`},{language:"typescript",code:`interface OrderState {
    readonly label: string;
    next(order: Order): void;
}

class Order {
    state: OrderState = new PendingState();
    advance(): void { this.state.next(this); }
    status(): void  { console.log(\`Order: \${this.state.label}\`); }
}

class PendingState implements OrderState {
    readonly label = "Pending";
    next(o: Order) { o.state = new ProcessingState(); }
}
class ProcessingState implements OrderState {
    readonly label = "Processing";
    next(o: Order) { o.state = new ShippedState(); }
}
class ShippedState implements OrderState {
    readonly label = "Shipped";
    next(o: Order) { o.state = new DeliveredState(); }
}
class DeliveredState implements OrderState {
    readonly label = "Delivered";
    next(o: Order) { console.log("Already delivered"); }
}

const order = new Order();
for (let i = 0; i < 4; i++) { order.status(); order.advance(); }`},{language:"python",code:`from __future__ import annotations
from abc import ABC, abstractmethod

class OrderState(ABC):
    @property
    @abstractmethod
    def label(self) -> str: pass
    @abstractmethod
    def next(self, order: "Order") -> None: pass

class Order:
    def __init__(self): self.state: OrderState = PendingState()
    def advance(self) -> None: self.state.next(self)
    def status(self)  -> None: print(f"Order: {self.state.label}")

class PendingState(OrderState):
    @property
    def label(self) -> str: return "Pending"
    def next(self, o: Order) -> None: o.state = ProcessingState()

class ProcessingState(OrderState):
    @property
    def label(self) -> str: return "Processing"
    def next(self, o: Order) -> None: o.state = ShippedState()

class ShippedState(OrderState):
    @property
    def label(self) -> str: return "Shipped"
    def next(self, o: Order) -> None: o.state = DeliveredState()

class DeliveredState(OrderState):
    @property
    def label(self) -> str: return "Delivered"
    def next(self, o: Order) -> None: print("Already delivered")

order = Order()
for _ in range(4): order.status(); order.advance()`},{language:"java",code:`interface OrderState {
    String getLabel();
    void next(Order order);
}

class Order {
    OrderState state = new PendingState();
    void advance() { state.next(this); }
    void status()  { System.out.println("Order: " + state.getLabel()); }
}

class PendingState implements OrderState {
    public String getLabel() { return "Pending"; }
    public void next(Order order) { order.state = new ProcessingState(); }
}
class ProcessingState implements OrderState {
    public String getLabel() { return "Processing"; }
    public void next(Order order) { order.state = new ShippedState(); }
}
class ShippedState implements OrderState {
    public String getLabel() { return "Shipped"; }
    public void next(Order order) { order.state = new DeliveredState(); }
}
class DeliveredState implements OrderState {
    public String getLabel() { return "Delivered"; }
    public void next(Order order) { System.out.println("Already delivered"); }
}

Order order = new Order();
for (int i = 0; i < 4; i++) { order.status(); order.advance(); }`}]},{slug:"chain-of-responsibility",title:"Chain of Responsibility",emoji:"⛓️",category:"Behavioral",intent:"Passes a request along a chain of handlers; each handler decides whether to handle it or forward it.",problem:"Multiple objects may handle a request, but you don't know which one ahead of time. You want to avoid coupling the sender to a specific receiver.",keyPoints:["Each handler has a reference to the next handler in the chain","A handler either handles the request or passes it to the next","The sender does not need to know which handler will process the request","Handlers can be added, removed, or reordered at runtime","Request may go unhandled if no handler processes it — decide on a default"],whenToUse:["More than one handler can process a request (middleware pipelines)","Which handler to use should be determined at runtime","Permission checks, validation chains, event bubbling","Logging pipelines, request interceptors"],realWorldExamples:[{platform:"iOS",example:"UIResponder chain (touch events bubble up from subview to window), URLProtocol subclasses"},{platform:"Android",example:"OkHttp Interceptor chain, View.onTouchEvent propagation, Compose event handling"},{platform:"Web",example:"Express.js middleware (next()), Koa.js, DOM event bubbling, NestJS guards/interceptors"}],codeExamples:[{language:"swift",code:`protocol RequestHandler: AnyObject {
    var next: RequestHandler? { get set }
    func handle(request: Int) -> String?
}

class LowHandler: RequestHandler {
    var next: RequestHandler?
    func handle(request: Int) -> String? {
        guard request > 10 else { return "Low handled \\(request)" }
        return next?.handle(request: request)
    }
}

class MediumHandler: RequestHandler {
    var next: RequestHandler?
    func handle(request: Int) -> String? {
        guard request > 50 else { return "Medium handled \\(request)" }
        return next?.handle(request: request)
    }
}

class HighHandler: RequestHandler {
    var next: RequestHandler?
    func handle(request: Int) -> String? { "High handled \\(request)" }
}

let low = LowHandler(); let med = MediumHandler(); let high = HighHandler()
low.next = med; med.next = high

print(low.handle(request: 5)!)   // "Low handled 5"
print(low.handle(request: 30)!)  // "Medium handled 30"
print(low.handle(request: 99)!)  // "High handled 99"`},{language:"kotlin",code:`abstract class RequestHandler {
    var next: RequestHandler? = null
    abstract fun handle(request: Int): String?
}

class LowHandler : RequestHandler() {
    override fun handle(request: Int) =
        if (request <= 10) "Low handled $request" else next?.handle(request)
}

class MediumHandler : RequestHandler() {
    override fun handle(request: Int) =
        if (request <= 50) "Medium handled $request" else next?.handle(request)
}

class HighHandler : RequestHandler() {
    override fun handle(request: Int) = "High handled $request"
}

val low = LowHandler(); val med = MediumHandler()
low.next = med; med.next = HighHandler()

println(low.handle(5))   // "Low handled 5"
println(low.handle(30))  // "Medium handled 30"
println(low.handle(99))  // "High handled 99"`},{language:"typescript",code:`abstract class RequestHandler {
    protected next: RequestHandler | null = null;

    setNext(handler: RequestHandler): RequestHandler {
        this.next = handler; return handler;
    }

    abstract handle(request: number): string | null;
}

class LowHandler extends RequestHandler {
    handle(n: number): string | null {
        return n <= 10 ? \`Low handled \${n}\` : this.next?.handle(n) ?? null;
    }
}

class MediumHandler extends RequestHandler {
    handle(n: number): string | null {
        return n <= 50 ? \`Medium handled \${n}\` : this.next?.handle(n) ?? null;
    }
}

class HighHandler extends RequestHandler {
    handle(n: number): string | null { return \`High handled \${n}\`; }
}

const low = new LowHandler();
low.setNext(new MediumHandler()).setNext(new HighHandler());

console.log(low.handle(5));   // "Low handled 5"
console.log(low.handle(30));  // "Medium handled 30"
console.log(low.handle(99));  // "High handled 99"`},{language:"python",code:`from abc import ABC, abstractmethod

class RequestHandler(ABC):
    def __init__(self):
        self._next: "RequestHandler | None" = None

    def set_next(self, handler: "RequestHandler") -> "RequestHandler":
        self._next = handler; return handler

    @abstractmethod
    def handle(self, request: int) -> str | None: pass

class LowHandler(RequestHandler):
    def handle(self, n: int) -> str | None:
        if n <= 10: return f"Low handled {n}"
        return self._next.handle(n) if self._next else None

class MediumHandler(RequestHandler):
    def handle(self, n: int) -> str | None:
        if n <= 50: return f"Medium handled {n}"
        return self._next.handle(n) if self._next else None

class HighHandler(RequestHandler):
    def handle(self, n: int) -> str | None:
        return f"High handled {n}"

low = LowHandler()
low.set_next(MediumHandler()).set_next(HighHandler())

print(low.handle(5))   # "Low handled 5"
print(low.handle(30))  # "Medium handled 30"
print(low.handle(99))  # "High handled 99"`},{language:"java",code:`abstract class RequestHandler {
    protected RequestHandler next;

    RequestHandler setNext(RequestHandler handler) { this.next = handler; return handler; }

    abstract String handle(int request);
}

class LowHandler extends RequestHandler {
    String handle(int n) {
        return n <= 10 ? "Low handled " + n : (next != null ? next.handle(n) : null);
    }
}

class MediumHandler extends RequestHandler {
    String handle(int n) {
        return n <= 50 ? "Medium handled " + n : (next != null ? next.handle(n) : null);
    }
}

class HighHandler extends RequestHandler {
    String handle(int n) { return "High handled " + n; }
}

RequestHandler low = new LowHandler();
low.setNext(new MediumHandler()).setNext(new HighHandler());

System.out.println(low.handle(5));   // "Low handled 5"
System.out.println(low.handle(30));  // "Medium handled 30"
System.out.println(low.handle(99));  // "High handled 99"`}]},{slug:"template-method",title:"Template Method",emoji:"📋",category:"Behavioral",intent:"Defines the skeleton of an algorithm in a base class, deferring specific steps to subclasses.",problem:"Multiple classes implement similar algorithms with the same structure but different steps. Duplicated scaffolding code exists in every class.",keyPoints:["Base class defines the algorithm's skeleton — the overall sequence of steps","Subclasses override specific steps without changing the overall structure","final on the template method prevents subclasses from altering the sequence","Hook methods are optional overrides that provide extension points","Hollywood Principle: 'Don't call us, we'll call you' — the base class drives"],whenToUse:["Multiple classes share the same algorithm structure with only some steps differing","Framework code that calls user-defined steps at specific points","Eliminating code duplication across similar classes","Data processing pipelines: fetch → parse → format → store"],realWorldExamples:[{platform:"iOS",example:"UIViewController lifecycle (viewDidLoad, viewWillAppear, viewDidAppear), UIView draw(_:)"},{platform:"Android",example:"Fragment lifecycle (onCreate, onCreateView, onResume), Activity onCreate flow"},{platform:"Web",example:"React component lifecycle, Express route handler flow, Jest test lifecycle (beforeEach / afterEach)"}],codeExamples:[{language:"swift",code:`class ReportGenerator {
    // Template method — final so subclasses can't change the sequence
    final func generate() -> String {
        let data    = fetchData()
        let parsed  = parseData(data)
        let report  = formatReport(parsed)
        return report
    }

    func fetchData() -> String { "raw:server" }
    func parseData(_ raw: String) -> [String] { [raw] }
    func formatReport(_ items: [String]) -> String { items.joined(separator: "\\n") }
}

class JSONReport: ReportGenerator {
    override func parseData(_ raw: String) -> [String] { ["JSON:\\(raw)"] }
    override func formatReport(_ items: [String]) -> String {
        "{\\(items.joined(separator: ","))}"
    }
}

class CSVReport: ReportGenerator {
    override func formatReport(_ items: [String]) -> String {
        items.joined(separator: ",")
    }
}

print(JSONReport().generate())  // {JSON:raw:server}
print(CSVReport().generate())   // raw:server`},{language:"kotlin",code:`abstract class ReportGenerator {
    // Template method
    fun generate(): String {
        val data   = fetchData()
        val parsed = parseData(data)
        return formatReport(parsed)
    }

    open fun fetchData() = "raw:server"
    abstract fun parseData(raw: String): List<String>
    abstract fun formatReport(items: List<String>): String
}

class JSONReport : ReportGenerator() {
    override fun parseData(raw: String) = listOf("JSON:$raw")
    override fun formatReport(items: List<String>) = "{\${items.joinToString()}}"
}

class CSVReport : ReportGenerator() {
    override fun parseData(raw: String) = listOf(raw)
    override fun formatReport(items: List<String>) = items.joinToString(",")
}

println(JSONReport().generate())  // {JSON:raw:server}
println(CSVReport().generate())   // raw:server`},{language:"typescript",code:`abstract class ReportGenerator {
    // Template method
    generate(): string {
        const data   = this.fetchData();
        const parsed = this.parseData(data);
        return this.formatReport(parsed);
    }

    protected fetchData(): string { return "raw:server"; }
    protected abstract parseData(raw: string): string[];
    protected abstract formatReport(items: string[]): string;
}

class JSONReport extends ReportGenerator {
    protected parseData(raw: string): string[] { return [\`JSON:\${raw}\`]; }
    protected formatReport(items: string[]): string { return \`{\${items.join()}}\`; }
}

class CSVReport extends ReportGenerator {
    protected parseData(raw: string): string[] { return [raw]; }
    protected formatReport(items: string[]): string { return items.join(","); }
}

console.log(new JSONReport().generate()); // {JSON:raw:server}
console.log(new CSVReport().generate());  // raw:server`},{language:"python",code:`from abc import ABC, abstractmethod

class ReportGenerator(ABC):
    def generate(self) -> str:
        """Template method — defines the algorithm skeleton."""
        data   = self.fetch_data()
        parsed = self.parse_data(data)
        return self.format_report(parsed)

    def fetch_data(self) -> str:
        return "raw:server"

    @abstractmethod
    def parse_data(self, raw: str) -> list[str]: pass

    @abstractmethod
    def format_report(self, items: list[str]) -> str: pass

class JSONReport(ReportGenerator):
    def parse_data(self, raw: str) -> list[str]:
        return [f"JSON:{raw}"]
    def format_report(self, items: list[str]) -> str:
        return "{" + ",".join(items) + "}"

class CSVReport(ReportGenerator):
    def parse_data(self, raw: str) -> list[str]: return [raw]
    def format_report(self, items: list[str]) -> str: return ",".join(items)

print(JSONReport().generate())  # {JSON:raw:server}
print(CSVReport().generate())   # raw:server`},{language:"java",code:`import java.util.*;

abstract class ReportGenerator {
    // Template method
    final String generate() {
        String data = fetchData();
        List<String> parsed = parseData(data);
        return formatReport(parsed);
    }

    String fetchData() { return "raw:server"; }
    abstract List<String> parseData(String raw);
    abstract String formatReport(List<String> items);
}

class JSONReport extends ReportGenerator {
    List<String> parseData(String raw) { return List.of("JSON:" + raw); }
    String formatReport(List<String> items) { return "{" + String.join(",", items) + "}"; }
}

class CSVReport extends ReportGenerator {
    List<String> parseData(String raw) { return List.of(raw); }
    String formatReport(List<String> items) { return String.join(",", items); }
}

System.out.println(new JSONReport().generate());  // {JSON:raw:server}
System.out.println(new CSVReport().generate());   // raw:server`}]},{slug:"iterator",title:"Iterator",emoji:"🔄",category:"Behavioral",intent:"Provides a way to sequentially access elements of a collection without exposing its underlying representation.",problem:"A collection has a complex internal structure (tree, graph, ring buffer). You want to iterate over it without exposing how the data is stored.",keyPoints:["Separates traversal logic from the collection class","Supports multiple simultaneous independent traversals of the same collection","Enables a unified for-in / for-of interface across all collections","Lazy iterators (Kotlin Sequences, Python generators) compute elements on demand","Internal iterator hides the loop; external iterator gives the caller control"],whenToUse:["Custom collections that need to support for-in/for-of loops","When you need multiple traversal strategies for the same collection","Hiding complex traversal logic (tree traversal, pagination)","Lazy sequences where computing all elements upfront is expensive"],realWorldExamples:[{platform:"iOS",example:"IteratorProtocol + Sequence, IndexingIterator, for-in on any Collection type"},{platform:"Android",example:"Iterable<T>, Kotlin Sequences for lazy evaluation, Cursor for database rows"},{platform:"Web",example:"Symbol.iterator, Generator functions (function*), built-in Array/Map/Set iterators"}],codeExamples:[{language:"swift",code:`struct Countdown: Sequence {
    let from: Int

    func makeIterator() -> CountdownIterator {
        CountdownIterator(current: from)
    }

    struct CountdownIterator: IteratorProtocol {
        var current: Int
        mutating func next() -> Int? {
            guard current >= 0 else { return nil }
            defer { current -= 1 }
            return current
        }
    }
}

let countdown = Countdown(from: 5)
for n in countdown { print(n) }  // 5, 4, 3, 2, 1, 0

// Works with all Sequence methods
print(countdown.contains(3))      // true
print(Array(countdown))           // [5, 4, 3, 2, 1, 0]`},{language:"kotlin",code:`class Countdown(private val from: Int) : Iterable<Int> {
    override fun iterator(): Iterator<Int> = object : Iterator<Int> {
        var current = from
        override fun hasNext() = current >= 0
        override fun next()    = current--
    }
}

for (n in Countdown(5)) print("$n ")  // 5 4 3 2 1 0
println()

// Lazy Sequence version — computes on demand
val lazyCountdown = generateSequence(5) { if (it > 0) it - 1 else null }
println(lazyCountdown.toList())  // [5, 4, 3, 2, 1, 0]`},{language:"typescript",code:`class Countdown implements Iterable<number> {
    constructor(private from: number) {}

    [Symbol.iterator](): Iterator<number> {
        let current = this.from;
        return {
            next(): IteratorResult<number> {
                if (current >= 0)
                    return { value: current--, done: false };
                return { value: undefined as never, done: true };
            }
        };
    }
}

for (const n of new Countdown(5)) process.stdout.write(\`\${n} \`);
// 5 4 3 2 1 0
console.log();
console.log([...new Countdown(5)]);  // [5, 4, 3, 2, 1, 0]

// Generator alternative
function* countdown(from: number) {
    while (from >= 0) yield from--;
}
console.log([...countdown(5)]);      // [5, 4, 3, 2, 1, 0]`},{language:"python",code:`class Countdown:
    def __init__(self, start: int):
        self.start = start

    def __iter__(self):
        return self._Iterator(self.start)

    class _Iterator:
        def __init__(self, current: int):
            self.current = current

        def __iter__(self): return self

        def __next__(self) -> int:
            if self.current < 0:
                raise StopIteration
            value = self.current
            self.current -= 1
            return value

for n in Countdown(5):
    print(n, end=" ")  # 5 4 3 2 1 0
print()

# Generator alternative
def countdown(start: int):
    while start >= 0:
        yield start; start -= 1

print(list(countdown(5)))  # [5, 4, 3, 2, 1, 0]`},{language:"java",code:`import java.util.*;

class Countdown implements Iterable<Integer> {
    private final int from;
    Countdown(int from) { this.from = from; }

    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            int current = from;
            public boolean hasNext() { return current >= 0; }
            public Integer next() { return current--; }
        };
    }
}

for (int n : new Countdown(5)) System.out.print(n + " ");  // 5 4 3 2 1 0
System.out.println();`}]}],Rg=["Creational","Structural","Behavioral"],zd=[{slug:"encapsulation",title:"Encapsulation",emoji:"🔐",category:"Pillars",intent:"Bundles data and the methods that operate on that data within a single unit, restricting direct access to an object's internal state.",problem:"Without encapsulation, external code can directly read and mutate an object's fields, leading to invalid states, broken invariants, and tight coupling between callers and internal implementation details.",keyPoints:["Fields are kept private; access is mediated through public methods or computed properties","Internal representation can change without breaking external code","Validation and invariant-checking logic lives in one place — setters enforce the rules","Reduces coupling: callers depend on behavior, not on internal structure"],whenToUse:["Protecting invariants (e.g., a balance can never go negative)","Hiding implementation details that may change later","Exposing a controlled, minimal API surface for a class"],realWorldExamples:[{platform:"iOS",example:"private(set) properties and computed properties with custom setters"},{platform:"Android",example:"Kotlin private fields exposed via custom getters/setters or data class validation"},{platform:"Web",example:"JavaScript private class fields (#balance) accessible only through methods"}],codeExamples:[{language:"swift",code:`class BankAccount {
    private var balance: Double = 0

    init(initialBalance: Double) {
        balance = initialBalance
    }

    func deposit(_ amount: Double) {
        guard amount > 0 else { return }
        balance += amount
    }

    func withdraw(_ amount: Double) -> Bool {
        guard amount > 0, amount <= balance else { return false }
        balance -= amount
        return true
    }

    var currentBalance: Double { balance }
}

let account = BankAccount(initialBalance: 100)
account.deposit(50)
print(account.currentBalance)  // 150`},{language:"kotlin",code:`class BankAccount(initialBalance: Double) {
    private var balance: Double = initialBalance

    fun deposit(amount: Double) {
        require(amount > 0)
        balance += amount
    }

    fun withdraw(amount: Double): Boolean {
        if (amount <= 0 || amount > balance) return false
        balance -= amount
        return true
    }

    val currentBalance: Double
        get() = balance
}

fun main() {
    val account = BankAccount(100.0)
    account.deposit(50.0)
    println(account.currentBalance)  // 150.0
}`},{language:"typescript",code:`class BankAccount {
  #balance: number;

  constructor(initialBalance: number) {
    this.#balance = initialBalance;
  }

  deposit(amount: number): void {
    if (amount <= 0) return;
    this.#balance += amount;
  }

  withdraw(amount: number): boolean {
    if (amount <= 0 || amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }

  get currentBalance(): number {
    return this.#balance;
  }
}

const account = new BankAccount(100);
account.deposit(50);
console.log(account.currentBalance); // 150`},{language:"python",code:`class BankAccount:
    def __init__(self, initial_balance: float):
        self.__balance = initial_balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            return
        self.__balance += amount

    def withdraw(self, amount: float) -> bool:
        if amount <= 0 or amount > self.__balance:
            return False
        self.__balance -= amount
        return True

    @property
    def balance(self) -> float:
        return self.__balance


account = BankAccount(100)
account.deposit(50)
print(account.balance)  # 150`},{language:"java",code:`public class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        if (amount <= 0) return;
        balance += amount;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }

    public double getBalance() {
        return balance;
    }
}

BankAccount account = new BankAccount(100);
account.deposit(50);
System.out.println(account.getBalance()); // 150.0`}]},{slug:"abstraction",title:"Abstraction",emoji:"🎭",category:"Pillars",intent:"Hides complex implementation details behind a simple, well-defined interface, exposing only what the caller needs.",problem:"Without abstraction, callers must understand and depend on every implementation detail of a system, making code harder to use, change, and test — and impossible to swap implementations.",keyPoints:["Abstract classes/protocols/interfaces describe *what* an object does, not *how*",'Concrete implementations fill in the "how" behind the abstraction',"Callers program against the abstraction, enabling swappable implementations","Reduces cognitive load by exposing only relevant operations"],whenToUse:["Designing public APIs or libraries","Supporting multiple implementations behind one interface (e.g., payment providers)","Isolating volatile subsystems behind a stable boundary"],realWorldExamples:[{platform:"iOS",example:"Protocols like Codable and Equatable hide conformance details from callers"},{platform:"Android",example:"Repository interfaces hide whether data comes from Room or a network call"},{platform:"Web",example:"A Storage interface abstracting over localStorage, sessionStorage, or IndexedDB"}],codeExamples:[{language:"swift",code:`protocol PaymentProcessor {
    func pay(amount: Double)
}

class CreditCardProcessor: PaymentProcessor {
    func pay(amount: Double) {
        print("Charging $\\(amount) to credit card")
    }
}

class PayPalProcessor: PaymentProcessor {
    func pay(amount: Double) {
        print("Sending $\\(amount) via PayPal")
    }
}

func checkout(amount: Double, processor: PaymentProcessor) {
    processor.pay(amount: amount)
}

checkout(amount: 49.99, processor: PayPalProcessor())`},{language:"kotlin",code:`interface PaymentProcessor {
    fun pay(amount: Double)
}

class CreditCardProcessor : PaymentProcessor {
    override fun pay(amount: Double) {
        println("Charging \\$$amount to credit card")
    }
}

class PayPalProcessor : PaymentProcessor {
    override fun pay(amount: Double) {
        println("Sending \\$$amount via PayPal")
    }
}

fun checkout(amount: Double, processor: PaymentProcessor) {
    processor.pay(amount)
}

fun main() {
    checkout(49.99, PayPalProcessor())
}`},{language:"typescript",code:`interface PaymentProcessor {
  pay(amount: number): void;
}

class CreditCardProcessor implements PaymentProcessor {
  pay(amount: number): void {
    console.log(\`Charging $\${amount} to credit card\`);
  }
}

class PayPalProcessor implements PaymentProcessor {
  pay(amount: number): void {
    console.log(\`Sending $\${amount} via PayPal\`);
  }
}

function checkout(amount: number, processor: PaymentProcessor): void {
  processor.pay(amount);
}

checkout(49.99, new PayPalProcessor());`},{language:"python",code:`from abc import ABC, abstractmethod


class PaymentProcessor(ABC):
    @abstractmethod
    def pay(self, amount: float) -> None:
        ...


class CreditCardProcessor(PaymentProcessor):
    def pay(self, amount: float) -> None:
        print(f"Charging \${amount} to credit card")


class PayPalProcessor(PaymentProcessor):
    def pay(self, amount: float) -> None:
        print(f"Sending \${amount} via PayPal")


def checkout(amount: float, processor: PaymentProcessor) -> None:
    processor.pay(amount)


checkout(49.99, PayPalProcessor())`},{language:"java",code:`interface PaymentProcessor {
    void pay(double amount);
}

class CreditCardProcessor implements PaymentProcessor {
    public void pay(double amount) {
        System.out.println("Charging $" + amount + " to credit card");
    }
}

class PayPalProcessor implements PaymentProcessor {
    public void pay(double amount) {
        System.out.println("Sending $" + amount + " via PayPal");
    }
}

class Checkout {
    static void process(double amount, PaymentProcessor processor) {
        processor.pay(amount);
    }
}

Checkout.process(49.99, new PayPalProcessor());`}]},{slug:"inheritance",title:"Inheritance",emoji:"🌳",category:"Pillars",intent:'Allows a class to derive shared state and behavior from a parent class, forming an "is-a" relationship.',problem:"Duplicating fields and methods across similar classes leads to maintenance headaches — a fix or feature added in one place must be manually copied everywhere else.",keyPoints:["A subclass inherits fields and methods from its superclass and can override behavior",'Models "is-a" relationships, e.g., a Dog is an Animal',`Deep hierarchies can become rigid and fragile — prefer composition when the relationship isn't truly "is-a"`,"Abstract base classes define shared contracts that subclasses must fulfill"],whenToUse:["Multiple types share common fields/behavior with specialization (Shape → Circle, Square)","Framework base classes that provide default behavior (UIViewController, Activity)",'Modeling natural taxonomies with clear "is-a" relationships'],realWorldExamples:[{platform:"iOS",example:"UIButton inherits from UIControl, which inherits from UIView"},{platform:"Android",example:"AppCompatActivity extends FragmentActivity extends Activity"},{platform:"Web",example:"HTMLInputElement and HTMLButtonElement both extend HTMLElement"}],codeExamples:[{language:"swift",code:`class Animal {
    let name: String
    init(name: String) { self.name = name }

    func makeSound() -> String {
        return "..."
    }
}

class Dog: Animal {
    override func makeSound() -> String {
        return "Woof!"
    }
}

class Cat: Animal {
    override func makeSound() -> String {
        return "Meow!"
    }
}

let animals: [Animal] = [Dog(name: "Rex"), Cat(name: "Whiskers")]
for animal in animals {
    print("\\(animal.name): \\(animal.makeSound())")
}`},{language:"kotlin",code:`open class Animal(val name: String) {
    open fun makeSound(): String = "..."
}

class Dog(name: String) : Animal(name) {
    override fun makeSound(): String = "Woof!"
}

class Cat(name: String) : Animal(name) {
    override fun makeSound(): String = "Meow!"
}

fun main() {
    val animals = listOf(Dog("Rex"), Cat("Whiskers"))
    for (animal in animals) {
        println("\${animal.name}: \${animal.makeSound()}")
    }
}`},{language:"typescript",code:`class Animal {
  constructor(public name: string) {}

  makeSound(): string {
    return '...';
  }
}

class Dog extends Animal {
  makeSound(): string {
    return 'Woof!';
  }
}

class Cat extends Animal {
  makeSound(): string {
    return 'Meow!';
  }
}

const animals: Animal[] = [new Dog('Rex'), new Cat('Whiskers')];
for (const animal of animals) {
  console.log(\`\${animal.name}: \${animal.makeSound()}\`);
}`},{language:"python",code:`class Animal:
    def __init__(self, name: str):
        self.name = name

    def make_sound(self) -> str:
        return "..."


class Dog(Animal):
    def make_sound(self) -> str:
        return "Woof!"


class Cat(Animal):
    def make_sound(self) -> str:
        return "Meow!"


animals = [Dog("Rex"), Cat("Whiskers")]
for animal in animals:
    print(f"{animal.name}: {animal.make_sound()}")`},{language:"java",code:`class Animal {
    protected final String name;
    Animal(String name) { this.name = name; }

    String makeSound() {
        return "...";
    }
}

class Dog extends Animal {
    Dog(String name) { super(name); }
    @Override String makeSound() { return "Woof!"; }
}

class Cat extends Animal {
    Cat(String name) { super(name); }
    @Override String makeSound() { return "Meow!"; }
}

List<Animal> animals = List.of(new Dog("Rex"), new Cat("Whiskers"));
for (Animal animal : animals) {
    System.out.println(animal.name + ": " + animal.makeSound());
}`}]},{slug:"polymorphism",title:"Polymorphism",emoji:"🔀",category:"Pillars",intent:"Allows objects of different types to be treated through a common interface, with each type providing its own behavior for the same call.",problem:"Without polymorphism, code must use type-checks and branching (if/else or switch on type) to handle different object types — logic that grows and becomes error-prone every time a new type is added.",keyPoints:["The same method call produces different behavior depending on the runtime type of the object","Achieved via method overriding (subtype polymorphism) or interfaces/protocols","Eliminates type-checking conditionals — the right implementation is dispatched automatically","Enables writing generic code that works with any conforming type"],whenToUse:["Processing heterogeneous collections uniformly (e.g., an array of Shape)","Plugin or strategy systems where behavior varies by type","Replacing switch-on-type logic with dynamic dispatch"],realWorldExamples:[{platform:"iOS",example:"draw() called on any UIView subclass renders that subclass's own appearance"},{platform:"Android",example:"onClick() behaves differently depending on the View subclass's listener"},{platform:"Web",example:"toString() overridden per class to produce custom string representations"}],codeExamples:[{language:"swift",code:`protocol Shape {
    func area() -> Double
}

struct Circle: Shape {
    let radius: Double
    func area() -> Double { .pi * radius * radius }
}

struct Rectangle: Shape {
    let width: Double
    let height: Double
    func area() -> Double { width * height }
}

let shapes: [Shape] = [Circle(radius: 2), Rectangle(width: 3, height: 4)]
for shape in shapes {
    print("Area: \\(shape.area())")
}`},{language:"kotlin",code:`interface Shape {
    fun area(): Double
}

class Circle(val radius: Double) : Shape {
    override fun area(): Double = Math.PI * radius * radius
}

class Rectangle(val width: Double, val height: Double) : Shape {
    override fun area(): Double = width * height
}

fun main() {
    val shapes: List<Shape> = listOf(Circle(2.0), Rectangle(3.0, 4.0))
    for (shape in shapes) {
        println("Area: \${shape.area()}")
    }
}`},{language:"typescript",code:`interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}
  area(): number {
    return this.width * this.height;
  }
}

const shapes: Shape[] = [new Circle(2), new Rectangle(3, 4)];
for (const shape of shapes) {
  console.log(\`Area: \${shape.area()}\`);
}`},{language:"python",code:`from abc import ABC, abstractmethod
import math


class Shape(ABC):
    @abstractmethod
    def area(self) -> float:
        ...


class Circle(Shape):
    def __init__(self, radius: float):
        self.radius = radius

    def area(self) -> float:
        return math.pi * self.radius ** 2


class Rectangle(Shape):
    def __init__(self, width: float, height: float):
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height


shapes: list[Shape] = [Circle(2), Rectangle(3, 4)]
for shape in shapes:
    print(f"Area: {shape.area()}")`},{language:"java",code:`interface Shape {
    double area();
}

class Circle implements Shape {
    private final double radius;
    Circle(double radius) { this.radius = radius; }
    public double area() { return Math.PI * radius * radius; }
}

class Rectangle implements Shape {
    private final double width, height;
    Rectangle(double width, double height) { this.width = width; this.height = height; }
    public double area() { return width * height; }
}

List<Shape> shapes = List.of(new Circle(2), new Rectangle(3, 4));
for (Shape shape : shapes) {
    System.out.println("Area: " + shape.area());
}`}]},{slug:"association",title:"Association",emoji:"🔗",category:"Relationships",intent:"A general relationship where one object uses or interacts with another, without ownership — both objects can exist independently.",problem:"Modeling real-world interactions, like a Teacher teaching Students, requires representing a relationship between objects without implying that one controls the other's lifecycle.",keyPoints:["Objects hold references to each other but each has an independent lifecycle","Can be one-to-one, one-to-many, or many-to-many","Can be unidirectional (one object knows about the other) or bidirectional",'The weakest form of relationship — simply "knows about" or "uses"'],whenToUse:["Modeling collaborations between independent entities (Driver and Car)","When neither object owns or controls the other's lifecycle","Representing references/links between domain objects"],realWorldExamples:[{platform:"iOS",example:"A delegate property pointing to an independent, unowned object"},{platform:"Android",example:"A ViewModel holding a reference to a Repository it does not own"},{platform:"Web",example:"A User object referencing a Department by ID, both stored independently"}],codeExamples:[{language:"swift",code:`class Student {
    let name: String
    init(name: String) { self.name = name }
}

class Teacher {
    let name: String
    private var students: [Student] = []

    init(name: String) { self.name = name }

    func assign(_ student: Student) {
        students.append(student)
    }

    func roster() -> [String] {
        students.map { $0.name }
    }
}

let teacher = Teacher(name: "Ms. Lee")
teacher.assign(Student(name: "Alice"))
teacher.assign(Student(name: "Bob"))
print(teacher.roster())  // ["Alice", "Bob"]`},{language:"kotlin",code:`class Student(val name: String)

class Teacher(val name: String) {
    private val students = mutableListOf<Student>()

    fun assign(student: Student) {
        students.add(student)
    }

    fun roster(): List<String> = students.map { it.name }
}

fun main() {
    val teacher = Teacher("Ms. Lee")
    teacher.assign(Student("Alice"))
    teacher.assign(Student("Bob"))
    println(teacher.roster())  // [Alice, Bob]
}`},{language:"typescript",code:`class Student {
  constructor(public name: string) {}
}

class Teacher {
  private students: Student[] = [];

  constructor(public name: string) {}

  assign(student: Student): void {
    this.students.push(student);
  }

  roster(): string[] {
    return this.students.map((s) => s.name);
  }
}

const teacher = new Teacher('Ms. Lee');
teacher.assign(new Student('Alice'));
teacher.assign(new Student('Bob'));
console.log(teacher.roster()); // ['Alice', 'Bob']`},{language:"python",code:`class Student:
    def __init__(self, name: str):
        self.name = name


class Teacher:
    def __init__(self, name: str):
        self.name = name
        self._students: list[Student] = []

    def assign(self, student: Student) -> None:
        self._students.append(student)

    def roster(self) -> list[str]:
        return [s.name for s in self._students]


teacher = Teacher("Ms. Lee")
teacher.assign(Student("Alice"))
teacher.assign(Student("Bob"))
print(teacher.roster())  # ['Alice', 'Bob']`},{language:"java",code:`class Student {
    final String name;
    Student(String name) { this.name = name; }
}

class Teacher {
    final String name;
    private final List<Student> students = new ArrayList<>();

    Teacher(String name) { this.name = name; }

    void assign(Student student) {
        students.add(student);
    }

    List<String> roster() {
        return students.stream().map(s -> s.name).collect(Collectors.toList());
    }
}

Teacher teacher = new Teacher("Ms. Lee");
teacher.assign(new Student("Alice"));
teacher.assign(new Student("Bob"));
System.out.println(teacher.roster()); // [Alice, Bob]`}]},{slug:"aggregation",title:"Aggregation",emoji:"🧩",category:"Relationships",intent:'A "has-a" relationship where a container holds references to objects that can exist independently of it — a whole-part relationship without ownership.',problem:"Some objects logically belong to a group, but shouldn't be destroyed when the group is destroyed — deleting a Playlist shouldn't delete the Songs it contains.",keyPoints:['The "part" can exist independently of the "whole" and can be shared across multiple wholes',"Represented as a collection of references, not owned instances","Destroying the container does not destroy its parts","A weaker form of ownership than composition"],whenToUse:["A Playlist containing Songs that also exist outside the playlist","A Department containing Employees who could move to another department","A Team referencing Players who exist independently of the team"],realWorldExamples:[{platform:"iOS",example:"An array of shared model objects referenced by multiple view controllers"},{platform:"Android",example:"A Playlist entity referencing Song IDs stored in a Room database"},{platform:"Web",example:"A shopping cart holding references to Product objects from a catalog"}],codeExamples:[{language:"swift",code:`class Song {
    let title: String
    init(title: String) { self.title = title }
}

class Playlist {
    let name: String
    private(set) var songs: [Song] = []

    init(name: String) { self.name = name }

    func add(_ song: Song) {
        songs.append(song)
    }
}

let bohemianRhapsody = Song(title: "Bohemian Rhapsody")
let playlist = Playlist(name: "Road Trip")
playlist.add(bohemianRhapsody)
// bohemianRhapsody still exists even if \`playlist\` is deallocated`},{language:"kotlin",code:`class Song(val title: String)

class Playlist(val name: String) {
    private val _songs = mutableListOf<Song>()
    val songs: List<Song> get() = _songs

    fun add(song: Song) {
        _songs.add(song)
    }
}

fun main() {
    val bohemianRhapsody = Song("Bohemian Rhapsody")
    val playlist = Playlist("Road Trip")
    playlist.add(bohemianRhapsody)
    // bohemianRhapsody still exists even if playlist is discarded
}`},{language:"typescript",code:`class Song {
  constructor(public title: string) {}
}

class Playlist {
  private songs: Song[] = [];

  constructor(public name: string) {}

  add(song: Song): void {
    this.songs.push(song);
  }

  getSongs(): Song[] {
    return this.songs;
  }
}

const bohemianRhapsody = new Song('Bohemian Rhapsody');
const playlist = new Playlist('Road Trip');
playlist.add(bohemianRhapsody);
// bohemianRhapsody still exists even if \`playlist\` is discarded`},{language:"python",code:`class Song:
    def __init__(self, title: str):
        self.title = title


class Playlist:
    def __init__(self, name: str):
        self.name = name
        self.songs: list[Song] = []

    def add(self, song: Song) -> None:
        self.songs.append(song)


bohemian_rhapsody = Song("Bohemian Rhapsody")
playlist = Playlist("Road Trip")
playlist.add(bohemian_rhapsody)
# bohemian_rhapsody still exists even if playlist is discarded`},{language:"java",code:`class Song {
    final String title;
    Song(String title) { this.title = title; }
}

class Playlist {
    final String name;
    private final List<Song> songs = new ArrayList<>();

    Playlist(String name) { this.name = name; }

    void add(Song song) {
        songs.add(song);
    }

    List<Song> getSongs() {
        return songs;
    }
}

Song bohemianRhapsody = new Song("Bohemian Rhapsody");
Playlist playlist = new Playlist("Road Trip");
playlist.add(bohemianRhapsody);
// bohemianRhapsody still exists even if playlist is discarded`}]},{slug:"composition",title:"Composition",emoji:"🧱",category:"Relationships",intent:`A strong "has-a" relationship where the part's lifecycle is bound to the whole — when the container is destroyed, so are its parts.`,problem:"Some objects are meaningless without their owner — an Engine doesn't make sense detached from its Car. Modeling this with plain shared references doesn't express that lifecycle dependency.",keyPoints:["The contained object is created and destroyed along with its owner","The part typically has no independent identity outside the whole","Favor composition over inheritance for flexible, loosely-coupled designs","Usually implemented by instantiating the part directly inside the whole's constructor"],whenToUse:["An object owns components that are integral to it (Car → Engine, House → Rooms)","Building complex behavior by combining smaller objects rather than subclassing",'When the "part" should never be shared between multiple "wholes"'],realWorldExamples:[{platform:"iOS",example:"A view controller owning and managing the lifecycle of its child views"},{platform:"Android",example:"An Activity owning Fragments that are created and destroyed with it"},{platform:"Web",example:"A Car class instantiating its own Engine instance in its constructor"}],codeExamples:[{language:"swift",code:`class Engine {
    let horsepower: Int
    init(horsepower: Int) { self.horsepower = horsepower }

    func start() -> String { "Engine roaring with \\(horsepower) hp" }
}

class Car {
    private let engine: Engine  // owned — created and destroyed with the Car

    init(horsepower: Int) {
        engine = Engine(horsepower: horsepower)
    }

    func start() -> String {
        engine.start()
    }
}

let car = Car(horsepower: 300)
print(car.start())  // "Engine roaring with 300 hp"`},{language:"kotlin",code:`class Engine(val horsepower: Int) {
    fun start(): String = "Engine roaring with $horsepower hp"
}

class Car(horsepower: Int) {
    private val engine = Engine(horsepower)  // owned by Car

    fun start(): String = engine.start()
}

fun main() {
    val car = Car(300)
    println(car.start())  // Engine roaring with 300 hp
}`},{language:"typescript",code:`class Engine {
  constructor(public horsepower: number) {}

  start(): string {
    return \`Engine roaring with \${this.horsepower} hp\`;
  }
}

class Car {
  private engine: Engine; // owned — created with the Car

  constructor(horsepower: number) {
    this.engine = new Engine(horsepower);
  }

  start(): string {
    return this.engine.start();
  }
}

const car = new Car(300);
console.log(car.start()); // "Engine roaring with 300 hp"`},{language:"python",code:`class Engine:
    def __init__(self, horsepower: int):
        self.horsepower = horsepower

    def start(self) -> str:
        return f"Engine roaring with {self.horsepower} hp"


class Car:
    def __init__(self, horsepower: int):
        self._engine = Engine(horsepower)  # owned by Car

    def start(self) -> str:
        return self._engine.start()


car = Car(300)
print(car.start())  # "Engine roaring with 300 hp"`},{language:"java",code:`class Engine {
    final int horsepower;
    Engine(int horsepower) { this.horsepower = horsepower; }

    String start() { return "Engine roaring with " + horsepower + " hp"; }
}

class Car {
    private final Engine engine; // owned — created with the Car

    Car(int horsepower) {
        this.engine = new Engine(horsepower);
    }

    String start() {
        return engine.start();
    }
}

Car car = new Car(300);
System.out.println(car.start()); // "Engine roaring with 300 hp"`}]},{slug:"single-responsibility",title:"Single Responsibility",emoji:"1️⃣",category:"Principles",intent:"A class should have only one reason to change — it should do one thing and do it well.",problem:"Classes that handle multiple responsibilities (e.g., business logic, persistence, and formatting all in one) become fragile: a tweak to one responsibility risks breaking another, and the class becomes a magnet for further unrelated changes.",keyPoints:["Each class or module encapsulates a single piece of functionality","Responsibilities are split into separate classes, each with a focused purpose","Improves testability — smaller classes with fewer dependencies are easier to test in isolation",'"Reason to change" is the key heuristic, not "number of methods"'],whenToUse:["A class mixes data access, business rules, and presentation logic",'Refactoring "god classes" that have grown to do everything',`Designing new classes — ask "what is this class's one job?"`],realWorldExamples:[{platform:"iOS",example:"Separating networking (APIClient), persistence (Storage), and presentation (ViewModel)"},{platform:"Android",example:"Splitting a fat Activity into ViewModel, Repository, and UI layers"},{platform:"Web",example:"Separating route handlers, business/service logic, and data-access layers"}],codeExamples:[{language:"swift",code:`// Each type has exactly one responsibility
struct Invoice {
    let id: String
    let amount: Double
}

struct InvoiceCalculator {
    func total(for invoice: Invoice, taxRate: Double) -> Double {
        invoice.amount * (1 + taxRate)
    }
}

struct InvoicePrinter {
    func format(_ invoice: Invoice) -> String {
        "Invoice #\\(invoice.id): $\\(invoice.amount)"
    }
}

struct InvoiceRepository {
    func save(_ invoice: Invoice) {
        // persist to database
        print("Saved invoice \\(invoice.id)")
    }
}`},{language:"kotlin",code:`// Each type has exactly one responsibility
data class Invoice(val id: String, val amount: Double)

class InvoiceCalculator {
    fun total(invoice: Invoice, taxRate: Double): Double =
        invoice.amount * (1 + taxRate)
}

class InvoicePrinter {
    fun format(invoice: Invoice): String =
        "Invoice #\${invoice.id}: $\${invoice.amount}"
}

class InvoiceRepository {
    fun save(invoice: Invoice) {
        // persist to database
        println("Saved invoice \${invoice.id}")
    }
}`},{language:"typescript",code:`// Each type has exactly one responsibility
interface Invoice {
  id: string;
  amount: number;
}

class InvoiceCalculator {
  total(invoice: Invoice, taxRate: number): number {
    return invoice.amount * (1 + taxRate);
  }
}

class InvoicePrinter {
  format(invoice: Invoice): string {
    return \`Invoice #\${invoice.id}: $\${invoice.amount}\`;
  }
}

class InvoiceRepository {
  save(invoice: Invoice): void {
    // persist to database
    console.log(\`Saved invoice \${invoice.id}\`);
  }
}`},{language:"python",code:`# Each class has exactly one responsibility
from dataclasses import dataclass


@dataclass
class Invoice:
    id: str
    amount: float


class InvoiceCalculator:
    def total(self, invoice: Invoice, tax_rate: float) -> float:
        return invoice.amount * (1 + tax_rate)


class InvoicePrinter:
    def format(self, invoice: Invoice) -> str:
        return f"Invoice #{invoice.id}: \${invoice.amount}"


class InvoiceRepository:
    def save(self, invoice: Invoice) -> None:
        # persist to database
        print(f"Saved invoice {invoice.id}")`},{language:"java",code:`// Each class has exactly one responsibility
class Invoice {
    final String id;
    final double amount;
    Invoice(String id, double amount) { this.id = id; this.amount = amount; }
}

class InvoiceCalculator {
    double total(Invoice invoice, double taxRate) {
        return invoice.amount * (1 + taxRate);
    }
}

class InvoicePrinter {
    String format(Invoice invoice) {
        return "Invoice #" + invoice.id + ": $" + invoice.amount;
    }
}

class InvoiceRepository {
    void save(Invoice invoice) {
        // persist to database
        System.out.println("Saved invoice " + invoice.id);
    }
}`}]},{slug:"open-closed",title:"Open/Closed",emoji:"🔓",category:"Principles",intent:"Software entities should be open for extension but closed for modification — add new behavior without changing existing, tested code.",problem:"When new requirements are handled by editing existing classes — e.g., adding another `if` branch for each new type — every change risks breaking existing functionality and requires re-testing the whole class.",keyPoints:["New behavior is added by creating new classes/implementations, not by editing existing ones","Achieved through abstraction — interfaces or protocols that existing code depends on","Existing, tested code remains untouched and stable","Often realized via the Strategy pattern, polymorphism, or plugin architectures"],whenToUse:["Systems that frequently need new variants (payment methods, file exporters, discount rules)","Avoiding long if/else or switch chains that grow with each new type","Designing plugin-based architectures"],realWorldExamples:[{platform:"iOS",example:"Adding a new UIView subclass without modifying UIKit itself"},{platform:"Android",example:"Adding a new PaymentMethod implementation without touching the checkout flow"},{platform:"Web",example:"Adding a new export format by implementing an Exporter interface"}],codeExamples:[{language:"swift",code:`protocol DiscountStrategy {
    func apply(to price: Double) -> Double
}

struct NoDiscount: DiscountStrategy {
    func apply(to price: Double) -> Double { price }
}

struct PercentageDiscount: DiscountStrategy {
    let percent: Double
    func apply(to price: Double) -> Double { price * (1 - percent / 100) }
}

// New discount types are added without modifying PriceCalculator
struct PriceCalculator {
    let strategy: DiscountStrategy
    func finalPrice(for price: Double) -> Double {
        strategy.apply(to: price)
    }
}

let calculator = PriceCalculator(strategy: PercentageDiscount(percent: 20))
print(calculator.finalPrice(for: 100))  // 80.0`},{language:"kotlin",code:`interface DiscountStrategy {
    fun apply(price: Double): Double
}

class NoDiscount : DiscountStrategy {
    override fun apply(price: Double) = price
}

class PercentageDiscount(val percent: Double) : DiscountStrategy {
    override fun apply(price: Double) = price * (1 - percent / 100)
}

// New discount types are added without modifying PriceCalculator
class PriceCalculator(private val strategy: DiscountStrategy) {
    fun finalPrice(price: Double) = strategy.apply(price)
}

fun main() {
    val calculator = PriceCalculator(PercentageDiscount(20.0))
    println(calculator.finalPrice(100.0))  // 80.0
}`},{language:"typescript",code:`interface DiscountStrategy {
  apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price;
  }
}

class PercentageDiscount implements DiscountStrategy {
  constructor(private percent: number) {}
  apply(price: number): number {
    return price * (1 - this.percent / 100);
  }
}

// New discount types are added without modifying PriceCalculator
class PriceCalculator {
  constructor(private strategy: DiscountStrategy) {}
  finalPrice(price: number): number {
    return this.strategy.apply(price);
  }
}

const calculator = new PriceCalculator(new PercentageDiscount(20));
console.log(calculator.finalPrice(100)); // 80`},{language:"python",code:`from abc import ABC, abstractmethod


class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, price: float) -> float:
        ...


class NoDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price


class PercentageDiscount(DiscountStrategy):
    def __init__(self, percent: float):
        self.percent = percent

    def apply(self, price: float) -> float:
        return price * (1 - self.percent / 100)


# New discount types are added without modifying PriceCalculator
class PriceCalculator:
    def __init__(self, strategy: DiscountStrategy):
        self.strategy = strategy

    def final_price(self, price: float) -> float:
        return self.strategy.apply(price)


calculator = PriceCalculator(PercentageDiscount(20))
print(calculator.final_price(100))  # 80.0`},{language:"java",code:`interface DiscountStrategy {
    double apply(double price);
}

class NoDiscount implements DiscountStrategy {
    public double apply(double price) { return price; }
}

class PercentageDiscount implements DiscountStrategy {
    private final double percent;
    PercentageDiscount(double percent) { this.percent = percent; }
    public double apply(double price) { return price * (1 - percent / 100); }
}

// New discount types are added without modifying PriceCalculator
class PriceCalculator {
    private final DiscountStrategy strategy;
    PriceCalculator(DiscountStrategy strategy) { this.strategy = strategy; }
    double finalPrice(double price) { return strategy.apply(price); }
}

PriceCalculator calculator = new PriceCalculator(new PercentageDiscount(20));
System.out.println(calculator.finalPrice(100)); // 80.0`}]},{slug:"liskov-substitution",title:"Liskov Substitution",emoji:"🔄",category:"Principles",intent:"Subtypes must be substitutable for their base types without altering the correctness of the program.",problem:"If a subclass overrides behavior in ways that violate the expectations of its base class — e.g., throwing for operations the base class supports, or returning unexpected results — code that relies on the base type breaks when given the subtype.",keyPoints:["A subclass should honor the contracts (preconditions, postconditions, invariants) of its superclass","Overridden methods should accept at least as much input and return at least as little as the base method","Classic violation: Square extends Rectangle but breaks the independence of setWidth/setHeight","If a subtype can't fully honor the base type's contract, reconsider the inheritance relationship"],whenToUse:["Designing class hierarchies where subclasses must be drop-in replacements","Reviewing inheritance to check for surprising overridden behavior",'Choosing between inheritance and composition for an "almost is-a" relationship'],realWorldExamples:[{platform:"iOS",example:"Any UIView subclass must work correctly anywhere a UIView is expected"},{platform:"Android",example:"Any RecyclerView.ViewHolder subclass must behave correctly within the adapter"},{platform:"Web",example:"Any Storage implementation (localStorage/sessionStorage) must support the same get/set/remove contract"}],codeExamples:[{language:"swift",code:`// ❌ Violation: Penguin can't fly, breaking the Bird contract
// class Penguin: Bird { override func fly() { fatalError("can't fly") } }

// ✅ Fix: separate flying ability into its own protocol
protocol Bird {
    func eat()
}

protocol FlyingBird: Bird {
    func fly()
}

struct Sparrow: FlyingBird {
    func eat() { print("Sparrow eating") }
    func fly() { print("Sparrow flying") }
}

struct Penguin: Bird {
    func eat() { print("Penguin eating") }
    // no fly() — Penguin is not a FlyingBird, and that's fine
}

func feed(_ bird: Bird) { bird.eat() }
feed(Penguin())   // works correctly for any Bird`},{language:"kotlin",code:`// ❌ Violation: Penguin can't fly, breaking the Bird contract
// class Penguin : Bird { override fun fly() = throw UnsupportedOperationException() }

// ✅ Fix: separate flying ability into its own interface
interface Bird {
    fun eat()
}

interface FlyingBird : Bird {
    fun fly()
}

class Sparrow : FlyingBird {
    override fun eat() = println("Sparrow eating")
    override fun fly() = println("Sparrow flying")
}

class Penguin : Bird {
    override fun eat() = println("Penguin eating")
    // no fly() — Penguin is not a FlyingBird, and that's fine
}

fun feed(bird: Bird) = bird.eat()
fun main() { feed(Penguin()) }  // works correctly for any Bird`},{language:"typescript",code:`// ❌ Violation: Penguin can't fly, breaking the Bird contract
// class Penguin implements Bird { fly() { throw new Error("can't fly"); } }

// ✅ Fix: separate flying ability into its own interface
interface Bird {
  eat(): void;
}

interface FlyingBird extends Bird {
  fly(): void;
}

class Sparrow implements FlyingBird {
  eat(): void { console.log('Sparrow eating'); }
  fly(): void { console.log('Sparrow flying'); }
}

class Penguin implements Bird {
  eat(): void { console.log('Penguin eating'); }
  // no fly() — Penguin is not a FlyingBird, and that's fine
}

function feed(bird: Bird): void { bird.eat(); }
feed(new Penguin()); // works correctly for any Bird`},{language:"python",code:`# ❌ Violation: Penguin can't fly, breaking the Bird contract
# class Penguin(Bird):
#     def fly(self): raise NotImplementedError("can't fly")

# ✅ Fix: separate flying ability into its own protocol
from abc import ABC, abstractmethod


class Bird(ABC):
    @abstractmethod
    def eat(self) -> None: ...


class FlyingBird(Bird):
    @abstractmethod
    def fly(self) -> None: ...


class Sparrow(FlyingBird):
    def eat(self) -> None: print("Sparrow eating")
    def fly(self) -> None: print("Sparrow flying")


class Penguin(Bird):
    def eat(self) -> None: print("Penguin eating")
    # no fly() — Penguin is not a FlyingBird, and that's fine


def feed(bird: Bird) -> None:
    bird.eat()


feed(Penguin())  # works correctly for any Bird`},{language:"java",code:`// ❌ Violation: Penguin can't fly, breaking the Bird contract
// class Penguin implements Bird { public void fly() { throw new UnsupportedOperationException(); } }

// ✅ Fix: separate flying ability into its own interface
interface Bird {
    void eat();
}

interface FlyingBird extends Bird {
    void fly();
}

class Sparrow implements FlyingBird {
    public void eat() { System.out.println("Sparrow eating"); }
    public void fly() { System.out.println("Sparrow flying"); }
}

class Penguin implements Bird {
    public void eat() { System.out.println("Penguin eating"); }
    // no fly() — Penguin is not a FlyingBird, and that's fine
}

static void feed(Bird bird) { bird.eat(); }
feed(new Penguin()); // works correctly for any Bird`}]},{slug:"interface-segregation",title:"Interface Segregation",emoji:"✂️",category:"Principles",intent:"Clients should not be forced to depend on interfaces or methods they do not use — prefer many small, focused interfaces over one large general-purpose one.",problem:`A "fat" interface with many unrelated methods forces every implementing class to provide (or stub out) methods it doesn't need, leading to empty or throwing implementations and tight coupling between unrelated clients.`,keyPoints:["Split large interfaces into smaller, role-specific ones (e.g., Printable, Scannable instead of one Machine interface)","Classes implement only the interfaces relevant to their behavior","Clients depend only on the methods they actually call","Reduces ripple effects — changes to an unused method no longer force changes in unrelated classes"],whenToUse:["An interface has methods that only some implementers need",'Implementing classes throw "not supported" for some interface methods',"Designing plugin/capability systems (e.g., a printer that can print but not scan)"],realWorldExamples:[{platform:"iOS",example:"Separate protocols like UITableViewDataSource and UITableViewDelegate instead of one giant protocol"},{platform:"Android",example:"Separate listener interfaces like OnClickListener and OnLongClickListener"},{platform:"Web",example:"Splitting a generic Repository interface into separate Readable and Writable interfaces"}],codeExamples:[{language:"swift",code:`// ❌ Fat interface forces SimplePrinter to implement scan()/fax() too
// protocol Machine { func print(); func scan(); func fax() }

// ✅ Segregated interfaces — implement only what you support
protocol Printer {
    func print(_ document: String)
}

protocol Scanner {
    func scan() -> String
}

struct SimplePrinter: Printer {
    func print(_ document: String) {
        print("Printing: \\(document)")
    }
}

struct AllInOnePrinter: Printer, Scanner {
    func print(_ document: String) { print("Printing: \\(document)") }
    func scan() -> String { "Scanned document" }
}`},{language:"kotlin",code:`// ❌ Fat interface forces SimplePrinter to implement scan()/fax() too
// interface Machine { fun print(doc: String); fun scan(): String; fun fax() }

// ✅ Segregated interfaces — implement only what you support
interface Printer {
    fun print(document: String)
}

interface Scanner {
    fun scan(): String
}

class SimplePrinter : Printer {
    override fun print(document: String) = println("Printing: $document")
}

class AllInOnePrinter : Printer, Scanner {
    override fun print(document: String) = println("Printing: $document")
    override fun scan(): String = "Scanned document"
}`},{language:"typescript",code:`// ❌ Fat interface forces SimplePrinter to implement scan()/fax() too
// interface Machine { print(doc: string): void; scan(): string; fax(): void; }

// ✅ Segregated interfaces — implement only what you support
interface Printer {
  print(document: string): void;
}

interface Scanner {
  scan(): string;
}

class SimplePrinter implements Printer {
  print(document: string): void {
    console.log(\`Printing: \${document}\`);
  }
}

class AllInOnePrinter implements Printer, Scanner {
  print(document: string): void {
    console.log(\`Printing: \${document}\`);
  }
  scan(): string {
    return 'Scanned document';
  }
}`},{language:"python",code:`# ❌ Fat interface forces SimplePrinter to implement scan()/fax() too
# class Machine(ABC):
#     def print(self, doc): ...
#     def scan(self): ...
#     def fax(self): ...

# ✅ Segregated interfaces — implement only what you support
from abc import ABC, abstractmethod


class Printer(ABC):
    @abstractmethod
    def print(self, document: str) -> None: ...


class Scanner(ABC):
    @abstractmethod
    def scan(self) -> str: ...


class SimplePrinter(Printer):
    def print(self, document: str) -> None:
        print(f"Printing: {document}")


class AllInOnePrinter(Printer, Scanner):
    def print(self, document: str) -> None:
        print(f"Printing: {document}")

    def scan(self) -> str:
        return "Scanned document"`},{language:"java",code:`// ❌ Fat interface forces SimplePrinter to implement scan()/fax() too
// interface Machine { void print(String doc); String scan(); void fax(); }

// ✅ Segregated interfaces — implement only what you support
interface Printer {
    void print(String document);
}

interface Scanner {
    String scan();
}

class SimplePrinter implements Printer {
    public void print(String document) {
        System.out.println("Printing: " + document);
    }
}

class AllInOnePrinter implements Printer, Scanner {
    public void print(String document) {
        System.out.println("Printing: " + document);
    }
    public String scan() {
        return "Scanned document";
    }
}`}]},{slug:"dependency-inversion",title:"Dependency Inversion",emoji:"🔌",category:"Principles",intent:"High-level modules should not depend on low-level modules directly — both should depend on abstractions.",problem:"When high-level business logic directly instantiates and depends on concrete low-level classes (e.g., a specific email client), it becomes rigid, hard to test, and tightly coupled to implementation details that may change.",keyPoints:["Both high-level and low-level modules depend on shared abstractions (interfaces/protocols)",'Concrete implementations are "injected" into high-level modules via constructor or property injection',"Enables swapping implementations (e.g., real sender vs. mock) without changing business logic","Underpins dependency injection frameworks and testable, layered architectures"],whenToUse:["Business logic needs to be testable with mocked dependencies","Swapping infrastructure (database, network client, file system) without touching domain logic","Decoupling layers in clean or hexagonal architecture"],realWorldExamples:[{platform:"iOS",example:"Injecting a NetworkServiceProtocol into a ViewModel instead of using URLSession directly"},{platform:"Android",example:"Hilt/Dagger injecting a Repository interface implementation into a ViewModel"},{platform:"Web",example:"Passing a database interface into a service constructor, swappable with an in-memory implementation for tests"}],codeExamples:[{language:"swift",code:`protocol MessageSender {
    func send(_ message: String)
}

struct EmailSender: MessageSender {
    func send(_ message: String) { print("Email: \\(message)") }
}

struct SMSSender: MessageSender {
    func send(_ message: String) { print("SMS: \\(message)") }
}

// High-level module depends on the abstraction, not a concrete sender
struct NotificationService {
    let sender: MessageSender

    func notify(_ message: String) {
        sender.send(message)
    }
}

let service = NotificationService(sender: SMSSender())
service.notify("Your order has shipped")`},{language:"kotlin",code:`interface MessageSender {
    fun send(message: String)
}

class EmailSender : MessageSender {
    override fun send(message: String) = println("Email: $message")
}

class SMSSender : MessageSender {
    override fun send(message: String) = println("SMS: $message")
}

// High-level module depends on the abstraction, not a concrete sender
class NotificationService(private val sender: MessageSender) {
    fun notify(message: String) = sender.send(message)
}

fun main() {
    val service = NotificationService(SMSSender())
    service.notify("Your order has shipped")
}`},{language:"typescript",code:`interface MessageSender {
  send(message: string): void;
}

class EmailSender implements MessageSender {
  send(message: string): void {
    console.log(\`Email: \${message}\`);
  }
}

class SMSSender implements MessageSender {
  send(message: string): void {
    console.log(\`SMS: \${message}\`);
  }
}

// High-level module depends on the abstraction, not a concrete sender
class NotificationService {
  constructor(private sender: MessageSender) {}

  notify(message: string): void {
    this.sender.send(message);
  }
}

const service = new NotificationService(new SMSSender());
service.notify('Your order has shipped');`},{language:"python",code:`from abc import ABC, abstractmethod


class MessageSender(ABC):
    @abstractmethod
    def send(self, message: str) -> None: ...


class EmailSender(MessageSender):
    def send(self, message: str) -> None:
        print(f"Email: {message}")


class SMSSender(MessageSender):
    def send(self, message: str) -> None:
        print(f"SMS: {message}")


# High-level module depends on the abstraction, not a concrete sender
class NotificationService:
    def __init__(self, sender: MessageSender):
        self.sender = sender

    def notify(self, message: str) -> None:
        self.sender.send(message)


service = NotificationService(SMSSender())
service.notify("Your order has shipped")`},{language:"java",code:`interface MessageSender {
    void send(String message);
}

class EmailSender implements MessageSender {
    public void send(String message) { System.out.println("Email: " + message); }
}

class SMSSender implements MessageSender {
    public void send(String message) { System.out.println("SMS: " + message); }
}

// High-level module depends on the abstraction, not a concrete sender
class NotificationService {
    private final MessageSender sender;
    NotificationService(MessageSender sender) { this.sender = sender; }

    void notify(String message) {
        sender.send(message);
    }
}

NotificationService service = new NotificationService(new SMSSender());
service.notify("Your order has shipped");`}]}],Bg=["Pillars","Relationships","Principles"],dw=`---
date: 2022-10-05 22:15
description: Create wrap view horizontaly.
tags: uikit, ios
---
 # How to create TagView: similar to FlexBox's flex-wrap property in Swift

 There are several ways to make a tagview, or make a view wrap like the flex-wrap property of flexbox in css.

One approach is with calculating width value of each item, and move item to the next row if the item past the edge of the container.

Here is the example:

First of all, create \`UIView\` container

\`\`\`swift
private let containerView: UIView = {
    let view = UIView()
    // use auto layout
    view.translatesAutoresizingMaskIntoConstraints = false
    // give it a background color so we can see it
    view.backgroundColor = .secondarySystemBackground
    return view
}()

...
\`\`\`

Prepare data in the form of a string array that you will display as tags, you can also get it from your API.

\`\`\`swift
...

private let tagNames: [String] = [
    "Swift",
    "iOS",
    "XCode",
    "Objective-C",
    "UIKit",
    "SwiftUI",
    "Core Data",
    "Realm",
    "Combine",
    "RxSwift",
    "Clean Architecture",
    "MVVM",
    "MVC",
    "MVP",
    "VIPER",
    "TCA",
    "Algorithm",
    "Data Structure"
]

...
\`\`\`

Declare a new array in the form of a view, you can create it using a \`UILabel\`, in this tutorial I'm using the \`UIButton\` array

\`\`\`swift
...

private var tagButtons = [UIButton]()

private let tagHeight:CGFloat = 30
private let tagPadding: CGFloat = 16
private let tagSpacingX: CGFloat = 8
private let tagSpacingY: CGFloat = 8

...
\`\`\`

Declare the container height constraint, this will be updated along with the tagview item

\`\`\`swift
...

// container view height will be modified when laying out subviews
private var containerHeightConstraint: NSLayoutConstraint = NSLayoutConstraint()

...
\`\`\`

Then in \`viewDidLoad()\` write like this

\`\`\`swift
...

override func viewDidLoad() {
    super.viewDidLoad()

    // add the container view
    view.addSubview(containerView)

    // initialize height constraint - actual height will be set later
    containerHeightConstraint = containerView.heightAnchor.constraint(equalToConstant: 10.0)

    // constrain container safe-area top / leading / trailing to view with 20-pts padding
    let g = view.safeAreaLayoutGuide

    NSLayoutConstraint.activate([
        containerView.topAnchor.constraint(equalTo: g.topAnchor, constant: 20.0),
        containerView.leadingAnchor.constraint(equalTo: g.leadingAnchor, constant: 20.0),
        containerView.trailingAnchor.constraint(equalTo: g.trailingAnchor, constant: -20.0),
        containerHeightConstraint,
    ])

    // add the buttons to the scroll view
    addTagButtons()
}

...
\`\`\`

Calculate the frame size and update the container in \`viewDidLayoutSubviews()\`

\`\`\`swift
...

override func viewDidLayoutSubviews() {
    super.viewDidLayoutSubviews()

    // call this here, after views have been laid-out
    // this will also be called when the size changes, such as device rotation,
    // so the buttons will "re-layout"
    displayTagButtons()

}

...
\`\`\`

At this point you will definitely get an error, because the \`addTagButtons()\` and \`displayTagButtons()\` functions have not been created, the last step is to make that functions

\`\`\`swift
...

private func addTagButtons() -> Void {

    for j in 0..<self.tagNames.count {

        // create a new button
        let newButton = UIButton(type: .system)

        // set its properties (title, colors, corners, etc)
        newButton.setTitle(tagNames[j], for: .normal)
        newButton.layer.masksToBounds = true
        newButton.layer.cornerRadius = 8
        newButton.layer.borderWidth = 1
        newButton.tintColor = .systemBlue
        newButton.configuration = .filled()

        // set its frame width and height
        newButton.frame.size.width = newButton.intrinsicContentSize.width + tagPadding
        newButton.frame.size.height = tagHeight

        // add it to the scroll view
        containerView.addSubview(newButton)

        // append it to tagButtons array
        tagButtons.append(newButton)

    }

}

private func displayTagButtons() {

    let containerWidth = containerView.frame.size.width

    var currentOriginX: CGFloat = 0
    var currentOriginY: CGFloat = 0

    // for each button in the array
    tagButtons.forEach { button in

        // if current X + button width will be greater than container view width
        //  "move to next row"
        if currentOriginX + button.frame.width > containerWidth {
            currentOriginX = 0
            currentOriginY += tagHeight + tagSpacingY
        }

        // set the btn frame origin
        button.frame.origin.x = currentOriginX
        button.frame.origin.y = currentOriginY

        // increment current X by btn width + spacing
        currentOriginX += button.frame.width + tagSpacingX

    }

    // update container view height
    containerHeightConstraint.constant = currentOriginY + tagHeight

}
\`\`\`

The result should look like this

![Simulator Screen Shot - iPhone 14 Pro - 2022-12-01 at 20 27 40](https://user-images.githubusercontent.com/47731450/205067487-16c316bd-7295-46f6-8bca-d7cb3064fbed.jpeg)

Find the entire code on my github [here](https://github.com/agustiyann/FlexWrapSwiftTutorial).`,fw=`---
date: 2023-02-20 22:15
description: Delve into the concept of property wrappers, explore their usage, and demonstrate how they enhance Swift programming.
tags: swift, swiftui
---
# Property Wrappers in Swift

Property wrappers are a powerful feature introduced in Swift 5.1, offering a convenient and flexible way to add custom behavior to properties. In this article, we'll delve into the concept of property wrappers, explore their usage, and demonstrate how they enhance Swift programming.

## 1. Understanding Property Wrappers

At its core, a property wrapper is a type that encapsulates the logic for accessing and mutating a property's value. It allows you to define custom behavior around property access and modification without cluttering your code with repetitive boilerplate.

## 2. Declaration Syntax

In Swift, you declare a property wrapper using the \`@propertyWrapper\` attribute. Here's a basic example of a property wrapper:

\`\`\`swift
@propertyWrapper
struct Capitalized {
    private(set) var value: String = ""

    var wrappedValue: String {
        get { value }
        set { value = newValue.capitalized }
    }

    init(initialValue: String) {
        self.value = initialValue.capitalized
    }
}
\`\`\`

## 3. Usage of Property Wrappers

Once you've defined a property wrapper, you can apply it to properties in your code using the \`@\` symbol. Here's how you use the \`Capitalized\` property wrapper:

\`\`\`swift
struct User {
    @Capitalized var name: String
}

var user = User(name: "john doe")
print(user.name) // Output: "John Doe"
\`\`\`

## 4. Built-in Property Wrappers

Swift provides several built-in property wrappers that you can use out of the box:

   - \`@State\`: Manages state in SwiftUI views.
   - \`@Published\`: Automatically publishes property changes in Combine publishers.
   - \`@Environment\`: Retrieves values from the SwiftUI environment.
   - \`@Binding\`: Facilitates two-way binding between SwiftUI views and their data.

## 5. Custom Property Wrappers

You can also create your custom property wrappers tailored to your specific requirements. This allows you to encapsulate complex logic and behavior within a reusable component.

## 6. Benefits of Property Wrappers

   - **Encapsulation:** Property wrappers encapsulate complex behavior, promoting code reuse and maintainability.
   - **Readability:** By abstracting implementation details, property wrappers enhance the readability of your code.
   - **Flexibility:** Property wrappers offer a flexible mechanism for adding custom behavior to properties, adapting to diverse use cases.

## 7. Best Practices

When using property wrappers, consider the following best practices:

   - **Naming:** Choose descriptive names for your property wrappers to convey their purpose effectively.
   - **Documentation:** Document the behavior and usage of your property wrappers to aid other developers in understanding your code.
   - **Testing:** Write unit tests to ensure the correctness and robustness of your property wrapper implementations.

## 8. Conclusion

Property wrappers are a versatile and powerful feature in Swift, enabling you to encapsulate behavior, enhance readability, and streamline your code. By leveraging property wrappers effectively, you can write cleaner, more expressive code and unlock new possibilities in Swift programming.

Whether you're working on SwiftUI views, Combine publishers, or any other Swift project, property wrappers offer a valuable toolset for building robust and maintainable applications. Embrace the power of property wrappers and elevate your Swift programming experience to new heights.
`,pw=`---
date: 2022-12-14 14:32
description: My notes about array in Swift and why they are so powerful.
tags: swift, data structure
---
# Swift Array: a Powerful Data Structure

Arrays stand as the cornerstone of data structures, ubiquitous across programming languages, including Swift. These versatile structures facilitate the storage and retrieval of elements through sequential integers known as indices or indexes. Here's an in-depth exploration of Swift arrays:

## 1. Versatility in Data Types

One of the key strengths of arrays in Swift is their ability to accommodate a wide range of data types, from fundamental types like integers and strings to complex types such as classes.

\`\`\`swift
let ints = [Int]()
let strings = [String]()
let people = [Person]()
let arrays = [[Int]]()
\`\`\`

## 2. Dynamic Sizing

Unlike some other languages, Swift arrays do not require a predefined size upon initialization. This flexibility simplifies array management and removes the need to specify a fixed capacity. In many other languages, when initialize an array, we need give it an initial size, e.g in C++

\`\`\`cpp
string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};
int myNum[3] = {10, 20, 30};
\`\`\`

## 3. Efficient Random Access

Swift arrays excel in providing efficient random access to elements, a feature absent in data structures like linked lists, stacks, and queues. Regardless of array size, accessing elements remains a constant-time operation (\`O(1)\`).

\`\`\`swift
var array = [1, 2, 3, 4, 5]

// Random access: O(1)
let element = array[2]
print(element) // "3"

// Modification: O(1)
array[3] = 6
print(array) // [1, 2, 3, 6, 5]
\`\`\`

## Conclusion

Swift arrays emerge as versatile and efficient data structures, capable of accommodating diverse data types while offering dynamic sizing and swift random access. Their ability to provide constant-time access and modification operations makes them indispensable for a wide array of programming tasks. Understanding and leveraging the power of Swift arrays can significantly enhance your coding experience and productivity.
`,mw=`---
date: 2023-03-10 20:32
description: Explore SwiftUI's built-in property wrappers and demonstrate how they can enhance your app development experience.
tags: swiftui
image: /images/blog/swiftui's-built-in-property-wrapper.webp
---
# SwiftUI's Built-in Property Wrappers: Simplifying State Management

SwiftUI's built-in property wrappers offer a streamlined approach to managing state and data flow within your app. These wrappers encapsulate common functionality and enable you to write cleaner, more concise code. In this article, we'll explore SwiftUI's built-in property wrappers and demonstrate how they can enhance your app development experience.

## @State: Managing Mutable State

The \`@State\` property wrapper is one of the fundamental building blocks of SwiftUI. It allows you to declare a mutable state within a view, which SwiftUI manages and updates automatically. Here's a simple example:

\`\`\`swift
struct ContentView: View {
    @State private var count = 0
    
    var body: some View {
        Button(action: {
            count += 1
        }) {
            Text("Increment")
        }
    }
}
\`\`\`

In this example, \`@State\` is used to declare the \`count\` variable, which tracks the number of button taps. Whenever the button is tapped, SwiftUI automatically updates the view to reflect the new value of \`count\`.

## @Binding: Sharing State Between Views

The \`@Binding\` property wrapper allows you to create a two-way binding between a property in one view and its source of truth in another view. This enables changes made in one view to be reflected in another view. Here's how it works:

\`\`\`swift
struct DetailView: View {
    @Binding var count: Int
    
    var body: some View {
        Text("Count: \\(count)")
    }
}

struct ContentView: View {
    @State private var count = 0
    
    var body: some View {
        VStack {
            Text("Main View: \\(count)")
            DetailView(count: $count)
        }
    }
}
\`\`\`

In this example, the \`DetailView\` displays the value of \`count\` from the \`ContentView\`, and any changes made to \`count\` in \`DetailView\` will be reflected in \`ContentView\`.

## @ObservedObject and @EnvironmentObject: Managing External State

The \`@ObservedObject\` and \`@EnvironmentObject\` property wrappers are used to manage external state within SwiftUI views. They allow you to observe changes to an object and react accordingly. Here's a brief overview:

- \`@ObservedObject\`: Used to observe changes to an instance of an \`ObservableObject\` class or struct within a view.
- \`@EnvironmentObject\`: Similar to \`@ObservedObject\`, but allows you to inject an object into the environment of a view hierarchy, making it accessible to all child views.

## Conclusion

SwiftUI's built-in property wrappers are powerful tools for managing state and data flow within your app. By leveraging \`@State\`, \`@Binding\`, \`@ObservedObject\`, and \`@EnvironmentObject\`, you can create dynamic, responsive user interfaces with minimal effort. Experiment with these property wrappers in your own projects to unlock their full potential and streamline your SwiftUI development workflow. Happy coding!
`,hw=`---
date: 2024-11-22 14:32
description: Simple way to implement independent language settings in SwiftUI.
tags: ios, swiftui
image: /images/blog/swiftui-independent-language-settings.webp
---
# Independent Language Settings in SwiftUI (Without Changing iPhone System Language)

Many iOS apps rely on the device's system language.\\
However, sometimes users want to choose a **different language inside
the app** without changing their entire iPhone language.

For example:

-   iPhone language: English
-   App language: Arabic

In this article, I will show a **simple way to implement independent
language settings in SwiftUI** using a \`LanguageManager\`.

The idea is:

1.  Store the selected language in \`UserDefaults\`
2.  Manage the language using a centralized manager
3.  Inject the manager into the SwiftUI environment
4.  Update \`Locale\` and \`LayoutDirection\` dynamically

------------------------------------------------------------------------

# 1. Inject the Language Manager into the App Environment

First, create the manager and inject it into the environment so it can
be accessed anywhere in the app.

\`\`\` swift
@Bindable private var languageManager = LanguageManager()

var body: some Scene {
    WindowGroup {
        MainView()
            .environment(languageManager)
            .environment(\\.locale, languageManager.locale)
            .environment(\\.layoutDirection, languageManager.layoutDirection)
    }
}
\`\`\`

Now every view can access the language manager using:

\`\`\` swift
@Environment(LanguageManager.self) private var languageManager
\`\`\`

------------------------------------------------------------------------

# 2. Create the LanguageManager

The \`LanguageManager\` is responsible for:

-   storing the current language
-   updating \`Locale\`
-   updating \`LayoutDirection\` (important for RTL languages like Arabic)

\`\`\` swift
@MainActor
@Observable
final class LanguageManager {

    var locale: Locale
    var layoutDirection: LayoutDirection

    private(set) var currentLanguage: LanguageType {
        get { GetCurrentLanguage.value }
        set {
            GetCurrentLanguage.value = newValue
            updateState(for: newValue)
        }
    }

    init() {
        let localeString = GetCurrentLanguage.value.rawValue
        locale = Locale(identifier: localeString)
        layoutDirection = LanguageType(rawValue: localeString) == .arabic
            ? .rightToLeft
            : .leftToRight
    }

    func setLanguage(_ language: LanguageType) {
        guard currentLanguage != language else { return }
        currentLanguage = language
    }

    private func updateState(for language: LanguageType) {
        locale = Locale(identifier: language.rawValue)
        layoutDirection = language == .arabic
            ? .rightToLeft
            : .leftToRight
    }
}
\`\`\`

Key points:

-   \`@Observable\` allows SwiftUI to automatically update views
-   \`Locale\` controls localization
-   \`LayoutDirection\` ensures proper RTL support

------------------------------------------------------------------------

# 3. Persist Language Using UserDefaults

Next, we store the selected language so it persists between app
launches.

\`\`\` swift
struct GetCurrentLanguage {
    private init() {}

    static var value: LanguageType {
        get {
            let localeString = UserDefaults.standard.string(forKey: "AppLanguage") ?? "en"
            return LanguageType(rawValue: localeString) ?? .english
        }
        set {
            UserDefaults.standard.set(newValue.rawValue, forKey: "AppLanguage")
        }
    }
}
\`\`\`

This ensures that when the app restarts, it remembers the user's
language preference.

------------------------------------------------------------------------

# 4. Define Supported Languages

Create an enum to represent the supported languages.

\`\`\` swift
enum LanguageType: String {
    case english = "en"
    case arabic = "ar"
}
\`\`\`

You can easily add more languages later.

Example:

\`\`\` swift
case indonesian = "id"
case french = "fr"
\`\`\`

------------------------------------------------------------------------

# 5. Access the Language Manager in Any View

Now any view can access and change the language.

\`\`\` swift
@Environment(LanguageManager.self) private var languageManager
\`\`\`

Example usage:

\`\`\` swift
Button("Switch to Arabic") {
    languageManager.setLanguage(.arabic)
}
\`\`\`

When the language changes:

-   \`Locale\` updates
-   \`LayoutDirection\` updates
-   SwiftUI views automatically refresh

------------------------------------------------------------------------

# 6. Supporting Right-to-Left Languages

Languages like Arabic require **RTL layout direction**.

This is why the manager also controls:

\`\`\` swift
LayoutDirection.rightToLeft
\`\`\`

Without this, the UI layout would remain left-to-right and look
incorrect.

------------------------------------------------------------------------

# Why This Approach Works Well

Advantages of this pattern:

✅ Users can change language inside the app\\
✅ No need to change iPhone system language\\
✅ Works naturally with SwiftUI\\
✅ Supports RTL languages\\
✅ Centralized language management

------------------------------------------------------------------------

# Final Thoughts

Handling localization in SwiftUI becomes much easier when using a
**dedicated language manager**.\\
This pattern keeps your code clean and allows the app to support
**dynamic language switching**.

If you're building international apps, this approach gives you **full
control over localization behavior** while keeping SwiftUI reactive and
simple.
`;function gw(t){const i=t.match(/^---\r?\n([\s\S]*?)\r?\n---/);if(!i)return{meta:{},content:t};const r={};for(const l of i[1].split(`
`)){const o=l.indexOf(":");if(o===-1)continue;const u=l.slice(0,o).trim(),c=l.slice(o+1).trim();u&&(r[u]=c)}return{meta:r,content:t.slice(i[0].length).trim()}}const yw=Object.assign({"../blog/how-to-create-tagview-similar-to-flexboxs-flex-wrap-property-in-swift.md":dw,"../blog/property-wrappers-in-swift.md":fw,"../blog/swift-array-a-powerful-data-structure.md":pw,"../blog/swiftui's-built-in-property-wrapper.md":mw,"../blog/swiftui-independent-language-settings.md":hw});function Ig(t,i){const{meta:r,content:l}=gw(i),o=l.match(/^#\s+(.+)/m),u=o?o[1]:t;return{slug:t,title:u,date:r.date?r.date.split(" ")[0]:"",tags:r.tags?r.tags.split(",").map(c=>c.trim()):[],content:l,image:r.image||void 0,description:r.description||void 0}}const jb=[],Tb=new Map;for(const[t,i]of Object.entries(yw)){const r=t.split("/").pop();if(r.endsWith(".id.md")){const l=r.replace(".id.md","");Tb.set(l,Ig(l,i))}else jb.push(Ig(r.replace(".md",""),i))}const sd=jb.sort((t,i)=>t.date<i.date?1:t.date>i.date?-1:0);function Rd(t){return t==="en"?sd:sd.map(i=>Tb.get(i.slug)??{...i,isFallback:!0})}function bw(t,i){return Rd(i).find(r=>r.slug===t)}function Ug(){const{locale:t,t:i,path:r}=wt(),l=Rd(t),o=l.slice(0,3),u=[{to:"/dsa",emoji:"🧮",title:i.home.dsaTitle,description:i.home.dsaDescription,count:Zs.length,unit:i.home.dsaUnit},{to:"/patterns",emoji:"🧩",title:i.home.patternsTitle,description:i.home.patternsDescription,count:Md.length,unit:i.home.patternsUnit},{to:"/oop",emoji:"🏗️",title:i.home.oopTitle,description:i.home.oopDescription,count:zd.length,unit:i.home.oopUnit},{to:"/articles",emoji:"📝",title:i.home.articlesTitle,description:i.home.articlesDescription,count:l.length,unit:i.home.articlesUnit}];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-12 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:Xe}),b.jsx("meta",{name:"description",content:i.site.description}),b.jsx("meta",{property:"og:title",content:Xe}),b.jsx("meta",{property:"og:description",content:i.site.description}),b.jsx("meta",{property:"og:type",content:"website"}),b.jsx("meta",{name:"twitter:card",content:"summary"}),b.jsx("meta",{name:"twitter:title",content:Xe}),b.jsx("meta",{name:"twitter:description",content:i.site.description})]}),b.jsxs("section",{className:"text-center space-y-3",children:[b.jsx("h1",{className:"text-3xl font-bold",children:Xe}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:i.home.hero})]}),b.jsx("section",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:u.map(c=>b.jsx(Ze,{to:r(c.to),className:"group",children:b.jsxs("div",{className:"h-full bg-cardBackground border border-cardBorder rounded-xl p-4 hover:border-accent transition-colors space-y-2",children:[b.jsxs("div",{className:"flex items-center justify-between",children:[b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx("span",{className:"text-xl",children:c.emoji}),b.jsx("span",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:c.title})]}),b.jsxs("span",{className:"text-xs px-2 py-0.5 rounded-full border bg-accent/10 text-accent border-accent/30 whitespace-nowrap",children:[c.count," ",c.unit]})]}),b.jsx("p",{className:"text-textSecondary text-sm leading-relaxed",children:c.description})]})},c.to))}),o.length>0&&b.jsxs("section",{children:[b.jsxs("div",{className:"flex items-baseline justify-between mb-4",children:[b.jsx("h2",{className:"text-xl font-semibold",children:i.home.latestArticles}),b.jsx(Ze,{to:r("/articles"),className:"text-sm text-textTertiary hover:text-accent transition-colors",children:i.home.viewAll})]}),b.jsx("ul",{className:"space-y-3",children:o.map(c=>b.jsx("li",{children:b.jsx(Ze,{to:r(`/articles/${c.slug}`),className:"group block",children:b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-lg p-4 hover:border-accent transition-colors",children:[b.jsx("h3",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:c.title}),c.description&&b.jsx("p",{className:"text-textSecondary text-sm mt-1 line-clamp-2",children:c.description}),c.date&&b.jsx("p",{className:"text-textTertiary text-xs mt-2",children:c.date})]})})},c.slug))})]}),b.jsxs("section",{className:"flex items-center gap-4 bg-cardBackground border border-cardBorder rounded-xl p-4",children:[b.jsx("div",{"aria-hidden":"true",className:"h-12 w-12 shrink-0 rounded-full bg-accent-gradient text-white font-bold flex items-center justify-center",children:"AS"}),b.jsxs("div",{className:"space-y-1",children:[b.jsx("h2",{className:"font-semibold",children:i.home.authorTitle}),b.jsx("p",{className:"text-textSecondary text-sm leading-relaxed",children:i.home.authorBody}),b.jsx(Ze,{to:r("/about"),className:"inline-block text-sm text-accent hover:underline",children:i.home.authorLink})]})]})]})}const Vs={en:"en-US",id:"id-ID"},Pg={apple:"iOS",android:"Android",web:"Web"},vw={apple:b.jsx("path",{d:"M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z",fill:"currentColor"}),android:b.jsx("path",{d:"M17.523 15.341a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11.046 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.405-6.02 1.997-3.459a.416.416 0 0 0-.72-.416l-2.022 3.503A11.332 11.332 0 0 0 12 7.851a11.33 11.33 0 0 0-5.137 1.099L4.841 5.447a.416.416 0 0 0-.72.416l1.997 3.459C2.689 11.187.343 14.659 0 18.761h24c-.344-4.102-2.689-7.574-6.118-9.44",fill:"currentColor"}),web:b.jsxs("g",{fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[b.jsx("circle",{cx:"12",cy:"12",r:"10"}),b.jsx("path",{d:"M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"})]})};function od(t){const[i,r]=t.split("-").map(Number);return{year:i,month:r}}function qg(t,i){const{year:r,month:l}=od(t);return new Intl.DateTimeFormat(Vs[i],{month:"short",year:"numeric",timeZone:"UTC"}).format(Date.UTC(r,l-1,1))}function xw(t,i,r){const l=od(t),o=new Date,u=i?od(i):{year:o.getFullYear(),month:o.getMonth()+1},c=Math.max(1,u.year*12+u.month-(l.year*12+l.month)+1),p=Math.floor(c/12),m=c%12,h=(g,y)=>new Intl.NumberFormat(Vs[r],{style:"unit",unit:y,unitDisplay:"long"}).format(g);return[p>0&&h(p,"year"),m>0&&h(m,"month")].filter(Boolean).join(" ")}function Sw(t){return String.fromCodePoint(...[...t.toUpperCase()].map(i=>127397+i.charCodeAt(0)))}function kw({experience:t,isLast:i}){const{locale:r,t:l}=wt(),{role:o,company:u,companyUrl:c,logo:p,type:m,start:h,end:g,mode:y,countries:S,platforms:x}=t,A=new Intl.DisplayNames([Vs[r]],{type:"region"}),N=new Intl.ListFormat(Vs[r],{style:"long",type:"conjunction"}).format(S.map(P=>A.of(P)??P)),D=S.map(Sw).join(" "),E=m==="freelance"?`${l.about.clientsFrom} ${N}`:N;return b.jsxs("li",{className:"relative flex gap-4 pb-8 last:pb-0",children:[!i&&b.jsx("span",{"aria-hidden":"true",className:"absolute left-6 top-14 bottom-2 w-px bg-cardBorder"}),b.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:"shrink-0",tabIndex:-1,"aria-hidden":"true",children:b.jsx("img",{src:p,alt:"",width:48,height:48,loading:"lazy",className:"h-12 w-12 rounded-lg border border-cardBorder bg-white object-cover"})}),b.jsxs("div",{className:"min-w-0 flex-1 space-y-0.5",children:[b.jsxs("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-1",children:[b.jsx("h3",{className:"font-semibold text-textPrimary",children:o}),x&&b.jsx("span",{className:"flex items-center gap-1.5 text-textTertiary",children:x.map(P=>b.jsxs("svg",{role:"img","aria-label":Pg[P],width:"13",height:"13",viewBox:"0 0 24 24",children:[b.jsx("title",{children:Pg[P]}),vw[P]]},P))}),!g&&b.jsx("span",{className:"text-[11px] px-2 py-px rounded-full border bg-accent/10 text-accent border-accent/30",children:l.about.current})]}),b.jsxs("p",{className:"text-sm",children:[b.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:"text-textPrimary hover:text-accent transition-colors",children:u}),b.jsxs("span",{className:"text-textSecondary",children:[" · ",l.about.employmentType[m]]})]}),b.jsxs("p",{className:"text-sm text-textSecondary",children:[qg(h,r)," – ",g?qg(g,r):l.about.present,b.jsxs("span",{className:"text-textTertiary",suppressHydrationWarning:!0,children:[" · ",xw(h,g,r)]})]}),b.jsxs("p",{className:"text-sm text-textSecondary",children:[b.jsx("span",{"aria-hidden":"true",children:D})," ",E," · ",l.about.workMode[y]]})]})]})}const ww="/assets/alfagift_logo-BfXyxuzS.jpeg",Aw="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wgARCADIAMgDASIAAhEBAxEB/8QAHQABAAMAAgMBAAAAAAAAAAAAAAYHCAQJAQMFAv/EABgBAQEBAQEAAAAAAAAAAAAAAAABAgME/9oADAMBAAIQAxAAAAHRo8vUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABB5xibU1FN8/6AAzQAAAAAAAABxiEVXZ/H3KO19gLftgc9AAAAAAAAAKxmFbalrfPoC7zr/wCxfBOhOmb75HXTtrFsUY0AAAAAAAKVr7Psh196n7GLiesJ1K+/OwdA+PPHpDOByPl2WX+zNAAAAAA8Q2Zqhcw9gUpM8Tbz9i/7M6/tTsv43rhfLfunYBAAAAAAAD5P08Q6kW1xAtH6jr37CMNFyXzX1k5oZoAAAAAAAFL0Tt5uVX5tNFEULvFUZkxmhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//EACUQAAEEAgEEAgMBAAAAAAAAAAQCAwUGAQcAEBUWQBMUETBwJv/aAAgBAQABBQL+Q3GxJrUJS5dycrfr7HmHpqS06b8sN61rLdextiIaEgdPm/DPeqSS2GPVR3DF7ID+5T6Mb9C2erPZ8gmMnCtZPUNLANOKGfHmAyB+5CcaJaI9Kclm4OMdJXSqvXNVrMxGVCIh3rQH2+xQAldbo5Ksy8nSKqirRfo4z5PaAgnJ2x9Nqi4Hty5AhYOs6X25nh1yho0rGwK/niFYcR+27bCFhxdY2GNagUqwtPTYkqiWtWtqX3cjpc1C4g6VTGKwF+3OPzjwyD54ZB8bQlpHNjXTsQlNqrtpk5W5MxNj4SS0GPECuShnpW60M1aLFGOtk3DV5qAhPkcbICJwaHj/AFJ/pSsoPDAWCcKtcxQ6emsx/LeF2+z1STesVdHHbFY9Fa0tov1xVZj9Y0v66OmzCWCrfr6F7LWfS2O1NyI0RSZcOQxZpzHPKJzktPW4tjwOw5chpIk9P8g//8QAGxEBAAICAwAAAAAAAAAAAAAAAQAwEVAQMUD/2gAIAQMBAT8B1jC0tIPoWdVrCNeOMa7/xAAfEQABBAIDAQEAAAAAAAAAAAABAAIRMCExEEFQEjL/2gAIAQIBAT8B8xolHdgwU/dYWE7KIimJRxxoImVipo7X6rAlOPSZtGoOjj6jzv/EAEEQAAECAwMEDAsJAQAAAAAAAAECAwAEEQUSIRMiMYEQFCNAQUJDUVJhYnEkMjWRk6GxwcLR4RUwMzQ2cIKU4pL/2gAIAQEABj8C/aF2Zwy6sxlPOqJObeXffUCHDSmINN8NPAEWcLyJY8C6Gilef2ROStcWXr2pQ+h3uxY8oq7Nz+apY5Jrjq90WUWEXGpZeQSBwAj/ADEzLE4PM11g/U72cfeVcabSVKUeAQ/bk0kpmJ38JB5JjijXpidwzmrro1HH1VizXK0BdyZ/lm+/ezNho/LN0mJ4jo8VvXFwzDKSnC7fGETUmh9pxT7Sm7qVg6RCHE4LbVUd8NuiZZAWkKoViPzTPpBByTqHKabiq7yem3BeuDNQNK1cAh6cmN1tmdXePaeVoHcn3Rty23VhbmdkEHO/kYQ7KSKGnkeK5iVDWYtFilAl9VO6tRDFqz8iwShJSslOcpQNPOYVtaVS0Xl0bl2Ro5hFxWdNvUU8sc/Nq3keNZ1kq1OTH+fbDtpTbS0SskSzJtOppVXGdp7NlxY5ZpDnw/DDcmXDtZtZcS3wVMJtWcR4U4NxQeTTz952Fy0zPoaeR4yaHCPKTf8Ayr5QFDQRX75yVkHkv2goXaoNQ11nr6oEo7NNsTgcUpYeVdv1OnHTAUkhSTiCNmaU2bzTNGUnu0+usC0pxHgbR3NCuUV8hsvNzDAmnHtyYZpVSnDopCVLSly0FjdHebsjq++oY8lSvoxHkqV9GIShACUpFABwbG0ZRfh7ycSOSTz98BvFMo3nPOdXN3mLJsOz7rcs06lt+7oFcLuquOw4+8sNtNi8pR4BH2xOIKDS7KMK5JHSPaV9N5l9VFzC81lrpH5RcBL83MrqpauDrPVG0ZM3V3TuvCV08aL5JyyVVqdNYYmE+K6gLGsRXTZEqvDmmXR8KfWe7ebs5NLuMtip6+qC+sElZuMspxujgAi+6AZ94VdV0eyNi0maUAeKgOo4j2xIWTLKU2EN3ZyYHEQCQEJ7Sh5hCGWUBtpAupSnQBvJS1kJSkVJPBGSYJFnsHcx0z0oRbE6jdVDwdtXFHS2ZrI43AlCzzqAx+WqJZKhR5/dnNej1U3m3Z9lyq3JdwXn3EqAr2Yaem7Edm2UGuRyiU3u+P0s9/ZRH6We/tJhTclYW0irDKF1K1Du0RfVZrizWpqtOPrgiYsx6zykD8RSSD3U/aH/xAAoEAEAAQIFAwUAAwEAAAAAAAABEQAhMUFRYXEQQJGBobHB8DBw4dH/2gAIAQEAAT8h/qEfqvbNwY0MXjerFLNSbKCxMD69vhXHwP2fNnAqZpBO1h79vKPQ4iP02bu1GtS1JT91q0RHGpo9u2S+4cwCVqPWuZD38XkqyZcAhoTNAuIPbDtVyrQZ9aS7FLLlCKzKJoigZAymtW4MmyDNHrEyRJOtfhfuuKCEPHZLcsMcbHusVEZBYS4BNDL7ULVk7wt513Q81LMm5KENxcFqF7G9/wABKnN7MUgNYDzS9hC3Kw681KYyzIYHaT5Xsh+8RPr7qRiMjfDWwtp65gmcxQj/AJCBAvt861Zzt3dc2x4OXo3i4V8E5FIAMuRUlHjCSGOH+ZRHhvumGzy3OVKVKQLoQa2o/YyUianUS8Bc/wDZS87bix/PvNtaCOg2btoWDpZvOUVKGVHPNyHv4j+UmuCQ0p0AASLD4AYB0JM5ndfky86ThM0eWh+MXKg5T/CWT5N3D0ZH1ewYtDV5j3fEMs7QjV2d8UlPquzF/wBo+omGatAH/Csw2o32J6xwAUvnybzCzLvNe3a8CfNKD3qHHdvQNOzXDBmayGqtqH/zOjyn5WoO3YiOTaGerwdPTsNfTCsDxLV0mgL6jpRaJjQLAOydCx+AGKtTmlMDKWfGhy1n4oGLn3ctr526KOEu2hPC1FhGb0mz0g89nJRCYutelrS623qVeaDMwFLacTOhQDD9YV+V+qfaT1ZMAfRq/vXcnnNMeWs9pJNtw7SOsVH9E//aAAwDAQACAAMAAAAQ/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8Ay9//AP8A/wD/AP8A/wD/AOymf/8A/wD/AP8A/wD/AP8A3Ohf/wD/AP8A/wD/AP8ApR+e5Pf/AP8A/wD/APM8hxCE/wD/AP8A/wD/AP8AzjuF/wD/AP8A/wD/AP8A/QRi0/8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP/EAB0RAQADAQACAwAAAAAAAAAAAAEAESEwMVAQQVH/2gAIAQMBAT8Q9YqIrOiWMec2FszcR4rXmG78VbkCipt8qMI5lw40QfbPGBnJC3Kf2IfPrv/EAB0RAQACAgIDAAAAAAAAAAAAAAEAETAxIUEQUFH/2gAIAQIBAT8Q9ZYhpGRUEFWxjuINMABhjeESollXgaViK2VS3AKairuW8tQ5MD7FvDfnS14HzxiQUEs+Q6CPrf/EACcQAQACAgEEAgEEAwAAAAAAAAERIQAxQUBRYXEQgZEwcKHwscHR/9oACAEBAAE/EP2hJSdGw2TkI94hsYL4NZXSEgQADs6dQKsBtcnnCLpO5BwefIyuLktig9Tvt6e1iyGzezO2JpZwIawNHI82JXb3OW0XO2YfmfXTObiq3I9A4akSe5k+waaWoTIrFqPKr88X6MFptHgS/WGulK+qCxFPcxUxpzi6smWqS0RERxl9mEBEAmpnxE4nizhCUPwmEMbTAwJo38MHitGFnmJkxMP46KM8+0GDLVihgl0OPw2hnWGmaoKsERxQNyozJIoireTYZC6bBnDFZAN6XLmJxxCscUrsId6Swn2YBQSPdkwKbaFbZanL0JJLB9eIeWhIHQx0hoBe4dkX2SWOKnUDULCNiGiBAQcCD4P4Eqdj/wBD95MicEJj7sEJ1MIlOwI6NdTpntY2AEYCOj5SAK5MJprTZid2gRVy8iU3mEkgIw6QT9YHaAJVAyjcEo3AIxId2zaGBXIUNyIUsgQSxIhSJcnySxEskaMeSqmyHnPOPsrtHYL4DYDkD4dFFqGSlhaYQ3jDR2YLza8BSF21DBX6o/SwTEjvEp/resD/AK38YP0wgqAFAAAePg38rnEGXByHYTWMFrKB7Zp2qkOwQNEIEpG47tA24BMi7yE8fYyU+jIahJvHgCHleTgI6Lm+0SPQWSiegZGNhgpibcHiggADRiVWr5DndegZNAMmKBwE0jbBKvORVVeyf4yGeKO/8y2u5WEhHRBpa3NQPKAOVyfCUMqBjYsqEoYKA8bQxyfsBHcsgyD6ZkS4vRmVSmV9WImewcQvX6AgHYDog40FNShQAKrqM2TsHZ8mJC7OEMoj3sk1PG+q5DAQfChiLRBQeknlZzHpEAivZFjud3RxA3GkZdjguQ1B3nd/CY4ZgoRpcMsEAEB8Sb14oLPl8swcXeLU44wjMl1bl3eJO4JhSLuqbFEdGk5DtkGQZDIdsiP2I//Z",jw="/assets/kalbe_ehealth_logo-KSDZnyLX.jpeg",Tw="/assets/kumparan_logo-Dkhvg5iz.jpeg",Cw="/assets/suitmedia_logo-BbJgy5TO.jpeg",Ew="/assets/upwork_logo-DLPgHG6M.jpeg",Ow="/assets/color-stash-D0cZ4-qX.webp",Dw="/assets/gym-timer-B9fXGEKJ.webp",Nw="/assets/lumen-drift-GA23CDKf.webp",_w="/assets/lumiclean-DHd0tAad.webp",Lw="/assets/math-quiz-Bed0ovRV.webp",Mw="/assets/ratio-simplifier-DFBZ4bG7.webp",Hg=[{role:"Software Engineer",company:"Azyanna",companyUrl:"https://azyanna.com/",logo:Aw,type:"fullTime",start:"2025-03",mode:"remote",countries:["SA"],platforms:["apple","android","web"]},{role:"Software Engineer, iOS",company:"Upwork",companyUrl:"https://www.upwork.com/freelancers/~01ce2a8efb8a027bd1",logo:Ew,type:"freelance",start:"2024-05",mode:"remote",countries:["US","NL","SA","TR"],platforms:["apple"]},{role:"Software Engineer, iOS",company:"Alfagift",companyUrl:"https://www.gli.id/",logo:ww,type:"fullTime",start:"2023-02",end:"2025-03",mode:"onSite",countries:["ID"],platforms:["apple"]},{role:"iOS Engineer Intern",company:"kumparan",companyUrl:"https://kumparan.com/",logo:Tw,type:"internship",start:"2022-08",end:"2023-01",mode:"remote",countries:["ID"],platforms:["apple"]},{role:"Mobile Developer Intern",company:"Suitmedia Digital Agency",companyUrl:"https://suitmedia.com/",logo:Cw,type:"internship",start:"2022-02",end:"2022-07",mode:"remote",countries:["ID"]},{role:"iOS Engineer Intern",company:"Kalbe E-Health",companyUrl:"https://www.linkedin.com/company/kalbe-ehealth",logo:jw,type:"internship",start:"2021-08",end:"2022-02",mode:"remote",countries:["ID"],platforms:["apple"]}],zw=[{name:"Lumen Drift: Survive the Dark",subtitle:"Hold back the dark",icon:Nw,href:"/apps/lumen-drift"},{name:"LumiClean: Photo Cleaner",subtitle:"Remove Duplicates & Free Space",icon:_w,href:"https://lumiclean.agustiyan.dev"},{name:"Gym Timer: Workout Interval",subtitle:"HIIT, Strength & Cardio Timer",icon:Dw,href:"/apps/gym-timer"},{name:"Math Quiz: Brain Workout",subtitle:"Timed Math Challenges & Quiz",icon:Lw,href:"https://apps.apple.com/us/app/math-quiz-brain-workout/id6753910479"},{name:"Ratio Simplifier",subtitle:"GCD Calculator & Simplifier",icon:Mw,href:"https://apps.apple.com/us/app/ratio-simplifier/id6711354787"},{name:"Color Stash",subtitle:"Organize Your Favorite Colors",icon:Ow,href:"https://apps.apple.com/us/app/color-stash/id6738319788"}],Rw="/assets/agus-BTUfT-if.jpg",Fg="Agustiyansyah Syam";function Bw({app:t}){const{path:i}=wt(),r=t.href.startsWith("http"),l=b.jsxs("div",{className:"h-full flex items-center gap-3 bg-cardBackground border border-cardBorder rounded-xl p-3 hover:border-accent transition-colors",children:[b.jsx("img",{src:t.icon,alt:"",width:48,height:48,loading:"lazy",className:"h-12 w-12 rounded-xl border border-cardBorder shrink-0"}),b.jsxs("div",{className:"min-w-0",children:[b.jsx("h3",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:t.name}),b.jsx("p",{className:"text-textSecondary text-sm",children:t.subtitle})]})]});return r?b.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"group block",children:l}):b.jsx(Ze,{to:i(t.href),className:"group block",children:l})}function Iw(){const{t,path:i}=wt(),r=`${t.about.title} · ${Xe}`;return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-12 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:r}),b.jsx("meta",{name:"description",content:t.about.metaDescription}),b.jsx("meta",{property:"og:title",content:r}),b.jsx("meta",{property:"og:description",content:t.about.metaDescription}),b.jsx("meta",{property:"og:type",content:"profile"}),b.jsx("meta",{name:"twitter:card",content:"summary"}),b.jsx("meta",{name:"twitter:title",content:r}),b.jsx("meta",{name:"twitter:description",content:t.about.metaDescription})]}),b.jsxs("section",{className:"flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left",children:[b.jsx("img",{src:Rw,alt:Fg,width:80,height:80,className:"h-20 w-20 shrink-0 rounded-full object-cover border border-cardBorder"}),b.jsxs("div",{className:"space-y-3",children:[b.jsxs("div",{children:[b.jsx("h1",{className:"text-3xl font-bold",children:Fg}),b.jsx("p",{className:"text-textTertiary",children:t.about.role})]}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:t.about.intro}),b.jsx(Ab,{size:20,className:"justify-center sm:justify-start pt-1"})]})]}),b.jsxs("section",{children:[b.jsx("h2",{className:"text-xl font-semibold mb-6",children:t.about.experience}),b.jsx("ol",{children:Hg.map((l,o)=>b.jsx(kw,{experience:l,isLast:o===Hg.length-1},`${l.company}-${l.start}`))})]}),b.jsxs("section",{children:[b.jsx("h2",{className:"text-xl font-semibold mb-1",children:t.about.personalApps}),b.jsx("p",{className:"text-textSecondary text-sm mb-4",children:t.about.personalAppsIntro}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:zw.map(l=>b.jsx(Bw,{app:l},l.name))})]}),b.jsxs("section",{className:"bg-cardBackground border border-cardBorder rounded-xl p-5 text-center space-y-2",children:[b.jsx("p",{className:"text-textSecondary",children:t.about.hubPitch}),b.jsx(Ze,{to:i("/"),className:"inline-block text-accent hover:underline",children:t.about.hubLink})]})]})}function Vg(t){const i=[],r=String(t||"");let l=r.indexOf(","),o=0,u=!1;for(;!u;){l===-1&&(l=r.length,u=!0);const c=r.slice(o,l).trim();(c||!u)&&i.push(c),o=l+1,l=r.indexOf(",",o)}return i}function Uw(t,i){const r={};return(t[t.length-1]===""?[...t,""]:t).join((r.padRight?" ":"")+","+(r.padLeft===!1?"":" ")).trim()}const Pw=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,qw=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Hw={};function Gg(t,i){return(Hw.jsx?qw:Pw).test(t)}const Fw=/[ \t\n\f\r]/g;function Vw(t){return typeof t=="object"?t.type==="text"?Yg(t.value):!1:Yg(t)}function Yg(t){return t.replace(Fw,"")===""}class ol{constructor(i,r,l){this.normal=r,this.property=i,l&&(this.space=l)}}ol.prototype.normal={};ol.prototype.property={};ol.prototype.space=void 0;function Cb(t,i){const r={},l={};for(const o of t)Object.assign(r,o.property),Object.assign(l,o.normal);return new ol(r,l,i)}function al(t){return t.toLowerCase()}class Ut{constructor(i,r){this.attribute=r,this.property=i}}Ut.prototype.attribute="";Ut.prototype.booleanish=!1;Ut.prototype.boolean=!1;Ut.prototype.commaOrSpaceSeparated=!1;Ut.prototype.commaSeparated=!1;Ut.prototype.defined=!1;Ut.prototype.mustUseProperty=!1;Ut.prototype.number=!1;Ut.prototype.overloadedBoolean=!1;Ut.prototype.property="";Ut.prototype.spaceSeparated=!1;Ut.prototype.space=void 0;let Gw=0;const Se=Va(),st=Va(),ud=Va(),W=Va(),Ye=Va(),qi=Va(),Kt=Va();function Va(){return 2**++Gw}const cd=Object.freeze(Object.defineProperty({__proto__:null,boolean:Se,booleanish:st,commaOrSpaceSeparated:Kt,commaSeparated:qi,number:W,overloadedBoolean:ud,spaceSeparated:Ye},Symbol.toStringTag,{value:"Module"})),Mc=Object.keys(cd);class Bd extends Ut{constructor(i,r,l,o){let u=-1;if(super(i,r),Qg(this,"space",o),typeof l=="number")for(;++u<Mc.length;){const c=Mc[u];Qg(this,Mc[u],(l&cd[c])===cd[c])}}}Bd.prototype.defined=!0;function Qg(t,i,r){r&&(t[i]=r)}function Qi(t){const i={},r={};for(const[l,o]of Object.entries(t.properties)){const u=new Bd(l,t.transform(t.attributes||{},l),o,t.space);t.mustUseProperty&&t.mustUseProperty.includes(l)&&(u.mustUseProperty=!0),i[l]=u,r[al(l)]=l,r[al(u.attribute)]=l}return new ol(i,r,t.space)}const Eb=Qi({properties:{ariaActiveDescendant:null,ariaAtomic:st,ariaAutoComplete:null,ariaBusy:st,ariaChecked:st,ariaColCount:W,ariaColIndex:W,ariaColSpan:W,ariaControls:Ye,ariaCurrent:null,ariaDescribedBy:Ye,ariaDetails:null,ariaDisabled:st,ariaDropEffect:Ye,ariaErrorMessage:null,ariaExpanded:st,ariaFlowTo:Ye,ariaGrabbed:st,ariaHasPopup:null,ariaHidden:st,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:Ye,ariaLevel:W,ariaLive:null,ariaModal:st,ariaMultiLine:st,ariaMultiSelectable:st,ariaOrientation:null,ariaOwns:Ye,ariaPlaceholder:null,ariaPosInSet:W,ariaPressed:st,ariaReadOnly:st,ariaRelevant:null,ariaRequired:st,ariaRoleDescription:Ye,ariaRowCount:W,ariaRowIndex:W,ariaRowSpan:W,ariaSelected:st,ariaSetSize:W,ariaSort:null,ariaValueMax:W,ariaValueMin:W,ariaValueNow:W,ariaValueText:null,role:null},transform(t,i){return i==="role"?i:"aria-"+i.slice(4).toLowerCase()}});function Ob(t,i){return i in t?t[i]:i}function Db(t,i){return Ob(t,i.toLowerCase())}const Yw=Qi({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:qi,acceptCharset:Ye,accessKey:Ye,action:null,allow:null,allowFullScreen:Se,allowPaymentRequest:Se,allowUserMedia:Se,alt:null,as:null,async:Se,autoCapitalize:null,autoComplete:Ye,autoFocus:Se,autoPlay:Se,blocking:Ye,capture:null,charSet:null,checked:Se,cite:null,className:Ye,cols:W,colSpan:null,content:null,contentEditable:st,controls:Se,controlsList:Ye,coords:W|qi,crossOrigin:null,data:null,dateTime:null,decoding:null,default:Se,defer:Se,dir:null,dirName:null,disabled:Se,download:ud,draggable:st,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:Se,formTarget:null,headers:Ye,height:W,hidden:ud,high:W,href:null,hrefLang:null,htmlFor:Ye,httpEquiv:Ye,id:null,imageSizes:null,imageSrcSet:null,inert:Se,inputMode:null,integrity:null,is:null,isMap:Se,itemId:null,itemProp:Ye,itemRef:Ye,itemScope:Se,itemType:Ye,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:Se,low:W,manifest:null,max:null,maxLength:W,media:null,method:null,min:null,minLength:W,multiple:Se,muted:Se,name:null,nonce:null,noModule:Se,noValidate:Se,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:Se,optimum:W,pattern:null,ping:Ye,placeholder:null,playsInline:Se,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:Se,referrerPolicy:null,rel:Ye,required:Se,reversed:Se,rows:W,rowSpan:W,sandbox:Ye,scope:null,scoped:Se,seamless:Se,selected:Se,shadowRootClonable:Se,shadowRootDelegatesFocus:Se,shadowRootMode:null,shape:null,size:W,sizes:null,slot:null,span:W,spellCheck:st,src:null,srcDoc:null,srcLang:null,srcSet:null,start:W,step:null,style:null,tabIndex:W,target:null,title:null,translate:null,type:null,typeMustMatch:Se,useMap:null,value:st,width:W,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:Ye,axis:null,background:null,bgColor:null,border:W,borderColor:null,bottomMargin:W,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:Se,declare:Se,event:null,face:null,frame:null,frameBorder:null,hSpace:W,leftMargin:W,link:null,longDesc:null,lowSrc:null,marginHeight:W,marginWidth:W,noResize:Se,noHref:Se,noShade:Se,noWrap:Se,object:null,profile:null,prompt:null,rev:null,rightMargin:W,rules:null,scheme:null,scrolling:st,standby:null,summary:null,text:null,topMargin:W,valueType:null,version:null,vAlign:null,vLink:null,vSpace:W,allowTransparency:null,autoCorrect:null,autoSave:null,disablePictureInPicture:Se,disableRemotePlayback:Se,prefix:null,property:null,results:W,security:null,unselectable:null},space:"html",transform:Db}),Qw=Qi({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Kt,accentHeight:W,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:W,amplitude:W,arabicForm:null,ascent:W,attributeName:null,attributeType:null,azimuth:W,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:W,by:null,calcMode:null,capHeight:W,className:Ye,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:W,diffuseConstant:W,direction:null,display:null,dur:null,divisor:W,dominantBaseline:null,download:Se,dx:null,dy:null,edgeMode:null,editable:null,elevation:W,enableBackground:null,end:null,event:null,exponent:W,externalResourcesRequired:null,fill:null,fillOpacity:W,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:qi,g2:qi,glyphName:qi,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:W,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:W,horizOriginX:W,horizOriginY:W,id:null,ideographic:W,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:W,k:W,k1:W,k2:W,k3:W,k4:W,kernelMatrix:Kt,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:W,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:W,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:W,overlineThickness:W,paintOrder:null,panose1:null,path:null,pathLength:W,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:Ye,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:W,pointsAtY:W,pointsAtZ:W,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Kt,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Kt,rev:Kt,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Kt,requiredFeatures:Kt,requiredFonts:Kt,requiredFormats:Kt,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:W,specularExponent:W,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:W,strikethroughThickness:W,string:null,stroke:null,strokeDashArray:Kt,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:W,strokeOpacity:W,strokeWidth:null,style:null,surfaceScale:W,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Kt,tabIndex:W,tableValues:null,target:null,targetX:W,targetY:W,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Kt,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:W,underlineThickness:W,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:W,values:null,vAlphabetic:W,vMathematical:W,vectorEffect:null,vHanging:W,vIdeographic:W,version:null,vertAdvY:W,vertOriginX:W,vertOriginY:W,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:W,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Ob}),Nb=Qi({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(t,i){return"xlink:"+i.slice(5).toLowerCase()}}),_b=Qi({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Db}),Lb=Qi({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(t,i){return"xml:"+i.slice(3).toLowerCase()}}),Kw={classId:"classID",dataType:"datatype",itemId:"itemID",strokeDashArray:"strokeDasharray",strokeDashOffset:"strokeDashoffset",strokeLineCap:"strokeLinecap",strokeLineJoin:"strokeLinejoin",strokeMiterLimit:"strokeMiterlimit",typeOf:"typeof",xLinkActuate:"xlinkActuate",xLinkArcRole:"xlinkArcrole",xLinkHref:"xlinkHref",xLinkRole:"xlinkRole",xLinkShow:"xlinkShow",xLinkTitle:"xlinkTitle",xLinkType:"xlinkType",xmlnsXLink:"xmlnsXlink"},Xw=/[A-Z]/g,Kg=/-[a-z]/g,$w=/^data[-\w.:]+$/i;function Mb(t,i){const r=al(i);let l=i,o=Ut;if(r in t.normal)return t.property[t.normal[r]];if(r.length>4&&r.slice(0,4)==="data"&&$w.test(i)){if(i.charAt(4)==="-"){const u=i.slice(5).replace(Kg,Ww);l="data"+u.charAt(0).toUpperCase()+u.slice(1)}else{const u=i.slice(4);if(!Kg.test(u)){let c=u.replace(Xw,Zw);c.charAt(0)!=="-"&&(c="-"+c),i="data"+c}}o=Bd}return new o(l,i)}function Zw(t){return"-"+t.toLowerCase()}function Ww(t){return t.charAt(1).toUpperCase()}const zb=Cb([Eb,Yw,Nb,_b,Lb],"html"),Ws=Cb([Eb,Qw,Nb,_b,Lb],"svg");function Xg(t){const i=String(t||"").trim();return i?i.split(/[ \t\n\r\f]+/g):[]}function Jw(t){return t.join(" ").trim()}var zi={},zc,$g;function e0(){if($g)return zc;$g=1;var t=/\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,i=/\n/g,r=/^\s*/,l=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,o=/^:\s*/,u=/^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,c=/^[;\s]*/,p=/^\s+|\s+$/g,m=`
`,h="/",g="*",y="",S="comment",x="declaration";function A(D,E){if(typeof D!="string")throw new TypeError("First argument must be a string");if(!D)return[];E=E||{};var P=1,I=1;function K(ae){var Z=ae.match(i);Z&&(P+=Z.length);var B=ae.lastIndexOf(m);I=~B?ae.length-B:I+ae.length}function te(){var ae={line:P,column:I};return function(Z){return Z.position=new _(ae),de(),Z}}function _(ae){this.start=ae,this.end={line:P,column:I},this.source=E.source}_.prototype.content=D;function Q(ae){var Z=new Error(E.source+":"+P+":"+I+": "+ae);if(Z.reason=ae,Z.filename=E.source,Z.line=P,Z.column=I,Z.source=D,!E.silent)throw Z}function le(ae){var Z=ae.exec(D);if(Z){var B=Z[0];return K(B),D=D.slice(B.length),Z}}function de(){le(r)}function R(ae){var Z;for(ae=ae||[];Z=ee();)Z!==!1&&ae.push(Z);return ae}function ee(){var ae=te();if(!(h!=D.charAt(0)||g!=D.charAt(1))){for(var Z=2;y!=D.charAt(Z)&&(g!=D.charAt(Z)||h!=D.charAt(Z+1));)++Z;if(Z+=2,y===D.charAt(Z-1))return Q("End of comment missing");var B=D.slice(2,Z-2);return I+=2,K(B),D=D.slice(Z),I+=2,ae({type:S,comment:B})}}function J(){var ae=te(),Z=le(l);if(Z){if(ee(),!le(o))return Q("property missing ':'");var B=le(u),X=ae({type:x,property:N(Z[0].replace(t,y)),value:B?N(B[0].replace(t,y)):y});return le(c),X}}function re(){var ae=[];R(ae);for(var Z;Z=J();)Z!==!1&&(ae.push(Z),R(ae));return ae}return de(),re()}function N(D){return D?D.replace(p,y):y}return zc=A,zc}var Zg;function t0(){if(Zg)return zi;Zg=1;var t=zi&&zi.__importDefault||function(l){return l&&l.__esModule?l:{default:l}};Object.defineProperty(zi,"__esModule",{value:!0}),zi.default=r;const i=t(e0());function r(l,o){let u=null;if(!l||typeof l!="string")return u;const c=(0,i.default)(l),p=typeof o=="function";return c.forEach(m=>{if(m.type!=="declaration")return;const{property:h,value:g}=m;p?o(h,g,m):g&&(u=u||{},u[h]=g)}),u}return zi}var Qr={},Wg;function n0(){if(Wg)return Qr;Wg=1,Object.defineProperty(Qr,"__esModule",{value:!0}),Qr.camelCase=void 0;var t=/^--[a-zA-Z0-9_-]+$/,i=/-([a-z])/g,r=/^[^-]+$/,l=/^-(webkit|moz|ms|o|khtml)-/,o=/^-(ms)-/,u=function(h){return!h||r.test(h)||t.test(h)},c=function(h,g){return g.toUpperCase()},p=function(h,g){return"".concat(g,"-")},m=function(h,g){return g===void 0&&(g={}),u(h)?h:(h=h.toLowerCase(),g.reactCompat?h=h.replace(o,p):h=h.replace(l,p),h.replace(i,c))};return Qr.camelCase=m,Qr}var Kr,Jg;function a0(){if(Jg)return Kr;Jg=1;var t=Kr&&Kr.__importDefault||function(o){return o&&o.__esModule?o:{default:o}},i=t(t0()),r=n0();function l(o,u){var c={};return!o||typeof o!="string"||(0,i.default)(o,function(p,m){p&&m&&(c[(0,r.camelCase)(p,u)]=m)}),c}return l.default=l,Kr=l,Kr}var i0=a0();const r0=Fi(i0),Rb=Bb("end"),Id=Bb("start");function Bb(t){return i;function i(r){const l=r&&r.position&&r.position[t]||{};if(typeof l.line=="number"&&l.line>0&&typeof l.column=="number"&&l.column>0)return{line:l.line,column:l.column,offset:typeof l.offset=="number"&&l.offset>-1?l.offset:void 0}}}function l0(t){const i=Id(t),r=Rb(t);if(i&&r)return{start:i,end:r}}function Zr(t){return!t||typeof t!="object"?"":"position"in t||"type"in t?ey(t.position):"start"in t||"end"in t?ey(t):"line"in t||"column"in t?dd(t):""}function dd(t){return ty(t&&t.line)+":"+ty(t&&t.column)}function ey(t){return dd(t&&t.start)+"-"+dd(t&&t.end)}function ty(t){return t&&typeof t=="number"?t:1}class At extends Error{constructor(i,r,l){super(),typeof r=="string"&&(l=r,r=void 0);let o="",u={},c=!1;if(r&&("line"in r&&"column"in r?u={place:r}:"start"in r&&"end"in r?u={place:r}:"type"in r?u={ancestors:[r],place:r.position}:u={...r}),typeof i=="string"?o=i:!u.cause&&i&&(c=!0,o=i.message,u.cause=i),!u.ruleId&&!u.source&&typeof l=="string"){const m=l.indexOf(":");m===-1?u.ruleId=l:(u.source=l.slice(0,m),u.ruleId=l.slice(m+1))}if(!u.place&&u.ancestors&&u.ancestors){const m=u.ancestors[u.ancestors.length-1];m&&(u.place=m.position)}const p=u.place&&"start"in u.place?u.place.start:u.place;this.ancestors=u.ancestors||void 0,this.cause=u.cause||void 0,this.column=p?p.column:void 0,this.fatal=void 0,this.file="",this.message=o,this.line=p?p.line:void 0,this.name=Zr(u.place)||"1:1",this.place=u.place||void 0,this.reason=this.message,this.ruleId=u.ruleId||void 0,this.source=u.source||void 0,this.stack=c&&u.cause&&typeof u.cause.stack=="string"?u.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}}At.prototype.file="";At.prototype.name="";At.prototype.reason="";At.prototype.message="";At.prototype.stack="";At.prototype.column=void 0;At.prototype.line=void 0;At.prototype.ancestors=void 0;At.prototype.cause=void 0;At.prototype.fatal=void 0;At.prototype.place=void 0;At.prototype.ruleId=void 0;At.prototype.source=void 0;const Ud={}.hasOwnProperty,s0=new Map,o0=/[A-Z]/g,u0=new Set(["table","tbody","thead","tfoot","tr"]),c0=new Set(["td","th"]),Ib="https://github.com/syntax-tree/hast-util-to-jsx-runtime";function d0(t,i){if(!i||i.Fragment===void 0)throw new TypeError("Expected `Fragment` in options");const r=i.filePath||void 0;let l;if(i.development){if(typeof i.jsxDEV!="function")throw new TypeError("Expected `jsxDEV` in options when `development: true`");l=v0(r,i.jsxDEV)}else{if(typeof i.jsx!="function")throw new TypeError("Expected `jsx` in production options");if(typeof i.jsxs!="function")throw new TypeError("Expected `jsxs` in production options");l=b0(r,i.jsx,i.jsxs)}const o={Fragment:i.Fragment,ancestors:[],components:i.components||{},create:l,elementAttributeNameCase:i.elementAttributeNameCase||"react",evaluater:i.createEvaluater?i.createEvaluater():void 0,filePath:r,ignoreInvalidStyle:i.ignoreInvalidStyle||!1,passKeys:i.passKeys!==!1,passNode:i.passNode||!1,schema:i.space==="svg"?Ws:zb,stylePropertyNameCase:i.stylePropertyNameCase||"dom",tableCellAlignToStyle:i.tableCellAlignToStyle!==!1},u=Ub(o,t,void 0);return u&&typeof u!="string"?u:o.create(t,o.Fragment,{children:u||void 0},void 0)}function Ub(t,i,r){if(i.type==="element")return f0(t,i,r);if(i.type==="mdxFlowExpression"||i.type==="mdxTextExpression")return p0(t,i);if(i.type==="mdxJsxFlowElement"||i.type==="mdxJsxTextElement")return h0(t,i,r);if(i.type==="mdxjsEsm")return m0(t,i);if(i.type==="root")return g0(t,i,r);if(i.type==="text")return y0(t,i)}function f0(t,i,r){const l=t.schema;let o=l;i.tagName.toLowerCase()==="svg"&&l.space==="html"&&(o=Ws,t.schema=o),t.ancestors.push(i);const u=qb(t,i.tagName,!1),c=x0(t,i);let p=qd(t,i);return u0.has(i.tagName)&&(p=p.filter(function(m){return typeof m=="string"?!Vw(m):!0})),Pb(t,c,u,i),Pd(c,p),t.ancestors.pop(),t.schema=l,t.create(i,u,c,r)}function p0(t,i){if(i.data&&i.data.estree&&t.evaluater){const l=i.data.estree.body[0];return l.type,t.evaluater.evaluateExpression(l.expression)}il(t,i.position)}function m0(t,i){if(i.data&&i.data.estree&&t.evaluater)return t.evaluater.evaluateProgram(i.data.estree);il(t,i.position)}function h0(t,i,r){const l=t.schema;let o=l;i.name==="svg"&&l.space==="html"&&(o=Ws,t.schema=o),t.ancestors.push(i);const u=i.name===null?t.Fragment:qb(t,i.name,!0),c=S0(t,i),p=qd(t,i);return Pb(t,c,u,i),Pd(c,p),t.ancestors.pop(),t.schema=l,t.create(i,u,c,r)}function g0(t,i,r){const l={};return Pd(l,qd(t,i)),t.create(i,t.Fragment,l,r)}function y0(t,i){return i.value}function Pb(t,i,r,l){typeof r!="string"&&r!==t.Fragment&&t.passNode&&(i.node=l)}function Pd(t,i){if(i.length>0){const r=i.length>1?i:i[0];r&&(t.children=r)}}function b0(t,i,r){return l;function l(o,u,c,p){const h=Array.isArray(c.children)?r:i;return p?h(u,c,p):h(u,c)}}function v0(t,i){return r;function r(l,o,u,c){const p=Array.isArray(u.children),m=Id(l);return i(o,u,c,p,{columnNumber:m?m.column-1:void 0,fileName:t,lineNumber:m?m.line:void 0},void 0)}}function x0(t,i){const r={};let l,o;for(o in i.properties)if(o!=="children"&&Ud.call(i.properties,o)){const u=k0(t,o,i.properties[o]);if(u){const[c,p]=u;t.tableCellAlignToStyle&&c==="align"&&typeof p=="string"&&c0.has(i.tagName)?l=p:r[c]=p}}if(l){const u=r.style||(r.style={});u[t.stylePropertyNameCase==="css"?"text-align":"textAlign"]=l}return r}function S0(t,i){const r={};for(const l of i.attributes)if(l.type==="mdxJsxExpressionAttribute")if(l.data&&l.data.estree&&t.evaluater){const u=l.data.estree.body[0];u.type;const c=u.expression;c.type;const p=c.properties[0];p.type,Object.assign(r,t.evaluater.evaluateExpression(p.argument))}else il(t,i.position);else{const o=l.name;let u;if(l.value&&typeof l.value=="object")if(l.value.data&&l.value.data.estree&&t.evaluater){const p=l.value.data.estree.body[0];p.type,u=t.evaluater.evaluateExpression(p.expression)}else il(t,i.position);else u=l.value===null?!0:l.value;r[o]=u}return r}function qd(t,i){const r=[];let l=-1;const o=t.passKeys?new Map:s0;for(;++l<i.children.length;){const u=i.children[l];let c;if(t.passKeys){const m=u.type==="element"?u.tagName:u.type==="mdxJsxFlowElement"||u.type==="mdxJsxTextElement"?u.name:void 0;if(m){const h=o.get(m)||0;c=m+"-"+h,o.set(m,h+1)}}const p=Ub(t,u,c);p!==void 0&&r.push(p)}return r}function k0(t,i,r){const l=Mb(t.schema,i);if(!(r==null||typeof r=="number"&&Number.isNaN(r))){if(Array.isArray(r)&&(r=l.commaSeparated?Uw(r):Jw(r)),l.property==="style"){let o=typeof r=="object"?r:w0(t,String(r));return t.stylePropertyNameCase==="css"&&(o=A0(o)),["style",o]}return[t.elementAttributeNameCase==="react"&&l.space?Kw[l.property]||l.property:l.attribute,r]}}function w0(t,i){try{return r0(i,{reactCompat:!0})}catch(r){if(t.ignoreInvalidStyle)return{};const l=r,o=new At("Cannot parse `style` attribute",{ancestors:t.ancestors,cause:l,ruleId:"style",source:"hast-util-to-jsx-runtime"});throw o.file=t.filePath||void 0,o.url=Ib+"#cannot-parse-style-attribute",o}}function qb(t,i,r){let l;if(!r)l={type:"Literal",value:i};else if(i.includes(".")){const o=i.split(".");let u=-1,c;for(;++u<o.length;){const p=Gg(o[u])?{type:"Identifier",name:o[u]}:{type:"Literal",value:o[u]};c=c?{type:"MemberExpression",object:c,property:p,computed:!!(u&&p.type==="Literal"),optional:!1}:p}l=c}else l=Gg(i)&&!/^[a-z]/.test(i)?{type:"Identifier",name:i}:{type:"Literal",value:i};if(l.type==="Literal"){const o=l.value;return Ud.call(t.components,o)?t.components[o]:o}if(t.evaluater)return t.evaluater.evaluateExpression(l);il(t)}function il(t,i){const r=new At("Cannot handle MDX estrees without `createEvaluater`",{ancestors:t.ancestors,place:i,ruleId:"mdx-estree",source:"hast-util-to-jsx-runtime"});throw r.file=t.filePath||void 0,r.url=Ib+"#cannot-handle-mdx-estrees-without-createevaluater",r}function A0(t){const i={};let r;for(r in t)Ud.call(t,r)&&(i[j0(r)]=t[r]);return i}function j0(t){let i=t.replace(o0,T0);return i.slice(0,3)==="ms-"&&(i="-"+i),i}function T0(t){return"-"+t.toLowerCase()}const Rc={action:["form"],cite:["blockquote","del","ins","q"],data:["object"],formAction:["button","input"],href:["a","area","base","link"],icon:["menuitem"],itemId:null,manifest:["html"],ping:["a","area"],poster:["video"],src:["audio","embed","iframe","img","input","script","source","track","video"]},C0={};function Hd(t,i){const r=C0,l=typeof r.includeImageAlt=="boolean"?r.includeImageAlt:!0,o=typeof r.includeHtml=="boolean"?r.includeHtml:!0;return Hb(t,l,o)}function Hb(t,i,r){if(E0(t)){if("value"in t)return t.type==="html"&&!r?"":t.value;if(i&&"alt"in t&&t.alt)return t.alt;if("children"in t)return ny(t.children,i,r)}return Array.isArray(t)?ny(t,i,r):""}function ny(t,i,r){const l=[];let o=-1;for(;++o<t.length;)l[o]=Hb(t[o],i,r);return l.join("")}function E0(t){return!!(t&&typeof t=="object")}const ay=document.createElement("i");function rl(t){const i="&"+t+";";ay.innerHTML=i;const r=ay.textContent;return r.charCodeAt(r.length-1)===59&&t!=="semi"||r===i?!1:r}function Xt(t,i,r,l){const o=t.length;let u=0,c;if(i<0?i=-i>o?0:o+i:i=i>o?o:i,r=r>0?r:0,l.length<1e4)c=Array.from(l),c.unshift(i,r),t.splice(...c);else for(r&&t.splice(i,r);u<l.length;)c=l.slice(u,u+1e4),c.unshift(i,0),t.splice(...c),u+=1e4,i+=1e4}function on(t,i){return t.length>0?(Xt(t,t.length,0,i),t):i}const iy={}.hasOwnProperty;function Fb(t){const i={};let r=-1;for(;++r<t.length;)O0(i,t[r]);return i}function O0(t,i){let r;for(r in i){const o=(iy.call(t,r)?t[r]:void 0)||(t[r]={}),u=i[r];let c;if(u)for(c in u){iy.call(o,c)||(o[c]=[]);const p=u[c];D0(o[c],Array.isArray(p)?p:p?[p]:[])}}}function D0(t,i){let r=-1;const l=[];for(;++r<i.length;)(i[r].add==="after"?t:l).push(i[r]);Xt(t,0,0,l)}function Vb(t,i){const r=Number.parseInt(t,i);return r<9||r===11||r>13&&r<32||r>126&&r<160||r>55295&&r<57344||r>64975&&r<65008||(r&65535)===65535||(r&65535)===65534||r>1114111?"�":String.fromCodePoint(r)}function gn(t){return t.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}const Et=ka(/[A-Za-z]/),kt=ka(/[\dA-Za-z]/),N0=ka(/[#-'*+\--9=?A-Z^-~]/);function Gs(t){return t!==null&&(t<32||t===127)}const fd=ka(/\d/),_0=ka(/[\dA-Fa-f]/),L0=ka(/[!-/:-@[-`{-~]/);function me(t){return t!==null&&t<-2}function Ge(t){return t!==null&&(t<0||t===32)}function Te(t){return t===-2||t===-1||t===32}const Js=ka(new RegExp("\\p{P}|\\p{S}","u")),Fa=ka(/\s/);function ka(t){return i;function i(r){return r!==null&&r>-1&&t.test(String.fromCharCode(r))}}function Ki(t){const i=[];let r=-1,l=0,o=0;for(;++r<t.length;){const u=t.charCodeAt(r);let c="";if(u===37&&kt(t.charCodeAt(r+1))&&kt(t.charCodeAt(r+2)))o=2;else if(u<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(u))||(c=String.fromCharCode(u));else if(u>55295&&u<57344){const p=t.charCodeAt(r+1);u<56320&&p>56319&&p<57344?(c=String.fromCharCode(u,p),o=1):c="�"}else c=String.fromCharCode(u);c&&(i.push(t.slice(l,r),encodeURIComponent(c)),l=r+o+1,c=""),o&&(r+=o,o=0)}return i.join("")+t.slice(l)}function De(t,i,r,l){const o=l?l-1:Number.POSITIVE_INFINITY;let u=0;return c;function c(m){return Te(m)?(t.enter(r),p(m)):i(m)}function p(m){return Te(m)&&u++<o?(t.consume(m),p):(t.exit(r),i(m))}}const M0={tokenize:z0};function z0(t){const i=t.attempt(this.parser.constructs.contentInitial,l,o);let r;return i;function l(p){if(p===null){t.consume(p);return}return t.enter("lineEnding"),t.consume(p),t.exit("lineEnding"),De(t,i,"linePrefix")}function o(p){return t.enter("paragraph"),u(p)}function u(p){const m=t.enter("chunkText",{contentType:"text",previous:r});return r&&(r.next=m),r=m,c(p)}function c(p){if(p===null){t.exit("chunkText"),t.exit("paragraph"),t.consume(p);return}return me(p)?(t.consume(p),t.exit("chunkText"),u):(t.consume(p),c)}}const R0={tokenize:B0},ry={tokenize:I0};function B0(t){const i=this,r=[];let l=0,o,u,c;return p;function p(I){if(l<r.length){const K=r[l];return i.containerState=K[1],t.attempt(K[0].continuation,m,h)(I)}return h(I)}function m(I){if(l++,i.containerState._closeFlow){i.containerState._closeFlow=void 0,o&&P();const K=i.events.length;let te=K,_;for(;te--;)if(i.events[te][0]==="exit"&&i.events[te][1].type==="chunkFlow"){_=i.events[te][1].end;break}E(l);let Q=K;for(;Q<i.events.length;)i.events[Q][1].end={..._},Q++;return Xt(i.events,te+1,0,i.events.slice(K)),i.events.length=Q,h(I)}return p(I)}function h(I){if(l===r.length){if(!o)return S(I);if(o.currentConstruct&&o.currentConstruct.concrete)return A(I);i.interrupt=!!(o.currentConstruct&&!o._gfmTableDynamicInterruptHack)}return i.containerState={},t.check(ry,g,y)(I)}function g(I){return o&&P(),E(l),S(I)}function y(I){return i.parser.lazy[i.now().line]=l!==r.length,c=i.now().offset,A(I)}function S(I){return i.containerState={},t.attempt(ry,x,A)(I)}function x(I){return l++,r.push([i.currentConstruct,i.containerState]),S(I)}function A(I){if(I===null){o&&P(),E(0),t.consume(I);return}return o=o||i.parser.flow(i.now()),t.enter("chunkFlow",{_tokenizer:o,contentType:"flow",previous:u}),N(I)}function N(I){if(I===null){D(t.exit("chunkFlow"),!0),E(0),t.consume(I);return}return me(I)?(t.consume(I),D(t.exit("chunkFlow")),l=0,i.interrupt=void 0,p):(t.consume(I),N)}function D(I,K){const te=i.sliceStream(I);if(K&&te.push(null),I.previous=u,u&&(u.next=I),u=I,o.defineSkip(I.start),o.write(te),i.parser.lazy[I.start.line]){let _=o.events.length;for(;_--;)if(o.events[_][1].start.offset<c&&(!o.events[_][1].end||o.events[_][1].end.offset>c))return;const Q=i.events.length;let le=Q,de,R;for(;le--;)if(i.events[le][0]==="exit"&&i.events[le][1].type==="chunkFlow"){if(de){R=i.events[le][1].end;break}de=!0}for(E(l),_=Q;_<i.events.length;)i.events[_][1].end={...R},_++;Xt(i.events,le+1,0,i.events.slice(Q)),i.events.length=_}}function E(I){let K=r.length;for(;K-- >I;){const te=r[K];i.containerState=te[1],te[0].exit.call(i,t)}r.length=I}function P(){o.write([null]),u=void 0,o=void 0,i.containerState._closeFlow=void 0}}function I0(t,i,r){return De(t,t.attempt(this.parser.constructs.document,i,r),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function Hi(t){if(t===null||Ge(t)||Fa(t))return 1;if(Js(t))return 2}function eo(t,i,r){const l=[];let o=-1;for(;++o<t.length;){const u=t[o].resolveAll;u&&!l.includes(u)&&(i=u(i,r),l.push(u))}return i}const pd={name:"attention",resolveAll:U0,tokenize:P0};function U0(t,i){let r=-1,l,o,u,c,p,m,h,g;for(;++r<t.length;)if(t[r][0]==="enter"&&t[r][1].type==="attentionSequence"&&t[r][1]._close){for(l=r;l--;)if(t[l][0]==="exit"&&t[l][1].type==="attentionSequence"&&t[l][1]._open&&i.sliceSerialize(t[l][1]).charCodeAt(0)===i.sliceSerialize(t[r][1]).charCodeAt(0)){if((t[l][1]._close||t[r][1]._open)&&(t[r][1].end.offset-t[r][1].start.offset)%3&&!((t[l][1].end.offset-t[l][1].start.offset+t[r][1].end.offset-t[r][1].start.offset)%3))continue;m=t[l][1].end.offset-t[l][1].start.offset>1&&t[r][1].end.offset-t[r][1].start.offset>1?2:1;const y={...t[l][1].end},S={...t[r][1].start};ly(y,-m),ly(S,m),c={type:m>1?"strongSequence":"emphasisSequence",start:y,end:{...t[l][1].end}},p={type:m>1?"strongSequence":"emphasisSequence",start:{...t[r][1].start},end:S},u={type:m>1?"strongText":"emphasisText",start:{...t[l][1].end},end:{...t[r][1].start}},o={type:m>1?"strong":"emphasis",start:{...c.start},end:{...p.end}},t[l][1].end={...c.start},t[r][1].start={...p.end},h=[],t[l][1].end.offset-t[l][1].start.offset&&(h=on(h,[["enter",t[l][1],i],["exit",t[l][1],i]])),h=on(h,[["enter",o,i],["enter",c,i],["exit",c,i],["enter",u,i]]),h=on(h,eo(i.parser.constructs.insideSpan.null,t.slice(l+1,r),i)),h=on(h,[["exit",u,i],["enter",p,i],["exit",p,i],["exit",o,i]]),t[r][1].end.offset-t[r][1].start.offset?(g=2,h=on(h,[["enter",t[r][1],i],["exit",t[r][1],i]])):g=0,Xt(t,l-1,r-l+3,h),r=l+h.length-g-2;break}}for(r=-1;++r<t.length;)t[r][1].type==="attentionSequence"&&(t[r][1].type="data");return t}function P0(t,i){const r=this.parser.constructs.attentionMarkers.null,l=this.previous,o=Hi(l);let u;return c;function c(m){return u=m,t.enter("attentionSequence"),p(m)}function p(m){if(m===u)return t.consume(m),p;const h=t.exit("attentionSequence"),g=Hi(m),y=!g||g===2&&o||r.includes(m),S=!o||o===2&&g||r.includes(l);return h._open=!!(u===42?y:y&&(o||!S)),h._close=!!(u===42?S:S&&(g||!y)),i(m)}}function ly(t,i){t.column+=i,t.offset+=i,t._bufferIndex+=i}const q0={name:"autolink",tokenize:H0};function H0(t,i,r){let l=0;return o;function o(x){return t.enter("autolink"),t.enter("autolinkMarker"),t.consume(x),t.exit("autolinkMarker"),t.enter("autolinkProtocol"),u}function u(x){return Et(x)?(t.consume(x),c):x===64?r(x):h(x)}function c(x){return x===43||x===45||x===46||kt(x)?(l=1,p(x)):h(x)}function p(x){return x===58?(t.consume(x),l=0,m):(x===43||x===45||x===46||kt(x))&&l++<32?(t.consume(x),p):(l=0,h(x))}function m(x){return x===62?(t.exit("autolinkProtocol"),t.enter("autolinkMarker"),t.consume(x),t.exit("autolinkMarker"),t.exit("autolink"),i):x===null||x===32||x===60||Gs(x)?r(x):(t.consume(x),m)}function h(x){return x===64?(t.consume(x),g):N0(x)?(t.consume(x),h):r(x)}function g(x){return kt(x)?y(x):r(x)}function y(x){return x===46?(t.consume(x),l=0,g):x===62?(t.exit("autolinkProtocol").type="autolinkEmail",t.enter("autolinkMarker"),t.consume(x),t.exit("autolinkMarker"),t.exit("autolink"),i):S(x)}function S(x){if((x===45||kt(x))&&l++<63){const A=x===45?S:y;return t.consume(x),A}return r(x)}}const ul={partial:!0,tokenize:F0};function F0(t,i,r){return l;function l(u){return Te(u)?De(t,o,"linePrefix")(u):o(u)}function o(u){return u===null||me(u)?i(u):r(u)}}const Gb={continuation:{tokenize:G0},exit:Y0,name:"blockQuote",tokenize:V0};function V0(t,i,r){const l=this;return o;function o(c){if(c===62){const p=l.containerState;return p.open||(t.enter("blockQuote",{_container:!0}),p.open=!0),t.enter("blockQuotePrefix"),t.enter("blockQuoteMarker"),t.consume(c),t.exit("blockQuoteMarker"),u}return r(c)}function u(c){return Te(c)?(t.enter("blockQuotePrefixWhitespace"),t.consume(c),t.exit("blockQuotePrefixWhitespace"),t.exit("blockQuotePrefix"),i):(t.exit("blockQuotePrefix"),i(c))}}function G0(t,i,r){const l=this;return o;function o(c){return Te(c)?De(t,u,"linePrefix",l.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(c):u(c)}function u(c){return t.attempt(Gb,i,r)(c)}}function Y0(t){t.exit("blockQuote")}const Yb={name:"characterEscape",tokenize:Q0};function Q0(t,i,r){return l;function l(u){return t.enter("characterEscape"),t.enter("escapeMarker"),t.consume(u),t.exit("escapeMarker"),o}function o(u){return L0(u)?(t.enter("characterEscapeValue"),t.consume(u),t.exit("characterEscapeValue"),t.exit("characterEscape"),i):r(u)}}const Qb={name:"characterReference",tokenize:K0};function K0(t,i,r){const l=this;let o=0,u,c;return p;function p(y){return t.enter("characterReference"),t.enter("characterReferenceMarker"),t.consume(y),t.exit("characterReferenceMarker"),m}function m(y){return y===35?(t.enter("characterReferenceMarkerNumeric"),t.consume(y),t.exit("characterReferenceMarkerNumeric"),h):(t.enter("characterReferenceValue"),u=31,c=kt,g(y))}function h(y){return y===88||y===120?(t.enter("characterReferenceMarkerHexadecimal"),t.consume(y),t.exit("characterReferenceMarkerHexadecimal"),t.enter("characterReferenceValue"),u=6,c=_0,g):(t.enter("characterReferenceValue"),u=7,c=fd,g(y))}function g(y){if(y===59&&o){const S=t.exit("characterReferenceValue");return c===kt&&!rl(l.sliceSerialize(S))?r(y):(t.enter("characterReferenceMarker"),t.consume(y),t.exit("characterReferenceMarker"),t.exit("characterReference"),i)}return c(y)&&o++<u?(t.consume(y),g):r(y)}}const sy={partial:!0,tokenize:$0},oy={concrete:!0,name:"codeFenced",tokenize:X0};function X0(t,i,r){const l=this,o={partial:!0,tokenize:te};let u=0,c=0,p;return m;function m(_){return h(_)}function h(_){const Q=l.events[l.events.length-1];return u=Q&&Q[1].type==="linePrefix"?Q[2].sliceSerialize(Q[1],!0).length:0,p=_,t.enter("codeFenced"),t.enter("codeFencedFence"),t.enter("codeFencedFenceSequence"),g(_)}function g(_){return _===p?(c++,t.consume(_),g):c<3?r(_):(t.exit("codeFencedFenceSequence"),Te(_)?De(t,y,"whitespace")(_):y(_))}function y(_){return _===null||me(_)?(t.exit("codeFencedFence"),l.interrupt?i(_):t.check(sy,N,K)(_)):(t.enter("codeFencedFenceInfo"),t.enter("chunkString",{contentType:"string"}),S(_))}function S(_){return _===null||me(_)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),y(_)):Te(_)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),De(t,x,"whitespace")(_)):_===96&&_===p?r(_):(t.consume(_),S)}function x(_){return _===null||me(_)?y(_):(t.enter("codeFencedFenceMeta"),t.enter("chunkString",{contentType:"string"}),A(_))}function A(_){return _===null||me(_)?(t.exit("chunkString"),t.exit("codeFencedFenceMeta"),y(_)):_===96&&_===p?r(_):(t.consume(_),A)}function N(_){return t.attempt(o,K,D)(_)}function D(_){return t.enter("lineEnding"),t.consume(_),t.exit("lineEnding"),E}function E(_){return u>0&&Te(_)?De(t,P,"linePrefix",u+1)(_):P(_)}function P(_){return _===null||me(_)?t.check(sy,N,K)(_):(t.enter("codeFlowValue"),I(_))}function I(_){return _===null||me(_)?(t.exit("codeFlowValue"),P(_)):(t.consume(_),I)}function K(_){return t.exit("codeFenced"),i(_)}function te(_,Q,le){let de=0;return R;function R(Z){return _.enter("lineEnding"),_.consume(Z),_.exit("lineEnding"),ee}function ee(Z){return _.enter("codeFencedFence"),Te(Z)?De(_,J,"linePrefix",l.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(Z):J(Z)}function J(Z){return Z===p?(_.enter("codeFencedFenceSequence"),re(Z)):le(Z)}function re(Z){return Z===p?(de++,_.consume(Z),re):de>=c?(_.exit("codeFencedFenceSequence"),Te(Z)?De(_,ae,"whitespace")(Z):ae(Z)):le(Z)}function ae(Z){return Z===null||me(Z)?(_.exit("codeFencedFence"),Q(Z)):le(Z)}}}function $0(t,i,r){const l=this;return o;function o(c){return c===null?r(c):(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),u)}function u(c){return l.parser.lazy[l.now().line]?r(c):i(c)}}const Bc={name:"codeIndented",tokenize:W0},Z0={partial:!0,tokenize:J0};function W0(t,i,r){const l=this;return o;function o(h){return t.enter("codeIndented"),De(t,u,"linePrefix",5)(h)}function u(h){const g=l.events[l.events.length-1];return g&&g[1].type==="linePrefix"&&g[2].sliceSerialize(g[1],!0).length>=4?c(h):r(h)}function c(h){return h===null?m(h):me(h)?t.attempt(Z0,c,m)(h):(t.enter("codeFlowValue"),p(h))}function p(h){return h===null||me(h)?(t.exit("codeFlowValue"),c(h)):(t.consume(h),p)}function m(h){return t.exit("codeIndented"),i(h)}}function J0(t,i,r){const l=this;return o;function o(c){return l.parser.lazy[l.now().line]?r(c):me(c)?(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),o):De(t,u,"linePrefix",5)(c)}function u(c){const p=l.events[l.events.length-1];return p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],!0).length>=4?i(c):me(c)?o(c):r(c)}}const eA={name:"codeText",previous:nA,resolve:tA,tokenize:aA};function tA(t){let i=t.length-4,r=3,l,o;if((t[r][1].type==="lineEnding"||t[r][1].type==="space")&&(t[i][1].type==="lineEnding"||t[i][1].type==="space")){for(l=r;++l<i;)if(t[l][1].type==="codeTextData"){t[r][1].type="codeTextPadding",t[i][1].type="codeTextPadding",r+=2,i-=2;break}}for(l=r-1,i++;++l<=i;)o===void 0?l!==i&&t[l][1].type!=="lineEnding"&&(o=l):(l===i||t[l][1].type==="lineEnding")&&(t[o][1].type="codeTextData",l!==o+2&&(t[o][1].end=t[l-1][1].end,t.splice(o+2,l-o-2),i-=l-o-2,l=o+2),o=void 0);return t}function nA(t){return t!==96||this.events[this.events.length-1][1].type==="characterEscape"}function aA(t,i,r){let l=0,o,u;return c;function c(y){return t.enter("codeText"),t.enter("codeTextSequence"),p(y)}function p(y){return y===96?(t.consume(y),l++,p):(t.exit("codeTextSequence"),m(y))}function m(y){return y===null?r(y):y===32?(t.enter("space"),t.consume(y),t.exit("space"),m):y===96?(u=t.enter("codeTextSequence"),o=0,g(y)):me(y)?(t.enter("lineEnding"),t.consume(y),t.exit("lineEnding"),m):(t.enter("codeTextData"),h(y))}function h(y){return y===null||y===32||y===96||me(y)?(t.exit("codeTextData"),m(y)):(t.consume(y),h)}function g(y){return y===96?(t.consume(y),o++,g):o===l?(t.exit("codeTextSequence"),t.exit("codeText"),i(y)):(u.type="codeTextData",h(y))}}class iA{constructor(i){this.left=i?[...i]:[],this.right=[]}get(i){if(i<0||i>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+i+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return i<this.left.length?this.left[i]:this.right[this.right.length-i+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(i,r){const l=r??Number.POSITIVE_INFINITY;return l<this.left.length?this.left.slice(i,l):i>this.left.length?this.right.slice(this.right.length-l+this.left.length,this.right.length-i+this.left.length).reverse():this.left.slice(i).concat(this.right.slice(this.right.length-l+this.left.length).reverse())}splice(i,r,l){const o=r||0;this.setCursor(Math.trunc(i));const u=this.right.splice(this.right.length-o,Number.POSITIVE_INFINITY);return l&&Xr(this.left,l),u.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(i){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(i)}pushMany(i){this.setCursor(Number.POSITIVE_INFINITY),Xr(this.left,i)}unshift(i){this.setCursor(0),this.right.push(i)}unshiftMany(i){this.setCursor(0),Xr(this.right,i.reverse())}setCursor(i){if(!(i===this.left.length||i>this.left.length&&this.right.length===0||i<0&&this.left.length===0))if(i<this.left.length){const r=this.left.splice(i,Number.POSITIVE_INFINITY);Xr(this.right,r.reverse())}else{const r=this.right.splice(this.left.length+this.right.length-i,Number.POSITIVE_INFINITY);Xr(this.left,r.reverse())}}}function Xr(t,i){let r=0;if(i.length<1e4)t.push(...i);else for(;r<i.length;)t.push(...i.slice(r,r+1e4)),r+=1e4}function Kb(t){const i={};let r=-1,l,o,u,c,p,m,h;const g=new iA(t);for(;++r<g.length;){for(;r in i;)r=i[r];if(l=g.get(r),r&&l[1].type==="chunkFlow"&&g.get(r-1)[1].type==="listItemPrefix"&&(m=l[1]._tokenizer.events,u=0,u<m.length&&m[u][1].type==="lineEndingBlank"&&(u+=2),u<m.length&&m[u][1].type==="content"))for(;++u<m.length&&m[u][1].type!=="content";)m[u][1].type==="chunkText"&&(m[u][1]._isInFirstContentOfListItem=!0,u++);if(l[0]==="enter")l[1].contentType&&(Object.assign(i,rA(g,r)),r=i[r],h=!0);else if(l[1]._container){for(u=r,o=void 0;u--;)if(c=g.get(u),c[1].type==="lineEnding"||c[1].type==="lineEndingBlank")c[0]==="enter"&&(o&&(g.get(o)[1].type="lineEndingBlank"),c[1].type="lineEnding",o=u);else if(!(c[1].type==="linePrefix"||c[1].type==="listItemIndent"))break;o&&(l[1].end={...g.get(o)[1].start},p=g.slice(o,r),p.unshift(l),g.splice(o,r-o+1,p))}}return Xt(t,0,Number.POSITIVE_INFINITY,g.slice(0)),!h}function rA(t,i){const r=t.get(i)[1],l=t.get(i)[2];let o=i-1;const u=[];let c=r._tokenizer;c||(c=l.parser[r.contentType](r.start),r._contentTypeTextTrailing&&(c._contentTypeTextTrailing=!0));const p=c.events,m=[],h={};let g,y,S=-1,x=r,A=0,N=0;const D=[N];for(;x;){for(;t.get(++o)[1]!==x;);u.push(o),x._tokenizer||(g=l.sliceStream(x),x.next||g.push(null),y&&c.defineSkip(x.start),x._isInFirstContentOfListItem&&(c._gfmTasklistFirstContentOfListItem=!0),c.write(g),x._isInFirstContentOfListItem&&(c._gfmTasklistFirstContentOfListItem=void 0)),y=x,x=x.next}for(x=r;++S<p.length;)p[S][0]==="exit"&&p[S-1][0]==="enter"&&p[S][1].type===p[S-1][1].type&&p[S][1].start.line!==p[S][1].end.line&&(N=S+1,D.push(N),x._tokenizer=void 0,x.previous=void 0,x=x.next);for(c.events=[],x?(x._tokenizer=void 0,x.previous=void 0):D.pop(),S=D.length;S--;){const E=p.slice(D[S],D[S+1]),P=u.pop();m.push([P,P+E.length-1]),t.splice(P,2,E)}for(m.reverse(),S=-1;++S<m.length;)h[A+m[S][0]]=A+m[S][1],A+=m[S][1]-m[S][0]-1;return h}const lA={resolve:oA,tokenize:uA},sA={partial:!0,tokenize:cA};function oA(t){return Kb(t),t}function uA(t,i){let r;return l;function l(p){return t.enter("content"),r=t.enter("chunkContent",{contentType:"content"}),o(p)}function o(p){return p===null?u(p):me(p)?t.check(sA,c,u)(p):(t.consume(p),o)}function u(p){return t.exit("chunkContent"),t.exit("content"),i(p)}function c(p){return t.consume(p),t.exit("chunkContent"),r.next=t.enter("chunkContent",{contentType:"content",previous:r}),r=r.next,o}}function cA(t,i,r){const l=this;return o;function o(c){return t.exit("chunkContent"),t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),De(t,u,"linePrefix")}function u(c){if(c===null||me(c))return r(c);const p=l.events[l.events.length-1];return!l.parser.constructs.disable.null.includes("codeIndented")&&p&&p[1].type==="linePrefix"&&p[2].sliceSerialize(p[1],!0).length>=4?i(c):t.interrupt(l.parser.constructs.flow,r,i)(c)}}function Xb(t,i,r,l,o,u,c,p,m){const h=m||Number.POSITIVE_INFINITY;let g=0;return y;function y(E){return E===60?(t.enter(l),t.enter(o),t.enter(u),t.consume(E),t.exit(u),S):E===null||E===32||E===41||Gs(E)?r(E):(t.enter(l),t.enter(c),t.enter(p),t.enter("chunkString",{contentType:"string"}),N(E))}function S(E){return E===62?(t.enter(u),t.consume(E),t.exit(u),t.exit(o),t.exit(l),i):(t.enter(p),t.enter("chunkString",{contentType:"string"}),x(E))}function x(E){return E===62?(t.exit("chunkString"),t.exit(p),S(E)):E===null||E===60||me(E)?r(E):(t.consume(E),E===92?A:x)}function A(E){return E===60||E===62||E===92?(t.consume(E),x):x(E)}function N(E){return!g&&(E===null||E===41||Ge(E))?(t.exit("chunkString"),t.exit(p),t.exit(c),t.exit(l),i(E)):g<h&&E===40?(t.consume(E),g++,N):E===41?(t.consume(E),g--,N):E===null||E===32||E===40||Gs(E)?r(E):(t.consume(E),E===92?D:N)}function D(E){return E===40||E===41||E===92?(t.consume(E),N):N(E)}}function $b(t,i,r,l,o,u){const c=this;let p=0,m;return h;function h(x){return t.enter(l),t.enter(o),t.consume(x),t.exit(o),t.enter(u),g}function g(x){return p>999||x===null||x===91||x===93&&!m||x===94&&!p&&"_hiddenFootnoteSupport"in c.parser.constructs?r(x):x===93?(t.exit(u),t.enter(o),t.consume(x),t.exit(o),t.exit(l),i):me(x)?(t.enter("lineEnding"),t.consume(x),t.exit("lineEnding"),g):(t.enter("chunkString",{contentType:"string"}),y(x))}function y(x){return x===null||x===91||x===93||me(x)||p++>999?(t.exit("chunkString"),g(x)):(t.consume(x),m||(m=!Te(x)),x===92?S:y)}function S(x){return x===91||x===92||x===93?(t.consume(x),p++,y):y(x)}}function Zb(t,i,r,l,o,u){let c;return p;function p(S){return S===34||S===39||S===40?(t.enter(l),t.enter(o),t.consume(S),t.exit(o),c=S===40?41:S,m):r(S)}function m(S){return S===c?(t.enter(o),t.consume(S),t.exit(o),t.exit(l),i):(t.enter(u),h(S))}function h(S){return S===c?(t.exit(u),m(c)):S===null?r(S):me(S)?(t.enter("lineEnding"),t.consume(S),t.exit("lineEnding"),De(t,h,"linePrefix")):(t.enter("chunkString",{contentType:"string"}),g(S))}function g(S){return S===c||S===null||me(S)?(t.exit("chunkString"),h(S)):(t.consume(S),S===92?y:g)}function y(S){return S===c||S===92?(t.consume(S),g):g(S)}}function Wr(t,i){let r;return l;function l(o){return me(o)?(t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),r=!0,l):Te(o)?De(t,l,r?"linePrefix":"lineSuffix")(o):i(o)}}const dA={name:"definition",tokenize:pA},fA={partial:!0,tokenize:mA};function pA(t,i,r){const l=this;let o;return u;function u(x){return t.enter("definition"),c(x)}function c(x){return $b.call(l,t,p,r,"definitionLabel","definitionLabelMarker","definitionLabelString")(x)}function p(x){return o=gn(l.sliceSerialize(l.events[l.events.length-1][1]).slice(1,-1)),x===58?(t.enter("definitionMarker"),t.consume(x),t.exit("definitionMarker"),m):r(x)}function m(x){return Ge(x)?Wr(t,h)(x):h(x)}function h(x){return Xb(t,g,r,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(x)}function g(x){return t.attempt(fA,y,y)(x)}function y(x){return Te(x)?De(t,S,"whitespace")(x):S(x)}function S(x){return x===null||me(x)?(t.exit("definition"),l.parser.defined.push(o),i(x)):r(x)}}function mA(t,i,r){return l;function l(p){return Ge(p)?Wr(t,o)(p):r(p)}function o(p){return Zb(t,u,r,"definitionTitle","definitionTitleMarker","definitionTitleString")(p)}function u(p){return Te(p)?De(t,c,"whitespace")(p):c(p)}function c(p){return p===null||me(p)?i(p):r(p)}}const hA={name:"hardBreakEscape",tokenize:gA};function gA(t,i,r){return l;function l(u){return t.enter("hardBreakEscape"),t.consume(u),o}function o(u){return me(u)?(t.exit("hardBreakEscape"),i(u)):r(u)}}const yA={name:"headingAtx",resolve:bA,tokenize:vA};function bA(t,i){let r=t.length-2,l=3,o,u;return t[l][1].type==="whitespace"&&(l+=2),r-2>l&&t[r][1].type==="whitespace"&&(r-=2),t[r][1].type==="atxHeadingSequence"&&(l===r-1||r-4>l&&t[r-2][1].type==="whitespace")&&(r-=l+1===r?2:4),r>l&&(o={type:"atxHeadingText",start:t[l][1].start,end:t[r][1].end},u={type:"chunkText",start:t[l][1].start,end:t[r][1].end,contentType:"text"},Xt(t,l,r-l+1,[["enter",o,i],["enter",u,i],["exit",u,i],["exit",o,i]])),t}function vA(t,i,r){let l=0;return o;function o(g){return t.enter("atxHeading"),u(g)}function u(g){return t.enter("atxHeadingSequence"),c(g)}function c(g){return g===35&&l++<6?(t.consume(g),c):g===null||Ge(g)?(t.exit("atxHeadingSequence"),p(g)):r(g)}function p(g){return g===35?(t.enter("atxHeadingSequence"),m(g)):g===null||me(g)?(t.exit("atxHeading"),i(g)):Te(g)?De(t,p,"whitespace")(g):(t.enter("atxHeadingText"),h(g))}function m(g){return g===35?(t.consume(g),m):(t.exit("atxHeadingSequence"),p(g))}function h(g){return g===null||g===35||Ge(g)?(t.exit("atxHeadingText"),p(g)):(t.consume(g),h)}}const xA=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],uy=["pre","script","style","textarea"],SA={concrete:!0,name:"htmlFlow",resolveTo:AA,tokenize:jA},kA={partial:!0,tokenize:CA},wA={partial:!0,tokenize:TA};function AA(t){let i=t.length;for(;i--&&!(t[i][0]==="enter"&&t[i][1].type==="htmlFlow"););return i>1&&t[i-2][1].type==="linePrefix"&&(t[i][1].start=t[i-2][1].start,t[i+1][1].start=t[i-2][1].start,t.splice(i-2,2)),t}function jA(t,i,r){const l=this;let o,u,c,p,m;return h;function h(w){return g(w)}function g(w){return t.enter("htmlFlow"),t.enter("htmlFlowData"),t.consume(w),y}function y(w){return w===33?(t.consume(w),S):w===47?(t.consume(w),u=!0,N):w===63?(t.consume(w),o=3,l.interrupt?i:j):Et(w)?(t.consume(w),c=String.fromCharCode(w),D):r(w)}function S(w){return w===45?(t.consume(w),o=2,x):w===91?(t.consume(w),o=5,p=0,A):Et(w)?(t.consume(w),o=4,l.interrupt?i:j):r(w)}function x(w){return w===45?(t.consume(w),l.interrupt?i:j):r(w)}function A(w){const ie="CDATA[";return w===ie.charCodeAt(p++)?(t.consume(w),p===ie.length?l.interrupt?i:J:A):r(w)}function N(w){return Et(w)?(t.consume(w),c=String.fromCharCode(w),D):r(w)}function D(w){if(w===null||w===47||w===62||Ge(w)){const ie=w===47,pe=c.toLowerCase();return!ie&&!u&&uy.includes(pe)?(o=1,l.interrupt?i(w):J(w)):xA.includes(c.toLowerCase())?(o=6,ie?(t.consume(w),E):l.interrupt?i(w):J(w)):(o=7,l.interrupt&&!l.parser.lazy[l.now().line]?r(w):u?P(w):I(w))}return w===45||kt(w)?(t.consume(w),c+=String.fromCharCode(w),D):r(w)}function E(w){return w===62?(t.consume(w),l.interrupt?i:J):r(w)}function P(w){return Te(w)?(t.consume(w),P):R(w)}function I(w){return w===47?(t.consume(w),R):w===58||w===95||Et(w)?(t.consume(w),K):Te(w)?(t.consume(w),I):R(w)}function K(w){return w===45||w===46||w===58||w===95||kt(w)?(t.consume(w),K):te(w)}function te(w){return w===61?(t.consume(w),_):Te(w)?(t.consume(w),te):I(w)}function _(w){return w===null||w===60||w===61||w===62||w===96?r(w):w===34||w===39?(t.consume(w),m=w,Q):Te(w)?(t.consume(w),_):le(w)}function Q(w){return w===m?(t.consume(w),m=null,de):w===null||me(w)?r(w):(t.consume(w),Q)}function le(w){return w===null||w===34||w===39||w===47||w===60||w===61||w===62||w===96||Ge(w)?te(w):(t.consume(w),le)}function de(w){return w===47||w===62||Te(w)?I(w):r(w)}function R(w){return w===62?(t.consume(w),ee):r(w)}function ee(w){return w===null||me(w)?J(w):Te(w)?(t.consume(w),ee):r(w)}function J(w){return w===45&&o===2?(t.consume(w),B):w===60&&o===1?(t.consume(w),X):w===62&&o===4?(t.consume(w),C):w===63&&o===3?(t.consume(w),j):w===93&&o===5?(t.consume(w),be):me(w)&&(o===6||o===7)?(t.exit("htmlFlowData"),t.check(kA,H,re)(w)):w===null||me(w)?(t.exit("htmlFlowData"),re(w)):(t.consume(w),J)}function re(w){return t.check(wA,ae,H)(w)}function ae(w){return t.enter("lineEnding"),t.consume(w),t.exit("lineEnding"),Z}function Z(w){return w===null||me(w)?re(w):(t.enter("htmlFlowData"),J(w))}function B(w){return w===45?(t.consume(w),j):J(w)}function X(w){return w===47?(t.consume(w),c="",se):J(w)}function se(w){if(w===62){const ie=c.toLowerCase();return uy.includes(ie)?(t.consume(w),C):J(w)}return Et(w)&&c.length<8?(t.consume(w),c+=String.fromCharCode(w),se):J(w)}function be(w){return w===93?(t.consume(w),j):J(w)}function j(w){return w===62?(t.consume(w),C):w===45&&o===2?(t.consume(w),j):J(w)}function C(w){return w===null||me(w)?(t.exit("htmlFlowData"),H(w)):(t.consume(w),C)}function H(w){return t.exit("htmlFlow"),i(w)}}function TA(t,i,r){const l=this;return o;function o(c){return me(c)?(t.enter("lineEnding"),t.consume(c),t.exit("lineEnding"),u):r(c)}function u(c){return l.parser.lazy[l.now().line]?r(c):i(c)}}function CA(t,i,r){return l;function l(o){return t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),t.attempt(ul,i,r)}}const EA={name:"htmlText",tokenize:OA};function OA(t,i,r){const l=this;let o,u,c;return p;function p(j){return t.enter("htmlText"),t.enter("htmlTextData"),t.consume(j),m}function m(j){return j===33?(t.consume(j),h):j===47?(t.consume(j),te):j===63?(t.consume(j),I):Et(j)?(t.consume(j),le):r(j)}function h(j){return j===45?(t.consume(j),g):j===91?(t.consume(j),u=0,A):Et(j)?(t.consume(j),P):r(j)}function g(j){return j===45?(t.consume(j),x):r(j)}function y(j){return j===null?r(j):j===45?(t.consume(j),S):me(j)?(c=y,X(j)):(t.consume(j),y)}function S(j){return j===45?(t.consume(j),x):y(j)}function x(j){return j===62?B(j):j===45?S(j):y(j)}function A(j){const C="CDATA[";return j===C.charCodeAt(u++)?(t.consume(j),u===C.length?N:A):r(j)}function N(j){return j===null?r(j):j===93?(t.consume(j),D):me(j)?(c=N,X(j)):(t.consume(j),N)}function D(j){return j===93?(t.consume(j),E):N(j)}function E(j){return j===62?B(j):j===93?(t.consume(j),E):N(j)}function P(j){return j===null||j===62?B(j):me(j)?(c=P,X(j)):(t.consume(j),P)}function I(j){return j===null?r(j):j===63?(t.consume(j),K):me(j)?(c=I,X(j)):(t.consume(j),I)}function K(j){return j===62?B(j):I(j)}function te(j){return Et(j)?(t.consume(j),_):r(j)}function _(j){return j===45||kt(j)?(t.consume(j),_):Q(j)}function Q(j){return me(j)?(c=Q,X(j)):Te(j)?(t.consume(j),Q):B(j)}function le(j){return j===45||kt(j)?(t.consume(j),le):j===47||j===62||Ge(j)?de(j):r(j)}function de(j){return j===47?(t.consume(j),B):j===58||j===95||Et(j)?(t.consume(j),R):me(j)?(c=de,X(j)):Te(j)?(t.consume(j),de):B(j)}function R(j){return j===45||j===46||j===58||j===95||kt(j)?(t.consume(j),R):ee(j)}function ee(j){return j===61?(t.consume(j),J):me(j)?(c=ee,X(j)):Te(j)?(t.consume(j),ee):de(j)}function J(j){return j===null||j===60||j===61||j===62||j===96?r(j):j===34||j===39?(t.consume(j),o=j,re):me(j)?(c=J,X(j)):Te(j)?(t.consume(j),J):(t.consume(j),ae)}function re(j){return j===o?(t.consume(j),o=void 0,Z):j===null?r(j):me(j)?(c=re,X(j)):(t.consume(j),re)}function ae(j){return j===null||j===34||j===39||j===60||j===61||j===96?r(j):j===47||j===62||Ge(j)?de(j):(t.consume(j),ae)}function Z(j){return j===47||j===62||Ge(j)?de(j):r(j)}function B(j){return j===62?(t.consume(j),t.exit("htmlTextData"),t.exit("htmlText"),i):r(j)}function X(j){return t.exit("htmlTextData"),t.enter("lineEnding"),t.consume(j),t.exit("lineEnding"),se}function se(j){return Te(j)?De(t,be,"linePrefix",l.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(j):be(j)}function be(j){return t.enter("htmlTextData"),c(j)}}const Fd={name:"labelEnd",resolveAll:LA,resolveTo:MA,tokenize:zA},DA={tokenize:RA},NA={tokenize:BA},_A={tokenize:IA};function LA(t){let i=-1;const r=[];for(;++i<t.length;){const l=t[i][1];if(r.push(t[i]),l.type==="labelImage"||l.type==="labelLink"||l.type==="labelEnd"){const o=l.type==="labelImage"?4:2;l.type="data",i+=o}}return t.length!==r.length&&Xt(t,0,t.length,r),t}function MA(t,i){let r=t.length,l=0,o,u,c,p;for(;r--;)if(o=t[r][1],u){if(o.type==="link"||o.type==="labelLink"&&o._inactive)break;t[r][0]==="enter"&&o.type==="labelLink"&&(o._inactive=!0)}else if(c){if(t[r][0]==="enter"&&(o.type==="labelImage"||o.type==="labelLink")&&!o._balanced&&(u=r,o.type!=="labelLink")){l=2;break}}else o.type==="labelEnd"&&(c=r);const m={type:t[u][1].type==="labelLink"?"link":"image",start:{...t[u][1].start},end:{...t[t.length-1][1].end}},h={type:"label",start:{...t[u][1].start},end:{...t[c][1].end}},g={type:"labelText",start:{...t[u+l+2][1].end},end:{...t[c-2][1].start}};return p=[["enter",m,i],["enter",h,i]],p=on(p,t.slice(u+1,u+l+3)),p=on(p,[["enter",g,i]]),p=on(p,eo(i.parser.constructs.insideSpan.null,t.slice(u+l+4,c-3),i)),p=on(p,[["exit",g,i],t[c-2],t[c-1],["exit",h,i]]),p=on(p,t.slice(c+1)),p=on(p,[["exit",m,i]]),Xt(t,u,t.length,p),t}function zA(t,i,r){const l=this;let o=l.events.length,u,c;for(;o--;)if((l.events[o][1].type==="labelImage"||l.events[o][1].type==="labelLink")&&!l.events[o][1]._balanced){u=l.events[o][1];break}return p;function p(S){return u?u._inactive?y(S):(c=l.parser.defined.includes(gn(l.sliceSerialize({start:u.end,end:l.now()}))),t.enter("labelEnd"),t.enter("labelMarker"),t.consume(S),t.exit("labelMarker"),t.exit("labelEnd"),m):r(S)}function m(S){return S===40?t.attempt(DA,g,c?g:y)(S):S===91?t.attempt(NA,g,c?h:y)(S):c?g(S):y(S)}function h(S){return t.attempt(_A,g,y)(S)}function g(S){return i(S)}function y(S){return u._balanced=!0,r(S)}}function RA(t,i,r){return l;function l(y){return t.enter("resource"),t.enter("resourceMarker"),t.consume(y),t.exit("resourceMarker"),o}function o(y){return Ge(y)?Wr(t,u)(y):u(y)}function u(y){return y===41?g(y):Xb(t,c,p,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(y)}function c(y){return Ge(y)?Wr(t,m)(y):g(y)}function p(y){return r(y)}function m(y){return y===34||y===39||y===40?Zb(t,h,r,"resourceTitle","resourceTitleMarker","resourceTitleString")(y):g(y)}function h(y){return Ge(y)?Wr(t,g)(y):g(y)}function g(y){return y===41?(t.enter("resourceMarker"),t.consume(y),t.exit("resourceMarker"),t.exit("resource"),i):r(y)}}function BA(t,i,r){const l=this;return o;function o(p){return $b.call(l,t,u,c,"reference","referenceMarker","referenceString")(p)}function u(p){return l.parser.defined.includes(gn(l.sliceSerialize(l.events[l.events.length-1][1]).slice(1,-1)))?i(p):r(p)}function c(p){return r(p)}}function IA(t,i,r){return l;function l(u){return t.enter("reference"),t.enter("referenceMarker"),t.consume(u),t.exit("referenceMarker"),o}function o(u){return u===93?(t.enter("referenceMarker"),t.consume(u),t.exit("referenceMarker"),t.exit("reference"),i):r(u)}}const UA={name:"labelStartImage",resolveAll:Fd.resolveAll,tokenize:PA};function PA(t,i,r){const l=this;return o;function o(p){return t.enter("labelImage"),t.enter("labelImageMarker"),t.consume(p),t.exit("labelImageMarker"),u}function u(p){return p===91?(t.enter("labelMarker"),t.consume(p),t.exit("labelMarker"),t.exit("labelImage"),c):r(p)}function c(p){return p===94&&"_hiddenFootnoteSupport"in l.parser.constructs?r(p):i(p)}}const qA={name:"labelStartLink",resolveAll:Fd.resolveAll,tokenize:HA};function HA(t,i,r){const l=this;return o;function o(c){return t.enter("labelLink"),t.enter("labelMarker"),t.consume(c),t.exit("labelMarker"),t.exit("labelLink"),u}function u(c){return c===94&&"_hiddenFootnoteSupport"in l.parser.constructs?r(c):i(c)}}const Ic={name:"lineEnding",tokenize:FA};function FA(t,i){return r;function r(l){return t.enter("lineEnding"),t.consume(l),t.exit("lineEnding"),De(t,i,"linePrefix")}}const Ps={name:"thematicBreak",tokenize:VA};function VA(t,i,r){let l=0,o;return u;function u(h){return t.enter("thematicBreak"),c(h)}function c(h){return o=h,p(h)}function p(h){return h===o?(t.enter("thematicBreakSequence"),m(h)):l>=3&&(h===null||me(h))?(t.exit("thematicBreak"),i(h)):r(h)}function m(h){return h===o?(t.consume(h),l++,m):(t.exit("thematicBreakSequence"),Te(h)?De(t,p,"whitespace")(h):p(h))}}const It={continuation:{tokenize:KA},exit:$A,name:"list",tokenize:QA},GA={partial:!0,tokenize:ZA},YA={partial:!0,tokenize:XA};function QA(t,i,r){const l=this,o=l.events[l.events.length-1];let u=o&&o[1].type==="linePrefix"?o[2].sliceSerialize(o[1],!0).length:0,c=0;return p;function p(x){const A=l.containerState.type||(x===42||x===43||x===45?"listUnordered":"listOrdered");if(A==="listUnordered"?!l.containerState.marker||x===l.containerState.marker:fd(x)){if(l.containerState.type||(l.containerState.type=A,t.enter(A,{_container:!0})),A==="listUnordered")return t.enter("listItemPrefix"),x===42||x===45?t.check(Ps,r,h)(x):h(x);if(!l.interrupt||x===49)return t.enter("listItemPrefix"),t.enter("listItemValue"),m(x)}return r(x)}function m(x){return fd(x)&&++c<10?(t.consume(x),m):(!l.interrupt||c<2)&&(l.containerState.marker?x===l.containerState.marker:x===41||x===46)?(t.exit("listItemValue"),h(x)):r(x)}function h(x){return t.enter("listItemMarker"),t.consume(x),t.exit("listItemMarker"),l.containerState.marker=l.containerState.marker||x,t.check(ul,l.interrupt?r:g,t.attempt(GA,S,y))}function g(x){return l.containerState.initialBlankLine=!0,u++,S(x)}function y(x){return Te(x)?(t.enter("listItemPrefixWhitespace"),t.consume(x),t.exit("listItemPrefixWhitespace"),S):r(x)}function S(x){return l.containerState.size=u+l.sliceSerialize(t.exit("listItemPrefix"),!0).length,i(x)}}function KA(t,i,r){const l=this;return l.containerState._closeFlow=void 0,t.check(ul,o,u);function o(p){return l.containerState.furtherBlankLines=l.containerState.furtherBlankLines||l.containerState.initialBlankLine,De(t,i,"listItemIndent",l.containerState.size+1)(p)}function u(p){return l.containerState.furtherBlankLines||!Te(p)?(l.containerState.furtherBlankLines=void 0,l.containerState.initialBlankLine=void 0,c(p)):(l.containerState.furtherBlankLines=void 0,l.containerState.initialBlankLine=void 0,t.attempt(YA,i,c)(p))}function c(p){return l.containerState._closeFlow=!0,l.interrupt=void 0,De(t,t.attempt(It,i,r),"linePrefix",l.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(p)}}function XA(t,i,r){const l=this;return De(t,o,"listItemIndent",l.containerState.size+1);function o(u){const c=l.events[l.events.length-1];return c&&c[1].type==="listItemIndent"&&c[2].sliceSerialize(c[1],!0).length===l.containerState.size?i(u):r(u)}}function $A(t){t.exit(this.containerState.type)}function ZA(t,i,r){const l=this;return De(t,o,"listItemPrefixWhitespace",l.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function o(u){const c=l.events[l.events.length-1];return!Te(u)&&c&&c[1].type==="listItemPrefixWhitespace"?i(u):r(u)}}const cy={name:"setextUnderline",resolveTo:WA,tokenize:JA};function WA(t,i){let r=t.length,l,o,u;for(;r--;)if(t[r][0]==="enter"){if(t[r][1].type==="content"){l=r;break}t[r][1].type==="paragraph"&&(o=r)}else t[r][1].type==="content"&&t.splice(r,1),!u&&t[r][1].type==="definition"&&(u=r);const c={type:"setextHeading",start:{...t[l][1].start},end:{...t[t.length-1][1].end}};return t[o][1].type="setextHeadingText",u?(t.splice(o,0,["enter",c,i]),t.splice(u+1,0,["exit",t[l][1],i]),t[l][1].end={...t[u][1].end}):t[l][1]=c,t.push(["exit",c,i]),t}function JA(t,i,r){const l=this;let o;return u;function u(h){let g=l.events.length,y;for(;g--;)if(l.events[g][1].type!=="lineEnding"&&l.events[g][1].type!=="linePrefix"&&l.events[g][1].type!=="content"){y=l.events[g][1].type==="paragraph";break}return!l.parser.lazy[l.now().line]&&(l.interrupt||y)?(t.enter("setextHeadingLine"),o=h,c(h)):r(h)}function c(h){return t.enter("setextHeadingLineSequence"),p(h)}function p(h){return h===o?(t.consume(h),p):(t.exit("setextHeadingLineSequence"),Te(h)?De(t,m,"lineSuffix")(h):m(h))}function m(h){return h===null||me(h)?(t.exit("setextHeadingLine"),i(h)):r(h)}}const e2={tokenize:t2};function t2(t){const i=this,r=t.attempt(ul,l,t.attempt(this.parser.constructs.flowInitial,o,De(t,t.attempt(this.parser.constructs.flow,o,t.attempt(lA,o)),"linePrefix")));return r;function l(u){if(u===null){t.consume(u);return}return t.enter("lineEndingBlank"),t.consume(u),t.exit("lineEndingBlank"),i.currentConstruct=void 0,r}function o(u){if(u===null){t.consume(u);return}return t.enter("lineEnding"),t.consume(u),t.exit("lineEnding"),i.currentConstruct=void 0,r}}const n2={resolveAll:Jb()},a2=Wb("string"),i2=Wb("text");function Wb(t){return{resolveAll:Jb(t==="text"?r2:void 0),tokenize:i};function i(r){const l=this,o=this.parser.constructs[t],u=r.attempt(o,c,p);return c;function c(g){return h(g)?u(g):p(g)}function p(g){if(g===null){r.consume(g);return}return r.enter("data"),r.consume(g),m}function m(g){return h(g)?(r.exit("data"),u(g)):(r.consume(g),m)}function h(g){if(g===null)return!0;const y=o[g];let S=-1;if(y)for(;++S<y.length;){const x=y[S];if(!x.previous||x.previous.call(l,l.previous))return!0}return!1}}}function Jb(t){return i;function i(r,l){let o=-1,u;for(;++o<=r.length;)u===void 0?r[o]&&r[o][1].type==="data"&&(u=o,o++):(!r[o]||r[o][1].type!=="data")&&(o!==u+2&&(r[u][1].end=r[o-1][1].end,r.splice(u+2,o-u-2),o=u+2),u=void 0);return t?t(r,l):r}}function r2(t,i){let r=0;for(;++r<=t.length;)if((r===t.length||t[r][1].type==="lineEnding")&&t[r-1][1].type==="data"){const l=t[r-1][1],o=i.sliceStream(l);let u=o.length,c=-1,p=0,m;for(;u--;){const h=o[u];if(typeof h=="string"){for(c=h.length;h.charCodeAt(c-1)===32;)p++,c--;if(c)break;c=-1}else if(h===-2)m=!0,p++;else if(h!==-1){u++;break}}if(i._contentTypeTextTrailing&&r===t.length&&(p=0),p){const h={type:r===t.length||m||p<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:u?c:l.start._bufferIndex+c,_index:l.start._index+u,line:l.end.line,column:l.end.column-p,offset:l.end.offset-p},end:{...l.end}};l.end={...h.start},l.start.offset===l.end.offset?Object.assign(l,h):(t.splice(r,0,["enter",h,i],["exit",h,i]),r+=2)}r++}return t}const l2={42:It,43:It,45:It,48:It,49:It,50:It,51:It,52:It,53:It,54:It,55:It,56:It,57:It,62:Gb},s2={91:dA},o2={[-2]:Bc,[-1]:Bc,32:Bc},u2={35:yA,42:Ps,45:[cy,Ps],60:SA,61:cy,95:Ps,96:oy,126:oy},c2={38:Qb,92:Yb},d2={[-5]:Ic,[-4]:Ic,[-3]:Ic,33:UA,38:Qb,42:pd,60:[q0,EA],91:qA,92:[hA,Yb],93:Fd,95:pd,96:eA},f2={null:[pd,n2]},p2={null:[42,95]},m2={null:[]},h2=Object.freeze(Object.defineProperty({__proto__:null,attentionMarkers:p2,contentInitial:s2,disable:m2,document:l2,flow:u2,flowInitial:o2,insideSpan:f2,string:c2,text:d2},Symbol.toStringTag,{value:"Module"}));function g2(t,i,r){let l={_bufferIndex:-1,_index:0,line:r&&r.line||1,column:r&&r.column||1,offset:r&&r.offset||0};const o={},u=[];let c=[],p=[];const m={attempt:Q(te),check:Q(_),consume:P,enter:I,exit:K,interrupt:Q(_,{interrupt:!0})},h={code:null,containerState:{},defineSkip:N,events:[],now:A,parser:t,previous:null,sliceSerialize:S,sliceStream:x,write:y};let g=i.tokenize.call(h,m);return i.resolveAll&&u.push(i),h;function y(ee){return c=on(c,ee),D(),c[c.length-1]!==null?[]:(le(i,0),h.events=eo(u,h.events,h),h.events)}function S(ee,J){return b2(x(ee),J)}function x(ee){return y2(c,ee)}function A(){const{_bufferIndex:ee,_index:J,line:re,column:ae,offset:Z}=l;return{_bufferIndex:ee,_index:J,line:re,column:ae,offset:Z}}function N(ee){o[ee.line]=ee.column,R()}function D(){let ee;for(;l._index<c.length;){const J=c[l._index];if(typeof J=="string")for(ee=l._index,l._bufferIndex<0&&(l._bufferIndex=0);l._index===ee&&l._bufferIndex<J.length;)E(J.charCodeAt(l._bufferIndex));else E(J)}}function E(ee){g=g(ee)}function P(ee){me(ee)?(l.line++,l.column=1,l.offset+=ee===-3?2:1,R()):ee!==-1&&(l.column++,l.offset++),l._bufferIndex<0?l._index++:(l._bufferIndex++,l._bufferIndex===c[l._index].length&&(l._bufferIndex=-1,l._index++)),h.previous=ee}function I(ee,J){const re=J||{};return re.type=ee,re.start=A(),h.events.push(["enter",re,h]),p.push(re),re}function K(ee){const J=p.pop();return J.end=A(),h.events.push(["exit",J,h]),J}function te(ee,J){le(ee,J.from)}function _(ee,J){J.restore()}function Q(ee,J){return re;function re(ae,Z,B){let X,se,be,j;return Array.isArray(ae)?H(ae):"tokenize"in ae?H([ae]):C(ae);function C(ce){return ke;function ke(Ue){const Me=Ue!==null&&ce[Ue],Ot=Ue!==null&&ce.null,cn=[...Array.isArray(Me)?Me:Me?[Me]:[],...Array.isArray(Ot)?Ot:Ot?[Ot]:[]];return H(cn)(Ue)}}function H(ce){return X=ce,se=0,ce.length===0?B:w(ce[se])}function w(ce){return ke;function ke(Ue){return j=de(),be=ce,ce.partial||(h.currentConstruct=ce),ce.name&&h.parser.constructs.disable.null.includes(ce.name)?pe():ce.tokenize.call(J?Object.assign(Object.create(h),J):h,m,ie,pe)(Ue)}}function ie(ce){return ee(be,j),Z}function pe(ce){return j.restore(),++se<X.length?w(X[se]):B}}}function le(ee,J){ee.resolveAll&&!u.includes(ee)&&u.push(ee),ee.resolve&&Xt(h.events,J,h.events.length-J,ee.resolve(h.events.slice(J),h)),ee.resolveTo&&(h.events=ee.resolveTo(h.events,h))}function de(){const ee=A(),J=h.previous,re=h.currentConstruct,ae=h.events.length,Z=Array.from(p);return{from:ae,restore:B};function B(){l=ee,h.previous=J,h.currentConstruct=re,h.events.length=ae,p=Z,R()}}function R(){l.line in o&&l.column<2&&(l.column=o[l.line],l.offset+=o[l.line]-1)}}function y2(t,i){const r=i.start._index,l=i.start._bufferIndex,o=i.end._index,u=i.end._bufferIndex;let c;if(r===o)c=[t[r].slice(l,u)];else{if(c=t.slice(r,o),l>-1){const p=c[0];typeof p=="string"?c[0]=p.slice(l):c.shift()}u>0&&c.push(t[o].slice(0,u))}return c}function b2(t,i){let r=-1;const l=[];let o;for(;++r<t.length;){const u=t[r];let c;if(typeof u=="string")c=u;else switch(u){case-5:{c="\r";break}case-4:{c=`
`;break}case-3:{c=`\r
`;break}case-2:{c=i?" ":"	";break}case-1:{if(!i&&o)continue;c=" ";break}default:c=String.fromCharCode(u)}o=u===-2,l.push(c)}return l.join("")}function v2(t){const l={constructs:Fb([h2,...(t||{}).extensions||[]]),content:o(M0),defined:[],document:o(R0),flow:o(e2),lazy:{},string:o(a2),text:o(i2)};return l;function o(u){return c;function c(p){return g2(l,u,p)}}}function x2(t){for(;!Kb(t););return t}const dy=/[\0\t\n\r]/g;function S2(){let t=1,i="",r=!0,l;return o;function o(u,c,p){const m=[];let h,g,y,S,x;for(u=i+(typeof u=="string"?u.toString():new TextDecoder(c||void 0).decode(u)),y=0,i="",r&&(u.charCodeAt(0)===65279&&y++,r=void 0);y<u.length;){if(dy.lastIndex=y,h=dy.exec(u),S=h&&h.index!==void 0?h.index:u.length,x=u.charCodeAt(S),!h){i=u.slice(y);break}if(x===10&&y===S&&l)m.push(-3),l=void 0;else switch(l&&(m.push(-5),l=void 0),y<S&&(m.push(u.slice(y,S)),t+=S-y),x){case 0:{m.push(65533),t++;break}case 9:{for(g=Math.ceil(t/4)*4,m.push(-2);t++<g;)m.push(-1);break}case 10:{m.push(-4),t=1;break}default:l=!0,t=1}y=S+1}return p&&(l&&m.push(-5),i&&m.push(i),m.push(null)),m}}const k2=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function w2(t){return t.replace(k2,A2)}function A2(t,i,r){if(i)return i;if(r.charCodeAt(0)===35){const o=r.charCodeAt(1),u=o===120||o===88;return Vb(r.slice(u?2:1),u?16:10)}return rl(r)||t}const ev={}.hasOwnProperty;function j2(t,i,r){return i&&typeof i=="object"&&(r=i,i=void 0),T2(r)(x2(v2(r).document().write(S2()(t,i,!0))))}function T2(t){const i={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:u(Ka),autolinkProtocol:de,autolinkEmail:de,atxHeading:u(Ya),blockQuote:u(Ot),characterEscape:de,characterReference:de,codeFenced:u(cn),codeFencedFenceInfo:c,codeFencedFenceMeta:c,codeIndented:u(cn,c),codeText:u($i,c),codeTextData:de,data:de,codeFlowValue:de,definition:u(fl),definitionDestinationString:c,definitionLabelString:c,definitionTitleString:c,emphasis:u(An),hardBreakEscape:u(Qa),hardBreakTrailing:u(Qa),htmlFlow:u(pl,c),htmlFlowData:de,htmlText:u(pl,c),htmlTextData:de,image:u(ml),label:c,link:u(Ka),listItem:u(Zi),listItemValue:S,listOrdered:u(Xa,y),listUnordered:u(Xa),paragraph:u(io),reference:w,referenceString:c,resourceDestinationString:c,resourceTitleString:c,setextHeading:u(Ya),strong:u(ro),thematicBreak:u(lo)},exit:{atxHeading:m(),atxHeadingSequence:te,autolink:m(),autolinkEmail:Me,autolinkProtocol:Ue,blockQuote:m(),characterEscapeValue:R,characterReferenceMarkerHexadecimal:pe,characterReferenceMarkerNumeric:pe,characterReferenceValue:ce,characterReference:ke,codeFenced:m(D),codeFencedFence:N,codeFencedFenceInfo:x,codeFencedFenceMeta:A,codeFlowValue:R,codeIndented:m(E),codeText:m(Z),codeTextData:R,data:R,definition:m(),definitionDestinationString:K,definitionLabelString:P,definitionTitleString:I,emphasis:m(),hardBreakEscape:m(J),hardBreakTrailing:m(J),htmlFlow:m(re),htmlFlowData:R,htmlText:m(ae),htmlTextData:R,image:m(X),label:be,labelText:se,lineEnding:ee,link:m(B),listItem:m(),listOrdered:m(),listUnordered:m(),paragraph:m(),referenceString:ie,resourceDestinationString:j,resourceTitleString:C,resource:H,setextHeading:m(le),setextHeadingLineSequence:Q,setextHeadingText:_,strong:m(),thematicBreak:m()}};tv(i,(t||{}).mdastExtensions||[]);const r={};return l;function l(V){let ne={type:"root",children:[]};const ge={stack:[ne],tokenStack:[],config:i,enter:p,exit:h,buffer:c,resume:g,data:r},we=[];let ze=-1;for(;++ze<V.length;)if(V[ze][1].type==="listOrdered"||V[ze][1].type==="listUnordered")if(V[ze][0]==="enter")we.push(ze);else{const Pt=we.pop();ze=o(V,Pt,ze)}for(ze=-1;++ze<V.length;){const Pt=i[V[ze][0]];ev.call(Pt,V[ze][1].type)&&Pt[V[ze][1].type].call(Object.assign({sliceSerialize:V[ze][2].sliceSerialize},ge),V[ze][1])}if(ge.tokenStack.length>0){const Pt=ge.tokenStack[ge.tokenStack.length-1];(Pt[1]||fy).call(ge,void 0,Pt[0])}for(ne.position={start:ga(V.length>0?V[0][1].start:{line:1,column:1,offset:0}),end:ga(V.length>0?V[V.length-2][1].end:{line:1,column:1,offset:0})},ze=-1;++ze<i.transforms.length;)ne=i.transforms[ze](ne)||ne;return ne}function o(V,ne,ge){let we=ne-1,ze=-1,Pt=!1,jn,Tt,ot,Dt;for(;++we<=ge;){const Fe=V[we];switch(Fe[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{Fe[0]==="enter"?ze++:ze--,Dt=void 0;break}case"lineEndingBlank":{Fe[0]==="enter"&&(jn&&!Dt&&!ze&&!ot&&(ot=we),Dt=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:Dt=void 0}if(!ze&&Fe[0]==="enter"&&Fe[1].type==="listItemPrefix"||ze===-1&&Fe[0]==="exit"&&(Fe[1].type==="listUnordered"||Fe[1].type==="listOrdered")){if(jn){let Gn=we;for(Tt=void 0;Gn--;){const dn=V[Gn];if(dn[1].type==="lineEnding"||dn[1].type==="lineEndingBlank"){if(dn[0]==="exit")continue;Tt&&(V[Tt][1].type="lineEndingBlank",Pt=!0),dn[1].type="lineEnding",Tt=Gn}else if(!(dn[1].type==="linePrefix"||dn[1].type==="blockQuotePrefix"||dn[1].type==="blockQuotePrefixWhitespace"||dn[1].type==="blockQuoteMarker"||dn[1].type==="listItemIndent"))break}ot&&(!Tt||ot<Tt)&&(jn._spread=!0),jn.end=Object.assign({},Tt?V[Tt][1].start:Fe[1].end),V.splice(Tt||we,0,["exit",jn,Fe[2]]),we++,ge++}if(Fe[1].type==="listItemPrefix"){const Gn={type:"listItem",_spread:!1,start:Object.assign({},Fe[1].start),end:void 0};jn=Gn,V.splice(we,0,["enter",Gn,Fe[2]]),we++,ge++,ot=void 0,Dt=!0}}}return V[ne][1]._spread=Pt,ge}function u(V,ne){return ge;function ge(we){p.call(this,V(we),we),ne&&ne.call(this,we)}}function c(){this.stack.push({type:"fragment",children:[]})}function p(V,ne,ge){this.stack[this.stack.length-1].children.push(V),this.stack.push(V),this.tokenStack.push([ne,ge||void 0]),V.position={start:ga(ne.start),end:void 0}}function m(V){return ne;function ne(ge){V&&V.call(this,ge),h.call(this,ge)}}function h(V,ne){const ge=this.stack.pop(),we=this.tokenStack.pop();if(we)we[0].type!==V.type&&(ne?ne.call(this,V,we[0]):(we[1]||fy).call(this,V,we[0]));else throw new Error("Cannot close `"+V.type+"` ("+Zr({start:V.start,end:V.end})+"): it’s not open");ge.position.end=ga(V.end)}function g(){return Hd(this.stack.pop())}function y(){this.data.expectingFirstListItemValue=!0}function S(V){if(this.data.expectingFirstListItemValue){const ne=this.stack[this.stack.length-2];ne.start=Number.parseInt(this.sliceSerialize(V),10),this.data.expectingFirstListItemValue=void 0}}function x(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.lang=V}function A(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.meta=V}function N(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function D(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.value=V.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function E(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.value=V.replace(/(\r?\n|\r)$/g,"")}function P(V){const ne=this.resume(),ge=this.stack[this.stack.length-1];ge.label=ne,ge.identifier=gn(this.sliceSerialize(V)).toLowerCase()}function I(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.title=V}function K(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.url=V}function te(V){const ne=this.stack[this.stack.length-1];if(!ne.depth){const ge=this.sliceSerialize(V).length;ne.depth=ge}}function _(){this.data.setextHeadingSlurpLineEnding=!0}function Q(V){const ne=this.stack[this.stack.length-1];ne.depth=this.sliceSerialize(V).codePointAt(0)===61?1:2}function le(){this.data.setextHeadingSlurpLineEnding=void 0}function de(V){const ge=this.stack[this.stack.length-1].children;let we=ge[ge.length-1];(!we||we.type!=="text")&&(we=jt(),we.position={start:ga(V.start),end:void 0},ge.push(we)),this.stack.push(we)}function R(V){const ne=this.stack.pop();ne.value+=this.sliceSerialize(V),ne.position.end=ga(V.end)}function ee(V){const ne=this.stack[this.stack.length-1];if(this.data.atHardBreak){const ge=ne.children[ne.children.length-1];ge.position.end=ga(V.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&i.canContainEols.includes(ne.type)&&(de.call(this,V),R.call(this,V))}function J(){this.data.atHardBreak=!0}function re(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.value=V}function ae(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.value=V}function Z(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.value=V}function B(){const V=this.stack[this.stack.length-1];if(this.data.inReference){const ne=this.data.referenceType||"shortcut";V.type+="Reference",V.referenceType=ne,delete V.url,delete V.title}else delete V.identifier,delete V.label;this.data.referenceType=void 0}function X(){const V=this.stack[this.stack.length-1];if(this.data.inReference){const ne=this.data.referenceType||"shortcut";V.type+="Reference",V.referenceType=ne,delete V.url,delete V.title}else delete V.identifier,delete V.label;this.data.referenceType=void 0}function se(V){const ne=this.sliceSerialize(V),ge=this.stack[this.stack.length-2];ge.label=w2(ne),ge.identifier=gn(ne).toLowerCase()}function be(){const V=this.stack[this.stack.length-1],ne=this.resume(),ge=this.stack[this.stack.length-1];if(this.data.inReference=!0,ge.type==="link"){const we=V.children;ge.children=we}else ge.alt=ne}function j(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.url=V}function C(){const V=this.resume(),ne=this.stack[this.stack.length-1];ne.title=V}function H(){this.data.inReference=void 0}function w(){this.data.referenceType="collapsed"}function ie(V){const ne=this.resume(),ge=this.stack[this.stack.length-1];ge.label=ne,ge.identifier=gn(this.sliceSerialize(V)).toLowerCase(),this.data.referenceType="full"}function pe(V){this.data.characterReferenceType=V.type}function ce(V){const ne=this.sliceSerialize(V),ge=this.data.characterReferenceType;let we;ge?(we=Vb(ne,ge==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):we=rl(ne);const ze=this.stack[this.stack.length-1];ze.value+=we}function ke(V){const ne=this.stack.pop();ne.position.end=ga(V.end)}function Ue(V){R.call(this,V);const ne=this.stack[this.stack.length-1];ne.url=this.sliceSerialize(V)}function Me(V){R.call(this,V);const ne=this.stack[this.stack.length-1];ne.url="mailto:"+this.sliceSerialize(V)}function Ot(){return{type:"blockquote",children:[]}}function cn(){return{type:"code",lang:null,meta:null,value:""}}function $i(){return{type:"inlineCode",value:""}}function fl(){return{type:"definition",identifier:"",label:null,title:null,url:""}}function An(){return{type:"emphasis",children:[]}}function Ya(){return{type:"heading",depth:0,children:[]}}function Qa(){return{type:"break"}}function pl(){return{type:"html",value:""}}function ml(){return{type:"image",title:null,url:"",alt:null}}function Ka(){return{type:"link",title:null,url:"",children:[]}}function Xa(V){return{type:"list",ordered:V.type==="listOrdered",start:null,spread:V._spread,children:[]}}function Zi(V){return{type:"listItem",spread:V._spread,checked:null,children:[]}}function io(){return{type:"paragraph",children:[]}}function ro(){return{type:"strong",children:[]}}function jt(){return{type:"text",value:""}}function lo(){return{type:"thematicBreak"}}}function ga(t){return{line:t.line,column:t.column,offset:t.offset}}function tv(t,i){let r=-1;for(;++r<i.length;){const l=i[r];Array.isArray(l)?tv(t,l):C2(t,l)}}function C2(t,i){let r;for(r in i)if(ev.call(i,r))switch(r){case"canContainEols":{const l=i[r];l&&t[r].push(...l);break}case"transforms":{const l=i[r];l&&t[r].push(...l);break}case"enter":case"exit":{const l=i[r];l&&Object.assign(t[r],l);break}}}function fy(t,i){throw t?new Error("Cannot close `"+t.type+"` ("+Zr({start:t.start,end:t.end})+"): a different token (`"+i.type+"`, "+Zr({start:i.start,end:i.end})+") is open"):new Error("Cannot close document, a token (`"+i.type+"`, "+Zr({start:i.start,end:i.end})+") is still open")}function E2(t){const i=this;i.parser=r;function r(l){return j2(l,{...i.data("settings"),...t,extensions:i.data("micromarkExtensions")||[],mdastExtensions:i.data("fromMarkdownExtensions")||[]})}}function O2(t,i){const r={type:"element",tagName:"blockquote",properties:{},children:t.wrap(t.all(i),!0)};return t.patch(i,r),t.applyData(i,r)}function D2(t,i){const r={type:"element",tagName:"br",properties:{},children:[]};return t.patch(i,r),[t.applyData(i,r),{type:"text",value:`
`}]}function N2(t,i){const r=i.value?i.value+`
`:"",l={},o=i.lang?i.lang.split(/\s+/):[];o.length>0&&(l.className=["language-"+o[0]]);let u={type:"element",tagName:"code",properties:l,children:[{type:"text",value:r}]};return i.meta&&(u.data={meta:i.meta}),t.patch(i,u),u=t.applyData(i,u),u={type:"element",tagName:"pre",properties:{},children:[u]},t.patch(i,u),u}function _2(t,i){const r={type:"element",tagName:"del",properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}function L2(t,i){const r={type:"element",tagName:"em",properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}function M2(t,i){const r=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",l=String(i.identifier).toUpperCase(),o=Ki(l.toLowerCase()),u=t.footnoteOrder.indexOf(l);let c,p=t.footnoteCounts.get(l);p===void 0?(p=0,t.footnoteOrder.push(l),c=t.footnoteOrder.length):c=u+1,p+=1,t.footnoteCounts.set(l,p);const m={type:"element",tagName:"a",properties:{href:"#"+r+"fn-"+o,id:r+"fnref-"+o+(p>1?"-"+p:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(c)}]};t.patch(i,m);const h={type:"element",tagName:"sup",properties:{},children:[m]};return t.patch(i,h),t.applyData(i,h)}function z2(t,i){const r={type:"element",tagName:"h"+i.depth,properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}function R2(t,i){if(t.options.allowDangerousHtml){const r={type:"raw",value:i.value};return t.patch(i,r),t.applyData(i,r)}}function nv(t,i){const r=i.referenceType;let l="]";if(r==="collapsed"?l+="[]":r==="full"&&(l+="["+(i.label||i.identifier)+"]"),i.type==="imageReference")return[{type:"text",value:"!["+i.alt+l}];const o=t.all(i),u=o[0];u&&u.type==="text"?u.value="["+u.value:o.unshift({type:"text",value:"["});const c=o[o.length-1];return c&&c.type==="text"?c.value+=l:o.push({type:"text",value:l}),o}function B2(t,i){const r=String(i.identifier).toUpperCase(),l=t.definitionById.get(r);if(!l)return nv(t,i);const o={src:Ki(l.url||""),alt:i.alt};l.title!==null&&l.title!==void 0&&(o.title=l.title);const u={type:"element",tagName:"img",properties:o,children:[]};return t.patch(i,u),t.applyData(i,u)}function I2(t,i){const r={src:Ki(i.url)};i.alt!==null&&i.alt!==void 0&&(r.alt=i.alt),i.title!==null&&i.title!==void 0&&(r.title=i.title);const l={type:"element",tagName:"img",properties:r,children:[]};return t.patch(i,l),t.applyData(i,l)}function U2(t,i){const r={type:"text",value:i.value.replace(/\r?\n|\r/g," ")};t.patch(i,r);const l={type:"element",tagName:"code",properties:{},children:[r]};return t.patch(i,l),t.applyData(i,l)}function P2(t,i){const r=String(i.identifier).toUpperCase(),l=t.definitionById.get(r);if(!l)return nv(t,i);const o={href:Ki(l.url||"")};l.title!==null&&l.title!==void 0&&(o.title=l.title);const u={type:"element",tagName:"a",properties:o,children:t.all(i)};return t.patch(i,u),t.applyData(i,u)}function q2(t,i){const r={href:Ki(i.url)};i.title!==null&&i.title!==void 0&&(r.title=i.title);const l={type:"element",tagName:"a",properties:r,children:t.all(i)};return t.patch(i,l),t.applyData(i,l)}function H2(t,i,r){const l=t.all(i),o=r?F2(r):av(i),u={},c=[];if(typeof i.checked=="boolean"){const g=l[0];let y;g&&g.type==="element"&&g.tagName==="p"?y=g:(y={type:"element",tagName:"p",properties:{},children:[]},l.unshift(y)),y.children.length>0&&y.children.unshift({type:"text",value:" "}),y.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:i.checked,disabled:!0},children:[]}),u.className=["task-list-item"]}let p=-1;for(;++p<l.length;){const g=l[p];(o||p!==0||g.type!=="element"||g.tagName!=="p")&&c.push({type:"text",value:`
`}),g.type==="element"&&g.tagName==="p"&&!o?c.push(...g.children):c.push(g)}const m=l[l.length-1];m&&(o||m.type!=="element"||m.tagName!=="p")&&c.push({type:"text",value:`
`});const h={type:"element",tagName:"li",properties:u,children:c};return t.patch(i,h),t.applyData(i,h)}function F2(t){let i=!1;if(t.type==="list"){i=t.spread||!1;const r=t.children;let l=-1;for(;!i&&++l<r.length;)i=av(r[l])}return i}function av(t){const i=t.spread;return i??t.children.length>1}function V2(t,i){const r={},l=t.all(i);let o=-1;for(typeof i.start=="number"&&i.start!==1&&(r.start=i.start);++o<l.length;){const c=l[o];if(c.type==="element"&&c.tagName==="li"&&c.properties&&Array.isArray(c.properties.className)&&c.properties.className.includes("task-list-item")){r.className=["contains-task-list"];break}}const u={type:"element",tagName:i.ordered?"ol":"ul",properties:r,children:t.wrap(l,!0)};return t.patch(i,u),t.applyData(i,u)}function G2(t,i){const r={type:"element",tagName:"p",properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}function Y2(t,i){const r={type:"root",children:t.wrap(t.all(i))};return t.patch(i,r),t.applyData(i,r)}function Q2(t,i){const r={type:"element",tagName:"strong",properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}function K2(t,i){const r=t.all(i),l=r.shift(),o=[];if(l){const c={type:"element",tagName:"thead",properties:{},children:t.wrap([l],!0)};t.patch(i.children[0],c),o.push(c)}if(r.length>0){const c={type:"element",tagName:"tbody",properties:{},children:t.wrap(r,!0)},p=Id(i.children[1]),m=Rb(i.children[i.children.length-1]);p&&m&&(c.position={start:p,end:m}),o.push(c)}const u={type:"element",tagName:"table",properties:{},children:t.wrap(o,!0)};return t.patch(i,u),t.applyData(i,u)}function X2(t,i,r){const l=r?r.children:void 0,u=(l?l.indexOf(i):1)===0?"th":"td",c=r&&r.type==="table"?r.align:void 0,p=c?c.length:i.children.length;let m=-1;const h=[];for(;++m<p;){const y=i.children[m],S={},x=c?c[m]:void 0;x&&(S.align=x);let A={type:"element",tagName:u,properties:S,children:[]};y&&(A.children=t.all(y),t.patch(y,A),A=t.applyData(y,A)),h.push(A)}const g={type:"element",tagName:"tr",properties:{},children:t.wrap(h,!0)};return t.patch(i,g),t.applyData(i,g)}function $2(t,i){const r={type:"element",tagName:"td",properties:{},children:t.all(i)};return t.patch(i,r),t.applyData(i,r)}const py=9,my=32;function Z2(t){const i=String(t),r=/\r?\n|\r/g;let l=r.exec(i),o=0;const u=[];for(;l;)u.push(hy(i.slice(o,l.index),o>0,!0),l[0]),o=l.index+l[0].length,l=r.exec(i);return u.push(hy(i.slice(o),o>0,!1)),u.join("")}function hy(t,i,r){let l=0,o=t.length;if(i){let u=t.codePointAt(l);for(;u===py||u===my;)l++,u=t.codePointAt(l)}if(r){let u=t.codePointAt(o-1);for(;u===py||u===my;)o--,u=t.codePointAt(o-1)}return o>l?t.slice(l,o):""}function W2(t,i){const r={type:"text",value:Z2(String(i.value))};return t.patch(i,r),t.applyData(i,r)}function J2(t,i){const r={type:"element",tagName:"hr",properties:{},children:[]};return t.patch(i,r),t.applyData(i,r)}const ej={blockquote:O2,break:D2,code:N2,delete:_2,emphasis:L2,footnoteReference:M2,heading:z2,html:R2,imageReference:B2,image:I2,inlineCode:U2,linkReference:P2,link:q2,listItem:H2,list:V2,paragraph:G2,root:Y2,strong:Q2,table:K2,tableCell:$2,tableRow:X2,text:W2,thematicBreak:J2,toml:_s,yaml:_s,definition:_s,footnoteDefinition:_s};function _s(){}const iv=-1,to=0,Jr=1,Ys=2,Vd=3,Gd=4,Yd=5,Qd=6,rv=7,lv=8,gy=typeof self=="object"?self:globalThis,tj=(t,i)=>{const r=(o,u)=>(t.set(u,o),o),l=o=>{if(t.has(o))return t.get(o);const[u,c]=i[o];switch(u){case to:case iv:return r(c,o);case Jr:{const p=r([],o);for(const m of c)p.push(l(m));return p}case Ys:{const p=r({},o);for(const[m,h]of c)p[l(m)]=l(h);return p}case Vd:return r(new Date(c),o);case Gd:{const{source:p,flags:m}=c;return r(new RegExp(p,m),o)}case Yd:{const p=r(new Map,o);for(const[m,h]of c)p.set(l(m),l(h));return p}case Qd:{const p=r(new Set,o);for(const m of c)p.add(l(m));return p}case rv:{const{name:p,message:m}=c;return r(new gy[p](m),o)}case lv:return r(BigInt(c),o);case"BigInt":return r(Object(BigInt(c)),o);case"ArrayBuffer":return r(new Uint8Array(c).buffer,c);case"DataView":{const{buffer:p}=new Uint8Array(c);return r(new DataView(p),c)}}return r(new gy[u](c),o)};return l},yy=t=>tj(new Map,t)(0),Ri="",{toString:nj}={},{keys:aj}=Object,$r=t=>{const i=typeof t;if(i!=="object"||!t)return[to,i];const r=nj.call(t).slice(8,-1);switch(r){case"Array":return[Jr,Ri];case"Object":return[Ys,Ri];case"Date":return[Vd,Ri];case"RegExp":return[Gd,Ri];case"Map":return[Yd,Ri];case"Set":return[Qd,Ri];case"DataView":return[Jr,r]}return r.includes("Array")?[Jr,r]:r.includes("Error")?[rv,r]:[Ys,r]},Ls=([t,i])=>t===to&&(i==="function"||i==="symbol"),ij=(t,i,r,l)=>{const o=(c,p)=>{const m=l.push(c)-1;return r.set(p,m),m},u=c=>{if(r.has(c))return r.get(c);let[p,m]=$r(c);switch(p){case to:{let g=c;switch(m){case"bigint":p=lv,g=c.toString();break;case"function":case"symbol":if(t)throw new TypeError("unable to serialize "+m);g=null;break;case"undefined":return o([iv],c)}return o([p,g],c)}case Jr:{if(m){let S=c;return m==="DataView"?S=new Uint8Array(c.buffer):m==="ArrayBuffer"&&(S=new Uint8Array(c)),o([m,[...S]],c)}const g=[],y=o([p,g],c);for(const S of c)g.push(u(S));return y}case Ys:{if(m)switch(m){case"BigInt":return o([m,c.toString()],c);case"Boolean":case"Number":case"String":return o([m,c.valueOf()],c)}if(i&&"toJSON"in c)return u(c.toJSON());const g=[],y=o([p,g],c);for(const S of aj(c))(t||!Ls($r(c[S])))&&g.push([u(S),u(c[S])]);return y}case Vd:return o([p,c.toISOString()],c);case Gd:{const{source:g,flags:y}=c;return o([p,{source:g,flags:y}],c)}case Yd:{const g=[],y=o([p,g],c);for(const[S,x]of c)(t||!(Ls($r(S))||Ls($r(x))))&&g.push([u(S),u(x)]);return y}case Qd:{const g=[],y=o([p,g],c);for(const S of c)(t||!Ls($r(S)))&&g.push(u(S));return y}}const{message:h}=c;return o([p,{name:m,message:h}],c)};return u},by=(t,{json:i,lossy:r}={})=>{const l=[];return ij(!(i||r),!!i,new Map,l)(t),l},Qs=typeof structuredClone=="function"?(t,i)=>i&&("json"in i||"lossy"in i)?yy(by(t,i)):structuredClone(t):(t,i)=>yy(by(t,i));function rj(t,i){const r=[{type:"text",value:"↩"}];return i>1&&r.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(i)}]}),r}function lj(t,i){return"Back to reference "+(t+1)+(i>1?"-"+i:"")}function sj(t){const i=typeof t.options.clobberPrefix=="string"?t.options.clobberPrefix:"user-content-",r=t.options.footnoteBackContent||rj,l=t.options.footnoteBackLabel||lj,o=t.options.footnoteLabel||"Footnotes",u=t.options.footnoteLabelTagName||"h2",c=t.options.footnoteLabelProperties||{className:["sr-only"]},p=[];let m=-1;for(;++m<t.footnoteOrder.length;){const h=t.footnoteById.get(t.footnoteOrder[m]);if(!h)continue;const g=t.all(h),y=String(h.identifier).toUpperCase(),S=Ki(y.toLowerCase());let x=0;const A=[],N=t.footnoteCounts.get(y);for(;N!==void 0&&++x<=N;){A.length>0&&A.push({type:"text",value:" "});let P=typeof r=="string"?r:r(m,x);typeof P=="string"&&(P={type:"text",value:P}),A.push({type:"element",tagName:"a",properties:{href:"#"+i+"fnref-"+S+(x>1?"-"+x:""),dataFootnoteBackref:"",ariaLabel:typeof l=="string"?l:l(m,x),className:["data-footnote-backref"]},children:Array.isArray(P)?P:[P]})}const D=g[g.length-1];if(D&&D.type==="element"&&D.tagName==="p"){const P=D.children[D.children.length-1];P&&P.type==="text"?P.value+=" ":D.children.push({type:"text",value:" "}),D.children.push(...A)}else g.push(...A);const E={type:"element",tagName:"li",properties:{id:i+"fn-"+S},children:t.wrap(g,!0)};t.patch(h,E),p.push(E)}if(p.length!==0)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:u,properties:{...Qs(c),id:"footnote-label"},children:[{type:"text",value:o}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:t.wrap(p,!0)},{type:"text",value:`
`}]}}const no=(function(t){if(t==null)return dj;if(typeof t=="function")return ao(t);if(typeof t=="object")return Array.isArray(t)?oj(t):uj(t);if(typeof t=="string")return cj(t);throw new Error("Expected function, string, or object as test")});function oj(t){const i=[];let r=-1;for(;++r<t.length;)i[r]=no(t[r]);return ao(l);function l(...o){let u=-1;for(;++u<i.length;)if(i[u].apply(this,o))return!0;return!1}}function uj(t){const i=t;return ao(r);function r(l){const o=l;let u;for(u in t)if(o[u]!==i[u])return!1;return!0}}function cj(t){return ao(i);function i(r){return r&&r.type===t}}function ao(t){return i;function i(r,l,o){return!!(fj(r)&&t.call(this,r,typeof l=="number"?l:void 0,o||void 0))}}function dj(){return!0}function fj(t){return t!==null&&typeof t=="object"&&"type"in t}const sv=[],pj=!0,md=!1,mj="skip";function ov(t,i,r,l){let o;typeof i=="function"&&typeof r!="function"?(l=r,r=i):o=i;const u=no(o),c=l?-1:1;p(t,void 0,[])();function p(m,h,g){const y=m&&typeof m=="object"?m:{};if(typeof y.type=="string"){const x=typeof y.tagName=="string"?y.tagName:typeof y.name=="string"?y.name:void 0;Object.defineProperty(S,"name",{value:"node ("+(m.type+(x?"<"+x+">":""))+")"})}return S;function S(){let x=sv,A,N,D;if((!i||u(m,h,g[g.length-1]||void 0))&&(x=hj(r(m,g)),x[0]===md))return x;if("children"in m&&m.children){const E=m;if(E.children&&x[0]!==mj)for(N=(l?E.children.length:-1)+c,D=g.concat(E);N>-1&&N<E.children.length;){const P=E.children[N];if(A=p(P,N,D)(),A[0]===md)return A;N=typeof A[1]=="number"?A[1]:N+c}}return x}}}function hj(t){return Array.isArray(t)?t:typeof t=="number"?[pj,t]:t==null?sv:[t]}function Kd(t,i,r,l){let o,u,c;typeof i=="function"&&typeof r!="function"?(u=void 0,c=i,o=r):(u=i,c=r,o=l),ov(t,u,p,o);function p(m,h){const g=h[h.length-1],y=g?g.children.indexOf(m):void 0;return c(m,y,g)}}const hd={}.hasOwnProperty,gj={};function yj(t,i){const r=i||gj,l=new Map,o=new Map,u=new Map,c={...ej,...r.handlers},p={all:h,applyData:vj,definitionById:l,footnoteById:o,footnoteCounts:u,footnoteOrder:[],handlers:c,one:m,options:r,patch:bj,wrap:Sj};return Kd(t,function(g){if(g.type==="definition"||g.type==="footnoteDefinition"){const y=g.type==="definition"?l:o,S=String(g.identifier).toUpperCase();y.has(S)||y.set(S,g)}}),p;function m(g,y){const S=g.type,x=p.handlers[S];if(hd.call(p.handlers,S)&&x)return x(p,g,y);if(p.options.passThrough&&p.options.passThrough.includes(S)){if("children"in g){const{children:N,...D}=g,E=Qs(D);return E.children=p.all(g),E}return Qs(g)}return(p.options.unknownHandler||xj)(p,g,y)}function h(g){const y=[];if("children"in g){const S=g.children;let x=-1;for(;++x<S.length;){const A=p.one(S[x],g);if(A){if(x&&S[x-1].type==="break"&&(!Array.isArray(A)&&A.type==="text"&&(A.value=vy(A.value)),!Array.isArray(A)&&A.type==="element")){const N=A.children[0];N&&N.type==="text"&&(N.value=vy(N.value))}Array.isArray(A)?y.push(...A):y.push(A)}}}return y}}function bj(t,i){t.position&&(i.position=l0(t))}function vj(t,i){let r=i;if(t&&t.data){const l=t.data.hName,o=t.data.hChildren,u=t.data.hProperties;if(typeof l=="string")if(r.type==="element")r.tagName=l;else{const c="children"in r?r.children:[r];r={type:"element",tagName:l,properties:{},children:c}}r.type==="element"&&u&&Object.assign(r.properties,Qs(u)),"children"in r&&r.children&&o!==null&&o!==void 0&&(r.children=o)}return r}function xj(t,i){const r=i.data||{},l="value"in i&&!(hd.call(r,"hProperties")||hd.call(r,"hChildren"))?{type:"text",value:i.value}:{type:"element",tagName:"div",properties:{},children:t.all(i)};return t.patch(i,l),t.applyData(i,l)}function Sj(t,i){const r=[];let l=-1;for(i&&r.push({type:"text",value:`
`});++l<t.length;)l&&r.push({type:"text",value:`
`}),r.push(t[l]);return i&&t.length>0&&r.push({type:"text",value:`
`}),r}function vy(t){let i=0,r=t.charCodeAt(i);for(;r===9||r===32;)i++,r=t.charCodeAt(i);return t.slice(i)}function xy(t,i){const r=yj(t,i),l=r.one(t,void 0),o=sj(r),u=Array.isArray(l)?{type:"root",children:l}:l||{type:"root",children:[]};return o&&u.children.push({type:"text",value:`
`},o),u}function kj(t,i){return t&&"run"in t?async function(r,l){const o=xy(r,{file:l,...i});await t.run(o,l)}:function(r,l){return xy(r,{file:l,...t||i})}}function Sy(t){if(t)throw t}var Uc,ky;function wj(){if(ky)return Uc;ky=1;var t=Object.prototype.hasOwnProperty,i=Object.prototype.toString,r=Object.defineProperty,l=Object.getOwnPropertyDescriptor,o=function(h){return typeof Array.isArray=="function"?Array.isArray(h):i.call(h)==="[object Array]"},u=function(h){if(!h||i.call(h)!=="[object Object]")return!1;var g=t.call(h,"constructor"),y=h.constructor&&h.constructor.prototype&&t.call(h.constructor.prototype,"isPrototypeOf");if(h.constructor&&!g&&!y)return!1;var S;for(S in h);return typeof S>"u"||t.call(h,S)},c=function(h,g){r&&g.name==="__proto__"?r(h,g.name,{enumerable:!0,configurable:!0,value:g.newValue,writable:!0}):h[g.name]=g.newValue},p=function(h,g){if(g==="__proto__")if(t.call(h,g)){if(l)return l(h,g).value}else return;return h[g]};return Uc=function m(){var h,g,y,S,x,A,N=arguments[0],D=1,E=arguments.length,P=!1;for(typeof N=="boolean"&&(P=N,N=arguments[1]||{},D=2),(N==null||typeof N!="object"&&typeof N!="function")&&(N={});D<E;++D)if(h=arguments[D],h!=null)for(g in h)y=p(N,g),S=p(h,g),N!==S&&(P&&S&&(u(S)||(x=o(S)))?(x?(x=!1,A=y&&o(y)?y:[]):A=y&&u(y)?y:{},c(N,{name:g,newValue:m(P,A,S)})):typeof S<"u"&&c(N,{name:g,newValue:S}));return N},Uc}var Aj=wj();const Pc=Fi(Aj);function gd(t){if(typeof t!="object"||t===null)return!1;const i=Object.getPrototypeOf(t);return(i===null||i===Object.prototype||Object.getPrototypeOf(i)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)}function jj(){const t=[],i={run:r,use:l};return i;function r(...o){let u=-1;const c=o.pop();if(typeof c!="function")throw new TypeError("Expected function as last argument, not "+c);p(null,...o);function p(m,...h){const g=t[++u];let y=-1;if(m){c(m);return}for(;++y<o.length;)(h[y]===null||h[y]===void 0)&&(h[y]=o[y]);o=h,g?Tj(g,p)(...h):c(null,...h)}}function l(o){if(typeof o!="function")throw new TypeError("Expected `middelware` to be a function, not "+o);return t.push(o),i}}function Tj(t,i){let r;return l;function l(...c){const p=t.length>c.length;let m;p&&c.push(o);try{m=t.apply(this,c)}catch(h){const g=h;if(p&&r)throw g;return o(g)}p||(m&&m.then&&typeof m.then=="function"?m.then(u,o):m instanceof Error?o(m):u(m))}function o(c,...p){r||(r=!0,i(c,...p))}function u(c){o(null,c)}}const Sn={basename:Cj,dirname:Ej,extname:Oj,join:Dj,sep:"/"};function Cj(t,i){if(i!==void 0&&typeof i!="string")throw new TypeError('"ext" argument must be a string');cl(t);let r=0,l=-1,o=t.length,u;if(i===void 0||i.length===0||i.length>t.length){for(;o--;)if(t.codePointAt(o)===47){if(u){r=o+1;break}}else l<0&&(u=!0,l=o+1);return l<0?"":t.slice(r,l)}if(i===t)return"";let c=-1,p=i.length-1;for(;o--;)if(t.codePointAt(o)===47){if(u){r=o+1;break}}else c<0&&(u=!0,c=o+1),p>-1&&(t.codePointAt(o)===i.codePointAt(p--)?p<0&&(l=o):(p=-1,l=c));return r===l?l=c:l<0&&(l=t.length),t.slice(r,l)}function Ej(t){if(cl(t),t.length===0)return".";let i=-1,r=t.length,l;for(;--r;)if(t.codePointAt(r)===47){if(l){i=r;break}}else l||(l=!0);return i<0?t.codePointAt(0)===47?"/":".":i===1&&t.codePointAt(0)===47?"//":t.slice(0,i)}function Oj(t){cl(t);let i=t.length,r=-1,l=0,o=-1,u=0,c;for(;i--;){const p=t.codePointAt(i);if(p===47){if(c){l=i+1;break}continue}r<0&&(c=!0,r=i+1),p===46?o<0?o=i:u!==1&&(u=1):o>-1&&(u=-1)}return o<0||r<0||u===0||u===1&&o===r-1&&o===l+1?"":t.slice(o,r)}function Dj(...t){let i=-1,r;for(;++i<t.length;)cl(t[i]),t[i]&&(r=r===void 0?t[i]:r+"/"+t[i]);return r===void 0?".":Nj(r)}function Nj(t){cl(t);const i=t.codePointAt(0)===47;let r=_j(t,!i);return r.length===0&&!i&&(r="."),r.length>0&&t.codePointAt(t.length-1)===47&&(r+="/"),i?"/"+r:r}function _j(t,i){let r="",l=0,o=-1,u=0,c=-1,p,m;for(;++c<=t.length;){if(c<t.length)p=t.codePointAt(c);else{if(p===47)break;p=47}if(p===47){if(!(o===c-1||u===1))if(o!==c-1&&u===2){if(r.length<2||l!==2||r.codePointAt(r.length-1)!==46||r.codePointAt(r.length-2)!==46){if(r.length>2){if(m=r.lastIndexOf("/"),m!==r.length-1){m<0?(r="",l=0):(r=r.slice(0,m),l=r.length-1-r.lastIndexOf("/")),o=c,u=0;continue}}else if(r.length>0){r="",l=0,o=c,u=0;continue}}i&&(r=r.length>0?r+"/..":"..",l=2)}else r.length>0?r+="/"+t.slice(o+1,c):r=t.slice(o+1,c),l=c-o-1;o=c,u=0}else p===46&&u>-1?u++:u=-1}return r}function cl(t){if(typeof t!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(t))}const Lj={cwd:Mj};function Mj(){return"/"}function yd(t){return!!(t!==null&&typeof t=="object"&&"href"in t&&t.href&&"protocol"in t&&t.protocol&&t.auth===void 0)}function zj(t){if(typeof t=="string")t=new URL(t);else if(!yd(t)){const i=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+t+"`");throw i.code="ERR_INVALID_ARG_TYPE",i}if(t.protocol!=="file:"){const i=new TypeError("The URL must be of scheme file");throw i.code="ERR_INVALID_URL_SCHEME",i}return Rj(t)}function Rj(t){if(t.hostname!==""){const l=new TypeError('File URL host must be "localhost" or empty on darwin');throw l.code="ERR_INVALID_FILE_URL_HOST",l}const i=t.pathname;let r=-1;for(;++r<i.length;)if(i.codePointAt(r)===37&&i.codePointAt(r+1)===50){const l=i.codePointAt(r+2);if(l===70||l===102){const o=new TypeError("File URL path must not include encoded / characters");throw o.code="ERR_INVALID_FILE_URL_PATH",o}}return decodeURIComponent(i)}const qc=["history","path","basename","stem","extname","dirname"];class uv{constructor(i){let r;i?yd(i)?r={path:i}:typeof i=="string"||Bj(i)?r={value:i}:r=i:r={},this.cwd="cwd"in r?"":Lj.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let l=-1;for(;++l<qc.length;){const u=qc[l];u in r&&r[u]!==void 0&&r[u]!==null&&(this[u]=u==="history"?[...r[u]]:r[u])}let o;for(o in r)qc.includes(o)||(this[o]=r[o])}get basename(){return typeof this.path=="string"?Sn.basename(this.path):void 0}set basename(i){Fc(i,"basename"),Hc(i,"basename"),this.path=Sn.join(this.dirname||"",i)}get dirname(){return typeof this.path=="string"?Sn.dirname(this.path):void 0}set dirname(i){wy(this.basename,"dirname"),this.path=Sn.join(i||"",this.basename)}get extname(){return typeof this.path=="string"?Sn.extname(this.path):void 0}set extname(i){if(Hc(i,"extname"),wy(this.dirname,"extname"),i){if(i.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(i.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=Sn.join(this.dirname,this.stem+(i||""))}get path(){return this.history[this.history.length-1]}set path(i){yd(i)&&(i=zj(i)),Fc(i,"path"),this.path!==i&&this.history.push(i)}get stem(){return typeof this.path=="string"?Sn.basename(this.path,this.extname):void 0}set stem(i){Fc(i,"stem"),Hc(i,"stem"),this.path=Sn.join(this.dirname||"",i+(this.extname||""))}fail(i,r,l){const o=this.message(i,r,l);throw o.fatal=!0,o}info(i,r,l){const o=this.message(i,r,l);return o.fatal=void 0,o}message(i,r,l){const o=new At(i,r,l);return this.path&&(o.name=this.path+":"+o.name,o.file=this.path),o.fatal=!1,this.messages.push(o),o}toString(i){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(i||void 0).decode(this.value)}}function Hc(t,i){if(t&&t.includes(Sn.sep))throw new Error("`"+i+"` cannot be a path: did not expect `"+Sn.sep+"`")}function Fc(t,i){if(!t)throw new Error("`"+i+"` cannot be empty")}function wy(t,i){if(!t)throw new Error("Setting `"+i+"` requires `path` to be set too")}function Bj(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const Ij=(function(t){const l=this.constructor.prototype,o=l[t],u=function(){return o.apply(u,arguments)};return Object.setPrototypeOf(u,l),u}),Uj={}.hasOwnProperty;class Xd extends Ij{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=jj()}copy(){const i=new Xd;let r=-1;for(;++r<this.attachers.length;){const l=this.attachers[r];i.use(...l)}return i.data(Pc(!0,{},this.namespace)),i}data(i,r){return typeof i=="string"?arguments.length===2?(Yc("data",this.frozen),this.namespace[i]=r,this):Uj.call(this.namespace,i)&&this.namespace[i]||void 0:i?(Yc("data",this.frozen),this.namespace=i,this):this.namespace}freeze(){if(this.frozen)return this;const i=this;for(;++this.freezeIndex<this.attachers.length;){const[r,...l]=this.attachers[this.freezeIndex];if(l[0]===!1)continue;l[0]===!0&&(l[0]=void 0);const o=r.call(i,...l);typeof o=="function"&&this.transformers.use(o)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(i){this.freeze();const r=Ms(i),l=this.parser||this.Parser;return Vc("parse",l),l(String(r),r)}process(i,r){const l=this;return this.freeze(),Vc("process",this.parser||this.Parser),Gc("process",this.compiler||this.Compiler),r?o(void 0,r):new Promise(o);function o(u,c){const p=Ms(i),m=l.parse(p);l.run(m,p,function(g,y,S){if(g||!y||!S)return h(g);const x=y,A=l.stringify(x,S);Hj(A)?S.value=A:S.result=A,h(g,S)});function h(g,y){g||!y?c(g):u?u(y):r(void 0,y)}}}processSync(i){let r=!1,l;return this.freeze(),Vc("processSync",this.parser||this.Parser),Gc("processSync",this.compiler||this.Compiler),this.process(i,o),jy("processSync","process",r),l;function o(u,c){r=!0,Sy(u),l=c}}run(i,r,l){Ay(i),this.freeze();const o=this.transformers;return!l&&typeof r=="function"&&(l=r,r=void 0),l?u(void 0,l):new Promise(u);function u(c,p){const m=Ms(r);o.run(i,m,h);function h(g,y,S){const x=y||i;g?p(g):c?c(x):l(void 0,x,S)}}}runSync(i,r){let l=!1,o;return this.run(i,r,u),jy("runSync","run",l),o;function u(c,p){Sy(c),o=p,l=!0}}stringify(i,r){this.freeze();const l=Ms(r),o=this.compiler||this.Compiler;return Gc("stringify",o),Ay(i),o(i,l)}use(i,...r){const l=this.attachers,o=this.namespace;if(Yc("use",this.frozen),i!=null)if(typeof i=="function")m(i,r);else if(typeof i=="object")Array.isArray(i)?p(i):c(i);else throw new TypeError("Expected usable value, not `"+i+"`");return this;function u(h){if(typeof h=="function")m(h,[]);else if(typeof h=="object")if(Array.isArray(h)){const[g,...y]=h;m(g,y)}else c(h);else throw new TypeError("Expected usable value, not `"+h+"`")}function c(h){if(!("plugins"in h)&&!("settings"in h))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");p(h.plugins),h.settings&&(o.settings=Pc(!0,o.settings,h.settings))}function p(h){let g=-1;if(h!=null)if(Array.isArray(h))for(;++g<h.length;){const y=h[g];u(y)}else throw new TypeError("Expected a list of plugins, not `"+h+"`")}function m(h,g){let y=-1,S=-1;for(;++y<l.length;)if(l[y][0]===h){S=y;break}if(S===-1)l.push([h,...g]);else if(g.length>0){let[x,...A]=g;const N=l[S][1];gd(N)&&gd(x)&&(x=Pc(!0,N,x)),l[S]=[h,x,...A]}}}}const Pj=new Xd().freeze();function Vc(t,i){if(typeof i!="function")throw new TypeError("Cannot `"+t+"` without `parser`")}function Gc(t,i){if(typeof i!="function")throw new TypeError("Cannot `"+t+"` without `compiler`")}function Yc(t,i){if(i)throw new Error("Cannot call `"+t+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function Ay(t){if(!gd(t)||typeof t.type!="string")throw new TypeError("Expected node, got `"+t+"`")}function jy(t,i,r){if(!r)throw new Error("`"+t+"` finished async. Use `"+i+"` instead")}function Ms(t){return qj(t)?t:new uv(t)}function qj(t){return!!(t&&typeof t=="object"&&"message"in t&&"messages"in t)}function Hj(t){return typeof t=="string"||Fj(t)}function Fj(t){return!!(t&&typeof t=="object"&&"byteLength"in t&&"byteOffset"in t)}const Vj="https://github.com/remarkjs/react-markdown/blob/main/changelog.md",Ty=[],Cy={allowDangerousHtml:!0},Gj=/^(https?|ircs?|mailto|xmpp)$/i,Yj=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"className",id:"remove-classname"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function cv(t){const i=Qj(t),r=Kj(t);return Xj(i.runSync(i.parse(r),r),t)}function Qj(t){const i=t.rehypePlugins||Ty,r=t.remarkPlugins||Ty,l=t.remarkRehypeOptions?{...t.remarkRehypeOptions,...Cy}:Cy;return Pj().use(E2).use(r).use(kj,l).use(i)}function Kj(t){const i=t.children||"",r=new uv;return typeof i=="string"&&(r.value=i),r}function Xj(t,i){const r=i.allowedElements,l=i.allowElement,o=i.components,u=i.disallowedElements,c=i.skipHtml,p=i.unwrapDisallowed,m=i.urlTransform||$j;for(const g of Yj)Object.hasOwn(i,g.from)&&(""+g.from+(g.to?"use `"+g.to+"` instead":"remove it")+Vj+g.id,void 0);return Kd(t,h),d0(t,{Fragment:b.Fragment,components:o,ignoreInvalidStyle:!0,jsx:b.jsx,jsxs:b.jsxs,passKeys:!0,passNode:!0});function h(g,y,S){if(g.type==="raw"&&S&&typeof y=="number")return c?S.children.splice(y,1):S.children[y]={type:"text",value:g.value},y;if(g.type==="element"){let x;for(x in Rc)if(Object.hasOwn(Rc,x)&&Object.hasOwn(g.properties,x)){const A=g.properties[x],N=Rc[x];(N===null||N.includes(g.tagName))&&(g.properties[x]=m(String(A||""),x,g))}}if(g.type==="element"){let x=r?!r.includes(g.tagName):u?u.includes(g.tagName):!1;if(!x&&l&&typeof y=="number"&&(x=!l(g,y,S)),x&&S&&typeof y=="number")return p&&g.children?S.children.splice(y,1,...g.children):S.children.splice(y,1),y}}}function $j(t){const i=t.indexOf(":"),r=t.indexOf("?"),l=t.indexOf("#"),o=t.indexOf("/");return i===-1||o!==-1&&i>o||r!==-1&&i>r||l!==-1&&i>l||Gj.test(t.slice(0,i))?t:""}function Ey(t,i){const r=String(t);if(typeof i!="string")throw new TypeError("Expected character");let l=0,o=r.indexOf(i);for(;o!==-1;)l++,o=r.indexOf(i,o+i.length);return l}function Zj(t){if(typeof t!="string")throw new TypeError("Expected a string");return t.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}function Wj(t,i,r){const o=no((r||{}).ignore||[]),u=Jj(i);let c=-1;for(;++c<u.length;)ov(t,"text",p);function p(h,g){let y=-1,S;for(;++y<g.length;){const x=g[y],A=S?S.children:void 0;if(o(x,A?A.indexOf(x):void 0,S))return;S=x}if(S)return m(h,g)}function m(h,g){const y=g[g.length-1],S=u[c][0],x=u[c][1];let A=0;const D=y.children.indexOf(h);let E=!1,P=[];S.lastIndex=0;let I=S.exec(h.value);for(;I;){const K=I.index,te={index:I.index,input:I.input,stack:[...g,h]};let _=x(...I,te);if(typeof _=="string"&&(_=_.length>0?{type:"text",value:_}:void 0),_===!1?S.lastIndex=K+1:(A!==K&&P.push({type:"text",value:h.value.slice(A,K)}),Array.isArray(_)?P.push(..._):_&&P.push(_),A=K+I[0].length,E=!0),!S.global)break;I=S.exec(h.value)}return E?(A<h.value.length&&P.push({type:"text",value:h.value.slice(A)}),y.children.splice(D,1,...P)):P=[h],D+P.length}}function Jj(t){const i=[];if(!Array.isArray(t))throw new TypeError("Expected find and replace tuple or list of tuples");const r=!t[0]||Array.isArray(t[0])?t:[t];let l=-1;for(;++l<r.length;){const o=r[l];i.push([eT(o[0]),tT(o[1])])}return i}function eT(t){return typeof t=="string"?new RegExp(Zj(t),"g"):t}function tT(t){return typeof t=="function"?t:function(){return t}}const Qc="phrasing",Kc=["autolink","link","image","label"];function nT(){return{transforms:[uT],enter:{literalAutolink:iT,literalAutolinkEmail:Xc,literalAutolinkHttp:Xc,literalAutolinkWww:Xc},exit:{literalAutolink:oT,literalAutolinkEmail:sT,literalAutolinkHttp:rT,literalAutolinkWww:lT}}}function aT(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:Qc,notInConstruct:Kc},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:Qc,notInConstruct:Kc},{character:":",before:"[ps]",after:"\\/",inConstruct:Qc,notInConstruct:Kc}]}}function iT(t){this.enter({type:"link",title:null,url:"",children:[]},t)}function Xc(t){this.config.enter.autolinkProtocol.call(this,t)}function rT(t){this.config.exit.autolinkProtocol.call(this,t)}function lT(t){this.config.exit.data.call(this,t);const i=this.stack[this.stack.length-1];i.type,i.url="http://"+this.sliceSerialize(t)}function sT(t){this.config.exit.autolinkEmail.call(this,t)}function oT(t){this.exit(t)}function uT(t){Wj(t,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,cT],[new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)","gu"),dT]],{ignore:["link","linkReference"]})}function cT(t,i,r,l,o){let u="";if(!dv(o)||(/^w/i.test(i)&&(r=i+r,i="",u="http://"),!fT(r)))return!1;const c=pT(r+l);if(!c[0])return!1;const p={type:"link",title:null,url:u+i+c[0],children:[{type:"text",value:i+c[0]}]};return c[1]?[p,{type:"text",value:c[1]}]:p}function dT(t,i,r,l){return!dv(l,!0)||/[-\d_]$/.test(r)?!1:{type:"link",title:null,url:"mailto:"+i+"@"+r,children:[{type:"text",value:i+"@"+r}]}}function fT(t){const i=t.split(".");return!(i.length<2||i[i.length-1]&&(/_/.test(i[i.length-1])||!/[a-zA-Z\d]/.test(i[i.length-1]))||i[i.length-2]&&(/_/.test(i[i.length-2])||!/[a-zA-Z\d]/.test(i[i.length-2])))}function pT(t){const i=/[!"&'),.:;<>?\]}]+$/.exec(t);if(!i)return[t,void 0];t=t.slice(0,i.index);let r=i[0],l=r.indexOf(")");const o=Ey(t,"(");let u=Ey(t,")");for(;l!==-1&&o>u;)t+=r.slice(0,l+1),r=r.slice(l+1),l=r.indexOf(")"),u++;return[t,r]}function dv(t,i){const r=t.input.charCodeAt(t.index-1);return(t.index===0||Fa(r)||Js(r))&&(!i||r!==47)}fv.peek=kT;function mT(){this.buffer()}function hT(t){this.enter({type:"footnoteReference",identifier:"",label:""},t)}function gT(){this.buffer()}function yT(t){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},t)}function bT(t){const i=this.resume(),r=this.stack[this.stack.length-1];r.type,r.identifier=gn(this.sliceSerialize(t)).toLowerCase(),r.label=i}function vT(t){this.exit(t)}function xT(t){const i=this.resume(),r=this.stack[this.stack.length-1];r.type,r.identifier=gn(this.sliceSerialize(t)).toLowerCase(),r.label=i}function ST(t){this.exit(t)}function kT(){return"["}function fv(t,i,r,l){const o=r.createTracker(l);let u=o.move("[^");const c=r.enter("footnoteReference"),p=r.enter("reference");return u+=o.move(r.safe(r.associationId(t),{after:"]",before:u})),p(),c(),u+=o.move("]"),u}function wT(){return{enter:{gfmFootnoteCallString:mT,gfmFootnoteCall:hT,gfmFootnoteDefinitionLabelString:gT,gfmFootnoteDefinition:yT},exit:{gfmFootnoteCallString:bT,gfmFootnoteCall:vT,gfmFootnoteDefinitionLabelString:xT,gfmFootnoteDefinition:ST}}}function AT(t){let i=!1;return t&&t.firstLineBlank&&(i=!0),{handlers:{footnoteDefinition:r,footnoteReference:fv},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function r(l,o,u,c){const p=u.createTracker(c);let m=p.move("[^");const h=u.enter("footnoteDefinition"),g=u.enter("label");return m+=p.move(u.safe(u.associationId(l),{before:m,after:"]"})),g(),m+=p.move("]:"),l.children&&l.children.length>0&&(p.shift(4),m+=p.move((i?`
`:" ")+u.indentLines(u.containerFlow(l,p.current()),i?pv:jT))),h(),m}}function jT(t,i,r){return i===0?t:pv(t,i,r)}function pv(t,i,r){return(r?"":"    ")+t}const TT=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];mv.peek=NT;function CT(){return{canContainEols:["delete"],enter:{strikethrough:OT},exit:{strikethrough:DT}}}function ET(){return{unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:TT}],handlers:{delete:mv}}}function OT(t){this.enter({type:"delete",children:[]},t)}function DT(t){this.exit(t)}function mv(t,i,r,l){const o=r.createTracker(l),u=r.enter("strikethrough");let c=o.move("~~");return c+=r.containerPhrasing(t,{...o.current(),before:c,after:"~"}),c+=o.move("~~"),u(),c}function NT(){return"~"}function _T(t){return t.length}function LT(t,i){const r=i||{},l=(r.align||[]).concat(),o=r.stringLength||_T,u=[],c=[],p=[],m=[];let h=0,g=-1;for(;++g<t.length;){const N=[],D=[];let E=-1;for(t[g].length>h&&(h=t[g].length);++E<t[g].length;){const P=MT(t[g][E]);if(r.alignDelimiters!==!1){const I=o(P);D[E]=I,(m[E]===void 0||I>m[E])&&(m[E]=I)}N.push(P)}c[g]=N,p[g]=D}let y=-1;if(typeof l=="object"&&"length"in l)for(;++y<h;)u[y]=Oy(l[y]);else{const N=Oy(l);for(;++y<h;)u[y]=N}y=-1;const S=[],x=[];for(;++y<h;){const N=u[y];let D="",E="";N===99?(D=":",E=":"):N===108?D=":":N===114&&(E=":");let P=r.alignDelimiters===!1?1:Math.max(1,m[y]-D.length-E.length);const I=D+"-".repeat(P)+E;r.alignDelimiters!==!1&&(P=D.length+P+E.length,P>m[y]&&(m[y]=P),x[y]=P),S[y]=I}c.splice(1,0,S),p.splice(1,0,x),g=-1;const A=[];for(;++g<c.length;){const N=c[g],D=p[g];y=-1;const E=[];for(;++y<h;){const P=N[y]||"";let I="",K="";if(r.alignDelimiters!==!1){const te=m[y]-(D[y]||0),_=u[y];_===114?I=" ".repeat(te):_===99?te%2?(I=" ".repeat(te/2+.5),K=" ".repeat(te/2-.5)):(I=" ".repeat(te/2),K=I):K=" ".repeat(te)}r.delimiterStart!==!1&&!y&&E.push("|"),r.padding!==!1&&!(r.alignDelimiters===!1&&P==="")&&(r.delimiterStart!==!1||y)&&E.push(" "),r.alignDelimiters!==!1&&E.push(I),E.push(P),r.alignDelimiters!==!1&&E.push(K),r.padding!==!1&&E.push(" "),(r.delimiterEnd!==!1||y!==h-1)&&E.push("|")}A.push(r.delimiterEnd===!1?E.join("").replace(/ +$/,""):E.join(""))}return A.join(`
`)}function MT(t){return t==null?"":String(t)}function Oy(t){const i=typeof t=="string"?t.codePointAt(0):0;return i===67||i===99?99:i===76||i===108?108:i===82||i===114?114:0}function zT(t,i,r,l){const o=r.enter("blockquote"),u=r.createTracker(l);u.move("> "),u.shift(2);const c=r.indentLines(r.containerFlow(t,u.current()),RT);return o(),c}function RT(t,i,r){return">"+(r?"":" ")+t}function BT(t,i){return Dy(t,i.inConstruct,!0)&&!Dy(t,i.notInConstruct,!1)}function Dy(t,i,r){if(typeof i=="string"&&(i=[i]),!i||i.length===0)return r;let l=-1;for(;++l<i.length;)if(t.includes(i[l]))return!0;return!1}function Ny(t,i,r,l){let o=-1;for(;++o<r.unsafe.length;)if(r.unsafe[o].character===`
`&&BT(r.stack,r.unsafe[o]))return/[ \t]/.test(l.before)?"":" ";return`\\
`}function IT(t,i){const r=String(t);let l=r.indexOf(i),o=l,u=0,c=0;if(typeof i!="string")throw new TypeError("Expected substring");for(;l!==-1;)l===o?++u>c&&(c=u):u=1,o=l+i.length,l=r.indexOf(i,o);return c}function UT(t,i){return!!(i.options.fences===!1&&t.value&&!t.lang&&/[^ \r\n]/.test(t.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(t.value))}function PT(t){const i=t.options.fence||"`";if(i!=="`"&&i!=="~")throw new Error("Cannot serialize code with `"+i+"` for `options.fence`, expected `` ` `` or `~`");return i}function qT(t,i,r,l){const o=PT(r),u=t.value||"",c=o==="`"?"GraveAccent":"Tilde";if(UT(t,r)){const y=r.enter("codeIndented"),S=r.indentLines(u,HT);return y(),S}const p=r.createTracker(l),m=o.repeat(Math.max(IT(u,o)+1,3)),h=r.enter("codeFenced");let g=p.move(m);if(t.lang){const y=r.enter(`codeFencedLang${c}`);g+=p.move(r.safe(t.lang,{before:g,after:" ",encode:["`"],...p.current()})),y()}if(t.lang&&t.meta){const y=r.enter(`codeFencedMeta${c}`);g+=p.move(" "),g+=p.move(r.safe(t.meta,{before:g,after:`
`,encode:["`"],...p.current()})),y()}return g+=p.move(`
`),u&&(g+=p.move(u+`
`)),g+=p.move(m),h(),g}function HT(t,i,r){return(r?"":"    ")+t}function $d(t){const i=t.options.quote||'"';if(i!=='"'&&i!=="'")throw new Error("Cannot serialize title with `"+i+"` for `options.quote`, expected `\"`, or `'`");return i}function FT(t,i,r,l){const o=$d(r),u=o==='"'?"Quote":"Apostrophe",c=r.enter("definition");let p=r.enter("label");const m=r.createTracker(l);let h=m.move("[");return h+=m.move(r.safe(r.associationId(t),{before:h,after:"]",...m.current()})),h+=m.move("]: "),p(),!t.url||/[\0- \u007F]/.test(t.url)?(p=r.enter("destinationLiteral"),h+=m.move("<"),h+=m.move(r.safe(t.url,{before:h,after:">",...m.current()})),h+=m.move(">")):(p=r.enter("destinationRaw"),h+=m.move(r.safe(t.url,{before:h,after:t.title?" ":`
`,...m.current()}))),p(),t.title&&(p=r.enter(`title${u}`),h+=m.move(" "+o),h+=m.move(r.safe(t.title,{before:h,after:o,...m.current()})),h+=m.move(o),p()),c(),h}function VT(t){const i=t.options.emphasis||"*";if(i!=="*"&&i!=="_")throw new Error("Cannot serialize emphasis with `"+i+"` for `options.emphasis`, expected `*`, or `_`");return i}function ll(t){return"&#x"+t.toString(16).toUpperCase()+";"}function Ks(t,i,r){const l=Hi(t),o=Hi(i);return l===void 0?o===void 0?r==="_"?{inside:!0,outside:!0}:{inside:!1,outside:!1}:o===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:l===1?o===void 0?{inside:!1,outside:!1}:o===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:o===void 0?{inside:!1,outside:!1}:o===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}hv.peek=GT;function hv(t,i,r,l){const o=VT(r),u=r.enter("emphasis"),c=r.createTracker(l),p=c.move(o);let m=c.move(r.containerPhrasing(t,{after:o,before:p,...c.current()}));const h=m.charCodeAt(0),g=Ks(l.before.charCodeAt(l.before.length-1),h,o);g.inside&&(m=ll(h)+m.slice(1));const y=m.charCodeAt(m.length-1),S=Ks(l.after.charCodeAt(0),y,o);S.inside&&(m=m.slice(0,-1)+ll(y));const x=c.move(o);return u(),r.attentionEncodeSurroundingInfo={after:S.outside,before:g.outside},p+m+x}function GT(t,i,r){return r.options.emphasis||"*"}function YT(t,i){let r=!1;return Kd(t,function(l){if("value"in l&&/\r?\n|\r/.test(l.value)||l.type==="break")return r=!0,md}),!!((!t.depth||t.depth<3)&&Hd(t)&&(i.options.setext||r))}function QT(t,i,r,l){const o=Math.max(Math.min(6,t.depth||1),1),u=r.createTracker(l);if(YT(t,r)){const g=r.enter("headingSetext"),y=r.enter("phrasing"),S=r.containerPhrasing(t,{...u.current(),before:`
`,after:`
`});return y(),g(),S+`
`+(o===1?"=":"-").repeat(S.length-(Math.max(S.lastIndexOf("\r"),S.lastIndexOf(`
`))+1))}const c="#".repeat(o),p=r.enter("headingAtx"),m=r.enter("phrasing");u.move(c+" ");let h=r.containerPhrasing(t,{before:"# ",after:`
`,...u.current()});return/^[\t ]/.test(h)&&(h=ll(h.charCodeAt(0))+h.slice(1)),h=h?c+" "+h:c,r.options.closeAtx&&(h+=" "+c),m(),p(),h}gv.peek=KT;function gv(t){return t.value||""}function KT(){return"<"}yv.peek=XT;function yv(t,i,r,l){const o=$d(r),u=o==='"'?"Quote":"Apostrophe",c=r.enter("image");let p=r.enter("label");const m=r.createTracker(l);let h=m.move("![");return h+=m.move(r.safe(t.alt,{before:h,after:"]",...m.current()})),h+=m.move("]("),p(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(p=r.enter("destinationLiteral"),h+=m.move("<"),h+=m.move(r.safe(t.url,{before:h,after:">",...m.current()})),h+=m.move(">")):(p=r.enter("destinationRaw"),h+=m.move(r.safe(t.url,{before:h,after:t.title?" ":")",...m.current()}))),p(),t.title&&(p=r.enter(`title${u}`),h+=m.move(" "+o),h+=m.move(r.safe(t.title,{before:h,after:o,...m.current()})),h+=m.move(o),p()),h+=m.move(")"),c(),h}function XT(){return"!"}bv.peek=$T;function bv(t,i,r,l){const o=t.referenceType,u=r.enter("imageReference");let c=r.enter("label");const p=r.createTracker(l);let m=p.move("![");const h=r.safe(t.alt,{before:m,after:"]",...p.current()});m+=p.move(h+"]["),c();const g=r.stack;r.stack=[],c=r.enter("reference");const y=r.safe(r.associationId(t),{before:m,after:"]",...p.current()});return c(),r.stack=g,u(),o==="full"||!h||h!==y?m+=p.move(y+"]"):o==="shortcut"?m=m.slice(0,-1):m+=p.move("]"),m}function $T(){return"!"}vv.peek=ZT;function vv(t,i,r){let l=t.value||"",o="`",u=-1;for(;new RegExp("(^|[^`])"+o+"([^`]|$)").test(l);)o+="`";for(/[^ \r\n]/.test(l)&&(/^[ \r\n]/.test(l)&&/[ \r\n]$/.test(l)||/^`|`$/.test(l))&&(l=" "+l+" ");++u<r.unsafe.length;){const c=r.unsafe[u],p=r.compilePattern(c);let m;if(c.atBreak)for(;m=p.exec(l);){let h=m.index;l.charCodeAt(h)===10&&l.charCodeAt(h-1)===13&&h--,l=l.slice(0,h)+" "+l.slice(m.index+1)}}return o+l+o}function ZT(){return"`"}function xv(t,i){const r=Hd(t);return!!(!i.options.resourceLink&&t.url&&!t.title&&t.children&&t.children.length===1&&t.children[0].type==="text"&&(r===t.url||"mailto:"+r===t.url)&&/^[a-z][a-z+.-]+:/i.test(t.url)&&!/[\0- <>\u007F]/.test(t.url))}Sv.peek=WT;function Sv(t,i,r,l){const o=$d(r),u=o==='"'?"Quote":"Apostrophe",c=r.createTracker(l);let p,m;if(xv(t,r)){const g=r.stack;r.stack=[],p=r.enter("autolink");let y=c.move("<");return y+=c.move(r.containerPhrasing(t,{before:y,after:">",...c.current()})),y+=c.move(">"),p(),r.stack=g,y}p=r.enter("link"),m=r.enter("label");let h=c.move("[");return h+=c.move(r.containerPhrasing(t,{before:h,after:"](",...c.current()})),h+=c.move("]("),m(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(m=r.enter("destinationLiteral"),h+=c.move("<"),h+=c.move(r.safe(t.url,{before:h,after:">",...c.current()})),h+=c.move(">")):(m=r.enter("destinationRaw"),h+=c.move(r.safe(t.url,{before:h,after:t.title?" ":")",...c.current()}))),m(),t.title&&(m=r.enter(`title${u}`),h+=c.move(" "+o),h+=c.move(r.safe(t.title,{before:h,after:o,...c.current()})),h+=c.move(o),m()),h+=c.move(")"),p(),h}function WT(t,i,r){return xv(t,r)?"<":"["}kv.peek=JT;function kv(t,i,r,l){const o=t.referenceType,u=r.enter("linkReference");let c=r.enter("label");const p=r.createTracker(l);let m=p.move("[");const h=r.containerPhrasing(t,{before:m,after:"]",...p.current()});m+=p.move(h+"]["),c();const g=r.stack;r.stack=[],c=r.enter("reference");const y=r.safe(r.associationId(t),{before:m,after:"]",...p.current()});return c(),r.stack=g,u(),o==="full"||!h||h!==y?m+=p.move(y+"]"):o==="shortcut"?m=m.slice(0,-1):m+=p.move("]"),m}function JT(){return"["}function Zd(t){const i=t.options.bullet||"*";if(i!=="*"&&i!=="+"&&i!=="-")throw new Error("Cannot serialize items with `"+i+"` for `options.bullet`, expected `*`, `+`, or `-`");return i}function eC(t){const i=Zd(t),r=t.options.bulletOther;if(!r)return i==="*"?"-":"*";if(r!=="*"&&r!=="+"&&r!=="-")throw new Error("Cannot serialize items with `"+r+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(r===i)throw new Error("Expected `bullet` (`"+i+"`) and `bulletOther` (`"+r+"`) to be different");return r}function tC(t){const i=t.options.bulletOrdered||".";if(i!=="."&&i!==")")throw new Error("Cannot serialize items with `"+i+"` for `options.bulletOrdered`, expected `.` or `)`");return i}function wv(t){const i=t.options.rule||"*";if(i!=="*"&&i!=="-"&&i!=="_")throw new Error("Cannot serialize rules with `"+i+"` for `options.rule`, expected `*`, `-`, or `_`");return i}function nC(t,i,r,l){const o=r.enter("list"),u=r.bulletCurrent;let c=t.ordered?tC(r):Zd(r);const p=t.ordered?c==="."?")":".":eC(r);let m=i&&r.bulletLastUsed?c===r.bulletLastUsed:!1;if(!t.ordered){const g=t.children?t.children[0]:void 0;if((c==="*"||c==="-")&&g&&(!g.children||!g.children[0])&&r.stack[r.stack.length-1]==="list"&&r.stack[r.stack.length-2]==="listItem"&&r.stack[r.stack.length-3]==="list"&&r.stack[r.stack.length-4]==="listItem"&&r.indexStack[r.indexStack.length-1]===0&&r.indexStack[r.indexStack.length-2]===0&&r.indexStack[r.indexStack.length-3]===0&&(m=!0),wv(r)===c&&g){let y=-1;for(;++y<t.children.length;){const S=t.children[y];if(S&&S.type==="listItem"&&S.children&&S.children[0]&&S.children[0].type==="thematicBreak"){m=!0;break}}}}m&&(c=p),r.bulletCurrent=c;const h=r.containerFlow(t,l);return r.bulletLastUsed=c,r.bulletCurrent=u,o(),h}function aC(t){const i=t.options.listItemIndent||"one";if(i!=="tab"&&i!=="one"&&i!=="mixed")throw new Error("Cannot serialize items with `"+i+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return i}function iC(t,i,r,l){const o=aC(r);let u=r.bulletCurrent||Zd(r);i&&i.type==="list"&&i.ordered&&(u=(typeof i.start=="number"&&i.start>-1?i.start:1)+(r.options.incrementListMarker===!1?0:i.children.indexOf(t))+u);let c=u.length+1;(o==="tab"||o==="mixed"&&(i&&i.type==="list"&&i.spread||t.spread))&&(c=Math.ceil(c/4)*4);const p=r.createTracker(l);p.move(u+" ".repeat(c-u.length)),p.shift(c);const m=r.enter("listItem"),h=r.indentLines(r.containerFlow(t,p.current()),g);return m(),h;function g(y,S,x){return S?(x?"":" ".repeat(c))+y:(x?u:u+" ".repeat(c-u.length))+y}}function rC(t,i,r,l){const o=r.enter("paragraph"),u=r.enter("phrasing"),c=r.containerPhrasing(t,l);return u(),o(),c}const lC=no(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function sC(t,i,r,l){return(t.children.some(function(c){return lC(c)})?r.containerPhrasing:r.containerFlow).call(r,t,l)}function oC(t){const i=t.options.strong||"*";if(i!=="*"&&i!=="_")throw new Error("Cannot serialize strong with `"+i+"` for `options.strong`, expected `*`, or `_`");return i}Av.peek=uC;function Av(t,i,r,l){const o=oC(r),u=r.enter("strong"),c=r.createTracker(l),p=c.move(o+o);let m=c.move(r.containerPhrasing(t,{after:o,before:p,...c.current()}));const h=m.charCodeAt(0),g=Ks(l.before.charCodeAt(l.before.length-1),h,o);g.inside&&(m=ll(h)+m.slice(1));const y=m.charCodeAt(m.length-1),S=Ks(l.after.charCodeAt(0),y,o);S.inside&&(m=m.slice(0,-1)+ll(y));const x=c.move(o+o);return u(),r.attentionEncodeSurroundingInfo={after:S.outside,before:g.outside},p+m+x}function uC(t,i,r){return r.options.strong||"*"}function cC(t,i,r,l){return r.safe(t.value,l)}function dC(t){const i=t.options.ruleRepetition||3;if(i<3)throw new Error("Cannot serialize rules with repetition `"+i+"` for `options.ruleRepetition`, expected `3` or more");return i}function fC(t,i,r){const l=(wv(r)+(r.options.ruleSpaces?" ":"")).repeat(dC(r));return r.options.ruleSpaces?l.slice(0,-1):l}const jv={blockquote:zT,break:Ny,code:qT,definition:FT,emphasis:hv,hardBreak:Ny,heading:QT,html:gv,image:yv,imageReference:bv,inlineCode:vv,link:Sv,linkReference:kv,list:nC,listItem:iC,paragraph:rC,root:sC,strong:Av,text:cC,thematicBreak:fC};function pC(){return{enter:{table:mC,tableData:_y,tableHeader:_y,tableRow:gC},exit:{codeText:yC,table:hC,tableData:$c,tableHeader:$c,tableRow:$c}}}function mC(t){const i=t._align;this.enter({type:"table",align:i.map(function(r){return r==="none"?null:r}),children:[]},t),this.data.inTable=!0}function hC(t){this.exit(t),this.data.inTable=void 0}function gC(t){this.enter({type:"tableRow",children:[]},t)}function $c(t){this.exit(t)}function _y(t){this.enter({type:"tableCell",children:[]},t)}function yC(t){let i=this.resume();this.data.inTable&&(i=i.replace(/\\([\\|])/g,bC));const r=this.stack[this.stack.length-1];r.type,r.value=i,this.exit(t)}function bC(t,i){return i==="|"?i:t}function vC(t){const i=t||{},r=i.tableCellPadding,l=i.tablePipeAlign,o=i.stringLength,u=r?" ":"|";return{unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{inlineCode:S,table:c,tableCell:m,tableRow:p}};function c(x,A,N,D){return h(g(x,N,D),x.align)}function p(x,A,N,D){const E=y(x,N,D),P=h([E]);return P.slice(0,P.indexOf(`
`))}function m(x,A,N,D){const E=N.enter("tableCell"),P=N.enter("phrasing"),I=N.containerPhrasing(x,{...D,before:u,after:u});return P(),E(),I}function h(x,A){return LT(x,{align:A,alignDelimiters:l,padding:r,stringLength:o})}function g(x,A,N){const D=x.children;let E=-1;const P=[],I=A.enter("table");for(;++E<D.length;)P[E]=y(D[E],A,N);return I(),P}function y(x,A,N){const D=x.children;let E=-1;const P=[],I=A.enter("tableRow");for(;++E<D.length;)P[E]=m(D[E],x,A,N);return I(),P}function S(x,A,N){let D=jv.inlineCode(x,A,N);return N.stack.includes("tableCell")&&(D=D.replace(/\|/g,"\\$&")),D}}function xC(){return{exit:{taskListCheckValueChecked:Ly,taskListCheckValueUnchecked:Ly,paragraph:kC}}}function SC(){return{unsafe:[{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{listItem:wC}}}function Ly(t){const i=this.stack[this.stack.length-2];i.type,i.checked=t.type==="taskListCheckValueChecked"}function kC(t){const i=this.stack[this.stack.length-2];if(i&&i.type==="listItem"&&typeof i.checked=="boolean"){const r=this.stack[this.stack.length-1];r.type;const l=r.children[0];if(l&&l.type==="text"){const o=i.children;let u=-1,c;for(;++u<o.length;){const p=o[u];if(p.type==="paragraph"){c=p;break}}c===r&&(l.value=l.value.slice(1),l.value.length===0?r.children.shift():r.position&&l.position&&typeof l.position.start.offset=="number"&&(l.position.start.column++,l.position.start.offset++,r.position.start=Object.assign({},l.position.start)))}}this.exit(t)}function wC(t,i,r,l){const o=t.children[0],u=typeof t.checked=="boolean"&&o&&o.type==="paragraph",c="["+(t.checked?"x":" ")+"] ",p=r.createTracker(l);u&&p.move(c);let m=jv.listItem(t,i,r,{...l,...p.current()});return u&&(m=m.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,h)),m;function h(g){return g+c}}function AC(){return[nT(),wT(),CT(),pC(),xC()]}function jC(t){return{extensions:[aT(),AT(t),ET(),vC(t),SC()]}}const TC={tokenize:_C,partial:!0},Tv={tokenize:LC,partial:!0},Cv={tokenize:MC,partial:!0},Ev={tokenize:zC,partial:!0},CC={tokenize:RC,partial:!0},Ov={name:"wwwAutolink",tokenize:DC,previous:Nv},Dv={name:"protocolAutolink",tokenize:NC,previous:_v},Vn={name:"emailAutolink",tokenize:OC,previous:Lv},wn={};function EC(){return{text:wn}}let Ha=48;for(;Ha<123;)wn[Ha]=Vn,Ha++,Ha===58?Ha=65:Ha===91&&(Ha=97);wn[43]=Vn;wn[45]=Vn;wn[46]=Vn;wn[95]=Vn;wn[72]=[Vn,Dv];wn[104]=[Vn,Dv];wn[87]=[Vn,Ov];wn[119]=[Vn,Ov];function OC(t,i,r){const l=this;let o,u;return c;function c(y){return!bd(y)||!Lv.call(l,l.previous)||Wd(l.events)?r(y):(t.enter("literalAutolink"),t.enter("literalAutolinkEmail"),p(y))}function p(y){return bd(y)?(t.consume(y),p):y===64?(t.consume(y),m):r(y)}function m(y){return y===46?t.check(CC,g,h)(y):y===45||y===95||kt(y)?(u=!0,t.consume(y),m):g(y)}function h(y){return t.consume(y),o=!0,m}function g(y){return u&&o&&Et(l.previous)?(t.exit("literalAutolinkEmail"),t.exit("literalAutolink"),i(y)):r(y)}}function DC(t,i,r){const l=this;return o;function o(c){return c!==87&&c!==119||!Nv.call(l,l.previous)||Wd(l.events)?r(c):(t.enter("literalAutolink"),t.enter("literalAutolinkWww"),t.check(TC,t.attempt(Tv,t.attempt(Cv,u),r),r)(c))}function u(c){return t.exit("literalAutolinkWww"),t.exit("literalAutolink"),i(c)}}function NC(t,i,r){const l=this;let o="",u=!1;return c;function c(y){return(y===72||y===104)&&_v.call(l,l.previous)&&!Wd(l.events)?(t.enter("literalAutolink"),t.enter("literalAutolinkHttp"),o+=String.fromCodePoint(y),t.consume(y),p):r(y)}function p(y){if(Et(y)&&o.length<5)return o+=String.fromCodePoint(y),t.consume(y),p;if(y===58){const S=o.toLowerCase();if(S==="http"||S==="https")return t.consume(y),m}return r(y)}function m(y){return y===47?(t.consume(y),u?h:(u=!0,m)):r(y)}function h(y){return y===null||Gs(y)||Ge(y)||Fa(y)||Js(y)?r(y):t.attempt(Tv,t.attempt(Cv,g),r)(y)}function g(y){return t.exit("literalAutolinkHttp"),t.exit("literalAutolink"),i(y)}}function _C(t,i,r){let l=0;return o;function o(c){return(c===87||c===119)&&l<3?(l++,t.consume(c),o):c===46&&l===3?(t.consume(c),u):r(c)}function u(c){return c===null?r(c):i(c)}}function LC(t,i,r){let l,o,u;return c;function c(h){return h===46||h===95?t.check(Ev,m,p)(h):h===null||Ge(h)||Fa(h)||h!==45&&Js(h)?m(h):(u=!0,t.consume(h),c)}function p(h){return h===95?l=!0:(o=l,l=void 0),t.consume(h),c}function m(h){return o||l||!u?r(h):i(h)}}function MC(t,i){let r=0,l=0;return o;function o(c){return c===40?(r++,t.consume(c),o):c===41&&l<r?u(c):c===33||c===34||c===38||c===39||c===41||c===42||c===44||c===46||c===58||c===59||c===60||c===63||c===93||c===95||c===126?t.check(Ev,i,u)(c):c===null||Ge(c)||Fa(c)?i(c):(t.consume(c),o)}function u(c){return c===41&&l++,t.consume(c),o}}function zC(t,i,r){return l;function l(p){return p===33||p===34||p===39||p===41||p===42||p===44||p===46||p===58||p===59||p===63||p===95||p===126?(t.consume(p),l):p===38?(t.consume(p),u):p===93?(t.consume(p),o):p===60||p===null||Ge(p)||Fa(p)?i(p):r(p)}function o(p){return p===null||p===40||p===91||Ge(p)||Fa(p)?i(p):l(p)}function u(p){return Et(p)?c(p):r(p)}function c(p){return p===59?(t.consume(p),l):Et(p)?(t.consume(p),c):r(p)}}function RC(t,i,r){return l;function l(u){return t.consume(u),o}function o(u){return kt(u)?r(u):i(u)}}function Nv(t){return t===null||t===40||t===42||t===95||t===91||t===93||t===126||Ge(t)}function _v(t){return!Et(t)}function Lv(t){return!(t===47||bd(t))}function bd(t){return t===43||t===45||t===46||t===95||kt(t)}function Wd(t){let i=t.length,r=!1;for(;i--;){const l=t[i][1];if((l.type==="labelLink"||l.type==="labelImage")&&!l._balanced){r=!0;break}if(l._gfmAutolinkLiteralWalkedInto){r=!1;break}}return t.length>0&&!r&&(t[t.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),r}const BC={tokenize:GC,partial:!0};function IC(){return{document:{91:{name:"gfmFootnoteDefinition",tokenize:HC,continuation:{tokenize:FC},exit:VC}},text:{91:{name:"gfmFootnoteCall",tokenize:qC},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:UC,resolveTo:PC}}}}function UC(t,i,r){const l=this;let o=l.events.length;const u=l.parser.gfmFootnotes||(l.parser.gfmFootnotes=[]);let c;for(;o--;){const m=l.events[o][1];if(m.type==="labelImage"){c=m;break}if(m.type==="gfmFootnoteCall"||m.type==="labelLink"||m.type==="label"||m.type==="image"||m.type==="link")break}return p;function p(m){if(!c||!c._balanced)return r(m);const h=gn(l.sliceSerialize({start:c.end,end:l.now()}));return h.codePointAt(0)!==94||!u.includes(h.slice(1))?r(m):(t.enter("gfmFootnoteCallLabelMarker"),t.consume(m),t.exit("gfmFootnoteCallLabelMarker"),i(m))}}function PC(t,i){let r=t.length;for(;r--;)if(t[r][1].type==="labelImage"&&t[r][0]==="enter"){t[r][1];break}t[r+1][1].type="data",t[r+3][1].type="gfmFootnoteCallLabelMarker";const l={type:"gfmFootnoteCall",start:Object.assign({},t[r+3][1].start),end:Object.assign({},t[t.length-1][1].end)},o={type:"gfmFootnoteCallMarker",start:Object.assign({},t[r+3][1].end),end:Object.assign({},t[r+3][1].end)};o.end.column++,o.end.offset++,o.end._bufferIndex++;const u={type:"gfmFootnoteCallString",start:Object.assign({},o.end),end:Object.assign({},t[t.length-1][1].start)},c={type:"chunkString",contentType:"string",start:Object.assign({},u.start),end:Object.assign({},u.end)},p=[t[r+1],t[r+2],["enter",l,i],t[r+3],t[r+4],["enter",o,i],["exit",o,i],["enter",u,i],["enter",c,i],["exit",c,i],["exit",u,i],t[t.length-2],t[t.length-1],["exit",l,i]];return t.splice(r,t.length-r+1,...p),t}function qC(t,i,r){const l=this,o=l.parser.gfmFootnotes||(l.parser.gfmFootnotes=[]);let u=0,c;return p;function p(y){return t.enter("gfmFootnoteCall"),t.enter("gfmFootnoteCallLabelMarker"),t.consume(y),t.exit("gfmFootnoteCallLabelMarker"),m}function m(y){return y!==94?r(y):(t.enter("gfmFootnoteCallMarker"),t.consume(y),t.exit("gfmFootnoteCallMarker"),t.enter("gfmFootnoteCallString"),t.enter("chunkString").contentType="string",h)}function h(y){if(u>999||y===93&&!c||y===null||y===91||Ge(y))return r(y);if(y===93){t.exit("chunkString");const S=t.exit("gfmFootnoteCallString");return o.includes(gn(l.sliceSerialize(S)))?(t.enter("gfmFootnoteCallLabelMarker"),t.consume(y),t.exit("gfmFootnoteCallLabelMarker"),t.exit("gfmFootnoteCall"),i):r(y)}return Ge(y)||(c=!0),u++,t.consume(y),y===92?g:h}function g(y){return y===91||y===92||y===93?(t.consume(y),u++,h):h(y)}}function HC(t,i,r){const l=this,o=l.parser.gfmFootnotes||(l.parser.gfmFootnotes=[]);let u,c=0,p;return m;function m(A){return t.enter("gfmFootnoteDefinition")._container=!0,t.enter("gfmFootnoteDefinitionLabel"),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(A),t.exit("gfmFootnoteDefinitionLabelMarker"),h}function h(A){return A===94?(t.enter("gfmFootnoteDefinitionMarker"),t.consume(A),t.exit("gfmFootnoteDefinitionMarker"),t.enter("gfmFootnoteDefinitionLabelString"),t.enter("chunkString").contentType="string",g):r(A)}function g(A){if(c>999||A===93&&!p||A===null||A===91||Ge(A))return r(A);if(A===93){t.exit("chunkString");const N=t.exit("gfmFootnoteDefinitionLabelString");return u=gn(l.sliceSerialize(N)),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(A),t.exit("gfmFootnoteDefinitionLabelMarker"),t.exit("gfmFootnoteDefinitionLabel"),S}return Ge(A)||(p=!0),c++,t.consume(A),A===92?y:g}function y(A){return A===91||A===92||A===93?(t.consume(A),c++,g):g(A)}function S(A){return A===58?(t.enter("definitionMarker"),t.consume(A),t.exit("definitionMarker"),o.includes(u)||o.push(u),De(t,x,"gfmFootnoteDefinitionWhitespace")):r(A)}function x(A){return i(A)}}function FC(t,i,r){return t.check(ul,i,t.attempt(BC,i,r))}function VC(t){t.exit("gfmFootnoteDefinition")}function GC(t,i,r){const l=this;return De(t,o,"gfmFootnoteDefinitionIndent",5);function o(u){const c=l.events[l.events.length-1];return c&&c[1].type==="gfmFootnoteDefinitionIndent"&&c[2].sliceSerialize(c[1],!0).length===4?i(u):r(u)}}function YC(t){let r=(t||{}).singleTilde;const l={name:"strikethrough",tokenize:u,resolveAll:o};return r==null&&(r=!0),{text:{126:l},insideSpan:{null:[l]},attentionMarkers:{null:[126]}};function o(c,p){let m=-1;for(;++m<c.length;)if(c[m][0]==="enter"&&c[m][1].type==="strikethroughSequenceTemporary"&&c[m][1]._close){let h=m;for(;h--;)if(c[h][0]==="exit"&&c[h][1].type==="strikethroughSequenceTemporary"&&c[h][1]._open&&c[m][1].end.offset-c[m][1].start.offset===c[h][1].end.offset-c[h][1].start.offset){c[m][1].type="strikethroughSequence",c[h][1].type="strikethroughSequence";const g={type:"strikethrough",start:Object.assign({},c[h][1].start),end:Object.assign({},c[m][1].end)},y={type:"strikethroughText",start:Object.assign({},c[h][1].end),end:Object.assign({},c[m][1].start)},S=[["enter",g,p],["enter",c[h][1],p],["exit",c[h][1],p],["enter",y,p]],x=p.parser.constructs.insideSpan.null;x&&Xt(S,S.length,0,eo(x,c.slice(h+1,m),p)),Xt(S,S.length,0,[["exit",y,p],["enter",c[m][1],p],["exit",c[m][1],p],["exit",g,p]]),Xt(c,h-1,m-h+3,S),m=h+S.length-2;break}}for(m=-1;++m<c.length;)c[m][1].type==="strikethroughSequenceTemporary"&&(c[m][1].type="data");return c}function u(c,p,m){const h=this.previous,g=this.events;let y=0;return S;function S(A){return h===126&&g[g.length-1][1].type!=="characterEscape"?m(A):(c.enter("strikethroughSequenceTemporary"),x(A))}function x(A){const N=Hi(h);if(A===126)return y>1?m(A):(c.consume(A),y++,x);if(y<2&&!r)return m(A);const D=c.exit("strikethroughSequenceTemporary"),E=Hi(A);return D._open=!E||E===2&&!!N,D._close=!N||N===2&&!!E,p(A)}}}class QC{constructor(){this.map=[]}add(i,r,l){KC(this,i,r,l)}consume(i){if(this.map.sort(function(u,c){return u[0]-c[0]}),this.map.length===0)return;let r=this.map.length;const l=[];for(;r>0;)r-=1,l.push(i.slice(this.map[r][0]+this.map[r][1]),this.map[r][2]),i.length=this.map[r][0];l.push(i.slice()),i.length=0;let o=l.pop();for(;o;){for(const u of o)i.push(u);o=l.pop()}this.map.length=0}}function KC(t,i,r,l){let o=0;if(!(r===0&&l.length===0)){for(;o<t.map.length;){if(t.map[o][0]===i){t.map[o][1]+=r,t.map[o][2].push(...l);return}o+=1}t.map.push([i,r,l])}}function XC(t,i){let r=!1;const l=[];for(;i<t.length;){const o=t[i];if(r){if(o[0]==="enter")o[1].type==="tableContent"&&l.push(t[i+1][1].type==="tableDelimiterMarker"?"left":"none");else if(o[1].type==="tableContent"){if(t[i-1][1].type==="tableDelimiterMarker"){const u=l.length-1;l[u]=l[u]==="left"?"center":"right"}}else if(o[1].type==="tableDelimiterRow")break}else o[0]==="enter"&&o[1].type==="tableDelimiterRow"&&(r=!0);i+=1}return l}function $C(){return{flow:{null:{name:"table",tokenize:ZC,resolveAll:WC}}}}function ZC(t,i,r){const l=this;let o=0,u=0,c;return p;function p(R){let ee=l.events.length-1;for(;ee>-1;){const ae=l.events[ee][1].type;if(ae==="lineEnding"||ae==="linePrefix")ee--;else break}const J=ee>-1?l.events[ee][1].type:null,re=J==="tableHead"||J==="tableRow"?_:m;return re===_&&l.parser.lazy[l.now().line]?r(R):re(R)}function m(R){return t.enter("tableHead"),t.enter("tableRow"),h(R)}function h(R){return R===124||(c=!0,u+=1),g(R)}function g(R){return R===null?r(R):me(R)?u>1?(u=0,l.interrupt=!0,t.exit("tableRow"),t.enter("lineEnding"),t.consume(R),t.exit("lineEnding"),x):r(R):Te(R)?De(t,g,"whitespace")(R):(u+=1,c&&(c=!1,o+=1),R===124?(t.enter("tableCellDivider"),t.consume(R),t.exit("tableCellDivider"),c=!0,g):(t.enter("data"),y(R)))}function y(R){return R===null||R===124||Ge(R)?(t.exit("data"),g(R)):(t.consume(R),R===92?S:y)}function S(R){return R===92||R===124?(t.consume(R),y):y(R)}function x(R){return l.interrupt=!1,l.parser.lazy[l.now().line]?r(R):(t.enter("tableDelimiterRow"),c=!1,Te(R)?De(t,A,"linePrefix",l.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(R):A(R))}function A(R){return R===45||R===58?D(R):R===124?(c=!0,t.enter("tableCellDivider"),t.consume(R),t.exit("tableCellDivider"),N):te(R)}function N(R){return Te(R)?De(t,D,"whitespace")(R):D(R)}function D(R){return R===58?(u+=1,c=!0,t.enter("tableDelimiterMarker"),t.consume(R),t.exit("tableDelimiterMarker"),E):R===45?(u+=1,E(R)):R===null||me(R)?K(R):te(R)}function E(R){return R===45?(t.enter("tableDelimiterFiller"),P(R)):te(R)}function P(R){return R===45?(t.consume(R),P):R===58?(c=!0,t.exit("tableDelimiterFiller"),t.enter("tableDelimiterMarker"),t.consume(R),t.exit("tableDelimiterMarker"),I):(t.exit("tableDelimiterFiller"),I(R))}function I(R){return Te(R)?De(t,K,"whitespace")(R):K(R)}function K(R){return R===124?A(R):R===null||me(R)?!c||o!==u?te(R):(t.exit("tableDelimiterRow"),t.exit("tableHead"),i(R)):te(R)}function te(R){return r(R)}function _(R){return t.enter("tableRow"),Q(R)}function Q(R){return R===124?(t.enter("tableCellDivider"),t.consume(R),t.exit("tableCellDivider"),Q):R===null||me(R)?(t.exit("tableRow"),i(R)):Te(R)?De(t,Q,"whitespace")(R):(t.enter("data"),le(R))}function le(R){return R===null||R===124||Ge(R)?(t.exit("data"),Q(R)):(t.consume(R),R===92?de:le)}function de(R){return R===92||R===124?(t.consume(R),le):le(R)}}function WC(t,i){let r=-1,l=!0,o=0,u=[0,0,0,0],c=[0,0,0,0],p=!1,m=0,h,g,y;const S=new QC;for(;++r<t.length;){const x=t[r],A=x[1];x[0]==="enter"?A.type==="tableHead"?(p=!1,m!==0&&(My(S,i,m,h,g),g=void 0,m=0),h={type:"table",start:Object.assign({},A.start),end:Object.assign({},A.end)},S.add(r,0,[["enter",h,i]])):A.type==="tableRow"||A.type==="tableDelimiterRow"?(l=!0,y=void 0,u=[0,0,0,0],c=[0,r+1,0,0],p&&(p=!1,g={type:"tableBody",start:Object.assign({},A.start),end:Object.assign({},A.end)},S.add(r,0,[["enter",g,i]])),o=A.type==="tableDelimiterRow"?2:g?3:1):o&&(A.type==="data"||A.type==="tableDelimiterMarker"||A.type==="tableDelimiterFiller")?(l=!1,c[2]===0&&(u[1]!==0&&(c[0]=c[1],y=zs(S,i,u,o,void 0,y),u=[0,0,0,0]),c[2]=r)):A.type==="tableCellDivider"&&(l?l=!1:(u[1]!==0&&(c[0]=c[1],y=zs(S,i,u,o,void 0,y)),u=c,c=[u[1],r,0,0])):A.type==="tableHead"?(p=!0,m=r):A.type==="tableRow"||A.type==="tableDelimiterRow"?(m=r,u[1]!==0?(c[0]=c[1],y=zs(S,i,u,o,r,y)):c[1]!==0&&(y=zs(S,i,c,o,r,y)),o=0):o&&(A.type==="data"||A.type==="tableDelimiterMarker"||A.type==="tableDelimiterFiller")&&(c[3]=r)}for(m!==0&&My(S,i,m,h,g),S.consume(i.events),r=-1;++r<i.events.length;){const x=i.events[r];x[0]==="enter"&&x[1].type==="table"&&(x[1]._align=XC(i.events,r))}return t}function zs(t,i,r,l,o,u){const c=l===1?"tableHeader":l===2?"tableDelimiter":"tableData",p="tableContent";r[0]!==0&&(u.end=Object.assign({},Bi(i.events,r[0])),t.add(r[0],0,[["exit",u,i]]));const m=Bi(i.events,r[1]);if(u={type:c,start:Object.assign({},m),end:Object.assign({},m)},t.add(r[1],0,[["enter",u,i]]),r[2]!==0){const h=Bi(i.events,r[2]),g=Bi(i.events,r[3]),y={type:p,start:Object.assign({},h),end:Object.assign({},g)};if(t.add(r[2],0,[["enter",y,i]]),l!==2){const S=i.events[r[2]],x=i.events[r[3]];if(S[1].end=Object.assign({},x[1].end),S[1].type="chunkText",S[1].contentType="text",r[3]>r[2]+1){const A=r[2]+1,N=r[3]-r[2]-1;t.add(A,N,[])}}t.add(r[3]+1,0,[["exit",y,i]])}return o!==void 0&&(u.end=Object.assign({},Bi(i.events,o)),t.add(o,0,[["exit",u,i]]),u=void 0),u}function My(t,i,r,l,o){const u=[],c=Bi(i.events,r);o&&(o.end=Object.assign({},c),u.push(["exit",o,i])),l.end=Object.assign({},c),u.push(["exit",l,i]),t.add(r+1,0,u)}function Bi(t,i){const r=t[i],l=r[0]==="enter"?"start":"end";return r[1][l]}const JC={name:"tasklistCheck",tokenize:tE};function eE(){return{text:{91:JC}}}function tE(t,i,r){const l=this;return o;function o(m){return l.previous!==null||!l._gfmTasklistFirstContentOfListItem?r(m):(t.enter("taskListCheck"),t.enter("taskListCheckMarker"),t.consume(m),t.exit("taskListCheckMarker"),u)}function u(m){return Ge(m)?(t.enter("taskListCheckValueUnchecked"),t.consume(m),t.exit("taskListCheckValueUnchecked"),c):m===88||m===120?(t.enter("taskListCheckValueChecked"),t.consume(m),t.exit("taskListCheckValueChecked"),c):r(m)}function c(m){return m===93?(t.enter("taskListCheckMarker"),t.consume(m),t.exit("taskListCheckMarker"),t.exit("taskListCheck"),p):r(m)}function p(m){return me(m)?i(m):Te(m)?t.check({tokenize:nE},i,r)(m):r(m)}}function nE(t,i,r){return De(t,l,"whitespace");function l(o){return o===null?r(o):i(o)}}function aE(t){return Fb([EC(),IC(),YC(t),$C(),eE()])}const iE={};function Mv(t){const i=this,r=t||iE,l=i.data(),o=l.micromarkExtensions||(l.micromarkExtensions=[]),u=l.fromMarkdownExtensions||(l.fromMarkdownExtensions=[]),c=l.toMarkdownExtensions||(l.toMarkdownExtensions=[]);o.push(aE(r)),u.push(AC()),c.push(jC(r))}function rE(){const{id:t}=Yi(),{locale:i,t:r,path:l}=wt(),o=bw(t,i);return o?b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-6 pb-12",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${o.title} · ${Xe}`}),b.jsx("meta",{name:"description",content:`${o.title} - ${o.tags.join(", ")}`}),b.jsx("meta",{property:"og:title",content:`${o.title} · ${Xe}`}),b.jsx("meta",{property:"og:description",content:`${o.title} - ${o.tags.join(", ")}`}),b.jsx("meta",{property:"og:type",content:"article"}),o.date&&b.jsx("meta",{property:"article:published_time",content:o.date}),o.image&&b.jsx("meta",{property:"og:image",content:o.image}),b.jsx("meta",{name:"twitter:card",content:o.image?"summary_large_image":"summary"}),b.jsx("meta",{name:"twitter:title",content:`${o.title} · ${Xe}`}),b.jsx("meta",{name:"twitter:description",content:`${o.title} - ${o.tags.join(", ")}`}),o.image&&b.jsx("meta",{name:"twitter:image",content:o.image})]}),b.jsx("div",{className:"mb-4",children:b.jsx(Ze,{to:l("/articles"),className:"text-textTertiary hover:text-textPrimary text-sm transition-colors",children:r.articles.back})}),o.isFallback&&b.jsx("p",{className:"text-sm text-textTertiary bg-cardBackground border border-cardBorder rounded-lg px-4 py-2",children:r.articles.englishOnly}),o.image&&b.jsx("img",{src:o.image,alt:o.title,className:"w-full rounded-lg object-contain max-h-130",style:{aspectRatio:"3/2"}}),b.jsxs("div",{className:"flex items-center gap-3",children:[o.date&&b.jsx("span",{className:"text-textTertiary text-sm",children:o.date}),o.tags.map(u=>b.jsx("span",{className:"text-xs bg-cardBackground border border-cardBorder text-textSecondary px-2 py-0.5 rounded-full",children:u},u))]}),b.jsx(cv,{remarkPlugins:[Mv],components:{h1:({children:u})=>b.jsx("h1",{className:"text-3xl font-bold text-textPrimary mt-8 mb-4",children:u}),h2:({children:u})=>b.jsx("h2",{className:"text-2xl font-semibold text-textPrimary mt-8 mb-3",children:u}),h3:({children:u})=>b.jsx("h3",{className:"text-xl font-semibold text-textPrimary mt-6 mb-2",children:u}),p:({children:u})=>b.jsx("p",{className:"text-textSecondary leading-7 mb-4",children:u}),a:({href:u,children:c})=>b.jsx("a",{href:u,target:"_blank",rel:"noopener noreferrer",className:"text-accent hover:underline",children:c}),pre:({children:u})=>b.jsx("pre",{className:"bg-cardBackground border border-cardBorder rounded-lg p-4 mb-4 overflow-x-auto",children:u}),code:({children:u,className:c})=>String(u).includes(`
`)||!!c?b.jsx("code",{className:`text-sm font-mono text-textSecondary ${c??""}`,children:u}):b.jsx("code",{className:"bg-cardBackground border border-cardBorder text-accent px-1.5 py-0.5 rounded text-sm font-mono",children:u}),ul:({children:u})=>b.jsx("ul",{className:"list-disc list-inside text-textSecondary space-y-1 mb-4 ml-4",children:u}),ol:({children:u})=>b.jsx("ol",{className:"list-decimal list-inside text-textSecondary space-y-1 mb-4 ml-4",children:u}),li:({children:u})=>b.jsx("li",{className:"leading-7",children:u}),blockquote:({children:u})=>b.jsx("blockquote",{className:"border-l-4 border-accent pl-4 text-textSecondary italic my-4",children:u}),img:({src:u,alt:c})=>b.jsx("img",{src:u,alt:c,className:"rounded-lg max-w-full my-4"}),hr:()=>b.jsx("hr",{className:"border-cardBorder my-8"})},children:o.content})]}):b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-4",children:[b.jsx("p",{className:"text-textSecondary",children:r.articles.notFound}),b.jsx(Ze,{to:l("/articles"),className:"text-accent hover:underline",children:r.articles.backShort})]})}const zy=Array.from(new Set(sd.flatMap(t=>t.tags))).sort();function lE(){const{locale:t,t:i,path:r}=wt(),[l,o]=$.useState(null),u=Rd(t),c=l?u.filter(m=>m.tags.includes(l)):u;function p(m){o(h=>h===m?null:m)}return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-6",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${i.articles.title} · ${Xe}`}),b.jsx("meta",{name:"description",content:i.articles.metaDescription}),b.jsx("meta",{property:"og:title",content:`${i.articles.title} · ${Xe}`}),b.jsx("meta",{property:"og:description",content:i.articles.metaDescription}),b.jsx("meta",{property:"og:type",content:"website"}),b.jsx("meta",{name:"twitter:card",content:"summary"}),b.jsx("meta",{name:"twitter:title",content:`${i.articles.title} · ${Xe}`}),b.jsx("meta",{name:"twitter:description",content:i.articles.metaDescription})]}),b.jsx("h1",{className:"text-3xl font-bold",children:i.articles.title}),zy.length>0&&b.jsx("div",{className:"flex flex-wrap gap-2",children:zy.map(m=>b.jsx("button",{onClick:()=>p(m),className:`text-xs px-3 py-1 rounded-full border transition-colors cursor-pointer ${l===m?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:m},m))}),c.length===0&&b.jsx("p",{className:"text-textSecondary",children:i.articles.noArticlesForTag}),b.jsx("ul",{className:"space-y-4",children:c.map(m=>b.jsx("li",{children:b.jsx(Ze,{to:r(`/articles/${m.slug}`),className:"group block",children:b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-lg overflow-hidden hover:border-accent transition-colors flex flex-col sm:flex-row",children:[m.image&&b.jsx("img",{src:m.image,alt:m.title,className:"w-full sm:w-50 shrink-0 object-contain",style:{aspectRatio:"3/2"}}),b.jsxs("div",{className:"p-4 flex flex-col justify-center",children:[b.jsx("h2",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:m.title}),m.description&&b.jsx("p",{className:"text-textSecondary text-sm mt-1 line-clamp-2",children:m.description}),b.jsxs("div",{className:"flex items-center gap-3 mt-2 flex-wrap",children:[m.date&&b.jsx("span",{className:"text-textTertiary text-sm",children:m.date}),m.tags.length>0&&b.jsx("div",{className:"flex gap-2 flex-wrap",children:m.tags.map(h=>b.jsx("button",{onClick:g=>{g.preventDefault(),p(h)},className:`text-xs px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${l===h?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:h},h))})]})]})]})})},m.slug))})]})}const sE=`---
name: Gym Timer: Workout Interval
subtitle: HIIT, Strength & Cardio Timer
appStoreUrl: https://apps.apple.com/us/app/gym-timer-workout-interval/id6759486626
hero: /images/apps/gym-timer/hero.webp
heroAlt: Gym Timer on three iPhones showing the preset list, a rest countdown and the new preset builder, under the line "Eyes on the weights, not the clock"
screenshots: /images/apps/gym-timer/01-intervals.webp | Interval timer showing a 26 second rest in round 1 of 6, with sound, vibration and voice toggles; /images/apps/gym-timer/02-presets.webp | Home screen with quick-start presets and Pro presets; /images/apps/gym-timer/03-countdown.webp | HIIT Burst countdown with buttons to add or remove 15 seconds; /images/apps/gym-timer/04-custom.webp | New preset builder with a name, category, interval mode and work duration; /images/apps/gym-timer/05-voice.webp | Settings on iPad with sound, vibration, voice countdown, coaching cues, get ready and auto-restart
---

# **Gym Timer: Workout Interval**

Eyes on the weights, not the clock. Gym Timer counts your work and rest periods with sound, vibration and a spoken countdown, so you can stay on the set instead of looking at your phone.

Start a preset in one tap, or build your own timer for HIIT, strength training, circuits and cardio intervals. The big, dark display is easy to read from across the rack.

<!-- screenshots -->

### Features

- **Work and rest intervals** with a round counter that keeps track for you
- **Sound, vibration and voice alerts**, each with its own switch. Sound plays even when the phone is on silent
- **Voice countdown** that says 3, 2, 1 and Rest, Go or Done over your music, in a female or male voice
- **Coaching cues** that call out "Halfway" mid-set and "Last round" on the final round
- **Quick-start presets** for HIIT, strength rest, power rest and active recovery
- **Custom preset builder** with categories and separate work and rest durations
- **Adjust on the fly**: add or remove 15 seconds, skip to the next phase or restart
- **Get ready countdown** before the timer starts, and **auto-restart** when it finishes
- **Live Activity** on the lock screen and in the Dynamic Island
- **Apple Watch app** to run a timer from your wrist
- Works on iPhone and iPad

---

### Free and Pro

The free version includes the four quick-start presets, one custom preset to try the builder, the Apple Watch app with the free presets, and the timer features above. It shows a small banner ad.

Pro unlocks:

- Unlimited custom presets
- Interval mode with work and rest rounds
- Tabata Classic, Cardio Interval and EMOM presets
- Voice countdown and coaching cues
- Every preset on Apple Watch
- No ads

Pro is a monthly subscription ($0.99) or a one-time lifetime purchase ($4.99). Prices vary by country.

---

Built for HIIT sessions, strength training, circuit workouts and cardio intervals. Designed to support focus, consistency and progress.

## TERMS OF USE

_Last updated: December 9, 2026_

These terms apply to the Gym Timer app for iPhone, iPad and Apple Watch ("Gym Timer", "the app"), made by Agus Tiyansyah Syam ("I", "me"). By downloading or using the app, you agree to them.

---

## 1. Licence

Gym Timer is licensed to you, not sold, under Apple's [Licensed Application End User License Agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) (the "Standard EULA"). The Standard EULA applies in full, and these terms add details that are specific to Gym Timer. Where the two conflict, the Standard EULA wins.

---

## 2. Free version and Pro

Gym Timer is free to download. The free version includes the four quick-start presets, one custom preset, the Apple Watch app with the free presets, and shows a small banner ad. Gym Timer Pro removes ads and unlocks the Pro features described above.

Pro is available as:

- **A monthly subscription**, renewed every month
- **A lifetime purchase**, a one-time payment that does not renew

The price for your country is shown in the app before you buy.

---

## 3. Subscriptions

- Payment is charged to your Apple Account when you confirm the purchase.
- A subscription renews automatically unless you turn off auto-renew at least 24 hours before the end of the current period. Your account is charged for the renewal within the 24 hours before the period ends.
- You can manage or cancel a subscription in the iPhone Settings app: tap your name, then Subscriptions. Cancelling stops the next renewal, and Pro stays active until the end of the period you have paid for.
- If a free trial or introductory offer is ever available, any unused part of it ends when you buy a subscription.

---

## 4. Refunds and restoring purchases

Purchases are handled by Apple, so refunds are handled by Apple too. You can request one at [reportaproblem.apple.com](https://reportaproblem.apple.com). If you reinstall the app or move to a new iPhone, open the Pro upgrade screen and tap Restore Purchase to get Pro back.

---

## 5. Health disclaimer

Gym Timer is a timer. It does not give medical or professional fitness advice. Talk to a qualified healthcare professional before starting a new exercise program, and stop if you feel pain or discomfort. You exercise at your own risk.

---

## 6. The app is provided as is

I work to keep Gym Timer reliable, but the app is provided "as is", without warranties beyond those required by law. To the extent the law allows, I am not liable for injuries related to workouts, loss of data, or other indirect damage that comes from using the app. Nothing in these terms limits rights you have under consumer protection law.

---

## 7. Changes

I may update these terms as the app changes. The date at the top shows the latest version. If you keep using the app after a change, the updated terms apply.

---

## 8. Contact

Questions about these terms? Email support@agustiyan.dev.

## PRIVACY POLICY

_Last updated: December 4, 2026_

## 1. Overview

Your privacy is important to us.

This App is designed to collect minimal personal data.

---

## 2. Information We Collect

### a) Personal Information

We do not require account creation and do not directly collect personal information such as:

- Name
- Email address
- Phone number

Unless you voluntarily contact us.

---

### b) Usage Data

The App does not include its own analytics. If you have chosen to share analytics with app developers in your device settings, Apple may provide us with aggregated, anonymous data such as:

- App usage and feature engagement
- Crash reports
- Device type
- iOS version

This data is used solely to improve the App experience.

---

### c) Advertising

The free version of the App shows banner ads served by Google AdMob. To deliver and measure ads, Google may collect information such as your IP address, device type, operating system and ad interactions.

The App does not ask for permission to track you across other apps and websites, so ads are not personalized using your device's advertising identifier. Upgrading to Pro removes ads.

---

### d) In-App Purchases

All payments are processed by Apple.

We do not receive or store payment details.

---

## 3. Data Storage

Workout presets and settings are stored locally on your device. If you use the Apple Watch app, presets are sent directly to your paired watch.

We do not sell or share your personal data.

---

## 4. Third-Party Services

The App may use:

- Apple In-App Purchase services
- Apple App Analytics
- Google AdMob (free version only), see [Google's Privacy Policy](https://policies.google.com/privacy)

These services may collect information in accordance with their own privacy policies.

---

## 5. Children's Privacy

The App is not directed at children under 13.

We do not knowingly collect data from children.

---

## 6. Data Security

We take reasonable measures to protect data; however, no method of electronic storage is 100% secure.

---

## 7. Changes to This Policy

We may update this Privacy Policy from time to time. Continued use of the App after changes constitutes acceptance.

## 8. Contact

If you have questions about this Privacy Policy, contact:

support@agustiyan.dev
`,oE=`---
name: Lumen Drift
subtitle: Hold back the dark for as long as you can
appStoreUrl: https://apps.apple.com/us/app/lumen-drift-survive-the-dark/id6844905511
hero: /images/apps/lumen-drift/hero.webp
heroAlt: Lumen Drift on five iPhones showing a drifting light fighting the swarm and a level-up choice, under the line "Hold back the dark"
screenshots: /images/apps/lumen-drift/01-swarm.webp | A drifting light trailing a glowing tail through a swarm of red-eyed shadows; /images/apps/lumen-drift/02-powers.webp | Level 27 choice between three gifts of light: Renewal, Bark Plating and Wisp Seekers; /images/apps/lumen-drift/03-kings.webp | A spiked Hollow King facing chain lightning and a beam of light; /images/apps/lumen-drift/04-ultimates.webp | The Solar Lance ultimate tearing through a dense swarm around a Hollow King; /images/apps/lumen-drift/05-weapons.webp | Chain lightning arcing between shadows as the light drifts through the dark; /images/apps/lumen-drift/06-progress.webp | End of run summary showing Night 5, 17:33 survived, 6847 banished and 1,595 embers earned; /images/apps/lumen-drift/07-lights.webp | Main menu with best time, the chosen Light and ultimate, and six starting weapons to pick from
---

# **Lumen Drift**

Start as a single spark and grow into a river of light. Lumen Drift is a survival game for iPhone: drift through the dark, gather light, choose a new power every level and hold back the swarm for as long as you can.

<!-- screenshots -->

### Features

- **One-thumb controls**: steer your light and let your weapons fire on their own
- **A new gift of light every level**, from seeking wisps and chain lightning to frost trails and healing
- **Nights that grow harder**, with kings of the dark rising to stop you
- **Ultimates** such as Starburst, Sanctuary and Lightfall, charged as you fight
- **Embers** earned every run, spent in the Sanctum on permanent upgrades, new Lights and trails
- **Game Center leaderboards** for longest survival, furthest Night and most banished
- **Original music and sound**, made for the game
- Plays offline

---

### Free to play

Lumen Drift is free to download and free to play. It shows ads: optional rewarded ads you can watch to revive once per run or double a run's embers, and an occasional ad between runs. Optional in-app purchases remove the ads between runs, add embers, or unlock Lights and trails early. Everything that affects gameplay can also be earned with embers by playing.

## TERMS OF USE

_Last updated: December 9, 2026_

These terms apply to the Lumen Drift game for iPhone ("Lumen Drift", "the game"), made by Agus Tiyansyah Syam ("I", "me"). By downloading or playing the game, you agree to them.

---

## 1. Licence

Lumen Drift is licensed to you, not sold, under Apple's [Licensed Application End User License Agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) (the "Standard EULA"). The Standard EULA applies in full, and these terms add details that are specific to Lumen Drift. Where the two conflict, the Standard EULA wins.

---

## 2. Ads

Lumen Drift is supported by ads served by Google AdMob:

- **Rewarded ads** are always your choice. You can watch one to revive once per run (Rekindle) or to double the embers from a run.
- **Ads between runs** may appear when you leave the end-of-run screen, at most once every few runs.

Ads are made by third-party advertisers. I don't control their content and I'm not responsible for the products or services they promote.

---

## 3. In-app purchases

The game offers optional one-time purchases. There are no subscriptions.

- **Ember packs**: a set amount of embers, added to your balance once.
- **Lights**: unlock a specific playable Light. Each Light can also be unlocked with embers.
- **All Trails**: unlocks every buyable trail, including trails added later. Trails are cosmetic only.
- **Remove Ads**: removes ads between runs, and gives you Rekindle and Double embers without watching an ad.
- **Starter Pack**: Remove Ads, a Light, a trail and a one-time amount of embers.

The price for your country is shown in the game before you buy. Payment is charged to your Apple Account when you confirm the purchase.

---

## 4. Embers and other in-game items

- Embers, Lights, trails and upgrades are part of the game. They have no real-world value and can't be exchanged for money, sold, or transferred to another person or account.
- Your progress, including your ember balance, is saved on your device. There is no online account, so if you delete the game or move to a new iPhone without restoring a backup, your progress and embers can be lost.
- **Restore purchases** in the store screen brings back one-time unlocks you've bought (Remove Ads, Lights, All Trails and the Starter Pack unlocks) on the same Apple Account. Ember packs and embers earned by playing aren't restored.
- I may rebalance the game over time, for example by changing upgrade costs, rewards or difficulty, to keep it fair and fun.

---

## 5. Refunds

Purchases are handled by Apple, so refunds are handled by Apple too. You can request one at [reportaproblem.apple.com](https://reportaproblem.apple.com).

---

## 6. Fair play

Please don't cheat or tamper with the game: no modifying the app or its saved data, no exploiting bugs to gain purchases or rewards, and no interfering with ads, for example by clicking ads in bulk or using tools that fake ad views. If I find abuse of this kind, I may reverse rewards obtained through it.

---

## 7. Health and safety

Lumen Drift has bright flashes, fast motion, screen shake and vibration. A small number of people may have seizures or other reactions when exposed to flashing lights or patterns, even with no history of epilepsy. If you or anyone in your family has had a seizure or epilepsy, talk to a doctor before playing. Stop playing right away if you feel dizzy, have blurred vision, eye or muscle twitches, or any discomfort. Take breaks during long sessions.

---

## 8. The game is provided as is

I work to keep Lumen Drift fun and reliable, but the game is provided "as is", without warranties beyond those required by law. To the extent the law allows, I am not liable for lost progress, lost in-game items, or other indirect damage that comes from using the game. Nothing in these terms limits rights you have under consumer protection law.

---

## 9. Changes

I may update these terms as the game changes. The date at the top shows the latest version. If you keep playing after a change, the updated terms apply.

---

## 10. Contact

Questions about these terms? Email support@agustiyan.dev.

## PRIVACY POLICY

_Last updated: December 9, 2026_

## 1. Overview

This policy explains what information Lumen Drift ("the game"), made by Agus Tiyansyah Syam ("I", "me"), collects and how it is used. The short version: the game has no accounts and I don't run any servers for it. Your progress stays on your device. The ads in the game are served by Google, which collects some information to show and measure them.

---

## 2. Information I don't collect

You don't need an account to play, and the game doesn't ask for your name, email address, phone number, contacts, photos or precise location. I only receive personal information if you choose to email me.

---

## 3. Information stored on your device

Your game progress is saved locally on your iPhone: your ember balance, upgrades, unlocked Lights and trails, best times and settings, plus a record of which purchases have been credited. It is never sent to me. It can be included in your iPhone's own backups, which Apple handles. Deleting the game deletes this data.

---

## 4. Advertising

Ads are served by **Google AdMob**. To show ads, measure them and prevent fraud, Google's software in the game may collect:

- Your IP address, which can indicate your approximate location
- Device information, such as the device model, operating system version and language
- Your device's advertising identifier (IDFA), only if you allow tracking
- Ad interactions, such as which ads were shown and tapped
- App usage, crash and performance information related to the ads

**Your choices:**

- **Tracking permission**: the game asks for Apple's permission before your advertising identifier can be used to personalize ads across other companies' apps and websites. If you choose "Ask App Not to Track", ads are still shown but aren't personalized using that identifier. You can change this at any time in Settings > Privacy & Security > Tracking.
- **Consent in the EEA, UK and Switzerland**: if you are in a region that requires it, a consent form from Google appears before ads are loaded, where you can accept or decline personalized ads. You can change your choice later with **Ad privacy choices** in the game's store screen.
- **Remove Ads** stops the ads between runs. Rewarded ads are only shown when you choose to watch one.

Google uses this information under its own policies. See [how Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites) and [Google's Privacy Policy](https://policies.google.com/privacy).

---

## 5. In-app purchases

All payments are processed by Apple. I never receive your payment details. When you make a purchase, Apple confirms the transaction to the game on your device so it can unlock what you bought.

---

## 6. Game Center

If you're signed in to Game Center, the game sends your best survival time, furthest Night and most enemies banished to Apple's Game Center leaderboards. Other Game Center players can see your scores alongside your Game Center nickname. Game Center is run by Apple under Apple's privacy policy, and you can manage or turn it off in Settings > Game Center.

---

## 7. Analytics

The game does not include its own analytics. If you have chosen to share analytics with app developers in your device settings, Apple may provide me with aggregated, anonymous information such as crash reports, device types and iOS versions. I use it only to fix problems and improve the game.

---

## 8. Third-party services

- Apple App Store, In-App Purchase and Game Center, see [Apple's Privacy Policy](https://www.apple.com/legal/privacy/)
- Google AdMob and Google's consent tools, see [Google's Privacy Policy](https://policies.google.com/privacy)

I don't sell your personal information, and I don't share it with anyone other than these services as described above.

---

## 9. Your rights

Because I don't keep personal information about you on any server, there is nothing for me to access, correct or delete on my side, apart from emails you send me, which I'll delete on request. You can erase your game data by deleting the game. For data collected by Google for advertising, use the choices described in section 4, or Google's own privacy controls.

---

## 10. Children's privacy

Lumen Drift is not directed at children under 13, and I don't knowingly collect personal information from them. If you believe a child under 13 has sent me personal information, contact me and I'll delete it.

---

## 11. Changes to this policy

I may update this policy as the game changes. The date at the top shows the latest version. If you keep playing after a change, the updated policy applies.

---

## 12. Contact

If you have questions about this Privacy Policy, email support@agustiyan.dev.
`;function uE(t){const i=t.match(/^---\r?\n([\s\S]*?)\r?\n---/);if(!i)return{meta:{},content:t};const r={};for(const l of i[1].split(`
`)){const o=l.indexOf(":");if(o===-1)continue;const u=l.slice(0,o).trim(),c=l.slice(o+1).trim();u&&(r[u]=c)}return{meta:r,content:t.slice(i[0].length).trim()}}const cE=Object.assign({"../apps/gym-timer.md":sE,"../apps/lumen-drift.md":oE});function dE(t){return t?t.split(";").map(i=>{const[r,l=""]=i.split("|").map(o=>o.trim());return{src:r,alt:l}}).filter(i=>i.src):[]}function Ry(t,i){const{meta:r,content:l}=uE(i);return{slug:t,name:r.name??t,subtitle:r.subtitle??"",appStoreUrl:r.appStoreUrl??"",hero:r.hero||void 0,heroAlt:r.heroAlt||void 0,screenshots:dE(r.screenshots),content:l}}const zv=new Map,Jd=[];for(const[t,i]of Object.entries(cE)){const r=t.split("/").pop();if(r.endsWith(".id.md")){const l=r.replace(".id.md","");zv.set(l,Ry(l,i))}else Jd.push(Ry(r.replace(".md",""),i))}Jd.map(t=>t.slug);function fE(t,i){const r=Jd.find(l=>l.slug===t);return!r||i==="en"?r:zv.get(r.slug)??{...r,isFallback:!0}}const By="<!-- screenshots -->",pE={h1:({children:t})=>b.jsx("h1",{className:"text-3xl font-bold text-textPrimary mt-8 mb-4",children:t}),h2:({children:t})=>b.jsx("h2",{className:"text-2xl font-semibold text-textPrimary mt-8 mb-3",children:t}),h3:({children:t})=>b.jsx("h3",{className:"text-xl font-semibold text-textPrimary mt-6 mb-2",children:t}),p:({children:t})=>b.jsx("p",{className:"text-textSecondary leading-7 mb-4",children:t}),a:({href:t,children:i})=>b.jsx("a",{href:t,target:"_blank",rel:"noopener noreferrer",className:"text-accent hover:underline",children:i}),pre:({children:t})=>b.jsx("pre",{className:"bg-cardBackground border border-cardBorder rounded-lg p-4 mb-4 overflow-x-auto",children:t}),code:({children:t,className:i})=>String(t).includes(`
`)||!!i?b.jsx("code",{className:`text-sm font-mono text-textSecondary ${i??""}`,children:t}):b.jsx("code",{className:"bg-cardBackground border border-cardBorder text-accent px-1.5 py-0.5 rounded text-sm font-mono",children:t}),ul:({children:t})=>b.jsx("ul",{className:"list-disc list-inside text-textSecondary space-y-1 mb-4 ml-4",children:t}),ol:({children:t})=>b.jsx("ol",{className:"list-decimal list-inside text-textSecondary space-y-1 mb-4 ml-4",children:t}),li:({children:t})=>b.jsx("li",{className:"leading-7",children:t}),blockquote:({children:t})=>b.jsx("blockquote",{className:"border-l-4 border-accent pl-4 text-textSecondary italic my-4",children:t}),img:({src:t,alt:i})=>b.jsx("img",{src:t,alt:i,className:"rounded-lg max-w-full my-4"}),hr:()=>b.jsx("hr",{className:"border-cardBorder my-8"})};function Iy({content:t}){return b.jsx(cv,{remarkPlugins:[Mv],components:pE,children:t})}function mE(){const{id:t}=Yi(),{locale:i,t:r,path:l}=wt(),o=fE(t,i);if(!o)return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-4",children:[b.jsx("p",{className:"text-textSecondary",children:r.apps.notFound}),b.jsx(Ze,{to:l("/about"),className:"text-accent hover:underline",children:r.apps.backShort})]});const u=o.content.indexOf(By),c=u===-1?"":o.content.slice(0,u),p=u===-1?o.content:o.content.slice(u+By.length),m=o.hero?`${Us}${o.hero}`:void 0;return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-6 pb-12",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${o.name} · ${Xe}`}),b.jsx("meta",{name:"description",content:o.subtitle}),b.jsx("meta",{property:"og:title",content:`${o.name} · ${Xe}`}),b.jsx("meta",{property:"og:description",content:o.subtitle}),b.jsx("meta",{property:"og:type",content:"website"}),m&&b.jsx("meta",{property:"og:image",content:m}),b.jsx("meta",{name:"twitter:card",content:m?"summary_large_image":"summary"}),b.jsx("meta",{name:"twitter:title",content:`${o.name} · ${Xe}`}),b.jsx("meta",{name:"twitter:description",content:o.subtitle}),m&&b.jsx("meta",{name:"twitter:image",content:m})]}),b.jsx("div",{className:"mb-4",children:b.jsx(Ze,{to:l("/about"),className:"text-textTertiary hover:text-textPrimary text-sm transition-colors",children:r.apps.back})}),o.isFallback&&b.jsx("p",{className:"text-sm text-textTertiary bg-cardBackground border border-cardBorder rounded-lg px-4 py-2",children:r.apps.englishOnly}),o.hero&&b.jsx("img",{src:o.hero,alt:o.heroAlt??o.name,className:"w-full rounded-2xl border border-cardBorder"}),o.appStoreUrl&&b.jsxs("a",{href:o.appStoreUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 bg-cardBackground border border-cardBorder text-textSecondary hover:text-textPrimary text-sm px-4 py-2 rounded-lg transition-colors",children:[b.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:b.jsx("path",{d:"M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"})}),r.apps.viewOnAppStore]}),c&&b.jsx(Iy,{content:c}),o.screenshots.length>0&&b.jsx("div",{className:"-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 my-6",children:o.screenshots.map(h=>b.jsx("img",{src:h.src,alt:h.alt,loading:"lazy",className:"h-[420px] w-auto shrink-0 snap-start rounded-2xl border border-cardBorder"},h.src))}),p&&b.jsx(Iy,{content:p})]})}function Xi(t,i,r){if(i==="en")return t;const l=r[t.slug];if(!l)return t;const{realWorldExamples:o,...u}=l,c={...t,...u};return o&&t.realWorldExamples&&(c.realWorldExamples=t.realWorldExamples.map((p,m)=>({...p,example:o[m]??p.example}))),c}function Rv(t,i,r){return i==="en"?t:r[t]??t}const Bv={"Data Structures":"Struktur Data",Sorting:"Sorting (Pengurutan)",Searching:"Searching (Pencarian)","Graph Algorithms":"Algoritma Graph"},Iv={array:{description:"Blok memori yang bersebelahan untuk menyimpan elemen bertipe sama, yang bisa diakses lewat index dalam waktu O(1).",keyPoints:["Akses acak O(1): elemen mana pun bisa langsung diambil lewat index","Ramah cache: elemen disimpan berurutan di memori","Insert/delete di bagian depan butuh O(n) karena semua elemen harus digeser","Dynamic array (ArrayList, Vec) menggandakan kapasitas saat penuh, sehingga append rata-rata O(1) (amortized)","Pilihan terbaik saat operasi utamanya adalah akses berdasarkan index"]},"linked-list":{description:"Rangkaian node, di mana setiap node menyimpan sebuah nilai dan pointer ke node berikutnya.",keyPoints:["Insert/delete O(1) di head (atau di node mana pun yang pointer-nya sudah dipegang)","Pencarian O(n) karena harus ditelusuri dari head, tidak ada akses acak","Butuh memori lebih banyak per elemen dibanding array (ada pointer tambahan di setiap node)","Insert/delete tidak perlu menggeser elemen, cukup sambungkan ulang pointer-nya","Doubly linked list menambahkan pointer prev agar bisa menelusuri mundur dalam O(1)"]},stack:{description:"Struktur LIFO (Last In, First Out): elemen ditambahkan dan diambil dari ujung yang sama (top).",keyPoints:["LIFO: elemen yang terakhir di-push adalah yang pertama di-pop","Push, Pop, dan Peek semuanya O(1)","Biasanya diimplementasikan dengan dynamic array atau linked list","Menjadi dasar call stack fungsi, fitur undo/redo, dan evaluasi ekspresi","Banyak masalah rekursif bisa ditulis ulang secara iteratif dengan stack eksplisit"]},queue:{description:"Struktur FIFO (First In, First Out): elemen ditambahkan di belakang dan diambil dari depan.",keyPoints:["FIFO: elemen yang pertama di-enqueue adalah yang pertama di-dequeue","Enqueue (tambah di belakang) dan Dequeue (ambil dari depan) bernilai O(1)","Gunakan deque (double-ended queue) agar kedua ujung bisa diakses dalam O(1)","Queue berbasis array punya dequeue O(n), kecuali memakai circular buffer atau deque","Penting untuk BFS, penjadwalan tugas, dan buffering"]},"hash-table":{description:"Penyimpanan key-value yang memakai hash function untuk memetakan key ke index bucket, sehingga pencarian rata-rata O(1).",keyPoints:["Rata-rata O(1) untuk insert, delete, dan lookup","Hash collision (dua key masuk ke bucket yang sama) bisa menurunkan performa hingga O(n) di kasus terburuk","Strategi umum menangani collision: chaining (linked list per bucket) atau open addressing","Load factor (n/kapasitas) yang terlalu tinggi (biasanya > 0.75) memicu resize","Key harus bisa di-hash; urutannya tidak dijamin (gunakan LinkedHashMap jika butuh urutan penyisipan)"]},"bubble-sort":{description:'Berulang kali menukar elemen bersebelahan yang urutannya salah, sehingga elemen terbesar yang belum terurut "menggelembung" ke posisinya di setiap putaran.',keyPoints:["Mudah diimplementasikan, tetapi tidak efisien untuk data besar","Setiap satu putaran penuh menempatkan satu elemen lagi di posisi akhirnya","Bisa dioptimalkan: jika tidak ada pertukaran dalam satu putaran, array sudah terurut dan proses bisa berhenti","Stable sort: urutan relatif elemen yang nilainya sama tetap terjaga","In-place: hanya butuh ruang tambahan O(1)"]},"selection-sort":{description:"Berulang kali mencari elemen terkecil dari bagian yang belum terurut, lalu memindahkannya ke batas bagian yang sudah terurut.",keyPoints:["Selalu melakukan tepat n−1 pertukaran apa pun input-nya, berguna saat operasi tulis itu mahal","Selalu O(n²), tidak lebih cepat meskipun data sudah terurut","In-place dan mudah diimplementasikan","Secara default tidak stable (pertukaran bisa mengubah urutan relatif elemen yang sama)","Paling cocok untuk array kecil atau saat jumlah pertukaran perlu ditekan"]},"insertion-sort":{description:"Membangun sub-array terurut satu elemen demi satu, dengan menyisipkan setiap elemen baru ke posisi yang tepat.",keyPoints:["Kasus terbaik O(n) pada data yang hampir terurut, sangat praktis","Algoritma online: bisa mengurutkan elemen satu per satu saat datang","Stable sort: elemen yang sama tetap pada urutan aslinya","Dipakai sebagai tahap akhir pada hybrid sort seperti Timsort (Python, Java) untuk subarray kecil","Efisien untuk input kecil (n < 20) karena overhead-nya rendah"]},"merge-sort":{description:"Algoritma divide-and-conquer yang membagi array menjadi dua secara rekursif, mengurutkan tiap bagian, lalu menggabungkannya kembali.",keyPoints:["Dijamin O(n log n) di semua kasus, tanpa penurunan performa di kasus terburuk","Stable sort: urutan relatif elemen yang sama tetap terjaga","Butuh ruang tambahan O(n) untuk tahap merge","Pilihan utama untuk mengurutkan linked list (tidak butuh akses acak)","Menjadi dasar external sorting (mengurutkan data yang terlalu besar untuk RAM)"]},"quick-sort":{description:"Algoritma divide-and-conquer yang memilih pivot, mempartisi elemen di sekitarnya, lalu mengurutkan setiap partisi secara rekursif.",keyPoints:["Rata-rata O(n log n) dengan konstanta sangat kecil, paling cepat dalam praktik untuk sebagian besar input","Kasus terburuk O(n²) terjadi pada input yang sudah terurut atau terbalik dengan pilihan pivot yang buruk","Pivot acak atau strategi median-of-three mencegah kasus terburuk","In-place: hanya butuh ruang stack O(log n) dari rekursi","Secara default tidak stable; dipakai di sebagian besar implementasi sort pada standard library"]},"linear-search":{description:"Memeriksa setiap elemen dari awal sampai target ditemukan atau sampai akhir. Bisa dipakai pada koleksi yang belum terurut.",keyPoints:["Bekerja pada data yang belum terurut, tanpa perlu pemrosesan awal","Ruang O(1), tidak butuh memori tambahan","Sederhana dan andal, tetapi lambat untuk data besar","Paling cocok saat list-nya kecil atau elemen yang dicari kemungkinan ada di depan","Wajib dipakai saat koleksinya tidak bisa diurutkan"]},"binary-search":{description:"Membagi dua ruang pencarian di setiap langkah dengan membandingkan target dengan elemen tengah. Koleksinya harus sudah terurut.",keyPoints:["Input harus terurut; tidak bisa dipakai pada data yang belum terurut","Setiap perbandingan membuang setengah dari sisa ruang pencarian","O(log n) jauh lebih cepat dibanding O(n) untuk input besar","Hitung mid dengan low + (high - low) / 2 untuk menghindari integer overflow","Polanya berlaku untuk banyak soal: mencari kemunculan pertama/terakhir, kondisi batas"]},bfs:{description:"Menjelajahi semua tetangga di kedalaman saat ini sebelum turun lebih dalam, memakai queue untuk memproses node level demi level.",keyPoints:["Memproses node level demi level, sehingga menjamin jalur terpendek pada graph tanpa bobot","Memakai queue (FIFO) untuk menyimpan frontier","Tandai node sebagai visited sebelum di-enqueue agar tidak diproses dua kali","Ruang O(V): di kasus terburuk queue bisa menampung semua vertex","Penerapan: jalur terpendek, level-order traversal, tetangga terdekat, pengecekan bipartite"]},dfs:{description:"Menjelajahi setiap cabang sedalam mungkin sebelum mundur (backtracking), memakai rekursi atau stack eksplisit.",keyPoints:["Menelusuri satu jalur sampai habis sebelum mencoba alternatif lain","Bisa diimplementasikan secara rekursif (call stack) atau dengan stack eksplisit","Ruang O(V) untuk stack rekursi di kasus terburuk (graph berbentuk garis)","Tidak menjamin jalur terpendek; gunakan BFS untuk itu","Penerapan: topological sort, deteksi cycle, connected components, menyelesaikan labirin"]}},hE={"Data Structures":"bg-blue/10 text-blue border-blue/30",Sorting:"bg-purple/10 text-purple border-purple/30",Searching:"bg-green/10 text-green border-green/30","Graph Algorithms":"bg-gold/10 text-gold border-gold/30"};function gE(){const{locale:t,t:i,path:r}=wt(),l=Zs.map(u=>Xi(u,t,Iv)),o=u=>Rv(u,t,Bv);return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-10 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`DSA · ${Xe}`}),b.jsx("meta",{name:"description",content:i.dsa.metaDescription}),b.jsx("meta",{property:"og:title",content:`DSA · ${Xe}`}),b.jsx("meta",{property:"og:description",content:i.dsa.ogDescription}),b.jsx("meta",{property:"og:type",content:"website"})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h1",{className:"text-3xl font-bold",children:i.dsa.title}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:i.dsa.intro}),b.jsx("div",{className:"flex flex-wrap gap-2 pt-1",children:zg.map(u=>b.jsx("span",{className:`text-xs px-2.5 py-1 rounded-full border ${hE[u]??"bg-cardBackground border-cardBorder text-textSecondary"}`,children:o(u)},u))})]}),zg.map(u=>b.jsxs("section",{children:[b.jsx("h2",{className:"text-xl font-semibold mb-4",children:o(u)}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:l.filter(c=>c.category===u).map(c=>b.jsx(Ze,{to:r(`/dsa/${c.slug}`),className:"group",children:b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-xl p-4 hover:border-accent transition-colors space-y-2",children:[b.jsxs("div",{className:"flex items-center justify-between",children:[b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx("span",{className:"text-xl",children:c.emoji}),b.jsx("span",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:c.title})]}),c.hasVisualizer&&b.jsx("span",{className:"text-xs px-2 py-0.5 rounded-full border bg-accent/10 text-accent border-accent/30",children:i.dsa.visualizerBadge})]}),b.jsx("p",{className:"text-textSecondary text-sm leading-relaxed line-clamp-2",children:c.description}),c.complexity&&b.jsxs("div",{className:"flex gap-3 text-xs text-textTertiary",children:[b.jsxs("span",{children:[i.dsa.time,": ",b.jsx("span",{className:"text-textSecondary font-mono",children:c.complexity.time.worst})]}),b.jsxs("span",{children:[i.dsa.space,": ",b.jsx("span",{className:"text-textSecondary font-mono",children:c.complexity.space})]})]})]})},c.slug))})]},u))]})}function yE(t,i){if(t==null)return{};var r={};for(var l in t)if({}.hasOwnProperty.call(t,l)){if(i.indexOf(l)!==-1)continue;r[l]=t[l]}return r}function bE(t,i){if(t==null)return{};var r,l,o=yE(t,i);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(t);for(l=0;l<u.length;l++)r=u[l],i.indexOf(r)===-1&&{}.propertyIsEnumerable.call(t,r)&&(o[r]=t[r])}return o}function vd(t,i){(i==null||i>t.length)&&(i=t.length);for(var r=0,l=Array(i);r<i;r++)l[r]=t[r];return l}function vE(t){if(Array.isArray(t))return vd(t)}function xE(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function SE(t,i){if(t){if(typeof t=="string")return vd(t,i);var r={}.toString.call(t).slice(8,-1);return r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set"?Array.from(t):r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?vd(t,i):void 0}}function kE(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function xd(t){return vE(t)||xE(t)||SE(t)||kE()}function sl(t){"@babel/helpers - typeof";return sl=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){return typeof i}:function(i){return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i},sl(t)}function wE(t,i){if(sl(t)!="object"||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var l=r.call(t,i);if(sl(l)!="object")return l;throw new TypeError("@@toPrimitive must return a primitive value.")}return(i==="string"?String:Number)(t)}function AE(t){var i=wE(t,"string");return sl(i)=="symbol"?i:i+""}function Uv(t,i,r){return(i=AE(i))in t?Object.defineProperty(t,i,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[i]=r,t}function Sd(){return Sd=Object.assign?Object.assign.bind():function(t){for(var i=1;i<arguments.length;i++){var r=arguments[i];for(var l in r)({}).hasOwnProperty.call(r,l)&&(t[l]=r[l])}return t},Sd.apply(null,arguments)}function Uy(t,i){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(t);i&&(l=l.filter(function(o){return Object.getOwnPropertyDescriptor(t,o).enumerable})),r.push.apply(r,l)}return r}function Ii(t){for(var i=1;i<arguments.length;i++){var r=arguments[i]!=null?arguments[i]:{};i%2?Uy(Object(r),!0).forEach(function(l){Uv(t,l,r[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):Uy(Object(r)).forEach(function(l){Object.defineProperty(t,l,Object.getOwnPropertyDescriptor(r,l))})}return t}function jE(t){var i=t.length;if(i===0||i===1)return t;if(i===2)return[t[0],t[1],"".concat(t[0],".").concat(t[1]),"".concat(t[1],".").concat(t[0])];if(i===3)return[t[0],t[1],t[2],"".concat(t[0],".").concat(t[1]),"".concat(t[0],".").concat(t[2]),"".concat(t[1],".").concat(t[0]),"".concat(t[1],".").concat(t[2]),"".concat(t[2],".").concat(t[0]),"".concat(t[2],".").concat(t[1]),"".concat(t[0],".").concat(t[1],".").concat(t[2]),"".concat(t[0],".").concat(t[2],".").concat(t[1]),"".concat(t[1],".").concat(t[0],".").concat(t[2]),"".concat(t[1],".").concat(t[2],".").concat(t[0]),"".concat(t[2],".").concat(t[0],".").concat(t[1]),"".concat(t[2],".").concat(t[1],".").concat(t[0])];if(i>=4)return[t[0],t[1],t[2],t[3],"".concat(t[0],".").concat(t[1]),"".concat(t[0],".").concat(t[2]),"".concat(t[0],".").concat(t[3]),"".concat(t[1],".").concat(t[0]),"".concat(t[1],".").concat(t[2]),"".concat(t[1],".").concat(t[3]),"".concat(t[2],".").concat(t[0]),"".concat(t[2],".").concat(t[1]),"".concat(t[2],".").concat(t[3]),"".concat(t[3],".").concat(t[0]),"".concat(t[3],".").concat(t[1]),"".concat(t[3],".").concat(t[2]),"".concat(t[0],".").concat(t[1],".").concat(t[2]),"".concat(t[0],".").concat(t[1],".").concat(t[3]),"".concat(t[0],".").concat(t[2],".").concat(t[1]),"".concat(t[0],".").concat(t[2],".").concat(t[3]),"".concat(t[0],".").concat(t[3],".").concat(t[1]),"".concat(t[0],".").concat(t[3],".").concat(t[2]),"".concat(t[1],".").concat(t[0],".").concat(t[2]),"".concat(t[1],".").concat(t[0],".").concat(t[3]),"".concat(t[1],".").concat(t[2],".").concat(t[0]),"".concat(t[1],".").concat(t[2],".").concat(t[3]),"".concat(t[1],".").concat(t[3],".").concat(t[0]),"".concat(t[1],".").concat(t[3],".").concat(t[2]),"".concat(t[2],".").concat(t[0],".").concat(t[1]),"".concat(t[2],".").concat(t[0],".").concat(t[3]),"".concat(t[2],".").concat(t[1],".").concat(t[0]),"".concat(t[2],".").concat(t[1],".").concat(t[3]),"".concat(t[2],".").concat(t[3],".").concat(t[0]),"".concat(t[2],".").concat(t[3],".").concat(t[1]),"".concat(t[3],".").concat(t[0],".").concat(t[1]),"".concat(t[3],".").concat(t[0],".").concat(t[2]),"".concat(t[3],".").concat(t[1],".").concat(t[0]),"".concat(t[3],".").concat(t[1],".").concat(t[2]),"".concat(t[3],".").concat(t[2],".").concat(t[0]),"".concat(t[3],".").concat(t[2],".").concat(t[1]),"".concat(t[0],".").concat(t[1],".").concat(t[2],".").concat(t[3]),"".concat(t[0],".").concat(t[1],".").concat(t[3],".").concat(t[2]),"".concat(t[0],".").concat(t[2],".").concat(t[1],".").concat(t[3]),"".concat(t[0],".").concat(t[2],".").concat(t[3],".").concat(t[1]),"".concat(t[0],".").concat(t[3],".").concat(t[1],".").concat(t[2]),"".concat(t[0],".").concat(t[3],".").concat(t[2],".").concat(t[1]),"".concat(t[1],".").concat(t[0],".").concat(t[2],".").concat(t[3]),"".concat(t[1],".").concat(t[0],".").concat(t[3],".").concat(t[2]),"".concat(t[1],".").concat(t[2],".").concat(t[0],".").concat(t[3]),"".concat(t[1],".").concat(t[2],".").concat(t[3],".").concat(t[0]),"".concat(t[1],".").concat(t[3],".").concat(t[0],".").concat(t[2]),"".concat(t[1],".").concat(t[3],".").concat(t[2],".").concat(t[0]),"".concat(t[2],".").concat(t[0],".").concat(t[1],".").concat(t[3]),"".concat(t[2],".").concat(t[0],".").concat(t[3],".").concat(t[1]),"".concat(t[2],".").concat(t[1],".").concat(t[0],".").concat(t[3]),"".concat(t[2],".").concat(t[1],".").concat(t[3],".").concat(t[0]),"".concat(t[2],".").concat(t[3],".").concat(t[0],".").concat(t[1]),"".concat(t[2],".").concat(t[3],".").concat(t[1],".").concat(t[0]),"".concat(t[3],".").concat(t[0],".").concat(t[1],".").concat(t[2]),"".concat(t[3],".").concat(t[0],".").concat(t[2],".").concat(t[1]),"".concat(t[3],".").concat(t[1],".").concat(t[0],".").concat(t[2]),"".concat(t[3],".").concat(t[1],".").concat(t[2],".").concat(t[0]),"".concat(t[3],".").concat(t[2],".").concat(t[0],".").concat(t[1]),"".concat(t[3],".").concat(t[2],".").concat(t[1],".").concat(t[0])]}var Zc={};function TE(t){if(t.length===0||t.length===1)return t;var i=t.join(".");return Zc[i]||(Zc[i]=jE(t)),Zc[i]}function CE(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=arguments.length>2?arguments[2]:void 0,l=t.filter(function(u){return u!=="token"}),o=TE(l);return o.reduce(function(u,c){return Ii(Ii({},u),r[c])},i)}function Py(t){return t.join(" ")}function EE(t,i){var r=0;return function(l){return r+=1,l.map(function(o,u){return Pv({node:o,stylesheet:t,useInlineStyles:i,key:"code-segment-".concat(r,"-").concat(u)})})}}function Pv(t){var i=t.node,r=t.stylesheet,l=t.style,o=l===void 0?{}:l,u=t.useInlineStyles,c=t.key,p=i.properties,m=i.type,h=i.tagName,g=i.value;if(m==="text")return g;if(h){var y=EE(r,u),S;if(!u)S=Ii(Ii({},p),{},{className:Py(p.className)});else{var x=Object.keys(r).reduce(function(E,P){return P.split(".").forEach(function(I){E.includes(I)||E.push(I)}),E},[]),A=p.className&&p.className.includes("token")?["token"]:[],N=p.className&&A.concat(p.className.filter(function(E){return!x.includes(E)}));S=Ii(Ii({},p),{},{className:Py(N)||void 0,style:CE(p.className,Object.assign({},p.style,o),r)})}var D=y(i.children);return Re.createElement(h,Sd({key:c},S),D)}}const OE=(function(t,i){var r=t.listLanguages();return r.indexOf(i)!==-1});var DE=["language","children","style","customStyle","codeTagProps","useInlineStyles","showLineNumbers","showInlineLineNumbers","startingLineNumber","lineNumberContainerStyle","lineNumberStyle","wrapLines","wrapLongLines","lineProps","renderer","PreTag","CodeTag","code","astGenerator"];function qy(t,i){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(t);i&&(l=l.filter(function(o){return Object.getOwnPropertyDescriptor(t,o).enumerable})),r.push.apply(r,l)}return r}function ba(t){for(var i=1;i<arguments.length;i++){var r=arguments[i]!=null?arguments[i]:{};i%2?qy(Object(r),!0).forEach(function(l){Uv(t,l,r[l])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):qy(Object(r)).forEach(function(l){Object.defineProperty(t,l,Object.getOwnPropertyDescriptor(r,l))})}return t}var NE=/\n/g;function _E(t){return t.match(NE)}function LE(t){var i=t.lines,r=t.startingLineNumber,l=t.style;return i.map(function(o,u){var c=u+r;return Re.createElement("span",{key:"line-".concat(u),className:"react-syntax-highlighter-line-number",style:typeof l=="function"?l(c):l},"".concat(c,`
`))})}function ME(t){var i=t.codeString,r=t.codeStyle,l=t.containerStyle,o=l===void 0?{float:"left",paddingRight:"10px"}:l,u=t.numberStyle,c=u===void 0?{}:u,p=t.startingLineNumber;return Re.createElement("code",{style:Object.assign({},r,o)},LE({lines:i.replace(/\n$/,"").split(`
`),style:c,startingLineNumber:p}))}function zE(t){return"".concat(t.toString().length,".25em")}function qv(t,i){return{type:"element",tagName:"span",properties:{key:"line-number--".concat(t),className:["comment","linenumber","react-syntax-highlighter-line-number"],style:i},children:[{type:"text",value:t}]}}function Hv(t,i,r){var l={display:"inline-block",minWidth:zE(r),paddingRight:"1em",textAlign:"right",userSelect:"none"},o=typeof t=="function"?t(i):t,u=ba(ba({},l),o);return u}function qs(t){var i=t.children,r=t.lineNumber,l=t.lineNumberStyle,o=t.largestLineNumber,u=t.showInlineLineNumbers,c=t.lineProps,p=c===void 0?{}:c,m=t.className,h=m===void 0?[]:m,g=t.showLineNumbers,y=t.wrapLongLines,S=t.wrapLines,x=S===void 0?!1:S,A=x?ba({},typeof p=="function"?p(r):p):{};if(A.className=A.className?[].concat(xd(A.className.trim().split(/\s+/)),xd(h)):h,r&&u){var N=Hv(l,r,o);i.unshift(qv(r,N))}return y&g&&(A.style=ba({display:"flex"},A.style)),{type:"element",tagName:"span",properties:A,children:i}}function Fv(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];t.length===void 0&&(t=[t]);for(var l=0;l<t.length;l++){var o=t[l];if(o.type==="text")r.push(qs({children:[o],className:xd(new Set(i))}));else if(o.children){var u,c=i.concat(((u=o.properties)===null||u===void 0?void 0:u.className)||[]);Fv(o.children,c).forEach(function(p){return r.push(p)})}}return r}function RE(t,i,r,l,o,u,c,p,m){var h,g=Fv(t.value),y=[],S=-1,x=0;function A(te,_){var Q=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];return qs({children:te,lineNumber:_,lineNumberStyle:p,largestLineNumber:c,showInlineLineNumbers:o,lineProps:r,className:Q,showLineNumbers:l,wrapLongLines:m,wrapLines:i})}function N(te,_){if(l&&_&&o){var Q=Hv(p,_,c);te.unshift(qv(_,Q))}return te}function D(te,_){var Q=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];return i||Q.length>0?A(te,_,Q):N(te,_)}for(var E=function(){var _=g[x],Q=_.children[0].value,le=_E(Q);if(le){var de=Q.split(`
`);de.forEach(function(R,ee){var J=l&&y.length+u,re={type:"text",value:"".concat(R,`
`)};if(ee===0){var ae=g.slice(S+1,x).concat(qs({children:[re],className:_.properties.className})),Z=D(ae,J);y.push(Z)}else if(ee===de.length-1){var B=g[x+1]&&g[x+1].children&&g[x+1].children[0],X={type:"text",value:"".concat(R)};if(B){var se=qs({children:[X],className:_.properties.className});g.splice(x+1,0,se)}else{var be=[X],j=D(be,J,_.properties.className);y.push(j)}}else{var C=[re],H=D(C,J,_.properties.className);y.push(H)}}),S=x}x++};x<g.length;)E();if(S!==g.length-1){var P=g.slice(S+1,g.length);if(P&&P.length){var I=l&&y.length+u,K=D(P,I);y.push(K)}}return i?y:(h=[]).concat.apply(h,y)}function BE(t){var i=t.rows,r=t.stylesheet,l=t.useInlineStyles;return i.map(function(o,u){return Pv({node:o,stylesheet:r,useInlineStyles:l,key:"code-segment-".concat(u)})})}function Vv(t){return t&&typeof t.highlightAuto<"u"}function IE(t){var i=t.astGenerator,r=t.language,l=t.code,o=t.defaultCodeValue;if(Vv(i)){var u=OE(i,r);return r==="text"?{value:o,language:"text"}:u?i.highlight(r,l):i.highlightAuto(l)}try{return r&&r!=="text"?{value:i.highlight(l,r)}:{value:o}}catch{return{value:o}}}function UE(t,i){return function(l){var o,u,c=l.language,p=l.children,m=l.style,h=m===void 0?i:m,g=l.customStyle,y=g===void 0?{}:g,S=l.codeTagProps,x=S===void 0?{className:c?"language-".concat(c):void 0,style:ba(ba({},h['code[class*="language-"]']),h['code[class*="language-'.concat(c,'"]')])}:S,A=l.useInlineStyles,N=A===void 0?!0:A,D=l.showLineNumbers,E=D===void 0?!1:D,P=l.showInlineLineNumbers,I=P===void 0?!0:P,K=l.startingLineNumber,te=K===void 0?1:K,_=l.lineNumberContainerStyle,Q=l.lineNumberStyle,le=Q===void 0?{}:Q,de=l.wrapLines,R=l.wrapLongLines,ee=R===void 0?!1:R,J=l.lineProps,re=J===void 0?{}:J,ae=l.renderer,Z=l.PreTag,B=Z===void 0?"pre":Z,X=l.CodeTag,se=X===void 0?"code":X,be=l.code,j=be===void 0?(Array.isArray(p)?p[0]:p)||"":be,C=l.astGenerator,H=bE(l,DE);C=C||t;var w=E?Re.createElement(ME,{containerStyle:_,codeStyle:x.style||{},numberStyle:le,startingLineNumber:te,codeString:j}):null,ie=h.hljs||h['pre[class*="language-"]']||{backgroundColor:"#fff"},pe=Vv(C)?"hljs":"prismjs",ce=N?Object.assign({},H,{style:Object.assign({},ie,y)}):Object.assign({},H,{className:H.className?"".concat(pe," ").concat(H.className):pe,style:Object.assign({},y)});if(ee?x.style=ba({whiteSpace:"pre-wrap"},x.style):x.style=ba({whiteSpace:"pre"},x.style),!C)return Re.createElement(B,ce,w,Re.createElement(se,x,j));(de===void 0&&ae||ee)&&(de=!0),ae=ae||BE;var ke=[{type:"text",value:j}],Ue=IE({astGenerator:C,language:c,code:j,defaultCodeValue:ke});Ue.language===null&&(Ue.value=ke);var Me=(o=(u=j.match(/\n/g))===null||u===void 0?void 0:u.length)!==null&&o!==void 0?o:0,Ot=te+Me,cn=RE(Ue,de,re,E,I,te,Ot,le,ee);return Re.createElement(B,ce,Re.createElement(se,x,!I&&w,ae({rows:cn,stylesheet:h,useInlineStyles:N})))}}const Hy=/[#.]/g;function PE(t,i){const r=t||"",l={};let o=0,u,c;for(;o<r.length;){Hy.lastIndex=o;const p=Hy.exec(r),m=r.slice(o,p?p.index:r.length);m&&(u?u==="#"?l.id=m:Array.isArray(l.className)?l.className.push(m):l.className=[m]:c=m,o+=m.length),p&&(u=p[0],o++)}return{type:"element",tagName:c||i||"div",properties:l,children:[]}}function Gv(t,i,r){const l=r?VE(r):void 0;function o(u,c,...p){let m;if(u==null){m={type:"root",children:[]};const h=c;p.unshift(h)}else{m=PE(u,i);const h=m.tagName.toLowerCase(),g=l?l.get(h):void 0;if(m.tagName=g||h,qE(c))p.unshift(c);else for(const[y,S]of Object.entries(c))HE(t,m.properties,y,S)}for(const h of p)kd(m.children,h);return m.type==="element"&&m.tagName==="template"&&(m.content={type:"root",children:m.children},m.children=[]),m}return o}function qE(t){if(t===null||typeof t!="object"||Array.isArray(t))return!0;if(typeof t.type!="string")return!1;const i=t,r=Object.keys(t);for(const l of r){const o=i[l];if(o&&typeof o=="object"){if(!Array.isArray(o))return!0;const u=o;for(const c of u)if(typeof c!="number"&&typeof c!="string")return!0}}return!!("children"in t&&Array.isArray(t.children))}function HE(t,i,r,l){const o=Mb(t,r);let u;if(l!=null){if(typeof l=="number"){if(Number.isNaN(l))return;u=l}else typeof l=="boolean"?u=l:typeof l=="string"?o.spaceSeparated?u=Xg(l):o.commaSeparated?u=Vg(l):o.commaOrSpaceSeparated?u=Xg(Vg(l).join(" ")):u=Fy(o,o.property,l):Array.isArray(l)?u=[...l]:u=o.property==="style"?FE(l):String(l);if(Array.isArray(u)){const c=[];for(const p of u)c.push(Fy(o,o.property,p));u=c}o.property==="className"&&Array.isArray(i.className)&&(u=i.className.concat(u)),i[o.property]=u}}function kd(t,i){if(i!=null)if(typeof i=="number"||typeof i=="string")t.push({type:"text",value:String(i)});else if(Array.isArray(i))for(const r of i)kd(t,r);else if(typeof i=="object"&&"type"in i)i.type==="root"?kd(t,i.children):t.push(i);else throw new Error("Expected node, nodes, or string, got `"+i+"`")}function Fy(t,i,r){if(typeof r=="string"){if(t.number&&r&&!Number.isNaN(Number(r)))return Number(r);if((t.boolean||t.overloadedBoolean)&&(r===""||al(r)===al(i)))return!0}return r}function FE(t){const i=[];for(const[r,l]of Object.entries(t))i.push([r,l].join(": "));return i.join("; ")}function VE(t){const i=new Map;for(const r of t)i.set(r.toLowerCase(),r);return i}const GE=["altGlyph","altGlyphDef","altGlyphItem","animateColor","animateMotion","animateTransform","clipPath","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","foreignObject","glyphRef","linearGradient","radialGradient","solidColor","textArea","textPath"],YE=Gv(zb,"div");Gv(Ws,"g",GE);const QE=["AElig","AMP","Aacute","Acirc","Agrave","Aring","Atilde","Auml","COPY","Ccedil","ETH","Eacute","Ecirc","Egrave","Euml","GT","Iacute","Icirc","Igrave","Iuml","LT","Ntilde","Oacute","Ocirc","Ograve","Oslash","Otilde","Ouml","QUOT","REG","THORN","Uacute","Ucirc","Ugrave","Uuml","Yacute","aacute","acirc","acute","aelig","agrave","amp","aring","atilde","auml","brvbar","ccedil","cedil","cent","copy","curren","deg","divide","eacute","ecirc","egrave","eth","euml","frac12","frac14","frac34","gt","iacute","icirc","iexcl","igrave","iquest","iuml","laquo","lt","macr","micro","middot","nbsp","not","ntilde","oacute","ocirc","ograve","ordf","ordm","oslash","otilde","ouml","para","plusmn","pound","quot","raquo","reg","sect","shy","sup1","sup2","sup3","szlig","thorn","times","uacute","ucirc","ugrave","uml","uuml","yacute","yen","yuml"],Vy={0:"�",128:"€",130:"‚",131:"ƒ",132:"„",133:"…",134:"†",135:"‡",136:"ˆ",137:"‰",138:"Š",139:"‹",140:"Œ",142:"Ž",145:"‘",146:"’",147:"“",148:"”",149:"•",150:"–",151:"—",152:"˜",153:"™",154:"š",155:"›",156:"œ",158:"ž",159:"Ÿ"};function Yv(t){const i=typeof t=="string"?t.charCodeAt(0):t;return i>=48&&i<=57}function KE(t){const i=typeof t=="string"?t.charCodeAt(0):t;return i>=97&&i<=102||i>=65&&i<=70||i>=48&&i<=57}function XE(t){const i=typeof t=="string"?t.charCodeAt(0):t;return i>=97&&i<=122||i>=65&&i<=90}function Gy(t){return XE(t)||Yv(t)}const $E=["","Named character references must be terminated by a semicolon","Numeric character references must be terminated by a semicolon","Named character references cannot be empty","Numeric character references cannot be empty","Named character references must be known","Numeric character references cannot be disallowed","Numeric character references cannot be outside the permissible Unicode range"];function ZE(t,i){const r={},l=typeof r.additional=="string"?r.additional.charCodeAt(0):r.additional,o=[];let u=0,c=-1,p="",m,h;r.position&&("start"in r.position||"indent"in r.position?(h=r.position.indent,m=r.position.start):m=r.position);let g=(m?m.line:0)||1,y=(m?m.column:0)||1,S=A(),x;for(u--;++u<=t.length;)if(x===10&&(y=(h?h[c]:0)||1),x=t.charCodeAt(u),x===38){const E=t.charCodeAt(u+1);if(E===9||E===10||E===12||E===32||E===38||E===60||Number.isNaN(E)||l&&E===l){p+=String.fromCharCode(x),y++;continue}const P=u+1;let I=P,K=P,te;if(E===35){K=++I;const re=t.charCodeAt(K);re===88||re===120?(te="hexadecimal",K=++I):te="decimal"}else te="named";let _="",Q="",le="";const de=te==="named"?Gy:te==="decimal"?Yv:KE;for(K--;++K<=t.length;){const re=t.charCodeAt(K);if(!de(re))break;le+=String.fromCharCode(re),te==="named"&&QE.includes(le)&&(_=le,Q=rl(le))}let R=t.charCodeAt(K)===59;if(R){K++;const re=te==="named"?rl(le):!1;re&&(_=le,Q=re)}let ee=1+K-P,J="";if(!(!R&&r.nonTerminated===!1))if(!le)te!=="named"&&N(4,ee);else if(te==="named"){if(R&&!Q)N(5,1);else if(_!==le&&(K=I+_.length,ee=1+K-I,R=!1),!R){const re=_?1:3;if(r.attribute){const ae=t.charCodeAt(K);ae===61?(N(re,ee),Q=""):Gy(ae)?Q="":N(re,ee)}else N(re,ee)}J=Q}else{R||N(2,ee);let re=Number.parseInt(le,te==="hexadecimal"?16:10);if(WE(re))N(7,ee),J="�";else if(re in Vy)N(6,ee),J=Vy[re];else{let ae="";JE(re)&&N(6,ee),re>65535&&(re-=65536,ae+=String.fromCharCode(re>>>10|55296),re=56320|re&1023),J=ae+String.fromCharCode(re)}}if(J){D(),S=A(),u=K-1,y+=K-P+1,o.push(J);const re=A();re.offset++,r.reference&&r.reference.call(r.referenceContext||void 0,J,{start:S,end:re},t.slice(P-1,K)),S=re}else le=t.slice(P-1,K),p+=le,y+=le.length,u=K-1}else x===10&&(g++,c++,y=0),Number.isNaN(x)?D():(p+=String.fromCharCode(x),y++);return o.join("");function A(){return{line:g,column:y,offset:u+((m?m.offset:0)||0)}}function N(E,P){let I;r.warning&&(I=A(),I.column+=P,I.offset+=P,r.warning.call(r.warningContext||void 0,$E[E],I,E))}function D(){p&&(o.push(p),r.text&&r.text.call(r.textContext||void 0,p,{start:S,end:A()}),p="")}}function WE(t){return t>=55296&&t<=57343||t>1114111}function JE(t){return t>=1&&t<=8||t===11||t>=13&&t<=31||t>=127&&t<=159||t>=64976&&t<=65007||(t&65535)===65535||(t&65535)===65534}var e3=0,Rs={},pt={util:{type:function(t){return Object.prototype.toString.call(t).slice(8,-1)},objId:function(t){return t.__id||Object.defineProperty(t,"__id",{value:++e3}),t.__id},clone:function t(i,r){r=r||{};var l,o;switch(pt.util.type(i)){case"Object":if(o=pt.util.objId(i),r[o])return r[o];l={},r[o]=l;for(var u in i)i.hasOwnProperty(u)&&(l[u]=t(i[u],r));return l;case"Array":return o=pt.util.objId(i),r[o]?r[o]:(l=[],r[o]=l,i.forEach(function(c,p){l[p]=t(c,r)}),l);default:return i}}},languages:{plain:Rs,plaintext:Rs,text:Rs,txt:Rs,extend:function(t,i){var r=pt.util.clone(pt.languages[t]);for(var l in i)r[l]=i[l];return r},insertBefore:function(t,i,r,l){l=l||pt.languages;var o=l[t],u={};for(var c in o)if(o.hasOwnProperty(c)){if(c==i)for(var p in r)r.hasOwnProperty(p)&&(u[p]=r[p]);r.hasOwnProperty(c)||(u[c]=o[c])}var m=l[t];return l[t]=u,pt.languages.DFS(pt.languages,function(h,g){g===m&&h!=t&&(this[h]=u)}),u},DFS:function t(i,r,l,o){o=o||{};var u=pt.util.objId;for(var c in i)if(i.hasOwnProperty(c)){r.call(i,c,i[c],l||c);var p=i[c],m=pt.util.type(p);m==="Object"&&!o[u(p)]?(o[u(p)]=!0,t(p,r,null,o)):m==="Array"&&!o[u(p)]&&(o[u(p)]=!0,t(p,r,c,o))}}},plugins:{},highlight:function(t,i,r){var l={code:t,grammar:i,language:r};if(pt.hooks.run("before-tokenize",l),!l.grammar)throw new Error('The language "'+l.language+'" has no grammar.');return l.tokens=pt.tokenize(l.code,l.grammar),pt.hooks.run("after-tokenize",l),el.stringify(pt.util.encode(l.tokens),l.language)},tokenize:function(t,i){var r=i.rest;if(r){for(var l in r)i[l]=r[l];delete i.rest}var o=new t3;return Hs(o,o.head,t),Qv(t,o,i,o.head,0),a3(o)},hooks:{all:{},add:function(t,i){var r=pt.hooks.all;r[t]=r[t]||[],r[t].push(i)},run:function(t,i){var r=pt.hooks.all[t];if(!(!r||!r.length))for(var l=0,o;o=r[l++];)o(i)}},Token:el};function el(t,i,r,l){this.type=t,this.content=i,this.alias=r,this.length=(l||"").length|0}function Yy(t,i,r,l){t.lastIndex=i;var o=t.exec(r);if(o&&l&&o[1]){var u=o[1].length;o.index+=u,o[0]=o[0].slice(u)}return o}function Qv(t,i,r,l,o,u){for(var c in r)if(!(!r.hasOwnProperty(c)||!r[c])){var p=r[c];p=Array.isArray(p)?p:[p];for(var m=0;m<p.length;++m){if(u&&u.cause==c+","+m)return;var h=p[m],g=h.inside,y=!!h.lookbehind,S=!!h.greedy,x=h.alias;if(S&&!h.pattern.global){var A=h.pattern.toString().match(/[imsuy]*$/)[0];h.pattern=RegExp(h.pattern.source,A+"g")}for(var N=h.pattern||h,D=l.next,E=o;D!==i.tail&&!(u&&E>=u.reach);E+=D.value.length,D=D.next){var P=D.value;if(i.length>t.length)return;if(!(P instanceof el)){var I=1,K;if(S){if(K=Yy(N,E,t,y),!K||K.index>=t.length)break;var le=K.index,te=K.index+K[0].length,_=E;for(_+=D.value.length;le>=_;)D=D.next,_+=D.value.length;if(_-=D.value.length,E=_,D.value instanceof el)continue;for(var Q=D;Q!==i.tail&&(_<te||typeof Q.value=="string");Q=Q.next)I++,_+=Q.value.length;I--,P=t.slice(E,_),K.index-=E}else if(K=Yy(N,0,P,y),!K)continue;var le=K.index,de=K[0],R=P.slice(0,le),ee=P.slice(le+de.length),J=E+P.length;u&&J>u.reach&&(u.reach=J);var re=D.prev;R&&(re=Hs(i,re,R),E+=R.length),n3(i,re,I);var ae=new el(c,g?pt.tokenize(de,g):de,x,de);if(D=Hs(i,re,ae),ee&&Hs(i,D,ee),I>1){var Z={cause:c+","+m,reach:J};Qv(t,i,r,D.prev,E,Z),u&&Z.reach>u.reach&&(u.reach=Z.reach)}}}}}}function t3(){var t={value:null,prev:null,next:null},i={value:null,prev:t,next:null};t.next=i,this.head=t,this.tail=i,this.length=0}function Hs(t,i,r){var l=i.next,o={value:r,prev:i,next:l};return i.next=o,l.prev=o,t.length++,o}function n3(t,i,r){for(var l=i.next,o=0;o<r&&l!==t.tail;o++)l=l.next;i.next=l,l.prev=i,t.length-=o}function a3(t){for(var i=[],r=t.head.next;r!==t.tail;)i.push(r.value),r=r.next;return i}const Kv=pt;function Xv(){}Xv.prototype=Kv;const ct=new Xv;ct.highlight=i3;ct.register=r3;ct.alias=l3;ct.registered=s3;ct.listLanguages=o3;ct.util.encode=u3;ct.Token.stringify=wd;function i3(t,i){if(typeof t!="string")throw new TypeError("Expected `string` for `value`, got `"+t+"`");let r,l;if(i&&typeof i=="object")r=i;else{if(l=i,typeof l!="string")throw new TypeError("Expected `string` for `name`, got `"+l+"`");if(Object.hasOwn(ct.languages,l))r=ct.languages[l];else throw new Error("Unknown language: `"+l+"` is not registered")}return{type:"root",children:Kv.highlight.call(ct,t,r,l)}}function r3(t){if(typeof t!="function"||!t.displayName)throw new Error("Expected `function` for `syntax`, got `"+t+"`");Object.hasOwn(ct.languages,t.displayName)||t(ct)}function l3(t,i){const r=ct.languages;let l={};typeof t=="string"?i&&(l[t]=i):l=t;let o;for(o in l)if(Object.hasOwn(l,o)){const u=l[o],c=typeof u=="string"?[u]:u;let p=-1;for(;++p<c.length;)r[c[p]]=r[o]}}function s3(t){if(typeof t!="string")throw new TypeError("Expected `string` for `aliasOrLanguage`, got `"+t+"`");return Object.hasOwn(ct.languages,t)}function o3(){const t=ct.languages,i=[];let r;for(r in t)Object.hasOwn(t,r)&&typeof t[r]=="object"&&i.push(r);return i}function wd(t,i){if(typeof t=="string")return{type:"text",value:t};if(Array.isArray(t)){const l=[];let o=-1;for(;++o<t.length;)t[o]!==null&&t[o]!==void 0&&t[o]!==""&&l.push(wd(t[o],i));return l}const r={attributes:{},classes:["token",t.type],content:wd(t.content,i),language:i,tag:"span",type:t.type};return t.alias&&r.classes.push(...typeof t.alias=="string"?[t.alias]:t.alias),ct.hooks.run("wrap",r),YE(r.tag+"."+r.classes.join("."),c3(r.attributes),r.content)}function u3(t){return t}function c3(t){let i;for(i in t)Object.hasOwn(t,i)&&(t[i]=ZE(t[i]));return t}var Ga=UE(ct,{});Ga.registerLanguage=function(t,i){return ct.register(i)};Ga.alias=function(t,i){return ct.alias(t,i)};dl.displayName="clike";dl.aliases=[];function dl(t){t.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/}}ef.displayName="regex";ef.aliases=[];function ef(t){(function(i){var r={pattern:/\\[\\(){}[\]^$+*?|.]/,alias:"escape"},l=/\\(?:x[\da-fA-F]{2}|u[\da-fA-F]{4}|u\{[\da-fA-F]+\}|0[0-7]{0,2}|[123][0-7]{2}|c[a-zA-Z]|.)/,o={pattern:/\.|\\[wsd]|\\p\{[^{}]+\}/i,alias:"class-name"},u={pattern:/\\[wsd]|\\p\{[^{}]+\}/i,alias:"class-name"},c="(?:[^\\\\-]|"+l.source+")",p=RegExp(c+"-"+c),m={pattern:/(<|')[^<>']+(?=[>']$)/,lookbehind:!0,alias:"variable"};i.languages.regex={"char-class":{pattern:/((?:^|[^\\])(?:\\\\)*)\[(?:[^\\\]]|\\[\s\S])*\]/,lookbehind:!0,inside:{"char-class-negation":{pattern:/(^\[)\^/,lookbehind:!0,alias:"operator"},"char-class-punctuation":{pattern:/^\[|\]$/,alias:"punctuation"},range:{pattern:p,inside:{escape:l,"range-punctuation":{pattern:/-/,alias:"operator"}}},"special-escape":r,"char-set":u,escape:l}},"special-escape":r,"char-set":o,backreference:[{pattern:/\\(?![123][0-7]{2})[1-9]/,alias:"keyword"},{pattern:/\\k<[^<>']+>/,alias:"keyword",inside:{"group-name":m}}],anchor:{pattern:/[$^]|\\[ABbGZz]/,alias:"function"},escape:l,group:[{pattern:/\((?:\?(?:<[^<>']+>|'[^<>']+'|[>:]|<?[=!]|[idmnsuxU]+(?:-[idmnsuxU]+)?:?))?/,alias:"punctuation",inside:{"group-name":m}},{pattern:/\)/,alias:"punctuation"}],quantifier:{pattern:/(?:[+*?]|\{\d+(?:,\d*)?\})[?+]?/,alias:"number"},alternation:{pattern:/\|/,alias:"keyword"}}})(t)}tf.displayName="javascript";tf.aliases=["js"];function tf(t){t.register(dl),t.languages.javascript=t.languages.extend("clike",{"class-name":[t.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),t.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,t.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:t.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:t.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:t.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:t.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:t.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),t.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:t.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),t.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),t.languages.markup&&(t.languages.markup.tag.addInlined("script","javascript"),t.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),t.languages.js=t.languages.javascript}nf.displayName="java";nf.aliases=[];function nf(t){t.register(dl),(function(i){var r=/\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/,l=/(?:[a-z]\w*\s*\.\s*)*(?:[A-Z]\w*\s*\.\s*)*/.source,o={pattern:RegExp(/(^|[^\w.])/.source+l+/[A-Z](?:[\d_A-Z]*[a-z]\w*)?\b/.source),lookbehind:!0,inside:{namespace:{pattern:/^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,inside:{punctuation:/\./}},punctuation:/\./}};i.languages.java=i.languages.extend("clike",{string:{pattern:/(^|[^\\])"(?:\\.|[^"\\\r\n])*"/,lookbehind:!0,greedy:!0},"class-name":[o,{pattern:RegExp(/(^|[^\w.])/.source+l+/[A-Z]\w*(?=\s+\w+\s*[;,=()]|\s*(?:\[[\s,]*\]\s*)?::\s*new\b)/.source),lookbehind:!0,inside:o.inside},{pattern:RegExp(/(\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\s+)/.source+l+/[A-Z]\w*\b/.source),lookbehind:!0,inside:o.inside}],keyword:r,function:[i.languages.clike.function,{pattern:/(::\s*)[a-z_]\w*/,lookbehind:!0}],number:/\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i,operator:{pattern:/(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m,lookbehind:!0},constant:/\b[A-Z][A-Z_\d]+\b/}),i.languages.insertBefore("java","string",{"triple-quoted-string":{pattern:/"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/,greedy:!0,alias:"string"},char:{pattern:/'(?:\\.|[^'\\\r\n]){1,6}'/,greedy:!0}}),i.languages.insertBefore("java","class-name",{annotation:{pattern:/(^|[^.])@\w+(?:\s*\.\s*\w+)*/,lookbehind:!0,alias:"punctuation"},generics:{pattern:/<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/,inside:{"class-name":o,keyword:r,punctuation:/[<>(),.:]/,operator:/[?&|]/}},import:[{pattern:RegExp(/(\bimport\s+)/.source+l+/(?:[A-Z]\w*|\*)(?=\s*;)/.source),lookbehind:!0,inside:{namespace:o.inside.namespace,punctuation:/\./,operator:/\*/,"class-name":/\w+/}},{pattern:RegExp(/(\bimport\s+static\s+)/.source+l+/(?:\w+|\*)(?=\s*;)/.source),lookbehind:!0,alias:"static",inside:{namespace:o.inside.namespace,static:/\b\w+$/,punctuation:/\./,operator:/\*/,"class-name":/\w+/}}],namespace:{pattern:RegExp(/(\b(?:exports|import(?:\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\s+)(?!<keyword>)[a-z]\w*(?:\.[a-z]\w*)*\.?/.source.replace(/<keyword>/g,function(){return r.source})),lookbehind:!0,inside:{punctuation:/\./}}})})(t)}af.displayName="typescript";af.aliases=["ts"];function af(t){t.register(tf),(function(i){i.languages.typescript=i.languages.extend("javascript",{"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,lookbehind:!0,greedy:!0,inside:null},builtin:/\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/}),i.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/,/\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/,/\btype\b(?=\s*(?:[\{*]|$))/),delete i.languages.typescript.parameter,delete i.languages.typescript["literal-property"];var r=i.languages.extend("typescript",{});delete r["class-name"],i.languages.typescript["class-name"].inside=r,i.languages.insertBefore("typescript","function",{decorator:{pattern:/@[$\w\xA0-\uFFFF]+/,inside:{at:{pattern:/^@/,alias:"operator"},function:/^[\s\S]+/}},"generic-function":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,greedy:!0,inside:{function:/^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,generic:{pattern:/<[\s\S]+/,alias:"class-name",inside:r}}}}),i.languages.ts=i.languages.typescript})(t)}rf.displayName="kotlin";rf.aliases=["kt","kts"];function rf(t){t.register(dl),(function(i){i.languages.kotlin=i.languages.extend("clike",{keyword:{pattern:/(^|[^.])\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|dynamic|else|enum|expect|external|final|finally|for|fun|get|if|import|in|infix|init|inline|inner|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|set|super|suspend|tailrec|this|throw|to|try|typealias|val|var|vararg|when|where|while)\b/,lookbehind:!0},function:[{pattern:/(?:`[^\r\n`]+`|\b\w+)(?=\s*\()/,greedy:!0},{pattern:/(\.)(?:`[^\r\n`]+`|\w+)(?=\s*\{)/,lookbehind:!0,greedy:!0}],number:/\b(?:0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*|0[bB][01]+(?:_[01]+)*|\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?[fFL]?)\b/,operator:/\+[+=]?|-[-=>]?|==?=?|!(?:!|==?)?|[\/*%<>]=?|[?:]:?|\.\.|&&|\|\||\b(?:and|inv|or|shl|shr|ushr|xor)\b/}),delete i.languages.kotlin["class-name"];var r={"interpolation-punctuation":{pattern:/^\$\{?|\}$/,alias:"punctuation"},expression:{pattern:/[\s\S]+/,inside:i.languages.kotlin}};i.languages.insertBefore("kotlin","string",{"string-literal":[{pattern:/"""(?:[^$]|\$(?:(?!\{)|\{[^{}]*\}))*?"""/,alias:"multiline",inside:{interpolation:{pattern:/\$(?:[a-z_]\w*|\{[^{}]*\})/i,inside:r},string:/[\s\S]+/}},{pattern:/"(?:[^"\\\r\n$]|\\.|\$(?:(?!\{)|\{[^{}]*\}))*"/,alias:"singleline",inside:{interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$(?:[a-z_]\w*|\{[^{}]*\})/i,lookbehind:!0,inside:r},string:/[\s\S]+/}}],char:{pattern:/'(?:[^'\\\r\n]|\\(?:.|u[a-fA-F0-9]{0,4}))'/,greedy:!0}}),delete i.languages.kotlin.string,i.languages.insertBefore("kotlin","keyword",{annotation:{pattern:/\B@(?:\w+:)?(?:[A-Z]\w*|\[[^\]]+\])/,alias:"builtin"}}),i.languages.insertBefore("kotlin","function",{label:{pattern:/\b\w+@|@\w+\b/,alias:"symbol"}}),i.languages.kt=i.languages.kotlin,i.languages.kts=i.languages.kotlin})(t)}lf.displayName="python";lf.aliases=["py"];function lf(t){t.languages.python={comment:{pattern:/(^|[^\\])#.*/,lookbehind:!0,greedy:!0},"string-interpolation":{pattern:/(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,greedy:!0,inside:{interpolation:{pattern:/((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,lookbehind:!0,inside:{"format-spec":{pattern:/(:)[^:(){}]+(?=\}$)/,lookbehind:!0},"conversion-option":{pattern:/![sra](?=[:}]$)/,alias:"punctuation"},rest:null}},string:/[\s\S]+/}},"triple-quoted-string":{pattern:/(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,greedy:!0,alias:"string"},string:{pattern:/(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,greedy:!0},function:{pattern:/((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,lookbehind:!0},"class-name":{pattern:/(\bclass\s+)\w+/i,lookbehind:!0},decorator:{pattern:/(^[\t ]*)@\w+(?:\.\w+)*/m,lookbehind:!0,alias:["annotation","punctuation"],inside:{punctuation:/\./}},keyword:/\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,builtin:/\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,boolean:/\b(?:False|None|True)\b/,number:/\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,operator:/[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,punctuation:/[{}[\];(),.:]/},t.languages.python["string-interpolation"].inside.interpolation.inside.rest=t.languages.python,t.languages.py=t.languages.python}sf.displayName="swift";sf.aliases=[];function sf(t){t.languages.swift={comment:{pattern:/(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/,lookbehind:!0,greedy:!0},"string-literal":[{pattern:RegExp(/(^|[^"#])/.source+"(?:"+/"(?:\\(?:\((?:[^()]|\([^()]*\))*\)|\r\n|[^(])|[^\\\r\n"])*"/.source+"|"+/"""(?:\\(?:\((?:[^()]|\([^()]*\))*\)|[^(])|[^\\"]|"(?!""))*"""/.source+")"+/(?!["#])/.source),lookbehind:!0,greedy:!0,inside:{interpolation:{pattern:/(\\\()(?:[^()]|\([^()]*\))*(?=\))/,lookbehind:!0,inside:null},"interpolation-punctuation":{pattern:/^\)|\\\($/,alias:"punctuation"},punctuation:/\\(?=[\r\n])/,string:/[\s\S]+/}},{pattern:RegExp(/(^|[^"#])(#+)/.source+"(?:"+/"(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|\r\n|[^#])|[^\\\r\n])*?"/.source+"|"+/"""(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|[^#])|[^\\])*?"""/.source+")\\2"),lookbehind:!0,greedy:!0,inside:{interpolation:{pattern:/(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/,lookbehind:!0,inside:null},"interpolation-punctuation":{pattern:/^\)|\\#+\($/,alias:"punctuation"},string:/[\s\S]+/}}],directive:{pattern:RegExp(/#/.source+"(?:"+(/(?:elseif|if)\b/.source+"(?:[ 	]*"+/(?:![ \t]*)?(?:\b\w+\b(?:[ \t]*\((?:[^()]|\([^()]*\))*\))?|\((?:[^()]|\([^()]*\))*\))(?:[ \t]*(?:&&|\|\|))?/.source+")+")+"|"+/(?:else|endif)\b/.source+")"),alias:"property",inside:{"directive-name":/^#\w+/,boolean:/\b(?:false|true)\b/,number:/\b\d+(?:\.\d+)*\b/,operator:/!|&&|\|\||[<>]=?/,punctuation:/[(),]/}},literal:{pattern:/#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/,alias:"constant"},"other-directive":{pattern:/#\w+\b/,alias:"property"},attribute:{pattern:/@\w+/,alias:"atrule"},"function-definition":{pattern:/(\bfunc\s+)\w+/,lookbehind:!0,alias:"function"},label:{pattern:/\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/,lookbehind:!0,alias:"important"},keyword:/\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/,boolean:/\b(?:false|true)\b/,nil:{pattern:/\bnil\b/,alias:"constant"},"short-argument":/\$\d+\b/,omit:{pattern:/\b_\b/,alias:"keyword"},number:/\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i,"class-name":/\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/,function:/\b[a-z_]\w*(?=\s*\()/i,constant:/\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/,operator:/[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/,punctuation:/[{}[\]();,.:\\]/},t.languages.swift["string-literal"].forEach(function(i){i.inside.interpolation.inside=t.languages.swift})}const d3={swift:sf,kotlin:rf,typescript:af,python:lf,java:nf};for(const[t,i]of Object.entries(d3))Ga.registerLanguage(t,i);Ga.registerLanguage("regex",ef);const f3=[{id:"bubble",name:"Bubble Sort"},{id:"selection",name:"Selection Sort"},{id:"insertion",name:"Insertion Sort"},{id:"merge",name:"Merge Sort"},{id:"quick",name:"Quick Sort"}],p3={default:"bg-blue",comparing:"bg-gold",swapping:"bg-accent",sorted:"bg-green"},m3=[42,17,88,63,29,75,11,54,92,36,68,23,81,47,14,70,33,95,58,26,84,39,61,19];function h3(t){return Array.from({length:t},()=>Math.floor(Math.random()*88)+8)}function xt(t,i){return{bars:[...t],statuses:[...i]}}function g3(t){const i=[],r=[...t],l=r.length;for(let o=0;o<l-1;o++){let u=!1;for(let c=0;c<l-o-1;c++)i.push(xt(r,r.map((p,m)=>m>=l-o?"sorted":m===c||m===c+1?"comparing":"default"))),r[c]>r[c+1]&&([r[c],r[c+1]]=[r[c+1],r[c]],i.push(xt(r,r.map((p,m)=>m>=l-o?"sorted":m===c||m===c+1?"swapping":"default"))),u=!0);if(!u)break}return i.push(xt(r,r.map(()=>"sorted"))),i}function y3(t){const i=[],r=[...t],l=r.length;for(let o=0;o<l-1;o++){let u=o;for(let c=o+1;c<l;c++)i.push(xt(r,r.map((p,m)=>m<o?"sorted":m===u||m===c?"comparing":"default"))),r[c]<r[u]&&(u=c);u!==o&&([r[o],r[u]]=[r[u],r[o]],i.push(xt(r,r.map((c,p)=>p<o?"sorted":p===o||p===u?"swapping":"default"))))}return i.push(xt(r,r.map(()=>"sorted"))),i}function b3(t){const i=[],r=[...t],l=r.length;for(let o=1;o<l;o++){let u=o;for(;u>0&&r[u-1]>r[u];)i.push(xt(r,r.map((c,p)=>p===u||p===u-1?"comparing":(p<u,"default")))),[r[u],r[u-1]]=[r[u-1],r[u]],i.push(xt(r,r.map((c,p)=>p===u||p===u-1?"swapping":"default"))),u--;i.push(xt(r,r.map((c,p)=>p<=o?"sorted":"default")))}return i.push(xt(r,r.map(()=>"sorted"))),i}function v3(t){const i=[],r=[...t],l=r.length;function o(c,p,m,h){const g=c.slice(p,m+1),y=c.slice(m+1,h+1);let S=0,x=0,A=p;for(;S<g.length&&x<y.length;)i.push(xt(c,c.map((N,D)=>D===p+S||D===m+1+x?"comparing":"default"))),g[S]<=y[x]?c[A++]=g[S++]:c[A++]=y[x++];for(;S<g.length;)c[A++]=g[S++];for(;x<y.length;)c[A++]=y[x++];i.push(xt(c,c.map((N,D)=>D>=p&&D<=h?"swapping":"default")))}function u(c,p,m){if(p<m){const h=Math.floor((p+m)/2);u(c,p,h),u(c,h+1,m),o(c,p,h,m)}}return u(r,0,l-1),i.push(xt(r,r.map(()=>"sorted"))),i}function x3(t){const i=[],r=[...t],l=r.length;function o(c,p,m){const h=c[m];let g=p-1;for(let y=p;y<m;y++)i.push(xt(c,c.map((S,x)=>x===m||x===y?"comparing":"default"))),c[y]<=h&&(g++,g!==y&&([c[g],c[y]]=[c[y],c[g]],i.push(xt(c,c.map((S,x)=>x===g||x===y?"swapping":"default")))));return[c[g+1],c[m]]=[c[m],c[g+1]],i.push(xt(c,c.map((y,S)=>S===g+1?"swapping":"default"))),g+1}function u(c,p,m){if(p<m){const h=o(c,p,m);u(c,p,h-1),u(c,h+1,m)}}return u(r,0,l-1),i.push(xt(r,r.map(()=>"sorted"))),i}function S3(t,i){switch(t){case"bubble":return g3(i);case"selection":return y3(i);case"insertion":return b3(i);case"merge":return v3(i);case"quick":return x3(i)}}function k3({initialAlgo:t}){const{t:i}=wt(),[r,l]=$.useState(t??"bubble"),[o,u]=$.useState(m3),[c,p]=$.useState([]),[m,h]=$.useState(0),[g,y]=$.useState(!1),[S,x]=$.useState(5),A=$.useRef(null);$.useEffect(()=>{const _=S3(r,o);p(_),h(0),y(!1)},[r,o]);const N=c[m]??{bars:o,statuses:o.map(()=>"default")},D=m>=c.length-1,E=Math.max(...N.bars,1),P=$.useCallback(()=>h(_=>Math.min(_+1,c.length-1)),[c.length]),I=$.useCallback(()=>h(_=>Math.max(_-1,0)),[]),K=$.useCallback(()=>{h(0),y(!1)},[]),te=$.useCallback(()=>u(h3(24)),[]);return $.useEffect(()=>{if(A.current&&clearInterval(A.current),!g)return;const _=Math.round(1050-S*100);return A.current=setInterval(()=>{h(Q=>Q>=c.length-1?(y(!1),Q):Q+1)},_),()=>{A.current&&clearInterval(A.current)}},[g,S,c.length]),b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-xl p-5 space-y-5",children:[b.jsx("div",{className:"flex flex-wrap gap-2",children:f3.map(({id:_,name:Q})=>b.jsx("button",{onClick:()=>l(_),className:`text-xs sm:text-sm px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${r===_?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:Q},_))}),b.jsx("div",{className:"flex items-end gap-0.5 h-40 bg-backgroundTop rounded-lg px-2 pt-2 border border-cardBorder",children:N.bars.map((_,Q)=>b.jsx("div",{className:`flex-1 rounded-t-sm transition-all duration-75 ${p3[N.statuses[Q]]}`,style:{height:`${_/E*100}%`}},Q))}),b.jsxs("div",{className:"flex items-center justify-between text-xs text-textTertiary",children:[b.jsxs("span",{children:[i.visualizer.step," ",Math.min(m+1,c.length)," / ",c.length]}),D&&b.jsx("span",{className:"text-green font-medium",children:i.visualizer.sorted})]}),b.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[b.jsx("button",{onClick:K,className:"px-3 py-1.5 text-sm rounded-lg border border-cardBorder bg-cardBackground text-textSecondary hover:border-accent hover:text-accent transition-colors cursor-pointer",children:i.visualizer.reset}),b.jsx("button",{onClick:I,disabled:m===0,className:"px-3 py-1.5 text-sm rounded-lg border border-cardBorder bg-cardBackground text-textSecondary hover:border-accent hover:text-accent transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",children:"◀"}),b.jsx("button",{onClick:()=>y(_=>!_),disabled:D,className:`px-4 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${g?"bg-accent text-white border-accent":"border-cardBorder bg-cardBackground text-textSecondary hover:border-accent hover:text-accent"}`,children:g?i.visualizer.pause:i.visualizer.play}),b.jsx("button",{onClick:P,disabled:D,className:"px-3 py-1.5 text-sm rounded-lg border border-cardBorder bg-cardBackground text-textSecondary hover:border-accent hover:text-accent transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",children:"▶"}),b.jsx("button",{onClick:te,className:"px-3 py-1.5 text-sm rounded-lg border border-cardBorder bg-cardBackground text-textSecondary hover:border-accent hover:text-accent transition-colors cursor-pointer",children:i.visualizer.newArray}),b.jsxs("div",{className:"flex items-center gap-2 ml-auto",children:[b.jsx("span",{className:"text-xs text-textTertiary",children:i.visualizer.slow}),b.jsx("input",{type:"range",min:"1",max:"10",value:S,onChange:_=>x(Number(_.target.value)),className:"w-20 accent-accent cursor-pointer"}),b.jsx("span",{className:"text-xs text-textTertiary",children:i.visualizer.fast})]})]}),b.jsxs("div",{className:"flex flex-wrap gap-4 text-xs text-textTertiary",children:[b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx("span",{className:"inline-block w-3 h-3 rounded-sm bg-blue"}),i.visualizer.legendDefault]}),b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx("span",{className:"inline-block w-3 h-3 rounded-sm bg-gold"}),i.visualizer.legendComparing]}),b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx("span",{className:"inline-block w-3 h-3 rounded-sm bg-accent"}),i.visualizer.legendSwapping]}),b.jsxs("span",{className:"flex items-center gap-1.5",children:[b.jsx("span",{className:"inline-block w-3 h-3 rounded-sm bg-green"}),i.visualizer.legendSorted]})]})]})}const $v="codeLanguage",Zv="swift",w3={swift:!0,kotlin:!0,typescript:!0,python:!0,java:!0},Ad=new Set;let jd=null;function A3(){try{const t=localStorage.getItem($v);return t!==null&&Object.hasOwn(w3,t)?t:null}catch{return null}}function j3(){return jd??=A3()??Zv,jd}function T3(t){return Ad.add(t),()=>Ad.delete(t)}function C3(t){jd=t;try{localStorage.setItem($v,t)}catch{}Ad.forEach(i=>i())}function of(){return[$.useSyncExternalStore(T3,j3,()=>Zv),C3]}const E3={"bubble-sort":"bubble","selection-sort":"selection","insertion-sort":"insertion","merge-sort":"merge","quick-sort":"quick"},Qy={swift:"Swift",kotlin:"Kotlin",typescript:"TypeScript",python:"Python",java:"Java"},O3={swift:"swift",kotlin:"kotlin",typescript:"typescript",python:"python",java:"java"},D3={easy:"bg-green/10 text-green border-green/30",medium:"bg-gold/10 text-gold border-gold/30",hard:"bg-accent/10 text-accent border-accent/30"};function N3(){const{slug:t}=Yi(),{locale:i,t:r,path:l}=wt(),o=Zs.find(g=>g.slug===t),u=o&&Xi(o,i,Iv),[c,p]=of();if(!u)return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-4",children:[b.jsx("p",{className:"text-textSecondary",children:r.dsa.notFound}),b.jsx(Ze,{to:l("/dsa"),className:"text-accent hover:underline text-sm",children:r.dsa.back})]});const m=u.codeExamples.map(g=>g.language),h=u.codeExamples.find(g=>g.language===c)??u.codeExamples[0];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-8 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${u.title} · DSA · ${Xe}`}),b.jsx("meta",{name:"description",content:u.description})]}),b.jsx(Ze,{to:l("/dsa"),className:"text-textTertiary hover:text-textPrimary text-sm transition-colors inline-block",children:r.dsa.back}),b.jsxs("header",{className:"space-y-2",children:[b.jsxs("div",{className:"flex items-center gap-3",children:[b.jsx("span",{className:"text-4xl",children:u.emoji}),b.jsxs("div",{children:[b.jsx("p",{className:"text-xs text-textTertiary uppercase tracking-wider",children:Rv(u.category,i,Bv)}),b.jsx("h1",{className:"text-3xl font-bold",children:u.title})]})]}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:u.description})]}),u.complexity&&b.jsxs("section",{className:"bg-cardBackground border border-cardBorder rounded-xl overflow-hidden",children:[b.jsx("div",{className:"px-4 py-3 border-b border-cardBorder",children:b.jsx("h2",{className:"font-semibold text-sm uppercase tracking-wider text-textTertiary",children:r.dsa.complexity})}),b.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-cardBorder",children:[u.complexity.time.best&&b.jsxs("div",{className:"px-4 py-3 text-center",children:[b.jsx("p",{className:"text-xs text-textTertiary mb-1",children:r.dsa.timeBest}),b.jsx("p",{className:"font-mono font-semibold text-green",children:u.complexity.time.best})]}),u.complexity.time.average&&b.jsxs("div",{className:"px-4 py-3 text-center",children:[b.jsx("p",{className:"text-xs text-textTertiary mb-1",children:r.dsa.timeAvg}),b.jsx("p",{className:"font-mono font-semibold text-gold",children:u.complexity.time.average})]}),b.jsxs("div",{className:"px-4 py-3 text-center",children:[b.jsx("p",{className:"text-xs text-textTertiary mb-1",children:r.dsa.timeWorst}),b.jsx("p",{className:"font-mono font-semibold text-accent",children:u.complexity.time.worst})]}),b.jsxs("div",{className:"px-4 py-3 text-center",children:[b.jsx("p",{className:"text-xs text-textTertiary mb-1",children:r.dsa.space}),b.jsx("p",{className:"font-mono font-semibold text-blue",children:u.complexity.space})]})]})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.dsa.keyPoints}),b.jsx("ul",{className:"space-y-2",children:u.keyPoints.map((g,y)=>b.jsxs("li",{className:"flex items-start gap-3 text-textSecondary",children:[b.jsx("span",{className:"text-accent mt-0.5 shrink-0",children:"›"}),b.jsx("span",{className:"leading-relaxed",children:g})]},y))})]}),u.hasVisualizer&&b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.dsa.interactiveVisualizer}),b.jsx(k3,{initialAlgo:E3[u.slug]})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.codeExamples}),b.jsx("div",{className:"flex flex-wrap gap-2",children:m.map(g=>b.jsx("button",{onClick:()=>p(g),className:`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${c===g?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:Qy[g]},g))}),b.jsxs("div",{className:"rounded-xl overflow-hidden border border-cardBorder",children:[b.jsx("div",{className:"flex items-center justify-between px-4 py-2 bg-cardBackground border-b border-cardBorder",children:b.jsx("span",{className:"text-xs text-textTertiary font-mono",children:Qy[h.language]})}),b.jsx(Ga,{language:O3[h.language],useInlineStyles:!1,customStyle:{margin:0,borderRadius:0,fontSize:"0.8rem",lineHeight:"1.6",background:"transparent",padding:"1.25rem"},codeTagProps:{style:{fontFamily:"ui-monospace, monospace"}},children:h.code})]})]}),u.problems.length>0&&b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.dsa.practiceProblems}),b.jsx("div",{className:"space-y-2",children:u.problems.map(g=>b.jsxs("div",{className:"flex items-center justify-between bg-cardBackground border border-cardBorder rounded-xl px-4 py-3 hover:border-accent transition-colors group",children:[b.jsx("span",{className:"text-textPrimary group-hover:text-accent transition-colors text-sm",children:g.title}),b.jsxs("div",{className:"flex items-center gap-3",children:[b.jsx("span",{className:`text-xs px-2.5 py-0.5 rounded-full border ${D3[g.difficulty]}`,children:r.dsa.difficulty[g.difficulty]}),g.link&&b.jsx("a",{href:g.link,target:"_blank",rel:"noopener noreferrer",className:"text-xs text-textTertiary hover:text-accent transition-colors",onClick:y=>y.stopPropagation(),children:"LeetCode ↗"})]})]},g.title))})]})]})}const _3={Creational:"Mengatur cara objek dibuat",Structural:"Mengatur cara objek disusun",Behavioral:"Mengatur cara objek berkomunikasi"},Wv={singleton:{intent:"Memastikan sebuah class hanya punya satu instance dan menyediakan satu titik akses global ke instance tersebut.",problem:"Beberapa resource, seperti koneksi database, konfigurasi, atau cache, seharusnya hanya ada satu. Tanpa Singleton, memanggil `new Manager()` di banyak tempat akan membuat instance terpisah yang bisa saling tidak sinkron.",keyPoints:["Hanya ada satu instance selama aplikasi berjalan","Lazy initialization: instance baru dibuat saat pertama kali diakses","Di lingkungan concurrent perlu thread safety; gunakan dispatch queue atau blok synchronized","Sulit di-unit-test karena membawa state global antar test","Utamakan dependency injection dibanding Singleton jika testability itu penting"],whenToUse:["Resource bersama seperti koneksi database, logger, atau analytics tracker","Configuration manager yang cukup membaca pengaturan satu kali","Cache in-memory yang dipakai bersama di seluruh aplikasi","Wrapper untuk antarmuka hardware (serial port, Bluetooth manager)"]},"factory-method":{intent:"Mendefinisikan interface untuk membuat objek, tetapi membiarkan subclass atau factory function menentukan class mana yang dibuat.",problem:"Kode client butuh objek, tetapi tidak seharusnya terikat ke class konkretnya. Menulis `new ConcreteType()` di mana-mana membuat penggantian implementasi jadi merepotkan.",keyPoints:["Memisahkan kode client dari implementasi class konkret","Open/Closed: tipe produk baru bisa ditambahkan tanpa mengubah kode yang sudah ada","Factory menyimpan semua pengetahuan tentang class mana yang harus dibuat","Bisa mengembalikan subclass berbeda berdasarkan parameter input","Abstract Factory memperluas ide ini dengan membuat keluarga objek yang saling terkait"],whenToUse:["Saat kamu belum tahu sebelumnya class mana yang akan dibuat","Saat logika pembuatan objek perlu dipusatkan dan dikontrol","Saat subclass yang seharusnya menentukan objek apa yang dibuat","Saat membuat objek dengan tipe berbeda berdasarkan konfigurasi runtime atau environment"]},builder:{intent:"Membangun objek kompleks langkah demi langkah lewat fluent interface, memisahkan proses pembuatan dari representasinya.",problem:"Class dengan banyak parameter opsional berujung pada telescoping constructor atau pemanggilan init panjang yang sulit dibaca. Kamu butuh cara rapi untuk membangun objek secara bertahap.",keyPoints:["Method chaining (fluent interface) membuat proses pembuatan mudah dibaca","Builder yang sama bisa menghasilkan representasi yang berbeda","Field wajib baru divalidasi saat build() dipanggil","Hasilnya immutable: setelah di-build, objeknya sudah lengkap",'Menghindari anti-pattern "telescoping constructor"'],whenToUse:["Objek dengan banyak field opsional atau yang bisa dikonfigurasi","Saat objek perlu dibuat melalui beberapa langkah","Saat kamu ingin membuat beberapa konfigurasi berbeda dari tipe objek yang sama","Builder untuk HTTP request, query, atau payload notifikasi"]},prototype:{intent:"Membuat objek baru dengan meng-clone instance yang sudah ada, bukan membangunnya dari nol.",problem:"Membuat objek baru itu mahal atau rumit. Kamu butuh salinan yang awalnya persis sama dengan objek yang sudah ada, hanya dengan sedikit perbedaan.",keyPoints:["Cloning sering lebih cepat dibanding membangun dari nol","Deep copy menduplikasi objek bersarang, sedangkan shallow copy memakainya bersama; pahami perbedaannya","Clone mempertahankan state internal yang mungkin sulit dibangun ulang dari luar","Client tidak perlu tahu class konkret dari objek tersebut",'Berguna untuk membuat objek "template" dengan nilai default yang sudah diatur'],whenToUse:["Pembuatan objek mahal dan objek serupa sudah tersedia","Objek konfigurasi atau template yang dipakai sebagai titik awal dengan sedikit variasi","Saat kamu perlu menyalin objek tanpa bergantung pada class konkretnya","Undo/redo: simpan snapshot state dengan meng-clone sebelum diubah"]},adapter:{intent:"Membungkus interface yang tidak kompatibel agar bisa bekerja dengan kode yang sudah ada tanpa perlu diubah.",problem:"Kamu ingin memakai library pihak ketiga atau class lama, tetapi interface-nya tidak sesuai dengan yang diharapkan kodemu. Kamu tidak bisa (atau tidak mau) mengubah salah satu sisinya.",keyPoints:["Menjembatani dua interface yang tidak kompatibel tanpa mengubah source code-nya","Object adapter membungkus instance (composition); class adapter memakai inheritance","Client hanya melihat target interface, bukan class yang di-adapt","Umum dipakai saat mengintegrasikan SDK pihak ketiga atau kode lama","Bisa meng-adapt beberapa adaptee sekaligus jika perlu (multi-adapter)"],whenToUse:["Memakai library pihak ketiga yang interface-nya berbeda dari yang diharapkan kodemu","Memakai ulang kode lama yang tidak bisa diubah","Beberapa class dengan interface yang tidak kompatibel perlu bekerja sama","Menyediakan interface yang stabil saat implementasi di baliknya berubah"]},decorator:{intent:"Membungkus sebuah objek untuk menambahkan perilaku baru secara dinamis, tanpa subclassing.",problem:"Kamu perlu menambahkan tanggung jawab ke objek tertentu saja, bukan ke seluruh class. Subclassing menyebabkan ledakan kombinasi class saat fitur dicampur (misalnya teks bold + italic + underline).",keyPoints:["Setiap decorator membungkus komponen dan mendelegasikan pemanggilan utamanya ke komponen tersebut","Decorator bisa ditumpuk dalam urutan apa pun, sangat mudah dikomposisikan","Mengikuti Open/Closed Principle: perilaku bisa diperluas tanpa mengubah kode yang ada","Lebih fleksibel dari inheritance karena diterapkan saat runtime per objek, bukan per class","Hati-hati dengan nesting yang terlalu dalam, terlalu banyak lapisan bisa menyulitkan debugging"],whenToUse:["Menambahkan perilaku ke objek tertentu saat runtime tanpa memengaruhi objek lain","Saat subclassing akan menghasilkan ledakan class untuk setiap kombinasi","Saat perluasan lewat inheritance tidak memungkinkan (class sealed/final)","Wrapper untuk logging, validasi, caching, dan kompresi"]},facade:{intent:"Menyediakan interface sederhana untuk subsistem yang kompleks, sambil menyembunyikan detail di dalamnya.",problem:"Library atau kumpulan service yang kompleks punya banyak class, konfigurasi, dan titik masuk. Kode client jadi kusut karena harus mengelola semuanya secara langsung.",keyPoints:["Mengurangi keterikatan antara client dan subsistem yang kompleks","Tidak mengunci subsistem; pengguna tingkat lanjut tetap bisa melewati facade bila perlu","Satu titik masuk membuat subsistem lebih mudah dipakai dengan benar","Mempermudah testing karena cukup me-mock facade, bukan setiap class di subsistem","Umum dipakai untuk membungkus SDK pihak ketiga agar paparannya ke aplikasi terbatas"],whenToUse:["Menyederhanakan library atau kumpulan service yang kompleks di balik satu interface yang rapi","Membuat lapisan antar subsistem untuk mengurangi ketergantungan di antaranya","Menyediakan default yang masuk akal untuk kasus umum","Membungkus SDK pihak ketiga agar aplikasimu tidak terlalu terikat padanya"]},proxy:{intent:"Menyediakan pengganti (placeholder) yang mengontrol akses ke objek lain, untuk menambahkan lazy loading, caching, atau pengecekan akses.",problem:"Objek yang berat (panggilan jaringan, database, file besar) tidak seharusnya dibuat atau diakses sebelum benar-benar dibutuhkan. Kamu ingin menambahkan kontrol akses atau caching tanpa menyentuh class aslinya.",keyPoints:["Client berinteraksi dengan proxy melalui interface yang sama dengan objek aslinya","Virtual proxy: menunda pembuatan objek yang mahal sampai pertama kali dipakai (lazy initialization)","Caching proxy: mengingat hasil dan mengembalikan salinan dari cache","Protection proxy: memeriksa izin sebelum mendelegasikan","Remote proxy: merepresentasikan objek yang berada di address space lain"],whenToUse:["Lazy initialization untuk objek yang boros resource","Caching untuk menghindari operasi mahal yang berulang","Kontrol akses: verifikasi izin sebelum sebuah operasi diizinkan","Logging atau monitoring akses ke objek yang sensitif"]},composite:{intent:"Menyusun objek menjadi struktur tree dan membuat client bisa memperlakukan objek tunggal maupun gabungannya dengan cara yang sama.",problem:"Kamu punya hierarki tree (komponen UI, file system, bagan organisasi) di mana operasi harus bekerja sama persis pada leaf maupun container, tanpa kasus khusus di kode client.",keyPoints:["Leaf dan Composite berbagi interface yang sama, client tidak perlu pengecekan instanceof","Struktur rekursif: container bisa berisi leaf maupun container lain","Menyederhanakan kode client yang bekerja dengan struktur tree","Mudah menambahkan jenis komponen baru tanpa mengubah kode client","Bisa terlalu umum saat kamu butuh batasan tentang apa yang boleh menyusun apa"],whenToUse:["Tree komponen UI, tree file system, bagan organisasi, hierarki menu","Saat kode client harus memperlakukan item tunggal dan grup secara identik","Hierarki part-whole apa pun yang bersifat rekursif","Me-render komponen bersarang secara seragam"]},observer:{intent:"Mendefinisikan ketergantungan one-to-many sehingga saat state satu objek berubah, semua objek yang bergantung padanya otomatis diberi tahu.",problem:"Beberapa bagian aplikasi perlu bereaksi saat data bersama berubah, tetapi kamu tidak ingin sumber datanya mengenal atau terikat erat dengan para konsumennya.",keyPoints:["Subject (publisher) menyimpan daftar observer (subscriber)","Loose coupling: subject tidak mengenal class observer yang konkret","Model push mengirim data bersama notifikasi; model pull membiarkan observer mengambilnya sendiri","Berisiko memory leak jika observer tidak di-unsubscribe (gunakan weak reference)","Dikenal juga sebagai pattern Publish/Subscribe atau Event Listener"],whenToUse:["UI yang harus diperbarui saat data di baliknya berubah (data binding)","Sistem event di mana beberapa komponen bereaksi terhadap event yang sama","Sistem notifikasi, analytics tracking, logging ke banyak target","Fondasi reactive programming (Combine, RxSwift, LiveData)"]},strategy:{intent:"Mendefinisikan sekumpulan algoritma yang bisa saling dipertukarkan dan memungkinkan penggantiannya saat runtime.",problem:"Sebuah class punya beberapa varian algoritma yang dipilih lewat if/else atau switch yang besar. Menambah varian baru berarti harus mengubah class itu sendiri.",keyPoints:["Setiap algoritma dibungkus di balik interface yang sama","Algoritma bisa diganti saat runtime tanpa mengubah class context","Menghilangkan blok kondisional besar untuk memilih algoritma","Context mendelegasikan pekerjaan ke strategy dan tidak menjalankan algoritmanya sendiri","Sangat dekat dengan dependency injection: strategy di-inject dari luar"],whenToUse:["Beberapa algoritma terkait yang hanya berbeda dalam perilakunya","Perilaku yang bisa ditukar: sorting, kompresi, pembayaran, validasi","Mengganti rantai if/else panjang yang memilih algoritma","Saat kamu ingin pengguna bisa mengonfigurasi atau memperluas perilaku"]},command:{intent:"Membungkus sebuah request sebagai objek, sehingga operasi bisa di-undo/redo, dimasukkan ke antrean, dan dicatat.",problem:"Kamu perlu mengirim request tanpa tahu operasi apa yang dijalankan, siapa yang menjalankannya, atau kapan. Kamu juga ingin mendukung undo/redo.",keyPoints:["Request dibungkus sebagai objek dengan method execute() dan undo()","Memisahkan invoker (pengirim command) dari receiver (yang menanganinya)","Command bisa dimasukkan ke antrean, dicatat, atau diputar ulang","undo() membalikkan efek execute(), memungkinkan pengelolaan riwayat secara penuh","Macro command menggabungkan beberapa command menjadi satu"],whenToUse:["Fitur undo/redo (text editor, aplikasi menggambar)","Sistem berbasis transaksi yang butuh rollback","Mengantrekan atau menjadwalkan aksi untuk dijalankan nanti","Mencatat dan mengaudit semua operasi yang dilakukan"]},state:{intent:"Memungkinkan sebuah objek mengubah perilakunya saat state internalnya berubah, seolah-olah class-nya ikut berubah.",problem:"Perilaku sebuah objek bergantung pada state-nya saat ini, sehingga muncul if/else atau switch besar yang tersebar di banyak method, semuanya memeriksa state saat ini.",keyPoints:["Setiap state adalah class terpisah yang membungkus perilaku untuk state tersebut","Transisi state dilakukan dengan mengganti objek state saat ini","Menghilangkan logika kondisional rumit yang tersebar di banyak method","State baru bisa ditambahkan tanpa mengubah class state yang sudah ada (Open/Closed)","Context mendelegasikan semua perilaku yang bergantung pada state ke objek state saat ini"],whenToUse:["Perilaku objek harus berubah berdasarkan state-nya saat runtime","Finite state machine: siklus hidup pesanan, status koneksi, status player","Saat kode khusus state terduplikasi di banyak cabang kondisional","Saat transisi antar state perlu eksplisit dan terdefinisi dengan jelas"]},"chain-of-responsibility":{intent:"Meneruskan request melalui rantai handler; setiap handler memutuskan apakah akan menanganinya atau meneruskannya.",problem:"Beberapa objek mungkin bisa menangani sebuah request, tetapi kamu tidak tahu yang mana sebelumnya. Kamu ingin menghindari keterikatan pengirim dengan satu penerima tertentu.",keyPoints:["Setiap handler menyimpan referensi ke handler berikutnya dalam rantai","Handler menangani request itu sendiri atau meneruskannya ke handler berikutnya","Pengirim tidak perlu tahu handler mana yang akan memproses request","Handler bisa ditambah, dihapus, atau diurutkan ulang saat runtime","Request bisa saja tidak tertangani jika tidak ada handler yang memprosesnya; tentukan perilaku default"],whenToUse:["Lebih dari satu handler bisa memproses request (pipeline middleware)","Handler yang dipakai harus ditentukan saat runtime","Pengecekan izin, rantai validasi, event bubbling","Pipeline logging, request interceptor"]},"template-method":{intent:"Mendefinisikan kerangka algoritma di base class, sementara langkah-langkah tertentu diserahkan ke subclass.",problem:"Beberapa class mengimplementasikan algoritma yang strukturnya sama tetapi langkahnya berbeda. Kode kerangka yang sama terduplikasi di setiap class.",keyPoints:["Base class mendefinisikan kerangka algoritma, yaitu urutan langkah secara keseluruhan","Subclass meng-override langkah tertentu tanpa mengubah struktur keseluruhan","final pada template method mencegah subclass mengubah urutannya","Hook method adalah override opsional yang menyediakan titik perluasan",`Hollywood Principle: "Don't call us, we'll call you", base class yang mengendalikan alurnya`],whenToUse:["Beberapa class berbagi struktur algoritma yang sama dan hanya beberapa langkahnya berbeda","Kode framework yang memanggil langkah buatan pengguna di titik tertentu","Menghilangkan duplikasi kode di antara class yang mirip","Pipeline pemrosesan data: fetch → parse → format → store"]},iterator:{intent:"Menyediakan cara untuk mengakses elemen koleksi secara berurutan tanpa membuka representasi internalnya.",problem:"Sebuah koleksi punya struktur internal yang rumit (tree, graph, ring buffer). Kamu ingin melakukan iterasi tanpa membuka cara data itu disimpan.",keyPoints:["Memisahkan logika traversal dari class koleksi","Mendukung beberapa traversal independen sekaligus pada koleksi yang sama","Memungkinkan interface for-in / for-of yang seragam untuk semua koleksi","Lazy iterator (Kotlin Sequences, Python generator) menghitung elemen hanya saat dibutuhkan","Internal iterator menyembunyikan loop-nya; external iterator memberi kendali ke pemanggil"],whenToUse:["Koleksi custom yang perlu mendukung loop for-in/for-of","Saat kamu butuh beberapa strategi traversal untuk koleksi yang sama","Menyembunyikan logika traversal yang rumit (traversal tree, pagination)","Lazy sequence di mana menghitung semua elemen di awal itu mahal"]}},Ky={Creational:"bg-blue/10 text-blue border-blue/30",Structural:"bg-purple/10 text-purple border-purple/30",Behavioral:"bg-green/10 text-green border-green/30"},L3={Creational:"Control how objects are created",Structural:"Define how objects are composed",Behavioral:"Define how objects communicate"};function M3(){const{locale:t,t:i,path:r}=wt(),l=Md.map(u=>Xi(u,t,Wv)),o=u=>t==="en"?L3[u]:_3[u];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-10 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${i.patterns.title} · ${Xe}`}),b.jsx("meta",{name:"description",content:i.patterns.metaDescription}),b.jsx("meta",{property:"og:title",content:`${i.patterns.title} · ${Xe}`}),b.jsx("meta",{property:"og:description",content:i.patterns.ogDescription}),b.jsx("meta",{property:"og:type",content:"website"})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h1",{className:"text-3xl font-bold",children:i.patterns.title}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:i.patterns.intro}),b.jsx("div",{className:"flex flex-wrap gap-2 pt-1",children:Rg.map(u=>b.jsxs("span",{className:`text-xs px-2.5 py-1 rounded-full border ${Ky[u]}`,children:[u," · ",o(u)]},u))})]}),Rg.map(u=>b.jsxs("section",{children:[b.jsxs("div",{className:"flex items-baseline gap-3 mb-4",children:[b.jsx("h2",{className:"text-xl font-semibold",children:u}),b.jsx("span",{className:"text-textTertiary text-sm",children:o(u)})]}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:l.filter(c=>c.category===u).map(c=>b.jsx(Ze,{to:r(`/patterns/${c.slug}`),className:"group",children:b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-xl p-4 hover:border-accent transition-colors space-y-2 h-full",children:[b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx("span",{className:"text-xl",children:c.emoji}),b.jsx("span",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:c.title}),b.jsx("span",{className:`ml-auto text-xs px-2 py-0.5 rounded-full border ${Ky[u]}`,children:u})]}),b.jsx("p",{className:"text-textSecondary text-sm leading-relaxed line-clamp-2",children:c.intent}),b.jsx("div",{className:"flex flex-wrap gap-1 pt-1",children:c.whenToUse.slice(0,2).map((p,m)=>b.jsx("span",{className:"text-xs text-textTertiary bg-cardBackground border border-cardBorder px-2 py-0.5 rounded-full line-clamp-1",children:p.length>40?p.slice(0,40)+"…":p},m))})]})},c.slug))})]},u))]})}const Xy={swift:"Swift",kotlin:"Kotlin",typescript:"TypeScript",python:"Python",java:"Java"},z3={swift:"swift",kotlin:"kotlin",typescript:"typescript",python:"python",java:"java"},R3={Creational:"bg-blue/10 text-blue border-blue/30",Structural:"bg-purple/10 text-purple border-purple/30",Behavioral:"bg-green/10 text-green border-green/30"},B3={iOS:"🍎",Android:"🤖",Web:"🌐"};function I3(){const{slug:t}=Yi(),{locale:i,t:r,path:l}=wt(),o=Md.find(g=>g.slug===t),u=o&&Xi(o,i,Wv),[c,p]=of();if(!u)return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-4",children:[b.jsx("p",{className:"text-textSecondary",children:r.patterns.notFound}),b.jsx(Ze,{to:l("/patterns"),className:"text-accent hover:underline text-sm",children:r.patterns.back})]});const m=u.codeExamples.map(g=>g.language),h=u.codeExamples.find(g=>g.language===c)??u.codeExamples[0];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-8 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${u.title} ${r.patterns.titleSuffix} · ${Xe}`}),b.jsx("meta",{name:"description",content:u.intent})]}),b.jsx(Ze,{to:l("/patterns"),className:"text-textTertiary hover:text-textPrimary text-sm transition-colors inline-block",children:r.patterns.back}),b.jsxs("header",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-start gap-3",children:[b.jsx("span",{className:"text-4xl mt-1",children:u.emoji}),b.jsxs("div",{children:[b.jsx("div",{className:"flex items-center gap-2 mb-1",children:b.jsx("span",{className:`text-xs px-2.5 py-0.5 rounded-full border ${R3[u.category]}`,children:u.category})}),b.jsx("h1",{className:"text-3xl font-bold",children:u.title})]})]}),b.jsx("p",{className:"text-textSecondary leading-relaxed italic",children:u.intent})]}),b.jsxs("section",{className:"space-y-2",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.problem}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:u.problem})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.howItWorks}),b.jsx("ul",{className:"space-y-2",children:u.keyPoints.map((g,y)=>b.jsxs("li",{className:"flex items-start gap-3 text-textSecondary",children:[b.jsx("span",{className:"text-accent mt-0.5 shrink-0",children:"›"}),b.jsx("span",{className:"leading-relaxed",children:g})]},y))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.whenToUse}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:u.whenToUse.map((g,y)=>b.jsxs("div",{className:"flex items-start gap-2 bg-cardBackground border border-cardBorder rounded-lg px-3 py-2.5",children:[b.jsx("span",{className:"text-accent shrink-0 mt-0.5",children:"✓"}),b.jsx("span",{className:"text-textSecondary text-sm leading-relaxed",children:g})]},y))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.realWorldExamples}),b.jsx("div",{className:"space-y-2",children:u.realWorldExamples.map(g=>b.jsxs("div",{className:"flex items-start gap-3 bg-cardBackground border border-cardBorder rounded-xl px-4 py-3",children:[b.jsx("span",{className:"text-lg shrink-0",children:B3[g.platform]??"💻"}),b.jsxs("div",{children:[b.jsx("span",{className:"text-xs font-semibold text-textTertiary uppercase tracking-wider",children:g.platform}),b.jsx("p",{className:"text-textSecondary text-sm mt-0.5 leading-relaxed font-mono",children:g.example})]})]},g.platform))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.codeExamples}),b.jsx("div",{className:"flex flex-wrap gap-2",children:m.map(g=>b.jsx("button",{onClick:()=>p(g),className:`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${c===g?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:Xy[g]},g))}),b.jsxs("div",{className:"rounded-xl overflow-hidden border border-cardBorder",children:[b.jsx("div",{className:"flex items-center justify-between px-4 py-2 bg-cardBackground border-b border-cardBorder",children:b.jsx("span",{className:"text-xs text-textTertiary font-mono",children:Xy[h.language]})}),b.jsx(Ga,{language:z3[h.language],useInlineStyles:!1,customStyle:{margin:0,borderRadius:0,fontSize:"0.8rem",lineHeight:"1.6",background:"transparent",padding:"1.25rem"},codeTagProps:{style:{fontFamily:"ui-monospace, monospace"}},children:h.code})]})]})]})}const Jv={Pillars:"Pilar",Relationships:"Relasi",Principles:"Prinsip"},U3={Pillars:"Empat fondasi desain berorientasi objek",Relationships:"Bagaimana objek saling terhubung dan bergantung",Principles:"Prinsip SOLID untuk kode OO yang mudah dirawat"},ex={encapsulation:{title:"Encapsulation (Enkapsulasi)",intent:"Menyatukan data dan method yang mengolah data tersebut dalam satu unit, serta membatasi akses langsung ke state internal objek.",problem:"Tanpa encapsulation, kode dari luar bisa langsung membaca dan mengubah field sebuah objek. Akibatnya muncul state yang tidak valid, invariant yang rusak, dan keterikatan erat antara pemanggil dengan detail implementasi internal.",keyPoints:["Field dibuat private; akses dilakukan melalui method public atau computed property","Representasi internal bisa berubah tanpa merusak kode di luar","Logika validasi dan pengecekan invariant berada di satu tempat; setter yang menegakkan aturannya","Mengurangi keterikatan: pemanggil bergantung pada perilaku, bukan struktur internal"],whenToUse:["Menjaga invariant (misalnya saldo tidak boleh negatif)","Menyembunyikan detail implementasi yang mungkin berubah nanti","Menyediakan API yang terkontrol dan seminimal mungkin untuk sebuah class"],realWorldExamples:["Property private(set) dan computed property dengan setter custom","Field private di Kotlin yang diakses lewat getter/setter custom atau validasi di data class","Private class field JavaScript (#balance) yang hanya bisa diakses lewat method"]},abstraction:{title:"Abstraction (Abstraksi)",intent:"Menyembunyikan detail implementasi yang rumit di balik interface yang sederhana dan jelas, hanya menampilkan yang dibutuhkan pemanggil.",problem:"Tanpa abstraksi, pemanggil harus memahami dan bergantung pada setiap detail implementasi sebuah sistem. Kode jadi lebih sulit dipakai, diubah, dan dites, serta implementasinya tidak mungkin ditukar.",keyPoints:["Abstract class/protocol/interface menjelaskan *apa* yang dilakukan objek, bukan *bagaimana*",'Implementasi konkret mengisi bagian "bagaimana" di balik abstraksi',"Pemanggil memprogram terhadap abstraksi, sehingga implementasinya bisa ditukar","Mengurangi beban pikiran dengan hanya menampilkan operasi yang relevan"],whenToUse:["Merancang API publik atau library","Mendukung beberapa implementasi di balik satu interface (misalnya penyedia pembayaran)","Mengisolasi subsistem yang sering berubah di balik batas yang stabil"],realWorldExamples:["Protocol seperti Codable dan Equatable menyembunyikan detail conformance dari pemanggil","Interface Repository menyembunyikan apakah data berasal dari Room atau panggilan jaringan","Interface Storage yang mengabstraksi localStorage, sessionStorage, atau IndexedDB"]},inheritance:{title:"Inheritance (Pewarisan)",intent:'Memungkinkan sebuah class mewarisi state dan perilaku dari class induknya, membentuk relasi "is-a".',problem:"Menduplikasi field dan method di class-class yang mirip bikin perawatan jadi repot: perbaikan atau fitur yang ditambahkan di satu tempat harus disalin manual ke tempat lain.",keyPoints:["Subclass mewarisi field dan method dari superclass dan bisa meng-override perilakunya",'Memodelkan relasi "is-a", misalnya Dog adalah Animal','Hierarki yang terlalu dalam bisa kaku dan rapuh; pilih composition jika relasinya bukan benar-benar "is-a"',"Abstract base class mendefinisikan kontrak bersama yang wajib dipenuhi subclass"],whenToUse:["Beberapa tipe berbagi field/perilaku yang sama dengan spesialisasi (Shape → Circle, Square)","Base class dari framework yang menyediakan perilaku default (UIViewController, Activity)",'Memodelkan taksonomi alami dengan relasi "is-a" yang jelas'],realWorldExamples:["UIButton mewarisi UIControl, yang mewarisi UIView","AppCompatActivity extends FragmentActivity extends Activity","HTMLInputElement dan HTMLButtonElement sama-sama extends HTMLElement"]},polymorphism:{title:"Polymorphism (Polimorfisme)",intent:"Memungkinkan objek dengan tipe berbeda diperlakukan melalui interface yang sama, dengan setiap tipe punya perilakunya sendiri untuk pemanggilan yang sama.",problem:"Tanpa polimorfisme, kode harus memakai pengecekan tipe dan percabangan (if/else atau switch berdasarkan tipe) untuk menangani tipe objek yang berbeda. Logika ini terus membesar dan rawan error setiap kali tipe baru ditambahkan.",keyPoints:["Pemanggilan method yang sama menghasilkan perilaku berbeda tergantung tipe objek saat runtime","Dicapai lewat method overriding (subtype polymorphism) atau interface/protocol","Menghilangkan kondisional pengecekan tipe; implementasi yang tepat dipanggil otomatis","Memungkinkan penulisan kode generik yang bekerja dengan tipe apa pun yang memenuhi kontraknya"],whenToUse:["Memproses koleksi heterogen secara seragam (misalnya array berisi Shape)","Sistem plugin atau strategy di mana perilaku berbeda per tipe","Mengganti logika switch berdasarkan tipe dengan dynamic dispatch"],realWorldExamples:["draw() yang dipanggil pada subclass UIView mana pun akan menggambar tampilan subclass itu sendiri","onClick() berperilaku berbeda tergantung listener pada subclass View","toString() di-override per class untuk menghasilkan representasi string sendiri"]},association:{title:"Association (Asosiasi)",intent:"Relasi umum di mana satu objek memakai atau berinteraksi dengan objek lain tanpa kepemilikan; keduanya bisa ada secara mandiri.",problem:"Memodelkan interaksi dunia nyata, seperti Guru yang mengajar Murid, membutuhkan cara merepresentasikan relasi antar objek tanpa menyiratkan bahwa satu objek mengendalikan siklus hidup objek lainnya.",keyPoints:["Objek saling menyimpan referensi, tetapi masing-masing punya siklus hidup sendiri","Bisa one-to-one, one-to-many, atau many-to-many","Bisa satu arah (hanya satu objek yang mengenal yang lain) atau dua arah",'Bentuk relasi paling lemah, sekadar "mengenal" atau "memakai"'],whenToUse:["Memodelkan kolaborasi antar entitas yang mandiri (Driver dan Car)","Saat tidak ada objek yang memiliki atau mengendalikan siklus hidup objek lain","Merepresentasikan referensi/tautan antar objek domain"],realWorldExamples:["Property delegate yang menunjuk ke objek mandiri yang tidak dimiliki","ViewModel yang menyimpan referensi ke Repository yang bukan miliknya","Objek User yang mereferensikan Department lewat ID, keduanya disimpan terpisah"]},aggregation:{title:"Aggregation (Agregasi)",intent:'Relasi "has-a" di mana container menyimpan referensi ke objek yang bisa ada tanpa container tersebut; relasi whole-part tanpa kepemilikan.',problem:"Beberapa objek secara logis menjadi bagian dari sebuah grup, tetapi tidak boleh ikut terhapus saat grupnya dihapus. Menghapus Playlist tidak seharusnya menghapus Song di dalamnya.",keyPoints:['"Part" bisa ada tanpa "whole" dan bisa dipakai bersama oleh beberapa whole',"Direpresentasikan sebagai kumpulan referensi, bukan instance yang dimiliki","Menghapus container tidak ikut menghapus bagian-bagiannya","Bentuk kepemilikan yang lebih lemah dibanding composition"],whenToUse:["Playlist berisi Song yang juga ada di luar playlist","Department berisi Employee yang bisa pindah ke department lain","Team yang mereferensikan Player yang tetap ada tanpa team tersebut"],realWorldExamples:["Array berisi objek model bersama yang direferensikan oleh beberapa view controller","Entitas Playlist yang mereferensikan ID Song yang disimpan di database Room","Keranjang belanja yang menyimpan referensi ke objek Product dari katalog"]},composition:{title:"Composition (Komposisi)",intent:'Relasi "has-a" yang kuat di mana siklus hidup bagian terikat pada keseluruhannya; saat container dihapus, bagian-bagiannya ikut terhapus.',problem:"Beberapa objek tidak bermakna tanpa pemiliknya; sebuah Engine tidak masuk akal jika terlepas dari Car-nya. Memodelkannya dengan referensi bersama biasa tidak menggambarkan ketergantungan siklus hidup tersebut.",keyPoints:["Objek yang dimiliki dibuat dan dihapus bersama pemiliknya","Bagian biasanya tidak punya identitas mandiri di luar keseluruhannya","Utamakan composition dibanding inheritance untuk desain yang fleksibel dan loosely-coupled","Biasanya diimplementasikan dengan membuat instance bagian langsung di constructor pemiliknya"],whenToUse:["Sebuah objek memiliki komponen yang menjadi bagian integral darinya (Car → Engine, House → Rooms)","Membangun perilaku kompleks dengan menggabungkan objek-objek kecil, bukan subclassing",'Saat "part" tidak boleh dipakai bersama oleh beberapa "whole"'],realWorldExamples:["View controller yang memiliki dan mengelola siklus hidup child view-nya","Activity yang memiliki Fragment yang dibuat dan dihapus bersamanya","Class Car yang membuat instance Engine-nya sendiri di constructor"]},"single-responsibility":{intent:"Sebuah class seharusnya hanya punya satu alasan untuk berubah; lakukan satu hal dan lakukan dengan baik.",problem:"Class yang menangani banyak tanggung jawab (misalnya business logic, persistence, dan formatting sekaligus) jadi rapuh: perubahan kecil pada satu tanggung jawab berisiko merusak yang lain, dan class itu terus menarik perubahan lain yang tidak berkaitan.",keyPoints:["Setiap class atau module membungkus satu fungsionalitas saja","Tanggung jawab dipecah ke class terpisah, masing-masing dengan tujuan yang fokus","Meningkatkan testability: class kecil dengan sedikit dependency lebih mudah dites secara terisolasi",'Patokan utamanya adalah "alasan untuk berubah", bukan "jumlah method"'],whenToUse:["Sebuah class mencampur akses data, aturan bisnis, dan logika tampilan",'Refactoring "god class" yang sudah tumbuh mengerjakan segalanya','Merancang class baru: tanyakan "apa satu tugas class ini?"'],realWorldExamples:["Memisahkan networking (APIClient), persistence (Storage), dan presentation (ViewModel)","Memecah Activity yang gemuk menjadi lapisan ViewModel, Repository, dan UI","Memisahkan route handler, logika bisnis/service, dan lapisan akses data"]},"open-closed":{intent:"Entitas software seharusnya terbuka untuk perluasan tetapi tertutup untuk modifikasi; tambahkan perilaku baru tanpa mengubah kode yang sudah ada dan sudah dites.",problem:"Saat kebutuhan baru ditangani dengan mengedit class yang sudah ada, misalnya menambah cabang `if` untuk setiap tipe baru, setiap perubahan berisiko merusak fungsionalitas yang ada dan menuntut seluruh class dites ulang.",keyPoints:["Perilaku baru ditambahkan dengan membuat class/implementasi baru, bukan mengedit yang lama","Dicapai lewat abstraksi: interface atau protocol yang menjadi sandaran kode yang ada","Kode lama yang sudah dites tetap utuh dan stabil","Sering diwujudkan lewat Strategy pattern, polimorfisme, atau arsitektur plugin"],whenToUse:["Sistem yang sering butuh varian baru (metode pembayaran, exporter file, aturan diskon)","Menghindari rantai if/else atau switch panjang yang terus bertambah setiap ada tipe baru","Merancang arsitektur berbasis plugin"],realWorldExamples:["Menambahkan subclass UIView baru tanpa mengubah UIKit itu sendiri","Menambahkan implementasi PaymentMethod baru tanpa menyentuh alur checkout","Menambahkan format ekspor baru dengan mengimplementasikan interface Exporter"]},"liskov-substitution":{intent:"Subtype harus bisa menggantikan base type-nya tanpa mengubah kebenaran program.",problem:"Jika subclass meng-override perilaku dengan cara yang melanggar ekspektasi base class-nya, misalnya melempar error untuk operasi yang didukung base class atau mengembalikan hasil yang tak terduga, kode yang mengandalkan base type akan rusak saat diberi subtype tersebut.",keyPoints:["Subclass harus menghormati kontrak (precondition, postcondition, invariant) dari superclass-nya","Method yang di-override harus menerima input setidaknya seluas method dasarnya dan mengembalikan output yang tidak lebih longgar","Contoh pelanggaran klasik: Square extends Rectangle tetapi merusak independensi setWidth/setHeight","Jika subtype tidak bisa sepenuhnya memenuhi kontrak base type, pertimbangkan ulang relasi inheritance-nya"],whenToUse:["Merancang hierarki class di mana subclass harus bisa langsung menggantikan induknya","Meninjau inheritance untuk mencari perilaku override yang mengejutkan",'Memilih antara inheritance dan composition untuk relasi yang "hampir is-a"'],realWorldExamples:["Subclass UIView mana pun harus bekerja dengan benar di mana pun UIView diharapkan","Subclass RecyclerView.ViewHolder mana pun harus berperilaku benar di dalam adapter","Implementasi Storage mana pun (localStorage/sessionStorage) harus mendukung kontrak get/set/remove yang sama"]},"interface-segregation":{intent:"Client tidak boleh dipaksa bergantung pada interface atau method yang tidak dipakainya; lebih baik banyak interface kecil yang fokus daripada satu interface besar serbaguna.",problem:'Interface "gemuk" dengan banyak method yang tidak berkaitan memaksa setiap class yang mengimplementasikannya menyediakan (atau membuat stub) method yang tidak dibutuhkan. Hasilnya implementasi kosong atau yang melempar error, serta keterikatan erat antar client yang tidak berhubungan.',keyPoints:["Pecah interface besar menjadi interface kecil sesuai peran (misalnya Printable dan Scannable, bukan satu interface Machine)","Class hanya mengimplementasikan interface yang relevan dengan perilakunya","Client hanya bergantung pada method yang benar-benar dipanggilnya","Mengurangi efek berantai: perubahan pada method yang tidak dipakai tidak lagi memaksa perubahan di class yang tidak berkaitan"],whenToUse:["Sebuah interface punya method yang hanya dibutuhkan sebagian implementer",'Class yang mengimplementasikan melempar "not supported" untuk sebagian method interface',"Merancang sistem plugin/kapabilitas (misalnya printer yang bisa mencetak tetapi tidak bisa memindai)"],realWorldExamples:["Protocol terpisah seperti UITableViewDataSource dan UITableViewDelegate, bukan satu protocol raksasa","Interface listener terpisah seperti OnClickListener dan OnLongClickListener","Memecah interface Repository generik menjadi interface Readable dan Writable yang terpisah"]},"dependency-inversion":{intent:"Module tingkat tinggi tidak boleh bergantung langsung pada module tingkat rendah; keduanya harus bergantung pada abstraksi.",problem:"Saat business logic tingkat tinggi langsung membuat dan bergantung pada class konkret tingkat rendah (misalnya email client tertentu), kodenya jadi kaku, sulit dites, dan terikat erat pada detail implementasi yang bisa berubah.",keyPoints:["Module tingkat tinggi dan rendah sama-sama bergantung pada abstraksi bersama (interface/protocol)",'Implementasi konkret "di-inject" ke module tingkat tinggi lewat constructor atau property injection',"Memungkinkan pertukaran implementasi (misalnya sender asli vs. mock) tanpa mengubah business logic","Menjadi dasar framework dependency injection serta arsitektur berlapis yang mudah dites"],whenToUse:["Business logic perlu bisa dites dengan dependency yang di-mock","Mengganti infrastruktur (database, network client, file system) tanpa menyentuh logika domain","Memisahkan lapisan dalam clean architecture atau hexagonal architecture"],realWorldExamples:["Meng-inject NetworkServiceProtocol ke ViewModel alih-alih memakai URLSession secara langsung","Hilt/Dagger meng-inject implementasi interface Repository ke dalam ViewModel","Mengoper interface database ke constructor service, yang bisa ditukar dengan implementasi in-memory saat testing"]}},$y={Pillars:"bg-blue/10 text-blue border-blue/30",Relationships:"bg-purple/10 text-purple border-purple/30",Principles:"bg-green/10 text-green border-green/30"},P3={Pillars:"The four foundations of object-oriented design",Relationships:"How objects relate to and depend on each other",Principles:"The SOLID principles for maintainable OO code"};function q3(){const{locale:t,t:i,path:r}=wt(),l=zd.map(c=>Xi(c,t,ex)),o=c=>t==="en"?c:Jv[c],u=c=>t==="en"?P3[c]:U3[c];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-10 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${i.oop.title} · ${Xe}`}),b.jsx("meta",{name:"description",content:i.oop.metaDescription}),b.jsx("meta",{property:"og:title",content:`${i.oop.title} · ${Xe}`}),b.jsx("meta",{property:"og:description",content:i.oop.ogDescription}),b.jsx("meta",{property:"og:type",content:"website"})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h1",{className:"text-3xl font-bold",children:i.oop.title}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:i.oop.intro}),b.jsx("div",{className:"flex flex-wrap gap-2 pt-1",children:Bg.map(c=>b.jsxs("span",{className:`text-xs px-2.5 py-1 rounded-full border ${$y[c]}`,children:[o(c)," · ",u(c)]},c))})]}),Bg.map(c=>b.jsxs("section",{children:[b.jsxs("div",{className:"flex items-baseline gap-3 mb-4",children:[b.jsx("h2",{className:"text-xl font-semibold",children:o(c)}),b.jsx("span",{className:"text-textTertiary text-sm",children:u(c)})]}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:l.filter(p=>p.category===c).map(p=>b.jsx(Ze,{to:r(`/oop/${p.slug}`),className:"group",children:b.jsxs("div",{className:"bg-cardBackground border border-cardBorder rounded-xl p-4 hover:border-accent transition-colors space-y-2 h-full",children:[b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx("span",{className:"text-xl",children:p.emoji}),b.jsx("span",{className:"font-semibold text-textPrimary group-hover:text-accent transition-colors",children:p.title}),b.jsx("span",{className:`ml-auto text-xs px-2 py-0.5 rounded-full border ${$y[c]}`,children:o(c)})]}),b.jsx("p",{className:"text-textSecondary text-sm leading-relaxed line-clamp-2",children:p.intent}),b.jsx("div",{className:"flex flex-wrap gap-1 pt-1",children:p.whenToUse.slice(0,2).map((m,h)=>b.jsx("span",{className:"text-xs text-textTertiary bg-cardBackground border border-cardBorder px-2 py-0.5 rounded-full line-clamp-1",children:m.length>40?m.slice(0,40)+"…":m},h))})]})},p.slug))})]},c))]})}const Zy={swift:"Swift",kotlin:"Kotlin",typescript:"TypeScript",python:"Python",java:"Java"},H3={swift:"swift",kotlin:"kotlin",typescript:"typescript",python:"python",java:"java"},F3={Pillars:"bg-blue/10 text-blue border-blue/30",Relationships:"bg-purple/10 text-purple border-purple/30",Principles:"bg-green/10 text-green border-green/30"},V3={iOS:"🍎",Android:"🤖",Web:"🌐"};function G3(){const{slug:t}=Yi(),{locale:i,t:r,path:l}=wt(),o=zd.find(g=>g.slug===t),u=o&&Xi(o,i,ex),[c,p]=of();if(!u)return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-4",children:[b.jsx("p",{className:"text-textSecondary",children:r.oop.notFound}),b.jsx(Ze,{to:l("/oop"),className:"text-accent hover:underline text-sm",children:r.oop.back})]});const m=u.codeExamples.map(g=>g.language),h=u.codeExamples.find(g=>g.language===c)??u.codeExamples[0];return b.jsxs("div",{className:"pt-20 max-w-3xl mx-auto space-y-8 pb-16",children:[b.jsxs(un,{children:[b.jsx("title",{children:`${u.title} · OOP · ${Xe}`}),b.jsx("meta",{name:"description",content:u.intent})]}),b.jsx(Ze,{to:l("/oop"),className:"text-textTertiary hover:text-textPrimary text-sm transition-colors inline-block",children:r.oop.back}),b.jsxs("header",{className:"space-y-3",children:[b.jsxs("div",{className:"flex items-start gap-3",children:[b.jsx("span",{className:"text-4xl mt-1",children:u.emoji}),b.jsxs("div",{children:[b.jsx("div",{className:"flex items-center gap-2 mb-1",children:b.jsx("span",{className:`text-xs px-2.5 py-0.5 rounded-full border ${F3[u.category]}`,children:i==="en"?u.category:Jv[u.category]})}),b.jsx("h1",{className:"text-3xl font-bold",children:u.title})]})]}),b.jsx("p",{className:"text-textSecondary leading-relaxed italic",children:u.intent})]}),b.jsxs("section",{className:"space-y-2",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.problem}),b.jsx("p",{className:"text-textSecondary leading-relaxed",children:u.problem})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.howItWorks}),b.jsx("ul",{className:"space-y-2",children:u.keyPoints.map((g,y)=>b.jsxs("li",{className:"flex items-start gap-3 text-textSecondary",children:[b.jsx("span",{className:"text-accent mt-0.5 shrink-0",children:"›"}),b.jsx("span",{className:"leading-relaxed",children:g})]},y))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.whenToUse}),b.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:u.whenToUse.map((g,y)=>b.jsxs("div",{className:"flex items-start gap-2 bg-cardBackground border border-cardBorder rounded-lg px-3 py-2.5",children:[b.jsx("span",{className:"text-accent shrink-0 mt-0.5",children:"✓"}),b.jsx("span",{className:"text-textSecondary text-sm leading-relaxed",children:g})]},y))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.realWorldExamples}),b.jsx("div",{className:"space-y-2",children:u.realWorldExamples.map(g=>b.jsxs("div",{className:"flex items-start gap-3 bg-cardBackground border border-cardBorder rounded-xl px-4 py-3",children:[b.jsx("span",{className:"text-lg shrink-0",children:V3[g.platform]??"💻"}),b.jsxs("div",{children:[b.jsx("span",{className:"text-xs font-semibold text-textTertiary uppercase tracking-wider",children:g.platform}),b.jsx("p",{className:"text-textSecondary text-sm mt-0.5 leading-relaxed font-mono",children:g.example})]})]},g.platform))})]}),b.jsxs("section",{className:"space-y-3",children:[b.jsx("h2",{className:"text-xl font-semibold",children:r.concept.codeExamples}),b.jsx("div",{className:"flex flex-wrap gap-2",children:m.map(g=>b.jsx("button",{onClick:()=>p(g),className:`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${c===g?"bg-accent text-white border-accent":"bg-cardBackground border-cardBorder text-textSecondary hover:border-accent hover:text-accent"}`,children:Zy[g]},g))}),b.jsxs("div",{className:"rounded-xl overflow-hidden border border-cardBorder",children:[b.jsx("div",{className:"flex items-center justify-between px-4 py-2 bg-cardBackground border-b border-cardBorder",children:b.jsx("span",{className:"text-xs text-textTertiary font-mono",children:Zy[h.language]})}),b.jsx(Ga,{language:H3[h.language],useInlineStyles:!1,customStyle:{margin:0,borderRadius:0,fontSize:"0.8rem",lineHeight:"1.6",background:"transparent",padding:"1.25rem"},codeTagProps:{style:{fontFamily:"ui-monospace, monospace"}},children:h.code})]})]})]})}function Y3(){const[t,i]=$.useState(()=>typeof document<"u"&&document.documentElement.classList.contains("dark"));return $.useEffect(()=>{document.documentElement.classList.toggle("dark",t),localStorage.setItem("theme",t?"dark":"light")},[t]),{isDark:t,toggle:()=>i(r=>!r)}}const Q3={en:"en_US",id:"id_ID"};function K3(){const{pathname:t}=Sa();return $.useEffect(()=>{window.scrollTo(0,0)},[t]),null}function X3(){const{id:t}=Yi();return b.jsx(fb,{to:`/articles/${t}`,replace:!0})}function Wy({locale:t,onToggle:i}){const{pathname:r}=Sa(),l=wb(r);return b.jsxs(kb.Provider,{value:t,children:[b.jsxs(un,{htmlAttributes:{lang:t},children:[b.jsx("meta",{property:"og:locale",content:Q3[t]}),b.jsx("link",{rel:"canonical",href:Us+r}),Sb.map(o=>b.jsx("link",{rel:"alternate",hrefLang:o,href:Us+Ld(l,o)},o)),b.jsx("link",{rel:"alternate",hrefLang:"x-default",href:Us+l})]}),b.jsx(ow,{onToggle:i}),b.jsx("main",{className:"p-4 pt-10 sm:pt-4",children:b.jsx(y1,{})}),b.jsx(cw,{})]})}function Jy(){return b.jsxs(b.Fragment,{children:[b.jsx(vt,{path:"about",element:b.jsx(Iw,{})}),b.jsx(vt,{path:"articles",element:b.jsx(lE,{})}),b.jsx(vt,{path:"articles/:id",element:b.jsx(rE,{})}),b.jsx(vt,{path:"apps/:id",element:b.jsx(mE,{})}),b.jsx(vt,{path:"dsa",element:b.jsx(gE,{})}),b.jsx(vt,{path:"dsa/:slug",element:b.jsx(N3,{})}),b.jsx(vt,{path:"patterns",element:b.jsx(M3,{})}),b.jsx(vt,{path:"patterns/:slug",element:b.jsx(I3,{})}),b.jsx(vt,{path:"oop",element:b.jsx(q3,{})}),b.jsx(vt,{path:"oop/:slug",element:b.jsx(G3,{})})]})}function $3(){const{toggle:t}=Y3();return b.jsxs(vb,{children:[b.jsx(K3,{}),b.jsx("div",{className:"min-h-screen bg-backgroundTop text-textPrimary",children:b.jsxs(v1,{children:[b.jsxs(vt,{path:"/",element:b.jsx(Wy,{locale:"en",onToggle:t}),children:[b.jsx(vt,{index:!0,element:b.jsx(Ug,{})}),Jy(),b.jsx(vt,{path:"blog",element:b.jsx(fb,{to:"/articles",replace:!0})}),b.jsx(vt,{path:"blog/:id",element:b.jsx(X3,{})})]}),b.jsxs(vt,{path:"/id",element:b.jsx(Wy,{locale:"id",onToggle:t}),children:[b.jsx(vt,{index:!0,element:b.jsx(Ug,{})}),Jy()]})]})})]})}const Wc=document.getElementById("root"),eb=b.jsx($.StrictMode,{children:b.jsx(T1,{children:b.jsx($3,{})})});Wc.hasChildNodes()?hg.hydrateRoot(Wc,eb):hg.createRoot(Wc).render(eb);
