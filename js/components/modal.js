class Modal{static ensureStyles(){if(!document.getElementById("ke-legacy-modal-styles")){const o=document.createElement("style");o.id="ke-legacy-modal-styles",o.textContent=`
            .ke-modal-root {
                position: fixed;
                inset: 0;
                z-index: 2147483646;
                box-sizing: border-box;
            }

            .ke-modal-root .mfp-bg {
                position: absolute;
                inset: 0;
                background: rgba(0, 0, 0, 0.56);
            }

            .ke-modal-root .mfp-wrap {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 16px;
                box-sizing: border-box;
            }

            .ke-modal-root .mfp-container {
                width: 100%;
                max-width: 760px;
            }

            .ke-modal-root .mfp-content {
                width: 100%;
            }

            .ke-modal-root .modal-dialog {
                position: relative;
                margin: 0 auto;
                background: #fff;
                border-radius: 14px;
                box-shadow: 0 18px 60px rgba(0, 0, 0, 0.28);
                padding: 24px;
                max-height: calc(100vh - 32px);
                overflow: auto;
                color: #1e1f23;
                line-height: 1.4;
            }

            .ke-modal-root .mfp-popup-small {
                max-width: 560px;
            }

            .ke-modal-root .mfp-popup-huge {
                max-width: min(1120px, calc(100vw - 32px));
            }

            .ke-modal-root .modal-dialog header h2 {
                margin: 0 32px 14px 0;
                font-size: 22px;
                line-height: 1.3;
                color: #17181c;
            }

            .ke-modal-root .modal-dialog-content .modal-body {
                font-size: 16px;
                color: #1f2025;
                line-height: 1.45;
            }

            .ke-modal-root .modal-dialog--buttons {
                margin-top: 20px;
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                flex-wrap: wrap;
            }

            .ke-modal-root .modal-dialog--buttons a,
            .ke-modal-root .modal-dialog--buttons button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                min-height: 42px;
                padding: 0 18px;
                border-radius: 999px;
                border: 1px solid #c6c8cf;
                background: #fff;
                color: #1e1f23;
                text-decoration: none;
                cursor: pointer;
                font-size: 15px;
                font-weight: 600;
                line-height: 1;
                box-sizing: border-box;
            }

            .ke-modal-root .modal-dialog--buttons #ke-decision-submit {
                border-color: #ffc107;
                background: #ffc107;
                color: #1e1f23;
            }

            .ke-modal-root .modal-dialog--buttons #ke-decision-submit:hover {
                filter: brightness(0.97);
            }

            .ke-modal-root .modal-dialog--buttons #ke-decision-cancel:hover {
                background: #f7f7f9;
            }

            .ke-modal-root .mfp-close {
                position: absolute;
                top: 10px;
                right: 12px;
                width: 32px;
                height: 32px;
                border: none;
                border-radius: 999px;
                background: transparent;
                color: #2b2d33;
                font-size: 30px;
                line-height: 1;
                text-align: center;
                cursor: pointer;
                text-decoration: none;
            }

            .ke-modal-root .mfp-close::before {
                content: "\\00d7";
            }

            @media (max-width: 640px) {
                .ke-modal-root .mfp-wrap {
                    padding: 10px;
                }

                .ke-modal-root .modal-dialog {
                    padding: 18px;
                    max-height: calc(100vh - 20px);
                }

                .ke-modal-root .modal-dialog header h2 {
                    font-size: 19px;
                }
            }
        `,(document.head||document.documentElement).appendChild(o)}}constructor(o="my-modal",e,t,i="",d=!0,l=!0){this.modal_id=o,this.header_text=e,this.modal_body=t,this.modal_footer=i,this.modal_huge=d,this.modal_close=l,this.modal_ele=null,Modal.ensureStyles(),this.create(),this.initEvents()}create(){let o="";isEmpty(this.modal_footer)||(o=`
                <footer>
                    ${this.modal_footer}
                </footer>
            `);var e=`
            <div class="mfp-bg mfp-ready"></div>
            <div class="mfp-wrap mfp-close-btn-in mfp-auto-cursor mfp-ready" tabindex="-1" style="overflow: hidden auto;">
                <div class="mfp-container mfp-s-ready mfp-inline-holder"><div class="mfp-content">
                    <div id="feature-info-dialog-highlight" class="modal-dialog mfp-popup-${this.modal_huge?"huge":"small"}">
                        <header>
                            <h2>${this.header_text}</h2>
                        </header>
                        <section class="modal-dialog-content">
                            <div class="modal-body">
                                ${this.modal_body}
                            </div>
                        </section>
                        ${o}
                        ${this.modal_close?'<a title="Закрыть (Esc)" type="button" class="mfp-close"></a>':""}
                    </div>
                </div></div>
            </div>
        `;let t=document.createElement("div");t.innerHTML=e,t.classList.add("ke-modal-root"),t.setAttribute("id",this.modal_id),document.body.appendChild(t),this.modal_ele=t}close(){this.modal_ele?.remove()}initEvents(){const e=this,o=document.querySelector(`#${e.modal_id} .mfp-close`);o&&o.addEventListener("click",o=>{e.close()},!1)}}class Confirm{constructor(o,e,t="Löschen",i){if((!e||isEmpty(e))&&(console.log("Fragestellung angeben!"),i))return i(!1);this.title=o,this.question=e,this.submit_title=t,this.call(o=>{if(i)return i(o)})}call(e){var o=`
                ${this.question}
                <div class="modal-dialog--buttons">
                    <a id="ke-decision-cancel" class="magnific-close button-secondary">Отмена</a>
                    <button id="ke-decision-submit" class="ke-button">${this.submit_title}</button>
                </div>
        `;const t=new Modal("decisionModal",this.title,o,"",!1),i=t.modal_ele?.querySelector("#ke-decision-cancel"),d=t.modal_ele?.querySelector("#ke-decision-submit");if(!i||!d){o=window.confirm(this.question);return t.close(),e?e(o):void 0}i.addEventListener("click",o=>{if(o.preventDefault(),t.close(),e)return e(!1)},!1),d.addEventListener("click",o=>{if(o.preventDefault(),t.close(),e)return e(!0)},!1)}}