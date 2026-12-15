const Confirm=async(t="",e={})=>{if(!t)return console.error("Keine Fragestellung angegeben!"),!1;e={hint:"",yesButtonTitle:"Löschen",yesButtonType:"success",yesButtonSize:"lg",noButtonTitle:"Abbrechen",noButtonType:"secondary",border:!1,closeButton:!0,showNoButton:!1,extraButtonTitle:"",...e};const d=document.createElement("div");return d.classList.add("modal","fade"),d.setAttribute("tabindex","-1"),d.setAttribute("role","dialog"),d.setAttribute("id","confirmModal"),d.style.zIndex="9999 !important",d.innerHTML=`
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content ${e.border?"modal-custom-border":""}">
          <div class="modal-header">
            <h5 class="modal-title">${t}</h5>
            <button id="closeButton" type="button" class="btn btn-link ${e.closeButton?"":"hide"}" data-dismiss="modal" aria-label="Закрыть">
              <i class="bi bi-x-lg text-secondary" style="font-size:1.5em"></i>
            </button>
          </div>
          <div class="modal-body mb-3 text-center">
            <p class="${e.hint?"":"hidden"}" id="hint">${e.hint}</p>
            <div class="${e.hint?"mt-4":""}">
              ${e.showNoButton?`<button type="button" id="actionButtonNo" data-dismiss="modal" class="btn ${e.yesButtonSize?"btn-"+e.yesButtonSize:""} btn-${e.noButtonType} mr-2">${e.noButtonTitle}</button>`:""}
              <button type="button" id="actionButtonYes" data-dismiss="modal" class="btn ${e.yesButtonSize?"btn-"+e.yesButtonSize:""} btn-${e.yesButtonType}">${e.yesButtonTitle}</button>
            </div>
            ${e.extraButtonTitle?`
              <div class="mt-3">
                <button type="button" id="actionButtonExtra" data-dismiss="modal" class="btn btn-sm btn-link text-secondary">${e.extraButtonTitle}</button>
              </div>`:""}
          </div>
        </div>
      </div>
    `,document.body.appendChild(d),new Promise((e,t)=>{const n=d.querySelector("#actionButtonYes"),o=d.querySelector("#actionButtonNo"),i=d.querySelector("#actionButtonExtra"),s=d.querySelector("#closeButton");n.addEventListener("click",()=>e(!0)),o?.addEventListener("click",()=>e(!1)),i?.addEventListener("click",()=>e("extra")),s.addEventListener("click",()=>e(!1)),$(d).modal("show"),$(d).on("hidden.bs.modal",function(t){document.body.removeChild(d),e(!1)})})};