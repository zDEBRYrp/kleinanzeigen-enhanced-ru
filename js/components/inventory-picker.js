const InventoryPicker={containerId:"ke-inventory-picker",isInitialized:!1,templates:[],filteredTemplates:[],selectedTemplate:null,onSelectCallback:null,previewLimit:200,async init(e,t={}){this.isInitialized?this.refresh():(this.onSelectCallback=t.onSelect||null,this.onLoadCallback=t.onLoad||null,this.onDeleteCallback=t.onDelete||null,t=t.insertPosition||"afterend",(e="string"==typeof e?document.querySelector(e):e)?(await this.loadTemplates(),this.render(e,t),this.initEvents(),this.isInitialized=!0):console.error("[InventoryPicker] Target element not found"))},imageCache:new Map,async loadTemplates(){const e=await Template.get(null)||[];this.templates=e.sort((e,t)=>(t.created_at||0)-(e.created_at||0)),this.filteredTemplates=[...this.templates]},async refresh(){await this.loadTemplates(),this.updateList()},render(e,t){var i=`
            <div id="${this.containerId}" class="ke-inventory-picker">
                <div class="ke-inventory-picker__dropdown">
                    <div class="ke-inventory-picker__select" id="ke-inventory-select">
                        <span class="ke-inventory-picker__placeholder">Загрузка предметов из инвентаря...</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" class="ke-inventory-picker__chevron">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </div>

                    <div class="ke-inventory-picker__menu" id="ke-inventory-menu">
                        <div class="ke-inventory-picker__search-wrapper">
                            <input type="text"
                                   class="ke-inventory-picker__search"
                                   id="ke-inventory-search"
                                   placeholder="Искать статью...">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" class="ke-inventory-picker__search-icon">
                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                            </svg>
                        </div>

                        <div class="ke-inventory-picker__list" id="ke-inventory-list">
                            <!-- Items werden hier eingefügt -->
                        </div>

                        <div class="ke-inventory-picker__footer">
                            <button type="button" class="ke-inventory-picker__show-all" id="ke-inventory-show-all">
                                Показать все
                            </button>
                            <button type="button" class="ke-inventory-picker__reload-btn" id="ke-inventory-reload" title="Обновить статью">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"/>
                                    <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z"/>
                                </svg>
                            </button>
                            <button type="button" class="ke-inventory-picker__dashboard-link" id="ke-inventory-open-dashboard">
                                Открыть панель управления
                            </button>
                        </div>

                        <div class="ke-inventory-picker__empty" id="ke-inventory-empty" style="display: none;">
                            <p>Элементы не найдены</p>
                        </div>
                    </div>
                </div>

                <div class="ke-inventory-picker__actions" id="ke-inventory-actions" style="display: none;">
                    <button type="button" class="ke-button ke-inventory-picker__load-btn" id="ke-inventory-load">
                        Загрузить статью
                    </button>
                    <button type="button" class="ke-inventory-picker__clear-btn" id="ke-inventory-clear" title="Удалить статью">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M14 3a.7.7 0 0 1-.037.225l-1.684 10.104A2 2 0 0 1 10.305 15H5.694a2 2 0 0 1-1.973-1.671L2.037 3.225A.7.7 0 0 1 2 3c0-1.105 2.686-2 6-2s6 .895 6 2M3.215 4.207l1.493 8.957a1 1 0 0 0 .986.836h4.612a1 1 0 0 0 .986-.836l1.493-8.957C11.69 4.689 9.954 5 8 5s-3.69-.311-4.785-.793"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;e.insertAdjacentHTML(t,i),this.addStyles(),this.updateList()},addStyles(){if(!document.getElementById("ke-inventory-picker-styles")){var e=!!document.querySelector("astro-island form");const t=document.createElement("style");t.id="ke-inventory-picker-styles",t.textContent=`
            .ke-inventory-picker {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            }

            .ke-inventory-picker__dropdown {
                position: relative;
            }

            .ke-inventory-picker__select {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 14px 18px;
                background: #fff;
                border: 2px solid #e0e0e0;
                border-radius: 12px;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .ke-inventory-picker__select:hover {
                border-color: #ffc107;
            }

            .ke-inventory-picker__select.active {
                border-color: #ffc107;
                border-bottom-left-radius: 0;
                border-bottom-right-radius: 0;
            }

            .ke-inventory-picker__placeholder {
                color: #666;
                font-size: 14px;
            }

            .ke-inventory-picker__selected {
                display: flex;
                align-items: center;
                gap: 10px;
                min-width: 0;
                flex: 1;
                overflow: hidden;
            }

            .ke-inventory-picker__selected-img {
                width: 40px;
                height: 40px;
                object-fit: cover;
                border-radius: 6px;
            }

            .ke-inventory-picker__selected-info {
                display: flex;
                flex-direction: column;
                min-width: 0;
                flex: 1;
            }

            .ke-inventory-picker__selected-title {
                font-weight: 500;
                color: #333;
                font-size: 14px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .ke-inventory-picker__selected-price {
                font-size: 12px;
                color: #86b817;
                font-weight: 600;
            }

            .ke-inventory-picker__chevron {
                transition: transform 0.2s ease;
                color: #666;
            }

            .ke-inventory-picker__select.active .ke-inventory-picker__chevron {
                transform: rotate(180deg);
            }

            .ke-inventory-picker__menu {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: #fff;
                border: 2px solid #ffc107;
                border-top: none;
                border-bottom-left-radius: 12px;
                border-bottom-right-radius: 12px;
                z-index: 1000;
                max-height: 400px;
                overflow: hidden;
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            }

            .ke-inventory-picker__menu.open {
                display: block;
            }

            .ke-inventory-picker__search-wrapper {
                position: relative;
                padding: 12px;
                border-bottom: 1px solid #eee;
            }

            .ke-inventory-picker__search {
                width: 100%;
                padding: 10px 12px 10px 36px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;
                box-sizing: border-box;
            }

            .ke-inventory-picker__search:focus {
                border-color: #ffc107;
            }

            .ke-inventory-picker__search-icon {
                position: absolute;
                left: 24px;
                top: 50%;
                transform: translateY(-50%);
                color: #999;
            }

            .ke-inventory-picker__list {
                max-height: 250px;
                overflow-y: auto;
            }

            .ke-inventory-picker__item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px;
                cursor: pointer;
                transition: background-color 0.15s;
                border: none;
                background: none;
                width: 100%;
                text-align: left;
                border-bottom: 1px solid #f0f0f0;
                margin: 5px 0;
            }

            .ke-inventory-picker__item:last-child {
                border-bottom: none;
            }

            .ke-inventory-picker__item:hover {
                background-color: #fff8e1;
            }

            .ke-inventory-picker__item.selected {
                background-color: #fff3cd;
            }

            .ke-inventory-picker__item-img {
                width: 48px;
                height: 48px;
                object-fit: cover;
                border-radius: 8px;
                background: #f5f5f5;
                flex-shrink: 0;
            }

            .ke-inventory-picker__item-placeholder {
                width: 48px;
                height: 48px;
                background: #f5f5f5;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #ccc;
                flex-shrink: 0;
            }

            .ke-inventory-picker__item-info {
                flex: 1;
                min-width: 0;
            }

            .ke-inventory-picker__item-title {
                font-size: 14px;
                font-weight: 500;
                color: #333;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .ke-inventory-picker__item-meta {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-top: 2px;
            }

            .ke-inventory-picker__item-price {
                font-size: 13px;
                color: #86b817;
                font-weight: 600;
            }

            .ke-inventory-picker__item-date {
                font-size: 11px;
                color: #999;
            }

            .ke-inventory-picker__footer {
                display: flex;
                justify-content: space-between;
                padding: 10px 12px;
                border-top: 1px solid #eee;
                background: #fafafa;
            }

            .ke-inventory-picker__show-all,
            .ke-inventory-picker__dashboard-link {
                background: none;
                border: none;
                color: #86b817;
                font-size: 13px;
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 4px;
                transition: background-color 0.2s;
            }

            .ke-inventory-picker__show-all:hover,
            .ke-inventory-picker__dashboard-link:hover {
                background: #e8f5e9;
            }

            .ke-inventory-picker__reload-btn {
                background: none;
                border: none;
                color: #86b817;
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 4px;
                transition: all 0.2s;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .ke-inventory-picker__reload-btn:hover {
                background: #e8f5e9;
            }

            .ke-inventory-picker__reload-btn.loading svg {
                animation: ke-spin 1s linear infinite;
            }

            @keyframes ke-spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }

            .ke-inventory-picker__empty {
                padding: 24px;
                text-align: center;
                color: #999;
            }

            .ke-inventory-picker__actions {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-top: 12px;
            }

            .ke-inventory-picker__load-btn {
                flex: 1;
                padding: 12px 20px !important;
                background: #86b817 !important;
                color: #fff !important;
                border: none !important;
                border-radius: 12px !important;
                font-size: 14px !important;
                font-weight: 600 !important;
                cursor: pointer !important;
                transition: background-color 0.2s !important;
            }

            .ke-inventory-picker__load-btn:hover {
                background: #75a315 !important;
            }

            .ke-inventory-picker__clear-btn {
                padding: 12px !important;
                background: #f5f5f5 !important;
                border: none !important;
                border-radius: 12px !important;
                cursor: pointer !important;
                color: #666 !important;
                transition: all 0.2s !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                line-height: 1 !important;
                font-size: 0 !important;
                box-sizing: border-box !important;
                flex: 0 0 auto !important;
            }

            .ke-inventory-picker__clear-btn svg {
                display: block;
                width: 16px;
                height: 16px;
            }

            .ke-inventory-picker__clear-btn:hover {
                background: #ffebee !important;
                color: #d32f2f !important;
            }

            /* Scrollbar styling */
            .ke-inventory-picker__list::-webkit-scrollbar {
                width: 6px;
            }

            .ke-inventory-picker__list::-webkit-scrollbar-track {
                background: #f1f1f1;
            }

            .ke-inventory-picker__list::-webkit-scrollbar-thumb {
                background: #ccc;
                border-radius: 3px;
            }

            .ke-inventory-picker__list::-webkit-scrollbar-thumb:hover {
                background: #999;
            }

            ${e?`
            .ke-inventory-picker {
                display: flex;
                flex-direction: column;
                align-items: stretch;
                gap: 12px;
                width: 100%;
            }

            .ke-inventory-picker__dropdown {
                width: 100%;
                min-width: 0;
            }

            .ke-inventory-picker__select {
                min-height: 50px;
                padding: 6px 18px;
                border: 1px solid #a8a6a0;
                border-radius: 20px;
                color: #101420;
                box-sizing: border-box;
            }

            .ke-inventory-picker__select:hover {
                border-color: #101420;
            }

            .ke-inventory-picker__select.active {
                border-color: #101420;
                border-bottom-left-radius: 20px;
                border-bottom-right-radius: 20px;
            }

            .ke-inventory-picker__placeholder,
            .ke-inventory-picker__selected-title {
                font-size: 14px;
                color: #6e6b65;
            }

            .ke-inventory-picker__menu {
                border: 1px solid #d8d5ce;
                border-radius: 16px;
                margin-top: 8px;
                box-shadow: 0 8px 30px rgba(16, 20, 32, 0.08);
            }

            .ke-inventory-picker__search {
                border-radius: 14px;
                border-color: #d8d5ce;
            }

            .ke-inventory-picker__search:focus {
                border-color: #101420;
            }

            .ke-inventory-picker__item:hover {
                background-color: #f8f7f4;
            }

            .ke-inventory-picker__item.selected {
                background-color: #fff6dc;
            }

            .ke-inventory-picker__footer {
                background: #fff;
            }

            .ke-inventory-picker__show-all,
            .ke-inventory-picker__dashboard-link,
            .ke-inventory-picker__reload-btn {
                color: #326916;
            }

            .ke-inventory-picker__load-btn {
                min-height: 44px;
                padding: 0 22px !important;
                background: #ffc107 !important;
                color: #101420 !important;
                border-radius: 999px !important;
            }

            .ke-inventory-picker__load-btn:hover {
                background: #e4ad00 !important;
            }

            .ke-inventory-picker__actions {
                width: 100%;
                margin-top: 0;
                white-space: nowrap;
            }

            .ke-inventory-picker__clear-btn {
                width: 44px !important;
                height: 44px !important;
                padding: 0 !important;
                border-radius: 16px !important;
                flex: 0 0 44px !important;
            }
            `:""}
        `,document.head.appendChild(t)}},updateList(){const e=document.getElementById("ke-inventory-list"),t=document.getElementById("ke-inventory-empty"),i=document.getElementById("ke-inventory-show-all");if(e){const r=this.filteredTemplates.slice(0,this.previewLimit);if(0===r.length)return e.style.display="none",t.style.display="block",void(i?.parentElement&&(i.parentElement.style.display="none"));e.style.display="block",t.style.display="none";var n=this.filteredTemplates.length-this.previewLimit;i&&(0<n?(i.textContent=`Показать все (+)${n} Другие`,i.style.display="block",i.parentElement&&(i.parentElement.style.display="flex")):i.style.display="none"),e.innerHTML=r.map((e,t)=>{var i=e.title||"Ohne Titel",n=e.data?.priceAmount?e.data.priceAmount+" €":"",r=e.created_at?new Date(e.created_at).toLocaleDateString("de-DE"):"";return`
                <button type="button"
                        class="ke-inventory-picker__item${this.selectedTemplate?.title===e.title?" selected":""}"
                        data-template-title="${this.escapeHtml(e.title)}"
                        data-index="${t}">
                    <div class="ke-inventory-picker__item-placeholder" data-img-placeholder="${t}" data-template-title="${this.escapeHtml(e.title)}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1v6zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4H2z"/>
                            <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z"/>
                        </svg>
                    </div>
                    <div class="ke-inventory-picker__item-info">
                        <div class="ke-inventory-picker__item-title">${this.escapeHtml(i)}</div>
                        <div class="ke-inventory-picker__item-meta">
                            ${n?`<span class="ke-inventory-picker__item-price">${n}</span>`:""}
                            ${r?`<span class="ke-inventory-picker__item-date">${r}</span>`:""}
                        </div>
                    </div>
                </button>
            `}).join(""),this.loadImages(r)}},async loadImages(t){for(let e=0;e<t.length;e++){var i=t[e],n=document.querySelector(`[data-img-placeholder="${e}"]`);if(n){var r=this.imageCache.get(i.title);if(r)this.replacePlaceholderWithImage(n,r,i.title);else try{const o=await chrome.runtime.sendMessage({action:"getFirstTemplateImage",templateTitle:i.title});o?.includes("base64,")&&(this.imageCache.set(i.title,o),this.replacePlaceholderWithImage(n,o,i.title))}catch(e){}}}},replacePlaceholderWithImage(e,t,i){if(e?.parentNode){const n=document.createElement("img");n.className="ke-inventory-picker__item-img",n.alt=i||"",n.src=t,e.replaceWith(n)}},initEvents(){const e=document.getElementById("ke-inventory-select"),t=document.getElementById("ke-inventory-menu"),i=document.getElementById("ke-inventory-search"),n=document.getElementById("ke-inventory-show-all"),r=document.getElementById("ke-inventory-reload"),o=document.getElementById("ke-inventory-open-dashboard"),a=document.getElementById("ke-inventory-load"),l=document.getElementById("ke-inventory-clear"),s=document.getElementById("ke-inventory-list");e.addEventListener("click",()=>{t.classList.contains("open")?this.closeMenu():this.openMenu()}),i.addEventListener("input",e=>{const t=e.target.value.toLowerCase().trim();this.isExpanded=0<t.length,""===t?this.filteredTemplates=[...this.templates]:this.filteredTemplates=this.templates.filter(e=>e.title?.toLowerCase().includes(t)||e.data?.description?.toLowerCase().includes(t)),this.updateList()}),n.addEventListener("click",e=>{e.stopPropagation(),chrome.runtime.sendMessage({action:"openDashboard",tab:"anzeigen"}),analytics("openDashboardFromInventoryPickerShowAll")}),r.addEventListener("click",async e=>{e.stopPropagation(),r.classList.add("loading"),r.disabled=!0;try{this.imageCache.clear(),await this.refresh(),analytics("reloadInventoryPicker")}catch(e){console.error("[InventoryPicker] Error reloading:",e)}finally{r.classList.remove("loading"),r.disabled=!1}}),o.addEventListener("click",e=>{e.stopPropagation(),chrome.runtime.sendMessage({action:"openDashboard",tab:"inventar"}),analytics("openDashboardFromInventoryPicker")}),s.addEventListener("click",e=>{e=e.target.closest(".ke-inventory-picker__item");if(e){const t=e.dataset.templateTitle;e=this.templates.find(e=>e.title===t);e&&this.selectTemplate(e)}}),a.addEventListener("click",async()=>{if(this.selectedTemplate){a.textContent="Загрузка...",a.disabled=!0;try{this.onLoadCallback?await this.onLoadCallback(this.selectedTemplate):await this.loadOnKleinanzeigen(this.selectedTemplate),analytics("loadTemplateFromInventoryPicker")}catch(e){console.error("[InventoryPicker] Error loading template:",e),"function"==typeof trackCoreFailure&&trackCoreFailure({type:"inventory_action",reason:e,source:"inventory",target:"kleinanzeigen"}),alert("Ошибка загрузки предмета из инвентаря. Пожалуйста, повторите попытку позже.","","warning")}finally{a.textContent="Загрузить статью",a.disabled=!1}}}),l.addEventListener("click",async()=>{await this.deleteSelectedTemplate()}),document.addEventListener("click",e=>{e.target.closest("#"+this.containerId)||this.closeMenu()}),document.addEventListener("keydown",e=>{"Escape"===e.key&&this.closeMenu()})},openMenu(){const e=document.getElementById("ke-inventory-select"),t=document.getElementById("ke-inventory-menu"),i=document.getElementById("ke-inventory-search");e.classList.add("active"),t.classList.add("open"),i.focus()},closeMenu(){const e=document.getElementById("ke-inventory-select"),t=document.getElementById("ke-inventory-menu");e.classList.remove("active"),t.classList.remove("open")},selectTemplate(e){this.selectedTemplate=e;const t=document.getElementById("ke-inventory-select"),i=document.getElementById("ke-inventory-actions");var n=e.data?.priceAmount?e.data.priceAmount+" €":"";t.innerHTML=`
            <div class="ke-inventory-picker__selected">
                <div class="ke-inventory-picker__selected-img-wrapper" id="ke-selected-img-wrapper">
                    <div class="ke-inventory-picker__item-placeholder" style="width: 40px; height: 40px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1v6zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4H2z"/>
                            <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z"/>
                        </svg>
                    </div>
                </div>
                <div class="ke-inventory-picker__selected-info">
                    <span class="ke-inventory-picker__selected-title">${this.escapeHtml(e.title)}</span>
                    ${n?`<span class="ke-inventory-picker__selected-price">${n}</span>`:""}
                </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" class="ke-inventory-picker__chevron">
                <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
            </svg>
        `,this.loadSelectedImage(e),i.style.display="flex",this.closeMenu(),this.onSelectCallback&&this.onSelectCallback(e),analytics("selectTemplateInInventoryPicker"),this.updateList()},async loadSelectedImage(t){const i=document.getElementById("ke-selected-img-wrapper");if(i){let e=this.imageCache.get(t.title);if(!e)try{e=await chrome.runtime.sendMessage({action:"getFirstTemplateImage",templateTitle:t.title}),e?.includes("base64,")&&this.imageCache.set(t.title,e)}catch(e){return}if(e){const n=document.createElement("img");n.className="ke-inventory-picker__selected-img",n.alt=t.title||"",n.src=e,i.innerHTML="",i.appendChild(n)}}},clearSelection(){this.selectedTemplate=null;const e=document.getElementById("ke-inventory-select"),t=document.getElementById("ke-inventory-actions");e.innerHTML=`
            <span class="ke-inventory-picker__placeholder">Загрузка предметов из инвентаря...</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" class="ke-inventory-picker__chevron">
                <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
            </svg>
        `,t.style.display="none",this.updateList()},async deleteSelectedTemplate(){if(this.selectedTemplate){const t=this.selectedTemplate.title;new Confirm("Удалить товар",`"${t}"Правда, вычеркнуть из инвентаря?"`,"Удалить",async e=>{if(e)try{if(!await Template.delete(t))return void alert("Ошибка удаления предмета из инвентаря.","","warning");await chrome.runtime.sendMessage({action:"deleteTemplateImages",templateTitle:t}),await chrome.runtime.sendMessage({action:"deleteTemplatePDFs",templateTitle:t}),this.imageCache.delete(t),this.templates=this.templates.filter(e=>e.title!==t),this.filteredTemplates=this.filteredTemplates.filter(e=>e.title!==t),this.clearSelection(),alert("Предмет был успешно удален из инвентаря."),analytics("deleteTemplateFromInventoryPicker")}catch(e){console.error("[InventoryPicker] Error deleting template:",e),alert("Ошибка удаления предмета из инвентаря.","","warning")}})}},async loadOnKleinanzeigen(e){if(!e?.data)return!1;const t={...e.data};return delete t.adId,delete t.latitude,delete t.longitude,t.flow="true","function"==typeof detectPrivateCommercialMismatch&&await detectPrivateCommercialMismatch(t.posterType)?(alert(Helper.getNoBusinessLicenseInfo().message,"","warning"),!1):(await Storage.set("edit_template_title",e.title),Template.openOnEK(e,!1,!0,"picker"))},escapeHtml(e){if(!e)return"";const t=document.createElement("div");return t.textContent=e,t.innerHTML},destroy(){const e=document.getElementById(this.containerId);e&&e.remove(),this.isInitialized=!1,this.templates=[],this.filteredTemplates=[],this.selectedTemplate=null}};