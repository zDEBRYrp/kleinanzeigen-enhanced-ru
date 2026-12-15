class VintedModalBase{constructor(e,t){this.modalId=e,this.title=t,this.isInitialized=!1,this.modal=null,this.baseZIndex=100015}createModalStructure(e=""){e=`
            <div id="${this.modalId}" class="vke-modal" tabindex="-1" role="dialog">
                <div class="vke-modal-dialog vke-modal-xl" role="document">
                    <div class="vke-modal-content">
                        <div class="vke-modal-header">
                            <h3 class="vke-modal-title">${this.title}</h3>
                            <button type="button" class="vke-close" aria-label="Закрыть">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="vke-modal-body">
                            ${e}
                        </div>
                    </div>
                </div>
            </div>
        `;document.body.insertAdjacentHTML("beforeend",e),this.modal=document.getElementById(this.modalId),this.initModalEvents()}initModalEvents(){if(this.modal){const e=this.modal.querySelector(".vke-close");e&&e.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),this.hideModal()}),this.modal.addEventListener("click",e=>{e.target===this.modal&&this.hideModal()}),document.addEventListener("keydown",e=>{"Escape"===e.key&&this.isModalVisible()&&this.hideModal()})}}showModal(){var e;this.modal&&(e=this.calculateModalZIndex(),this.modal.style.zIndex=e,this.modal.style.display="flex",document.body.style.overflow="hidden",setTimeout(()=>{const e=this.modal.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');e&&e.focus()},100))}hideModal(){this.modal&&(this.modal.style.display="none",this.hasOtherModalsOpen()||(document.body.style.overflow="auto"))}isModalVisible(){return this.modal&&"flex"===this.modal.style.display}calculateModalZIndex(){const e=document.querySelectorAll(".vke-modal");let t=this.baseZIndex;return e.forEach(e=>{e=parseInt(e.style.zIndex||0);e>t&&(t=e)}),Math.max(t+10,this.baseZIndex)}hasOtherModalsOpen(){var e=document.querySelectorAll(".vke-modal");return Array.from(e).some(e=>e!==this.modal&&"flex"===e.style.display)}showLoader(){const e=this.modal?.querySelector(".vke-loader"),t=this.modal?.querySelector(".vke-content");e&&(e.style.display="flex"),t&&(t.style.display="none")}hideLoader(){const e=this.modal?.querySelector(".vke-loader"),t=this.modal?.querySelector(".vke-content");e&&(e.style.display="none"),t&&(t.style.display="block")}remove(){this.modal?.parentNode&&this.modal.parentNode.removeChild(this.modal),this.modal=null,this.isInitialized=!1;const e=document.getElementById("vke-sweetalert-zindex");e?.parentNode&&e.parentNode.removeChild(e)}}