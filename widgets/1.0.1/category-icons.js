(function(){"use strict";var ne={exports:{}};(function(n){var r=function(u){var h=Object.prototype,s=h.hasOwnProperty,$=Object.defineProperty||function(a,t,i){a[t]=i.value},g,S=typeof Symbol=="function"?Symbol:{},_=S.iterator||"@@iterator",B=S.asyncIterator||"@@asyncIterator",q=S.toStringTag||"@@toStringTag";function w(a,t,i){return Object.defineProperty(a,t,{value:i,enumerable:!0,configurable:!0,writable:!0}),a[t]}try{w({},"")}catch{w=function(t,i,f){return t[i]=f}}function x(a,t,i,f){var o=t&&t.prototype instanceof N?t:N,m=Object.create(o.prototype),k=new W(f||[]);return $(m,"_invoke",{value:p(a,i,k)}),m}u.wrap=x;function d(a,t,i){try{return{type:"normal",arg:a.call(t,i)}}catch(f){return{type:"throw",arg:f}}}var c="suspendedStart",b="suspendedYield",L="executing",M="completed",I={};function N(){}function z(){}function G(){}var V={};w(V,_,function(){return this});var e=Object.getPrototypeOf,y=e&&e(e(R([])));y&&y!==h&&s.call(y,_)&&(V=y);var T=G.prototype=N.prototype=Object.create(V);z.prototype=G,$(T,"constructor",{value:G,configurable:!0}),$(G,"constructor",{value:z,configurable:!0}),z.displayName=w(G,q,"GeneratorFunction");function l(a){["next","throw","return"].forEach(function(t){w(a,t,function(i){return this._invoke(t,i)})})}u.isGeneratorFunction=function(a){var t=typeof a=="function"&&a.constructor;return t?t===z||(t.displayName||t.name)==="GeneratorFunction":!1},u.mark=function(a){return Object.setPrototypeOf?Object.setPrototypeOf(a,G):(a.__proto__=G,w(a,q,"GeneratorFunction")),a.prototype=Object.create(T),a},u.awrap=function(a){return{__await:a}};function v(a,t){function i(m,k,P,O){var j=d(a[m],a,k);if(j.type==="throw")O(j.arg);else{var D=j.arg,X=D.value;return X&&typeof X=="object"&&s.call(X,"__await")?t.resolve(X.__await).then(function(Q){i("next",Q,P,O)},function(Q){i("throw",Q,P,O)}):t.resolve(X).then(function(Q){D.value=Q,P(D)},function(Q){return i("throw",Q,P,O)})}}var f;function o(m,k){function P(){return new t(function(O,j){i(m,k,O,j)})}return f=f?f.then(P,P):P()}$(this,"_invoke",{value:o})}l(v.prototype),w(v.prototype,B,function(){return this}),u.AsyncIterator=v,u.async=function(a,t,i,f,o){o===void 0&&(o=Promise);var m=new v(x(a,t,i,f),o);return u.isGeneratorFunction(t)?m:m.next().then(function(k){return k.done?k.value:m.next()})};function p(a,t,i){var f=c;return function(m,k){if(f===L)throw new Error("Generator is already running");if(f===M){if(m==="throw")throw k;return H()}for(i.method=m,i.arg=k;;){var P=i.delegate;if(P){var O=E(P,i);if(O){if(O===I)continue;return O}}if(i.method==="next")i.sent=i._sent=i.arg;else if(i.method==="throw"){if(f===c)throw f=M,i.arg;i.dispatchException(i.arg)}else i.method==="return"&&i.abrupt("return",i.arg);f=L;var j=d(a,t,i);if(j.type==="normal"){if(f=i.done?M:b,j.arg===I)continue;return{value:j.arg,done:i.done}}else j.type==="throw"&&(f=M,i.method="throw",i.arg=j.arg)}}}function E(a,t){var i=t.method,f=a.iterator[i];if(f===g)return t.delegate=null,i==="throw"&&a.iterator.return&&(t.method="return",t.arg=g,E(a,t),t.method==="throw")||i!=="return"&&(t.method="throw",t.arg=new TypeError("The iterator does not provide a '"+i+"' method")),I;var o=d(f,a.iterator,t.arg);if(o.type==="throw")return t.method="throw",t.arg=o.arg,t.delegate=null,I;var m=o.arg;if(!m)return t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,I;if(m.done)t[a.resultName]=m.value,t.next=a.nextLoc,t.method!=="return"&&(t.method="next",t.arg=g);else return m;return t.delegate=null,I}l(T),w(T,q,"Generator"),w(T,_,function(){return this}),w(T,"toString",function(){return"[object Generator]"});function A(a){var t={tryLoc:a[0]};1 in a&&(t.catchLoc=a[1]),2 in a&&(t.finallyLoc=a[2],t.afterLoc=a[3]),this.tryEntries.push(t)}function U(a){var t=a.completion||{};t.type="normal",delete t.arg,a.completion=t}function W(a){this.tryEntries=[{tryLoc:"root"}],a.forEach(A,this),this.reset(!0)}u.keys=function(a){var t=Object(a),i=[];for(var f in t)i.push(f);return i.reverse(),function o(){for(;i.length;){var m=i.pop();if(m in t)return o.value=m,o.done=!1,o}return o.done=!0,o}};function R(a){if(a!=null){var t=a[_];if(t)return t.call(a);if(typeof a.next=="function")return a;if(!isNaN(a.length)){var i=-1,f=function o(){for(;++i<a.length;)if(s.call(a,i))return o.value=a[i],o.done=!1,o;return o.value=g,o.done=!0,o};return f.next=f}}throw new TypeError(typeof a+" is not iterable")}u.values=R;function H(){return{value:g,done:!0}}return W.prototype={constructor:W,reset:function(a){if(this.prev=0,this.next=0,this.sent=this._sent=g,this.done=!1,this.delegate=null,this.method="next",this.arg=g,this.tryEntries.forEach(U),!a)for(var t in this)t.charAt(0)==="t"&&s.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=g)},stop:function(){this.done=!0;var a=this.tryEntries[0],t=a.completion;if(t.type==="throw")throw t.arg;return this.rval},dispatchException:function(a){if(this.done)throw a;var t=this;function i(O,j){return m.type="throw",m.arg=a,t.next=O,j&&(t.method="next",t.arg=g),!!j}for(var f=this.tryEntries.length-1;f>=0;--f){var o=this.tryEntries[f],m=o.completion;if(o.tryLoc==="root")return i("end");if(o.tryLoc<=this.prev){var k=s.call(o,"catchLoc"),P=s.call(o,"finallyLoc");if(k&&P){if(this.prev<o.catchLoc)return i(o.catchLoc,!0);if(this.prev<o.finallyLoc)return i(o.finallyLoc)}else if(k){if(this.prev<o.catchLoc)return i(o.catchLoc,!0)}else if(P){if(this.prev<o.finallyLoc)return i(o.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(a,t){for(var i=this.tryEntries.length-1;i>=0;--i){var f=this.tryEntries[i];if(f.tryLoc<=this.prev&&s.call(f,"finallyLoc")&&this.prev<f.finallyLoc){var o=f;break}}o&&(a==="break"||a==="continue")&&o.tryLoc<=t&&t<=o.finallyLoc&&(o=null);var m=o?o.completion:{};return m.type=a,m.arg=t,o?(this.method="next",this.next=o.finallyLoc,I):this.complete(m)},complete:function(a,t){if(a.type==="throw")throw a.arg;return a.type==="break"||a.type==="continue"?this.next=a.arg:a.type==="return"?(this.rval=this.arg=a.arg,this.method="return",this.next="end"):a.type==="normal"&&t&&(this.next=t),I},finish:function(a){for(var t=this.tryEntries.length-1;t>=0;--t){var i=this.tryEntries[t];if(i.finallyLoc===a)return this.complete(i.completion,i.afterLoc),U(i),I}},catch:function(a){for(var t=this.tryEntries.length-1;t>=0;--t){var i=this.tryEntries[t];if(i.tryLoc===a){var f=i.completion;if(f.type==="throw"){var o=f.arg;U(i)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(a,t,i){return this.delegate={iterator:R(a),resultName:t,nextLoc:i},this.method==="next"&&(this.arg=g),I}},u}(n.exports);try{regeneratorRuntime=r}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=r:Function("r","regeneratorRuntime = r")(r)}})(ne);const C=[];for(let n=0;n<256;++n)C.push((n+256).toString(16).slice(1));function re(n,r=0){return(C[n[r+0]]+C[n[r+1]]+C[n[r+2]]+C[n[r+3]]+"-"+C[n[r+4]]+C[n[r+5]]+"-"+C[n[r+6]]+C[n[r+7]]+"-"+C[n[r+8]]+C[n[r+9]]+"-"+C[n[r+10]]+C[n[r+11]]+C[n[r+12]]+C[n[r+13]]+C[n[r+14]]+C[n[r+15]]).toLowerCase()}let K;const se=new Uint8Array(16);function oe(){if(!K){if(typeof crypto>"u"||!crypto.getRandomValues)throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");K=crypto.getRandomValues.bind(crypto)}return K(se)}const ee={randomUUID:typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};function le(n,r,u){var s;if(ee.randomUUID&&!n)return ee.randomUUID();n=n||{};const h=n.random??((s=n.rng)==null?void 0:s.call(n))??oe();if(h.length<16)throw new Error("Random bytes length must be >= 16");return h[6]=h[6]&15|64,h[8]=h[8]&63|128,re(h)}let F=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery;class ce{constructor(){this.loadingScripts={}}async load(r,u){this.isScriptLoading(r)&&await new Promise(h=>{this.onScriptLoaded(r,()=>h())}),!(Array.from(document.scripts).filter(h=>h.src==r).length>0)&&await new Promise(h=>{console.log("Load: ",r),this.onScriptLoaded(r,()=>h());const s=document.createElement("script");s.src=r,s.integrity=u,s.crossOrigin="anonymous",s.nonce=window.__webpack_nonce__,s.onload=()=>this.setScriptLoaded(r),document.head.appendChild(s)})}setScriptLoaded(r){this.loadingScripts[r].forEach(u=>u()),this.loadingScripts[r]=[]}isScriptLoading(r){return this.loadingScripts[r]&&this.loadingScripts[r].length>0}onScriptLoaded(r,u){this.loadingScripts[r]||(this.loadingScripts[r]=[]),this.loadingScripts[r].push(u)}}const te=globalThis.PapaThemesWidgetsScriptLoader||new ce;globalThis.PapaThemesWidgetsScriptLoader||(globalThis.PapaThemesWidgetsScriptLoader=te);async function he(n,r){await te.load(n,r)}async function de(){return F||(F=globalThis.jQuerySupermarket||globalThis.chiarajQuery||globalThis.jQueryTheme||globalThis.jQuery),F||(await he("https://code.jquery.com/jquery-3.6.0.min.js","sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4="),F=globalThis.jQuery),F}function fe(n,r,u,h,s){if(!n)return;let $,g;const S=()=>{n.querySelectorAll("[data-disable-link]").forEach(d=>{d.hasAttribute("data-href")||(d.setAttribute("data-href",d.getAttribute("href")||""),d.removeAttribute("href"),d.style="pointer-events: auto !important")})},_=()=>{n.querySelectorAll("[data-disable-link]").forEach(d=>{d.hasAttribute("data-href")&&(d.setAttribute("href",d.getAttribute("data-href")),d.removeAttribute("data-href"),d.style="")})},B=()=>{!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor||!globalThis.BigCommerce.sendWidgetUpdate||(g=!0,n.dataset.editMode="1",S(),n.querySelectorAll("[data-editable-content]").forEach(d=>{if(d.classList&&d.classList.contains("_editableContentLoaded"))return;d.classList.add("_editableContentLoaded"),d.id||(d.id=le());const c=b=>{d.getAttribute("data-editable-content").split(".").reduce((L,M,I,N)=>{if(typeof L[M]=="object")return L[M];I<N.length-1?L[M]={}:L[M]=b},u),globalThis.BigCommerce.sendWidgetUpdate(u,r)};globalThis.BigCommerce.inlineEditor.init({selector:`#${d.id}`,editMode:g,onBlur:b=>{d.innerHTML=b,c(b)},onKeyup:c,toolbarItems:["bold","italic","underline","strikethrough","link","fontsizeselect","removeformat"]})}),$||($=new MutationObserver(d=>d.forEach(c=>{c.removedNodes&&c.removedNodes.forEach(b=>{let L=n;for(;L&&L!==b;)L=L.parentElement;L===b&&(typeof x=="function"&&x(),$.disconnect(),$=null)})})),$.observe(n.parentElement.parentElement,{childList:!0}),$.observe(n.parentElement,{childList:!0})),h&&typeof h=="function"&&h())},q=d=>{g=d.editMode,n.dataset.editMode=g?"1":"",g||_(),!(!globalThis.BigCommerce||!globalThis.BigCommerce.inlineEditor)&&(n.querySelectorAll("[data-editable-content]").forEach(c=>{c.dataset.editMode=g?"1":"",g?B():(globalThis.BigCommerce.inlineEditor.remove(`#${c.id}`),c.classList.remove("_editableContentLoaded"))}),g||s&&typeof s=="function"&&s())},w=d=>{try{let c=JSON.parse(d.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:B},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:q}].forEach(b=>{if(c.action===b.action&&c.initiator===b.initiator)try{b.callback(c)}catch{}})}catch{return}},x=()=>{globalThis.BigCommerce&&globalThis.BigCommerce.inlineEditor&&n.querySelectorAll("[data-editable-content]").forEach(d=>globalThis.BigCommerce.inlineEditor.remove(`#${d.id}`)),globalThis.removeEventListener("message",w)};globalThis.addEventListener("message",w),B()}let J;const Z="papathemes__categoryIconsWidget";async function ue(n,r){var u;try{const s=(u=(await J.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
                    query getCategoryByPath($path: String!) {
                        site {
                            route(path: $path, redirectBehavior: FOLLOW) {
                                node {
                                    ... on Category {
                                        entityId
                                        name
                                        path
                                    }
                                }
                            }
                        }
                    }
                `,variables:{path:n}}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},xhrFields:{withCredentials:!0}})).data.site.route)==null?void 0:u.node;return s&&s.entityId?s.entityId:(console.warn(`⚠️ Không tìm thấy category với path: ${n}`),null)}catch(h){return console.error("🚨 Lỗi khi lấy thông tin category:",h),null}}const ge=async(n,r,u,h)=>{var s,$;try{const g=await J.ajax({url:"/graphql",method:"POST",contentType:"application/json",data:JSON.stringify({query:`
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
                            products(first: ${(h==null?void 0:h.value)>0?h==null?void 0:h.value:10}, sortBy: ${r}) {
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
                `}),headers:{"Content-Type":"application/json",Authorization:`Bearer ${u}`},xhrFields:{withCredentials:!0}});return{settings:g.data.site.settings,products:($=(s=g.data.site.category)==null?void 0:s.products)==null?void 0:$.edges.map(({node:S})=>S)}}catch(g){console.error("Error fetching product details:",g)}},me=(n,r,u)=>{var V;const{products:h=[],settings:s}=n||{},{useCommonClass:$=!0,price:g="show",brand:S="hide",productImage:_="show",productName:B="show",productRating:q="hide",sku:w="show",quickview:x={},button:d={}}=u||{},c=$?"":`${Z}__`,b=((V=s==null?void 0:s.tax)==null?void 0:V.plp)||"",L=e=>{var E,A,U;const{priceWithTax:y,priceWithoutTax:T}=e||{},l=b==="EX"?T:y;return((l==null?void 0:l.salePrice)&&l.salePrice.value!==null&&l.salePrice.value!==((E=l==null?void 0:l.basePrice)==null?void 0:E.value)&&((A=l==null?void 0:l.salePrice)!=null&&A.value)?l.salePrice.value:(U=l==null?void 0:l.price)==null?void 0:U.value)||"Login for pricing"},M=e=>{let y="";const T=(l,v,p)=>{var W,R,H,a;const E=(l==null?void 0:l.salePrice)&&l.salePrice.value!==null&&l.salePrice.value!==((W=l==null?void 0:l.basePrice)==null?void 0:W.value),A=E&&((R=l==null?void 0:l.salePrice)!=null&&R.formatted)?l.salePrice.formatted:(H=l==null?void 0:l.price)==null?void 0:H.formatted,U=E?(a=l==null?void 0:l.basePrice)==null?void 0:a.formatted:null;return`
                <div class="price-section ${v?"price-section--withTax":"price-section--withoutTax"}">
                    <span class="price ${v?"price--withTax":"price--withoutTax"} price--main" ${v?"data-product-price-with-tax":"data-product-price-without-tax"}>
                        ${A}
                    </span>
                    ${p?`<abbr title="${v?"Including Tax":"Excluding Tax"}">${v?"Inc. Tax":"Ex. Tax"}</abbr>`:""}
                </div>
                ${U?`
                    <div class="price-section ${v?"price-section--withTax":"price-section--withoutTax"} non-sale-price--${v?"withTax":"withoutTax"}">
                        <span class="price price--non-sale" ${v?"data-product-non-sale-price-with-tax":"data-product-non-sale-price-without-tax"}>
                            ${U}
                        </span>
                        ${p?`<abbr title="${v?"Including Tax":"Excluding Tax"}">${v?"Inc. Tax":"Ex. Tax"}</abbr>`:""}
                    </div>
                `:""}
            `};return b==="EX"?y=T(e==null?void 0:e.priceWithoutTax,!1,!1):b==="INC"?y=T(e==null?void 0:e.priceWithTax,!0,!1):b==="BOTH"&&(y=`
                ${T(e==null?void 0:e.priceWithoutTax,!1,!0)}
                ${T(e==null?void 0:e.priceWithTax,!0,!0)}
            `),y},I=e=>{const y=e==null?void 0:e.reviewSummary;if((y==null?void 0:y.numberOfReviews)>0){const T=y.summationOfRatings/y.numberOfReviews;let l="";const v=p=>`
                <span class="icon ${p?"icon--ratingFull":"icon--ratingEmpty"}">
                    <svg>
                        <use href="#icon-star" />
                    </svg>
                </span>
            `;for(let p=1;p<=5;p++)l+=v(T>=p);return`<span class="rating--small">${l}</span>`}return""},N=e=>{var R,H;const y=b==="EX"?e==null?void 0:e.priceWithoutTax:e==null?void 0:e.priceWithTax,T=(y==null?void 0:y.salePrice)&&y.salePrice.value!==null&&y.salePrice.value!==((R=y==null?void 0:y.basePrice)==null?void 0:R.value),l=(H=e==null?void 0:e.inventory)==null?void 0:H.isInStock,v=_==="show",p=d.position==="below_image"&&d.visibility==="show",E=x.position==="below_image"&&x.visibility==="show",A=()=>{var a,t,i,f,o,m,k,P,O;return`
            <a href="${e==null?void 0:e.path}" data-event-type="product-click">
                <div class="${c}card-img-container">
                    <img
                        ${(a=e==null?void 0:e.defaultImage)!=null&&a.url320wide?`src="${(t=e==null?void 0:e.defaultImage)==null?void 0:t.url320wide}" srcset="
                                ${(i=e==null?void 0:e.defaultImage)==null?void 0:i.url80wide} 80w,
                                ${(f=e==null?void 0:e.defaultImage)==null?void 0:f.url160wide} 160w,
                                ${(o=e==null?void 0:e.defaultImage)==null?void 0:o.url320wide} 320w,
                                ${(m=e==null?void 0:e.defaultImage)==null?void 0:m.url640wide} 640w,
                                ${(k=e==null?void 0:e.defaultImage)==null?void 0:k.url960wide} 960w,
                                ${(P=e==null?void 0:e.defaultImage)==null?void 0:P.url1280wide} 1280w,
                                ${(O=e==null?void 0:e.defaultImage)==null?void 0:O.url1920wide}"`:`src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3C/svg%3E" data-src="https://via.placeholder.com/320x320" data-sizes="auto"`}
                        alt="${e==null?void 0:e.name}"
                        class="${c}card-image lazyload"
                        loading="lazy">
                </div>
            </a>
        `},U=()=>{var a,t,i;return`
            <div class="${c}card-buttons _card-buttons-main">
                ${e!=null&&e.showCartAction?`<div class="${c}_qty">
                            ${((a=e==null?void 0:e.productOptions)==null?void 0:a.edges.length)>0?`<a href="${e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button quickview-alt" data-product-id="${e.entityId}">${d.chooseOptionsLabel}</a>`:((t=e==null?void 0:e.availabilityV2)==null?void 0:t.status)==="Preorder"?`<a href="${e==null?void 0:e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button">${d.chooseOptionsLabel}</a>`:e!=null&&e.addToCartUrl&&l?`<a href="${e==null?void 0:e.addToCartUrl}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button" data-papathemes-cart-item-add data-emthemesmodez-cart-item-add data-chiara-cart-item-add>${d.addToCartLabel}</a>`:""}
                            ${l?"":`
                                <a href="${e.path}" data-event-type="product-click" class="button button--small card-figcaption-button _outstock" data-product-id="${e==null?void 0:e.entityId}">
                                    ${(i=s==null?void 0:s.inventory)==null?void 0:i.defaultOutOfStockMessage}
                                </a>`}
                        </div>`:""}
            </div>
        `},W=()=>{var a,t,i;return`
            <div class="${c}card-buttons ${c}card-buttons--alt _card-buttons-quickview">
                <a class="button button--small card-figcaption-button quickview" data-event-type="product-click" data-product-id="${e==null?void 0:e.entityId}">${x.label}</a>
                ${(t=(a=s==null?void 0:s.storefront)==null?void 0:a.catalog)!=null&&t.productComparisonsEnabled?`
                    <button type="button" class="button button--small card-figcaption-button card-figcaption-button--compare"
                        data-compare-id="${e==null?void 0:e.entityId}"
                        data-compare-image="${((i=e==null?void 0:e.defaultImage)==null?void 0:i.url160wide)||""}"
                        data-compare-title="${e==null?void 0:e.name}">
                        Compare
                    </button>`:""}
            </div>
        `};return`
            <figure class="${c}card-figure">
                <div class="sale-flag-wrapper">
                    ${l?"":`
                        <div class="sale-flag-side sale-flag-side--outstock">
                            <span class="sale-text">${s.inventory.defaultOutOfStockMessage}</span>
                        </div>`}
                    ${T?`
                        <div class="sale-flag-sash">
                            <span class="sale-text">On Sale</span>
                        </div>`:""}
                </div>
                ${v?A():""}
                <figcaption class="${c}card-figcaption">
                    <div class="${c}card-figcaption-body">
                        ${p?U():""}
                        ${E?W():""}
                    </div>
                </figcaption>
            </figure>
        `},z=e=>{var E;const y=()=>`
            <h4 class="${c}card-title">
                <a href="${e==null?void 0:e.path}" data-event-type="product-click">${e==null?void 0:e.name}</a>
            </h4>
        `,T=()=>`
            <p class="${c}card-text ${c}card-text--sku" data-test-info-type="sku">
                ${e==null?void 0:e.sku}
            </p>
        `,l=()=>{var A;return`
            <p class="${c}card-text ${c}card-text--brand">
                ${(A=e==null?void 0:e.brand)==null?void 0:A.name}
            </p>
        `},v=()=>`
            <p class="${c}card-text ${c}card-text--rating">
                ${I(e)}
            </p>
        `,p=()=>`
            <div class="${c}card-text ${c}card-text--price">
                ${M(e)}
            </div>
        `;return`
            <div class="${c}card-body">
                ${B==="show"?y():""}
                ${w==="show"&&(e!=null&&e.sku)?T():""}
                ${S==="show"&&((E=e==null?void 0:e.brand)!=null&&E.name)?l():""}
                ${q==="show"?v():""}
                ${g==="show"?p():""}
            </div>
        `},G=e=>{const y=()=>{var l,v,p,E,A;return`
            <div class="${c}card-buttons _card-buttons-main">
                ${((l=e==null?void 0:e.productOptions)==null?void 0:l.edges.length)>0?`<a href="${e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button quickview-alt" data-product-id="${e.entityId}">${d.chooseOptionsLabel}</a>`:((v=e==null?void 0:e.availabilityV2)==null?void 0:v.status)==="Preorder"?`<a href="${e==null?void 0:e.path}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button">${d.chooseOptionsLabel}</a>`:e!=null&&e.addToCartUrl&&((p=e==null?void 0:e.inventory)!=null&&p.isInStock)?`<a href="${e==null?void 0:e.addToCartUrl}" data-event-type="product-click" class="button button--small button--primary card-figcaption-button" data-papathemes-cart-item-add data-emthemesmodez-cart-item-add data-chiara-cart-item-add>${d.addToCartLabel}</a>`:""}
                ${(E=e==null?void 0:e.inventory)!=null&&E.isInStock?"":`
                    <a href="${e.path}" data-event-type="product-click" class="button button--small card-figcaption-button _outstock" data-product-id="${e==null?void 0:e.entityId}">
                        ${(A=s==null?void 0:s.inventory)==null?void 0:A.defaultOutOfStockMessage}
                    </a>`}
            </div>
        `},T=()=>{var l,v,p;return`
            <div class="${c}card-buttons ${c}card-buttons--alt _card-buttons-quickview">
                <a class="button button--small card-figcaption-button quickview" data-event-type="product-click" data-product-id="${e==null?void 0:e.entityId}">${x.label}</a>
                ${(v=(l=s==null?void 0:s.storefront)==null?void 0:l.catalog)!=null&&v.productComparisonsEnabled?`
                    <button type="button" class="button button--small card-figcaption-button card-figcaption-button--compare"
                        data-compare-id="${e==null?void 0:e.entityId}"
                        data-compare-image="${((p=e==null?void 0:e.defaultImage)==null?void 0:p.url160wide)||""}"
                        data-compare-title="${e==null?void 0:e.name}">
                        Compare
                    </button>`:""}
            </div>
        `};return`
            <div class="${c}card-footer">
                ${e!=null&&e.showCartAction?`
                    <div class="${c}_qty">
                        ${d.position==="below_card"&&d.visibility==="show"?y():""}
                        ${x.position==="below_card"&&x.visibility==="show"?T():""}
                    </div>`:""}
            </div>
        `};h.length&&h.forEach(function(e){r.append(`
            <li class="${c}product">
                <article class="${c}card"
                    data-event-type="list"
                    data-entity-id="${e==null?void 0:e.entityId}"
                    data-name="${e==null?void 0:e.name}"
                    data-product-category=""
                    data-product-brand="${e!=null&&e.brand?e.brand.name:""}"
                    data-product-price="${L(e)}"
                >
                    ${N(e)}
                    ${z(e)}
                    ${G(e)}
                </article>
            </li>
        `)})};function Y(n){n.html(`<div class="${Z}_message_empty">There are no products listed under this category</div>`).addClass("is-empty")}async function ae(n,r,u){const{productCount:h,useCommonClass:s=!0,useContainer:$=!0}=u||{},g=s?"":`${Z}__`,S=n.find("[data-papathemes-widget-category-icons-item].is-active");if(n.find("[data-papathemes-widget-category-icons-viewAllButton]").remove(),!S.length)return;const _=S.data("index"),B=S.data("categoryPath"),q=S.data("sortBy"),w=n.find("[data-papathemes-widget-category-icons-container]"),x=Array((h==null?void 0:h.value)>0?h==null?void 0:h.value:10).fill(`<li class="${g}product"><article class="${g}card _placeholder_img"><div class="gradient"></div></article></li>`).join("");if(w.html(x),!B)return Y(w);const d=await ue(B,r);if(d&&q&&r){const c=await ge(d,q,r,h);if(!c)return Y(w);const{products:b}=c;if(!(b!=null&&b.length))Y(w);else{w.html("").removeClass("is-empty"),me({products:b,settings:c.settings},w,u);const L=`
                <div class="_viewAll-button is-active" data-index="${_}" data-papathemes-widget-category-icons-viewAllButton>
                    <a class="button button--primary button--small" href="${B}">View all products</a>
                </div>
            `;$?n.find(".container").append(L):n.append(L)}}else Y(w)}function ie(n,r,u,h){ae(n,h,r);const s=n.find("[data-papathemes-widget-category-icons-item]");s.on("click",async $=>{const g=J($.currentTarget);s.addClass("is-loading"),s.removeClass("is-active"),g.addClass("is-active");try{await ae(n,h,r)}finally{s.removeClass("is-loading")}})}function ye(){console.log("🎨 Category Icons Widget by PapaThemes - v1.0.2 (Optimized với route query)");const n=window.PapaThemesWidgetCategoryIcons_graphQLToken||"";(window.PapaThemesWidgetCategoryIcons||[]).forEach(({elementId:r,widgetId:u,data:h})=>{const s=J(`#${r}`),$=g=>{try{let S=JSON.parse(g.data);[{action:"sdk-loaded",initiator:"PAGE_BUILDER",callback:ie},{action:"toggle-edit-mode",initiator:"PAGE_BUILDER",callback:setEditMode}].forEach(_=>{if(S.action===_.action&&S.initiator===_.initiator)try{_.callback(S)}catch{}})}catch{return}};globalThis.addEventListener("message",$),fe(s[0],u,h),ie(s,h,u,n)}),window.PapaThemesWidgetCategoryIcons=[]}(async function(){J=await de();const n=()=>{window.removeEventListener("DOMContentLoaded",n),ye()};document.readyState!=="loading"?n():window.addEventListener("DOMContentLoaded",n)})()})();
