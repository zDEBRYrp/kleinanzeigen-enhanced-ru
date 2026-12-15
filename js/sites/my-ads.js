class MyAds{constructor(){this.settings=null,this.savedTemplates=[],this.savedAdIds=new Set,this.maxTemplates="undefined"!=typeof MAX_TEMPLATES_FREE?MAX_TEMPLATES_FREE:50,this.inventoryLimitReached=!1,this.init()}async init(){await this.loadSettings(),await this.loadSavedInventoryIndex(),this.addStyles(),this.setupAdListObserver(),this.setupStorageObserver(),this.initEvents()}async loadSettings(){try{this.settings=await Storage.get("settings")||{}}catch(e){console.error("Fehler beim Laden der Einstellungen:",e),this.settings={}}}getVisiblePlatforms(){return PlatformRegistry.visible(this.settings)}getRuntimeUrl(e){return chrome.runtime.getURL(e)}async loadSavedInventoryIndex(){try{var[e,t]=await Promise.all([Template.get(null),this.getMaxTemplates()]);this.maxTemplates=t,this.updateSavedInventoryIndex(e)}catch(e){console.error("Fehler beim Laden des Inventar-Status:",e),this.updateSavedInventoryIndex([])}}async getMaxTemplates(){var e=await Storage.get("maxTemplates"),e=Number(e);return Number.isFinite(e)?e:"undefined"!=typeof MAX_TEMPLATES_FREE?MAX_TEMPLATES_FREE:50}updateSavedInventoryIndex(e){this.savedTemplates=Template.ensureArray?Template.ensureArray(e):Array.isArray(e)?e:[],this.savedAdIds=new Set,this.savedTemplates.forEach(e=>{this.addSavedAdId(e.adId),this.addSavedAdId(e.sourceAdId),this.addSavedAdId(e.data?.adId),this.addSavedAdId(e.data?.adid)}),this.updateInventoryCapacityState()}updateInventoryCapacityState(){this.inventoryLimitReached=Number.isFinite(this.maxTemplates)&&this.savedTemplates.length>=this.maxTemplates}canCreateInventoryEntry(e,t){return!!this.isAdSaved(e,t)||!this.inventoryLimitReached}async showInventoryLimitReached(){var e=this.savedTemplates.length,t=this.maxTemplates;"function"==typeof analytics&&analytics("templateLimitReached","view"),"function"==typeof trackGateShown&&trackGateShown("template_limit");const a=await Storage.get("user.plan");var n="string"==typeof a&&""!==a&&"FREE"!==a.toUpperCase(),i=n?"Upgrade vornehmen":"Lizenz kaufen",r=n?"https://kleinanzeigen-enhanced.de/anleitung/abonnement-upgrade-downgrade/":"https://kleinanzeigen-enhanced.de/#preise",n=`
            <p>Du hast ${e} von ${t} Artikeln im Inventar gespeichert.</p>
            <p>Новые объявления нельзя сохранить обратно в инвентарь, пока вы не удалите элементы или не увеличите лимит.</p>
            <p>${n?"Mit einem Abo-Upgrade erhöhst du dein Limit.":"Mit einer Lizenz erhöhst du dein Limit."}</p>
            <div class="modal-dialog--buttons">
                <button id="ke-inventory-limit-close" type="button" class="button-secondary">Закрыть</button>
                <a id="ke-decision-submit" href="${r}" target="_blank" rel="noopener noreferrer">${i}</a>
            </div>
        `;if("undefined"!=typeof Modal){document.getElementById("ke-inventory-limit-modal")?.remove();const s=new Modal("ke-inventory-limit-modal","Inventar-Limit erreicht",n,"",!1);s.modal_ele?.querySelector("#ke-inventory-limit-close")?.addEventListener("click",e=>{e.preventDefault(),s.close()}),s.modal_ele?.querySelectorAll('a[target="_blank"]').forEach(e=>{e.addEventListener("click",()=>{"function"==typeof analytics&&analytics("templateLimitUpgradeClick","click"),"function"==typeof trackGateCtaClick&&trackGateCtaClick("template_limit"),setTimeout(()=>s.close(),0)})})}else alert(`Inventar-Limit erreicht (${e}/${t}). ${i}: `+r,"","warning")}addSavedAdId(e){e=this.normalizeAdId(e);e&&this.savedAdIds.add(e)}normalizeAdId(e){return null!=e&&String(e).trim()||null}normalizeTitle(e){const t=this.cleanAdTitle(e);return t?t.toLowerCase():null}isAdSaved(e,t){var a=this.normalizeAdId(e);return!(!a||!this.savedAdIds.has(a))||!!this.findSavedTemplate(e,t)}findSavedTemplate(e,t){return this.findSavedTemplateMatch(e,t)?.template||null}findSavedTemplateMatch(t,a){return this.savedTemplates.map(e=>this.getTemplateMatchInfo(e,t,a)).filter(e=>e.idMatch).sort((e,t)=>t.score!==e.score?t.score-e.score:t.timestamp-e.timestamp)[0]||null}findOpenableTemplate(e,t){return this.findSavedTemplate(e,t)}findTemplateByTitle(e){const t=this.normalizeTitle(e);return t&&this.savedTemplates.find(e=>this.getTemplateTitles(e).includes(t))||null}getTemplateAdIds(e){return[e?.adId,e?.sourceAdId,e?.data?.adId,e?.data?.adid].map(e=>this.normalizeAdId(e)).filter(Boolean)}getTemplateTitles(e){return[e?.title,e?.data?.title].map(e=>this.normalizeTitle(e)).filter(Boolean)}templateMatchesAd(e,t,a){return this.getTemplateMatchInfo(e,t,a).matched}getTemplateMatchInfo(e,t,a){var n=this.normalizeAdId(t);const i=this.getTemplateAdIds(e);var r=this.normalizeTitle(a);const s=this.getTemplateTitles(e);var o=!!n&&i.includes(n),d=!!r&&s.includes(r),l=o,t=this.getTemplateImageReferences(e).length,a=this.getTemplateTimestamp(e);let c=0;return o&&(c+=1e5),d&&(c+=5e3),t&&(c+=1e3+Math.min(t,40)),{template:e,matched:l,reason:o?"adId":"none",idMatch:o,titleMatch:d,normalizedAdId:n,normalizedTitle:r,templateAdIds:i,templateTitles:s,imageReferenceCount:t,timestamp:a,score:c}}getTemplateTimestamp(e){return Number(e?.updated_at||e?.updatedAt||e?.created_at||e?.createdAt||0)||0}getTemplateImageReferences(e){const a=[],n=t=>{var e;t&&("string"!=typeof t?Array.isArray(t)?t.forEach(n):"object"==typeof t&&["dynamicRuleXXLargeUrl","dynamicRuleXLargeUrl","dynamicRuleLargeUrl","dynamicRuleThumbnailUrl","url","src","imageUrl","thumbnailUrl"].forEach(e=>n(t[e])):(e=t.trim(),/^(https?:\/\/|data:image\/)/i.test(e)&&a.push(e)))};return n(e?.images),n(e?.image),n(e?.adImage),n(e?.pictures),n(e?.data?.images),n(e?.data?.image),Object.entries(e?.data||{}).forEach(([e,t])=>{(e.startsWith("adImages[")||e.startsWith("images["))&&n(t)}),a.filter((e,t,a)=>a.indexOf(e)===t)}logTemplateMatch(e,t,a,n){var i;t?console.info(`[KE MyAds] ${e}: Inventar-Verknüpfung`,{adId:a,title:n,matchReason:t.reason,idMatch:t.idMatch,titleMatch:t.titleMatch,templateId:t.template?.id,templateTitle:t.template?.title||t.template?.data?.title,templateAdIds:t.templateAdIds,templateTitles:t.templateTitles,imageReferenceCount:t.imageReferenceCount,updatedAt:t.template?.updated_at||t.template?.updatedAt,createdAt:t.template?.created_at||t.template?.createdAt}):(t=(i=this.normalizeTitle(n))?this.savedTemplates.map(e=>this.getTemplateMatchInfo(e,a,n)).filter(e=>e.titleMatch).slice(0,10).map(e=>({templateId:e.template?.id,templateTitle:e.template?.title||e.template?.data?.title,templateAdIds:e.templateAdIds,imageReferenceCount:e.imageReferenceCount})):[],console.info(`[KE MyAds] ${e}: keine Inventar-Verknüpfung`,{adId:a,title:n,normalizedTitle:i,titleCandidates:t}))}setupStorageObserver(){chrome.storage?.onChanged&&chrome.storage.onChanged.addListener((e,t)=>{"local"===t&&(e.ad_templates&&(this.updateSavedInventoryIndex(e.ad_templates.newValue||[]),this.refreshSaveButtonStates()),e.settings&&this.onSettingsChanged(e.settings.newValue||{}))})}onSettingsChanged(e){var t=PlatformRegistry.diffVisibility(this.settings,e);this.settings=e,t.length&&this.refreshPlatformDropdowns()}refreshPlatformDropdowns(){document.querySelectorAll(".ke-myads-actions").forEach(e=>{var t=e.querySelector(".ke-myads-save-button[data-ad-id]")?.getAttribute("data-ad-id");e.querySelector(".ke-myads-platform-dropdown")?.remove(),!t||(t=this.createPlatformDropdownElement(t))&&e.appendChild(t)})}findAdTitle(e){if(!e)return null;var t=e.querySelector('h3 a[href*="/s-anzeige/"]'),t=this.getCleanElementText(t);if(t)return t;const a=e.querySelector('img[data-testid="ad-image"][alt]');t=this.cleanAdTitle(a?.getAttribute("alt"));if(t)return t;const n=e.querySelector('a[href*="/s-anzeige/"][aria-label]');t=this.cleanAdTitle(n?.getAttribute("aria-label"));if(t)return t;t=e.querySelector('a[href*="/s-anzeige/"]'),t=this.getCleanElementText(t);return t||this.cleanAdTitle(e.querySelector("img[alt]")?.getAttribute("alt"))}getCleanElementText(e){if(!e)return null;const t=e.cloneNode(!0);return t.querySelectorAll(".sr-only").forEach(e=>e.remove()),this.cleanAdTitle(t.textContent||e.textContent||e.innerText)}cleanAdTitle(e){if(!e)return null;e=e.toString().replace(/\s+/g," ").replace(/^Anzeige\s+/i,"").trim();return!e||e.length<2?null:e}addStyles(){if(!document.getElementById("ke-myads-styles")){const e=document.createElement("style");e.id="ke-myads-styles",e.textContent=`
            .ke-myads-actions {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .ke-myads-platform-dropdown {
                position: relative;
                display: inline-block;
            }
            .ke-myads-platform-dropdown-content {
                display: none;
                position: absolute;
                background-color: #f9f9f9;
                min-width: 200px;
                box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
                z-index: 999;
                top: 100%;
                left: 0;
            }
            .ke-myads-platform-dropdown:hover .ke-myads-platform-dropdown-content {
                display: block;
            }
            .ke-myads-actions-item--portal {
                margin-top: 8px;
                cursor: default;
            }
            .ke-myads-actions-item--portal .ke-myads-platform-dropdown-content {
                position: fixed;
            }
            .ke-myads-platform-option {
                color: black;
                padding: 6px 16px;
                text-decoration: none;
                display: flex;
                align-items: center;
                gap: 10px;
                border: none;
                background: none;
                width: 100%;
                text-align: left;
                cursor: pointer;
                height: 33px;
                margin-left: 0;
            }
            .ke-myads-platform-option:hover {
                background-color: #f1f1f1;
            }

            .ke-myads-platform-option img {
                width: 20px;
                height: 20px;
                object-fit: contain;
            }
            .ke-myads-publish-button {
                width: 32px;
                padding: 0;
            }
            .ke-myads-publish-button svg {
                width: 16px;
                height: 16px;
            }
            .ke-myads-dropdown-header {
                padding: 8px 16px;
                font-weight: bold;
                color: #666;
                background-color: #f5f5f5;
                border-bottom: 1px solid #ddd;
            }

            .ke-myads-actions-item {
                display: flex;
            }

            .ke-myads-action-button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                box-sizing: border-box;
                height: 32px;
                min-height: 32px;
                max-height: 32px;
                min-width: 32px;
                width: fit-content;
                margin: 0;
                padding: 0 14px;
                border: 1px solid #ffc107;
                border-radius: 9999px;
                background: #ffc107;
                color: #101420;
                font-family: inherit;
                font-size: 0.875rem;
                font-weight: 700;
                line-height: 1;
                cursor: pointer;
                text-decoration: none;
                white-space: nowrap;
            }

            .ke-myads-action-button:hover {
                border-color: #e3ad00;
                background: #e3ad00;
                color: #101420;
            }

            .ke-myads-action-button--saved {
                border-color: #ffc107;
                background: #ffc107;
                color: #101420;
            }

            .ke-myads-action-button--saved:hover {
                border-color: #e3ad00;
                background: #e3ad00;
                color: #101420;
            }

            .ke-myads-action-button:disabled,
            .ke-myads-action-button:disabled:hover,
            .ke-myads-action-button--loading,
            .ke-myads-action-button--loading:hover,
            .ke-myads-action-button--saved:disabled,
            .ke-myads-action-button--saved:disabled:hover,
            .ke-myads-action-button--limit,
            .ke-myads-action-button--limit:hover {
                border-color: #ffc107 !important;
                background: #ffc107 !important;
                color: #101420 !important;
                opacity: 1;
            }

            .ke-myads-action-button:disabled,
            .ke-myads-action-button:disabled:hover {
                cursor: not-allowed;
            }

            .ke-myads-action-button--limit,
            .ke-myads-action-button--limit:hover {
                cursor: pointer;
            }

            .ke-myads-action-button--loading,
            .ke-myads-action-button--loading:hover {
                cursor: wait;
            }

            .ke-myads-action-button svg {
                width: 16px;
                height: 16px;
                flex-shrink: 0;
            }

            .ke-myads-icon-button {
                padding: 0 12px;
            }

            .ke-myads-open-inventory-button[hidden] {
                display: none !important;
            }

            .ke-myads-open-inventory-button svg {
                width: 18px;
                height: 18px;
            }

            .ke-myads-open-inventory-button.ke-myads-action-button--loading svg {
                animation: ke-myads-spin 1s linear infinite;
            }

            @keyframes ke-myads-spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `,document.head.appendChild(e)}}setupAdListObserver(){const e=new MutationObserver(this.handleAdListChanges.bind(this));e.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["ssr"]}),this.handleAdListChanges()}handleAdListChanges(){const e=document.querySelectorAll('#my-manageitems-adlist li[data-testid="ad-card"][data-adid]');e.forEach(this.addActionsToCard.bind(this)),this.findPortalTableRows().forEach(e=>this.addActionsToPortalRow(e))}addActionsToCard(e){if(!e.querySelector(".ke-myads-actions-item")){var t=e.getAttribute("data-adid");if(t){const n=e.querySelector(".card-footer footer ul, footer ul");if(n){var a=this.findAdTitle(e),e=this.isAdSaved(t,a),a=this.findOpenableTemplate(t,a);const i=document.createElement("li");i.className="mr-xsmall mt-xsmall ke-myads-actions-item",i.appendChild(this.createActionElement(t,e,a)),n.insertBefore(i,n.firstElementChild)}}}}findPortalTableRows(){var e=document.querySelectorAll('astro-island[component-export="MyAdsContainer"]:not([ssr]) table tbody input[type="checkbox"][id^="ad-select-"]');return Array.from(e).flatMap(e=>{var t=e.id.slice("ad-select-".length),e=e.closest("tbody");return/^\d+$/.test(t)&&e?[{row:e,adId:t}]:[]})}addActionsToPortalRow({row:e,adId:t}){if(!e.querySelector(".ke-myads-actions-item")){const a=e.querySelector(`input[id="ad-select-${t}"]`)?.closest("td")?.nextElementSibling;if(a){e=this.findAdTitle(e);const n=document.createElement("div");n.className="ke-myads-actions-item ke-myads-actions-item--portal",n.appendChild(this.createActionElement(t,this.isAdSaved(t,e),this.findOpenableTemplate(t,e))),["pointerdown","pointerup","mousedown","mouseup","keydown","keyup","keypress"].forEach(e=>{n.addEventListener(e,e=>e.stopPropagation())}),n.addEventListener("click",e=>{e.stopPropagation(),this.handleActionClick(e)}),n.addEventListener("mouseover",e=>{const t=e.target instanceof Element?e.target.closest(".ke-myads-platform-dropdown"):null,a=t?.querySelector(".ke-myads-platform-dropdown-content");a&&(e=t.getBoundingClientRect(),a.style.top=e.bottom+"px",a.style.left=e.left+"px")}),a.appendChild(n)}}}findAdItem(e){return e?.closest("li[data-adid], tbody")||null}createActionElement(e,t=!1,a=null){const n=document.createElement("div");n.className="ke-myads-actions",n.appendChild(this.createSaveButton(e,t)),n.appendChild(this.createOpenInventoryButton(e,a));e=this.createPlatformDropdownElement(e);return e&&n.appendChild(e),n}createSaveButton(e,t=!1){const a=document.createElement("button");return a.type="button",a.className="ke-myads-action-button ke-myads-save-button",a.dataset.adId=e,this.setSaveButtonState(a,t),a}createOpenInventoryButton(e,t=null){const a=document.createElement("button");return a.type="button",a.className="ke-myads-action-button ke-myads-icon-button ke-myads-open-inventory-button",a.dataset.adId=e,this.setOpenInventoryButtonState(a,t),a}setSaveButtonState(e,t){var a,n,i;e&&(a=t?"Gespeichert":"Speichern",i=(n=!t&&this.inventoryLimitReached)?`Inventar-Limit erreicht (${this.maxTemplates} Artikel). Klicken für Optionen.`:t?"Im Inventar gespeichert. Klicken zum Überschreiben.":"Anzeige im Inventar speichern",e.classList.remove("ke-myads-action-button--loading"),e.classList.toggle("ke-myads-action-button--saved",t),e.classList.toggle("ke-myads-action-button--limit",n),e.disabled=!1,e.dataset.saved=t?"true":"false",e.setAttribute("aria-label",i),e.setAttribute("title",i),this.setButtonContent(e,t?"check":"box",n?"Limit erreicht":a))}setSaveButtonLoading(e){e&&(e.classList.remove("ke-myads-action-button--limit"),e.disabled=!0,e.classList.add("ke-myads-action-button--loading"),this.setButtonContent(e,"box","Speichert..."))}setOpenInventoryButtonState(e,t=null){var a;e&&(a="Artikel aus Inventar öffnen",e.classList.remove("ke-myads-action-button--loading"),e.hidden=!t,e.disabled=!1,e.dataset.openable=t?"true":"false",e.dataset.templateId=t?.id||"",e.dataset.templateTitle=t?.title||t?.data?.title||"",e.setAttribute("aria-label",a),e.setAttribute("title",a),this.setIconButtonContent(e,"open"))}setOpenInventoryButtonLoading(e){e&&(e.hidden=!1,e.disabled=!0,e.classList.add("ke-myads-action-button--loading"),e.setAttribute("aria-label","Открывается объявление..."),e.setAttribute("title","Artikel wird geöffnet..."),this.setIconButtonContent(e,"loading"))}setButtonContent(e,t,a){const n=document.createElement("span");n.textContent=a,e.replaceChildren(this.createIconElement(t),n)}setIconButtonContent(e,t){e.replaceChildren(this.createIconElement(t))}refreshSaveButtonStates(){document.querySelectorAll(".ke-myads-save-button[data-ad-id]").forEach(e=>{var t=this.findAdItem(e),a=e.getAttribute("data-ad-id"),t=this.findAdTitle(t);this.setSaveButtonState(e,this.isAdSaved(a,t))}),this.refreshOpenInventoryButtonStates()}refreshOpenInventoryButtonStates(){document.querySelectorAll(".ke-myads-open-inventory-button[data-ad-id]").forEach(e=>{var t=this.findAdItem(e),a=e.getAttribute("data-ad-id"),t=this.findAdTitle(t);this.setOpenInventoryButtonState(e,this.findOpenableTemplate(a,t))})}createPlatformDropdownElement(t){const e=this.getVisiblePlatforms();if(!e.length)return null;const a=document.createElement("div");a.className="ke-myads-platform-dropdown";const n=document.createElement("button");n.type="button",n.className="ke-myads-action-button ke-myads-icon-button ke-myads-publish-button",n.title="Публикуйте на других платформах",n.appendChild(this.createIconElement("grid"));const i=document.createElement("div");i.className="ke-myads-platform-dropdown-content";const r=document.createElement("div");return r.className="ke-myads-dropdown-header",r.textContent="Переведено в:",i.appendChild(r),e.forEach(e=>{i.appendChild(this.createPlatformOptionElement(e,t))}),a.append(n,i),a}createPlatformOptionElement(e,t){const a=document.createElement("button");a.type="button",a.className="ke-myads-platform-option",a.dataset.platform=e.key,a.dataset.adId=t;const n=document.createElement("img");n.src=this.getRuntimeUrl(e.logo),n.alt=e.label+" Logo";const i=document.createElement("span");return i.textContent=e.label,a.append(n,i),a}createIconElement(e){var t={box:"M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z",check:"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.97 11.03a.75.75 0 0 0 1.07 0l3.992-3.992a.75.75 0 1 0-1.06-1.06L7.5 9.439 5.525 7.464a.75.75 0 1 0-1.06 1.061z",grid:"M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm8 0A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5z",open:"M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zM5.904 10.803l4.899-4.899v2.768a.5.5 0 0 0 1 0V4.5a.5.5 0 0 0-.5-.5H7.131a.5.5 0 0 0 0 1h2.768L5 9.899a.5.5 0 0 0 .904.904",loading:"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2zM8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"};const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("fill","currentColor"),a.setAttribute("viewBox","0 0 16 16");const n=document.createElementNS("http://www.w3.org/2000/svg","path");return n.setAttribute("d",t[e]||t.box),a.appendChild(n),a}cloneTemplate(t){try{return JSON.parse(JSON.stringify(t))}catch(e){return{...t,data:{...t?.data||{}}}}}prepareTemplateForOpen(e){const t=this.cloneTemplate(e);return t?.data?(t.data={...t.data},delete t.data.adId,delete t.data.adid,delete t.data.latitude,delete t.data.longitude,t.data.flow="true",t):null}async hasLocalTemplateImages(e){if(!e)return!1;try{var t=await chrome.runtime.sendMessage({action:"getFirstTemplateImage",templateTitle:e});return Boolean(t)}catch(e){return console.warn("[KE MyAds] Lokale Bilder konnten nicht geprüft werden:",e),!1}}async hydratePreparedTemplateImagesFromAd(e,t){if(!e||!t||"undefined"==typeof Ad)return!1;if(this.getTemplateImageReferences(e).length)return!1;if(await this.hasLocalTemplateImages(e.title))return!1;try{var a=(await Ad.get(t))?.formData?.images||[];return a.length?(e.images=a,e.data={...e.data,images:a},console.info("[KE MyAds] Bilder aus aktueller Anzeige als Fallback ergänzt",{adId:t,templateId:e.id,imageCount:a.length}),!0):!1}catch(e){return console.warn("[KE MyAds] Bilder der aktuellen Anzeige konnten nicht geladen werden:",e),!1}}async openSavedTemplate(e,t=null){var a=this.prepareTemplateForOpen(e);if(!a)return alert("Товар не найден в инвентаре!","","warning"),!1;if("function"==typeof detectPrivateCommercialMismatch&&await detectPrivateCommercialMismatch(a.data.posterType)){e="undefined"!=typeof Helper&&Helper.getNoBusinessLicenseInfo?Helper.getNoBusinessLicenseInfo().message:"Dieser Artikel kann mit deiner aktuellen Lizenz nicht geöffnet werden.";return alert(e,"","warning"),!1}await Storage.set("edit_template_title",a.title);t=await this.hydratePreparedTemplateImagesFromAd(a,t);return Template.openOnEK(a,t,!0,"my_ads")}async handleOpenInventoryClick(e){var t=e.getAttribute("data-ad-id"),a=this.findAdItem(e),n=this.findAdTitle(a);if(t&&n){await this.loadSavedInventoryIndex();a=this.findSavedTemplateMatch(t,n);if(this.logTemplateMatch("open-click",a,t,n),!a?.template)return this.refreshSaveButtonStates(),void alert("Предмет не найден в инвентаре.","","warning");a=a.template;this.setOpenInventoryButtonLoading(e);try{await this.openSavedTemplate(a,t)&&analytics("openSavedInventoryFromMyAds")}finally{await this.loadSavedInventoryIndex(),this.refreshSaveButtonStates()}}else alert("Предмет не найден в инвентаре.","","warning")}async saveAdAsTemplate(e,t){if(e){await this.loadSavedInventoryIndex();var a=this.findSavedTemplate(e,t),n=this.findTemplateByTitle(t),n=n&&!this.templateMatchesAd(n,e,t)?n:null;if(a||n)if(!await this.confirmOverwrite(t))return!1;await this.loadSavedInventoryIndex();a=this.findSavedTemplate(e,t),n=this.findTemplateByTitle(t),n=n&&!this.templateMatchesAd(n,e,t)?n:null;const i=a||n;if(!i&&!this.canCreateInventoryEntry(e,t))return this.showInventoryLimitReached(),this.refreshSaveButtonStates(),!1;const r=(await Ad.get(e))["formData"];if(!r)throw console.error("Anzeige nicht gefunden:",e),this.trackInventoryFailure("ad_not_found"),new Error("Anzeige nicht gefunden");a=a&&n&&a.title||t;if(r?.images?.length)if(!await chrome.runtime.sendMessage({context:"Template",action:"saveImagesLocalFromURL",template_title:a,images:r.images}))throw this.trackInventoryFailure("images_failed"),alert(`Artikel konnte nicht im Inventar gespeichert werden. Die ${r.images.length} Bild${1<r.images.length?"er":""} konnten aktuell nicht von Kleinanzeigen.de heruntergeladen werden. Dies ist meist ein temporäres Problem. Bitte versuche es in ein paar Minuten erneut.`,"","warning"),new Error("Bilder konnten nicht gespeichert werden");await Template.PDFs.save(a,r);return(async()=>{if(await Template.set(t,r,e,{origin:"kleinanzeigen",isOwnedByExtension:!1})){await this.loadSavedInventoryIndex(),this.refreshSaveButtonStates(),alert("Объявление успешно сохранено!"),analytics("saveTemplate adList");try{chrome.runtime.sendMessage({action:"recordValueMetric",event:{type:"inventory_action",stage:"saved",source:"kleinanzeigen",target:"inventory",mode:i?"updated":"saved",quantity:1}}).catch(e=>console.warn("[KE MyAds] Messereignis wurde verworfen:",e))}catch(e){console.warn("[KE MyAds] Messereignis wurde verworfen:",e)}return!0}return await this.loadSavedInventoryIndex(),this.refreshSaveButtonStates(),!1})()}}trackInventoryFailure(e){"function"==typeof trackCoreFailure&&trackCoreFailure({type:"inventory_action",reason:e,source:"kleinanzeigen",target:"inventory"})}confirmOverwrite(e){return new Promise(t=>{new Confirm("Artikel im Inventar vorhanden",`Es gibt bereits einen Inventarartikel mit dem Titel "${e}". Soll dieser explizit überschrieben und mit dieser Anzeige verknüpft werden?`,"Überschreiben",e=>{t(!!e)})})}initEvents(){document.addEventListener("click",e=>this.handleActionClick(e))}async handleActionClick(e){const t=e.target instanceof Element?e.target:e.target?.parentElement;if(t){e=t.closest(".ke-myads-save-button");if(e){const s=e;var a="true"===s.dataset.saved;try{var n=s.getAttribute("data-ad-id"),i=this.findAdItem(s),r=this.findAdTitle(i);if(!n||!r)return void alert("К сожалению, сохранение не помогло. Пожалуйста, повторите попытку позже или воспользуйтесь панелью управления.","","warning");s.disabled=!0,this.setSaveButtonLoading(s),await this.saveAdAsTemplate(n,r),this.setSaveButtonState(s,this.isAdSaved(n,r)),this.refreshOpenInventoryButtonStates()}catch(e){this.setSaveButtonState(s,a),this.refreshOpenInventoryButtonStates(),"Bilder konnten nicht gespeichert werden"!==e.message&&"Anzeige nicht gefunden"!==e.message&&(this.trackInventoryFailure(e),alert("Что-то пошло не так. Пожалуйста, повторите попытку позже или воспользуйтесь панелью управления.","","warning"))}finally{s.classList.contains("ke-myads-action-button--limit")||(s.disabled=!1)}}var a=t.closest(".ke-myads-open-inventory-button");a?await this.handleOpenInventoryClick(a):(a=t.closest(".ke-myads-platform-option"))&&await this.handlePlatformClick(a)}}async handlePlatformClick(e){var t=e.getAttribute("data-platform"),a=e.getAttribute("data-ad-id"),n=PlatformRegistry.get(t),i=n?.label||t;if("dashboard"===n?.mode){e=this.findAdItem(e),e=this.findAdTitle(e)||"";const r=new URLSearchParams({action:"openEbayModal",adId:a,title:e});return chrome.runtime.sendMessage({action:"openDashboard",tab:"anzeigen?"+r.toString()}),void analytics(`openPlatform ${t} MyAds`)}try{await PlatformPublishManager.publishFromAd(t,a),alert(`Anzeige erfolgreich auf ${i} veröffentlicht!`),analytics(`openPlatform ${t} MyAds`)}catch(e){console.error(`Fehler beim Veröffentlichen auf ${i}:`,e),alert(`Fehler beim Veröffentlichen auf ${i}. Bitte versuche es später erneut.`)}}}