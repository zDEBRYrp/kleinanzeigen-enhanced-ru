const Conversation={async changeOrigin(){await chrome.declarativeNetRequest.updateDynamicRules({addRules:[{id:101,priority:1,action:{type:"modifyHeaders",requestHeaders:[{header:"origin",operation:"set",value:EBAY_URL}]},condition:{urlFilter:GATEWAY_URL+"/*",resourceTypes:["xmlhttprequest"]}}],removeRuleIds:[101]})},async deleteMessage(e){if(!e?.length)return!1;var t=await Storage.get("ebay_user_id");if(!t)return!1;var a=await Kleinanzeigen.getAccessToken();if(!a)return"function"==typeof alert&&alert("Пожалуйста, проверьте свой логин на наличие объявлений.","warning"),!1;await this.changeOrigin();e=Array.from(e).map(e=>"ids="+e).join("&"),e=GATEWAY_URL+`/messagebox/api/users/${t}/conversations?`+e;return fetch(e,{method:"DELETE",headers:{authorization:a}}).then(e=>e.ok?e.json():{status:"error",message:e}).catch(e=>({status:"error",message:e}))},async markMessageAsRead(e){if(!e)return!1;var t=await Storage.get("ebay_user_id");if(!t)return!1;var a=await Kleinanzeigen.getAccessToken();if(!a)return!1;await this.changeOrigin();e=GATEWAY_URL+`/messagebox/api/users/${t}/conversations/read?ids=`+e;return fetch(e,{method:"POST",headers:{authorization:a}}).then(e=>204===e.status?{status:"success"}:{status:"error",message:e}).catch(e=>({status:"error",message:e}))},async sendMessage(e,t="",a=null){if(!e)return{status:"error",message:"input-error"};await this.changeOrigin();const s=new FormData;if(a?.length)for(let e=0;e<a.length;e++){var n=await(async e=>{const t=await fetch(e);return t.blob()})(a[e]),r=`attachment-${e}-${Date.now()}.jpg`;s.append("attachment",n,r)}s.append("message",new Blob([JSON.stringify({message:t})],{type:"application/json"}));var i=await Storage.get("ebay_user_id");if(!i)return!1;t=await Kleinanzeigen.getAccessToken();if(!t)return"function"==typeof alert&&alert("Пожалуйста, проверьте свой логин на наличие объявлений.","warning"),!1;e=GATEWAY_URL+`/messagebox/api/users/${i}/conversations/`+e;return fetch(e,{method:"POST",headers:{Authorization:t,"x-ecg-user-agent":"messagebox-1",Referer:EBAY_URL},body:s}).then(e=>204===e.status?{success:!0}:{success:!1,status:"server-error",message:e.status}).catch(e=>({success:!1,status:"error",message:e}))},async getMeta(){var e=await User.getEbayID();if(!e)return!1;var t=GATEWAY_URL+`/messagebox/api/users/${e}/conversations?include=_meta`,e=await Kleinanzeigen.getAccessToken();return!!e&&fetchRetry(t,{headers:{authorization:e}}).then(async e=>{if(e.ok){e=await e.json();return e?e._meta:void 0}return console.log("Ein Fehler ist beim laden der Anzeigen aufgetreten, Response not ok!"),!1}).catch(()=>!1)},async fetchOrStorageAll(a=0){var e=await User.getEbayID();if(!e)return[];var t=GATEWAY_URL+`/messagebox/api/users/${e}/conversations?page=${a}&size=30`,e=await Kleinanzeigen.getAccessToken();return e?fetchRetry(t,{headers:{authorization:e}}).then(async e=>{if(e.ok){var t=await e.json();return 0===a&&Number.isFinite(t?._meta?.numFound)&&Storage.set("ebay_conversations_num_found",t._meta.numFound),t}return console.error("Ein Fehler ist beim laden der Nachrichten aufgetreten, Response not ok!",e),[]}).catch(()=>!1):("function"==typeof alert&&alert("Пожалуйста, проверьте свой логин на наличие объявлений.","warning"),[])},async fetchOrStorageSingle(t,e=!1){if(!e){const s=await Storage.get("ebay_single_conversations");if(s){var a=s.find(e=>e.id===t);if(a)return a}}var{conversation:e,reason:a}=await this.fetchSingleFresh(t);return"no-user"!==a&&("no-login"===a?("function"==typeof alert&&alert("Пожалуйста, проверьте свой логин на наличие объявлений.","warning"),{}):e||{})},async fetchSingleFresh(t){var e=await User.getEbayID();if(!e)return{conversation:null,reason:"no-user"};var a=await Kleinanzeigen.getAccessToken();if(!a)return{conversation:null,reason:"no-login"};e=GATEWAY_URL+`/messagebox/api/users/${e}/conversations/`+t;let s;try{const r=await fetchWithTimeout(e,{headers:{authorization:a}},3e4);if(!r.ok)return console.log("[Conversation] Einzelabruf fehlgeschlagen: HTTP "+r.status),{conversation:null,reason:"http-"+r.status};s=await r.json()}catch(e){return console.log("[Conversation] Einzelabruf fehlgeschlagen:",e),{conversation:null,reason:"network"}}if(!s)return{conversation:null,reason:"network"};await this._fillMissingAdFields(s,t);a=await Storage.get("ebay_single_conversations")||[];const n=Helper.mergeArraysRemoveDuplicates([s],a);return Storage.set("ebay_single_conversations",n),{conversation:n.find(e=>e.id===t)||s,reason:null}},async getCachedSingle(t){const e=await Storage.get("ebay_single_conversations")||[];return e.find(e=>e.id===t)||null},async _fillMissingAdFields(t,a){const s=["adTitle","adType","adPriceInEuroCent","adImage","adStatus"];if(s.some(e=>void 0===t[e])){const n=await Storage.get("ebay_conversations")||[];let e=n.find(e=>e.id===a);if(!e){const r=await Storage.get("ebay_single_conversations")||[];e=r.find(e=>e.id===a)}if(e)for(const i of s)void 0===t[i]&&void 0!==e[i]&&(t[i]=e[i])}},renderListSingle(e,t){if(e){var a=(i=e.adImage)&&""!==i?i.includes("rule")?`<img class="img-fluid" src="${i.replace("{imageId}","35")}" alt="">`:i.includes("_{imageId}.")?`<img class="img-fluid" src="${i.replace("_{imageId}.","?rule=$_35.JPG")}" alt="">`:"":"";const o=e.adStatus?e.adStatus.toUpperCase():"";var s=o&&"ACTIVE"!==o?{PAUSED:"Reserviert",DELETED:"Gelöscht",INACTIVE:"Inaktiv",HIDDEN:"Versteckt",EXPIRED:"Abgelaufen",SOLD:"Verkauft"}[o]||o.charAt(0)+o.slice(1).toLowerCase():"",n=s?"ad-status-"+o.toLowerCase():"",r=s?`<div class="ad-status-overlay ${n}"><span>${s}</span></div>`:"",i=(e._keMeta||{}).folder||"",n=i?Helper.escapeHtml(i):"",s=Boolean(State&&State.premium)&&n?`<span class="badge badge-secondary message-folder-badge">${n}</span>`:"",i=e.unread?`<span class="unread-badge badge badge-pill badge-warning">${e.unreadMessagesCount||""}</span>`:"";return`
            <div class="msg-item list-group-item p-3${e.unread?" unread":""}"
                    data-conversation-id="${e.id}" 
                    data-ad-status="${e.adStatus}" 
                    data-boundness="${e.boundness}"
                    data-unread="${e.unread}"
                    data-folder="${n}"
                    data-sender="${"Buyer"===e.role?e.sellerName:e.buyerName}"
                    data-last-modified="${t}"
                    data-user-id-buyer="${e.userIdBuyer}"
                >
                <div class="d-flex flex-column align-self-center">

                    <input type="checkbox" name="manageConversationBulk" data-conversation-id="${e.id}"
                        class="bulk-select-checkbox align-self-center"
                        title="Выберите сообщение" aria-label="Выберите сообщение">

                    <button type="button" class="btn btn-link p-1 exportConversation" data-placement="bottom">
                        <i class="bi bi-filetype-pdf text-secondary" style="font-size:1.5em"></i>
                    </button>

                    <button class="btn btn-link text-decoration-none p-1 deleteConversation" data-placement="bottom">
                        <i class="bi bi-trash2 text-secondary" style="font-size:1.5em"></i>
                    </button>
                </div>

                <div class="d-flex flex-column align-self-center price-badge pl-2" style="width:80px">
                    
                </div>

                <div class="list-group-item-figure align-self-center">
                    <div class="image-box mr-1">
                        <div class="image-box-inner text-center p-1 border-2 rounded d-flex align-items-center justify-content-center">
                            ${a||'<i class="bi bi-camera" style="font-size:2em;"></i>'}
                            ${r}
                        </div>
                    </div>
                </div>

                

                <div class="list-group-item-body">
                    ${"Buyer"===e.role?`<a href="${EBAY_URL+"/s-bestandsliste.html?userId="+e.userIdSeller}" target="_blank" class="list-group-item-link text-decoration-none"><i class="bi bi-box-arrow-up-right mb-1"></i> ${e.sellerName}</a>`:`<a href="${EBAY_URL+"/s-bestandsliste.html?userId="+e.userIdBuyer}" target="_blank" class="list-group-item-link text-decoration-none"><i class="bi bi-box-arrow-up-right mb-1"></i> ${e.buyerName}</a>`} 
                    ${e.receivedDate?" | "+Helper.formatDate(new Date(e.receivedDate)):""}
                    <p class="list-group-item-title text-truncate font-weight-bold mb-1">
                        <span class="unread-badge-outer">${i}</span>
                        ${e.adTitle?Helper.escapeHtml(e.adTitle):""}
                    </p>
                    ${e.textShortTrimmed?`
                    <p class="list-group-item-text conversation-text-short">${e.textShortTrimmed}</p>
                    `:""}
                    <p class="list-group-item-text small">
                        ${s}
                    </p>
                </div>
                <div style="min-width:1.3em">
                    <!-- Hier Ampelsystem einbauen -->
                    <div class="traffic-light-status mr-1"></div>
                    
                    <!-- AR Status Icons -->
                    <div class="ar-status-icons text-center mt-1"></div>
                    
                    ${e.ratingPossible?`
                        <div class="text-right mr-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" class="bi bi-star userrating user-rating-button" viewBox="0 0 16 16">
                                <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.565.565 0 0 0-.163-.505L1.71 6.745l4.052-.576a.525.525 0 0 0 .393-.288L8 2.223l1.847 3.658a.525.525 0 0 0 .393.288l4.052.575-2.906 2.77a.565.565 0 0 0-.163.506l.694 3.957-3.686-1.894a.503.503 0 0 0-.461 0z"/>
                            </svg>
                        </div>
                    `:""}
                </div>
            </div>
        `}},renderList(a){if(a&&a.length){let t="";for(let e=0;e<a.length;e++)t+=this.renderListSingle(a[e],e);return t}alert("Не удалось загрузить разговоры!")},async getMessageAttachmentBase64(e){var t=await Kleinanzeigen.getAccessToken();if(!t)return!1;t=await fetchRetry(e,{method:"GET",headers:{Accept:"image/webp,*/*",Authorization:t,responseType:"blob"},timeoutMs:15e3}).then(e=>(400<=e.status&&e.status<600&&console.log("Bad response from server"),e.blob())).catch(()=>!1);return!!t&&Helper.convertBlobToBase64(t)},async updateSingleInStorage(t){let e=await Storage.get("ebay_single_conversations")||[];e=e.filter(e=>e.id!==t),await Storage.set("ebay_single_conversations",e),this.fetchOrStorageSingle(t)}};