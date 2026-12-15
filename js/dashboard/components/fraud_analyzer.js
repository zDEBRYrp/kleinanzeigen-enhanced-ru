class FraudAnalyzer{apiBaseUrl=AI_PLATFORM_SERVICE_SERVER_URL;selectedRating=null;currentAnalysisResult=null;activeConversation=null;_feedbackEventsInitialized=!1;init(e){this.activeConversation=e,this.initializeModal()}initializeModal(){document.getElementById("fraudAnalysisModal")||(document.body.insertAdjacentHTML("beforeend",`
            <div class="modal fade" id="fraudAnalysisModal" tabindex="-1" role="dialog" aria-labelledby="fraudAnalysisModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="fraudAnalysisModalLabel">Анализ мошенничества <span class="badge badge-warning ml-1">Бета</span></h5>
                            <button type="button" class="btn btn-link" data-dismiss="modal" aria-label="Закрыть">
                                <i class="bi bi-x-lg text-secondary" style="font-size:1.5em"></i>
                            </button>
                        </div>
                        <div class="modal-body">
                            <!-- Analyse-Bereich -->
                            <div id="fraudAnalysisLoading" class="text-center">
                                <div class="spinner-border text-warning mb-3" role="status">
                                    <span class="sr-only">Анализируйте...</span>
                                </div>
                                <p>Сообщения анализируются...</p>
                            </div>
                            
                            <!-- Platz für die Benutzerhistorie-Infobox -->
                            <div id="userHistoryInfobox" class="d-none"></div>
                            
                            <div id="fraudAnalysisResult" class="d-none">
                                <div id="fraudResultHeader" class="alert mb-3 text-center">
                                    <h5 id="fraudResultTitle" class="mb-0"></h5>
                                </div>
                                <div id="fraudResultReasons" class="mb-3">
                                    <h6>Причина:</h6>
                                    <ul id="fraudReasonsList"></ul>
                                </div>
                                <div class="alert alert-secondary small mt-5">
                                    <p class="mb-0">
                                        Diese Analyse dient lediglich als Orientierungshilfe und kann keine 100%ige Sicherheit bieten. Bitte triff Entscheidungen stets mit gesundem Menschenverstand. Kleinanzeigen-Enhanced übernimmt keine Haftung für die Richtigkeit der Einschätzung.
                                    </p>
                                </div>
                            </div>
                            
                            <!-- Feedback-Bereich, initial versteckt -->
                            <div id="fraudFeedbackSection" class="border-top pt-3 mt-3 d-none">
                                <h6 class="text-center mb-3">Насколько полезен был этот анализ?</h6>
                                <div class="text-center mb-3">
                                    <div class="feedback-rating-group d-flex justify-content-center">
                                        <button type="button" id="feedback-positive" class="btn btn-outline-success mx-1 feedback-rating" data-rating="positive">
                                            <i class="bi bi-emoji-smile"></i> Hilfreich
                                        </button>
                                        <button type="button" id="feedback-neutral" class="btn btn-outline-secondary mx-1 feedback-rating" data-rating="neutral">
                                            <i class="bi bi-emoji-neutral"></i> Neutral
                                        </button>
                                        <button type="button" id="feedback-negative" class="btn btn-outline-danger mx-1 feedback-rating" data-rating="negative">
                                            <i class="bi bi-emoji-frown"></i> Nicht hilfreich
                                        </button>
                                    </div>
                                </div>
                                
                                <div class="form-group">
                                    <label for="feedbackComment">Комментарий (необязательно):</label>
                                    <textarea class="form-control" id="feedbackComment" rows="2" placeholder="Что мы можем улучшить?"></textarea>
                                </div>
                                
                                <div id="feedbackSuccess" class="alert alert-success d-none">
                                    Vielen Dank für dein Feedback! Es hilft uns, die Betrugsanalyse zu verbessern.
                                </div>
                                
                                <div id="feedbackError" class="alert alert-danger d-none">
                                    Es ist ein Fehler aufgetreten. Bitte versuche es später erneut.
                                </div>
                                
                                <div class="text-right">
                                    <button type="button" class="btn btn-primary" id="submitFeedback" disabled>Отправить отзыв</button>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Закрыть</button>
                        </div>
                    </div>
                </div>
            </div>`),this.initFeedbackEvents(),$("#fraudAnalysisModal").on("hidden.bs.modal",()=>{this._feedbackEventsInitialized=!1}))}async startFraudAnalysis(e,t){if(this.activeConversation=e,!this.activeConversation)return this.showFraudAnalysisLoading(),void this.showFraudAnalysisError();e=this.activeConversation.getAttribute("data-conversation-id");if(!e)return this.showFraudAnalysisLoading(),void this.showFraudAnalysisError();if(!await Storage.get("fraud_analysis_confirmed")){if(!await Confirm("⚠️ Hinweis zur KI-Analyse",{hint:"История чата отправляется на внешний ИИ для оценки. Анализ служит исключительно для оценки возможных попыток мошенничества. Переданные данные не будут использоваться для обучения. Персональные данные не сохраняются. Дополнительную информацию вы можете найти в нашей декларации о защите данных: www.kleinanzeigen-enhanced.de/datenschutzerklaerung.",yesButtonTitle:"Zustimmen & Fortfahren",noButtonTitle:"Abbrechen"}))return;await Storage.set("fraud_analysis_confirmed",!0)}this.showFraudAnalysisLoading();try{var n=await t(e,!1);if(!n)throw new Error("Konversation konnte nicht geladen werden");var s="Seller"===n.role?n.userIdBuyer:n.userIdSeller,a=await this.collectUserInteractionHistory(s,e);this.displayUserHistoryInfobox(a);var i=this.prepareChatDataForAnalysis(n),r=await this.analyzeChatWithAI(i);this.showFraudAnalysisResult(r),"undefined"!=typeof AITransferCounter&&"function"==typeof AITransferCounter.trackUsage&&AITransferCounter.trackUsage(AITransferCounter.EVENTS?.FRAUD_DETECTION||"ai_fraud_detection")}catch(e){console.error("Fehler bei der Betrugsanalyse:",e),this.showFraudAnalysisError()}}showFraudAnalysisLoading(){this.initializeModal(),this.selectedRating=null;const e=document.getElementById("userHistoryInfobox");e&&(e.innerHTML="",e.classList.add("d-none"));const t=document.getElementById("resultSuccessMessage");t?.remove(),document.getElementById("fraudAnalysisResult").classList.add("d-none"),document.getElementById("fraudAnalysisLoading").classList.remove("d-none"),document.getElementById("fraudFeedbackSection").classList.add("d-none"),$("#fraudAnalysisModal").modal("show")}showFraudAnalysisError(){this.hideFraudAnalysisLoading();const e=document.getElementById("fraudAnalysisResult");e.classList.remove("d-none"),e.innerHTML=`
            <div class="alert alert-danger text-center">
                <h5 class="mb-3">Анализ не удалось провести</h5>
                <p>Пожалуйста, повторите попытку позже.</p>
            </div>
        `,document.getElementById("fraudFeedbackSection").classList.add("d-none")}hideFraudAnalysisLoading(){document.getElementById("fraudAnalysisLoading").classList.add("d-none")}prepareChatDataForAnalysis(e){const t=e.messages||[];var n=e.buyerRegistrationDate||"",s=e.sellerRegistrationDate||"";const a=e.role||"";n="Seller"===a?this.formatDate(n):this.formatDate(s),s=e.adPriceInEuroCent?(e.adPriceInEuroCent/100).toFixed(2):"0.00";const i=t.map(e=>{var t="OUTBOUND"===e.boundness,n="Buyer"===a?"Verkäufer":"Käufer";return`[${t?"Ich":n}] (${new Date(e.receivedDate).toLocaleString("de-DE")}): `+e.textShort});return{adTitle:e.adTitle||"",adStatus:"DELETED"===e.adStatus?"Gelöscht":"",adPrice:s,adId:e.adId||"",role:a,partnerRegistrationDate:n,messageCount:t.length,chatText:i.join("\n\n"),metadata:{adId:e.adId,messageCount:t.length,role:a}}}async collectUserInteractionHistory(t,n){const e=await Storage.get("ebay_conversations")||[],s=await Storage.get("ebay_single_conversations")||[],a=e.filter(e=>(e.userIdBuyer===t||e.userIdSeller===t)&&e.id!==n);a.sort((e,t)=>new Date(t.receivedDate)-new Date(e.receivedDate));const i=[];for(const d of a){var r=s.find(e=>e.id===d.id),r={id:d.id,date:new Date(d.receivedDate),role:d.userIdBuyer===t?"Käufer":"Verkäufer",adTitle:d.adTitle||"Unbekannter Titel",adId:d.adId,adPrice:d.adPriceInEuroCent?(d.adPriceInEuroCent/100).toFixed(2)+"€":"Kein Preis",messageCount:r?.messages?.length||0,lastMessage:0<r?.messages?.length&&r.messages[r.messages.length-1]?.textShort||"Keine Nachricht gefunden"};i.push(r)}return{userId:t,conversationCount:a.length,lastInteraction:0<a.length?new Date(a[0].receivedDate):null,conversations:i}}createUserHistoryInfoboxHTML(e){if(!e||!e.conversationCount)return`
                <div class="user-history-infobox alert alert-info mt-3 mb-3 p-3">
                    <p class="mb-0"><i class="bi bi-info-circle"></i> Предыдущих разговоров с этим пользователем не найдено.</p>
                </div>
            `;const t=e=>{if(!e)return"Unbekannt";e=Math.abs(new Date-e),e=Math.floor(e/864e5);return 0===e?"heute":1===e?"gestern":`vor ${e} Tagen`},n=e=>{return e?e.getDate().toString().padStart(2,"0")+`.${(e.getMonth()+1).toString().padStart(2,"0")}.`+e.getFullYear():"Unbekannt"};return`
            <div class="user-history-infobox alert alert-info mt-3 mb-3 p-3">
                <div class="d-flex justify-content-between align-items-center">
                    <p class="mb-0">
                        <i class="bi bi-clock-history mr-1"></i> 
                        <b>${1===e.conversationCount?"vorherige Unterhaltung":e.conversationCount+" vorherige Unterhaltungen"}</b>, 
                        zuletzt am <b>${n(e.lastInteraction)}</b> (${t(e.lastInteraction)})
                        <a href="#" id="showMoreHistoryBtn" class="ml-2">Показать детали</a>
                    </p>
                </div>
                
                <div id="historyDetails" class="mt-3 d-none">
                    <p class="mb-2"><b>Предыдущие разговоры:</b></p>
                    <ul class="pl-3 mb-0">
                        ${e.conversations.slice(0,3).map(e=>`
                            <li>
                                <b>${n(e.date)}</b> (${t(e.date)}): 
                                ${e.adTitle} - 
                                <span class="badge ${"Käufer"===e.role?"badge-primary":"badge-success"}">${"Käufer"===e.role?"Du warst Verkäufer":"Du warst Käufer"}</span>
                            </li>
                        `).join("")}
                    </ul>
                </div>
            </div>
        `}displayUserHistoryInfobox(e){const t=document.getElementById("userHistoryInfobox");t&&(t.innerHTML=this.createUserHistoryInfoboxHTML(e),t.classList.remove("d-none"),this.initHistoryToggleEvent())}initHistoryToggleEvent(){const n=document.getElementById("showMoreHistoryBtn");n&&n.addEventListener("click",e=>{e.preventDefault();const t=document.getElementById("historyDetails");t&&(e=t.classList.contains("d-none"),t.classList.toggle("d-none"),n.textContent=e?"Details ausblenden":"Details anzeigen")})}formatDate(e){if(!e)return"Unbekannt";try{const t=new Date(e);return t.toLocaleDateString("de-DE")}catch(e){return"Ungültiges Datum"}}async analyzeChatWithAI(e){var t=this.apiBaseUrl+"/api/fraud-analyze";try{const s=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json","X-KE-Api-Key":await Storage.get("ai.service_key")||""},body:JSON.stringify({type:"chat",chatData:e,metadata:{url:e.url,messageCount:e.messageCount,adId:e.adId}})});if(!s.ok)throw"function"==typeof trackAiFailure&&trackAiFailure("fraud-analyze",s.status),new Error("Analyse-Service nicht erreichbar");var n=await s.json();if(!n.result)throw new Error("Keine Analyseergebnisse vom Server erhalten");return n.result}catch(e){throw console.error("API request failed"),"function"==typeof trackAiFailure&&/fetch|network|timeout/i.test(e?.message||"")&&trackAiFailure("fraud-analyze",e),new Error("Analyse konnte nicht durchgeführt werden")}}showFraudAnalysisResult(t){this.currentAnalysisResult=t,document.getElementById("fraudAnalysisLoading").classList.add("d-none");const e=document.getElementById("fraudAnalysisResult");e.classList.remove("d-none");const n=document.getElementById("fraudResultHeader"),s=document.getElementById("fraudResultTitle");n.className="alert mb-3 text-center";var a={"Völlig unbedenklich":{class:"alert-success",icon:"shield-check",text:"Völlig unbedenklich"},"Überwiegend unbedenklich":{class:"alert-success",icon:"shield-check",text:"Überwiegend unbedenklich"},"Leicht verdächtig":{class:"alert-info",icon:"info-circle",text:"Leicht verdächtig"},"Deutlich verdächtig":{class:"alert-warning",icon:"exclamation-triangle",text:"Deutlich verdächtig"},"Betrug sehr wahrscheinlich":{class:"alert-danger",icon:"shield-x",text:"Betrug sehr wahrscheinlich"}}[t.category]||{class:"alert-secondary",icon:"question-circle",text:t.category||"Unbekannte Kategorie"};n.classList.add(a.class),s.innerHTML=`<i class="bi bi-${a.icon}"></i> `+a.text;const i=document.getElementById("fraudReasonsList");if(i.innerHTML="",0<t.reasons?.length)for(const r of t.reasons){const d=document.createElement("li");d.innerHTML=r.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br>"),i.appendChild(d)}else{const l=document.createElement("li");l.textContent="Никаких конкретных причин не указано.",i.appendChild(l)}if(0<t.tips?.length){let e=document.getElementById("fraudResultTips");if(e)document.getElementById("fraudTipsList").innerHTML="";else{e=document.createElement("div"),e.id="fraudResultTips",e.className="mb-3";const c=document.createElement("h6");c.textContent="Советы:",e.appendChild(c);const u=document.createElement("ul");u.id="fraudTipsList",e.appendChild(u),document.getElementById("fraudResultReasons").after(e)}const o=document.getElementById("fraudTipsList");for(const m of t.tips){const b=document.createElement("li");b.innerHTML=m.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br>"),o.appendChild(b)}}setTimeout(()=>{document.getElementById("fraudFeedbackSection").classList.remove("d-none"),this.resetFeedbackForm()},1500)}initFeedbackEvents(){this._feedbackEventsInitialized||(this._feedbackEventsInitialized=!0,setTimeout(()=>{const t={positive:document.getElementById("feedback-positive"),neutral:document.getElementById("feedback-neutral"),negative:document.getElementById("feedback-negative")};if(!t.positive||!t.neutral||!t.negative)return console.warn("FraudAnalyzer: Feedback-Buttons nicht gefunden"),void(this._feedbackEventsInitialized=!1);const n={positive:{activeClass:"btn-success",inactiveClass:"btn-outline-success"},neutral:{activeClass:"btn-secondary",inactiveClass:"btn-outline-secondary"},negative:{activeClass:"btn-danger",inactiveClass:"btn-outline-danger"}};Object.keys(t).forEach(e=>{t[e].addEventListener("click",()=>{t.positive.classList.remove("btn-success"),t.positive.classList.add("btn-outline-success"),t.neutral.classList.remove("btn-secondary"),t.neutral.classList.add("btn-outline-secondary"),t.negative.classList.remove("btn-danger"),t.negative.classList.add("btn-outline-danger"),t[e].classList.remove(n[e].inactiveClass),t[e].classList.add(n[e].activeClass),this.selectedRating=e,document.getElementById("submitFeedback").disabled=!1})});const e=document.getElementById("submitFeedback");e&&e.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),this.submitFeedback()})},100))}resetFeedbackForm(){document.getElementById("fraudFeedbackSection").classList.remove("d-none"),document.getElementById("resultSuccessMessage")?.remove();[{id:"feedback-positive",removeClass:"btn-success",addClass:"btn-outline-success"},{id:"feedback-neutral",removeClass:"btn-secondary",addClass:"btn-outline-secondary"},{id:"feedback-negative",removeClass:"btn-danger",addClass:"btn-outline-danger"}].forEach(e=>{const t=document.getElementById(e.id);t&&(t.classList.remove(e.removeClass),t.classList.add(e.addClass))}),this.selectedRating=null,document.getElementById("feedbackComment").value="",document.getElementById("submitFeedback").disabled=!0,document.getElementById("feedbackSuccess").classList.add("d-none"),document.getElementById("feedbackError").classList.add("d-none")}async submitFeedback(){if(this.selectedRating&&!this._isSubmittingFeedback){this._isSubmittingFeedback=!0;var e=document.getElementById("feedbackComment").value;const s=document.getElementById("submitFeedback");var t=s.innerHTML;s.disabled=!0,s.innerHTML='<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Wird gesendet...';try{const a=await fetch(this.apiBaseUrl+"/api/fraud-feedback",{method:"POST",headers:{"Content-Type":"application/json","X-KE-Api-Key":await Storage.get("ai.service_key")||""},body:JSON.stringify({rating:this.selectedRating,comment:e,originalAnalysis:this.currentAnalysisResult})});if(!a.ok)throw new Error("Netzwerkfehler beim Senden des Feedbacks");var n=await a.json();if(!n.success)throw new Error(n.message||"Unbekannter Fehler");{document.getElementById("fraudFeedbackSection").classList.add("d-none");const i=document.getElementById("fraudAnalysisResult");document.getElementById("resultSuccessMessage")?.remove();const r=document.createElement("div");r.id="resultSuccessMessage",r.className="alert alert-success mt-3",r.innerHTML='<i class="bi bi-check-circle"></i> Vielen Dank für dein Feedback!',i.appendChild(r),"function"==typeof analytics&&analytics("submitFraudFeedback",this.selectedRating)}}catch(e){console.error("Fehler beim Senden des Feedbacks:",e),document.getElementById("feedbackError").classList.remove("d-none"),document.getElementById("feedbackSuccess").classList.add("d-none")}finally{s.innerHTML=t,s.disabled=!1,this._isSubmittingFeedback=!1}}}}