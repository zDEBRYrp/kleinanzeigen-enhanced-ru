console.log("Vinted Messages UI Utils geladen");class VintedMessagesUIUtils{constructor(){this.eventListeners=new Map}generateSearchResultsHTML(e,t,s){return s?`
                <div class="vd-search-loading">
                    <div class="vd-spinner"></div>
                    <p>Поиск продолжается...</p>
                </div>
            `:0===e.length&&t?`
                <div class="vd-no-search-results">
                    <div class="vd-empty-icon">🔍</div>
                    <h4>Результаты не найдены</h4>
                    <p>Für "${this.escapeHtml(t)}" wurden keine Ergebnisse gefunden.</p>
                </div>
            `:0<e.length?`
                <div class="vd-search-results">
                    <div class="vd-search-results-header">
                        <h4>${e.length} Ergebnisse für "${this.escapeHtml(t)}"</h4>
                    </div>
                    <div class="vd-search-results-list">
                        ${e.map(e=>this.createSearchResultHTML(e)).join("")}
                    </div>
                </div>
            `:""}createSearchResultHTML(e){var t=this.truncateMessageContent(e.highlight||e.content||e.title,150);return`
            <div class="vd-search-result-item vd-search-result-clickable" 
                 data-type="${e.type}" 
                 data-conversation-id="${e.conversationId}"
                 title="Нажмите, чтобы открыть">
                <div class="vd-search-result-header">
                    <span class="vd-search-result-type">${{conversation:"Unterhaltung",message:"Сообщение",user:"Benutzer"}[e.type]}</span>
                    <span class="vd-search-result-score">Relevanz: ${Math.round(e.score)}</span>
                </div>
                
                <div class="vd-search-result-content">
                    ${e.avatar?`<img src="${e.avatar}" class="vd-search-result-avatar" alt="Avatar">`:""}
                    <div class="vd-search-result-text">
                        <h5 class="vd-search-result-title">
                            ${this.getSearchResultTitle(e)}
                        </h5>
                        <p class="vd-search-result-description">
                            ${t}
                        </p>
                        ${this.getSearchResultMeta(e)}
                    </div>
                </div>
            </div>
        `}getSearchResultTitle(e){switch(e.type){case"user":return this.escapeHtml(e.login);case"message":return this.escapeHtml(e.conversationTitle);default:return this.escapeHtml(e.title)}}getSearchResultMeta(e){return"message"===e.type?`
                <div class="vd-search-result-meta">
                    <span>Von: ${this.escapeHtml(e.user)} • ${this.formatDate(e.timestamp)}</span>
                </div>
            `:"user"===e.type?`
                <div class="vd-search-result-meta">
                    <span>${e.conversationsCount} Unterhaltungen</span>
                    ${e.location?`• <span>${this.escapeHtml(e.location)}</span>`:""}
                </div>
            `:""}generateConversationsHTML(e,t){return 0===e.length?this.generateEmptyConversationsHTML():e.map(e=>this.createConversationItemHTML(e,t)).join("")}createConversationItemHTML(e,t){var s=e.opposite_user,a=t===e.id,n=e.unread,i=new Date(e.updated_at),t=this.getTimeAgo(i),i=this.getUserAvatarUrl(s);return`
            <div class="vd-conversation-item ${a?"selected":""} ${n?"unread":""}" 
                 data-conversation-id="${e.id}"
                 data-user-id="${s.id}">
                
                <div class="vd-conversation-avatar">
                    <img src="${i}" alt="${this.escapeHtml(s.login)}" loading="lazy">
                    ${n?'<span class="vd-unread-indicator"></span>':""}
                </div>

                <div class="vd-conversation-content">
                    <div class="vd-conversation-header">
                        <h4 class="vd-conversation-user">${this.escapeHtml(s.login)}</h4>
                        <span class="vd-conversation-time">${t}</span>
                    </div>
                    
                    <div class="vd-conversation-preview">
                        <p class="vd-conversation-description">${this.escapeHtml(e.description||"")}</p>
                    </div>
                </div>
            </div>
        `}generateEmptyConversationsHTML(e=!1,t=!1){return t&&e?`
                <div class="vd-empty-conversations">
                    <div class="vd-empty-icon">💬</div>
                    <h4>Нет непрочитанных сообщений</h4>
                    <p>Все разговоры уже прочитаны.</p>
                </div>
            `:`
            <div class="vd-empty-conversations">
                <div class="vd-empty-icon">💬</div>
                <h4>Разговоры не найдены</h4>
                <p>${e?"Keine Unterhaltungen entsprechen den Suchkriterien.":"Du hast noch keine Nachrichten."}</p>
            </div>
        `}generateMessagesHTML(e,t,s){if(!e)return this.generateEmptyMessagesHTML();var a=e.opposite_user;return`
            <div class="vd-messages-header">
                ${this.generateMessagesHeaderHTML(a)}
            </div>

            <div class="vd-messages-list" id="messages-list">
                ${this.generateMessageListHTML(t,s,e)}
            </div>

            ${this.generateReplyAreaHTML(e)}
        `}generateMessagesHeaderHTML(e){return`
            <div class="vd-messages-user-info">
                <img src="${this.getUserAvatarUrl(e)}" 
                     alt="${this.escapeHtml(e.login)}" 
                     class="vd-messages-user-avatar">
                <div class="vd-messages-user-details">
                    <h3>${this.escapeHtml(e.login)}</h3>
                    <span class="vd-user-status">${this.escapeHtml(e.badge||"Mitglied")}</span>
                </div>
            </div>
            <div class="vd-messages-actions">
                <button class="vd-btn vd-btn-secondary" data-action="view-profile" 
                        data-user-id="${e.id}">
                    Profil anzeigen
                </button>
            </div>
        `}generateMessageListHTML(e,t,s){return e.length?e.map(e=>this.createMessageHTML(e,t,s)).join(""):`
                <div class="vd-empty-messages">
                    <div class="vd-empty-icon">💬</div>
                    <p>В этом разговоре пока нет новостей</p>
                </div>
            `}createMessageHTML(e,t,s){var a=e.user_id===t,n=new Date(e.created_at_ts),i=e.type||"message",t="action_message"===i;return`
            <div class="${["vd-message",a?"own":"other","vd-message-"+i].join(" ")}"
                 data-message-id="${e.id}"
                 data-user-id="${e.user_id}"
                 data-message-type="${i}"
                 data-is-own="${a}">
                <div class="vd-message-content">
                    <div class="vd-message-body">
                        ${this.formatMessageBody(e.body)}
                    </div>
                    ${t?"":`
                    <div class="vd-message-meta">
                        <span class="vd-message-time">${this.formatTime(n)}</span>
                        ${!a&&s?.opposite_user?`<span class="vd-message-sender">${this.escapeHtml(s.opposite_user.login)}</span>`:""}
                    </div>
                    `}
                </div>
            </div>
        `}generateReplyAreaHTML(e){return!1===e?.allow_reply?`
                <div class="vd-message-reply-disabled">
                    Antworten sind in dieser Unterhaltung nicht möglich.
                </div>
            `:`
            <div class="vd-message-input-area">
                ${this.generateMessageInputHTML()}
            </div>
        `}generateMessageInputHTML(){return`
            <div class="vd-message-input-container">
                <textarea id="message-input" 
                         placeholder="Введите сообщение..."
                         maxlength="1000"
                         rows="3"></textarea>
                <div class="vd-message-input-actions">
                    <div class="vd-character-count">
                        <span id="char-count">0</span>/1000
                    </div>
                    <button class="vd-btn vd-btn-primary" 
                            id="send-message-btn" 
                            disabled>
                        Senden
                    </button>
                </div>
            </div>
        `}generateEmptyMessagesHTML(){return`
            <div class="vd-empty-messages-area">
                <div class="vd-empty-messages-content">
                    <div class="vd-empty-icon">💬</div>
                    <h3>Развлечения не выбраны</h3>
                    <p>Выберите беседу из списка, чтобы просмотреть сообщения.</p>
                </div>
            </div>
        `}formatMessageBody(e){if(!e)return"";e=String(e);return this.containsHtmlMarkup(e)?this.sanitizeMessageHtml(e):this.linkifyPlainText(e)}containsHtmlMarkup(e){return/<\/?[a-z][\s\S]*>/i.test(e)||/&lt;\/?[a-z][\s\S]*&gt;/i.test(e)}sanitizeMessageHtml(e){const t=document.createElement("template");return t.innerHTML=this.decodeHtmlEntities(e),Array.from(t.content.childNodes).map(e=>this.sanitizeMessageNode(e)).join("")||this.linkifyPlainText(e)}sanitizeMessageNode(e,t=!0){if(e.nodeType===Node.TEXT_NODE){var s=e.textContent||"";return t?this.linkifyPlainText(s):this.escapeHtml(s).replace(/\n/g,"<br>")}if(e.nodeType!==Node.ELEMENT_NODE)return"";t=e.tagName.toLowerCase();const a=new Set(["b","strong","i","em","u"]),n=new Set(["p","div","ul","ol","li"]);if("br"===t)return"<br>";if("a"===t){const i=Array.from(e.childNodes).map(e=>this.sanitizeMessageNode(e,!1)).join("");s=this.sanitizeMessageHref(e.getAttribute("href"));return s?`<a href="${this.escapeAttribute(s)}" target="_blank" rel="noopener noreferrer">${i||this.escapeHtml(s)}</a>`:i}const i=Array.from(e.childNodes).map(e=>this.sanitizeMessageNode(e)).join("");return a.has(t)||n.has(t)?`<${t}>${i}</${t}>`:i}sanitizeMessageHref(e){if(!e)return"";try{if(e.startsWith("/"))return"https://www.vinted.de"+e;var t=new URL(e,window.location.origin);return["http:","https:"].includes(t.protocol)?t.href:""}catch(e){return""}}linkifyPlainText(e,t=!0){const s=this.escapeHtml(e),a=s.replace(/(https?:\/\/[^\s<]+)/g,e=>`<a href="${this.escapeAttribute(e)}" target="_blank" rel="noopener noreferrer">${e}</a>`);return t?a.replace(/\n/g,"<br>"):a}decodeHtmlEntities(e){const t=document.createElement("textarea");return t.innerHTML=e,t.value}truncateMessageContent(e,t=150){if(!e)return"";const s=document.createElement("div");s.innerHTML=e;const a=s.textContent||s.innerText||"";if(a.length<=t)return e;let n=a.substring(0,t);var i=n.lastIndexOf(" ");return.8*t<i&&(n=n.substring(0,i)),e.includes("<mark>")?this.preserveHighlightingInTruncated(e,n)+"...":this.escapeHtml(n)+"..."}preserveHighlightingInTruncated(e,t){const s=/<mark>(.*?)<\/mark>/gi;let a=this.escapeHtml(t);for(var n;null!==(n=s.exec(e));){const i=n[1];t.toLowerCase().includes(i.toLowerCase())&&(n=new RegExp(`(${this.escapeRegex(i)})`,"gi"),a=a.replace(n,"<mark>$1</mark>"))}return a}getTimeAgo(e){var t=new Date-e,s=Math.floor(t/6e4),a=Math.floor(t/36e5),t=Math.floor(t/864e5);return s<1?"Gerade eben":s<60?`vor ${s} Min`:a<24?`vor ${a} Std`:t<7?`vor ${t} Tag`+(1<t?"en":""):e.toLocaleDateString("de-DE")}formatDate(e){const t=new Date(e);return t.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}formatTime(e){return e.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}addEventListenerOnce(e,t,s,a=!1){var n,i,r;e&&(n=(e.id||e.className||e.tagName+"-"+(e.dataset?.action||"el"))+`-${t}-`+a,this.eventListeners.has(n)&&({oldHandler:i,capture:r}=this.eventListeners.get(n),e.removeEventListener(t,i,r)),s=s.bind(this),e.addEventListener(t,s,a),this.eventListeners.set(n,{element:e,event:t,oldHandler:s,capture:a}))}removeAllEventListeners(){this.eventListeners.forEach(({element:e,event:t,oldHandler:s,capture:a})=>{e?.removeEventListener&&e.removeEventListener(t,s,a)}),this.eventListeners.clear()}updateConversationSelection(s){const e=document.querySelectorAll(".vd-conversation-item");e.forEach(e=>{var t=e.getAttribute("data-conversation-id");e.classList.toggle("selected",t==s)})}updateConversationReadStatus(e,t=!0){const s=document.querySelector(`.vd-conversation-item[data-conversation-id="${e}"]`);if(s)if(t){s.classList.remove("unread");const a=s.querySelector(".vd-unread-indicator");a&&a.remove()}else if(s.classList.add("unread"),!s.querySelector(".vd-unread-indicator")){const n=s.querySelector(".vd-conversation-avatar");n&&n.insertAdjacentHTML("beforeend",'<span class="vd-unread-indicator"></span>')}}updateConversationPreview(e,t,s){const a=document.querySelector(`.vd-conversation-item[data-conversation-id="${e}"]`);if(a){const n=a.querySelector(".vd-conversation-description");n&&(n.textContent=t);const i=a.querySelector(".vd-conversation-time");i&&s&&(s=new Date(s),i.textContent=this.getTimeAgo(s))}}scrollMessagesToBottom(){const e=document.getElementById("messages-list");e&&(e.scrollTop=e.scrollHeight)}showMessagesLoading(){const e=document.querySelector("#messages-area");e&&(e.innerHTML=`
                <div class="vd-loading-messages">
                    <div class="vd-spinner"></div>
                    <p>Загрузка сообщений...</p>
                </div>
            `)}escapeHtml(e){if(!e)return"";const t=document.createElement("div");return t.textContent=e,t.innerHTML}escapeAttribute(e){return this.escapeHtml(e).replace(/"/g,"&quot;").replace(/'/g,"&#39;")}escapeRegex(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}getUserAvatarUrl(e){return e&&(e.photo?.thumbnails?.find(e=>"thumb100"===e.type)?.url||e.photo?.url)||"https://static.vinted.com/assets/no-photo/user-clothing/system-photo/default.png"}validateMessageInput(e){e=e.trim();return e?1e3<e.length?{valid:!1,error:"Сообщение слишком длинное (максимум 1000 символов)."}:{valid:!0,text:e}:{valid:!1,error:"Сообщение не может быть пустым."}}destroy(){this.removeAllEventListeners(),console.log("✅ Messages UI Utils bereinigt")}}