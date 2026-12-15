console.log("Dashboard Templates Komponente - Mit automatischer Link-Bereinigung und Progress-Modal geladen");class DashboardTemplatesComponent{constructor(e,t,a=null){this.helper=e,this.templateManager=t,this.linkManager=a,this.templates=[],this.table=null}recordValueMetric(e){try{chrome.runtime.sendMessage({action:"recordValueMetric",event:e}).catch(e=>console.warn("[Vinted Inventar] Messereignis wurde verworfen:",e))}catch(e){console.warn("[Vinted Inventar] Messereignis wurde verworfen:",e)}}async loadData(){this.linkManager&&!this.linkManager.initialized&&await this.linkManager.init();try{this.templates=await this.templateManager.loadTemplates(),this.table&&this.table.updateData(this.templates)}catch(e){console.error("Fehler beim Laden der Artikel:",e),this.templates=[]}}generateHTML(){return`
            <div class="vinted-dashboard-templates">
                <!-- Header -->
                <div class="vd-component-header">
                    <div class="vd-component-header-left">
                        <div class="vd-template-stats">
                            <span id="template-count">${this.templates.length}</span> Artikel verfügbar
                        </div>
                    </div>
                    <div class="vd-component-header-right">
                        <button class="vd-btn vd-btn-secondary" data-action="refresh-templates" title="Обновить">
                            Aktualisieren
                        </button>
                    </div>
                </div>

                <!-- Templates Table Container -->
                <div id="templates-table-container"></div>
            </div>
        `}initEventListeners(e){this._headerClickHandler&&e.removeEventListener("click",this._headerClickHandler,!0),this._headerClickHandler=async e=>{const t=e.target.closest(".vd-component-header-right [data-action]");t&&(e=t.getAttribute("data-action"),await this.handleAction(e))},e.addEventListener("click",this._headerClickHandler,!0),this.initTable(e)}initTable(e){const t={tableId:"templates-table",containerId:"templates-table-container",type:"templates",data:this.templates,columns:[{key:"image",title:"Фото",type:"image",sortable:!1,searchable:!1,render:(e,t)=>this.renderTemplateImage(t)},{key:"title",title:"Название",sortable:!0,searchable:!0,render:(e,t)=>this.renderTemplateTitle(t)},{key:"meta.price",title:"Цена",type:"currency",sortable:!0,searchable:!1,render:(e,t)=>this.renderPrice(t)},{key:"meta.brand",title:"Бренд",sortable:!0,searchable:!0,filterable:!0},{key:"meta.size",title:"Размер",sortable:!0,searchable:!0,filterable:!0},{key:"updated_at",title:"Создано",type:"date",sortable:!0,searchable:!1,render:(e,t)=>this.renderDate(t)}],features:{search:!0,filter:!0,sort:!0,pagination:!0,actions:!0,selection:!1},pagination:{enabled:!0,perPage:20,showInfo:!0},callbacks:{onRowClick:e=>this.handleRowClick(e),onAction:(e,t,a)=>this.handleTemplateAction(e,t,a),getRowClass:e=>this.getTemplateRowClass(e)},actions:[{key:"open-in-vinted",icon:VintedIcons.sized("box-arrow-up-right"),title:"Открыть на Vinted",label:"Открыть Винтед"},{key:"delete",icon:VintedIcons.sized("trash2"),title:"Удалить товар",label:"Удалить"}],linkManager:this.linkManager,helper:this.helper};this.linkManager&&t.columns.splice(-1,0,{key:"linkStatus",title:"Статус",sortable:!1,searchable:!1,filterable:!1,className:"vke-link-cell",render:(e,t)=>this.renderSimpleLinkStatus(t)}),this.table=new VintedTable(t)}renderTemplateImage(e){const t=(e.data||{}).photos||[];e=t.find(e=>e.is_main)||t[0];return e?`<img src="${e.thumbnail_url||e.url}" alt="Artikel Bild" class="vke-thumbnail">`:'<div class="vke-no-image-icon">📷</div>'}renderTemplateTitle(e){e=e.title||"Ohne Titel";return`<span title="${this.escapeHtml(e)}">${this.escapeHtml(e)}</span>`}renderPrice(e){return`${(e.meta||{}).price||0} €`}renderDate(e){const t=new Date(e.updated_at||e.created_at);return t.getDate().toString().padStart(2,"0")+`.${(t.getMonth()+1).toString().padStart(2,"0")}.`+t.getFullYear()}renderSimpleLinkStatus(e){return this.linkManager?this.linkManager.getLinkInfoForTemplate(e.id).hasAd?`
                <span class="vke-simple-status vke-status-linked" title="Эта статья была использована в качестве рекламы">
                    📦 Als Anzeige gespeichert
                </span>
            `:`
                <span class="vke-simple-status vke-status-not-linked" title="Этот товар еще не использовался в качестве рекламы">
                    📄 Nur als Vorlage
                </span>
            `:'<span class="vke-simple-status">Неизвестно</span>'}getTemplateRowClass(e){const t=[];return this.linkManager&&(e=this.linkManager.getLinkInfoForTemplate(e.id),t.push("data-link-status-"+e.status)),t.join(" ")}async handleTemplateAction(t,e,a){try{switch(t){case"open-in-vinted":await this.openTemplateInVinted(e,a);break;case"duplicate":await this.duplicateTemplate(e);break;case"delete":await this.deleteTemplate(e)}}catch(e){console.error(`Fehler bei Artikel-Aktion ${t}:`,e),this.showError(`Fehler bei ${t}: `+e.message)}}async handleAction(t){try{"refresh-templates"===t&&await this.refreshTemplates()}catch(e){console.error(`Fehler bei Aktion ${t}:`,e),this.showError(`Fehler bei ${t}: `+e.message)}}handleRowClick(e){console.log("Artikel angeklickt:",e.title)}async openTemplateInVinted(e,t){let a=null,n=!1;try{if(VintedAnalytics.track("template_opened_in_vinted","vinted-templates"),this.showButtonLoading(t,"🌐"),a=this.showSpinnerModal(e),n)throw new Error("Transfer abgebrochen");if("undefined"==typeof VintedDraftManager)throw new Error("VintedDraftManager nicht verfügbar");const d=new VintedDraftManager(this.helper);var r=e=>{n||a&&!a.isAborted&&a.updateStatus(e)};if(r("Artikel wird validiert..."),d.validateTemplateData(e),n)throw new Error("Transfer abgebrochen");var i=0<e.data?.photos?.length;if(i){var s=e.data.photos.length;r(1===s?"1 Foto wird hochgeladen...":s+" Fotos werden hochgeladen...");var o=Helper.generateUUID();const c=d.photoUploadManager;if(c){if(await c.convertTemplatePhotosForDraft(e.data.photos,o),n)throw new Error("Transfer abgebrochen");r(1===s?"Foto erfolgreich hochgeladen":"Fotos erfolgreich hochgeladen")}}r("Vinted-Entwurf wird erstellt...");var l=await d.createDraftFromTemplate(e,{autoOpen:!1,uploadPhotos:i});if(n)throw new Error("Transfer abgebrochen");r("Vinted-Editor wird geöffnet..."),await d.openDraft(l.draftId),r("Artikel erfolgreich übertragen!");try{chrome.runtime.sendMessage({action:"recordValueMetric",event:{type:"listing_transfer",stage:"draft_created",source:"inventory",target:"vinted",mode:"simple",publicationState:"draft",quantity:1}}).catch(e=>console.warn("[Vinted Templates] Messereignis wurde verworfen:",e))}catch(e){console.warn("[Vinted Templates] Messereignis wurde verworfen:",e)}setTimeout(()=>{a&&!a.isAborted&&a.close()},2e3),await this.refreshTable(),console.log("✅ Artikel erfolgreich in Vinted geöffnet:",l)}catch(e){if(console.error("Fehler beim Öffnen in Vinted:",e),e.message.includes("abgebrochen"))return void(a&&a.close());"function"==typeof trackCoreFailure&&trackCoreFailure({type:"listing_transfer",reason:e,source:"inventory",target:"vinted"}),a&&!a.isAborted&&a.showError(this.getErrorMessage(e)),this.showError(this.getErrorMessage(e))}finally{this.hideButtonLoading(t,"🌐"),a&&(a.onAbort=()=>{n=!0})}}showSpinnerModal(e){var t=0<e.data?.photos?.length;let i=!1;const a=Swal.fire({title:"Товар перенесен",html:`
                <div style="text-align: left; margin-bottom: 20px; background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #09B1BA;">
                    <strong>📄 Статьи:</strong> ${this.escapeHtml(e.title)}<br>
                    <strong>💰Цена:</strong> ${e.meta?.price||0}${e.meta?.currency||"€"}<br>
                    ${e.meta?.brand?`<strong>🏷️Бренд:</strong> ${this.escapeHtml(e.meta.brand)}<br>`:""}
                    ${t?`<strong>📸 Фотографии:</strong> ${e.data.photos.length} Bilder<br>`:""}
                </div>

                <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin-bottom: 20px; font-size: 14px; line-height: 1.4;">
                    <strong>ℹ️ Примечание:</strong> Der Artikel wird als Entwurf in Vinted erstellt.
                    Falls Du den Entwurf nicht veröffentlichst, findest Du ihn später in der Anzeigenübersicht.
                </div>
                
                <div id="vinted-spinner-container" style="text-align: center; padding: 20px 0;">
                    <div id="vinted-spinner" style="
                        width: 40px; 
                        height: 40px; 
                        border: 4px solid #f3f4f6; 
                        border-top: 4px solid #09B1BA; 
                        border-radius: 50%; 
                        animation: spin 1s linear infinite; 
                        margin: 0 auto 15px;
                    "></div>
                    
                    <div id="vinted-status-text" style="
                        font-weight: 500; 
                        color: #09B1BA; 
                        margin-bottom: 5px;
                    ">
                        Vorbereitung...
                    </div>
                    
                    <div style="font-size: 13px; color: #6b7280;">
                        Bitte warten, während der Artikel übertragen wird
                    </div>
                </div>
            `,icon:null,showCancelButton:!0,showConfirmButton:!1,cancelButtonText:"Отмена",cancelButtonColor:"#dc3545",allowOutsideClick:!1,allowEscapeKey:!0,width:"500px",customClass:{popup:"vinted-transfer-modal"},didOpen:()=>{if(!document.getElementById("vinted-spinner-styles")){const e=document.createElement("style");e.id="vinted-spinner-styles",e.textContent=`
                        @keyframes spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                        .vinted-transfer-modal .swal2-html-container {
                            margin: 0 !important;
                            padding: 0 !important;
                        }
                    `,document.head.appendChild(e)}console.log("🚀 Artikel-Transfer gestartet")},willClose:e=>{e=e.querySelector(".swal2-cancel");e&&document.activeElement===e&&(console.log("❌ Artikel-Transfer abgebrochen - führe Reload durch"),i=!0,setTimeout(()=>{window.location.reload()},100))}}),s={isAborted:!1,updateStatus:e=>{if(!i&&!s.isAborted){const t=document.getElementById("vinted-status-text");t&&(t.textContent=e)}},showError:e=>{if(!i&&!s.isAborted){const t=document.getElementById("vinted-spinner"),a=document.getElementById("vinted-status-text"),n=document.getElementById("vinted-spinner-container");t&&(t.style.display="none"),a&&(a.innerHTML='<span style="color: #dc3545;">❌ Произошла ошибка</span>'),n&&(n.innerHTML+=`
                        <div style="color: #dc3545; margin-top: 10px; font-size: 14px;">
                            ${e}
                        </div>
                    `);const r=document.querySelector(".swal2-cancel");r&&(r.textContent="Закрыть",r.style.backgroundColor="#6b7280"),setTimeout(()=>{s.isAborted||s.close()},4e3)}},close:()=>{i||s.isAborted||Swal.close(),s.isAborted=!0},onAbort:null};return a.then(e=>{e.isDismissed&&e.dismiss===Swal.DismissReason.cancel&&(console.log("❌ Abbruch durch Cancel-Button"),i=!0,s.isAborted=!0,s.onAbort&&s.onAbort(),setTimeout(()=>{window.location.reload()},100))}),s}getErrorMessage(e){return e.message.includes("CSRF")?"Anmeldung bei Vinted erforderlich":e.message.includes("nicht verfügbar")?"Vinted Draft-Manager nicht verfügbar":e.message.includes("Photo Upload")?"Fehler beim Foto-Upload":e.message}async duplicateTemplate(e){var t={...e,id:`duplicate_${Date.now()}_`+Math.random().toString(36).substr(2,9),title:e.title+" (Kopie)",created_at:Date.now(),updated_at:Date.now()};await this.templateManager.saveTemplate(t)&&(this.recordValueMetric({type:"inventory_action",stage:"copied",source:"inventory",target:"inventory",mode:"vinted_dashboard",quantity:1}),await this.refreshTemplates(),this.showSuccess(`Artikel "${e.title}" wurde im Inventar dupliziert`))}async deleteTemplate(e){var t;if((await Swal.fire({title:"Удалить предметы из инвентаря?",text:`Möchtest Du den Artikel "${e.title}" wirklich aus dem Inventar löschen?`,icon:"warning",showCancelButton:!0,confirmButtonText:"Да, удалить",cancelButtonText:"Отмена",confirmButtonColor:"#dc3545"})).isConfirmed)try{await this.templateManager.deleteTemplate(e.id),console.log(`✅ Artikel ${e.id} gelöscht`),VintedAnalytics.track("template_deleted","vinted-templates","delete"),this.recordValueMetric({type:"inventory_action",stage:"deleted",source:"inventory",target:"inventory",mode:"vinted_dashboard",quantity:1}),this.linkManager&&(t=await this.linkManager.removeLinksForTemplate(e.id),console.log(`✅ ${t} Links für Vorlage ${e.id} entfernt`)),await this.refreshAllComponents(),this.showSuccess(`Artikel "${e.title}" wurde aus dem Inventar gelöscht`)}catch(e){console.error("Fehler beim Löschen des Artikels:",e),this.showError("Fehler beim Löschen des Artikels aus dem Inventar")}}async refreshAllComponents(){try{await this.refreshTemplates();const e=window.VintedEnhanced?.getDashboard();e&&e.components.ads&&(await e.components.ads.loadData(!0),e.components.ads.table&&e.components.ads.table.refresh(),console.log("✅ Ads-Komponente aktualisiert")),console.log("✅ Alle Dashboard-Komponenten aktualisiert")}catch(e){console.error("Fehler beim Aktualisieren der Komponenten:",e)}}async refreshTemplates(){await this.loadData(),this.updateStats(),this.showSuccess("Artikel erfolgreich im Inventar aktualisiert")}async refreshTable(){this.table&&(await this.loadData(),this.table.refresh())}updateStats(){const e=document.getElementById("template-count");e&&(e.textContent=this.templates.length)}escapeHtml(e){if(!e)return"";const t=document.createElement("div");return t.textContent=e,t.innerHTML}formatDate(e){return e?new Date(e).toLocaleDateString("de-DE",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"Unbekannt"}showButtonLoading(e,t="⏳"){e&&(e.disabled=!0,e.textContent=t,e.style.opacity="0.7")}hideButtonLoading(e,t="🌐"){e&&(e.disabled=!1,e.textContent=t,e.style.opacity="1")}showSuccess(e){this.helper.showToast(e,"success")}showError(e){this.helper.showToast(e,"error")}destroy(){this._headerClickHandler=null,this.table&&(this.table.destroy(),this.table=null)}}