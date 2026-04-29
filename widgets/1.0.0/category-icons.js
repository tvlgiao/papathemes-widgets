(function(){"use strict";var ne={exports:{}};(function(n){var r=function(d){var f=Object.prototype,o=f.hasOwnProperty,m=Object.defineProperty||function(a,t,i){a[t]=i.value},g,v=typeof Symbol=="function"?Symbol:{},_=v.iterator||"@@iterator",j=v.asyncIterator||"@@asyncIterator",U=v.toStringTag||"@@toStringTag";function b(a,t,i){return Object.defineProperty(a,t,{value:i,enumerable:!0,configurable:!0,writable:!0}),a[t]}try{b({},"")}catch{b=function(t,i,h){return t[i]=h}}function x(a,t,i,h){var s=t&&t.prototype instanceof N?t:N,u=Object.create(s.prototype),C=new W(h||[]);return m(u,"_invoke",{value:L(a,i,C)}),u}d.wrap=x;function c(a,t,i){try{return{type:"normal",arg:a.call(t,i)}}catch(h){return{type:"throw",arg:h}}}var l="suspendedStart",w="suspendedYield",k="executing",B="completed",O={};function N(){}function Q(){}function q(){}var z={};b(z,_,function(){return this});var e=Object.getPrototypeOf,$=e&&e(e(G([])));$&&$!==f&&o.call($,_)&&(z=$);var p=q.prototype=N.prototype=Object.create(z);Q.prototype=q,m(p,"constructor",{value:q,configurable:!0}),m(q,"constructor",{value:Q,configurable:!0}),Q.displayName=b(q,U,"GeneratorFunction");function T(a){["next","throw","return"].forEach(function(t){b(a,t,function(i){return this._invoke(t,i)})})}d.isGeneratorFunction=function(a){var t=typeof a=="function"&&a.constructor;return t?t===Q||(t.displayName||t.name)==="GeneratorFunction":!1},d.mark=function(a){return Object.setPrototypeOf?Object.setPrototypeOf(a,q):(a.__proto__=q,b(a,U,"GeneratorFunction")),a.prototype=Object.create(p),a},d.awrap=function(a){return{__await:a}};function S(a,t){function i(u,C,E,I){var y=c(a[u],a,C);if(y.type==="throw")I(y.arg);else{var V=y.arg,Y=V.value;return Y&&typeof Y=="object"&&o.call(Y,"__await")?t.resolve(Y.__await).then(function(D){i("next",D,E,I)},function(D){i("throw",D,E,I)}):t.resolve(Y).then(function(D){V.value=D,E(V)},function(D){return i("throw",D,E,I)})}}var h;function s(u,C){function E(){return new t(function(I,y){i(u,C,I,y)})}return h=h?h.then(E,E):E()}m(this,"_invoke",{value:s})}T(S.prototype),b(S.prototype,j,function(){return this}),d.AsyncIterator=S,d.async=function(a,t,i,h,s){s===void 0&&(s=Promise);var u=new S(x(a,t,i,h),s);return d.isGeneratorFunction(t)?u:u.next().then(function(C){return C.done?C.value:u.next()})};function L(a,t,i){var h=l;return function(u,C){if(h===k)throw new Error("Generator is already running");if(h===B){if(u==="throw")throw C;return H()}for(i.method=u,i.arg=C;;){var E=i.delegate;if(E){var I=A(E,i);if(I){if(I===O)continue;return I}}if(i.method==="next")i.sent=i._sent=i.arg;else if(i.method==="throw"){if(h===l)throw h=B,i.arg;i.dispatchException(i.arg)}else i.method==="return"&&i.abrupt("return",i.arg);h=k;var y=c(a,t,i);if(y.type==="normal"){if(h=i.done?B:w,y.arg===O)continue;return{value:y.arg,done:i.done}}else y.type==="throw"&&(h=B,i.method="throw",i.arg=y.arg)}}}function A(a,t){var i=t.method,h=a.iterator[i];if(h===g)return t.delegate=null,i==="throw"&&a.iterator.return&&(t.method="return",t.arg=g,A(a,t),t.method==="throw")||i!=="return"&&(t.method="throw",t.arg=new TypeError("The iterator does not provide a '"+i+"' method")),O;var s=c(h,a.iterator,t.arg);if(s.type==="throw")return t.method="throw",t.arg=s.arg,t.delegate=null,O;var u=s.arg;if(!u)return t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,O;if(u.done)t[a.resultName]=u.value,t.next=a.nextLoc,t.method!=="return"&&(t.method="next",t.arg=g);else return u;return t.delegate=null,O}T(p),b(p,U,"Generator"),b(p,_,function(){return this}),b(p,"toString",function(){return"[object Generator]"});function M(a){var t={tryLoc:a[0]};1 in a&&(t.catchLoc=a[1]),2 in a&&(t.finallyLoc=a[2],t.afterLoc=a[3]),this.tryEntries.push(t)}function R(a){var t=a.completion||{};t.type="normal",delete t.arg,a.completion=t}function W(a){this.tryEntries=[{tryLoc:"root"}],a.forEach(M,this),this.reset(!0)}d.keys=function(a){var t=Object(a),i=[];for(var h in t)i.push(h);return i.reverse(),function s(){for(;i.length;){var u=i.pop();if(u in t)return s.value=u,s.done=!1,s}return s.done=!0,s}};function G(a){if(a!=null){var t=a[_];if(t)return t.call(a);if(typeof a.next=="function")return a;if(!isNaN(a.length)){var i=-1,h=function s(){for(;++i<a.length;)if(o.call(a,i))return s.value=a[i],s.done=!1,s;return s.value=g,s.done=!0,s};return h.next=h}}throw new TypeError(typeof a+" is not iterable")}d.values=G;function H(){return{value:g,done:!0}}return W.prototype={constructor:W,reset:function(a){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(R),!a)for(var t in this)t.charAt(0)==="t"&&o.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=g)},stop:function(){this.done=!0;var a=this.tryEntries[0],t=a.completion;if(t.type==="throw")throw t.arg;return this.rval},dispatchException:function(a){if(this.done)throw a;var t=this;function i(I,y){return u.type="throw",u.arg=a,t.next=I,y&&(t.method="next",t.arg=g),!!y}for(var h=this.tryEntries.length-1;h>=0;--h){var s=this.tryEntries[h],u=s.completion;if(s.tryLoc==="root")return i("end");if(s.tryLoc<=this.prev){var C=o.call(s,"catchLoc"),E=o.call(s,"finallyLoc");if(C&&E){if(this.prev<s.catchLoc)return i(s.catchLoc,!0);if(this.prev<s.finallyLoc)return i(s.finallyLoc)}else if(C){if(this.prev<s.catchLoc)return i(s.catchLoc,!0)}else if(E){if(this.prev<s.finallyLoc)return i(s.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(a,t){for(var i=this.tryEntries.length-1;i>=0;--i){var h=this.tryEntries[i];if(h.tryLoc<=this.prev&&o.call(h,"finallyLoc")&&this.prev<h.finallyLoc){var s=h;break}}s&&(a==="break"||a==="continue")&&s.tryLoc<=t&&t<=s.finallyLoc&&(s=null);var u=s?s.completion:{};return u.type=a,u.arg=t,s?(this.method="next",this.next=s.finallyLoc,O):this.complete(u)},complete:function(a,t){if(a.type==="throw")throw a.arg;return a.type==="break"||a.type==="continue"?this.next=a.arg:a.type==="return"?(this.rval=this.arg=a.arg,this.method="return",this.next="end"):a.type==="normal"&&t&&(this.next=t),O},finish:function(a){for(var t=this.tryEntries.length-1;t>=0;--t){var i=this.tryEntries[t];if(i.finallyLoc===a)return this.complete(i.completion,i.afterLoc),R(i),O}},catch:function(a){for(var t=this.tryEntries.length-1;t>=0;--t){var i=this.tryEntries[t];if(i.tryLoc===a){var h=i.completion;if(h.type==="throw"){var s=h.arg;R(i)}return s}}throw new Error("illegal catch attempt")},delegateYield:function(a,t,i){return this.delegate={iterator:G(a),resultName:t,nextLoc:i},this.method==="next"&&(this.arg=g),O}},d}(n.exports);try{regeneratorRuntime=r}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=r:Function("r","regeneratorRuntime = r")(r)}})(ne);const P=[];for(let n=0;n<256;++n)P.push((n+256).toString(16).slice(1));function re(n,r=0){return(P[n[r+0]]+P[n[r+1]]+P[n[r+2]]+P[n[r+3]]+"-"+P[n[r+4]]+P[n[r+5]]+"-"+P[n[r+6]]+P[n[r+7]]+"-"+P[n[r+8]]+P[n[r+9]]+"-"+P[n[r+10]]+P[n[r+11]]+P[n[r+12]]+P[n[r+13]]+P[n[r+14]]+P[n[r+15]]).toLowerCase()}let K;const se=new Uint8Array(16);function oe(){if(!K){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");K=crypto.getRandomValues.bind(crypto)}return K(se)}const ee={randomUUID:typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};function le(n,r,d){var o;if(ee.randomUUID&&!n)return ee.randomUUID();n=n||{};const f=n.random??((o=n.rng)==null?void 0:o.call(n))??oe();if(f.length<16)throw new Error("Random bytes length must be >= 16");return f[6]=f[6]&15|64,f[8]=f[8]&63|128,re(f)}let J=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery;class ce{constructor(){this.loadingScripts={}}async load(r,d){this.isScriptLoading(r)&&await new Promise(f=>{this.onScriptLoaded(r,()=>f())}),!(Array.from(document.scripts).filter(f=>f.src==r).length>0)&&await new Promise(f=>{console.log("Load: ",r),this.onScriptLoaded(r,()=>f());const o=document.createElement("script");o.src=r,o.integrity=d,o.crossOrigin="anonymous",o.nonce=window.__webpack_nonce__,o.onload=()=>this.setScriptLoaded(r),document.head.appendChild(o)})}setScriptLoaded(r){this.loadingScripts[r].forEach(d=>d()),this.loadingScripts[r]=[]}isScriptLoading(r){return this.loadingScripts[r]&&this.loadingScripts[r].length>0}onScriptLoaded(r,d){this.loadingScripts[r]||(this.loadingScripts[r]=[]),this.loadingScripts[r].push(d)}}const te=globalThis.PapaThemesWidgetsScriptLoader||new ce;globalThis.PapaThemesWidgetsScriptLoader||(globalThis.PapaThemesWidgetsScriptLoader=te);async function he(n,r){await te.load(n,r)}async function fe(){return J||(J=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery),J||(await he("https://code.jquery.com/jquery-3.6.0.min.js","sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4="),J=globalThis.jQuery),J}function de(n,r,d,f,o){if(!n)return;let m,g;const v=()=>{n.querySelectorAll("[data-disable-link]").forEach(c=>{c.hasAttribute("data-href")||(c.setAttribute("data-href",c.getAttribute("href")||""),c.removeAttribute("href"),c.style="pointer-events: auto !important")})},_=()=>{n.querySelectorAll("[data-disable-link]").forEach(c=>{c.hasAttribute("data-href")&&(c.setAttribute("href",c.getAttribute("data-href")),c.removeAttribute("data-href"),c.style="")})},j=()=>{!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor||!globalThis.BigCommerce.sendWidgetUpdate||(g=!0,n.dataset.editMode="1",v(),n.querySelectorAll("[data-editable-content]").forEach(c=>{if(c.classList&&c.classList.contains("_editableContentLoaded"))return;c.classList.add("_editableContentLoaded"),c.id||(c.id=le());const l=w=>{c.getAttribute("data-editable-content").split(".").reduce((k,B,O,N)=>{if(typeof k[B]=="object")return k[B];O<N.length-1?k[B]={}:k[B]=w},d),globalThis.BigCommerce.sendWidgetUpdate(d,r)};globalThis.BigCommerce.inlineEditor.init({selector:`#${c.id}`,editMode:g,onBlur:w=>{c.innerHTML=w,l(w)},onKeyup:l,toolbarItems:["bold","italic","underline","strikethrough","link","fontsizeselect","removeformat"]})}),m||(m=new MutationObserver(c=>c.forEach(l=>{l.removedNodes&&l.removedNodes.forEach(w=>{let k=n;for(;k&&k!==w;)k=k.parentElement;k===w&&(typeof x=="function"&&x(),m.disconnect(),m=null)})})),m.observe(n.parentElement.parentElement,{childList:!0}),m.observe(n.parentElement,{childList:!0})),f&&typeof f=="function"&&f())},U=c=>{g=c.editMode,n.dataset.editMode=g?"1":"",g||_(),!(!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor)&&(n.querySelectorAll("[data-editable-content]").forEach(l=>{l.dataset.editMode=g?"1":"",g?j():(globalThis.BigCommerce.inlineEditor.remove(`#${l.id}`),l.classList.remove("_editableContentLoaded"))}),g||o&&typeof o=="function"&&o())},b=c=>{try{let l=JSON.parse(c.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:j},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:U}].forEach(w=>{if(l.action===w.action&&l.initiator===w.initiator)try{w.callback(l)}catch{}})}catch{return}},x=()=>{globalThis.BigCommerce&&globalThis.BigCommerce.inlineEditor&&n.querySelectorAll("[data-editable-content]").forEach(c=>globalThis.BigCommerce.inlineEditor.remove(`#${c.id}`)),globalThis.removeEventListener("message",b)};globalThis.addEventListener("message",b),j()}let F;const Z="papathemes__categoryIconsWidget";async function ge(n,r){try{let d=function(g){for(const v of g){if(v.path===n){m=v.entityId;return}v.children&&d(v.children)}};const o=(await F.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
                query {
                    site {
                        categoryTree {
                            name
                            path
                            entityId
                            children {
                                hasChildren
                                name
                                path
                                entityId
                            }
                        }
                    }
                }`}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},xhrFields:{withCredentials:!0}})).data.site.categoryTree;let m=null;if(d(o),m)return m}catch(d){console.error("Error fetching category id details:",d)}}const ue=async(n,r,d,f)=>{var o,m;try{const g=await F.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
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
                        category(entityId: ${n}) {
                            products(first: ${(f==null?void 0:f.value)>0?f==null?void 0:f.value:10}, sortBy: ${r}) {
                                edges {
                                    node {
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
                        }
                    }
                }
                `}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},xhrFields:{withCredentials:!0}});return{settings:g.data.site.settings,products:(m=(o=g.data.site.category)==null?void 0:o.products)==null?void 0:m.edges.map(({node:v})=>v)}}catch(g){console.error("Error fetching product details:",g)}},me=(n,r,d)=>{var z;const{products:f=[],settings:o}=n||{},{useCommonClass:m=!0,price:g="show",brand:v="hide",productImage:_="show",productName:j="show",productRating:U="hide",sku:b="show",quickview:x={},button:c={}}=d||{},l=m?"":`${Z}__`,w=((z=o==null?void 0:o.tax)==null?void 0:z.plp)||"",k=e=>{var S;const{priceWithTax:$,priceWithoutTax:p}=e||{},T=w==="EX"?p:$;return((S=T==null?void 0:T.price)==null?void 0:S.value)||"Login for pricing"},B=e=>{var T,S,L,A,M,R,W,G,H,a,t,i,h,s,u,C;let $="";const p=(E,I,y,V)=>`
            <div class="price-section ${y?"price-section--withTax":"price-section--withoutTax"}">
                <span class="price ${y?"price--withTax":"price--withoutTax"} price--main" ${y?"data-product-price-with-tax":"data-product-price-without-tax"}>
                    ${E}
                </span>
                ${V?`<abbr title="${y?"Including Tax":"Excluding Tax"}">${y?"Inc. Tax":"Ex. Tax"}</abbr>`:""}
            </div>
            ${I?`
                <div class="price-section ${y?"price-section--withTax":"price-section--withoutTax"} non-sale-price--${y?"withTax":"withoutTax"}">
                    <span class="price price--non-sale" ${y?"data-product-non-sale-price-with-tax":"data-product-non-sale-price-without-tax"}>
                        ${I}
                    </span>
                    ${V?`<abbr title="${y?"Including Tax":"Excluding Tax"}">${y?"Inc. Tax":"Ex. Tax"}</abbr>`:""}
                </div>
            `:""}
        `;return w==="EX"?$=p((S=(T=e==null?void 0:e.priceWithoutTax)==null?void 0:T.price)==null?void 0:S.formatted,(A=(L=e==null?void 0:e.priceWithoutTax)==null?void 0:L.basePrice)==null?void 0:A.formatted,!1,!1):w==="INC"?$=p((R=(M=e==null?void 0:e.priceWithTax)==null?void 0:M.price)==null?void 0:R.formatted,(G=(W=e==null?void 0:e.priceWithTax)==null?void 0:W.basePrice)==null?void 0:G.formatted,!0,!1):w==="BOTH"&&($=`
                ${p((a=(H=e==null?void 0:e.priceWithoutTax)==null?void 0:H.price)==null?void 0:a.formatted,(i=(t=e==null?void 0:e.priceWithoutTax)==null?void 0:t.basePrice)==null?void 0:i.formatted,!1,!0)}
                ${p((s=(h=e==null?void 0:e.priceWithTax)==null?void 0:h.price)==null?void 0:s.formatted,(C=(u=e==null?void 0:e.priceWithTax)==null?void 0:u.basePrice)==null?void 0:C.formatted,!0,!0)}
            `),$},O=e=>{const $=e==null?void 0:e.reviewSummary;if(($==null?void 0:$.numberOfReviews)>0){const p=$.summationOfRatings/$.numberOfReviews;let T="";const S=L=>`
                <span class="icon ${L?"icon--ratingFull":"icon--ratingEmpty"}">
                    <svg>
                        <use href="#icon-star" />
                    </svg>
                </span>
            `;for(let L=1;L<=5;L++)T+=S(p>=L);return`<span class="rating--small">${T}</span>`}return""},N=e=>{var W,G,H;const $=((W=e==null?void 0:e.priceWithTax)==null?void 0:W.salePrice)||((G=e==null?void 0:e.priceWithoutTax)==null?void 0:G.salePrice),p=(H=e==null?void 0:e.inventory)==null?void 0:H.isInStock,T=_==="show",S=c.position==="below_image"&&c.visibility==="show",L=x.position==="below_image"&&x.visibility==="show",A=()=>{var a,t,i,h,s,u,C,E,I;return`
            <a href="${e==null?void 0:e.path}" data-event-type="product-click">
                <div class="${l}card-img-container">
                    <img 
                        ${(a=e==null?void 0:e.defaultImage)!=null&&a.url320wide?`src="${(t=e==null?void 0:e.defaultImage)==null?void 0:t.url320wide}" srcset="
                                ${(i=e==null?void 0:e.defaultImage)==null?void 0:i.url80wide} 80w,
                                ${(h=e==null?void 0:e.defaultImage)==null?void 0:h.url160wide} 160w,
                                ${(s=e==null?void 0:e.defaultImage)==null?void 0:s.url320wide} 320w,
                                ${(u=e==null?void 0:e.defaultImage)==null?void 0:u.url640wide} 640w,
                                ${(C=e==null?void 0:e.defaultImage)==null?void 0:C.url960wide} 960w,
                                ${(E=e==null?void 0:e.defaultImage)==null?void 0:E.url1280wide} 1280w,
                                ${(I=e==null?void 0:e.defaultImage)==null?void 0:I.url1920wide}"`:`src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3C/svg%3E" data-src="https://via.placeholder.com/320x320" data-sizes="auto"`}
                        alt="${e==null?void 0:e.name}"
                        class="${l}card-image lazyload"
                        loading="lazy">
                </div>
            </a>
        `},M=()=>{var a,t,i;return`
            <div class="${l}card-buttons _card-buttons-main">
                ${e!=null&&e.showCartAction?`<div class="${l}_qty">
                            ${((a=e==null?void 0:e.productOptions)==null?void 0:a.edges.length)>0?`<a href="${e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button quickview-alt" data-product-id="${e.entityId}">${c.chooseOptionsLabel}</a>`:((t=e==null?void 0:e.availabilityV2)==null?void 0:t.status)==="Preorder"?`<a href="${e==null?void 0:e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button">${c.chooseOptionsLabel}</a>`:e!=null&&e.addToCartUrl&&p?`<a href="${e==null?void 0:e.addToCartUrl}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button" data-papathemes-cart-item-add data-emthemesmodez-cart-item-add data-chiara-cart-item-add>${c.addToCartLabel}</a>`:""}
                            ${p?"":`
                                <a href="${e.path}" data-event-type="product-click" class="button button--small card-figcaption-button _outstock" data-product-id="${e==null?void 0:e.entityId}">
                                    ${(i=o==null?void 0:o.inventory)==null?void 0:i.defaultOutOfStockMessage}
                                </a>`}
                        </div>`:""}
            </div>
        `},R=()=>{var a,t,i;return`
            <div class="${l}card-buttons ${l}card-buttons--alt _card-buttons-quickview">
                <a class="button button--small card-figcaption-button quickview" data-event-type="product-click" data-product-id="${e==null?void 0:e.entityId}">${x.label}</a>
                ${(t=(a=o==null?void 0:o.storefront)==null?void 0:a.catalog)!=null&&t.productComparisonsEnabled?`
                    <button type="button" class="button button--small card-figcaption-button card-figcaption-button--compare"
                        data-compare-id="${e==null?void 0:e.entityId}"
                        data-compare-image="${((i=e==null?void 0:e.defaultImage)==null?void 0:i.url160wide)||""}"
                        data-compare-title="${e==null?void 0:e.name}">
                        Compare
                    </button>`:""}
            </div>
        `};return`
            <figure class="${l}card-figure">
                ${p?"":`
                    <div class="sale-flag-side sale-flag-side--outstock">
                        <span class="sale-text">${o.inventory.defaultOutOfStockMessage}</span>
                    </div>`}
                ${$?`
                    <div class="sale-flag-sash">
                        <span class="sale-text">On Sale</span>
                    </div>`:""}
                ${T?A():""}
                <figcaption class="${l}card-figcaption">
                    <div class="${l}card-figcaption-body">
                        ${S?M():""}
                        ${L?R():""}
                    </div>
                </figcaption>
            </figure>
        `},Q=e=>{var A;const $=()=>`
            <h4 class="${l}card-title">
                <a href="${e==null?void 0:e.path}" data-event-type="product-click">${e==null?void 0:e.name}</a>
            </h4>
        `,p=()=>`
            <p class="${l}card-text ${l}card-text--sku" data-test-info-type="sku">
                ${e==null?void 0:e.sku}
            </p>
        `,T=()=>{var M;return`
            <p class="${l}card-text ${l}card-text--brand">
                ${(M=e==null?void 0:e.brand)==null?void 0:M.name}
            </p>
        `},S=()=>`
            <p class="${l}card-text ${l}card-text--rating">
                ${O(e)}
            </p>
        `,L=()=>`
            <div class="${l}card-text ${l}card-text--price">
                ${B(e)}
            </div>
        `;return`
            <div class="${l}card-body">
                ${j==="show"?$():""}
                ${b==="show"&&(e!=null&&e.sku)?p():""}
                ${v==="show"&&((A=e==null?void 0:e.brand)!=null&&A.name)?T():""}
                ${U==="show"?S():""}
                ${g==="show"?L():""}
            </div>
        `},q=e=>{const $=()=>{var T,S,L,A,M;return`
            <div class="${l}card-buttons _card-buttons-main">
                ${((T=e==null?void 0:e.productOptions)==null?void 0:T.edges.length)>0?`<a href="${e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button quickview-alt" data-product-id="${e.entityId}">${c.chooseOptionsLabel}</a>`:((S=e==null?void 0:e.availabilityV2)==null?void 0:S.status)==="Preorder"?`<a href="${e==null?void 0:e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button">${c.chooseOptionsLabel}</a>`:e!=null&&e.addToCartUrl&&((L=e==null?void 0:e.inventory)!=null&&L.isInStock)?`<a href="${e==null?void 0:e.addToCartUrl}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button" data-papathemes-cart-item-add data-emthemesmodez-cart-item-add data-chiara-cart-item-add>${c.addToCartLabel}</a>`:""}
                ${(A=e==null?void 0:e.inventory)!=null&&A.isInStock?"":`
                    <a href="${e.path}" data-event-type="product-click" class="button button--small card-figcaption-button _outstock" data-product-id="${e==null?void 0:e.entityId}">
                        ${(M=o==null?void 0:o.inventory)==null?void 0:M.defaultOutOfStockMessage}
                    </a>`}
            </div>
        `},p=()=>{var T,S,L;return`
            <div class="${l}card-buttons ${l}card-buttons--alt _card-buttons-quickview">
                <a class="button button--small card-figcaption-button quickview" data-event-type="product-click" data-product-id="${e==null?void 0:e.entityId}">${x.label}</a>
                ${(S=(T=o==null?void 0:o.storefront)==null?void 0:T.catalog)!=null&&S.productComparisonsEnabled?`
                    <button type="button" class="button button--small card-figcaption-button card-figcaption-button--compare"
                        data-compare-id="${e==null?void 0:e.entityId}"
                        data-compare-image="${((L=e==null?void 0:e.defaultImage)==null?void 0:L.url160wide)||""}"
                        data-compare-title="${e==null?void 0:e.name}">
                        Compare
                    </button>`:""}
            </div>
        `};return`
            <div class="${l}card-footer">
                ${e!=null&&e.showCartAction?`
                    <div class="${l}_qty">
                        ${c.position==="below_card"&&c.visibility==="show"?$():""}
                        ${x.position==="below_card"&&x.visibility==="show"?p():""}
                    </div>`:""}
            </div>
        `};f.length&&f.forEach(function(e){r.append(`
            <li class="${l}product">
                <article class="${l}card"
                    data-event-type="list"
                    data-entity-id="${e==null?void 0:e.entityId}"
                    data-name="${e==null?void 0:e.name}"
                    data-product-category=""
                    data-product-brand="${e!=null&&e.brand?e.brand.name:""}"
                    data-product-price="${k(e)}"
                >
                    ${N(e)}
                    ${Q(e)}
                    ${q(e)}
                </article>
            </li>
        `)})};function X(n){n.html(`<div class="${Z}_message_empty">There are no products listed under this category</div>`).addClass("is-empty")}async function ae(n,r,d){const{productCount:f,useCommonClass:o=!0,useContainer:m=!0}=d||{},g=o?"":`${Z}__`,v=n.find("[data-papathemes-widget-category-icons-item].is-active");if(n.find("[data-papathemes-widget-category-icons-viewAllButton]").remove(),!v.length)return;const _=v.data("index"),j=v.data("categoryPath"),U=v.data("sortBy"),b=n.find("[data-papathemes-widget-category-icons-container]"),x=Array((f==null?void 0:f.value)>0?f==null?void 0:f.value:10).fill(`<li class="${g}product"><article class="${g}card _placeholder_img"><div class="gradient"></div></article></li>`).join("");if(b.html(x),!j)return X(b);const c=await ge(j,r);if(c&&U&&r){const l=await ue(c,U,r,f);if(!l)return X(b);const{products:w}=l;if(!(w!=null&&w.length))X(b);else{b.html("").removeClass("is-empty"),me({products:w,settings:l.settings},b,d);const k=`
                <div class="_viewAll-button is-active" data-index="${_}" data-papathemes-widget-category-icons-viewAllButton>
                    <a class="button button--primary button--small" href="${j}">View all products</a>
                </div>
            `;m?n.find(".container").append(k):n.append(k)}}else X(b)}function ie(n,r,d,f){ae(n,f,r);const o=n.find("[data-papathemes-widget-category-icons-item]");o.on("click",async m=>{const g=F(m.currentTarget);o.addClass("is-loading"),o.removeClass("is-active"),g.addClass("is-active");try{await ae(n,f,r)}finally{o.removeClass("is-loading")}})}function ye(){console.log("Category Icons Widget by PapaThemes");const n=window.PapaThemesWidgetCategoryIcons_graphQLToken||"";(window.PapaThemesWidgetCategoryIcons||[]).forEach(({elementId:r,widgetId:d,data:f})=>{const o=F(`#${r}`),m=g=>{try{let v=JSON.parse(g.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:ie},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:setEditMode}].forEach(_=>{if(v.action===_.action&&v.initiator===_.initiator)try{_.callback(v)}catch{}})}catch{return}};globalThis.addEventListener("message",m),de(o[0],d,f),ie(o,f,d,n)}),window.PapaThemesWidgetCategoryIcons=[]}(async function(){F=await fe();const n=()=>{window.removeEventListener("DOMContentLoaded",n),ye()};document.readyState!=="loading"?n():window.addEventListener("DOMContentLoaded",n)})()})();
