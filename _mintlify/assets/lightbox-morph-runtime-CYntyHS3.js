import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{ta as t}from"./initial-vendor-CI7UDyFv.js";import{a as n,b as r,c as i,d as a,f as o,g as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,t as _,u as v,x as y}from"./image-zoom-DGn1Xgsu.js";import{a as b,l as x,t as S,u as C}from"./is-firefox-Br-HL3Sb.js";var w=e(t(),1),T=0,E=!1,D=!1;function O(){D=!0}function k(e){e.cancelable&&e.preventDefault()}function A(e){e.touches.length>0||(D=!1,T===0&&M())}function j(){E||(E=!0,D=!1,document.addEventListener(`touchstart`,O,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,k,{capture:!0,passive:!1}),document.addEventListener(`touchend`,A,{capture:!0,passive:!0}),document.addEventListener(`touchcancel`,A,{capture:!0,passive:!0}))}function M(){E&&(E=!1,document.removeEventListener(`touchstart`,O,{capture:!0}),document.removeEventListener(`touchmove`,k,{capture:!0}),document.removeEventListener(`touchend`,A,{capture:!0}),document.removeEventListener(`touchcancel`,A,{capture:!0}))}function N(){if(typeof document>`u`)return()=>{};T+=1,j();let e=!1;return()=>{e||(e=!0,--T,T===0&&!D&&M())}}var P=e=>Number(e.toFixed(4)),F=(e,t,n)=>e+(t-e)*n;function I(e){let[t=0,n=t,r=t,i=n]=e.trim().split(/\s+/).map(e=>Number.parseFloat(e)).filter(e=>Number.isFinite(e)&&e>=0);return[t,n,r,i]}function L(e,t){return t>0?e/t:0}function ee(e,t,n,r){let{w0:i,h0:a,w:o,h:s,w1:c,h1:l}=r,u=Math.min(i,a),d=Math.min(c,l),f=Math.min(o,s),p=o>0?o:1,m=s>0?s:1,h=e.map((e,r)=>F(L(e,u),L(t[r],d),n)*f),g=h.map(e=>P(e*c/p)),_=h.map(e=>P(e*l/m));return`${g.map(e=>`${e}px`).join(` `)} / ${_.map(e=>`${e}px`).join(` `)}`}var R=`data-ramka-vt-composited`,z=`data-ramka-vt-composited-css`,B={group:`ramka-vt-cm-group`,radius:`ramka-vt-cm-radius`,old:`ramka-vt-cm-old`,new:`ramka-vt-cm-new`},V=null,H=null,U=null;function W(){if(V)for(;V.cssRules.length>0;)V.deleteRule(V.cssRules.length-1)}function G(){typeof document<`u`&&s()&&(H!=null&&(clearTimeout(H),H=null),V?W():(V=new CSSStyleSheet,document.adoptedStyleSheets=[...document.adoptedStyleSheets,V]))}function te(){V&&V.cssRules.length!==0&&(H!=null&&clearTimeout(H),H=setTimeout(()=>{H=null,document.documentElement.hasAttribute(z)||document.documentElement.hasAttribute(b.viewTransition)||W()},1500))}function ne(e){if(s()){V||G();for(let t of e)V.insertRule(t,V.cssRules.length)}else U?.release(),U=c(e.join(`
`),`data-ramka-vt-composited-css`)}var K=`inset: 0 auto auto 0 !important;`,q=`::view-transition-group(${l})`,re=`::view-transition-old(${l})`,ie=`::view-transition-new(${l})`;function ae(){return typeof window<`u`&&window.__RAMKA_VT_COMPOSITED__!==!1}function oe(){return typeof window<`u`&&`GestureEvent`in window}function J(e,t,n,r){let i=n===`borderRadius`?`border-radius`:`transform`;return`@keyframes ${e} {
${t.map((e,a)=>{let o=r&&(a===0||a===t.length-1)?` ${r}`:``;return`${(e.offset*100).toFixed(3)}% { ${i}: ${String(e[n])};${o} }`}).join(`
`)}
}`}function se(){d(`data-ramka-vt-composited-style`,()=>`
:root[${R}]${q} {
  animation: none !important;
  transform-origin: 0 0 !important;
}
:root[${R}]:not([${b.crossfade}])${re},
:root[${R}]:not([${b.crossfade}])${ie} {
  width: auto !important;
  height: auto !important;
  ${K}
  transform-origin: 0 0 !important;
  animation: none !important;
}
`)}function ce(){let e=`
  animation-duration: var(${r.vtDuration}, ${_.default.duration}ms) !important;
  animation-timing-function: linear !important;
  animation-delay: 0s !important;
  animation-fill-mode: both !important;`;d(`data-ramka-vt-composited-css-static`,()=>`
:root[${z}]${q} {
  transform-origin: 0 0 !important;
  animation-name: ${B.group}, ${B.radius} !important;${e}
}
:root[${z}]:not([${b.crossfade}])${re} {
  ${K}
  transform-origin: 0 0 !important;
  animation-name: ${B.old} !important;${e}
}
:root[${z}]:not([${b.crossfade}])${ie} {
  ${K}
  transform-origin: 0 0 !important;
  animation-name: ${B.new} !important;${e}
}
`)}var Y=.001;function le(e){if(typeof e!=`string`)return null;let t=e.trim(),n=/^matrix\(([^)]+)\)$/.exec(t);if(n){let e=n[1].split(`,`).map(e=>Number.parseFloat(e));if(e.length!==6||e.some(e=>!Number.isFinite(e)))return null;let[t,r,i,a,o,s]=e;return Math.abs(r)>Y||Math.abs(i)>Y||t<=0||a<=0?null:{sx:t,sy:a,tx:o,ty:s}}if(n=/^matrix3d\(([^)]+)\)$/.exec(t),n){let e=n[1].split(`,`).map(e=>Number.parseFloat(e));return e.length!==16||e.some(e=>!Number.isFinite(e))||[e[1],e[2],e[3],e[4],e[6],e[7],e[8],e[9],e[11],e[14]].some(e=>Math.abs(e)>Y)||Math.abs(e[10]-1)>Y||Math.abs(e[15]-1)>Y||e[0]<=0||e[5]<=0?null:{sx:e[0],sy:e[5],tx:e[12],ty:e[13]}}return null}function X(e){if(typeof e!=`string`)return null;let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:null}var Z=1.5;function ue(e,t,n,r){if(!r.isConnected||Math.abs(e.sx-1)>Y||Math.abs(e.sy-1)>Y)return null;let i;try{i=r.getBoundingClientRect()}catch{return null}return!(i.width>0&&i.height>0)||Math.abs(i.width-t)>Z||Math.abs(i.height-n)>Z||Math.abs(i.left-e.tx)<=Z&&Math.abs(i.top-e.ty)<=Z?null:{sx:1,sy:1,tx:i.left,ty:i.top}}var Q=e=>Number(e.toFixed(4));function de(e,t,n){ae()&&e.ready&&e.ready.then(()=>fe(e,t,n??null)).catch(()=>{})}function fe(e,t,n){let r=document.documentElement,i=r.hasAttribute(b.crossfade);if(typeof document.getAnimations!=`function`)return;let a=document.getAnimations().filter(e=>e.effect?.pseudoElement===q).find(e=>(e.animationName??``).startsWith(`-ua-view-transition-group-anim`));if(!a||!a.effect)return;let o=a.effect,s=[];try{s=o.getKeyframes()}catch{s=[]}let c=s.find(e=>(e.computedOffset??e.offset??0)===0);if(!c)return;let l=le(c.transform),u=X(c.width),d=X(c.height);if(!l||u==null||d==null)return;let f=o.getComputedTiming(),p=typeof f.duration==`number`?f.duration:NaN;if(!Number.isFinite(p)||p<=0)return;let{duration:m,ease:g}=h(),_=a.currentTime,v=typeof _==`number`&&Number.isFinite(_)?Math.max(0,Math.min(_,p)):0,y=s.find(e=>(e.computedOffset??e.offset)===1),x=y?le(y.transform):null,C=y?X(y.width):null,w=y?X(y.height):null;if(!x||C==null||w==null){a.pause(),a.currentTime=p;let e=getComputedStyle(r,q);if(x=le(e.transform),C=X(e.width),w=X(e.height),!x||C==null||w==null){a.currentTime=0,a.play();return}}if(n&&oe()){let e=r.getAttribute(b.viewTransition);e===`opening`?l=ue(l,u,d,n)??l:e===`closing`&&(x=ue(x,C,w,n)??x)}let T=getComputedStyle(r,q),E=T.transformOrigin.split(` `).map(e=>Number.parseFloat(e)),D=Number.parseFloat(T.width),O=Number.parseFloat(T.height),k=Number.isFinite(E[0])&&Number.isFinite(D)&&D>0?E[0]/D:.5,A=Number.isFinite(E[1])&&Number.isFinite(O)&&O>0?E[1]/O:.5;a.cancel();let j=oe();j||(se(),r.setAttribute(R,``));let M=I(t?.from??``),N=I(t?.to??``),P=[...M,...N].some(e=>e>0),F=Math.min(120,Math.max(24,Math.round(m/8))),L=[],V=[],H=[],U=[],W=(e,t,n)=>e+(t-e)*n,G=l,K=x,ae=e=>{let t=W(u,C,e),n=W(d,w,e),r=W(G.sx,K.sx,e),i=W(G.sy,K.sy,e),a=W(G.tx,K.tx,e),o=W(G.ty,K.ty,e),s=t*r,c=n*i,l=a+k*t*(1-r),f=o+A*n*(1-i),p=null;P&&(p=ee(M,N,e,{w0:u,h0:d,w:t,h:n,w1:C,h1:w}));let m=(e,r)=>{let i=Math.max(t/e,n/r),a=(t-i*e)/2*C/t,o=(n-i*r)/2*w/n;return`translate(${Q(a)}px, ${Q(o)}px) scale(${Q(i*C/t)}, ${Q(i*w/n)})`};return{group:`translate(${Q(l)}px, ${Q(f)}px) scale(${Q(s/C)}, ${Q(c/w)})`,radius:p,old:m(u,d),new:m(C,w)}};for(let e=0;e<=F;e++){let t=e/F,n=ae(g(t));L.push({offset:t,transform:n.group}),P&&V.push({offset:t,borderRadius:n.radius}),i||(H.push({offset:t,transform:n.old}),U.push({offset:t,transform:n.new}))}let Y=e=>({duration:m,easing:`linear`,fill:`both`,pseudoElement:e}),Z=[];if(j){ce();let e=[J(B.group,L,`transform`),J(B.radius,P?V:[],`borderRadius`)];i||e.push(J(B.old,H,`transform`,`width: ${Q(u)}px; height: ${Q(d)}px;`),J(B.new,U,`transform`,`width: ${Q(C)}px; height: ${Q(w)}px;`)),ne(e),r.setAttribute(z,``)}else{try{Z.push(r.animate(L,Y(q))),P&&Z.push(r.animate(V,Y(q))),i||(Z.push(r.animate(H,Y(re))),Z.push(r.animate(U,Y(ie))))}catch{for(let e of Z)e.cancel();r.removeAttribute(R),a.currentTime=0,a.play();return}let e=document.timeline?.currentTime,t=S()&&typeof e==`number`;for(let n of Z)t?n.startTime=e-v:v>0&&(n.currentTime=v)}e.finished.finally(()=>{for(let e of Z)e.cancel();r.removeAttribute(R),r.removeAttribute(z),te()})}function pe(e){let t=e.trim();return t!==``&&t.toLowerCase()!==`none`}function me(e){let t=e.style;if(t&&pe(t.getPropertyValue(`view-transition-name`)))return!0;let n=e.styleSheet;if(n&&he(n))return!0;let r=e.cssRules;if(r){for(let e of Array.from(r))if(me(e))return!0}return!1}function he(e){let t;try{t=e.cssRules}catch{return!1}for(let e of Array.from(t))if(me(e))return!0;return!1}function ge(e){for(let t of e)if(he(t))return!0;return!1}var $=null;function _e(e){return`${e.styleSheets.length}/${e.adoptedStyleSheets?.length??0}`}function ve(e=document){if(e.querySelector(`[style*="view-transition-name"]`))return!0;let t=_e(e);if($&&$.key===t)return $.result;let n=ge(Array.from(e.styleSheets))||ge(e.adoptedStyleSheets??[]);return $={key:t,result:n},n}function ye(e){return document.startViewTransition(e)}var be=8,xe=1e3;function Se(){let e=typeof window<`u`?window.visualViewport:null;return{innerW:window.innerWidth,innerH:window.innerHeight,vvH:e?.height??null,scrollX:Math.round(window.scrollX),scrollY:Math.round(window.scrollY)}}function Ce(e){return`${e.innerW}x${e.innerH}|vv:${e.vvH??`n`}|s:${e.scrollX},${e.scrollY}`}function we(e){return e.vvH==null||Math.abs(e.innerH-e.vvH)<=1}function Te(){return typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent)?Promise.resolve():new Promise(e=>{let t=performance.now(),n=Ce(Se()),r=0,i=()=>{let a=Se(),o=Ce(a),s=we(a),c=performance.now()-t;o===n&&s?r+=1:(n=o,r=0),r>=be||c>=xe&&s||c>=xe*1.5?e():requestAnimationFrame(i)};requestAnimationFrame(i)})}function Ee(){return typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent)?!1:v()}function De(e,t=200){if(!e)return Promise.resolve();let n=e.tagName===`IMG`?e:e.querySelector(`img`);return!n||!(`decode`in n)||n.complete&&n.naturalWidth>0?Promise.resolve():new Promise(e=>{let r=!1,i=()=>{r||(r=!0,e())};n.decode().then(i,i),setTimeout(i,t)})}function Oe(e){if(!e)return null;let t=e.tagName===`IMG`?e:e.querySelector(`img`);return!t||!(`decode`in t)||t.complete&&t.naturalWidth>0?null:t}function ke(e){if(!e)return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}function Ae(e,t){return e===`both`?!0:t===`opening`?e===`open`:e===`close`}function je(e){let t=[],n=``,r=0;for(let i of e)i===`(`?r+=1:i===`)`&&(r=Math.max(0,r-1)),/\s/.test(i)&&r===0?(n&&t.push(n),n=``):n+=i;return n&&t.push(n),t}var Me=1e9;function Ne(e,t,n){let r=e.trim().toLowerCase();if(!r)return 0;if(/infinity/i.test(r))return Me;if(r.endsWith(`%`)){let e=Number.parseFloat(r);return Number.isFinite(e)?Math.max(0,n*e/100):Me}let i=Number.parseFloat(r);if(!Number.isFinite(i))return Me;if(r.endsWith(`rem`)){let e=Number.parseFloat(getComputedStyle(document.documentElement).fontSize)||16;return Math.max(0,i*e)}if(r.endsWith(`em`)){let e=Number.parseFloat(getComputedStyle(t).fontSize)||16;return Math.max(0,i*e)}return Math.max(0,i)}function Pe(e){return Math.round(e*100)/100}function Fe(e){let t=getComputedStyle(e).borderRadius.trim();if(!t)return`0px`;let{width:n,height:r}=e.getBoundingClientRect();if(!(n>0&&r>0))return`0px`;let i=je(t.split(`/`)[0].trim());if(i.length===0)return`0px`;let[a,o=a,s=a,c=o]=i,[l,u,d,f]=[a,o,s,c].map(t=>Ne(t,e,n)),p=Math.min(1,n/(l+u),n/(f+d),r/(u+d),r/(l+f)),[m,h,g,_]=[l,u,d,f].map(e=>Pe(e*p)),v;return v=_===h?g===m?h===m?[m]:[m,h]:[m,h,g]:[m,h,g,_],v.map(e=>`${e}px`).join(` `)}function Ie(e,t){e.setAttribute(b.viewTransitionPreset,f(t)?t:`default`)}function Le(e,t,n){e.style.getPropertyValue(t)!==n&&e.style.setProperty(t,n)}var Re=.5,ze=1;function Be(e){let t=e.offsetWidth,n=e.offsetHeight;if(!(t>0&&n>0))return{horizontal:!1,vertical:!1};let r=document.documentElement.clientWidth,i=document.documentElement.clientHeight;return{horizontal:t>=r-Re,vertical:n>=i-Re}}function Ve(e){if(!S())return null;let t=Be(e);if(!t.horizontal&&!t.vertical)return null;let n=e.closest(`[${x.slide}]`)??e,r=n.style.paddingLeft,i=n.style.paddingRight,a=n.style.paddingTop,o=n.style.paddingBottom,s=getComputedStyle(n),c=ze;return t.horizontal&&(n.style.paddingLeft=`${(parseFloat(s.paddingLeft)||0)+c}px`,n.style.paddingRight=`${(parseFloat(s.paddingRight)||0)+c}px`),t.vertical&&(n.style.paddingTop=`${(parseFloat(s.paddingTop)||0)+c}px`,n.style.paddingBottom=`${(parseFloat(s.paddingBottom)||0)+c}px`),e.offsetWidth,()=>{n.style.paddingLeft=r,n.style.paddingRight=i,n.style.paddingTop=a,n.style.paddingBottom=o}}var He=0;function Ue(e,t,n){let i=ve();e.setAttribute(b.viewTransition,t),Ie(e,n.preset),n.useCrossfade&&e.setAttribute(b.crossfade,``),i&&e.setAttribute(b.viewTransitionIsolate,``),G();let a=(t===`opening`?n.fromRadius:n.toRadius)??`0px`,o=(t===`opening`?n.toRadius:n.fromRadius)??`0px`;return Le(e,r.morphRadiusTrigger,a),Le(e,r.morphRadiusItem,o),++He}function We(e){e.style.setProperty(`view-transition-name`,l,`important`)}function Ge(e){e.style.removeProperty(`view-transition-name`)}function Ke(e,t){t===He&&(e.removeAttribute(b.viewTransition),e.removeAttribute(b.crossfade),e.removeAttribute(b.viewTransitionPreset),e.removeAttribute(b.viewTransitionIsolate))}function qe(e){let t=async()=>{let{decodeMaxWait:t,onBeforeOpenRef:r,beforeOpenAbortRef:s,triggerElementsRef:c,triggerMorphElementsRef:l,activeItemElementRef:d,itemMorphElementsRef:f,openingTriggerIndexRef:h,openingTriggerElementRef:_,closeGenRef:v,commitPrepare:y,commitReveal:b,commitAbortPrepare:x}=e(),S=document.documentElement,C=v.current,T=N(),E=new AbortController;s.current=E;let D=h.current,O=_.current??c.current.get(D)??void 0,k=O?u(O,l.current):null,A=Ae(O?.dataset.crossfade,`opening`),j=k?Fe(k):null;(0,w.flushSync)(y);let M=!1;if(t>0){let n=d.current,r=n?i(n,f.current):null;if(Oe(r)&&(await De(r,t),M=!0,e().closeGenRef.current!==C)){s.current===E&&(s.current=null),T();return}}let P=r.current;if(P){let t=d.current,n=g(t,f.current,e().destinationMorphElementRef.current);try{await P({destination:n,signal:E.signal}),M=!0}catch{s.current===E&&(s.current=null),e().closeGenRef.current===C&&(0,w.flushSync)(x),T();return}if(s.current===E&&(s.current=null),e().closeGenRef.current!==C){T();return}if(E.signal.aborted){(0,w.flushSync)(x),T();return}}else s.current===E&&(s.current=null);if(Ee()&&(await Te(),M=!0,e().closeGenRef.current!==C)){(0,w.flushSync)(x),T();return}if(p()&&(await n(M?1:2),e().closeGenRef.current!==C)){T();return}let F=d.current,I=g(F,f.current,e().destinationMorphElementRef.current),L=!!k&&ke(I),ee=L?Fe(I):null,R=Ue(S,`opening`,{useCrossfade:!L||A,fromRadius:L?j:null,toRadius:ee,preset:e().transitionPreset});L&&We(k);let z=null,B=ye(()=>{L&&Ge(k),(0,w.flushSync)(b);let t=d.current;if(L){let n=g(t,f.current,e().destinationMorphElementRef.current);n&&(We(n),z=Ve(n))}t&&t.setAttribute(`data-skip-fade`,``)});L&&de(B,{from:j,to:ee},k),B.finished.finally(()=>{if(T(),z?.(),z=null,e().closeGenRef.current!==C)return;let t=e(),n=t.activeItemElementRef.current,r=g(n,t.itemMorphElementsRef.current,t.destinationMorphElementRef.current);r&&Ge(r),Ke(S,R);let i=a(t.scrollTriggerIntoView,`onOpenComplete`);if(i){let e=o(t.activeIndexRef.current,t.morphTo,t.openingTriggerIndexRef.current,t.triggerElementsRef.current);m(t.triggerElementsRef.current.get(e),i)}t.onOpenComplete()})},r=()=>{let t=e().closeGenRef.current,n=N();p()?requestAnimationFrame(()=>{e().closeGenRef.current===t?s(t,n):n()}):s(t,n)},s=(t,n)=>{let{morphTo:r,scrollTriggerIntoView:i,triggerElementsRef:s,triggerMorphElementsRef:c,activeItemElementRef:l,itemMorphElementsRef:d,destinationMorphElementRef:f,openingTriggerIndexRef:p,activeIndexRef:h,commitClose:_}=e(),v=document.documentElement,y=l.current,b=g(y,d.current,f.current),x=o(h.current,r,p.current,s.current),C=s.current.get(x),T=C?u(C,c.current):null,E=!!T&&!!b,D=!E||Ae(C?.dataset.crossfade,`closing`),O=E?Fe(b):null,k=E?Fe(T):null,A=Ue(v,`closing`,{useCrossfade:D,fromRadius:O,toRadius:k,preset:e().transitionPreset});if(S()){let t=e().activeZoomRef.current;t&&t.getZoom()>1&&t.reset(!0)}let j=null;E&&(j=Ve(b),We(b));let M=ye(()=>{j?.(),j=null,E&&Ge(b),(0,w.flushSync)(_);let e=a(i,`onClose`);e&&m(C,e),E&&We(T)});E&&de(M,{from:O,to:k},T),M.finished.finally(()=>{n(),j?.(),j=null,E&&Ge(T),Ke(v,A),e().closeGenRef.current===t&&e().onCloseComplete(C)})};return{open:t,close:r}}var Je=`data-ramka-lightbox-vt-styles`;function Ye(){let e=b.viewTransition,t=b.viewTransitionIsolate,n=b.crossfade,i=C.slides,a=r,o=_.default,s=`::view-transition-group(${l})`,c=`::view-transition-old(${l})`,u=`::view-transition-new(${l})`,d=`var(${a.vtDuration}, ${o.duration}ms)`,f=`var(${a.vtEasing}, ${o.cssEasing})`,p=`var(${a.vtCrossfadeCloseEasing}, ${o.cssCrossfadeCloseEasing})`,m=`var(${a.vtRootEasing}, ${o.cssRootEasing})`,h=`calc(${d} * 0.48)`;return`
/* Isolate the lightbox morph from the rest of the page. startViewTransition
   captures the WHOLE document, so any consumer element carrying its own
   view-transition-name would be lifted into a separate group and painted on
   the VT layer over the backdrop. Neutralize every name while the morph runs;
   the morph target re-declares its name inline with !important, which
   outranks this author-!important rule on specificity.

   Armed via its own attribute \u2014 NOT ${e} \u2014 and only when the page actually
   declares foreign names (see vt-name-isolation.ts). Flipping a root
   attribute that a universal descendant rule keys on invalidates style for
   the entire document \u2014 at 20k elements that's a ~120ms restyle at capture
   and another ~60ms at teardown, in every engine. Pages with no names to
   neutralize (the overwhelmingly common case) skip that bill entirely. */
:root[${t}] * {
  view-transition-name: none !important;
}

${Object.entries(_).map(([e,t])=>`
:root[${b.viewTransitionPreset}="${e}"]::view-transition {
  ${a.vtDuration}: ${t.duration}ms;
  ${a.vtEasing}: ${t.cssEasing};
  ${a.vtCrossfadeCloseEasing}: ${t.cssCrossfadeCloseEasing};
  ${a.vtRootEasing}: ${t.cssRootEasing};
}`).join(`
`)}

/* Hard-cut snapshot opacities and the radius from/to derivation, by phase
   (see the hard-cut rules below and applyMorphState for the rationale).
   Published on the ::view-transition pseudo instead of inline on <html> \u2014
   see the preset-timing comment above. Under crossfade the opacity vars are
   inert anyway (the crossfade rules override the consuming 'opacity'
   declarations with 'revert !important'), so they can be keyed on the phase
   attribute alone. The trigger/item radius pair is inline on <html> (per
   morph, deduplicated); the pseudo inherits from the root element, so the
   var() references resolve. */
:root[${e}]::view-transition {
  ${a.morphOldOpacity}: 1;
}

:root[${e}="opening"]::view-transition {
  ${a.morphNewOpacity}: 1;
  ${a.morphBorderRadiusFrom}: var(${a.morphRadiusTrigger}, 0px);
  ${a.morphBorderRadiusTo}: var(${a.morphRadiusItem}, 0px);
}

:root[${e}="closing"]::view-transition {
  ${a.morphNewOpacity}: 0;
  ${a.morphBorderRadiusFrom}: var(${a.morphRadiusItem}, 0px);
  ${a.morphBorderRadiusTo}: var(${a.morphRadiusTrigger}, 0px);
}

/* The morph-target hide rule (opacity zero plus its during-VT transition
   kill) is NOT in this sheet: it must exist before any morph runs \u2014 a page
   that server-renders an open lightbox has a morph target but no transition
   yet \u2014 so Lightbox.Trigger delivers it eagerly. See morph-target-hide.ts. */

@media (prefers-reduced-motion: no-preference) {
  /* Root snapshot cross-fade \u2014 the page-behind transition. Kept as a SINGLE
     root group: WebKit rasterizes each named group on the CPU. Lightbox
     chrome (thumbnails, zoom controls) fades with this snapshot \u2014 never as
     its own fullscreen named group. */
  :root[${e}]::view-transition-old(root),
  :root[${e}]::view-transition-new(root) {
    animation-duration: ${d};
    animation-timing-function: ${m};
  }

  /* Shape morph is CSS-only: JS writes the from/to radius vars; the group
     owns clipping for the whole transition. The 'from' radius is the cascade
     base (not only a keyframe) so frame 0 can't flash the 0px fallback. */
  @keyframes ramka-morph-border-radius {
    to {
      border-radius: var(${a.morphBorderRadiusTo}, 0px);
    }
  }

  ${s} {
    overflow: hidden;
    border-radius: var(${a.morphBorderRadiusFrom}, 0px);
    animation-name: -ua-view-transition-group-anim-${l}, ramka-morph-border-radius;
    animation-duration: ${d};
    animation-timing-function: ${f};
    animation-fill-mode: both;
    z-index: 2;
  }

  /* Hard-cut default (Trigger omits crossfade). Cover keeps same-image crops
     coherent; kill the UA dissolve and drive opacity from library vars. */
  ${c},
  ${u} {
    object-fit: cover;
    width: 100%;
    height: 100%;
    animation: none !important;
    mix-blend-mode: normal;
  }

  ${c} {
    opacity: var(${a.morphOldOpacity}, 1);
  }

  ${u} {
    opacity: var(${a.morphNewOpacity}, 0);
  }

  /* Dissolve path (Trigger crossfade): restore the UA fade, plus-lighter
     blend, fill so circular triggers don't balloon under cover. Re-timed to
     the preset vars so the dissolve runs on the morph's clock (the UA
     default would end at 250ms, mid-morph). Open uses the morph ease-out so
     the destination appears promptly while the group grows; close uses a
     modest ease-out (not the morph curve \u2014 that flashes a stretched trigger
     in the first frames, and a strong ease-in holds the item too long).
     Both phases share one complementary 1\u21920 / 0\u21921 pair on a shorter window
     so the outgoing snapshot is gone before the size settle (a face or +N
     overlay must not ghost until t=1). Do not delay one snapshot relative
     to the other \u2014 that leaves a window where opacities no longer sum to 1.

     Fill-mode both: the UA fades run with fill none, so a finished fade
     snaps the old snapshot back to its base opacity of 1 \u2014 and the
     composited group replacement can outlive the fades by a frame (its
     animations attach one style flush later), which painted a fully-opaque
     trigger snapshot blended over the item for that frame. Holding the end
     state closes the gap. */
  :root[${n}]${c},
  :root[${n}]${u} {
    object-fit: fill;
    mix-blend-mode: plus-lighter;
    animation: revert !important;
    animation-duration: ${h} !important;
    animation-timing-function: ${f} !important;
    animation-fill-mode: both !important;
    opacity: revert;
  }

  :root[${e}="closing"][${n}]${c},
  :root[${e}="closing"][${n}]${u} {
    animation-timing-function: ${p} !important;
  }
}

/* Thumb-jump slides crossfade \u2014 the element-scoped view transition started by
   ThumbnailStrip's selectViewTransition. Tunable via the select-vt vars. */
[${i}]::view-transition-group(root) {
  animation-duration: var(${y.selectVtDuration}, 0.4s);
  animation-timing-function: var(${y.selectVtEasing}, cubic-bezier(0.22, 1, 0.36, 1));
}

[${i}]::view-transition-old(root),
[${i}]::view-transition-new(root) {
  mix-blend-mode: normal;
  height: 100%;
  overflow: clip;
}
`}function Xe(){d(Je,Ye,!0)}export{qe as createViewTransitionMorph,Xe as ensureVtStructuralStyles};