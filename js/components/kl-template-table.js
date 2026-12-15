const TemplateTableSection={isInitialized:!1,templates:[],open(){this.isInitialized||this.init(),this.showModal(),this.loadTemplates()},init(){this.createModalStructure(),this.initEvents(),this.isInitialized=!0},createModalStructure(){var e=`
            <div id="templateModal" class="ke-modal" tabindex="-1" role="dialog">
                <div class="ke-modal-dialog modal-xl" role="document">
                    <div class="ke-modal-content">
                        <div class="ke-modal-header">
                            <h5 class="ke-modal-title">Инвентарь <span class="badge"><a href="#" id="openTemplates">Открыть в панели управления</a></span></h5>
                            <button type="button" class="ke-close" data-dismiss="modal" aria-label="Закрыть">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="ke-modal-body">
                            <div id="customLoader">
                                <!-- <img> вместо этого <object>, siehe Designs-Loader in create-new-ad.js -->
                                <img width="100" height="100" alt="" src="${chrome.runtime.getURL("images/LogoAnimation.svg")}">
                            </div>
                            <table id="templateTable"></table>
                        </div>
                    </div>
                </div>
            </div>
        `;document.body.insertAdjacentHTML("beforeend",e)},showModal(){document.getElementById("templateModal").style.display="block"},hideModal(){document.getElementById("templateModal").style.display="none"},showLoader(){document.getElementById("customLoader").style.display="flex"},hideLoader(){document.getElementById("customLoader").style.display="none"},async loadTemplates(){this.showLoader();var e=await Storage.get("maxTemplates")||MAX_TEMPLATES_FREE;let t=this.templates.length?this.templates:await this.initTableData();e=t.slice(0,e);this.templates=e,$.fn.DataTable.isDataTable("#templateTable")?$("#templateTable").DataTable().clear().rows.add(this.templates).draw():await this.initTable(),this.hideLoader()},async initTable(){const l=chrome.runtime.getURL("images/kleinanzeigen_logo.svg"),o=chrome.runtime.getURL("images/facebook_logo.svg"),r=chrome.runtime.getURL("images/markt_logo.svg"),s=chrome.runtime.getURL("images/quoka_logo.png"),d=chrome.runtime.getURL("images/willhaben_logo.png"),e=document.createElement("style");e.textContent=`
            .action-buttons {
                display: flex;
                justify-content: flex-start;
                align-items: center;
            }
            .action-button, .platform-button {
                background: none;
                border: none;
                padding: 5px;
                margin: 0 2px;
                cursor: pointer;
                transition: transform 0.2s;
            }
            .action-button:hover, .platform-button:hover {
                transform: scale(1.1);
            }
            .action-button img, .platform-button img {
                width: 28px;
                height: 28px;
                object-fit: contain;
            }
            
        `,document.head.appendChild(e),$("#templateTable").DataTable({scrollY:"60vh",autoWidth:!0,data:this.templates,processing:!0,pageLength:100,lengthChange:!1,order:[7,"desc"],columns:[{data:null,title:"Перенести товар",orderable:!1,render:function(e,t,a){const i=a.template_id,n=[{name:"kleinanzeigen",logo:l,title:"Открыть на Kleinanzeigen"},{name:"facebook",logo:o,title:"Опубликовать на Facebook"},{name:"markt",logo:r,title:"Опубликовать на Markt"},{name:"quoka",logo:s,title:"Опубликовать на Quoka"},{name:"willhaben",logo:d,title:"Опубликовать на Willhaben"}];return n.map(e=>`
                            <button class="platform-button ${e.name}-button" 
                                    data-template-id="${i}" 
                                    data-platform="${e.name}"
                                    title="${e.title}">
                                <img src="${e.logo}" alt="${e.name}">
                            </button>
                        `).join("")}},{data:"template_id",title:"",visible:!1},{data:"image",title:"Фото",className:"table-text-center",render:function(e,t,a){return e?`<img src="${e}" class="table-col-max-100 table-img">`:`
                        <svg xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" fill="currentColor" class="bi bi-camera" viewBox="0 0 16 16">
                            <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1v6zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4H2z"/>
                            <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z"/>
                        </svg>
                        `}},{data:"title",title:"Название товара"},{data:"description",title:"Описание",render:(e,t,a)=>e&&150<e.length?e.substring(0,150)+"...":e},{data:"price",title:"Цена",render:(e,t,a)=>e?e+" €":""},{data:"posterType",title:"Typ"},{data:"created",title:"Дата создания",render:DataTable.render.datetime("DD.MM.YYYY")},{data:null,title:"Удалить",orderable:!1,render:function(e,t,a){return`
                            <button class="remove-template-button ke-button" data-template-id="${a.template_id}" style="background-color:#dc3545;padding:1rem;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" fill="white" class="bi bi-trash2" viewBox="0 0 16 16">
                                    <path d="M14 3a.7.7 0 0 1-.037.225l-1.684 10.104A2 2 0 0 1 10.305 15H5.694a2 2 0 0 1-1.973-1.671L2.037 3.225A.7.7 0 0 1 2 3c0-1.105 2.686-2 6-2s6 .895 6 2M3.215 4.207l1.493 8.957a1 1 0 0 0 .986.836h4.612a1 1 0 0 0 .986-.836l1.493-8.957C11.69 4.689 9.954 5 8 5s-3.69-.311-4.785-.793"/>
                                </svg>
                            </button>
                        `}}],language:dataTableLanguageDE});$("#templateTable").on("click",".platform-button",async function(){const e=$(this);var t=decodeURIComponent(e.data("template-id"));const a=e.data("platform");var i,n=e.html();e.prop("disabled",!0).html("Lädt...");try{"kleinanzeigen"===a?await(async e=>{if(e){var t=await Template.get(e);if(t){const a=t?.data||!1;if(a){if(delete a.adId,delete a.latitude,delete a.longitude,a.flow="true",!await detectPrivateCommercialMismatch(a.posterType))return await Storage.set("edit_template_title",e),Template.openOnEK(t,!1,!0,"template_table");alert(Helper.getNoBusinessLicenseInfo().message,"","warning")}}else alert("Товар не найден в инвентаре!","","warning")}})(t):(i=await chrome.runtime.sendMessage({action:"getTemplateImages",templateTitle:t}),await PlatformPublishManager.publishFromTemplate(a,t,i)),analytics("openTemplateOn"+(a.charAt(0).toUpperCase()+a.slice(1)))}catch(e){console.error(`Error with ${a}:`,e),"function"==typeof trackCoreFailure&&trackCoreFailure("kleinanzeigen"===a?{type:"inventory_action",reason:e,source:"inventory",target:"kleinanzeigen"}:{type:"listing_transfer",reason:e,source:"inventory",target:String(a||"unknown")}),alert("Произошла ошибка. Пожалуйста, повторите попытку позже.","","warning")}finally{e.prop("disabled",!1).html(n)}}),$("#templateTable tbody").on("click",".remove-template-button",async e=>{const t=$(e.currentTarget);var e=decodeURIComponent(t.data("template-id"));e?(await Swal.fire({title:"Вы уверены?",text:"Этот предмет будет навсегда удален из инвентаря!",icon:"warning",target:document.querySelector(".ke-modal-content"),showCancelButton:!0,confirmButtonColor:"green",confirmButtonText:"Да, удалить",cancelButtonText:"Отмена"})).isConfirmed&&(await Template.delete(e)?(await chrome.runtime.sendMessage({action:"deleteTemplateImages",templateTitle:e}),await chrome.runtime.sendMessage({action:"deleteTemplatePDFs",templateTitle:e}),e=t.closest("tr"),$("#templateTable").DataTable().row(e).remove().draw(),this.templates=[],alert("Предмет успешно удален из инвентаря.")):alert("Не удалось удалить предмет из инвентаря.","","warning")):console.log("Fehler")})},async initTableData(){const e=await Template.get(null)||[];if(!e?.length)return[];const t=new Map;for(const i of e){var a=i.title;const n=await chrome.runtime.sendMessage({action:"getFirstTemplateImage",templateTitle:a});n?.includes("base64,")&&t.set(a,n)}return e.map(e=>({template_id:encodeURIComponent(e.title),image:(e=>t.get(e)||"")(e.title),title:e.title,price:e.data.priceAmount,description:e?.data?.description||"",posterType:"PRIVATE"===e.data.posterType?"privat":"gewerblich",zip:e.data.zipCode,created:e.created_at}))},initEvents(){document.querySelector(".ke-close").onclick=()=>this.hideModal(),window.onclick=e=>{e.target===document.getElementById("templateModal")&&this.hideModal()},document.getElementById("openTemplates").addEventListener("click",e=>{e.preventDefault(),chrome.runtime.sendMessage({action:"openDashboard",tab:"inventar"}),analytics("openDashboardTemplatesFromCreateNewAdPage")})}};