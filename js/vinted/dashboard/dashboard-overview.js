console.log("Dashboard Overview Komponente - Vereinfacht geladen");class DashboardOverviewComponent{constructor(t,a){this.helper=t,this.templateManager=a,this.stats={templates:0,ads:0,messages:0}}async loadData(){try{await this.loadTemplateStats(),await this.loadAdsStats(),await this.loadMessagesStats()}catch(t){console.error("Fehler beim Laden der Overview-Daten:",t)}}generateHTML(){return`
            <div class="vinted-dashboard-overview">
                <!-- Welcome Header -->
                <div class="vd-welcome-header">
                    <h2>Обзор информационной панели</h2>
                    <p>Эффективно управляйте статьями и рекламой Vinted</p>
                </div>

                <!-- Stats Cards - Nur die 3 wichtigsten -->
                <div class="vinted-dashboard-stats-grid">
                    <div class="vinted-dashboard-stat-card" data-action="navigate-templates">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("box-seam",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-templates">${this.stats.templates}</div>
                            <div class="vinted-dashboard-stat-label">Статья</div>
                        </div>
                    </div>
                    
                    <div class="vinted-dashboard-stat-card" data-action="navigate-ads">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("viewList",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-ads">${this.stats.ads}</div>
                            <div class="vinted-dashboard-stat-label">Активные объявления</div>
                        </div>
                    </div>

                    <div class="vinted-dashboard-stat-card" data-action="navigate-messages">
                        <div class="vinted-dashboard-stat-icon">
                            ${VintedIcons.sized("envelopeFill",24)}
                        </div>
                        <div class="vinted-dashboard-stat-content">
                            <div class="vinted-dashboard-stat-number" id="stat-messages">${this.stats.messages}</div>
                            <div class="vinted-dashboard-stat-label">Разговоры</div>
                        </div>
                    </div>
                </div>
            </div>
        `}initEventListeners(t){this._containerClickHandler&&t.removeEventListener("click",this._containerClickHandler,!0),this._containerClickHandler=async t=>{const a=t.target.closest("[data-action]");a&&(t=a.getAttribute("data-action"),await this.handleOverviewAction(t))},t.addEventListener("click",this._containerClickHandler,!0)}async handleOverviewAction(t){try{switch(t){case"navigate-templates":window.VintedEnhanced?.openDashboard("templates");break;case"navigate-ads":window.VintedEnhanced?.openDashboard("ads");break;case"navigate-messages":window.VintedEnhanced?.openDashboard("messages")}}catch(t){console.error("Fehler bei Overview-Aktion:",t)}}async loadTemplateStats(){try{var t;this.templateManager&&(t=await this.templateManager.loadTemplates(),this.stats.templates=t.length)}catch(t){console.error("Fehler beim Laden der Template-Stats:",t),this.stats.templates=0}}async loadAdsStats(){try{const t=window.VintedEnhanced?.getDashboard()?.components?.ads;t&&t.ads&&(this.stats.ads=t.ads.filter(t=>"active"===t.computed_status).length)}catch(t){console.error("Fehler beim Laden der Ads-Stats:",t),this.stats.ads=0}}async loadMessagesStats(){try{var t=window.VintedEnhanced?.getDashboard()?.components?.messages;t&&t.conversations&&(this.stats.messages=t.conversations.length)}catch(t){console.error("Fehler beim Laden der Messages-Stats:",t),this.stats.messages=0}}updateStat(t,a){this.stats[t]=a;const s=document.getElementById("stat-"+t);s&&(s.textContent=a)}async refresh(){await this.loadData(),this.updateStat("templates",this.stats.templates),this.updateStat("ads",this.stats.ads),this.updateStat("messages",this.stats.messages)}}