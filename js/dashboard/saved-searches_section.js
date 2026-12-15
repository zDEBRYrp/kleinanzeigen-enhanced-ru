class SavedSearchesSection{constructor(){this.initEvents(),this.table=$("#savedSearchesTable")}async render(){var e;State.premium&&(this.table.bootstrapTable("destroy"),this.table.bootstrapTable("showLoading"),e=await this.initTableData(),this.renderTable(e),this.table.bootstrapTable("hideLoading"),this.setSavedSearchesCounter())}async setSavedSearchesCounter(){var e=this.table.bootstrapTable("getData")?.length||0;document.getElementById("saved-searches-counter").innerText=""+e}async initTableData(){var e=await Alarm.getAll("savedSearches")||[];const t=await this.fetchAndExtractData(),a=t.map(e=>e.id);for(const i of e){var r=i.name.split("_")[1];a.includes(r)||await Alarm.remove(i.name)}const s=await Alarm.getAll("savedSearches")||[];return t.map(t=>{var e=s.find(e=>e.name.split("_")[1]===t.id),a=Boolean(e),e=e?e.periodInMinutes:null;return{...t,hasAlarm:a,periodInMinutes:e}})}fetchAndExtractData=async()=>{try{var e=EBAY_URL+"/m-meine-suchen.html";const a=await fetch(e);if(!a.ok)throw new Error("HTTP error! status: "+a.status);var t=await a.text();const r=new DOMParser,s=r.parseFromString(t,"text/html");return Array.from(s.querySelectorAll(".imagebox-link")).map(e=>{const t=new URL(e.getAttribute("href"),EBAY_URL);return{id:t.searchParams.get("id"),title:e.title.trim(),url:t.href}})}catch(e){return console.error("Fehler beim Abrufen der Daten:",e),[]}};updateTableRow(e,t,a){this.table.bootstrapTable("updateByUniqueId",{id:e,row:{id:e,hasAlarm:t,periodInMinutes:a}})}async onStartSavedSearch(e,t){await Alarm.create("savedSearches_"+e,parseFloat(t)),this.updateTableRow(e,!0,parseFloat(t))}async onStopSavedSearch(e){await Alarm.remove("savedSearches_"+e),this.updateTableRow(e,!1,null)}async onDeleteSavedSearch(e){var t=()=>{alert("Произошла ошибка! Пожалуйста, повторите попытку позже.","","warning")},a=await getCSRF();if(!a)return console.error("Kein CSRF!"),!1;try{var r=EBAY_URL+"/m-gespeicherte-suche-loeschen.json?id="+e;const s=await fetch(r,{method:"POST",headers:{"x-csrf-token":a}});if(!s.ok)throw new Error("HTTP error! status: "+s.status);"OK"===(await s.json())?.status?(alert("Удален успешно."),await Alarm.remove("savedSearches_"+e),this.table.bootstrapTable("remove",{field:"id",values:e}),this.setSavedSearchesCounter()):t()}catch(e){console.error("Fehler beim Löschen des Suchauftrags:",e)}}async renderTable(e){this.table.bootstrapTable({data:e,locale:"de-DE",uniqueId:"id",pagination:!1,search:!0,trimOnSearch:!1,searchTimeOut:200,sortName:"body-title",sortOrder:"asc",sortable:!0,sortClass:"table-active",classes:"table custom-table-styles",toolbar:"#savedSearchesTableToolbar",cookie:!0,cookieIdTable:"signatureTable",cookieStorage:"localStorage",cookiesEnabled:["bs.table.columns","bs.table.pageList"],stickyHeader:!0,stickyHeaderOffsetY:68,loadingTemplate:()=>`
                <div class="d-flex justify-content-center mt-3">
                    <div class="loader loader-warning align-self-center"></div>
                </div>
                `,columns:[{field:"id",title:"ID",visible:!1},{field:"title",title:"Название",sortable:!0,align:"left"},{field:"url",title:"Ссылка",formatter:e=>`<a href="${e}" target="_blank">${e}</a>`,sortable:!1,align:"left"},{field:"hasAlarm",title:"Уведомление",formatter:e=>e?"Alarm vorhanden":"Kein Alarm",sortable:!0,align:"left"},{field:"periodInMinutes",title:"Интервал",sortable:!0,formatter:e=>e?e+" min":"",align:"left"},{field:"action",title:"Действия",clickToSelect:!1,formatter:(e,t)=>`
                <div class="btn-group" role="group" aria-label="Действия">
                    ${t.hasAlarm?`
                    <!-- Alarm vorhanden -->
                    <button class="stopSavedSearch btn btn-xxl btn-link" title="Выключить сигнализацию">
                        <i class="bi bi-stop-circle"></i>
                    </button>
                    `:`
                    <!-- Alarm nicht vorhanden -->
                    <button class="startSavedSearch btn btn-xxl btn-link" title="Запустить будильник">
                        <i class="bi bi-caret-right-fill"></i>
                    </button>
                    <select class="form-control mt-2 saved-search-interval">
                        ${[1,2,3,4,5,6,7,8,9,10].map(e=>`<option value="${e}" ${t.periodInMinutes===e?"selected":""}>${e}</option>`).join("")}
                    </select>
                    `}
                    
                    <button class="deleteSavedSearch btn btn-xxl btn-link" title="Удалить поисковый запрос">
                        <i class="bi bi-trash2"></i>
                    </button>
                    
                </div>  
            `,events:{"click .startSavedSearch":(e,t,a)=>{const r=e.target.closest(".btn-group");e=r.querySelector(".saved-search-interval").value;this.onStartSavedSearch(a.id,e),analytics("startSavedSearch")},"click .stopSavedSearch":(e,t,a)=>{this.onStopSavedSearch(a.id),analytics("stopSavedSearch")},"click .deleteSavedSearch":async(e,t,a)=>{await Confirm("Suchauftrag löschen?",{yesButtonType:"danger"})&&(this.onDeleteSavedSearch(a.id),analytics("deleteSavedSearch"))}},align:"left"}]})}initEvents(){document.getElementById("reloadSavedSearches").addEventListener("click",e=>{this.render(),analytics("reloadSavedSearches")}),document.getElementById("showSavedSearchHistoryBtn").addEventListener("click",e=>{this.showHistory(),analytics("showSavedSearchHistory")})}async showHistory(){var t=await Storage.get("saved_searches_history")||[];$("#savedSearchHistoryModal").modal("show");const a=document.getElementById("savedSearchHistoryContent");if(0!==t.length){const n=await this.fetchAndExtractData(),l={};n.forEach(e=>{l[e.id]=e.title});let e=`
            <div class="table-responsive">
                <table class="table table-hover">
                    <thead>
                        <tr>
                            <th>Поисковый запрос</th>
                            <th>Новые объявления</th>
                            <th>Дата и время</th>
                        </tr>
                    </thead>
                    <tbody>
        `;for(const d of t){const h=new Date(d.timestamp);var r=h.toLocaleString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}),s=l[d.alarmId]||d.title||"Suchauftrag",i=$("<div>").text(s).html(),s=$("<div>").text(d.url).html();e+=`
                <tr class="cursor-pointer history-entry" data-url="${s}">
                    <td>
                        <strong>${i}</strong>
                    </td>
                    <td>
                        <span class="badge badge-success">
                            ${d.count} ${1===d.count?"Anzeige":"Anzeigen"}
                        </span>
                    </td>
                    <td class="text-muted">
                        ${r}
                    </td>
                </tr>
            `}e+=`
                    </tbody>
                </table>
            </div>
        `,a.innerHTML=e;const o=a.querySelectorAll(".history-entry");o.forEach(e=>{e.addEventListener("click",function(){var e=this.getAttribute("data-url");window.open(e,"_blank")})});const c=document.getElementById("clearHistoryBtn");c.onclick=async()=>{await Confirm("Möchtest Du den gesamten Verlauf löschen?",{yesButtonType:"danger"})&&(await Storage.set("saved_searches_history",[]),a.innerHTML=`
                    <div class="alert alert-info text-center">
                        Noch keine Benachrichtigungen vorhanden
                    </div>
                `,analytics("clearSavedSearchHistory"))}}else a.innerHTML=`
                <div class="alert alert-info text-center">
                    Noch keine Benachrichtigungen vorhanden
                </div>
            `}}