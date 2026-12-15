console.log("Vinted Dashboard - исправлено без интерфейса управления ссылками");class VintedDashboard{constructor(e){this.helper=e,this.isOpen=!1,this.currentSection="overview",this.dashboardElement=null,this.eventListeners=new Map,this.components={overview:null,templates:null,ads:null,messages:null,settings:null},this.linkManager=null,this.navigationItems=[{id:"overview",label:"Обзор",icon:VintedIcons.sized("house")},{id:"ads",label:"Объявления",icon:VintedIcons.sized("view-list")},{id:"templates",label:"Инвентарь",icon:VintedIcons.sized("box-seam")},{id:"messages",label:"Новости",icon:VintedIcons.sized("envelope-fill")},{id:"settings",label:"Настройки",icon:VintedIcons.sized("gear")}]}async init(){console.log("Vinted Dashboard — инициализация началась");try{await this.initLinkManager(),await this.initComponents(),this.createDashboardStructure(),this.initEventListeners(),console.log("Vinted Dashboard успешно инициализирован")}catch(e){throw console.error("Fehler bei Dashboard-Initialisierung:",e),e}}async initLinkManager(){try{"undefined"!=typeof VintedLinkManager&&this.helper?(this.linkManager=new VintedLinkManager(this.helper),await this.linkManager.init(),console.log("Начальный менеджер ссылок (только для внутренней логики)")):console.warn("VintedLinkManager недоступен")}catch(e){console.error("Fehler beim Initialisieren des Link-Managers:",e)}}async initComponents(){console.log("Инициировать компоненты приборной панели...");let e=null;"undefined"!=typeof VintedTemplateManager&&(e=new VintedTemplateManager(this.helper)),"undefined"!=typeof DashboardOverviewComponent&&(this.components.overview=new DashboardOverviewComponent(this.helper,e)),"undefined"!=typeof DashboardTemplatesComponent&&(this.components.templates=new DashboardTemplatesComponent(this.helper,e,this.linkManager)),"undefined"!=typeof DashboardAdsComponent&&(this.components.ads=new DashboardAdsComponent(this.helper,e,this.linkManager)),"undefined"!=typeof DashboardMessagesComponent&&(this.components.messages=new DashboardMessagesComponent(this.helper)),"undefined"!=typeof DashboardSettingsComponent&&(this.components.settings=new DashboardSettingsComponent(this.helper,e)),console.log("• инициализированные компоненты панели инструментов (без интерфейса управления ссылками)")}createDashboardStructure(){var e=`
            <div id="vinted-dashboard" class="vinted-dashboard vinted-dashboard-hidden">
                <!-- Dashboard Header -->
                <header class="vinted-dashboard-header">
                    <div class="vinted-dashboard-header-left">
                        <div class="vinted-dashboard-logo">
                            <img src="${chrome.runtime.getURL("images/Logo.svg")}" alt="Логотип" width="32" height="32">
                            <div class="vinted-dashboard-logo-text">
                                <h1>Расширенные объявления</h1>
                                <span class="vinted-dashboard-beta-badge">БЕТА</span>
                            </div>
                        </div>
                    </div>
                    <div class="vinted-dashboard-header-right">
                        <div class="vinted-dashboard-user-info">
                            <span class="vinted-dashboard-user-name">Винтед-панель управления</span>
                        </div>
                        <button class="vinted-dashboard-close" title="Закрыть">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                            </svg>
                        </button>
                    </div>
                </header>

                <!-- Dashboard Body -->
                <div class="vinted-dashboard-body">
                    <!-- Sidebar Navigation -->
                    <aside class="vinted-dashboard-sidebar">
                        <nav class="vinted-dashboard-sidebar-nav">
                            ${this.generateSidebarNavigation()}
                        </nav>
                        <div class="vinted-dashboard-sidebar-footer">
                            <div class="vinted-dashboard-version">v${chrome.runtime.getManifest().version}</div>
                            <a href="https://kleinanzeigen-enhanced.de" target="_blank" class="vinted-dashboard-website-link">
                                Посетить сайт
                            </a>
                        </div>
                    </aside>

                    <!-- Main Content -->
                    <main class="vinted-dashboard-content">
                        <div class="vinted-dashboard-content-header">
                            <h2 class="vinted-dashboard-content-title" id="vinted-dashboard-title">Обзор</h2>
                            <div class="vinted-dashboard-content-actions" id="vinted-dashboard-actions">
                                <!-- Dynamische Action Buttons -->
                            </div>
                        </div>
                        <div class="vinted-dashboard-content-body" id="vinted-dashboard-body">
                            ${this.generateOverviewContent()}
                        </div>
                    </main>
                </div>

                <!-- Loading Overlay -->
                <div class="vinted-dashboard-loading" id="vinted-dashboard-loading">
                    <div class="vinted-dashboard-spinner"></div>
                    <p>Загрузка панели управления...</p>
                </div>
            </div>
        `;document.body.insertAdjacentHTML("beforeend",e),this.dashboardElement=document.getElementById("vinted-dashboard")}generateSidebarNavigation(){return this.navigationItems.map(e=>`
            <button class="vinted-dashboard-sidebar-item ${"overview"===e.id?"active":""}" 
                    data-section="${e.id}" 
                    title="${e.label}">
                <span class="vinted-dashboard-sidebar-icon">${e.icon}</span>
                <span class="vinted-dashboard-sidebar-label">${e.label}</span>
            </button>
        `).join("")}generateOverviewContent(){return`
            <div class="vinted-dashboard-overview">
                <!-- Welcome Header -->
                <div class="vd-welcome-header">
                    <h2>Обзор информационной панели</h2>
                    <p>Эффективно управляйте статьями и рекламой Vinted</p>
                </div>

                <!-- Stats Cards - OHNE LINK-STATISTIKEN -->
                <div class="vinted-dashboard-stats-grid">
                    <div class="vinted-dashboard-stat-card" data-action="navigate-templates">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("box-seam",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-templates">0</div>
                            <div class="vinted-dashboard-stat-label">Статья</div>
                        </div>
                    </div>
                    
                    <div class="vinted-dashboard-stat-card" data-action="navigate-ads">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("view-list",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-ads">0</div>
                            <div class="vinted-dashboard-stat-label">Активные объявления</div>
                        </div>
                    </div>

                    <div class="vinted-dashboard-stat-card" data-action="navigate-messages">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("envelope-fill",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-messages">0</div>
                            <div class="vinted-dashboard-stat-label">Разговоры</div>
                        </div>
                    </div>
                </div>
            </div>
        `}initEventListeners(){this.dashboardElement&&(this.removeAllEventListeners(),this.addEventListenerOnce(".vinted-dashboard-close","click",()=>this.close()),this.addEventListenerOnce(".vinted-dashboard-sidebar-item","click",e=>{e=e.currentTarget.getAttribute("data-section");this.navigateToSection(e)},!0),this.addEventListenerOnce("[data-action]","click",e=>{e=e.currentTarget.getAttribute("data-action");this.handleQuickAction(e)},!0),this.addEventListenerOnce(document,"keydown",e=>{"Escape"===e.key&&this.isOpen&&this.close()}))}addEventListenerOnce(s,n,i,d=!1){var e=s+"-"+n;if(this.eventListeners.has(e)){const{element:r,eventName:h,oldHandler:l,capture:c}=this.eventListeners.get(e);r&&r.removeEventListener(h,l,c)}if("string"==typeof s){for(var[t,a]of this.eventListeners)t.startsWith(s+`-${n}-`)&&(a.element?.removeEventListener&&a.element.removeEventListener(a.eventName,a.oldHandler,a.capture),this.eventListeners.delete(t));const v=this.dashboardElement.querySelectorAll(s);v.forEach((e,t)=>{var a=i.bind(this);e.addEventListener(n,a,d),this.eventListeners.set(s+`-${n}-`+t,{element:e,eventName:n,oldHandler:a,capture:d})})}else{var o=i.bind(this);s.addEventListener(n,o,d),this.eventListeners.set(e,{element:s,eventName:n,oldHandler:o,capture:d})}}removeAllEventListeners(){this.eventListeners.forEach(({element:e,eventName:t,oldHandler:a,capture:s})=>{e&&e.removeEventListener&&e.removeEventListener(t,a,s)}),this.eventListeners.clear()}async open(){if(!this.isOpen)try{VintedAnalytics.track("dashboard_open","vinted-dashboard","view"),this.showLoading(),this.dashboardElement.classList.remove("vinted-dashboard-hidden"),document.body.style.overflow="hidden",await this.loadSectionData(this.currentSection),this.hideLoading(),this.isOpen=!0,console.log("Vinted Dashboard Open (Открытая приборная панель)")}catch(e){console.error("Ошибки при открытии приборной панели:",e),this.hideLoading(),this.showError("Ошибки при загрузке приборной панели")}}close(){this.isOpen&&(this.dashboardElement.classList.add("vinted-dashboard-hidden"),document.body.style.overflow="auto",this.isOpen=!1,console.log("Vinted Dashboard закрыт"))}async navigateToSection(t){if(this.currentSection!==t)try{VintedAnalytics.track("navigate_"+t,"vinted-dashboard"),this.showLoading(),this.updateSidebarActive(t),await this.loadSectionContent(t),this.currentSection=t,this.hideLoading(),console.log("Навигация в раздел: "+t)}catch(e){console.error(`Fehler bei Navigation zu ${t}:`,e),this.hideLoading(),this.showError("Ошибка при загрузке "+t)}}updateSidebarActive(a){const e=this.dashboardElement.querySelectorAll(".vinted-dashboard-sidebar-item");e.forEach(e=>{var t=e.getAttribute("data-section");e.classList.toggle("active",t===a)})}async loadSectionContent(t){const e=document.getElementById("vinted-dashboard-body"),a=document.getElementById("vinted-dashboard-title");var s=this.navigationItems.find(e=>e.id===t);switch(s&&(a.textContent=s.label),t){case"overview":e.innerHTML=this.generateOverviewContent(),this.addEventListenerOnce("[data-action]","click",e=>{e=e.currentTarget.getAttribute("data-action");this.handleQuickAction(e)},!0),await this.loadOverviewData();break;case"templates":this.components.templates?(e.innerHTML=this.components.templates.generateHTML(),this.components.templates.initEventListeners(e),this.components.templates.loadData()):e.innerHTML=this.getErrorHTML("Компонент шаблонов не доступен");break;case"ads":this.components.ads?(await this.components.ads.loadData(),e.innerHTML=this.components.ads.generateHTML(),this.components.ads.initEventListeners(e)):e.innerHTML=this.getErrorHTML("Компонент рекламы недоступен");break;case"messages":this.components.messages?(e.innerHTML=this.components.messages.generateHTML(),this.components.messages.initEventListeners(e),this.components.messages.loadData().then(()=>{this.components.messages.updateConversationsList(),this.components.messages.updateStats()})):e.innerHTML=this.getErrorHTML("Компонент сообщений недоступен");break;case"settings":this.components.settings?await this.components.settings.render(e):e.innerHTML=this.getErrorHTML("Компонент настроек недоступен");break;default:e.innerHTML="<p>Загрузка раздела...</p>"}}async loadSectionData(t){try{switch(t){case"overview":await this.loadOverviewData();break;case"templates":this.components.templates&&await this.components.templates.loadData();break;case"ads":this.components.ads&&await this.components.ads.loadData();break;case"messages":this.components.messages&&await this.components.messages.loadData()}}catch(e){console.error(`Ошибка при загрузке данных для ${t}:`,e)}}async loadOverviewData(){try{var e,t,a;this.components.templates&&(await this.components.templates.loadData(),e=this.components.templates.templates.length,this.updateStat("stat-templates",e)),this.components.ads&&(await this.components.ads.loadData(),t=this.calculateAdsStats(),this.updateStat("stat-ads",t.active)),this.components.messages&&(await this.components.messages.loadData(),a=this.components.messages.conversations.length,this.updateStat("stat-messages",a))}catch(e){console.error("Ошибка при загрузке обзорных данных:",e)}}calculateAdsStats(){if(!this.components.ads||!this.components.ads.ads.length)return{active:0,totalViews:0,totalFavorites:0};const e=this.components.ads.ads;return{active:e.filter(e=>"active"===e.computed_status).length,totalViews:e.reduce((e,t)=>e+(t.view_count||0),0),totalFavorites:e.reduce((e,t)=>e+(t.favourite_count||0),0)}}async handleQuickAction(e){try{switch(e){case"manage-templates":case"navigate-templates":await this.navigateToSection("templates");break;case"view-ads":case"navigate-ads":await this.navigateToSection("ads");break;case"view-messages":case"navigate-messages":await this.navigateToSection("messages");break;default:console.log("Неизвестное действие:",e)}}catch(e){console.error("Fehler bei Schnellaktion:",e)}}updateStat(e,t){const a=document.getElementById(e);a&&(a.textContent="number"==typeof t?t.toLocaleString():t)}formatDate(e){return e?new Date(e).toLocaleDateString("de-DE",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"Unbekannt"}generatePlaceholderSection(e,t){return`
            <div class="vinted-dashboard-section">
                <h3>${e}</h3>
                <p>${t}</p>
                <p><em>Этот раздел будет реализован в будущей версии.</em></p>
            </div>
        `}getErrorHTML(e){return`
            <div class="vd-error-state">
                <div class="vd-error-icon">❌</div>
                <h4>Ошибка</h4>
                <p>${e}</p>
            </div>
        `}showLoading(){const e=document.getElementById("vinted-dashboard-loading");e&&(e.style.display="flex")}hideLoading(){const e=document.getElementById("vinted-dashboard-loading");e&&(e.style.display="none")}showError(e){"undefined"!=typeof Swal?Swal.fire({icon:"error",title:"Ошибка панели управления",text:e,confirmButtonColor:"#ffc107"}):console.error(e)}getAPI(){return{open:()=>this.open(),close:()=>this.close(),navigateTo:e=>this.navigateToSection(e),isOpen:()=>this.isOpen,getCurrentSection:()=>this.currentSection,refresh:()=>this.loadSectionData(this.currentSection),getComponent:e=>this.components[e]||null,getLinkManager:()=>this.linkManager}}destroy(){this.removeAllEventListeners(),this.dashboardElement?.parentNode&&this.dashboardElement.parentNode.removeChild(this.dashboardElement),this.isOpen=!1,this.dashboardElement=null,document.body.style.overflow="auto",Object.values(this.components).forEach(e=>{e&&"function"==typeof e.destroy&&e.destroy()}),this.components={},this.linkManager&&"function"==typeof this.linkManager.destroy&&this.linkManager.destroy(),this.linkManager=null}}