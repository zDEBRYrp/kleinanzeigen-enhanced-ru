class DashboardSettingsComponent{constructor(e,t){this.helper=e,this.templateManager=t,this.container=null,this.storageKey="vinted_ad_templates"}async render(e){this.container=e;var t=(await Storage.get(this.storageKey)||[]).length;e.innerHTML=`
            <div class="vinted-dashboard-settings" style="display: flex; justify-content: center; padding: 40px 20px;">
                <div style="max-width: 600px; width: 100%; background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); padding: 30px;">
                    
                    <!-- Import/Export Section -->
                    <div style="text-align: center; margin-bottom: 30px;">
                        <h3 style="margin: 0 0 10px 0; font-size: 20px; font-weight: 600;">Импорт и экспорт</h3>
                        <p style="margin: 0 0 20px 0; color: #666;">
                            ${t} Artikel gespeichert
                        </p>
                        <div style="display: flex; gap: 12px; justify-content: center;">
                            <button class="vd-btn vd-btn-primary" id="vinted-export-templates">
                                Artikel exportieren
                            </button>
                            <button class="vd-btn vd-btn-secondary" id="vinted-import-templates">
                                Artikel importieren
                            </button>
                            <input type="file" 
                                   id="vinted-import-file" 
                                   accept=".json" 
                                   style="display: none;">
                        </div>
                    </div>

                    <!-- Divider -->
                    <div style="border-top: 2px solid #f3f4f6; margin: 30px 0;"></div>

                    <!-- Danger Zone -->
                    <div style="text-align: center;">
                        <h3 style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600; color: #ef4444;">
                            Gefahrenbereich
                        </h3>
                        <p style="margin: 0 0 20px 0; color: #666; font-size: 14px;">
                            Diese Aktion kann nicht rückgängig gemacht werden!
                        </p>
                        <button class="vd-btn vd-btn-danger" id="vinted-clear-templates">
                            Alle Artikel löschen
                        </button>
                    </div>
                </div>
            </div>
        `,this.attachEventListeners()}attachEventListeners(){const e=document.getElementById("vinted-export-templates");e&&e.addEventListener("click",()=>this.handleExport());const t=document.getElementById("vinted-import-templates");t&&t.addEventListener("click",()=>this.handleImportClick());const n=document.getElementById("vinted-import-file");n&&n.addEventListener("change",e=>this.handleImportFile(e));const i=document.getElementById("vinted-clear-templates");i&&i.addEventListener("click",()=>this.handleClearTemplates())}async handleExport(){try{var e=await Storage.get(this.storageKey)||[];if(!e||0===e.length)return void await Swal.fire({icon:"info",title:"Нет статей",text:"В инвентаре нет предметов Vinted для экспорта.",confirmButtonText:"OK"});var t={version:"1.0",exportDate:(new Date).toISOString(),source:"vinted_dashboard",templatesCount:e.length,templates:e},n=JSON.stringify(t,null,2),i=new Blob([n],{type:"application/json"}),r=URL.createObjectURL(i);const o=document.createElement("a");o.href=r,o.download=`vinted-templates-${(new Date).toISOString().split("T")[0]}.json`,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(r),await Swal.fire({icon:"success",title:"Экспорт выполнен успешно",text:e.length+" Artikel wurden erfolgreich exportiert.",confirmButtonText:"OK"})}catch(e){console.error("Export-Fehler:",e),await Swal.fire({icon:"error",title:"Экспорт не удался",text:"Произошла ошибка при экспорте элементов.",confirmButtonText:"OK"})}}handleImportClick(){const e=document.getElementById("vinted-import-file");e&&e.click()}async handleImportFile(t){const e=t.target.files?.[0];if(e)try{var n=await e.text(),i=JSON.parse(n);if(!i.templates||!Array.isArray(i.templates))throw new Error("Ungültiges Dateiformat");var r=i.templates.length;if(!(await Swal.fire({icon:"question",title:"Импортировать элементы",html:`
                    <p>Файл содержит <strong>${r}</strong> Статья.</p>
                    <p class="text-warning">Существующие статьи будут перезаписаны!</p>
                `,showCancelButton:!0,confirmButtonText:"Импорт",cancelButtonText:"Отмена",confirmButtonColor:"#28a745",cancelButtonColor:"#6c757d"})).isConfirmed)return void(t.target.value="");await Storage.set(this.storageKey,i.templates),await Swal.fire({icon:"success",title:"Импорт выполнен успешно.",text:r+" Artikel wurden erfolgreich importiert.",confirmButtonText:"OK"}),t.target.value=""}catch(e){console.error("Import-Fehler:",e),await Swal.fire({icon:"error",title:"Импорт не удался",text:e.message||"Die Datei konnte nicht importiert werden.",confirmButtonText:"OK"}),t.target.value=""}}async handleClearTemplates(){var e=await Storage.get(this.storageKey)||[];if(e&&0!==e.length){e=await Swal.fire({icon:"warning",title:"Удалить все предметы из инвентаря?",html:`
                <p>Ты там, <strong>${e.length}</strong> Удалить статью.</p>
                <p class="text-danger"><strong>Это действие невозможно отменить!</strong></p>
            `,showCancelButton:!0,confirmButtonText:"Да, удалить все",cancelButtonText:"Отмена",confirmButtonColor:"#dc3545",cancelButtonColor:"#6c757d"});if(e.isConfirmed)if((await Swal.fire({icon:"warning",title:"Действительно уверен?",text:"Последний шанс - все предметы будут безвозвратно удалены из инвентаря!",showCancelButton:!0,confirmButtonText:"Удалить навсегда",cancelButtonText:"Но не",confirmButtonColor:"#dc3545",cancelButtonColor:"#6c757d"})).isConfirmed)try{await Storage.remove(this.storageKey),await Swal.fire({icon:"success",title:"Удалено",text:"Все предметы были успешно удалены из инвентаря.",confirmButtonText:"OK"})}catch(e){console.error("Fehler beim Löschen:",e),await Swal.fire({icon:"error",title:"Ошибка",text:"При удалении элементов произошла ошибка.",confirmButtonText:"OK"})}}else await Swal.fire({icon:"info",title:"Нет статей",text:"В инвентаре нет предметов, которые можно было бы удалить.",confirmButtonText:"OK"})}destroy(){this.container=null}}window.DashboardSettingsComponent=DashboardSettingsComponent;