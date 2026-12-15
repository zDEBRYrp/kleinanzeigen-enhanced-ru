const NewAccountGuard={STORAGE_KEY:"kleinanzeigen_new_account_hint",SITE_MODAL_ID:"ke-new-account-hint-modal",get minAgeDays(){return"number"==typeof KLEINANZEIGEN_NEW_ACCOUNT_DAYS?KLEINANZEIGEN_NEW_ACCOUNT_DAYS:14},parseUserSince(e){var n=/^\s*(\d{1,2})\.(\d{1,2})\.(\d{4})\s*$/.exec(String(e||""));if(!n)return null;var t=Number(n[1]),e=Number(n[2]),n=Number(n[3]);const i=new Date(Date.UTC(n,e-1,t));return i.getUTCFullYear()===n&&i.getUTCMonth()===e-1&&i.getUTCDate()===t?i:null},accountAgeInDays(e,n=Date.now()){const t=this.parseUserSince(e);if(!t)return null;const i=new Date(n);n=Date.UTC(i.getFullYear(),i.getMonth(),i.getDate()),n=Math.floor((n-t.getTime())/864e5);return Math.max(0,n)},async evaluate(){if("undefined"==typeof Helper||"function"!=typeof Helper.getProfile)return null;var e=await Helper.getProfile();if(!e?.userId)return null;var n=this.accountAgeInDays(e.userSince);if(null===n||n>=this.minAgeDays)return null;var t=String(e.userId);return(await this.getAccountState(t))?.dismissedAt?null:{userId:t,userSince:String(e.userSince),ageDays:n}},async getState(){var e=await Storage.get(this.STORAGE_KEY);return e&&"object"==typeof e&&e.accounts&&"object"==typeof e.accounts?e:{accounts:{}}},async getAccountState(e){return(await this.getState()).accounts[e]||null},async updateAccountState(e,n){const t=await this.getState();t.accounts[e]={...t.accounts[e]||{},...n},await Storage.set(this.STORAGE_KEY,t)},async markShown(e,n){(await this.getAccountState(e))?.firstShownAt||(await this.updateAccountState(e,{firstShownAt:Date.now(),firstSurface:n}),"function"==typeof analytics&&analytics("newAccountHintShown","diagnostic"))},async dismiss(e,n){await this.updateAccountState(e,{dismissedAt:Date.now(),dismissedSurface:n}),"function"==typeof analytics&&analytics("newAccountHintDismissed",n)},escapeHtml(e){return"undefined"!=typeof Helper&&"function"==typeof Helper.escapeHtml?Helper.escapeHtml(String(e??"")):String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")},describeAge(e){return e<=0?"heute":1===e?"gestern":`vor ${e} Tagen`},buildBodyHtml(e){var n=this.escapeHtml(e.userSince);return`
            <p class="ke-new-account-hint__intro">
                Dein Kleinanzeigen-Konto wurde <strong>${this.describeAge(e.ageDays)}</strong> angelegt (${n}).
                Kleinanzeigen sperrt neue Konten häufig, sobald darüber in kurzer Zeit viele Anzeigen
                automatisch eingestellt oder bearbeitet werden – unabhängig davon, ob du privat oder
                gewerblich verkaufst.
            </p>
            <p class="ke-new-account-hint__lead">
                Bitte nutze in den ersten ${this.minAgeDays} Tagen keine automatischen Funktionen von Kleinanzeigen-Enhanced.
            </p>
            <div class="ke-new-account-hint__columns">
                <div class="ke-new-account-hint__box ke-new-account-hint__box--stop">
                    <h5>Не используйте его сейчас</h5>
                    <ul>
                        <li>Рекламируйте, обновляйте или редактируйте объявления с панели управления — индивидуально, совокупно или по расписанию.</li>
                        <li>Автообновление, календарь и многократное редактирование</li>
                        <li>Переводы с eBay, Vinted или других платформ на тематические объявления</li>
                        <li>Импорт из файлов, каналов или систем магазинов.</li>
                    </ul>
                </div>
                <div class="ke-new-account-hint__box ke-new-account-hint__box--ok">
                    <h5>Можно без проблем</h5>
                    <ul>
                        <li>Храните рекламу в инвентаре и управляйте ею</li>
                        <li>Перенесите товары из инвентаря в форму объявлений и разместите там объявление самостоятельно.</li>
                        <li>Сохраняйте объявления в формате PDF, текстовые шаблоны, список наблюдения и сообщения.</li>
                        <li>Все, что вы делаете сами, шаг за шагом на kleinanzeigen.de</li>
                    </ul>
                </div>
            </div>
            <p class="ke-new-account-hint__outro">
                Sei in dieser Zeit ganz normal auf kleinanzeigen.de aktiv: Anzeigen ansehen, merken, selbst
                einstellen und auf Nachrichten antworten. Danach kannst du alle Funktionen ohne Bedenken nutzen.
            </p>
        `},async isSessionKnownLoggedOut(){return"undefined"!=typeof KleinanzeigenSession&&(await KleinanzeigenSession.getState())?.status===KleinanzeigenSession.STATUS.LOGGED_OUT},async checkAndShowOnSite(){try{if("undefined"==typeof Modal)return;if(document.getElementById(this.SITE_MODAL_ID))return;if(await this.isSessionKnownLoggedOut())return;const t=await this.evaluate();if(!t||document.getElementById(this.SITE_MODAL_ID))return;var e=`
                <div class="ke-new-account-hint">
                    ${this.buildBodyHtml(t)}
                    <div class="modal-dialog--buttons">
                        <button id="ke-decision-submit" type="button">понял</button>
                    </div>
                </div>
            `;const i=new Modal(this.SITE_MODAL_ID,"Dein Kleinanzeigen-Konto ist noch sehr neu",e,"",!0,!0);var n=async e=>{e?.preventDefault(),i.close(),await this.dismiss(t.userId,"site")};i.modal_ele?.querySelector("#ke-decision-submit")?.addEventListener("click",n),i.modal_ele?.querySelector(".mfp-close")?.addEventListener("click",n),await this.markShown(t.userId,"site")}catch(e){console.warn("[NewAccountGuard] Hinweis konnte nicht geprüft werden:",e)}}};