const OUTAGE_STATE_KEY="outage_detector_state",OUTAGE_SETTING_KEY="ShowOutageHint",SEVERITY_RULES={hard:{minCount:1,minDistinct:1,windowMs:9e5},blocked:{minCount:2,minDistinct:2,windowMs:6e5},soft:{minCount:3,minDistinct:2,windowMs:3e5},weak:{minCount:5,minDistinct:3,windowMs:3e5}},COOLDOWNS={afterPrompt:864e5,afterReport:6048e5,afterRepeatedDismissal:2592e6},DISMISSALS_UNTIL_MUTE=2,SIGNAL_MAX_AGE_MS=18e5,MAX_STORED_SIGNALS=40,AUTO_HIDE_MS=3e4,MAX_EVIDENCE_SCANS=15,EVIDENCE_DEBOUNCE_MS=2e3,STATUS_CACHE_MS=9e5,STATUS_SEVERITY={403:{severity:"blocked",errorKey:"ip_blocked"},429:{severity:"blocked",errorKey:"ip_blocked"},423:{severity:"blocked",errorKey:"account_blocked"},500:{severity:"soft",errorKey:"website_not_working"},502:{severity:"soft",errorKey:"website_not_working"},503:{severity:"soft",errorKey:"service_unavailable"},504:{severity:"soft",errorKey:"timeout"}},BLOCKING_ERROR_KEYS=["ip_blocked","account_blocked","browser_blocked"];class ErrorDetector{constructor(e){window.KleinanzeigenStoerungsAPI?(this.api=window.KleinanzeigenStoerungsAPI,this.platform=e,this.promptShown=!1,this.evidence=new Set,this.checkTimeout=null,this.evidenceScans=0,this.isUnloading=!1,this.init()):console.error("KleinanzeigenStoerungsAPI not loaded!")}async init(){var e;this.enabled=await this.isEnabled(),this.enabled&&(console.log(`Обнаружение помех KE: активен для ${this.platform.label} (API v${this.api.version})`),this.watchOwnRequests(),e=this.checkForEvidence(),this.setupEventListeners(),e||this.evaluateSafely())}evaluateSafely(e=null){this.evaluate(e).catch(e=>{console.warn("KE Выявление неисправностей: оценка не удалась",e)})}async isEnabled(){try{var e=await Storage.get("settings");return!e||!1!==e[OUTAGE_SETTING_KEY]}catch{return!0}}async loadState(){let e={};try{e=await Storage.get(OUTAGE_STATE_KEY)||{}}catch{e={}}var t=e[this.platform.id]||{};return{signals:Array.isArray(t.signals)?t.signals:[],lastPromptAt:t.lastPromptAt||0,lastReportAt:t.lastReportAt||0,dismissals:t.dismissals||0,mutedUntil:t.mutedUntil||0,promptClaim:t.promptClaim||null,status:t.status||null,statusAt:t.statusAt||0}}async getPlatformStatus(){var e=await this.loadState();if(e.statusAt&&Date.now()-e.statusAt<STATUS_CACHE_MS)return e.status;e=this.trimStatus(await this.api.getStatus(this.platform.id));return await this.saveState({status:e,statusAt:Date.now()}),e}trimStatus(e){return e?{status:e.status,reports:{last_hour:e.reports?.last_hour||0}}:null}async saveState(e){try{const r=await Storage.get(OUTAGE_STATE_KEY)||{};var t=r[this.platform.id]||{};r[this.platform.id]={...t,...e},await Storage.set(OUTAGE_STATE_KEY,r)}catch(e){console.warn("KE Обнаружение нарушений: состояние не сохраняется",e)}}async recordSignal(e,t,r){if(this.enabled&&!this.promptShown){const o=await this.loadState(),i=Date.now();this.isSilenced(o,i)||(r=[...o.signals.filter(e=>i-e.t<SIGNAL_MAX_AGE_MS),{t:i,severity:e,errorKey:t,endpoint:this.normalizeEndpoint(r)}].slice(-MAX_STORED_SIGNALS),await this.saveState({signals:r}),await this.evaluate(r))}}normalizeEndpoint(e){return String(e||"unbekannt").split("/").map(e=>/^\d+$/.test(e)||/^(?=.*\d)[0-9a-z-]{12,}$/i.test(e)?":id":e).join("/")}recordSignalSafely(e,t,r){this.recordSignal(e,t,r).catch(e=>{console.warn("Обнаружение нарушений KE: сигнал не обрабатывается",e)})}watchOwnRequests(){const e=window.fetch,o=this;window.fetch=function(...r){return e.apply(this,r).then(e=>(!e.ok&&OutagePlatforms.ownsUrl(o.platform,e.url)&&o.handleHttpStatus(e.status,e.url),e)).catch(e=>{var t;return!o.isAbort(e)&&OutagePlatforms.ownsUrl(o.platform,r[0])&&(t=OutagePlatforms.toUrl(r[0]),o.recordSignalSafely("weak","timeout",t?t.pathname:"unbekannt")),Promise.reject(e)})}}handleHttpStatus(e,t){var r=STATUS_SEVERITY[e];r&&(t=OutagePlatforms.toUrl(t),this.recordSignalSafely(r.severity,r.errorKey,t?t.pathname:String(e)))}isAbort(e){return this.isUnloading||e&&"AbortError"===e.name}checkForEvidence(){if(this.promptShown||this.evidenceScans>=MAX_EVIDENCE_SCANS)return!1;this.evidenceScans+=1;var e=this.evidence.size,t=this.api.autoDetectError();if(t){if(BLOCKING_ERROR_KEYS.includes(t))return this.recordSignalSafely("hard",t,"sperrseite"),!0;this.evidence.add(t)}return this.collectPageEvidence(),this.evidence.size!==e&&(this.evaluateSafely(),!0)}collectPageEvidence(){var e;this.hasVisibleError('.upload-error, [class*="upload"][class*="error"]')&&this.evidence.add("upload_failed"),this.isLoginPath(window.location.pathname)&&this.hasVisibleError('.error-message, .login-error, [class*="error"]')&&this.evidence.add("login_failed"),!window.location.pathname.includes("nachrichten")||"complete"!==document.readyState||(e=document.querySelector("#my-messagebox-bundle"))&&this.isElementEmpty(e)&&this.evidence.add("messages_not_loading")}isLoginPath(e){const t=e.toLowerCase();return["anmeld","einloggen","login","signin"].some(e=>t.includes(e))}hasVisibleError(e){return Array.from(document.querySelectorAll(e)).some(e=>this.isVisible(e)&&0<e.innerText.trim().length)}isVisible(e){if(!e.isConnected)return!1;var t=e.getBoundingClientRect();if(0===t.width&&0===t.height)return!1;e=window.getComputedStyle(e);return"none"!==e.display&&"hidden"!==e.visibility&&"0"!==e.opacity}isElementEmpty(e){return 0===e.children.length||e.innerText.trim().length<50}setupEventListeners(){window.addEventListener("popstate",()=>{this.evidenceScans=0,setTimeout(()=>this.checkForEvidence(),500)}),window.addEventListener("pagehide",()=>{this.isUnloading=!0}),window.addEventListener("pageshow",()=>{this.isUnloading=!1}),window.MutationObserver&&(this.observer=new MutationObserver(()=>{this.promptShown||this.evidenceScans>=MAX_EVIDENCE_SCANS?this.observer.disconnect():(clearTimeout(this.checkTimeout),this.checkTimeout=setTimeout(()=>this.checkForEvidence(),EVIDENCE_DEBOUNCE_MS))}),this.observer.observe(document.body,{childList:!0,subtree:!0}))}async evaluate(e=null){if(this.enabled&&!this.promptShown){const t=await this.loadState(),r=Date.now();this.isSilenced(t,r)||(e=(e||t.signals).filter(e=>r-e.t<SIGNAL_MAX_AGE_MS),(e=this.findTriggeringSignal(e,r))?await this.showPrompt(e.errorKey):0<this.evidence.size&&((e=await this.getPlatformStatus())&&"normal"!==e.status&&await this.showPrompt([...this.evidence][0],e)))}}isSilenced(e,t){return e.mutedUntil>t||(t-e.lastPromptAt<COOLDOWNS.afterPrompt||t-e.lastReportAt<COOLDOWNS.afterReport)}findTriggeringSignal(e,t){for(const n of["hard","blocked","soft","weak"]){const s=SEVERITY_RULES[n];var r,o,i=e.filter(e=>e.severity===n&&t-e.t<s.windowMs);const l=new Map;for(const p of i)l.has(p.errorKey)||l.set(p.errorKey,[]),l.get(p.errorKey).push(p);for([r,o]of l){var a=new Set(o.map(e=>e.endpoint)).size;if(o.length>=s.minCount&&a>=s.minDistinct)return{errorKey:r,severity:n,count:o.length}}}return null}async showPrompt(e,t=null){var r,o;this.promptShown||(this.promptShown=!0,r=this.api.getErrorConfig(e),o=t||await this.getPlatformStatus(),t=Date.now()+"-"+Math.random().toString(36).slice(2),await this.saveState({lastPromptAt:Date.now(),promptClaim:t}),(await this.loadState()).promptClaim===t&&(this.renderOverlay(e,r,o),"function"==typeof analytics&&analytics(`outageDetected_${this.platform.id}_`+this.api.getCanonicalKey(e),"error:"+this.api.statusKey(o))))}renderOverlay(e,t,r){const o=document.getElementById("ke-error-report-overlay");o&&o.remove();const i=this.createErrorReportButton(e,t,r);document.body.appendChild(i),setTimeout(()=>i.classList.add("ke-error-overlay-visible"),100)}isCorroborated(e){return!!e&&"normal"!==e.status}getStatusLine(e){if(!this.isCorroborated(e))return null;e=e.reports?.last_hour||0;return e<1?null:(1===e?"1 Meldung":e+" Meldungen")+" in der letzten Stunde."}createErrorReportButton(e,t,r){var o=this.isCorroborated(r);const i=document.createElement("div");i.id="ke-error-report-overlay",i.className="ke-error-report-overlay-container",i.setAttribute("data-category",t.category);var a=this.getErrorIcon(e,t.category),n=this.getStatusLine(r);i.innerHTML=`
            <div class="ke-error-report-overlay-card">
                <div class="ke-error-report-overlay-header">
                    <div class="ke-error-report-overlay-icon"></div>
                    <div class="ke-error-report-overlay-content">
                        <h3 class="ke-error-report-overlay-title"></h3>
                        <p class="ke-error-report-overlay-text"></p>
                        <div class="ke-error-report-overlay-category"></div>
                    </div>
                    <button class="ke-error-report-overlay-close" id="ke-error-overlay-close" type="button" aria-label="Закрыть примечание">×</button>
                </div>

                <div class="ke-error-report-overlay-actions">
                    <button id="ke-error-overlay-primary" class="ke-error-report-overlay-button" type="button">
                        <span class="ke-error-report-overlay-button-text"></span>
                    </button>
                    <div class="ke-error-report-overlay-info"></div>
                </div>
            </div>
        `,i.querySelector(".ke-error-report-overlay-icon").textContent=a,i.querySelector(".ke-error-report-overlay-text").textContent=t.title,i.querySelector(".ke-error-report-overlay-title").textContent=o?"Нарушения в случае: "+this.platform.label:`Проблема с: ${this.platform.label}?`;const s=i.querySelector(".ke-error-report-overlay-category");n?(s.textContent=n,s.classList.add("ke-error-report-overlay-corroborated")):s.remove();const l=i.querySelector("#ke-error-overlay-primary");return l.querySelector(".ke-error-report-overlay-button-text").textContent=o?"Что происходит?":"Сообщить о проблеме",o&&l.classList.add("ke-error-report-overlay-button-info"),this.fillInfoRow(i.querySelector(".ke-error-report-overlay-info"),o),this.addErrorReportOverlayStyles(),this.attachOverlayEventListeners(i,e,r,o),i}fillInfoRow(e,t){if(t){const o=document.createElement("button");o.type="button",o.id="ke-error-overlay-secondary",o.className="ke-error-report-overlay-mute",o.textContent="Добавить сообщение",e.appendChild(o)}else{const i=document.createElement("small");i.textContent="Без регистрации",e.appendChild(i)}const r=document.createElement("button");r.type="button",r.id="ke-error-overlay-mute",r.className="ke-error-report-overlay-mute",r.textContent="больше не спрашивай",e.appendChild(r)}getErrorIcon(e,t){return{account_blocked:"🔒",browser_blocked:"🤖",timeout:"⏱️",messages_not_loading:"💬",upload_failed:"📤",service_unavailable:"🌐"}[e]||{APP:"📱",WEBSITE:"🌐",LOGIN:"🔐",IP_BLOCKED:"🚫",FRAUD:"🚨",OTHER:"⚠️"}[t]||"⚠️"}attachOverlayEventListeners(t,r,o,e){const i=t.querySelector("#ke-error-overlay-primary"),a=t.querySelector("#ke-error-overlay-secondary"),n=t.querySelector("#ke-error-overlay-close"),s=t.querySelector("#ke-error-overlay-mute");var l=async e=>{e.preventDefault(),this.api.reportError(r,{platform:this.platform.id,status:o}),await this.saveState({lastReportAt:Date.now(),dismissals:0}),this.hideErrorReportOverlay(t)};i?.addEventListener("click",e?e=>{e.preventDefault(),this.api.openPlatformPage(this.platform.id,o),this.hideErrorReportOverlay(t)}:l),a?.addEventListener("click",l),n?.addEventListener("click",async e=>{e.preventDefault(),await this.registerDismissal(),this.hideErrorReportOverlay(t)}),s?.addEventListener("click",async e=>{e.preventDefault(),await this.saveState({mutedUntil:Date.now()+COOLDOWNS.afterRepeatedDismissal}),"function"==typeof analytics&&analytics("outageHintMuted_"+this.platform.id,"error:"+this.api.statusKey(o)),this.hideErrorReportOverlay(t)}),setTimeout(()=>{t.parentNode&&this.hideErrorReportOverlay(t)},AUTO_HIDE_MS)}async registerDismissal(){var e=(await this.loadState()).dismissals+1;const t={dismissals:e};e>=DISMISSALS_UNTIL_MUTE&&(t.mutedUntil=Date.now()+COOLDOWNS.afterRepeatedDismissal),await this.saveState(t)}hideErrorReportOverlay(e){e.classList.remove("ke-error-overlay-visible"),setTimeout(()=>{e.parentNode&&e.parentNode.removeChild(e)},300)}addErrorReportOverlayStyles(){if(!document.getElementById("ke-error-report-overlay-styles")){const e=document.createElement("style");e.id="ke-error-report-overlay-styles",e.textContent=`
            /* Kleinanzeigen-Enhanced Störungshinweis */
            .ke-error-report-overlay-container {
                position: fixed !important;
                bottom: 24px !important;
                right: 24px !important;
                max-width: 320px !important;
                z-index: 999999 !important;
                opacity: 0 !important;
                transform: translateY(16px) !important;
                transition: opacity 0.3s ease, transform 0.3s ease !important;
                pointer-events: none !important;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            }

            .ke-error-report-overlay-container.ke-error-overlay-visible {
                opacity: 1 !important;
                transform: translateY(0) !important;
                pointer-events: auto !important;
            }

            .ke-error-report-overlay-card {
                background: #ffffff !important;
                border-radius: 12px !important;
                box-shadow: 0 12px 28px -10px rgba(0, 0, 0, 0.28) !important;
                border: 1px solid #e5e7eb !important;
                overflow: hidden !important;
            }

            .ke-error-report-overlay-header {
                display: flex !important;
                align-items: flex-start !important;
                padding: 14px 14px 10px 14px !important;
                position: relative !important;
            }

            .ke-error-report-overlay-icon {
                font-size: 20px !important;
                margin-right: 10px !important;
                flex-shrink: 0 !important;
                line-height: 1.3 !important;
            }

            .ke-error-report-overlay-content {
                flex: 1 !important;
                padding-right: 20px !important;
            }

            .ke-error-report-overlay-title {
                margin: 0 0 2px 0 !important;
                font-size: 15px !important;
                font-weight: 600 !important;
                color: #111827 !important;
                line-height: 1.3 !important;
            }

            .ke-error-report-overlay-text {
                margin: 0 !important;
                font-size: 13px !important;
                color: #6b7280 !important;
                line-height: 1.4 !important;
            }

            /* Die Zeile erscheint nur, wenn die Störungsseite die Lage
               bestätigt - sie trägt eine echte Zahl, kein Etikett. */
            .ke-error-report-overlay-corroborated {
                margin-top: 6px !important;
                font-size: 12px !important;
                font-weight: 500 !important;
                color: #b45309 !important;
                background: #fffbeb !important;
                border-radius: 6px !important;
                padding: 4px 6px !important;
                line-height: 1.35 !important;
            }

            .ke-error-report-overlay-close {
                position: absolute !important;
                top: 8px !important;
                right: 8px !important;
                background: none !important;
                border: none !important;
                font-size: 16px !important;
                cursor: pointer !important;
                /* Auch das Schließkreuz ist ein Bedienelement und braucht
                   Kontrast - #9ca3af lag bei 2,54:1 auf Weiß. */
                color: #6b7280 !important;
                padding: 0 !important;
                border-radius: 4px !important;
                transition: color 0.2s ease, background 0.2s ease !important;
                width: 22px !important;
                height: 22px !important;
                line-height: 1 !important;
            }

            .ke-error-report-overlay-close:hover {
                background: #f3f4f6 !important;
                color: #374151 !important;
            }

            .ke-error-report-overlay-actions {
                padding: 0 14px 12px 14px !important;
            }

            .ke-error-report-overlay-button {
                width: 100% !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 8px !important;
                padding: 9px 14px !important;
                background: #dc2626 !important;
                color: #ffffff !important;
                border: none !important;
                border-radius: 8px !important;
                font-size: 13px !important;
                font-weight: 600 !important;
                cursor: pointer !important;
                transition: background 0.2s ease !important;
                font-family: inherit !important;
            }

            .ke-error-report-overlay-button:hover {
                background: #b91c1c !important;
            }

            /* Ist die Störung bei kleinanzeigen-stoerungen.de schon bekannt,
               führt der Knopf dorthin statt in den Melde-Dialog. Rot ist die
               Farbe des Meldens; hier geht es ums Nachsehen. */
            .ke-error-report-overlay-button-info {
                background: #1f2937 !important;
            }

            .ke-error-report-overlay-button-info:hover {
                background: #111827 !important;
            }

            .ke-error-report-overlay-info {
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                gap: 8px !important;
                margin-top: 7px !important;
            }

            /* #6b7280 statt #9ca3af: Letzteres kommt auf Weiß nur auf 2,54:1
               und verfehlt die 4,5:1 der WCAG deutlich - bei 11px ist das
               kaum zu lesen. #6b7280 liegt bei 4,83:1. */
            .ke-error-report-overlay-info small {
                color: #6b7280 !important;
                font-size: 11px !important;
                white-space: nowrap !important;
            }

            .ke-error-report-overlay-mute {
                background: none !important;
                border: none !important;
                padding: 0 !important;
                color: #6b7280 !important;
                font-size: 11px !important;
                font-family: inherit !important;
                text-decoration: underline !important;
                cursor: pointer !important;
                white-space: nowrap !important;
            }

            .ke-error-report-overlay-mute:hover {
                color: #374151 !important;
            }

            /* Melden bleibt möglich, wenn die Störung schon bekannt ist -
               eine Stufe kräftiger als "Nicht mehr fragen", damit die
               Rangfolge stimmt: Nachsehen, dann beitragen, dann aussteigen. */
            #ke-error-overlay-secondary {
                color: #4b5563 !important;
            }

            #ke-error-overlay-secondary:hover {
                color: #111827 !important;
            }

            @media (max-width: 640px) {
                .ke-error-report-overlay-container {
                    right: 12px !important;
                    left: 12px !important;
                    bottom: 12px !important;
                    max-width: none !important;
                }
            }
        `,document.head.appendChild(e)}}destroy(){document.getElementById("ke-error-report-overlay")?.remove(),document.getElementById("ke-error-report-overlay-styles")?.remove()}}!function(){if("undefined"!=typeof OutagePlatforms){const r=OutagePlatforms.current();var e;r&&(e=async()=>{try{const e=globalThis.browser||globalThis.chrome,t=(await e.storage.local.get("v6_handover"))["v6_handover"];if("paused"===t?.state&&Array.isArray(t.areas)&&t.areas.includes("onsite"))return}catch{}new ErrorDetector(r)},"loading"===document.readyState?document.addEventListener("DOMContentLoaded",e):e())}else console.error("Обнаружение неисправности KE: outage-platforms.js не загружается")}();