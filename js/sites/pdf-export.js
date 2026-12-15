function escapeValue(e){return Helper.escapeHtml(String(e??""))}async function getConversation(){var e=new URLSearchParams(window.location.search).get("conversationId");if(!e)return{conversation:null,reason:"empty"};var{conversation:t,reason:n}=await Conversation.fetchSingleFresh(e);if(t?.messages?.length)return{conversation:t};var a=n||"empty",t=await Conversation.getCachedSingle(e),n=Boolean(t?.messages?.length);return await logExportFailure(e,a,n),n?{conversation:t,fromCache:!0,reason:a}:{conversation:null,reason:a}}async function logExportFailure(e,t,n){if("undefined"!=typeof Log)try{await Log.add(`[PDF-Export] Konversation ${e} nicht abrufbar (${t}) · `+(n?"gespeicherter Verlauf genutzt":"kein gespeicherter Verlauf"))}catch(e){console.warn("[PDF-Export] Fehlerprotokoll konnte nicht geschrieben werden:",e)}}function getLoadErrorMessage(e){return["no-user","no-login","http-401","http-403"].includes(e)?"Nachricht konnte nicht geladen werden. Bitte prüfe den Login bei Kleinanzeigen und versuche es erneut.":"http-404"===e||"empty"===e?"Kleinanzeigen stellt diese Unterhaltung nicht mehr bereit, und es ist kein gespeicherter Verlauf vorhanden.":"Kleinanzeigen ist gerade nicht erreichbar. Bitte versuche es später erneut."}function hideLoading(){const e=document.getElementById("loadingDashboard");e&&(e.classList.add("d-none"),$("#loadingDashboard").fadeOut("slow"))}function showExportError(e){const t=document.createElement("div");t.className="text-center p-5 text-danger",t.textContent=e,document.querySelector(".conversations-body").replaceChildren(t),hideLoading()}async function renderSingleImage(e){let t="";for(const n of e?.attachments||[]){const a=n?.gatewayUrl||n?.url;if(a){let e=!1;try{e=a.includes("gateway")?await Conversation.getMessageAttachmentBase64(a):a}catch(e){console.warn("[PDF-Export] Fehler beim Laden eines Bildes:",e)}e&&(e.startsWith("data:")||e.startsWith("https://"))?t+=`
            <div class="pdf-attachment">
                <img src="${escapeValue(e)}" class="img-thumbnail w-50" alt="Nachrichtenanhang">
            </div>
        `:(console.warn("[PDF-Export] Bild kann nicht geladen werden:",a),t+='<div class="pdf-attachment-error">Изображение не удалось загрузить</div>')}}return t}function waitForImage(a){const e=a.complete?Promise.resolve():new Promise(e=>{let t;var n=()=>{clearTimeout(t),e()};t=setTimeout(n,5e3),a.addEventListener("load",n,{once:!0}),a.addEventListener("error",n,{once:!0})});return e.then(()=>{if(a.decode)return a.decode().catch(()=>{})})}async function waitForImages(e){const t=Array.from(e.querySelectorAll("img"));await Promise.all(t.map(waitForImage))}function renderRatingRequest(e,t){return`
        <div class="pdf-system-message">
            ${e} · Automatische Nachricht: Kleinanzeigen bittet um eine Bewertung von ${t}
        </div>
    `}async function renderSingleConversation(e){var t,n,a,r,i=escapeValue(e.buyerName||"Unbekannt"),s=escapeValue(e.sellerName||"Unbekannt"),l="Buyer"===e.role,o=l?s:i;let c="";for(const d of e.messages||[])d&&(t=d.receivedDate?Helper.formatDate(new Date(d.receivedDate),!0)+" Uhr":"Unbekannt","INTERACTION_RATING"!==d.type?(n=escapeValue(d.textShort||d.text||"").replace(/(\r\n|\n|\r)/gm,"<br>"),a=await renderSingleImage(d),r="INBOUND"===d.boundness,c+=`
            <div class="message-content-wrapper">
                <div class="message ${r?"message-in":"message-out"}">
                    <div class="message-body">
                        <div class="message-content">
                            <div class="content">${n}</div>
                            ${a}
                        </div>
                        <div class="date">
                            ${r==l?s:i} | ${t}
                        </div>
                    </div>
                </div>
            </div>
        `):c+=renderRatingRequest(t,o));return c}function formatDate(){const e=new Date;return String(e.getDate()).padStart(2,"0")+`.${String(e.getMonth()+1).padStart(2,"0")}.`+e.getFullYear()}function formatPrice(e){e=Number(e);return!Number.isFinite(e)||e<=0?"-":(e/100).toLocaleString("de-DE",{style:"currency",currency:"EUR"})}function generateMetaHTML(e,t=!1){var n=escapeValue(e.adId),a=escapeValue(e.id),r=e.adTitle?escapeValue(e.adTitle):"-",i="OFFER"===e.adType?"Angebot":e.adType?"Gesuch":"-",s=e.buyerName?escapeValue(e.buyerName):"-",l=e.sellerName?escapeValue(e.sellerName):"-",o=escapeValue(e.userIdBuyer),c=escapeValue(e.userIdSeller);return`
        <ul class="list-group">
            <li class="list-group-item">Сообщение от: www.kleinanzeigen.de</li>
            <li class="list-group-item">Создано с: <img src="/images/Logo.svg" width="22" height="22" />Расширенные объявления (<a href="https://www.kleinanzeigen-enhanced.de" target="_blank">www.kleinanzeigen-enhanced.de</a>)</li>
            <li class="list-group-item">Anzeigen-Nr.: ${n} (<a href="https://www.kleinanzeigen.de/s-anzeige/${n}" target="_blank">www.kleinanzeigen.de/s-anzeige/${n}</a>)</li>
            <li class="list-group-item">Nachrichten-Nr.: ${a} (<a href="https://www.kleinanzeigen.de/m-nachrichten.html?conversationId=${a}" target="_blank">www.kleinanzeigen.de/m-nachrichten.html?conversationId=${a}</a>)</li>
            <li class="list-group-item">Anzeigentitel: ${r}</li>
            <li class="list-group-item">Anzeigentyp: ${i}</li>
            <li class="list-group-item">Käufername: ${s} (<a href="https://www.kleinanzeigen.de/s-bestandsliste.html?userId=${o}" target="_blank">www.kleinanzeigen.de/s-bestandsliste.html?userId=${o}</a>)</li>
            <li class="list-group-item">Verkäufername: ${l} (<a href="https://www.kleinanzeigen.de/s-bestandsliste.html?userId=${c}" target="_blank">www.kleinanzeigen.de/s-bestandsliste.html?userId=${c}</a>)</li>
            <li class="list-group-item">Anzeigenpreis: ${formatPrice(e.adPriceInEuroCent)}</li>
            <li class="list-group-item">Dieses Dokument wurde erstellt am: ${formatDate()}</li>
            ${t?'<li class="list-group-item">Примечание. Объявления в настоящее время не предоставляют подобные развлечения. История берется из последнего состояния, загруженного на панель мониторинга.</li>':""}
        </ul>
    `}async function generate(){try{var{conversation:e,fromCache:t,reason:n}=await getConversation();if(!e?.messages?.length)return void showExportError(getLoadErrorMessage(n));var a=generateMetaHTML(e,t),r=await renderSingleConversation(e);const i=document.querySelector(".conversations-body");i.innerHTML='<center><h2 class="py-4">Информация о новостях</h2></center>'+a+'<center><h2 class="py-4">История сообщений</h2></center>'+r,await waitForImages(i),hideLoading(),await Helper.asyncTimeout(300),window.print()}catch(e){console.error("[PDF-Export] Fehler:",e),showExportError("Fehler beim Generieren des PDFs. Bitte versuche es erneut.")}}generate();