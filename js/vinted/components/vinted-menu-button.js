console.log("Кнопка Меню Винта");class VintedMenuButton{constructor(e,t=null){this.helper=e,this.dashboard=t,this.button=null,this.popup=null,this.isVisible=!1}async init(){console.log("Винтажная кнопка меню - инициализация началась"),await this.createMenuButton(),this.initEventListeners(),await this.updateUnreadCount(),await this.loadVersion(),console.log("Кнопка меню успешно инициализирована")}async createMenuButton(){const e=document.getElementById("vke-main-button-container");e&&e.remove();var t=chrome.runtime.getURL("images/Logo-Dark.png"),t=`
            <div id="vke-main-button-container" class="vke-main-container">
                <div id="vke-popup-menu" class="vke-popup-menu vke-popup-hidden">
                    <div class="vke-popup-arrow"></div>
                    <div class="vke-popup-content">
                        <!-- Dashboard-Button als ersten Eintrag -->
                        <a href="#" id="vke-menu-dashboard" class="vke-menu-item" data-action="open-dashboard">
                            ${VintedIcons.house}
                            <span>Открыть панель управления</span>
                        </a>
                        
                        <div class="vke-menu-divider"></div>

                        <a href="#" id="vke-menu-my-ads" class="vke-menu-item" data-action="dashboard-ads">
                            ${VintedIcons.sized("view-list")}
                            <span>Объявления</span>
                        </a>
                        
                        <a href="#" id="vke-menu-templates" class="vke-menu-item" data-action="dashboard-templates">
                            ${VintedIcons.sized("box-seam")}
                            <span>Инвентарь</span>
                        </a>

                        <a href="#" id="vke-menu-messages" class="vke-menu-item" data-action="dashboard-messages">
                            ${VintedIcons.sized("envelope-fill")}
                            <span>Новости</span>
                            <span class="vke-unread-count" id="vke-unread-count" style="display: none;">0</span>
                        </a>
                        
                        <div class="vke-menu-divider"></div>
                        
                        <a href="#" target="_blank" id="vke-menu-website" class="vke-menu-item" data-action="kleinanzeigen-enhanced-dashboard">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-house" viewBox="0 0 16 16">
                                <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"/>
                            </svg>
                            <span>Панель объявлений</span>
                        </a>
                        
                        <a href="https://kleinanzeigen-community.de" target="_blank" id="vke-menu-community" class="vke-menu-item" data-action="open-community">
                            ${VintedIcons.sized("people-fill")}
                            <span>Сообщество</span>
                        </a>
                        
                        <a href="https://kleinanzeigen-stoerungen.de/vinted" target="_blank" id="vke-menu-report" class="vke-menu-item" data-action="open-report">
                            <span class="vke-menu-item-emoji">⚠️</span>
                            <span>Сообщить о неисправности</span>
                        </a>
                        
                        <div class="vke-menu-divider"></div>
                        
                        <a href="https://kleinanzeigen-community.de/d/58-changelog-neuigkeiten-zu-unserem-kleinanzeigen-tool" target="_blank" id="vke-menu-version" class="vke-menu-item vke-menu-version" data-action="open-changelog">
                            ${VintedIcons.sized("info-circle")}
                            <span class="vke-version-text">Версия загружается...</span>
                        </a>
                    </div>
                </div>
                <button id="vke-main-menu-button" class="vke-main-menu-button">
                    <img src="${t}" width="24" height="auto" alt="Kleinanzeigen-Enhanced">
                </button>
            </div>
        `;document.body.insertAdjacentHTML("beforeend",t),this.button=document.getElementById("vke-main-menu-button"),this.popup=document.getElementById("vke-popup-menu")}initEventListeners(){const t=()=>{this.popup.classList.remove("vke-popup-hidden"),this.popup.classList.add("vke-popup-visible"),this.button.classList.add("vke-button-active"),this.isVisible=!0},a=()=>{this.popup.classList.add("vke-popup-hidden"),this.popup.classList.remove("vke-popup-visible"),this.button.classList.remove("vke-button-active"),this.isVisible=!1};this.button.addEventListener("mouseenter",t),this.button.addEventListener("mouseleave",e=>{setTimeout(()=>{this.popup.matches(":hover")||this.button.matches(":hover")||a()},100)}),this.popup.addEventListener("mouseenter",t),this.popup.addEventListener("mouseleave",a),this.button.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),(this.isVisible?a:t)()}),this.popup.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation();const t=e.target.closest(".vke-menu-item");var n;t&&(n=t.getAttribute("data-action"),e=t.id,a(),this.handleMenuAction(n,e,t.getAttribute("href")))}),document.addEventListener("click",e=>{e.target.closest("#vke-main-button-container")||a()}),document.addEventListener("keydown",e=>{"Escape"===e.key&&this.isVisible&&a()})}async handleMenuAction(e,t,n=null){console.log("Винт Меню Действия:",e,t);var a=e=>{window.open(n&&"#"!==n?n:e,"_blank")};try{switch(e){case"open-dashboard":await this.openDashboard();break;case"dashboard-templates":await this.openDashboard("templates");break;case"dashboard-ads":await this.openDashboard("ads");break;case"dashboard-messages":await this.openDashboard("messages");break;case"kleinanzeigen-enhanced-dashboard":chrome.runtime.sendMessage({action:"openDashboard",tab:""});break;case"open-community":a("https://kleinanzeigen-community.de/");break;case"open-report":a("https://kleinanzeigen-stoerungen.de/vinted");break;case"open-clasify":a("https://zdebry.ru");break;case"open-changelog":a("https://kleinanzeigen-community.de/d/58-changelog-neuigkeiten-zu-unserem-kleinanzeigen-tool");break;default:console.log("Неизвестное действие:",e)}}catch(e){console.error("Ошибка в действии меню:",e),this.helper.showToast("Фелер: "+e.message,"error")}}async openDashboard(e="overview"){try{if(!this.dashboard)return void this.helper.showToast("Dashboard недоступен","error");await this.dashboard.open(),"overview"!==e&&await this.dashboard.navigateToSection(e),console.log(`✓ Открытая панель (раздел): ${e})`)}catch(e){console.error("Ошибки при открытии приборной панели:",e),this.helper.showToast("Ошибки при открытии приборной панели","error")}}async loadVersion(){try{var e=chrome.runtime.getManifest();const t=document.querySelector(".vke-version-text");t&&e?.version&&(t.textContent="v"+e.version)}catch(e){console.error("VKE Menu: Could not load version:",e);const n=document.querySelector(".vke-version-text");n&&(n.textContent="версия")}}async updateUnreadCount(){try{var e;const t=await this.helper.apiRequest("https://www.vinted.de/api/v2/inbox?page=1&per_page=20",{method:"GET"},{allowAuthRefresh:!1});if(106===t?.code||"invalid_authentication_token"===t?.message_code)return void this.updateUnreadBadge(0);t&&t.conversations&&(e=t.conversations.filter(e=>e.unread).length,this.updateUnreadBadge(e))}catch(e){if(this.isPassiveAuthError(e))return void this.updateUnreadBadge(0);console.error("Fehler beim Laden der Unread-Anzahl:",e)}}isPassiveAuthError(e){const t=(e?.message||"").toLowerCase();return"LOGIN_REQUIRED"===e?.code||t.includes("unauthorized")||t.includes("forbidden")||t.includes("401")||t.includes("403")||t.includes("token")||t.includes("session")}updateUnreadBadge(e){const t=document.getElementById("vke-unread-count");t&&(0<e?(t.textContent=99<e?"99+":e,t.style.display="inline-block"):t.style.display="none")}startUnreadCountUpdate(){setInterval(async()=>{try{await this.updateUnreadCount()}catch(e){console.warn("Автообновление ошибки Unread Count:",e)}},6e4)}setDashboard(e){this.dashboard=e,console.log("✓ Ссылка на панель управления, установленная в кнопке меню")}remove(){const e=document.getElementById("vke-main-button-container");e?.parentNode&&e.parentNode.removeChild(e),this.button=null,this.popup=null,this.isVisible=!1}}