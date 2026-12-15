class ShopifyIntegration{constructor(){this.tokenInfo=null,this.isInitialized=!1,this.proxyUrl="https://shopify.kleinanzeigen-enhanced.de",this.apiVersion="2024-04",this.proxyUrl||console.error("FEHLER: Shopify Proxy URL ist nicht konfiguriert in ShopifyIntegration.js!")}async init(){return!!this.isInitialized||(this.tokenInfo=await Storage.get("shopify_oauth_token"),this.tokenInfo&&this.tokenInfo.access_token&&this.tokenInfo.shop?this.tokenInfo.shop.includes(".myshopify.com")||this.tokenInfo.shop.includes(".")?this.proxyUrl?(console.log("[ShopifyIntegration] Initialized successfully for shop:",this.tokenInfo.shop),this.isInitialized=!0):(console.error("[ShopifyIntegration] Proxy URL fehlt. Initialisierung fehlgeschlagen."),this.isInitialized=!1):(console.warn("[ShopifyIntegration] Ungültiger Shopname in den Einstellungen."),this.isInitialized=!1):(console.warn("[ShopifyIntegration] Token oder Shopname fehlt."),this.isInitialized=!1))}async disconnect(){console.log("[ShopifyIntegration] Disconnecting from Shopify..."),await Storage.remove("shopify_oauth_token"),this.tokenInfo=null,this.isInitialized=!1,console.log("[ShopifyIntegration] Disconnected successfully.")}async fetchGraphQL(e,t={}){if(!this.isInitialized||!this.tokenInfo)throw new Error("ShopifyIntegration ist nicht initialisiert oder Token fehlt.");if(!this.proxyUrl)throw new Error("Shopify Proxy URL ist nicht konfiguriert.");var o=this.proxyUrl+"/graphql",t={shop:this.tokenInfo.shop,accessToken:this.tokenInfo.access_token,query:e,...t&&0<Object.keys(t).length&&{variables:t}};try{console.log("[ShopifyIntegration] Sende GraphQL Anfrage an Proxy: "+o);const i=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),r=await i.json();if(!i.ok){var n=r?.error||r?.errors?.[0]?.message||`Proxy/Shopify Fehler (${i.status})`;throw console.error("[ShopifyIntegration] GraphQL Proxy/API Error Response:",r),new Error(n)}if(r.errors)throw console.error("[ShopifyIntegration] GraphQL Errors (via Proxy):",r.errors),new Error(r.errors[0].message||"Unbekannter GraphQL-Fehler von Shopify");if(!r.hasOwnProperty("data"))throw console.warn('[ShopifyIntegration] Antwort vom Proxy/Shopify enthält kein "data"-Feld.',r),new Error("Antwort vom Server enthält keine Daten.");return console.log("[ShopifyIntegration] GraphQL-Anfrage via Proxy erfolgreich."),r.data}catch(e){throw console.error("[ShopifyIntegration] Fehler bei GraphQL-Anfrage via Proxy:",e),e}}async fetchProducts(e=50){console.log(`[ShopifyIntegration] Fetching ${e} products via GraphQL Proxy...`);e={numProducts:e};try{const t=await this.fetchGraphQL(`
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
         `,e);return t?.products?.edges?t.products.edges.map(e=>({id:e.node.legacyResourceId,gid:e.node.id,title:e.node.title,status:e.node.status,imageUrl:e.node.featuredImage?.url,price:e.node.variants?.edges[0]?.node.price,inventoryQuantity:e.node.variants?.edges[0]?.node.inventoryQuantity,sku:e.node.variants?.edges[0]?.node.sku})):(console.warn("[ShopifyIntegration] Keine Produktkanten in der GraphQL-Proxy-Antwort gefunden."),[])}catch(e){return console.error("[ShopifyIntegration] Fehler beim Abrufen der Produkte via Proxy:",e),alert("Fehler beim Laden der Shopify-Produkte: "+e.message,"danger"),[]}}async fetchProduct(e){var t="gid://shopify/Product/"+e;console.log(`[ShopifyIntegration] Fetching product GID: ${t} via GraphQL Proxy...`);var o,n,e=await Storage.get("settings")||{};const i=e.shopifyPlzMetafield||"",r=e.shopifyDescriptionMetafield||"",a=e.shopifyCategoryMetafield||"",s=e.shopifyAttributeMetafields||[];let l="",d="";i&&([o,n]=i.split("."),o&&n&&(l=`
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
         `,M={productId:t};try{const L=(await this.fetchGraphQL(x,M))?.product;if(!L)return console.warn(`[ShopifyIntegration] Produkt mit GID ${t} nicht gefunden (via Proxy).`),null;const G=[];i&&([y,g]=i.split("."),I=L.plzMetafield?.value,v=L.variants?.edges[0]?.node?.plzMetafield?.value,(m=I||v)&&(G.push({namespace:y,key:g,value:m}),console.log(`[ShopifyIntegration] PLZ-Metafield "${i}" gefunden auf ${I?"Produkt":"Varianten"}-Ebene`))),r&&([k,P]=r.split("."),S=L.descriptionMetafield?.value,$=L.variants?.edges[0]?.node?.descriptionMetafield?.value,(w=S||$)&&(G.push({namespace:k,key:P,value:w}),console.log(`[ShopifyIntegration] Beschreibungs-Metafield "${r}" gefunden auf ${S?"Produkt":"Varianten"}-Ebene`)));let e=null;a&&L.categoryMetafield?.value&&(e=L.categoryMetafield.value,console.log(`[ShopifyIntegration] Kategorie-Metafield "${a}" = "${e}"`));const b={};s.forEach((e,t)=>{t="attrMeta_"+t;let o=null;o=("variant"===e.level?L.variants?.edges[0]?.node?.[t]:L[t])?.value,o&&(b[e.label]=o,console.log(`[ShopifyIntegration] Attribut-Metafield "${e.label}" (${e.metafield}, ${e.level}) = "${o}"`))});const Q=[];return L.translations_de&&L.translations_de.forEach(e=>Q.push({...e,locale:"de"})),L.translations_en&&L.translations_en.forEach(e=>Q.push({...e,locale:"en"})),{id:L.legacyResourceId,gid:L.id,title:L.title,body_html:L.descriptionHtml,status:L.status,images:L.images.edges.map(e=>({src:e.node.url})),variants:[{price:L.variants?.edges[0]?.node.price,inventoryQuantity:L.variants?.edges[0]?.node.inventoryQuantity,sku:L.variants?.edges[0]?.node.sku}],metafields:G,translations:Q,options:L.options||[],productType:L.productType||"",categoryMetafields:b,categoryMetafieldValue:e}}catch(e){return console.error(`[ShopifyIntegration] Fehler beim Abrufen von Produktdetails via Proxy für GID ${t}:`,e),alert("Fehler beim Laden der Produktdetails: "+e.message,"danger"),null}}}