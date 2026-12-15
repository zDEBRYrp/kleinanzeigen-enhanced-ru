!function(){"use strict";window.KEModal={fire:function(e={}){!function(){if(!document.getElementById("ke-modal-styles")){const e=document.createElement("style");e.id="ke-modal-styles",e.textContent=`
            #ke-modal-wrapper {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 999999;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            .ke-modal {
                background-color: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                transform: scale(0.7);
                transition: transform 0.3s ease;
                display: flex;
                flex-direction: column;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            }
            .ke-modal-header {
                padding: 20px;
                border-bottom: 1px solid #e0e0e0;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-shrink: 0;
            }
            .ke-modal-header-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            .ke-modal-icon {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 24px;
                font-weight: bold;
                flex-shrink: 0;
            }
            .ke-modal-title {
                margin: 0;
                font-size: 20px;
                color: #333;
            }
            .ke-modal-close-btn {
                background: none;
                border: none;
                font-size: 24px;
                color: #999;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                transition: all 0.2s ease;
            }
            .ke-modal-close-btn:hover {
                background-color: #f0f0f0;
                color: #333;
            }
            .ke-modal-body {
                padding: 20px;
                color: #333;
                font-size: 14px;
                line-height: 1.5;
                overflow-y: auto;
            }
            .ke-modal-footer {
                padding: 20px;
                border-top: 1px solid #e0e0e0;
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                flex-shrink: 0;
            }
            .ke-modal-confirm-btn {
                padding: 10px 20px;
                color: white;
                border: none;
                border-radius: 4px;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .ke-modal-confirm-btn:hover {
                transform: translateY(-1px);
                box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            }
        `,document.head.appendChild(e)}}();const t=document.getElementById("ke-modal-wrapper");t&&t.remove();const a=document.createElement("div");a.id="ke-modal-wrapper";const i=document.createElement("div");i.className="ke-modal",i.style.maxWidth=e.width||"500px";const o=document.createElement("div");o.className="ke-modal-header";const n=document.createElement("div");if(n.className="ke-modal-header-content",e.icon){var d={success:"#28a745",error:"#dc3545",info:"#17a2b8",warning:"#ffc107"},l={success:"✓",error:"✗",info:"ℹ",warning:"⚠"};const p=document.createElement("div");p.className="ke-modal-icon",p.style.backgroundColor=d[e.icon]||d.info,p.textContent=l[e.icon]||l.info,n.appendChild(p)}if(e.title){const f=document.createElement("h3");f.className="ke-modal-title",f.textContent=e.title,n.appendChild(f)}const r=document.createElement("button");r.className="ke-modal-close-btn",r.innerHTML="×",o.appendChild(n),o.appendChild(r);const s=document.createElement("div");s.className="ke-modal-body",e.text?s.textContent=e.text:e.html&&(s.innerHTML=e.html);const c=document.createElement("div");c.className="ke-modal-footer";const m=document.createElement("button");return m.className="ke-modal-confirm-btn",m.style.backgroundColor=e.confirmButtonColor||"#e90189",m.textContent=e.confirmButtonText||"OK",c.appendChild(m),i.appendChild(o),i.appendChild(s),i.appendChild(c),a.appendChild(i),document.body.appendChild(a),requestAnimationFrame(()=>{a.style.opacity="1",i.style.transform="scale(1)"}),new Promise(t=>{const o=e=>{a.style.opacity="0",i.style.transform="scale(0.7)",setTimeout(()=>{a.remove(),t(e)},300)};r.onclick=()=>o(!1),!(m.onclick=()=>o(!0))!==e.allowOutsideClick&&(a.onclick=e=>{e.target===a&&o(!1)});const n=e=>{"Escape"===e.key&&(o(!1),document.removeEventListener("keydown",n))};!1!==e.allowEscapeKey&&document.addEventListener("keydown",n),e.didOpen&&setTimeout(()=>e.didOpen(i),100)})}}}();