(function(){"use strict";var nt={exports:{}};(function(a){var t=function(s){var h=Object.prototype,g=h.hasOwnProperty,$=Object.defineProperty||function(i,e,r){i[e]=r.value},p,E=typeof Symbol=="function"?Symbol:{},b=E.iterator||"@@iterator",w=E.asyncIterator||"@@asyncIterator",T=E.toStringTag||"@@toStringTag";function m(i,e,r){return Object.defineProperty(i,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),i[e]}try{m({},"")}catch{m=function(e,r,d){return e[r]=d}}function L(i,e,r,d){var o=e&&e.prototype instanceof y?e:y,f=Object.create(o.prototype),B=new Z(d||[]);return $(f,"_invoke",{value:D(i,r,B)}),f}s.wrap=L;function c(i,e,r){try{return{type:"normal",arg:i.call(e,r)}}catch(d){return{type:"throw",arg:d}}}var v="suspendedStart",C="suspendedYield",n="executing",l="completed",u={};function y(){}function W(){}function H(){}var I={};m(I,b,function(){return this});var V=Object.getPrototypeOf,k=V&&V(V(K([])));k&&k!==h&&g.call(k,b)&&(I=k);var x=H.prototype=y.prototype=Object.create(I);W.prototype=H,$(x,"constructor",{value:H,configurable:!0}),$(H,"constructor",{value:W,configurable:!0}),W.displayName=m(H,T,"GeneratorFunction");function U(i){["next","throw","return"].forEach(function(e){m(i,e,function(r){return this._invoke(e,r)})})}s.isGeneratorFunction=function(i){var e=typeof i=="function"&&i.constructor;return e?e===W||(e.displayName||e.name)==="GeneratorFunction":!1},s.mark=function(i){return Object.setPrototypeOf?Object.setPrototypeOf(i,H):(i.__proto__=H,m(i,T,"GeneratorFunction")),i.prototype=Object.create(x),i},s.awrap=function(i){return{__await:i}};function M(i,e){function r(f,B,O,R){var _=c(i[f],i,B);if(_.type==="throw")R(_.arg);else{var tt=_.arg,Y=tt.value;return Y&&typeof Y=="object"&&g.call(Y,"__await")?e.resolve(Y.__await).then(function(N){r("next",N,O,R)},function(N){r("throw",N,O,R)}):e.resolve(Y).then(function(N){tt.value=N,O(tt)},function(N){return r("throw",N,O,R)})}}var d;function o(f,B){function O(){return new e(function(R,_){r(f,B,R,_)})}return d=d?d.then(O,O):O()}$(this,"_invoke",{value:o})}U(M.prototype),m(M.prototype,w,function(){return this}),s.AsyncIterator=M,s.async=function(i,e,r,d,o){o===void 0&&(o=Promise);var f=new M(L(i,e,r,d),o);return s.isGeneratorFunction(e)?f:f.next().then(function(B){return B.done?B.value:f.next()})};function D(i,e,r){var d=v;return function(f,B){if(d===n)throw new Error("Generator is already running");if(d===l){if(f==="throw")throw B;return wt()}for(r.method=f,r.arg=B;;){var O=r.delegate;if(O){var R=G(O,r);if(R){if(R===u)continue;return R}}if(r.method==="next")r.sent=r._sent=r.arg;else if(r.method==="throw"){if(d===v)throw d=l,r.arg;r.dispatchException(r.arg)}else r.method==="return"&&r.abrupt("return",r.arg);d=n;var _=c(i,e,r);if(_.type==="normal"){if(d=r.done?l:C,_.arg===u)continue;return{value:_.arg,done:r.done}}else _.type==="throw"&&(d=l,r.method="throw",r.arg=_.arg)}}}function G(i,e){var r=e.method,d=i.iterator[r];if(d===p)return e.delegate=null,r==="throw"&&i.iterator.return&&(e.method="return",e.arg=p,G(i,e),e.method==="throw")||r!=="return"&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),u;var o=c(d,i.iterator,e.arg);if(o.type==="throw")return e.method="throw",e.arg=o.arg,e.delegate=null,u;var f=o.arg;if(!f)return e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,u;if(f.done)e[i.resultName]=f.value,e.next=i.nextLoc,e.method!=="return"&&(e.method="next",e.arg=p);else return f;return e.delegate=null,u}U(x),m(x,T,"Generator"),m(x,b,function(){return this}),m(x,"toString",function(){return"[object Generator]"});function Q(i){var e={tryLoc:i[0]};1 in i&&(e.catchLoc=i[1]),2 in i&&(e.finallyLoc=i[2],e.afterLoc=i[3]),this.tryEntries.push(e)}function z(i){var e=i.completion||{};e.type="normal",delete e.arg,i.completion=e}function Z(i){this.tryEntries=[{tryLoc:"root"}],i.forEach(Q,this),this.reset(!0)}s.keys=function(i){var e=Object(i),r=[];for(var d in e)r.push(d);return r.reverse(),function o(){for(;r.length;){var f=r.pop();if(f in e)return o.value=f,o.done=!1,o}return o.done=!0,o}};function K(i){if(i!=null){var e=i[b];if(e)return e.call(i);if(typeof i.next=="function")return i;if(!isNaN(i.length)){var r=-1,d=function o(){for(;++r<i.length;)if(g.call(i,r))return o.value=i[r],o.done=!1,o;return o.value=p,o.done=!0,o};return d.next=d}}throw new TypeError(typeof i+" is not iterable")}s.values=K;function wt(){return{value:p,done:!0}}return Z.prototype={constructor:Z,reset:function(i){if(this.prev=0,this.next=0,this.sent=this._sent=p,this.done=!1,this.delegate=null,this.method="next",this.arg=p,this.tryEntries.forEach(z),!i)for(var e in this)e.charAt(0)==="t"&&g.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=p)},stop:function(){this.done=!0;var i=this.tryEntries[0],e=i.completion;if(e.type==="throw")throw e.arg;return this.rval},dispatchException:function(i){if(this.done)throw i;var e=this;function r(R,_){return f.type="throw",f.arg=i,e.next=R,_&&(e.method="next",e.arg=p),!!_}for(var d=this.tryEntries.length-1;d>=0;--d){var o=this.tryEntries[d],f=o.completion;if(o.tryLoc==="root")return r("end");if(o.tryLoc<=this.prev){var B=g.call(o,"catchLoc"),O=g.call(o,"finallyLoc");if(B&&O){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(B){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else if(O){if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(i,e){for(var r=this.tryEntries.length-1;r>=0;--r){var d=this.tryEntries[r];if(d.tryLoc<=this.prev&&g.call(d,"finallyLoc")&&this.prev<d.finallyLoc){var o=d;break}}o&&(i==="break"||i==="continue")&&o.tryLoc<=e&&e<=o.finallyLoc&&(o=null);var f=o?o.completion:{};return f.type=i,f.arg=e,o?(this.method="next",this.next=o.finallyLoc,u):this.complete(f)},complete:function(i,e){if(i.type==="throw")throw i.arg;return i.type==="break"||i.type==="continue"?this.next=i.arg:i.type==="return"?(this.rval=this.arg=i.arg,this.method="return",this.next="end"):i.type==="normal"&&e&&(this.next=e),u},finish:function(i){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===i)return this.complete(r.completion,r.afterLoc),z(r),u}},catch:function(i){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===i){var d=r.completion;if(d.type==="throw"){var o=d.arg;z(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(i,e,r){return this.delegate={iterator:K(i),resultName:e,nextLoc:r},this.method==="next"&&(this.arg=p),u}},s}(a.exports);try{regeneratorRuntime=t}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=t:Function("r","regeneratorRuntime = r")(t)}})(nt);const S=[];for(let a=0;a<256;++a)S.push((a+256).toString(16).slice(1));function ot(a,t=0){return(S[a[t+0]]+S[a[t+1]]+S[a[t+2]]+S[a[t+3]]+"-"+S[a[t+4]]+S[a[t+5]]+"-"+S[a[t+6]]+S[a[t+7]]+"-"+S[a[t+8]]+S[a[t+9]]+"-"+S[a[t+10]]+S[a[t+11]]+S[a[t+12]]+S[a[t+13]]+S[a[t+14]]+S[a[t+15]]).toLowerCase()}let J;const st=new Uint8Array(16);function ct(){if(!J){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");J=crypto.getRandomValues.bind(crypto)}return J(st)}const et={randomUUID:typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};function dt(a,t,s){var g;if(et.randomUUID&&!a)return et.randomUUID();a=a||{};const h=a.random??((g=a.rng)==null?void 0:g.call(a))??ct();if(h.length<16)throw new Error("Random bytes length must be >= 16");return h[6]=h[6]&15|64,h[8]=h[8]&63|128,ot(h)}let q=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery;class lt{constructor(){this.loadingScripts={}}async load(t,s){this.isScriptLoading(t)&&await new Promise(h=>{this.onScriptLoaded(t,()=>h())}),!(Array.from(document.scripts).filter(h=>h.src==t).length>0)&&await new Promise(h=>{console.log("Load: ",t),this.onScriptLoaded(t,()=>h());const g=document.createElement("script");g.src=t,g.integrity=s,g.crossOrigin="anonymous",g.nonce=window.__webpack_nonce__,g.onload=()=>this.setScriptLoaded(t),document.head.appendChild(g)})}setScriptLoaded(t){this.loadingScripts[t].forEach(s=>s()),this.loadingScripts[t]=[]}isScriptLoading(t){return this.loadingScripts[t]&&this.loadingScripts[t].length>0}onScriptLoaded(t,s){this.loadingScripts[t]||(this.loadingScripts[t]=[]),this.loadingScripts[t].push(s)}}const it=globalThis.PapaThemesWidgetsScriptLoader||new lt;globalThis.PapaThemesWidgetsScriptLoader||(globalThis.PapaThemesWidgetsScriptLoader=it);async function ut(a,t){await it.load(a,t)}async function ht(){return q||(q=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery),q||(await ut("https://code.jquery.com/jquery-3.6.0.min.js","sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4="),q=globalThis.jQuery),q}function pt(a,t,s,h,g){if(!a)return;let $,p;const E=()=>{a.querySelectorAll("[data-disable-link]").forEach(c=>{c.hasAttribute("data-href")||(c.setAttribute("data-href",c.getAttribute("href")||""),c.removeAttribute("href"),c.style="pointer-events: auto !important")})},b=()=>{a.querySelectorAll("[data-disable-link]").forEach(c=>{c.hasAttribute("data-href")&&(c.setAttribute("href",c.getAttribute("data-href")),c.removeAttribute("data-href"),c.style="")})},w=()=>{!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor||!globalThis.BigCommerce.sendWidgetUpdate||(p=!0,a.dataset.editMode="1",E(),a.querySelectorAll("[data-editable-content]").forEach(c=>{if(c.classList&&c.classList.contains("_editableContentLoaded"))return;c.classList.add("_editableContentLoaded"),c.id||(c.id=dt());const v=C=>{c.getAttribute("data-editable-content").split(".").reduce((n,l,u,y)=>{if(typeof n[l]=="object")return n[l];u<y.length-1?n[l]={}:n[l]=C},s),globalThis.BigCommerce.sendWidgetUpdate(s,t)};globalThis.BigCommerce.inlineEditor.init({selector:`#${c.id}`,editMode:p,onBlur:C=>{c.innerHTML=C,v(C)},onKeyup:v,toolbarItems:["bold","italic","underline","strikethrough","link","fontsizeselect","removeformat"]})}),$||($=new MutationObserver(c=>c.forEach(v=>{v.removedNodes&&v.removedNodes.forEach(C=>{let n=a;for(;n&&n!==C;)n=n.parentElement;n===C&&(typeof L=="function"&&L(),$.disconnect(),$=null)})})),$.observe(a.parentElement.parentElement,{childList:!0}),$.observe(a.parentElement,{childList:!0})),h&&typeof h=="function"&&h())},T=c=>{p=c.editMode,a.dataset.editMode=p?"1":"",p||b(),!(!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor)&&(a.querySelectorAll("[data-editable-content]").forEach(v=>{v.dataset.editMode=p?"1":"",p?w():(globalThis.BigCommerce.inlineEditor.remove(`#${v.id}`),v.classList.remove("_editableContentLoaded"))}),p||g&&typeof g=="function"&&g())},m=c=>{try{let v=JSON.parse(c.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:w},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:T}].forEach(C=>{if(v.action===C.action&&v.initiator===C.initiator)try{C.callback(v)}catch{}})}catch{return}},L=()=>{globalThis.BigCommerce&&globalThis.BigCommerce.inlineEditor&&a.querySelectorAll("[data-editable-content]").forEach(c=>globalThis.BigCommerce.inlineEditor.remove(`#${c.id}`)),globalThis.removeEventListener("message",m)};globalThis.addEventListener("message",m),w()}let j;const P="dinosaur__productTags";let A=!1,X="";const ft=`
    <svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
        <symbol id="papathemes-widget-dinosaur-product-tags-icon-tag" viewBox="0 0 28 28">
            <path d="M14 26.4179L1.375 13.7929V1.375H13.7929L26.4179 14L14 26.4179ZM9.11688 5.75812C8.67148 5.31272 8.06739 5.0625 7.4375 5.0625C6.80761 5.0625 6.20352 5.31272 5.75812 5.75812C5.31272 6.20352 5.0625 6.80761 5.0625 7.4375C5.0625 8.06739 5.31272 8.67148 5.75812 9.11688C6.20352 9.56228 6.80761 9.8125 7.4375 9.8125C8.06739 9.8125 8.67148 9.56228 9.11688 9.11688C9.56228 8.67148 9.8125 8.06739 9.8125 7.4375C9.8125 6.80761 9.56228 6.20352 9.11688 5.75812Z" />
        </symbol>
        <symbol id="papathemes-widget-dinosaur-product-tags-icon-cart" viewBox="0 0 22 24">
            <path stroke="" d="M5.58734 24H16.4127C18.1629 24 19.6268 22.6886 19.8197 20.9494L21.2802 7.80857C21.2939 7.6887 21.282 7.5673 21.2454 7.45234C21.2088 7.33739 21.1483 7.23149 21.0678 7.14162C20.9873 7.05174 20.8887 6.97992 20.7785 6.93089C20.6682 6.88186 20.5489 6.85673 20.4282 6.85714H16.1427V5.14286C16.1427 2.30657 13.8362 0 11 0C8.16382 0 5.85733 2.30657 5.85733 5.14286V6.85714H1.57177C1.45113 6.85673 1.33177 6.88186 1.22154 6.93089C1.11131 6.97992 1.01272 7.05174 0.932236 7.14162C0.851756 7.23149 0.791217 7.33739 0.754602 7.45234C0.717988 7.5673 0.706127 7.6887 0.719802 7.80857L2.17946 20.9494C2.27196 21.7884 2.67091 22.5637 3.29981 23.1267C3.92871 23.6897 4.74329 24.0006 5.58734 24ZM7.57156 5.14286C7.57156 3.252 9.10922 1.71429 11 1.71429C12.8908 1.71429 14.4285 3.252 14.4285 5.14286V6.85714H7.57156V5.14286ZM5.85733 8.57143V10.2857C5.63001 10.2857 5.412 10.376 5.25126 10.5368C5.09052 10.6975 5.00022 10.9155 5.00022 11.1429C5.00022 11.3702 5.09052 11.5882 5.25126 11.7489C5.412 11.9097 5.63001 12 5.85733 12H7.57156C7.79888 12 8.01689 11.9097 8.17763 11.7489C8.33837 11.5882 8.42867 11.3702 8.42867 11.1429C8.42867 10.9155 8.33837 10.6975 8.17763 10.5368C8.01689 10.376 7.79888 10.2857 7.57156 10.2857V8.57143H14.4285V10.2857C14.2011 10.2857 13.9831 10.376 13.8224 10.5368C13.6616 10.6975 13.5713 10.9155 13.5713 11.1429C13.5713 11.3702 13.6616 11.5882 13.8224 11.7489C13.9831 11.9097 14.2011 12 14.4285 12H16.1427C16.37 12 16.588 11.9097 16.7488 11.7489C16.9095 11.5882 16.9998 11.3702 16.9998 11.1429C16.9998 10.9155 16.9095 10.6975 16.7488 10.5368C16.588 10.376 16.37 10.2857 16.1427 10.2857V8.57143H19.4709L18.1158 20.7609C18.0697 21.1802 17.8704 21.5678 17.5561 21.8493C17.2417 22.1307 16.8346 22.2861 16.4127 22.2857H5.58734C5.16536 22.2861 4.75807 22.1307 4.44361 21.8493C4.12915 21.5679 3.92966 21.1803 3.8834 20.7609L2.52917 8.57143H5.85733Z"/>
        </symbol>
        <symbol id="papathemes-widget-dinosaur-product-tags-icon-link" viewBox="0 0 20 20">
            <path d="M12.8125 0H11.875V1.875H12.8125H16.8008L8.08594 10.5859L7.42188 11.25L8.75 12.5742L9.41406 11.9102L18.125 3.19922V7.1875V8.125H20V7.1875V0.9375V0H19.0625H12.8125ZM0.9375 1.25H0V2.1875V19.0625V20H0.9375H17.8125H18.75V19.0625V12.1875V11.25H16.875V12.1875V18.125H1.875V3.125H7.8125H8.75V1.25H7.8125H0.9375Z"/>
        </symbol>
    </svg>
`;function gt(){if(!j("#papathemes-widget-dinosaur-product-tags-svg-symbols").length){const a=j('<div id="papathemes-widget-dinosaur-product-tags-svg-symbols" style="display: none;"></div>').html(ft);j("body").append(a)}}function at(a,t){a.css("cursor",`url("data:image/svg+xml,${encodeURIComponent(t)}"), auto`)}function F(a){a.css("cursor","")}function mt(a){var b;const{product:t,settings:s}=a||{},h=(b=s==null?void 0:s.tax)==null?void 0:b.plp,g=()=>{var w,T,m,L,c,v;return(w=t==null?void 0:t.priceWithTax)!=null&&w.price||(T=t==null?void 0:t.priceWithoutTax)!=null&&T.price?h==="EX"?(L=(m=t==null?void 0:t.priceWithoutTax)==null?void 0:m.price)==null?void 0:L.value:(v=(c=t==null?void 0:t.priceWithTax)==null?void 0:c.price)==null?void 0:v.value:"Login for pricing"},$=()=>{var w,T,m,L,c,v,C,n,l,u,y,W,H,I,V,k,x,U,M,D;if(h==="EX")return`
                <div class="price-section price-section--withoutTax">
                    <span data-product-price-without-tax class="price price--withoutTax price--main">
                        ${(T=(w=t==null?void 0:t.priceWithoutTax)==null?void 0:w.price)==null?void 0:T.formatted}
                    </span>
                </div>
                ${(m=t==null?void 0:t.priceWithoutTax)!=null&&m.salePrice?` <div class="price-section price-section--withoutTax non-sale-price--withoutTax">
                            <span data-product-non-sale-price-without-tax class="price price--non-sale">
                                ${(c=(L=t==null?void 0:t.priceWithoutTax)==null?void 0:L.basePrice)==null?void 0:c.formatted}
                            </span>
                        </div>
                    `:""}
            `;if(h==="INC")return`
                 <div class="price-section price-section--withTax">
                    <span data-product-price-with-tax class="price price--withTax price--main">
                        ${(C=(v=t==null?void 0:t.priceWithTax)==null?void 0:v.price)==null?void 0:C.formatted}
                    </span>
                </div>
                ${(n=t==null?void 0:t.priceWithTax)!=null&&n.salePrice?` <div class="price-section price-section--withTax non-sale-price--withTax">
                            <span data-product-non-sale-price-with-tax class="price price--non-sale">
                                ${(u=(l=t==null?void 0:t.priceWithTax)==null?void 0:l.basePrice)==null?void 0:u.formatted}
                            </span>
                        </div>
                    `:""}
            `;if(h==="BOTH")return`
                <div class="price-section price-section--withoutTax">
                    <span data-product-price-without-tax class="price price--withoutTax price--main">
                        ${(W=(y=t==null?void 0:t.priceWithoutTax)==null?void 0:y.price)==null?void 0:W.formatted}
                    </span>
                    <abbr title="Excluding Tax">Ex. Tax</abbr>
                </div>
                ${(H=t==null?void 0:t.priceWithoutTax)!=null&&H.salePrice?` <div class="price-section price-section--withoutTax non-sale-price--withoutTax">
                            <span data-product-non-sale-price-without-tax class="price price--non-sale">
                                ${(V=(I=t==null?void 0:t.priceWithoutTax)==null?void 0:I.basePrice)==null?void 0:V.formatted}
                            </span>
                            <abbr title="Excluding Tax">Ex. Tax</abbr>
                        </div>
                    `:""}
                <div class="price-section price-section--withTax">
                    <span data-product-price-with-tax class="price price--withTax price--main">
                        ${(x=(k=t==null?void 0:t.priceWithTax)==null?void 0:k.price)==null?void 0:x.formatted}
                    </span>
                    <abbr title="Including Tax">Inc. Tax</abbr>
                </div>
                ${(U=t==null?void 0:t.priceWithTax)!=null&&U.salePrice?` <div class="price-section price-section--withTax non-sale-price--withTax">
                            <span data-product-non-sale-price-with-tax class="price price--non-sale">
                                ${(D=(M=t==null?void 0:t.priceWithTax)==null?void 0:M.basePrice)==null?void 0:D.formatted}
                            </span>
                            <abbr title="Including Tax">Inc. Tax</abbr>
                        </div>
                    `:""}
            `},p=()=>{var w;if(((w=t==null?void 0:t.reviewSummary)==null?void 0:w.numberOfReviews)>0){const T=(t==null?void 0:t.reviewSummary.summationOfRatings)/(t==null?void 0:t.reviewSummary.numberOfReviews);let m="";for(let L=1;L<=5;L++)T>=L?m+=`
                        <span class="icon icon--ratingFull">
                            <svg>
                                <use href="#icon-star" />
                            </svg>
                        </span>`:m+=`
                        <span class="icon icon--ratingEmpty">
                            <svg>
                                <use href="#icon-star" />
                            </svg>
                        </span>`;return`<span>${m}</span>`}else return""},E=()=>{var T;return`${((T=t==null?void 0:t.productOptions)==null?void 0:T.edges.length)>0?`<a class="icon add-to-cart-button quickview" data-product-id="${t==null?void 0:t.entityId}" href="${t==null?void 0:t.addToCartUrl}">
                <svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-cart"></use></svg>
            </a>`:`<a class="icon add-to-cart-button" data-emthemesmodez-cart-item-add data-product-id="${t==null?void 0:t.entityId}" href="${t==null?void 0:t.addToCartUrl}"></a>
            <span><svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-cart"></use></svg></span>`}`};return`
        <div class="${P}__product" data-papathemes-widget-dinosaur-product-tag>
            <article class="${P}__card"
                data-event-type=""
                data-entity-id="${t==null?void 0:t.entityId}"
                data-name="${t==null?void 0:t.name}"
                data-product-category=""
                data-product-brand="${t!=null&&t.brand?t.brand.name:""}"
                data-product-price="${g()}">
                <div class="${P}__card-body">
                    <h4 class="${P}__card-title">
                        ${t==null?void 0:t.name}
                    </h4>
                    <div class="${P}__card-link">
                        <a class="icon" href="${t==null?void 0:t.path}" data-event-type="product-click">
                        <svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-link"></use></svg>
                        </a>
                    </div>
                    <div class="${P}__product-price">
                        ${$()}
                    </div>
                    <p class="${P}__card-text ${P}__card-text--rating" data-test-info-type="productRating">
                        ${p()}
                    </p>
                    <div class="${P}__card-action">
                        ${E()}
                    </div>
                </div>
            </article>
        </div>
    `}function rt(a,t,s){var L,c,v,C;const $=window.PapaThemesDinosaurWidgetProductTags_graphQLToken||"";t==null||t.items.forEach(async(n,l)=>{if(n!=null&&n.sku){const u=await vt(n==null?void 0:n.sku,$),y=j(`[data-sku="${n==null?void 0:n.sku}"]`).find("[data-papathemes-widget-dinosaur-product-item]");if(y.length&&u.product){const W=mt(u);y.append(W)}}if((n==null?void 0:n.icon)==="image"){const u=`papathemes-widget-dinosaur-product-tags-wave-image-${l}`;j(`[data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon]`).css({animation:""}),j(`#dynamic-keyframes-${l}`).remove();const y=`
                @keyframes ${u} {
                    0% {
                        width: 0;
                        height: 0;
                        opacity: 1;
                    }
                    100% {
                        width: ${(n==null?void 0:n.iconImageWidth.value)*80/26}px;
                        height: ${(n==null?void 0:n.iconImageHeight.value)*80/26}px;
                        opacity: 0;
                    }
                }
                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon]::before,
                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon]::after,
                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon] .wave-three {
                    animation: ${u} 3s linear infinite !important;
                }

                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon]::before {
                    animation-delay: 0s !important;
                }
                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon]::after {
                    animation-delay: 1s !important;
                }
                .${P}-${s} [data-index="items.${l}"][data-papathemes-widget-dinosaur-tag-icon] .wave-three {
                    animation-delay: 2s !important;
                }
            `;j("<style>").prop("type","text/css").attr("id",`dynamic-keyframes-${l}`).html(y).appendTo("head")}});const p=a.find("[data-papathemes-widget-dinosaur-product-tag-container]"),E=((C=(v=(c=(L=t==null?void 0:t._)==null?void 0:L.pageBuilderData)==null?void 0:c.previewState)==null?void 0:v.activeChild)==null?void 0:C.attribute)||"items.0",b=a.find("[data-papathemes-widget-dinosaur-tag-icon-change]"),w=a.find("[data-papathemes-widget-dinosaur-tag-icon]"),T=`<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#ffffff" stroke="#000000" d="M14 26.4179L1.375 13.7929V1.375H13.7929L26.4179 14L14 26.4179ZM9.11688 5.75812C8.67148 5.31272 8.06739 5.0625 7.4375 5.0625C6.80761 5.0625 6.20352 5.31272 5.75812 5.75812C5.31272 6.20352 5.0625 6.80761 5.0625 7.4375C5.0625 8.06739 5.31272 8.67148 5.75812 9.11688C6.20352 9.56228 6.80761 9.8125 7.4375 9.8125C8.06739 9.8125 8.67148 9.56228 9.11688 9.11688C9.56228 8.67148 9.8125 8.06739 9.8125 7.4375C9.8125 6.80761 9.56228 6.20352 9.11688 5.75812Z" />
    </svg>`;a.find("[data-papathemes-widget-dinosaur-tag-icon-change]").on("click",n=>{a.data("editMode")&&(n.preventDefault(),A?(F(a),b.find("._tag-text").html("Set Tag Position")):(at(a,T),b.find("._tag-text").html("Close Tag Position")),b.toggleClass("_active"),A=!A)}),p.on("click",function(n){if(A&&E||A&&X){const l=this.getBoundingClientRect(),u=n.clientX,y=n.clientY;for(let k=0;k<b.length;k++){const x=b[k].getBoundingClientRect();if(u>=x.left&&u<=x.right&&y>=x.top&&y<=x.bottom)return}const W=parseInt((u-l.left)/l.width*100),H=parseInt((y-l.top)/l.height*100),I=X||E;a.find(`[data-index="${I}"]`).css({position:"absolute",left:`${W}%`,top:`${H}%`}),(()=>{const k=a.find(`[position-x="${I}.positionX.value"]`).attr("position-x"),x=a.find(`[position-y="${I}.positionY.value"]`).attr("position-y"),U=(M,D)=>{M&&M.split(".").reduce((G,Q,z,Z)=>{if(typeof G[Q]=="object")return G[Q];z<Z.length-1?G[Q]={}:G[Q]=D},t)};U(k,W),U(x,H),globalThis.BigCommerce.sendWidgetUpdate(t,s)})()}});const m=n=>{const l=j(n.target).closest("[data-papathemes-widget-dinosaur-tag-icon]"),u=l.find("[data-papathemes-widget-dinosaur-product-tag]"),y=l[0].getBoundingClientRect(),W=p[0].getBoundingClientRect(),H=u.outerHeight(),I=u.outerWidth(),V=l.outerWidth(),k=l.outerWidth();if(window.innerWidth>=550&&(y.bottom+H>W.bottom?u.css({bottom:`${k}px`,top:"auto"}):u.css({top:`${k}px`,bottom:"auto"}),y.right+I>W.right?u.css({right:`${V}px`,left:"auto"}):u.css({left:`${V}px`,right:"auto"})),window.innerWidth<550){const x=p[0].getBoundingClientRect().width,U=u[0].getBoundingClientRect().width,M=p[0].getBoundingClientRect().left,D=y.left,G=(x-U)/2+(M-D);u.css({left:`${G}px`})}};b.on("mouseenter",()=>{A&&a.data("editMode")&&F(a)}),b.on("mouseleave",()=>{A&&a.data("editMode")&&at(a,T)}),w.on("click",n=>{const l=j(n.target).closest("[data-papathemes-widget-dinosaur-tag-icon]");X=l.data("index");const y=l.find("[data-papathemes-widget-dinosaur-product-tag]");A||(w.find("[data-papathemes-widget-dinosaur-product-tag]").not(y).removeClass("is-open"),y.length&&!A&&y.toggleClass("is-open")),m(n)}),w.on("mouseenter",n=>{m(n)}),w.find("[data-papathemes-widget-dinosaur-product-tag]").on("click",n=>n.stopPropagation()),a.on("click",n=>{!j(n.target).closest(w).length&&!A&&a.find("[data-papathemes-widget-dinosaur-product-tag].is-open").removeClass("is-open")})}const vt=async(a,t)=>{try{const s=await j.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
                query {
                    site {
                        settings {
                            storeName
                            tax {
                                plp
                            }
                            inventory {
                                defaultOutOfStockMessage
                            }
                            storefront {
                                catalog {
                                    productComparisonsEnabled
                                }
                            }
                        }
                        product(sku: "${a}") {
                            brand {
                                name
                            }
                            name
                            entityId
                            addToCartUrl
                            path
                            sku
                            showCartAction
                            minPurchaseQuantity
                            maxPurchaseQuantity
                            plainTextDescription(characterLimit: 1000)
                            inventory {
                                isInStock
                            }
                            availabilityV2 {
                                status
                            }
                            priceWithTax: prices(includeTax: true)  {
                                price {
                                    currencyCode
                                    value
                                    formatted
                                }
                                salePrice {
                                    currencyCode
                                    value
                                    formatted
                                }
                                basePrice {
                                    currencyCode
                                    value
                                    formatted
                                }
                            }
                            priceWithoutTax: prices(includeTax: false)  {
                                price {
                                    currencyCode
                                    value
                                    formatted
                                }
                                salePrice {
                                    currencyCode
                                    value
                                    formatted
                                }
                                basePrice {
                                    currencyCode
                                    value
                                    formatted
                                }
                            }
                            reviewSummary {
                                summationOfRatings
                                numberOfReviews
                            }
                            defaultImage {
                                url80wide: url(width: 80)
                                url160wide: url(width: 160)
                                url320wide: url(width: 320)
                                url640wide: url(width: 640)
                                url960wide: url(width: 960)
                                url1280wide: url(width: 1280)
                                url1920wide: url(width: 1920)
                            }
                            productOptions {
                                edges {
                                    node {
                                        entityId
                                    }
                                }
                            }
                        }
                    }
                }
                `,variables:{sku:a}}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},xhrFields:{withCredentials:!0}});return{settings:s.data.site.settings,product:s.data.site.product}}catch(s){console.error("Error fetching product details:",s)}};function yt(){console.log("Product Tag Widget By PapaThemes"),(window.PapaThemesDinosaurWidgetProductTags||[]).forEach(({elementId:a,widgetId:t,data:s})=>{const h=j(`#${a}`);gt();const g=p=>{editMode=p.editMode,editMode?h.find("[data-papathemes-widget-dinosaur-tag-icon-change]").css("display","flex"):(A&&(F(h),h.find("[data-papathemes-widget-dinosaur-tag-icon-change]").trigger("click")),h.find("[data-papathemes-widget-dinosaur-tag-icon-change]").css("display","none"))},$=p=>{try{let E=JSON.parse(p.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:rt},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:g}].forEach(b=>{if(E.action===b.action&&E.initiator===b.initiator)try{b.callback(E)}catch{}})}catch{return}};globalThis.addEventListener("message",$),pt(h[0],t,s),rt(h,s,t)}),window.PapaThemesDinosaurWidgetProductTags=[]}(async function(){j=await ht();const a=()=>{window.removeEventListener("DOMContentLoaded",a),yt()};document.readyState!=="loading"?a():window.addEventListener("DOMContentLoaded",a)})()})();
