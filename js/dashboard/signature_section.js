class SignatureSection{constructor(){this.initEvents(),this.table=$("#signatureTable"),this.signTemplates={0:{title:"Ответственность",text:"\n❗Der Verkauf erfolgt unter Ausschluss jeglicher Sach­mangelhaftung."},1:{title:"Контактные данные",text:`➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖
Kontaktdaten:
☎️ +49 0123456789
⏰ Erreichbar zw. 7 und 15 Uhr
✍️ E-Mail: info@meine-seite.de
► www.meine-seite.de
➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖`},2:{title:"Разделитель 1",text:"____________________________________"},3:{title:"Разделитель 2",text:"➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖➖"},4:{title:"Маркированный список",text:`•
•
•
•
•
`},5:{title:"Оценка",text:`⭐⭐⭐⭐⭐ Top Service
⭐⭐⭐⭐⭐ Schnelle Lieferung
⭐⭐⭐⭐⭐ Großartiger Support!`}}}async render(){this.table.bootstrapTable("destroy"),this.renderTable(),this.setSignaturesCounter()}async setSignaturesCounter(){var e=(await Storage.get("signatures"))?.length||0;const t=document.getElementById("signatures-counter");var a=await Storage.get("user.features");let i;a?.ProduktName&&"Basic"!==a.ProduktName?(i=1/0,Storage.set("maxSignatures",1/0)):i=MAX_SIGNATURES_FREE,i===1/0?t.innerText=""+e:(t.innerText=e+"/"+i,e>=i?t.classList.add("text-danger"):t.classList.remove("text-danger"))}actionButtons(){return`
            <div class="btn-group" role="group" aria-label="Действия">
                <button class="editSignature btn btn-xxl btn-link">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="deleteSignature btn btn-xxl btn-link">
                    <i class="bi bi-trash2"></i>
                </button>
            </div>  
        `}escapeTableValue(e){return Helper.escapeHtml(String(e??""))}onOpenEditSignatureModal(e){const t=document.getElementById("addEditSignatureModal");t.querySelector("#addEditSignatureModalLabel").textContent="Редактировать текстовый шаблон",t.querySelector("#actionButtonSignatureModal").setAttribute("data-current-signature",e.sign_id),t.querySelector("#SignatureTitle").value=e.sign_title,t.querySelector("#SignatureBody").value=e.sign_body,this.renderSignTemplates(),$("#addEditSignatureModal").modal("show")}async onDeleteSignature(e){await Confirm("Textvorlage löschen?",{yesButtonType:"danger"})&&(e=e.sign_id,isNaN(e)?alert("Текстовый шаблон не найден.","warning"):(await Signature.del(e),this.render()))}async renderTable(){var e={"click .editSignature":(e,t,a)=>{this.onOpenEditSignatureModal(a),analytics("editSignatureAction")},"click .deleteSignature":(e,t,a)=>{this.onDeleteSignature(a),analytics("deleteSignatureAction")}};let t=await Signature.get();t=t.map((e,t)=>({...e,sign_id:t})),this.table.bootstrapTable({data:t,locale:"de-DE",uniqueId:"sign_id",pagination:!1,search:!0,trimOnSearch:!1,searchTimeOut:200,sortName:"sign_title",sortOrder:"asc",sortable:!0,sortClass:"table-active",classes:"table custom-table-styles",cookie:!0,cookieIdTable:"signatureTable",cookieStorage:"localStorage",cookiesEnabled:["bs.table.columns","bs.table.pageList"],stickyHeader:!0,stickyHeaderOffsetY:68,columns:[{field:"sign_id",title:"ID",visible:!1},{field:"sign_title",title:"Название",sortable:!0,align:"left",formatter:e=>this.escapeTableValue(e)},{field:"sign_body",title:"Содержимое",sortable:!0,align:"left",formatter:e=>this.escapeTableValue(e)},{field:"action",title:"Действия",clickToSelect:!1,formatter:this.actionButtons,events:e,align:"left"}]})}renderSignTemplates(){const e=document.getElementById("signTemplates");let t="";for(const a in this.signTemplates)t+=`
            <div class="col mb-2">
                <div data-id="${a}" class="card shadow-sm border-success cursor-pointer card-hover template-card insertSignTemplate mb-0">
                    <div class="card-body">
                        <p class="card-text">
                        <i class="bi bi-plus-lg" style="font-size:1em;"></i>
                        ${this.signTemplates[a].title}
                        </p>
                    </div>
                </div>
            </div>
            `;e.innerHTML=t}initEvents(){document.getElementById("addEditSignatureModal").addEventListener("click",async e=>{e?.target?.closest(".insertSignTemplate")&&(e.preventDefault(),e=e.target.closest(".insertSignTemplate").getAttribute("data-id"),(e=this.signTemplates[e])&&(document.getElementById("SignatureTitle").value=e.title,document.getElementById("SignatureBody").value=e.text,analytics("insertSignaturePredefinedTemplate")))}),document.getElementById("reloadSignatures").addEventListener("click",e=>{this.render(),analytics("reloadSignatures")}),document.getElementById("addSignatureButton").addEventListener("click",e=>{e.preventDefault(),this.renderSignTemplates();const t=document.getElementById("addEditSignatureModal");t.querySelector("#actionButtonSignatureModal").removeAttribute("data-current-signature"),t.querySelector("#addEditSignatureModalLabel").textContent="Добавить текстовый шаблон",$("#addEditSignatureModal").modal("show")}),document.getElementById("actionButtonSignatureModal").addEventListener("click",async e=>{e.preventDefault();var t=document.getElementById("SignatureTitle").value,a=document.getElementById("SignatureBody").value;t&&a?(e=document.getElementById("actionButtonSignatureModal").getAttribute("data-current-signature"))?await Signature.edit(e,t,a)&&(alert("Текстовый шаблон успешно изменен."),this.render()):(await Signature.set(t,a),this.render()):console.log("Kein Titel oder Inhalt!")})}}