const facebookAutofillItem={async base64ToBlob(e){const t=await fetch(e);return t.blob()},async addImagesToFileInput(e){const t=document.querySelector('input[type="file"]');if(!t)return console.log("Datei-Input nicht gefunden"),0;const n=new DataTransfer;for(var r of e)try{var o=await this.base64ToBlob(r),a=`image_${Date.now()}.jpg`,i=new File([o],a,{type:o.type});n.items.add(i)}catch(e){console.error("Fehler beim Verarbeiten des Base64-Bildes:",e)}t.files=n.files;e=new Event("change",{bubbles:!0});return t.dispatchEvent(e),n.files.length},setReactInputValue(e,t){if(t&&void 0!==t){const n=Object.getOwnPropertyDescriptor((e instanceof HTMLTextAreaElement?window.HTMLTextAreaElement:window.HTMLInputElement).prototype,"value").set;n.call(e,t);t=new Event("input",{bubbles:!0});e.dispatchEvent(t)}},showFeedbackForm(){KEModal.fire({html:`
                <a href="https://www.youtube.com/watch?v=nhC22YJkvjo" 
                   target="_blank"
                   class="tutorial-link"
                   style="
                    display: block;
                    margin-bottom: 20px;
                    padding: 15px;
                    background-color: #f8f9fa;
                    border-radius: 8px;
                    text-decoration: none;
                    cursor: pointer;
                    transition: all 0.2s ease;
                ">
                    <div style="
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 12px;
                        color: #333;
                        font-size: 16px;
                        font-weight: 500;
                    ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" style="fill: #ff0000;">
                            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                        </svg>
                        Video-Anleitung auf YouTube ansehen
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" style="fill: currentColor;" class="external-link-icon">
                            <path d="M21 13v10h-21v-19h12v2h-10v15h17v-8h2zm3-12h-10.988l4.035 4-6.977 7.07 2.828 2.828 6.977-7.07 4.125 4.172v-11z"/>
                        </svg>
                    </div>
                </a>
                <div style="width: 100%; height: 1px; background: #e0e0e0; margin: 20px 0;"></div>
                <iframe id="feedback-form" src="https://docs.google.com/forms/d/e/1FAIpQLSdJJXLuI1aaLWuUproGNr-lGpTT4G1rkdSBCbKsfFfFUvq6pQ/viewform?embedded=true" style="width:100%; height:80vh; border:none;">Загрузка…</iframe>
            `,width:"60%",confirmButtonText:"Закрыть",confirmButtonColor:"#e90189",didOpen:e=>{const t=e.querySelector("#feedback-form");t.style.height=.7*window.innerHeight+"px";const n=e.querySelector(".tutorial-link");n.addEventListener("mouseenter",()=>{n.style.backgroundColor="#f0f0f0",n.style.color="#e90189"}),n.addEventListener("mouseleave",()=>{n.style.backgroundColor="#f8f9fa",n.style.color="#333"})}})},addButtons(t){this.removeButtons();const e=document.createElement("div");e.id="facebook-marketplace-extension-buttons",e.style.cssText=`
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 999;
            display: flex;
            gap: 10px;
        `;const n=document.createElement("button");n.textContent="Заполните объявление",n.style.cssText=`
            padding: 10px 20px;
            background-color: #e90189;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
        `,n.addEventListener("click",()=>{n.textContent="Загрузка...",n.disabled=!0,this.fillMarketplaceForm(t).finally(()=>{n.textContent="Заполните объявление",n.disabled=!1})});const r=document.createElement("button");r.textContent="Отмена",r.style.cssText=`
            padding: 10px 20px;
            background-color: #f0f0f0;
            color: #333;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
        `,r.addEventListener("click",async()=>{var e=t._keTransfer||{};this.recordTransferFunnel("cancelled",e,"user_cancelled"),await Storage.remove("facebookAdData"),this.removeButtons(),KEToast.info("Der Vorgang wurde abgebrochen und die Daten entfernt.",5e3)});const o=document.createElement("button");o.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 16 16"><path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94"/></svg>',o.style.cssText=`
            background-color: #f0f0f0;
            color: #e90189;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        `,o.addEventListener("click",this.showFeedbackForm),e.appendChild(n),e.appendChild(r),e.appendChild(o),document.body.appendChild(e)},removeButtons(){const e=document.getElementById("facebook-marketplace-extension-buttons");e&&e.remove()},findInputByLabel(e){for(const n of document.querySelectorAll("label")){const r=n.querySelector("span");var t=n.querySelector("input, textarea");if(r&&t&&r.textContent.trim().includes(e))return t}return null},async fillMarketplaceForm(n){try{const s=this.findInputByLabel("Bezeichnung");var r=this.findInputByLabel("Preis");const c=this.findInputByLabel("Beschreibung");var o=document.querySelector('input[type="file"][accept*="image"]');if(!(s&&r&&c&&o))throw new Error("Bitte wähle zuerst eine Kategorie aus, bevor du das Formular ausfüllst.");this.setReactInputValue(s,n.title),this.setReactInputValue(r,n.price),this.setReactInputValue(c,n.description);var a=s.value?.trim()===String(n.title||"").trim(),i=!n.description||0<c.value?.trim().length;let e=a&&i,t=!0;n?.images?.length&&await this.addImagesToFileInput(n.images)<=0&&(e=!1,t=!1),await Storage.remove("facebookAdData");var l=n._keTransfer||{};if(e)try{chrome.runtime.sendMessage({action:"recordValueMetric",event:{operationId:l.operationId,type:"listing_transfer",stage:"prepared",source:l.source||"kleinanzeigen",target:"facebook",mode:l.mode||"simple",publicationState:"not_confirmed",quantity:1}}).catch(e=>console.warn("[Facebook] Messereignis wurde verworfen:",e))}catch(e){console.warn("[Facebook] Messereignis wurde verworfen:",e)}else this.recordTransferFunnel("failed",l,a?i?t?"form_verification":"images_failed":"description_empty":"title_mismatch");KEToast.success("Die Daten wurden erfolgreich übernommen.",5e3)}catch(e){this.recordTransferFunnel("failed",n._keTransfer||{},e?.message||"unknown"),KEToast.error(e.message||"Ein unbekannter Fehler ist aufgetreten.",8e3)}},recordTransferFunnel(e,t={},n="not_applicable"){try{chrome.runtime.sendMessage({action:"recordValueMetricFunnel",event:{type:"listing_transfer",stage:e,source:t.source||"unknown",target:"facebook",mode:t.mode||"simple",reason:n}}).catch(()=>{})}catch(e){}},async init(){try{var e=await Storage.get("facebookAdData");if(!e||0===Object.keys(e).length)return;if(this.addButtons(e),await Storage.get("facebookMarketplaceInitialPopup"))return;var t=e.sourcePlatform||"Kleinanzeigen.de";await KEModal.fire({icon:"info",title:`Daten von ${t} geladen`,html:`
                    <p>Deine Anzeige von ${t} kann jetzt auf Facebook Marketplace übertragen werden.</p>
                    <p>Вот как вы это делаете:</p>
                    <ol style="text-align: left; margin-top: 10px;">
                        <li>Выберите категорию для вашего объявления.</li>
                        <li>Нажмите на кнопку «Заполнить объявление», чтобы автоматически перенести данные.</li>
                    </ol>
                    <div style="margin: 15px auto; text-align: center;">
                        <label style="display: inline-flex; align-items: center; gap: 5px; cursor: pointer;">
                            <input type="checkbox" id="dontShowAgain">
                            <span>Больше не показывать это сообщение</span>
                        </label>
                    </div>
                    <small style="margin-top: 15px; display: block; font-size: 0.7em;">
                        Für weitere Informationen siehe unsere 
                        <a href="https://kleinanzeigen-enhanced.de/anleitung/plattformen/#1-toc-title" 
                           target="_blank" style="color: #e90189;">
                            detaillierte Anleitung
                        </a>.
                    </small>
                `,confirmButtonColor:"#e90189",confirmButtonText:"понял",allowOutsideClick:!0,allowEscapeKey:!0,didOpen:e=>{const t=e.querySelector("#dontShowAgain");t&&t.addEventListener("change",async e=>{e.target.checked?await Storage.set("facebookMarketplaceInitialPopup",!0):await Storage.remove("facebookMarketplaceInitialPopup")})}})}catch(e){console.error("Fehler beim Laden der Erweiterung:",e),KEToast.error("Fehler beim Initialisieren der Erweiterung.")}}};