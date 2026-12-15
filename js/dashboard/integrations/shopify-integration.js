class ShopifyIntegration{constructor(){this.tokenInfo=null,this.isInitialized=!1,this.proxyUrl="https://shopify.kleinanzeigen-enhanced.de",this.apiVersion="2024-04",this.proxyUrl||console.error("FEHLER: Shopify Proxy URL ist nicht konfiguriert in ShopifyIntegration.js!")}async init(){return!!this.isInitialized||(this.tokenInfo=await Storage.get("shopify_oauth_token"),this.tokenInfo&&this.tokenInfo.access_token&&this.tokenInfo.shop?this.tokenInfo.shop.includes(".myshopify.com")||this.tokenInfo.shop.includes(".")?this.proxyUrl?(console.log("[ShopifyIntegration] Успешно инициируется для магазина:",this.tokenInfo.shop),this.isInitialized=!0):(console.error("[ShopifyIntegration] Proxy URL fehlt. Initialisierung fehlgeschlagen."),this.isInitialized=!1):(console.warn("[ShopifyIntegration] Недействительное название магазина в настройках."),this.isInitialized=!1):(console.warn("[ShopifyIntegration] Токен или название магазина отсутствуют."),this.isInitialized=!1))}async disconnect(){console.log("[ShopifyIntegration] Отключение от Shopify..."),await Storage.remove("shopify_oauth_token"),this.tokenInfo=null,this.isInitialized=!1,console.log("[ShopifyIntegration] Успешно отключился.")}async fetchGraphQL(e,t={}){if(!this.isInitialized||!this.tokenInfo)throw new Error("ShopifyIntegration не инициализируется или токен отсутствует.");if(!this.proxyUrl)throw new Error("Shopify Proxy URL не настроен.");var o=this.proxyUrl+"/graphql",t={shop:this.tokenInfo.shop,accessToken:this.tokenInfo.access_token,query:e,...t&&0<Object.keys(t).length&&{variables:t}};try{console.log("[ShopifyIntegration] Отправьте запрос GraphQL на Proxy: "+o);const i=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),r=await i.json();if(!i.ok){var n=r?.error||r?.errors?.[0]?.message||`Proxy/Shopify Fehler (${i.status})`;throw console.error("[ShopifyIntegration] GraphQL Proxy/API Error Response:",r),new Error(n)}if(r.errors)throw console.error("[ShopifyIntegration] GraphQL Errors (via Proxy):",r.errors),new Error(r.errors[0].message||"Неизвестная ошибка GraphQL от Shopify");if(!r.hasOwnProperty("data"))throw console.warn("[ShopifyIntegration] Ответ от прокси/shopify не содержит поля «данные».",r),new Error("Ответ от сервера не содержит никаких данных.");return console.log("[ShopifyIntegration] Запрос GraphQL с помощью прокси-сервера удался."),r.data}catch(e){throw console.error("[ShopifyIntegration] Fehler bei GraphQL-Anfrage via Proxy:",e),e}}async fetchProducts(e=50){console.log(`[ShopifyIntegration] приманка ${e} Продукты с помощью GraphQL Proxy`);e={numProducts:e};try{const t=await this.fetchGraphQL(`
            query GetActiveProducts($numProducts: Int!) {
              products(first: $numProducts, query:"status:ACTIVE") {
                edges {
                  node {
                    id # GraphQL ID (z.B. gid://shopify/Product/12345)
                    legacyResourceId # Numerische ID (z.B. 12345)
                    title
                    handle
                    status
                    featuredImage {
                      url(transform: {maxWidth: 120, maxHeight: 120, preferredContentType: JPG})
                    }
                    variants(first: 1) {
                      edges { node { price inventoryQuantity sku } } # SKU hinzugefügt
                    }
                  }
                }
                pageInfo { hasNextPage }
              }
            }
         `,e);return t?.products?.edges?t.products.edges.map(e=>({id:e.node.legacyResourceId,gid:e.node.id,title:e.node.title,status:e.node.status,imageUrl:e.node.featuredImage?.url,price:e.node.variants?.edges[0]?.node.price,inventoryQuantity:e.node.variants?.edges[0]?.node.inventoryQuantity,sku:e.node.variants?.edges[0]?.node.sku})):(console.warn("[ShopifyIntegration] Никаких краев продукта не найдено в прокси-ответе GraphQL."),[])}catch(e){return console.error("[ShopifyIntegration] Fehler beim Abrufen der Produkte via Proxy:",e),alert("Ошибки при загрузке продуктов Shopify: "+e.message,"danger"),[]}}async fetchProduct(e){var t="gid://shopify/Product/"+e;console.log(`[ShopifyIntegration] Приобретение продукта GID: ${t} С помощью GraphQL Proxy...`);var o,n,e=await Storage.get("settings")||{};const i=e.shopifyPlzMetafield||"",r=e.shopifyDescriptionMetafield||"",a=e.shopifyCategoryMetafield||"",s=e.shopifyAttributeMetafields||[];let l="",d="";i&&([o,n]=i.split("."),o&&n&&(l=`
                plzMetafield: metafield(namespace: "${o}", key: "${n}") {
                  value
                }`,d=`
                      plzMetafield: metafield(namespace: "${o}", key: "${n}") {
                        value
                      }`));let h="",c="";r&&([o,n]=r.split("."),o&&n&&(h=`
                descriptionMetafield: metafield(namespace: "${o}", key: "${n}") {
                  value
                }`,c=`
                      descriptionMetafield: metafield(namespace: "${o}", key: "${n}") {
                        value
                      }`));let p="";a&&([x,M]=a.split("."),x&&M&&(p=`
                categoryMetafield: metafield(namespace: "${x}", key: "${M}") {
                  value
                }`));let f="",u="";s.forEach((e,t)=>{var o,n=e.metafield?.split(".");n&&2===n.length&&([o,n]=n,t="attrMeta_"+t,"variant"===e.level?u+=`
                      ${t}: metafield(namespace: "${o}", key: "${n}") {
                        value
                      }`:f+=`
                ${t}: metafield(namespace: "${o}", key: "${n}") {
                  value
                }`)});var y,g,I,v,m,k,P,S,$,w,x=`
            query GetProductDetails($productId: ID!) {
              product(id: $productId) {
                id                # GraphQL ID
                legacyResourceId  # Numerische ID
                title
                descriptionHtml   # HTML Beschreibung
                status
                featuredImage {
                   url(transform: {maxWidth: 800, preferredContentType: WEBP})
                }
                images(first: 20) {
                  edges {
                    node { url(transform: {maxWidth: 1600, preferredContentType: JPG}) }
                  }
                }
                variants(first: 1) {
                  edges { node { price inventoryQuantity sku ${d} ${c} ${u} } }
                }
                translations_de: translations(locale: "de") {
                  key
                  value
                  outdated
                }
                translations_en: translations(locale: "en") {
                  key
                  value
                  outdated
                }
                ${l}
                ${h}
                ${p}
                ${f}
                options { name values }
                productType
              }
            }
         `,M={productId:t};try{const L=(await this.fetchGraphQL(x,M))?.product;if(!L)return console.warn(`[ShopifyIntegration] Продукты с GID ${t} Не найдено (по доверенности).`),null;const G=[];i&&([y,g]=i.split("."),I=L.plzMetafield?.value,v=L.variants?.edges[0]?.node?.plzMetafield?.value,(m=I||v)&&(G.push({namespace:y,key:g,value:m}),console.log(`[ShopifyIntegration] ПЛЗ-Метафилд".${i}"Нашел" ${I?"продукт":"Варантен"}Уровень`))),r&&([k,P]=r.split("."),S=L.descriptionMetafield?.value,$=L.variants?.edges[0]?.node?.descriptionMetafield?.value,(w=S||$)&&(G.push({namespace:k,key:P,value:w}),console.log(`[ShopifyIntegration] Описание метаполя:${r}"Нашел" ${S?"продукт":"Варантен"}Уровень`)));let e=null;a&&L.categoryMetafield?.value&&(e=L.categoryMetafield.value,console.log(`[ShopifyIntegration] Категория-Метафилд"${a}" = "${e}"`));const b={};s.forEach((e,t)=>{t="attrMeta_"+t;let o=null;o=("variant"===e.level?L.variants?.edges[0]?.node?.[t]:L[t])?.value,o&&(b[e.label]=o,console.log(`[ShopifyIntegration] Атрибут-Метафилд.${e.label}" (${e.metafield}, ${e.level}) = "${o}"`))});const Q=[];return L.translations_de&&L.translations_de.forEach(e=>Q.push({...e,locale:"de"})),L.translations_en&&L.translations_en.forEach(e=>Q.push({...e,locale:"en"})),{id:L.legacyResourceId,gid:L.id,title:L.title,body_html:L.descriptionHtml,status:L.status,images:L.images.edges.map(e=>({src:e.node.url})),variants:[{price:L.variants?.edges[0]?.node.price,inventoryQuantity:L.variants?.edges[0]?.node.inventoryQuantity,sku:L.variants?.edges[0]?.node.sku}],metafields:G,translations:Q,options:L.options||[],productType:L.productType||"",categoryMetafields:b,categoryMetafieldValue:e}}catch(e){return console.error(`[ShopifyIntegration] Ошибка при извлечении деталей продукта через прокси для GID ${t}:`,e),alert("Ошибка при загрузке деталей продукта: "+e.message,"danger"),null}}}