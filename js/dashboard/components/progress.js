class Progress{constructor(e,s,t=null){let r=document.getElementById("progressModal");r&&($(r).modal("dispose"),r.parentNode.removeChild(r)),Progress.instance&&(Progress.instance=null),this.min=e,this.max=s,this.currentValue=e,this.cancelRequested=!1,this.hidden=!1,this.failureTitle=null,this.customTitle=t,this.customDetail=null,this.modal=this.createModal(),document.body.appendChild(this.modal),$(this.modal).modal({backdrop:"static",keyboard:!1}),$(this.modal).one("shown.bs.modal",()=>{this.initProgressBar()}),(Progress.instance=this).update(this.currentValue)}initProgressBar(){this.hidden||this.update(this.currentValue)}setTitle(e){this.customTitle=e,this.update(this.currentValue)}setDetail(e){this.customDetail=e,this.update(this.currentValue)}setRange(e,s){this.min=e,this.max=s,this.currentValue=e,this.update(e)}createModal(){let e=document.createElement("div");return e.setAttribute("id","progressModal"),e.classList.add("modal","fade"),e.tabIndex=-1,e.role="dialog",e.ariaLabelledby="progressModalTitle",e.ariaHidden="true",e.innerHTML=`
            <div class="modal-dialog modal-sm modal-dialog-centered" role="document">
                <div class="modal-content ke-progress-modal">
                    <div class="modal-body">
                        <div class="ke-progress-container">
                            <div class="ke-progress-circle-container">
                                <svg class="ke-progress-circle" viewBox="0 0 120 120">
                                    <circle class="ke-progress-circle-bg" cx="60" cy="60" r="50"/>
                                    <circle class="ke-progress-circle-fill" cx="60" cy="60" r="50"/>
                                </svg>
                                <div class="ke-progress-percentage">0%</div>
                            </div>
                            <div class="ke-progress-info">
                                <h5 class="ke-progress-title">Обработка продолжается</h5>
                                <p class="ke-progress-text">0 / 0</p>
                                <div class="ke-progress-bar-container">
                                    <div class="ke-progress-bar-bg">
                                        <div class="ke-progress-bar-fill"></div>
                                    </div>
                                </div>
                            </div>
                            <div class="ke-progress-pulse"></div>
                        </div>
                    </div>
                </div>
            </div>`,this.addStyles(),e}addStyles(){if(!document.getElementById("ke-progress-styles")){const e=document.createElement("style");e.id="ke-progress-styles",e.textContent=`
            .ke-progress-modal {
                border: none;
                border-radius: 20px;
                overflow: hidden;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            }

            .ke-progress-modal .modal-body {
                padding: 40px 30px;
                background: linear-gradient(135deg, #1a2036 0%, #101420 100%);
            }

            body.light-mode .ke-progress-modal .modal-body {
                background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
            }

            .ke-progress-container {
                position: relative;
                text-align: center;
            }

            .ke-progress-circle-container {
                position: relative;
                width: 120px;
                height: 120px;
                margin: 0 auto 30px;
            }

            .ke-progress-circle {
                width: 100%;
                height: 100%;
                transform: rotate(-90deg);
            }

            .ke-progress-circle-bg {
                fill: none;
                stroke: rgba(255, 193, 7, 0.1);
                stroke-width: 8;
            }

            body.light-mode .ke-progress-circle-bg {
                stroke: rgba(255, 193, 7, 0.2);
            }

            .ke-progress-circle-fill {
                fill: none;
                stroke: #ffc107;
                stroke-width: 8;
                stroke-linecap: round;
                stroke-dasharray: 314.16;
                stroke-dashoffset: 314.16;
                transition: stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .ke-progress-percentage {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                font-size: 24px;
                font-weight: 600;
                color: #ffc107;
                line-height: 1;
                margin: 0;
                padding: 0;
            }

            .ke-progress-info {
                position: relative;
                z-index: 1;
            }

            .ke-progress-title {
                font-size: 18px;
                font-weight: 600;
                margin: 0 0 10px 0;
                padding: 0;
                color: #fff;
                line-height: 1.2;
            }

            body.light-mode .ke-progress-title {
                color: #333;
            }

            .ke-progress-text {
                font-size: 14px;
                color: rgba(255, 255, 255, 0.7);
                margin: 0 0 20px 0;
                padding: 0;
                line-height: 1.2;
            }

            body.light-mode .ke-progress-text {
                color: rgba(0, 0, 0, 0.6);
            }

            .ke-progress-bar-container {
                width: 100%;
                margin-top: 20px;
            }

            .ke-progress-bar-bg {
                width: 100%;
                height: 6px;
                background: rgba(255, 193, 7, 0.1);
                border-radius: 3px;
                overflow: hidden;
                position: relative;
            }

            body.light-mode .ke-progress-bar-bg {
                background: rgba(255, 193, 7, 0.2);
            }

            .ke-progress-bar-fill {
                height: 100%;
                background: linear-gradient(90deg, #ffc107 0%, #ffdb4d 100%);
                border-radius: 3px;
                width: 0%;
                transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                position: relative;
                overflow: hidden;
            }

            .ke-progress-bar-fill::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                bottom: 0;
                right: 0;
                background: linear-gradient(
                    90deg,
                    transparent,
                    rgba(255, 255, 255, 0.3),
                    transparent
                );
                transform: translateX(-100%);
                animation: ke-progress-shimmer 2s infinite;
            }

            @keyframes ke-progress-shimmer {
                0% {
                    transform: translateX(-100%);
                }
                100% {
                    transform: translateX(100%);
                }
            }

            .ke-progress-pulse {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 150px;
                height: 150px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(255, 193, 7, 0.1) 0%, transparent 70%);
                animation: ke-progress-pulse 2s ease-out infinite;
                pointer-events: none;
                z-index: 0;
            }

            @keyframes ke-progress-pulse {
                0% {
                    transform: translate(-50%, -50%) scale(0.8);
                    opacity: 0.5;
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.2);
                    opacity: 0.2;
                }
                100% {
                    transform: translate(-50%, -50%) scale(0.8);
                    opacity: 0.5;
                }
            }

            .ke-progress-cancel {
                display: block;
                margin: 25px auto 0;
                position: relative;
                z-index: 1;
                color: rgba(255, 255, 255, 0.7);
                border: 1px solid rgba(255, 255, 255, 0.3);
            }

            .ke-progress-cancel:hover:not(:disabled) {
                color: #fff;
                border-color: rgba(255, 255, 255, 0.6);
            }

            body.light-mode .ke-progress-cancel {
                color: rgba(0, 0, 0, 0.6);
                border-color: rgba(0, 0, 0, 0.3);
            }

            body.light-mode .ke-progress-cancel:hover:not(:disabled) {
                color: #000;
                border-color: rgba(0, 0, 0, 0.6);
            }

            /* Success state */
            .ke-progress-container.success .ke-progress-circle-fill {
                stroke: #28a745;
            }

            .ke-progress-container.success .ke-progress-percentage {
                color: #28a745;
            }

            .ke-progress-container.success .ke-progress-bar-fill {
                background: linear-gradient(90deg, #28a745 0%, #34ce57 100%);
            }

            .ke-progress-container.success .ke-progress-pulse {
                background: radial-gradient(circle, rgba(40, 167, 69, 0.1) 0%, transparent 70%);
            }
        `,document.head.appendChild(e)}}enableCancel(e="Abbrechen"){this.cancelRequested=!1;let s=this.modal.querySelector(".ke-progress-cancel");s||(s=document.createElement("button"),s.type="button",s.classList.add("btn","btn-sm","ke-progress-cancel"),s.addEventListener("click",()=>{this.cancelRequested=!0,s.disabled=!0,s.textContent="Будет отменено..."}),this.modal.querySelector(".modal-body").appendChild(s)),s.textContent=e,s.disabled=!1}fail(e="Fehlgeschlagen"){return this.failureTitle=e,this.hide()}reset(){this.currentValue=this.min,this.customTitle=null,this.customDetail=null,this.update(this.min),this.cancelRequested=!1,this.failureTitle=null;const e=this.modal.querySelector(".ke-progress-container");e.classList.remove("success");const s=this.modal.querySelector(".ke-progress-cancel");s&&(s.disabled=!1)}hide=()=>{if(this.hidden)return Promise.resolve();this.hidden=!0;const e=this.modal.querySelector(".ke-progress-title");if(this.cancelRequested||this.failureTitle)e.textContent=this.failureTitle||"Прервано";else{this.customTitle=null,this.update(this.max);const s=this.modal.querySelector(".ke-progress-container");s.classList.add("success"),e.textContent="Завершено"}return new Promise(s=>{setTimeout(()=>{var e=$(this.modal).data("bs.modal");if(!(this.modal.isConnected&&(this.modal.classList.contains("show")||!0===e?._isShown)))return this.destroy(),void s();$(this.modal).one("hidden.bs.modal",()=>{this.destroy(),s()}),$(this.modal).modal("hide")},800)})};destroy(){$(this.modal).modal("dispose"),this.modal.parentNode&&this.modal.parentNode.removeChild(this.modal),Progress.instance===this&&(Progress.instance=null)}update=e=>{e=Math.max(this.min,Math.min(e,this.max)),this.currentValue=e;var s=this.max-this.min,t=0<s?Math.round((e-this.min)/s*100):0;const r=this.modal.querySelector(".ke-progress-circle-fill");s=314.16;r.style.strokeDashoffset=s-t/100*s;const o=this.modal.querySelector(".ke-progress-percentage");o.textContent=t+"%";const i=this.modal.querySelector(".ke-progress-bar-fill");i.style.width=t+"%";const a=this.modal.querySelector(".ke-progress-text");a.textContent=null!==this.customDetail?this.customDetail:e+" / "+this.max;const l=this.modal.querySelector(".ke-progress-title");this.customTitle?l.textContent=this.customTitle:l.textContent=0===t?"Инициализация":t<100?"Обработка продолжается":"Почти закончено"};static getInstance(e=0,s=100,t=null){return Progress.instance||(Progress.instance=new Progress(e,s,t)),Progress.instance}}Progress.instance=null;