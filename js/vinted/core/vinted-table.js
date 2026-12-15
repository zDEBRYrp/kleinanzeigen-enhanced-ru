console.log("Vinted Table - Abstrahierte Tabellen-Komponente geladen");class VintedTable{constructor(t){this.config={tableId:t.tableId||"vinted-table",containerId:t.containerId||"table-container",type:t.type||"generic",data:t.data||[],columns:t.columns||[],actions:t.actions||[],features:{search:!1!==t.features?.search,filter:!1!==t.features?.filter,sort:!1!==t.features?.sort,pagination:!1!==t.features?.pagination,actions:!1!==t.features?.actions,selection:t.features?.selection||!1,...t.features},pagination:{enabled:!1!==t.pagination?.enabled,perPage:t.pagination?.perPage||20,showInfo:!1!==t.pagination?.showInfo,...t.pagination},styling:{striped:!1!==t.styling?.striped,hover:!1!==t.styling?.hover,bordered:!1!==t.styling?.bordered,compact:t.styling?.compact||!1,...t.styling},callbacks:{onRowClick:t.callbacks?.onRowClick||null,onAction:t.callbacks?.onAction||null,onSelectionChange:t.callbacks?.onSelectionChange||null,onSort:t.callbacks?.onSort||null,onFilter:t.callbacks?.onFilter||null,onSearch:t.callbacks?.onSearch||null,...t.callbacks},linkManager:t.linkManager||null,helper:t.helper||null},this.state={originalData:[...this.config.data],filteredData:[...this.config.data],displayData:[],currentPage:1,totalPages:1,searchTerm:"",sortColumn:null,sortDirection:"asc",selectedRows:new Set,filters:new Map},this.elements={container:null,table:null,tbody:null,thead:null,pagination:null,search:null,filters:new Map},this.eventListeners=new Map,this.init()}init(){this.validateConfig(),this.createTableStructure(),this.initEventListeners(),this.updateData(this.config.data)}validateConfig(){if(!this.config.columns||0===this.config.columns.length)throw new Error("VintedTable: Spalten-Konfiguration ist erforderlich");this.config.columns.forEach((t,e)=>{if(!t.key)throw new Error(`VintedTable: Spalte ${e} benötigt einen 'key'`);t.title||(t.title=t.key)}),this.config.features.actions&&this.config.actions?Array.isArray(this.config.actions)?this.config.actions.forEach((t,e)=>{t.key||console.error(`❌ Action ${e} benötigt einen 'key'`),t.label||t.icon||console.error(`❌ Action ${e} benötigt 'label' oder 'icon'`)}):console.error("❌ config.actions muss ein Array sein"):this.config.features.actions&&console.warn("⚠️ Actions Feature aktiviert, aber keine config.actions definiert")}createTableStructure(){var t=this.config.containerId;if(this.elements.container=document.getElementById(t),!this.elements.container)throw new Error(`VintedTable: Container mit ID '${t}' nicht gefunden`);t=this.generateTableHTML();this.elements.container.innerHTML=t,this.elements.table=this.elements.container.querySelector(".vke-table"),this.elements.thead=this.elements.table.querySelector("thead"),this.elements.tbody=this.elements.table.querySelector("tbody"),this.elements.search=this.elements.container.querySelector(".vt-search-input"),this.elements.pagination=this.elements.container.querySelector(".vt-pagination")}generateTableHTML(){return`
            ${this.config.features.search?this.generateSearchHTML():""}
            ${this.config.features.filter?this.generateFilterHTML():""}
            
            <div class="vke-table-container">
                <table class="vke-table ${this.getTableClasses()}" id="${this.config.tableId}">
                    <thead>
                        ${this.generateHeaderHTML()}
                    </thead>
                    <tbody>
                        ${this.generateBodyHTML()}
                    </tbody>
                </table>
            </div>
            
            ${this.config.features.pagination?this.generatePaginationHTML():""}
            
            <div class="vt-no-data" style="display: none;">
                ${this.generateNoDataHTML()}
            </div>
        `}generateSearchHTML(){return`
            <div class="vt-search-section">
                <div class="vd-search-box">
                    <input type="text" class="vt-search-input" placeholder="Обзор...">
                    <svg class="vd-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                </div>
            </div>
        `}generateFilterHTML(){const t=this.config.columns.filter(t=>t.filterable);return 0===t.length?"":`
            <div class="vt-filter-section">
                <div class="vd-toolbar-actions">
                    ${t.map(t=>`
                        <select class="vd-select vt-filter" data-column="${t.key}">
                            <option value="">Alle ${t.title}</option>
                            ${this.generateFilterOptions(t)}
                        </select>
                    `).join("")}
                    ${this.hasActiveFilters()?`
                        <button class="vd-btn vd-btn-secondary vt-clear-filters">
                            Filter zurücksetzen
                        </button>
                    `:""}
                </div>
            </div>
        `}generateHeaderHTML(){return`
            <tr>
                ${this.config.features.selection?`
                    <th class="vt-selection-header">
                        <input type="checkbox" class="vt-select-all" title="Выбрать все">
                    </th>
                `:""}
                ${this.config.columns.map(t=>`
                    <th class="${this.getColumnClass(t)}" 
                        ${!1!==t.sortable?`data-sort="${t.key}"`:""}>
                        <div class="vt-header-content">
                            <span>${t.title}</span>
                            ${!1!==t.sortable?this.getSortIndicator(t.key):""}
                        </div>
                    </th>
                `).join("")}
                ${this.config.features.actions?'<th class="vke-actions-cell">Действия</th>':""}
            </tr>
        `}generateBodyHTML(){return 0===this.state.displayData.length?this.generateEmptyRowHTML():this.state.displayData.map(t=>this.generateRowHTML(t)).join("")}generateRowHTML(e){var t=this.getRowId(e),s=this.state.selectedRows.has(t);this.config.actions;return`
        <tr data-row-id="${t}" 
            class="${s?"vt-selected":""} ${this.getRowClass(e)}"
            ${this.config.callbacks.onRowClick?'style="cursor: pointer;"':""}>
            
            ${this.config.features.selection?`
                <td class="vt-selection-cell">
                    <input type="checkbox" class="vt-row-select" 
                           value="${t}" ${s?"checked":""}>
                </td>
            `:""}
            
            ${this.config.columns.map(t=>`
                <td class="${this.getCellClass(t,e)}">
                    ${this.getCellContent(t,e)}
                </td>
            `).join("")}
            
            ${this.config.features.actions?`
                <td class="vke-actions-cell">
                    ${this.generateActionsHTML(e)}
                </td>
            `:""}
        </tr>
    `}generateActionsHTML(s){const t=this.getRowActions(s);return t&&0!==t.length?`
        <div class="vke-action-buttons">
            ${t.map(t=>{var e="function"==typeof t.disabled?t.disabled(s):t.disabled;return`
                    <button class="vke-action-button" 
                            data-action="${t.key}" 
                            data-row-id="${this.getRowId(s)}"
                            title="${t.title||t.label}"
                            ${e?"disabled":""}>
                        ${t.icon||t.label}
                    </button>
                `}).join("")}
        </div>
    `:(console.warn("❌ Keine Actions für diese Zeile gefunden"),'<div class="vke-action-buttons">Нет действий</div>')}generatePaginationHTML(){return`
            <div class="vt-pagination vke-pagination">
                <div class="vt-pagination-info">
                    Zeige <span class="vt-start">0</span> bis <span class="vt-end">0</span> 
                    von <span class="vt-total">0</span> Einträgen
                </div>
                <div class="vke-pagination-controls">
                    <!-- Wird dynamisch generiert -->
                </div>
            </div>
        `}generateNoDataHTML(){return`
            <div class="vke-no-items">
                <div class="vt-empty-icon">${this.getEmptyIcon()}</div>
                <h3>${this.getEmptyTitle()}</h3>
                <p>${this.getEmptyMessage()}</p>
                ${this.getEmptyActions()}
            </div>
        `}initEventListeners(){if(this.config.features.search&&this.elements.search&&this.addEventListenerOnce(this.elements.search,"input",this.debounce(t=>{this.search(t.target.value)},300)),this.config.features.filter){const e=this.elements.container.querySelectorAll(".vt-filter");e.forEach(t=>{this.addEventListenerOnce(t,"change",t=>{this.filter(t.target.dataset.column,t.target.value)})});var t=this.elements.container.querySelector(".vt-clear-filters");t&&this.addEventListenerOnce(t,"click",()=>{this.clearFilters()})}if(this.config.features.sort){const s=this.elements.container.querySelectorAll("[data-sort]");s.forEach(t=>{this.addEventListenerOnce(t,"click",t=>{t=t.currentTarget.dataset.sort;this.sort(t)})})}!this.config.features.selection||(t=this.elements.container.querySelector(".vt-select-all"))&&this.addEventListenerOnce(t,"change",t=>{this.selectAll(t.target.checked)}),this.addEventListenerOnce(this.elements.tbody,"click",t=>{var e,s,i=t.target.closest("[data-action]");i?(t.stopPropagation(),e=i.dataset.action,s=i.dataset.rowId,s=this.findRowById(s),this.handleAction(e,s,i)):(s=t.target.closest(".vt-row-select"))?(t.stopPropagation(),i=s.value,this.toggleRowSelection(i,s.checked)):!this.config.callbacks.onRowClick||(s=t.target.closest("tr[data-row-id]"))&&(t=s.dataset.rowId,t=this.findRowById(t),this.config.callbacks.onRowClick(t,s))}),this.config.features.pagination&&this.addEventListenerOnce(this.elements.pagination,"click",t=>{var t=t.target.closest("[data-page]");!t||(t=parseInt(t.dataset.page))!==this.state.currentPage&&this.goToPage(t)})}updateData(t){this.state.originalData=[...t],this.applyFiltersAndSort(),this.render()}addRow(t){this.state.originalData.push(t),this.applyFiltersAndSort(),this.render()}updateRow(t,e){const s=String(t);t=this.state.originalData.findIndex(t=>this.getRowId(t)===s);-1!==t&&(this.state.originalData[t]={...this.state.originalData[t],...e},this.applyFiltersAndSort(),this.render())}removeRow(t){const e=String(t);this.state.originalData=this.state.originalData.filter(t=>this.getRowId(t)!==e),this.state.selectedRows.delete(e),this.applyFiltersAndSort(),this.render()}search(t){this.state.searchTerm=t.toLowerCase().trim(),this.state.currentPage=1,this.applyFiltersAndSort(),this.render(),this.config.callbacks.onSearch&&this.config.callbacks.onSearch(t,this.state.filteredData)}filter(t,e){e?this.state.filters.set(t,e):this.state.filters.delete(t),this.state.currentPage=1,this.applyFiltersAndSort(),this.render(),this.config.callbacks.onFilter&&this.config.callbacks.onFilter(t,e,this.state.filteredData)}sort(t){this.state.sortColumn===t?this.state.sortDirection="asc"===this.state.sortDirection?"desc":"asc":(this.state.sortColumn=t,this.state.sortDirection="asc"),this.applyFiltersAndSort(),this.render(),this.config.callbacks.onSort&&this.config.callbacks.onSort(t,this.state.sortDirection,this.state.filteredData)}clearFilters(){this.state.filters.clear(),this.state.searchTerm="",this.state.currentPage=1,this.elements.search&&(this.elements.search.value="");const t=this.elements.container.querySelectorAll(".vt-filter");t.forEach(t=>{t.value=""}),this.applyFiltersAndSort(),this.render()}goToPage(t){1<=t&&t<=this.state.totalPages&&(this.state.currentPage=t,this.updatePagination(),this.renderBody())}selectAll(t){t?this.state.displayData.forEach(t=>{this.state.selectedRows.add(this.getRowId(t))}):this.state.selectedRows.clear(),this.updateSelectionUI(),this.config.callbacks.onSelectionChange&&this.config.callbacks.onSelectionChange(Array.from(this.state.selectedRows))}toggleRowSelection(t,e){t=String(t);e?this.state.selectedRows.add(t):this.state.selectedRows.delete(t),this.updateSelectionUI(),this.config.callbacks.onSelectionChange&&this.config.callbacks.onSelectionChange(Array.from(this.state.selectedRows))}getSelectedRows(){return Array.from(this.state.selectedRows).map(t=>this.findRowById(t)).filter(Boolean)}refresh(){this.applyFiltersAndSort(),this.render()}updateConfig(t){this.config={...this.config,...t},this.init()}applyFiltersAndSort(){let t=[...this.state.originalData];this.state.searchTerm&&(t=t.filter(t=>this.matchesSearch(t,this.state.searchTerm)));for(const[e,s]of this.state.filters)t=t.filter(t=>this.matchesFilter(t,e,s));this.state.sortColumn&&t.sort((t,e)=>this.compareRows(t,e,this.state.sortColumn,this.state.sortDirection)),this.state.filteredData=t,this.updatePagination()}updatePagination(){var t,e;this.config.pagination.enabled?(this.state.totalPages=Math.ceil(this.state.filteredData.length/this.config.pagination.perPage),this.state.currentPage>this.state.totalPages&&(this.state.currentPage=Math.max(1,this.state.totalPages)),e=(t=(this.state.currentPage-1)*this.config.pagination.perPage)+this.config.pagination.perPage,this.state.displayData=this.state.filteredData.slice(t,e)):(this.state.displayData=this.state.filteredData,this.state.totalPages=1)}render(){this.renderBody(),this.renderPagination(),this.updateNoDataVisibility(),this.updateSelectionUI()}renderBody(){this.elements.tbody&&(this.elements.tbody.innerHTML=this.generateBodyHTML())}renderPagination(){if(this.config.pagination.enabled&&this.elements.pagination){const i=this.elements.pagination.querySelector(".vt-pagination-info"),a=this.elements.pagination.querySelector(".vke-pagination-controls");var t,e,s;i&&this.config.pagination.showInfo&&(t=0===this.state.filteredData.length?0:(this.state.currentPage-1)*this.config.pagination.perPage+1,e=Math.min(this.state.currentPage*this.config.pagination.perPage,this.state.filteredData.length),s=this.state.filteredData.length,i.innerHTML=`Zeige ${t} bis ${e} von ${s} Einträgen`),a&&(a.innerHTML=this.generatePaginationControlsHTML())}}generatePaginationControlsHTML(){if(this.state.totalPages<=1)return"";let e="";1<this.state.currentPage&&(e+=`<button class="vke-pagination-btn" data-page="${this.state.currentPage-1}">‹ Назад</button>`);var s=Math.max(1,this.state.currentPage-2),i=Math.min(this.state.totalPages,this.state.currentPage+2);for(let t=s;t<=i;t++){var a=t===this.state.currentPage?"active":"";e+=`<button class="vke-pagination-btn ${a}" data-page="${t}">${t}</button>`}return this.state.currentPage<this.state.totalPages&&(e+=`<button class="vke-pagination-btn" data-page="${this.state.currentPage+1}">Далее ›</button>`),e}getRowId(t){return String(t.id||t.templateId||t.adId||t.messageId||JSON.stringify(t))}getRowActions(t){return this.config.actions&&Array.isArray(this.config.actions)&&0<this.config.actions.length?this.config.actions:this.config.callbacks?.getRowActions?this.config.callbacks.getRowActions(t):(console.warn("❌ Keine Actions konfiguriert"),[])}getCellContent(t,e){if(t.render)return t.render(e[t.key],e,t);e=this.getNestedValue(e,t.key);return"date"===t.type&&e?this.formatDate(e):"currency"===t.type&&void 0!==e?this.formatCurrency(e,t.currency):"badge"===t.type&&e?`<span class="vke-status-badge vke-status-${e}">${e}</span>`:this.escapeHtml(e)||"-"}matchesSearch(e,t){const s=this.config.columns.map(t=>{t=this.getNestedValue(e,t.key);return null==t?"":"object"==typeof t?Object.values(t).join(" "):String(t)}).join(" ").toLowerCase();return s.includes(t)}matchesFilter(t,e,s){e=this.getNestedValue(t,e);return String(e).toLowerCase().includes(s.toLowerCase())}compareRows(t,e,s,i){t=this.getNestedValue(t,s),s=this.getNestedValue(e,s);let a=0;return t<s?a=-1:s<t&&(a=1),"asc"===i?a:-a}getNestedValue(t,e){return e.split(".").reduce((t,e)=>t?.[e],t)}escapeHtml(t){if(null==t)return"";const e=document.createElement("div");return e.textContent=String(t),e.innerHTML}formatDate(t){return t?new Date(t).toLocaleDateString("de-DE",{year:"numeric",month:"2-digit",day:"2-digit"}):""}formatCurrency(t,e="€"){return null==t?"":""+t+e}findRowById(t){const e=String(t);return this.state.originalData.find(t=>this.getRowId(t)===e)}handleAction(t,e,s){this.config.callbacks.onAction&&this.config.callbacks.onAction(t,e,s)}debounce(e,s){let i;return function(...t){clearTimeout(i),i=setTimeout(()=>{clearTimeout(i),e(...t)},s)}}addEventListenerOnce(t,e,s,i=!1){var a,n,r;t&&(a=(t.id||t.dataset?.tableRole||t.tagName+"-"+t.className)+`-${e}-`+i,this.eventListeners.has(a)&&({oldHandler:n,capture:r}=this.eventListeners.get(a),t.removeEventListener(e,n,r)),s=s.bind(this),t.addEventListener(e,s,i),this.eventListeners.set(a,{element:t,event:e,oldHandler:s,capture:i}))}getTableClasses(){const t=[];return this.config.styling.striped&&t.push("vt-striped"),this.config.styling.hover&&t.push("vt-hover"),this.config.styling.bordered&&t.push("vt-bordered"),this.config.styling.compact&&t.push("vt-compact"),t.join(" ")}getColumnClass(t){const e=[t.className||""];return"image"===t.type&&e.push("vke-table-image"),"actions"===t.type&&e.push("vke-actions-cell"),e.filter(Boolean).join(" ")}getCellClass(t,e){return t.cellClassName||""}getRowClass(t){return this.config.callbacks.getRowClass?this.config.callbacks.getRowClass(t):""}updateSelectionUI(){if(this.config.features.selection){const s=this.elements.container.querySelector(".vt-select-all");var t,e;s&&(t=this.state.displayData.length,e=this.state.displayData.filter(t=>this.state.selectedRows.has(this.getRowId(t))).length,s.checked=0<t&&e===t,s.indeterminate=0<e&&e<t);const i=this.elements.container.querySelectorAll(".vt-row-select");i.forEach(t=>{t.checked=this.state.selectedRows.has(t.value)})}}updateNoDataVisibility(){const t=this.elements.container.querySelector(".vt-no-data"),e=this.elements.container.querySelector(".vke-table-container");t&&e&&(0===this.state.filteredData.length?(t.style.display="block",e.style.display="none"):(t.style.display="none",e.style.display="block"))}getEmptyIcon(){return"📄"}getEmptyTitle(){return"Keine Daten"}getEmptyMessage(){return"Es wurden keine Einträge gefunden."}getEmptyActions(){return""}getSortIndicator(t){return this.state.sortColumn===t?"asc"===this.state.sortDirection?" ▲":" ▼":" ⇅"}generateFilterOptions(e){const t=[...new Set(this.state.originalData.map(t=>this.getNestedValue(t,e.key)))].filter(Boolean);return t.map(t=>`<option value="${this.escapeHtml(t)}">${this.escapeHtml(t)}</option>`).join("")}generateEmptyRowHTML(){return`<tr><td colspan="${this.config.columns.length+(this.config.features.selection?1:0)+(this.config.features.actions?1:0)}" class="vt-empty-row">Нет доступных данных</td></tr>`}hasActiveFilters(){return 0<this.state.filters.size||this.state.searchTerm}destroy(){this.eventListeners.forEach(({element:t,event:e,oldHandler:s,capture:i})=>{t&&t.removeEventListener&&t.removeEventListener(e,s,i)}),this.eventListeners.clear(),this.elements.container&&(this.elements.container.innerHTML="")}}