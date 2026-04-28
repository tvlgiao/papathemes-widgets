(function(){"use strict";var nt={exports:{}};(function(a){var t=function(d){var u=Object.prototype,f=u.hasOwnProperty,T=Object.defineProperty||function(i,e,r){i[e]=r.value},h,C=typeof Symbol=="function"?Symbol:{},S=C.iterator||"@@iterator",w=C.asyncIterator||"@@asyncIterator",b=C.toStringTag||"@@toStringTag";function v(i,e,r){return Object.defineProperty(i,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),i[e]}try{v({},"")}catch{v=function(e,r,c){return e[r]=c}}function L(i,e,r,c){var n=e&&e.prototype instanceof O?e:O,g=Object.create(n.prototype),W=new F(c||[]);return T(g,"_invoke",{value:G(i,r,W)}),g}d.wrap=L;function s(i,e,r){try{return{type:"normal",arg:i.call(e,r)}}catch(c){return{type:"throw",arg:c}}}var o="suspendedStart",p="suspendedYield",l="executing",m="completed",y={};function O(){}function I(){}function E(){}var P={};v(P,S,function(){return this});var k=Object.getPrototypeOf,j=k&&k(k(K([])));j&&j!==u&&f.call(j,S)&&(P=j);var $=E.prototype=O.prototype=Object.create(P);I.prototype=E,T($,"constructor",{value:E,configurable:!0}),T(E,"constructor",{value:I,configurable:!0}),I.displayName=v(E,b,"GeneratorFunction");function U(i){["next","throw","return"].forEach(function(e){v(i,e,function(r){return this._invoke(e,r)})})}d.isGeneratorFunction=function(i){var e=typeof i=="function"&&i.constructor;return e?e===I||(e.displayName||e.name)==="GeneratorFunction":!1},d.mark=function(i){return Object.setPrototypeOf?Object.setPrototypeOf(i,E):(i.__proto__=E,v(i,b,"GeneratorFunction")),i.prototype=Object.create($),i},d.awrap=function(i){return{__await:i}};function _(i,e){function r(g,W,B,M){var H=s(i[g],i,W);if(H.type==="throw")M(H.arg);else{var tt=H.arg,Q=tt.value;return Q&&typeof Q=="object"&&f.call(Q,"__await")?e.resolve(Q.__await).then(function(D){r("next",D,B,M)},function(D){r("throw",D,B,M)}):e.resolve(Q).then(function(D){tt.value=D,B(tt)},function(D){return r("throw",D,B,M)})}}var c;function n(g,W){function B(){return new e(function(M,H){r(g,W,M,H)})}return c=c?c.then(B,B):B()}T(this,"_invoke",{value:n})}U(_.prototype),v(_.prototype,w,function(){return this}),d.AsyncIterator=_,d.async=function(i,e,r,c,n){n===void 0&&(n=Promise);var g=new _(L(i,e,r,c),n);return d.isGeneratorFunction(e)?g:g.next().then(function(W){return W.done?W.value:g.next()})};function G(i,e,r){var c=o;return function(g,W){if(c===l)throw new Error("Generator is already running");if(c===m){if(g==="throw")throw W;return wt()}for(r.method=g,r.arg=W;;){var B=r.delegate;if(B){var M=Z(B,r);if(M){if(M===y)continue;return M}}if(r.method==="next")r.sent=r._sent=r.arg;else if(r.method==="throw"){if(c===o)throw c=m,r.arg;r.dispatchException(r.arg)}else r.method==="return"&&r.abrupt("return",r.arg);c=l;var H=s(i,e,r);if(H.type==="normal"){if(c=r.done?m:p,H.arg===y)continue;return{value:H.arg,done:r.done}}else H.type==="throw"&&(c=m,r.method="throw",r.arg=H.arg)}}}function Z(i,e){var r=e.method,c=i.iterator[r];if(c===h)return e.delegate=null,r==="throw"&&i.iterator.return&&(e.method="return",e.arg=h,Z(i,e),e.method==="throw")||r!=="return"&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),y;var n=s(c,i.iterator,e.arg);if(n.type==="throw")return e.method="throw",e.arg=n.arg,e.delegate=null,y;var g=n.arg;if(!g)return e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,y;if(g.done)e[i.resultName]=g.value,e.next=i.nextLoc,e.method!=="return"&&(e.method="next",e.arg=h);else return g;return e.delegate=null,y}U($),v($,b,"Generator"),v($,S,function(){return this}),v($,"toString",function(){return"[object Generator]"});function J(i){var e={tryLoc:i[0]};1 in i&&(e.catchLoc=i[1]),2 in i&&(e.finallyLoc=i[2],e.afterLoc=i[3]),this.tryEntries.push(e)}function z(i){var e=i.completion||{};e.type="normal",delete e.arg,i.completion=e}function F(i){this.tryEntries=[{tryLoc:"root"}],i.forEach(J,this),this.reset(!0)}d.keys=function(i){var e=Object(i),r=[];for(var c in e)r.push(c);return r.reverse(),function n(){for(;r.length;){var g=r.pop();if(g in e)return n.value=g,n.done=!1,n}return n.done=!0,n}};function K(i){if(i!=null){var e=i[S];if(e)return e.call(i);if(typeof i.next=="function")return i;if(!isNaN(i.length)){var r=-1,c=function n(){for(;++r<i.length;)if(f.call(i,r))return n.value=i[r],n.done=!1,n;return n.value=h,n.done=!0,n};return c.next=c}}throw new TypeError(typeof i+" is not iterable")}d.values=K;function wt(){return{value:h,done:!0}}return F.prototype={constructor:F,reset:function(i){if(this.prev=0,this.next=0,this.sent=this._sent=h,this.done=!1,this.delegate=null,this.method="next",this.arg=h,this.tryEntries.forEach(z),!i)for(var e in this)e.charAt(0)==="t"&&f.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=h)},stop:function(){this.done=!0;var i=this.tryEntries[0],e=i.completion;if(e.type==="throw")throw e.arg;return this.rval},dispatchException:function(i){if(this.done)throw i;var e=this;function r(M,H){return g.type="throw",g.arg=i,e.next=M,H&&(e.method="next",e.arg=h),!!H}for(var c=this.tryEntries.length-1;c>=0;--c){var n=this.tryEntries[c],g=n.completion;if(n.tryLoc==="root")return r("end");if(n.tryLoc<=this.prev){var W=f.call(n,"catchLoc"),B=f.call(n,"finallyLoc");if(W&&B){if(this.prev<n.catchLoc)return r(n.catchLoc,!0);if(this.prev<n.finallyLoc)return r(n.finallyLoc)}else if(W){if(this.prev<n.catchLoc)return r(n.catchLoc,!0)}else if(B){if(this.prev<n.finallyLoc)return r(n.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(i,e){for(var r=this.tryEntries.length-1;r>=0;--r){var c=this.tryEntries[r];if(c.tryLoc<=this.prev&&f.call(c,"finallyLoc")&&this.prev<c.finallyLoc){var n=c;break}}n&&(i==="break"||i==="continue")&&n.tryLoc<=e&&e<=n.finallyLoc&&(n=null);var g=n?n.completion:{};return g.type=i,g.arg=e,n?(this.method="next",this.next=n.finallyLoc,y):this.complete(g)},complete:function(i,e){if(i.type==="throw")throw i.arg;return i.type==="break"||i.type==="continue"?this.next=i.arg:i.type==="return"?(this.rval=this.arg=i.arg,this.method="return",this.next="end"):i.type==="normal"&&e&&(this.next=e),y},finish:function(i){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===i)return this.complete(r.completion,r.afterLoc),z(r),y}},catch:function(i){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===i){var c=r.completion;if(c.type==="throw"){var n=c.arg;z(r)}return n}}throw new Error("illegal catch attempt")},delegateYield:function(i,e,r){return this.delegate={iterator:K(i),resultName:e,nextLoc:r},this.method==="next"&&(this.arg=h),y}},d}(a.exports);try{regeneratorRuntime=t}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=t:Function("r","regeneratorRuntime = r")(t)}})(nt);const x=[];for(let a=0;a<256;++a)x.push((a+256).toString(16).slice(1));function ot(a,t=0){return(x[a[t+0]]+x[a[t+1]]+x[a[t+2]]+x[a[t+3]]+"-"+x[a[t+4]]+x[a[t+5]]+"-"+x[a[t+6]]+x[a[t+7]]+"-"+x[a[t+8]]+x[a[t+9]]+"-"+x[a[t+10]]+x[a[t+11]]+x[a[t+12]]+x[a[t+13]]+x[a[t+14]]+x[a[t+15]]).toLowerCase()}let Y;const st=new Uint8Array(16);function ct(){if(!Y){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");Y=crypto.getRandomValues.bind(crypto)}return Y(st)}const et={randomUUID:typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};function dt(a,t,d){var f;if(et.randomUUID&&!a)return et.randomUUID();a=a||{};const u=a.random??((f=a.rng)==null?void 0:f.call(a))??ct();if(u.length<16)throw new Error("Random bytes length must be >= 16");return u[6]=u[6]&15|64,u[8]=u[8]&63|128,ot(u)}let N=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery;class lt{constructor(){this.loadingScripts={}}async load(t,d){this.isScriptLoading(t)&&await new Promise(u=>{this.onScriptLoaded(t,()=>u())}),!(Array.from(document.scripts).filter(u=>u.src==t).length>0)&&await new Promise(u=>{console.log("Load: ",t),this.onScriptLoaded(t,()=>u());const f=document.createElement("script");f.src=t,f.integrity=d,f.crossOrigin="anonymous",f.nonce=window.__webpack_nonce__,f.onload=()=>this.setScriptLoaded(t),document.head.appendChild(f)})}setScriptLoaded(t){this.loadingScripts[t].forEach(d=>d()),this.loadingScripts[t]=[]}isScriptLoading(t){return this.loadingScripts[t]&&this.loadingScripts[t].length>0}onScriptLoaded(t,d){this.loadingScripts[t]||(this.loadingScripts[t]=[]),this.loadingScripts[t].push(d)}}const it=globalThis.PapaThemesWidgetsScriptLoader||new lt;globalThis.PapaThemesWidgetsScriptLoader||(globalThis.PapaThemesWidgetsScriptLoader=it);async function ut(a,t){await it.load(a,t)}async function ht(){return N||(N=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery),N||(await ut("https://code.jquery.com/jquery-3.6.0.min.js","sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4="),N=globalThis.jQuery),N}function pt(a,t,d,u,f){if(!a)return;let T,h;const C=()=>{a.querySelectorAll("[data-disable-link]").forEach(s=>{s.hasAttribute("data-href")||(s.setAttribute("data-href",s.getAttribute("href")||""),s.removeAttribute("href"),s.style="pointer-events: auto !important")})},S=()=>{a.querySelectorAll("[data-disable-link]").forEach(s=>{s.hasAttribute("data-href")&&(s.setAttribute("href",s.getAttribute("data-href")),s.removeAttribute("data-href"),s.style="")})},w=()=>{!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor||!globalThis.BigCommerce.sendWidgetUpdate||(h=!0,a.dataset.editMode="1",C(),a.querySelectorAll("[data-editable-content]").forEach(s=>{if(s.classList&&s.classList.contains("_editableContentLoaded"))return;s.classList.add("_editableContentLoaded"),s.id||(s.id=dt());const o=p=>{s.getAttribute("data-editable-content").split(".").reduce((l,m,y,O)=>{if(typeof l[m]=="object")return l[m];y<O.length-1?l[m]={}:l[m]=p},d),globalThis.BigCommerce.sendWidgetUpdate(d,t)};globalThis.BigCommerce.inlineEditor.init({selector:`#${s.id}`,editMode:h,onBlur:p=>{s.innerHTML=p,o(p)},onKeyup:o,toolbarItems:["bold","italic","underline","strikethrough","link","fontsizeselect","removeformat"]})}),T||(T=new MutationObserver(s=>s.forEach(o=>{o.removedNodes&&o.removedNodes.forEach(p=>{let l=a;for(;l&&l!==p;)l=l.parentElement;l===p&&(typeof L=="function"&&L(),T.disconnect(),T=null)})})),T.observe(a.parentElement.parentElement,{childList:!0}),T.observe(a.parentElement,{childList:!0})),u&&typeof u=="function"&&u())},b=s=>{h=s.editMode,a.dataset.editMode=h?"1":"",h||S(),!(!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor)&&(a.querySelectorAll("[data-editable-content]").forEach(o=>{o.dataset.editMode=h?"1":"",h?w():(globalThis.BigCommerce.inlineEditor.remove(`#${o.id}`),o.classList.remove("_editableContentLoaded"))}),h||f&&typeof f=="function"&&f())},v=s=>{try{let o=JSON.parse(s.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:w},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:b}].forEach(p=>{if(o.action===p.action&&o.initiator===p.initiator)try{p.callback(o)}catch{}})}catch{return}},L=()=>{globalThis.BigCommerce&&globalThis.BigCommerce.inlineEditor&&a.querySelectorAll("[data-editable-content]").forEach(s=>globalThis.BigCommerce.inlineEditor.remove(`#${s.id}`)),globalThis.removeEventListener("message",v)};globalThis.addEventListener("message",v),w()}let A;const V="dinosaur__productTags";let R=!1,q="";const ft=`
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
`;function gt(){if(!A("#papathemes-widget-dinosaur-product-tags-svg-symbols").length){const a=A('<div id="papathemes-widget-dinosaur-product-tags-svg-symbols" style="display: none;"></div>').html(ft);A("body").append(a)}}function at(a,t){a.css("cursor",`url("data:image/svg+xml,${encodeURIComponent(t)}"), auto`)}function X(a){a.css("cursor","")}function mt(a){var S;const{product:t,settings:d}=a||{},u=(S=d==null?void 0:d.tax)==null?void 0:S.plp,f=()=>{var w,b,v,L,s,o;return(w=t==null?void 0:t.priceWithTax)!=null&&w.price||(b=t==null?void 0:t.priceWithoutTax)!=null&&b.price?u==="EX"?(L=(v=t==null?void 0:t.priceWithoutTax)==null?void 0:v.price)==null?void 0:L.value:(o=(s=t==null?void 0:t.priceWithTax)==null?void 0:s.price)==null?void 0:o.value:"Login for pricing"},T=()=>{var w,b,v,L,s,o,p,l,m,y,O,I,E,P,k,j,$,U,_,G;if(u==="EX")return`
                <div class="price-section price-section--withoutTax">
                    <span data-product-price-without-tax class="price price--withoutTax price--main">
                        ${(b=(w=t==null?void 0:t.priceWithoutTax)==null?void 0:w.price)==null?void 0:b.formatted}
                    </span>
                </div>
                ${(v=t==null?void 0:t.priceWithoutTax)!=null&&v.salePrice?` <div class="price-section price-section--withoutTax non-sale-price--withoutTax">
                            <span data-product-non-sale-price-without-tax class="price price--non-sale">
                                ${(s=(L=t==null?void 0:t.priceWithoutTax)==null?void 0:L.basePrice)==null?void 0:s.formatted}
                            </span>
                        </div>
                    `:""}
            `;if(u==="INC")return`
                 <div class="price-section price-section--withTax">
                    <span data-product-price-with-tax class="price price--withTax price--main">
                        ${(p=(o=t==null?void 0:t.priceWithTax)==null?void 0:o.price)==null?void 0:p.formatted}
                    </span>
                </div>
                ${(l=t==null?void 0:t.priceWithTax)!=null&&l.salePrice?` <div class="price-section price-section--withTax non-sale-price--withTax">
                            <span data-product-non-sale-price-with-tax class="price price--non-sale">
                                ${(y=(m=t==null?void 0:t.priceWithTax)==null?void 0:m.basePrice)==null?void 0:y.formatted}
                            </span>
                        </div>
                    `:""}
            `;if(u==="BOTH")return`
                <div class="price-section price-section--withoutTax">
                    <span data-product-price-without-tax class="price price--withoutTax price--main">
                        ${(I=(O=t==null?void 0:t.priceWithoutTax)==null?void 0:O.price)==null?void 0:I.formatted}
                    </span>
                    <abbr title="Excluding Tax">Ex. Tax</abbr>
                </div>
                ${(E=t==null?void 0:t.priceWithoutTax)!=null&&E.salePrice?` <div class="price-section price-section--withoutTax non-sale-price--withoutTax">
                            <span data-product-non-sale-price-without-tax class="price price--non-sale">
                                ${(k=(P=t==null?void 0:t.priceWithoutTax)==null?void 0:P.basePrice)==null?void 0:k.formatted}
                            </span>
                            <abbr title="Excluding Tax">Ex. Tax</abbr>
                        </div>
                    `:""}
                <div class="price-section price-section--withTax">
                    <span data-product-price-with-tax class="price price--withTax price--main">
                        ${($=(j=t==null?void 0:t.priceWithTax)==null?void 0:j.price)==null?void 0:$.formatted}
                    </span>
                    <abbr title="Including Tax">Inc. Tax</abbr>
                </div>
                ${(U=t==null?void 0:t.priceWithTax)!=null&&U.salePrice?` <div class="price-section price-section--withTax non-sale-price--withTax">
                            <span data-product-non-sale-price-with-tax class="price price--non-sale">
                                ${(G=(_=t==null?void 0:t.priceWithTax)==null?void 0:_.basePrice)==null?void 0:G.formatted}
                            </span>
                            <abbr title="Including Tax">Inc. Tax</abbr>
                        </div>
                    `:""}
            `},h=()=>{var w;if(((w=t==null?void 0:t.reviewSummary)==null?void 0:w.numberOfReviews)>0){const b=(t==null?void 0:t.reviewSummary.summationOfRatings)/(t==null?void 0:t.reviewSummary.numberOfReviews);let v="";for(let L=1;L<=5;L++)b>=L?v+=`
                        <span class="icon icon--ratingFull">
                            <svg>
                                <use href="#icon-star" />
                            </svg>
                        </span>`:v+=`
                        <span class="icon icon--ratingEmpty">
                            <svg>
                                <use href="#icon-star" />
                            </svg>
                        </span>`;return`<span>${v}</span>`}else return""},C=()=>{var b;return`${((b=t==null?void 0:t.productOptions)==null?void 0:b.edges.length)>0?`<a class="icon add-to-cart-button quickview" data-product-id="${t==null?void 0:t.entityId}" href="${t==null?void 0:t.addToCartUrl}">
                <svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-cart"></use></svg>
            </a>`:`<a class="icon add-to-cart-button" data-emthemesmodez-cart-item-add data-product-id="${t==null?void 0:t.entityId}" href="${t==null?void 0:t.addToCartUrl}"></a>
            <span><svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-cart"></use></svg></span>`}`};return`
        <div class="${V}__product" data-papathemes-widget-dinosaur-product-tag>
            <article class="${V}__card"
                data-event-type=""
                data-entity-id="${t==null?void 0:t.entityId}"
                data-name="${t==null?void 0:t.name}"
                data-product-category=""
                data-product-brand="${t!=null&&t.brand?t.brand.name:""}"
                data-product-price="${f()}">
                <div class="${V}__card-body">
                    <h4 class="${V}__card-title">
                        ${t==null?void 0:t.name}
                    </h4>
                    <div class="${V}__card-link">
                        <a class="icon" href="${t==null?void 0:t.path}" data-event-type="product-click">
                        <svg><use xlink:href="#papathemes-widget-dinosaur-product-tags-icon-link"></use></svg>
                        </a>
                    </div>
                    <div class="${V}__product-price">
                        ${T()}
                    </div>
                    <p class="${V}__card-text ${V}__card-text--rating" data-test-info-type="productRating">
                        ${h()}
                    </p>
                    <div class="${V}__card-action">
                        ${C()}
                    </div>
                </div>
            </article>
        </div>
    `}function rt(a,t,d){var b,v,L,s;const u=window.PapaThemesDinosaurWidgetProductTags_graphQLToken||"";t==null||t.items.forEach(async(o,p)=>{if(o!=null&&o.sku){const l=await vt(o==null?void 0:o.sku,u),m=A(`[data-sku="${o==null?void 0:o.sku}"]`).find("[data-papathemes-widget-dinosaur-product-item]");if(m.length&&l.product){const y=mt(l);m.append(y)}}});const f=a.find("[data-papathemes-widget-dinosaur-product-tag-container]"),T=((s=(L=(v=(b=t==null?void 0:t._)==null?void 0:b.pageBuilderData)==null?void 0:v.previewState)==null?void 0:L.activeChild)==null?void 0:s.attribute)||"items.0",h=a.find("[data-papathemes-widget-dinosaur-tag-icon-change]"),C=a.find("[data-papathemes-widget-dinosaur-tag-icon]"),S=`<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#ffffff" stroke="#000000" d="M14 26.4179L1.375 13.7929V1.375H13.7929L26.4179 14L14 26.4179ZM9.11688 5.75812C8.67148 5.31272 8.06739 5.0625 7.4375 5.0625C6.80761 5.0625 6.20352 5.31272 5.75812 5.75812C5.31272 6.20352 5.0625 6.80761 5.0625 7.4375C5.0625 8.06739 5.31272 8.67148 5.75812 9.11688C6.20352 9.56228 6.80761 9.8125 7.4375 9.8125C8.06739 9.8125 8.67148 9.56228 9.11688 9.11688C9.56228 8.67148 9.8125 8.06739 9.8125 7.4375C9.8125 6.80761 9.56228 6.20352 9.11688 5.75812Z" />
    </svg>`;a.find("[data-papathemes-widget-dinosaur-tag-icon-change]").on("click",o=>{a.data("editMode")&&(o.preventDefault(),R?(X(a),h.find("._tag-text").html("Set Tag Position")):(at(a,S),h.find("._tag-text").html("Close Tag Position")),h.toggleClass("_active"),R=!R)}),f.on("click",function(o){if(R&&T||R&&q){const p=this.getBoundingClientRect(),l=o.clientX,m=o.clientY;for(let P=0;P<h.length;P++){const k=h[P].getBoundingClientRect();if(l>=k.left&&l<=k.right&&m>=k.top&&m<=k.bottom)return}const y=parseInt((l-p.left)/p.width*100),O=parseInt((m-p.top)/p.height*100),I=q||T;a.find(`[data-index="${I}"]`).css({position:"absolute",left:`${y}%`,top:`${O}%`}),(()=>{const P=a.find(`[position-x="${I}.positionX.value"]`).attr("position-x"),k=a.find(`[position-y="${I}.positionY.value"]`).attr("position-y"),j=($,U)=>{$&&$.split(".").reduce((_,G,Z,J)=>{if(typeof _[G]=="object")return _[G];Z<J.length-1?_[G]={}:_[G]=U},t)};j(P,y),j(k,O),globalThis.BigCommerce.sendWidgetUpdate(t,d)})()}});const w=o=>{const p=A(o.target).closest("[data-papathemes-widget-dinosaur-tag-icon]");if(!p.length||!f.length)return;const l=p.find("[data-papathemes-widget-dinosaur-product-tag]"),m=p[0].getBoundingClientRect(),y=f[0].getBoundingClientRect(),O=l.outerHeight(),I=l.outerWidth(),E=p.outerWidth(),P=p.outerWidth();if(window.innerWidth>=550&&(m.bottom+O>y.bottom?l.css({bottom:`${P}px`,top:"auto"}):l.css({top:`${P}px`,bottom:"auto"}),m.right+I>y.right?l.css({right:`${E}px`,left:"auto"}):l.css({left:`${E}px`,right:"auto"})),window.innerWidth<550){const k=f[0].getBoundingClientRect().width,j=l[0].getBoundingClientRect().width,$=f[0].getBoundingClientRect().left,U=m.left,_=(k-j)/2+($-U);l.css({left:`${_}px`})}};h.on("mouseenter",()=>{R&&a.data("editMode")&&X(a)}),h.on("mouseleave",()=>{R&&a.data("editMode")&&at(a,S)}),C.on("click",o=>{const p=A(o.target).closest("[data-papathemes-widget-dinosaur-tag-icon]");q=p.data("index");const m=p.find("[data-papathemes-widget-dinosaur-product-tag]");R||(C.find("[data-papathemes-widget-dinosaur-product-tag]").not(m).removeClass("is-open"),m.length&&!R&&m.toggleClass("is-open")),w(o)}),C.on("mouseenter",o=>{w(o)}),C.find("[data-papathemes-widget-dinosaur-product-tag]").on("click",o=>o.stopPropagation()),a.on("click",o=>{!A(o.target).closest(C).length&&!R&&a.find("[data-papathemes-widget-dinosaur-product-tag].is-open").removeClass("is-open")})}const vt=async(a,t)=>{try{const d=await A.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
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
                `,variables:{sku:a}}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},xhrFields:{withCredentials:!0}});return{settings:d.data.site.settings,product:d.data.site.product}}catch(d){console.error("Error fetching product details:",d)}};function yt(){console.log("Product Tag Widget By PapaThemes"),(window.PapaThemesDinosaurWidgetProductTags||[]).forEach(({elementId:a,widgetId:t,data:d})=>{const u=A(`#${a}`);gt();const f=h=>{editMode=h.editMode,editMode?u.find("[data-papathemes-widget-dinosaur-tag-icon-change]").css("display","flex"):(R&&(X(u),u.find("[data-papathemes-widget-dinosaur-tag-icon-change]").trigger("click")),u.find("[data-papathemes-widget-dinosaur-tag-icon-change]").css("display","none"))},T=h=>{try{let C=JSON.parse(h.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:rt},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:f}].forEach(S=>{if(C.action===S.action&&C.initiator===S.initiator)try{S.callback(C)}catch{}})}catch{return}};globalThis.addEventListener("message",T),pt(u[0],t,d),rt(u,d,t)}),window.PapaThemesDinosaurWidgetProductTags=[]}(async function(){A=await ht();const a=()=>{window.removeEventListener("DOMContentLoaded",a),yt()};document.readyState!=="loading"?a():window.addEventListener("DOMContentLoaded",a)})()})();
