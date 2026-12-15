!function(){"use strict";let t=null;function l(){if(t)return t;!function(){if(!document.getElementById("ke-toast-styles")){const e=document.createElement("style");e.id="ke-toast-styles",e.textContent=`
            #ke-toast-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 1000000;
                display: flex;
                flex-direction: column;
                gap: 10px;
                pointer-events: none;
            }
            .ke-toast {
                color: white;
                padding: 12px 20px;
                border-radius: 4px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                display: flex;
                align-items: center;
                gap: 10px;
                min-width: 300px;
                max-width: 500px;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                font-size: 14px;
                line-height: 1.4;
                opacity: 0;
                transform: translateX(100%);
                transition: all 0.3s ease;
                pointer-events: auto;
                cursor: pointer;
                position: relative;
                overflow: hidden;
            }
            .ke-toast:hover {
                transform: translateX(0) !important;
                box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            }
            .ke-toast-icon {
                font-size: 18px;
                font-weight: bold;
                flex-shrink: 0;
            }
            .ke-toast-message {
                flex: 1;
                word-wrap: break-word;
            }
            /* Toast Types */
            .ke-toast-success { background-color: #28a745; }
            .ke-toast-error { background-color: #dc3545; }
            .ke-toast-info { background-color: #17a2b8; }
            .ke-toast-warning { background-color: #ffc107; }

            /* Progress Bar */
            .ke-toast-progress {
                position: absolute;
                bottom: 0;
                left: 0;
                height: 3px;
                background-color: rgba(255,255,255,0.7);
                width: 100%;
                transform-origin: left;
            }
            @keyframes ke-progress {
                from { transform: scaleX(1); }
                to { transform: scaleX(0); }
            }
        `,document.head.appendChild(e)}}();const e=document.createElement("div");return e.id="ke-toast-container",document.body.appendChild(e),t=e,e}function o(e,t="info",o=5e3){const n=l(),s=document.createElement("div");s.className="ke-toast ke-toast-"+t;var a={success:"✓",error:"✗",info:"ℹ",warning:"⚠"};const r=document.createElement("span");r.className="ke-toast-icon",r.textContent=a[t]||a.info;const i=document.createElement("span");if(i.className="ke-toast-message",i.textContent=e,s.appendChild(r),s.appendChild(i),0<o){const c=document.createElement("div");c.className="ke-toast-progress",c.style.animation=`ke-progress ${o}ms linear`,s.appendChild(c)}e=()=>{s.style.opacity="0",s.style.transform="translateX(100%)",setTimeout(()=>s.remove(),300)};return s.addEventListener("click",e),n.appendChild(s),requestAnimationFrame(()=>{s.style.opacity="1",s.style.transform="translateX(0)"}),0<o&&setTimeout(e,o),s}window.KEToast={show:o,success:(e,t)=>o(e,"success",t),error:(e,t)=>o(e,"error",t),info:(e,t)=>o(e,"info",t),warning:(e,t)=>o(e,"warning",t)}}();