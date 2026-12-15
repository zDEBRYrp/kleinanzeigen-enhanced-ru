class OnboardingModal{constructor(){this.modal=document.getElementById("onboardingModal"),this.modal?(this.STORAGE_KEY="onboarding.completed",this.STORAGE_KEY_CHECKLIST_HIDDEN="onboarding.checklist.hidden",this.currentStep=0,this.steps=this._buildSteps(),this.totalSteps=this.steps.length,this.stepCounter=document.getElementById("onboardingStepCounter"),this.progressBar=document.getElementById("onboardingProgressBar"),this.stepContent=document.getElementById("onboardingStepContent"),this.btnBack=document.getElementById("onboardingBtnBack"),this.btnNext=document.getElementById("onboardingBtnNext"),this.btnSkip=document.getElementById("onboardingBtnSkip"),this._registerEvents()):console.warn("[OnboardingModal] Элемент #onboardingModal Не найдено.")}_buildSteps(){const e=[{id:"welcome",forBusiness:!1,build:()=>this._stepWelcome()},{id:"login-account",forBusiness:!1,build:()=>this._stepLoginAccount()},{id:"plan-features",forBusiness:!1,build:()=>this._stepPlanFeatures()},{id:"dashboard-tour",forBusiness:!1,build:()=>this._stepDashboardTour()},{id:"profile-settings",forBusiness:!1,build:()=>this._stepProfileSettings()},{id:"inventar",forBusiness:!1,build:()=>this._stepInventar()},{id:"ai-creation",forBusiness:!1,build:()=>this._stepAiCreation()},{id:"cross-posting",forBusiness:!1,build:()=>this._stepCrossPosting()},{id:"backup",forBusiness:!1,build:()=>this._stepBackup()},{id:"integrations",forBusiness:!0,build:()=>this._stepIntegrations()},{id:"automation",forBusiness:!0,build:()=>this._stepAutomation()},{id:"help-billing",forBusiness:!1,build:()=>this._stepHelpBilling()},{id:"finish",forBusiness:!1,build:()=>this._stepFinish()}],i=!State.isPrivatePlan&&!State.basic;return e.filter(e=>!e.forBusiness||i)}async checkAndShow(){await Storage.get(this.STORAGE_KEY)||setTimeout(()=>this.show(),1500)}show(){this.modal&&(this.currentStep=0,this._renderStep(),$(this.modal).modal("show"),analytics("onboarding","show"))}async _complete(){await Storage.set(this.STORAGE_KEY,Date.now()),$(this.modal).modal("hide"),analytics("onboarding","completed")}async _skip(){await Storage.set(this.STORAGE_KEY,Date.now()),$(this.modal).modal("hide"),analytics("onboarding","skipped")}restart(){this.currentStep=0,this.steps=this._buildSteps(),this.totalSteps=this.steps.length,this._renderStep(),$(this.modal).modal("show"),analytics("onboarding","restart")}_goNext(){this.currentStep>=this.totalSteps-1?this._complete():(this.currentStep++,this._renderStep(),analytics("onboarding","step-"+this.steps[this.currentStep].id))}_goBack(){this.currentStep<=0||(this.currentStep--,this._renderStep())}_renderStep(){const e=this.steps[this.currentStep];this.stepCounter.textContent=`Шаг вперед. ${this.currentStep+1} из `+this.totalSteps;var i=(this.currentStep+1)/this.totalSteps*100;this.progressBar.style.width=i+"%",this.progressBar.setAttribute("aria-valuenow",Math.round(i)),this.stepContent.innerHTML=e.build(),this.btnBack.classList.toggle("d-none",0===this.currentStep),this.btnSkip.classList.toggle("d-none",0!==this.currentStep),this.currentStep===this.totalSteps-1?this.btnNext.innerHTML='<i class="bi bi-check-circle mr-1"></i> Los geht\'s!':this.btnNext.innerHTML='Weiter <i class="bi bi-arrow-right ml-1"></i>',"login-account"===e.id&&this._checkKleinanzeigenLoginStatus(),this.stepContent.scrollTop=0}_registerEvents(){this.btnNext.addEventListener("click",()=>this._goNext()),this.btnBack.addEventListener("click",()=>this._goBack()),this.btnSkip.addEventListener("click",()=>this._skip()),this.stepContent.addEventListener("click",e=>{var i=e.target.closest("[data-onboarding-action]");if(i){e=i.dataset.onboardingAction;const n=i.dataset.onboardingTarget;if("section"===e){$(this.modal).modal("hide");const t=document.getElementById("v-pills-tabContent");t&&t.querySelectorAll(".tab-pane").forEach(e=>{e.classList.remove("show","active")});const s=document.getElementById(n);s&&s.classList.add("show","active"),window.location.hash=n,window.scrollTo({top:0,behavior:"instant"}),window.dashboardInstance?.renderSection&&window.dashboardInstance.renderSection(n)}else"settings"===e?($(this.modal).modal("hide"),setTimeout(()=>{const e=document.getElementById("openGeneralSettingsModal");e&&e.click(),n&&setTimeout(()=>{$(`#generalSettingsModal a[href="#${n}"]`).tab("show")},300)},300)):"external"===e&&window.open(n,"_blank")}}),$(this.modal).on("hidden.bs.modal",async()=>{await Storage.get(this.STORAGE_KEY)||(await Storage.set(this.STORAGE_KEY,Date.now()),analytics("onboarding","dismissed-via-close"))})}async _checkKleinanzeigenLoginStatus(){const i=document.getElementById("onboarding-ka-login-status");if(i)try{await getCSRF()?(i.innerHTML='<i class="bi bi-check-circle-fill text-success mr-2"></i>Вы зарегистрированы на сайте Kleinanzeigen.de!',i.classList.add("onboarding-status-success")):i.innerHTML='<i class="bi bi-exclamation-triangle-fill text-warning mr-2"></i>Вы еще не вошли в Kleinanzeigen.de. Пожалуйста, зарегистрируйтесь на другой вкладке.'}catch(e){i.innerHTML='<i class="bi bi-exclamation-triangle-fill text-warning mr-2"></i>Статус входа проверить не удалось.'}}_stepWelcome(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <img src="images/Logo.svg" alt="Логотип" width="64" height="64">
                </div>
                <h3 class="onboarding-step-title text-center">Добро пожаловать в Расширенные объявления!</h3>
                <p class="onboarding-step-text text-center">
                    Приятно, что вы там! это краткое руководство показывает вам самые важные функции.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-laptop mr-2"></i>
                        <span>Расширенные объявления – это одно <strong>Расширение для настольного браузера</strong> для Chrome, Edge, Brave, Opera и Vivaldi, а также Firefox (меньший набор функций).</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-lightning mr-2"></i>
                        <span>Делает это проще <strong>Повседневная жизнь во время рекламы</strong> – продаете ли вы время от времени или управляете сотнями объявлений.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-phone mr-2"></i>
                        <span>В настоящее время доступно только на настольных компьютерах. Один <strong>мобильное приложение</strong> планируется.</span>
                    </div>
                </div>
                <p class="onboarding-time-hint mt-3 text-center">
                    <i class="bi bi-clock mr-1"></i> Продолжительность: около 2-3 минут
                </p>
            </div>
        `}_stepLoginAccount(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-person-lock"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Ваши два аккаунта</h3>
                <p class="onboarding-step-text text-center">
                    Есть: <strong>два разных аккаунта</strong>Те, которые вы должны различать:
                </p>
                <div class="row">
                    <div class="col-md-6">
                        <div class="onboarding-card">
                            <h5><i class="bi bi-key-fill mr-2 text-warning"></i>Активировать лицензию</h5>
                            <p>Ваш аккаунт в <strong>Classifieds-enhanced.de</strong>. Вы вводите свой адрес электронной почты и пароль один раз — это активирует вашу лицензию и разблокирует все забронированные функции.</p>
                            <a href="https://kleinanzeigen-enhanced.de/anleitung/lizenz-aktivieren/" target="_blank" class="text-warning small">
                                <i class="bi bi-book mr-1"></i>Наставление
                            </a>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="onboarding-card">
                            <h5><i class="bi bi-house-door mr-2 text-warning"></i>Kleinanzeigen.de</h5>
                            <p>Ваш логин напрямую <strong>Объявления.de</strong>. Требуется, чтобы Расширенные объявления могли управлять вашими объявлениями и сообщениями.</p>
                            <div id="onboarding-ka-login-status" class="p-2">
                                <div class="spinner-border spinner-border-sm text-warning mr-2" role="status">
                                    <span class="sr-only">Проверьте...</span>
                                </div>
                                Проверьте логин...
                            </div>
                        </div>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-info-circle mr-1 text-warning"></i>
                    Активация лицензии является <strong>необязательно</strong>Без учетной записи доступны бесплатные базовые функции.
                </div>
            </div>
        `}_stepPlanFeatures(){var e=State.current||"Basic",i=State.maxTemplates||MAX_TEMPLATES_FREE;let n="";if(State.basic)n=`
                <div class="onboarding-plan-info">
                    <p>Вы используете это <strong>бесплатный базовый план</strong>. Благодаря этому вы можете:</p>
                    <ul class="onboarding-feature-list">
                        <li><i class="bi bi-check text-success mr-2"></i>Сохраняйте и управляйте объявлениями</li>
                        <li><i class="bi bi-check text-success mr-2"></i>Вплоть до ${i} Сохранить предметы в инвентаре</li>
                        <li><i class="bi bi-check text-success mr-2"></i>Создание текстовых шаблонов</li>
                        <li><i class="bi bi-check text-success mr-2"></i>Ручной кросспостинг</li>
                    </ul>
                    <p class="mt-3">
                        <a href="https://kleinanzeigen-enhanced.de/preise" target="_blank" class="text-warning">
                            <i class="bi bi-arrow-up-circle mr-1"></i>Разблокировать больше функций с лицензией
                        </a>
                    </p>
                </div>
            `;else{const t=[];State.AdBulkEdit&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Массовое редактирование</li>'),State.OneClickInsert&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Реклама в 1 клик</li>'),State.Autoresponder&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Автоответчик</li>'),State.Calendar&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Календарь и планирование</li>'),State.Import&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Функции импорта</li>'),State.Integrations&&t.push('<li><i class="bi bi-check text-success mr-2"></i>Интеграция магазина</li>'),n=`
                <div class="onboarding-plan-info">
                    <p>Ваш текущий план: <strong class="text-warning">${e}</strong></p>
                    <ul class="onboarding-feature-list">
                        <li><i class="bi bi-check text-success mr-2"></i>Вплоть до ${i} Предметы в инвентаре</li>
                        ${t.join("")}
                    </ul>
                </div>
            `}return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-award"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Ваш план и возможности</h3>
                ${n}
            </div>
        `}_stepDashboardTour(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-layout-sidebar"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Ваша панель управления</h3>
                <p class="onboarding-step-text text-center">
                    В боковой панели слева вы найдете наиболее важные области:
                </p>
                <div class="onboarding-nav-grid">
                    <div class="onboarding-nav-item">
                        <i class="bi bi-view-list text-warning"></i>
                        <div>
                            <strong>Объявления</strong>
                            <p>Управляйте всеми своими объявлениями с одного взгляда</p>
                        </div>
                    </div>
                    <div class="onboarding-nav-item">
                        <i class="bi bi-box-seam text-warning"></i>
                        <div>
                            <strong>Инвентарь</strong>
                            <p>Ваш центральный каталог предметов (ранее «Шаблоны»)</p>
                        </div>
                    </div>
                    <div class="onboarding-nav-item">
                        <i class="bi bi-file-text text-warning"></i>
                        <div>
                            <strong>Текстовые шаблоны</strong>
                            <p>Готовые тексты сообщений и текстовые модули</p>
                        </div>
                    </div>
                    <div class="onboarding-nav-item">
                        <i class="bi bi-envelope-fill text-warning"></i>
                        <div>
                            <strong>Новости</strong>
                            <p>Управляйте своими объявлениями</p>
                        </div>
                    </div>
                </div>
            </div>
        `}_stepProfileSettings(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-person-vcard"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Профиль и настройки</h3>
                <p class="onboarding-step-text text-center">
                    В этом <strong>глобальные настройки</strong> (символ шестеренки вверху справа) вы найдете вкладку <strong>«Профиль»</strong>Там вы будете хранить свою контактную информацию, которая будет использоваться автоматически при создании объявлений.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-person mr-2 text-warning"></i>
                        <span><strong>Контактные данные:</strong> Ваше имя, улица и почтовый индекс автоматически включаются в ваши объявления.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-file-earmark-text mr-2 text-warning"></i>
                        <span><strong>Выходные данные:</strong> Для коммерческой рекламы вы можете сохранить здесь свои отпечатки.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-gear mr-2 text-warning"></i>
                        <span><strong>Дальнейшие настройки:</strong> Отображение результатов поиска, текстовый шаблон по умолчанию, видимость платформы и многое другое.</span>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-lightbulb mr-1 text-warning"></i>
                    Совет: Заполните свой профиль сразу после входа в систему, чтобы сохранить вход для каждого нового объявления.
                </div>
            </div>
        `}_stepInventar(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-box-seam"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Инвентарь</h3>
                <p class="onboarding-step-text text-center">
                    Инвентаризация заключается в том, что <strong>Центральная часть</strong> Раньше это называлось «шаблоны» — теперь вы можете найти все в центре. <strong>Инвентарь</strong>.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-arrow-repeat mr-2 text-warning"></i>
                        <span><strong>Сохранить и использовать повторно:</strong> Сохраняйте объявления как элементы в своем инвентаре и используйте их снова в любое время.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-shield-check mr-2 text-warning"></i>
                        <span><strong>Локально защищено:</strong> Ваш инвентарь находится на вашем компьютере. Если отображается реклама, например. Например, если предмет будет удален с Kleinanzeigen.de, он все равно останется в инвентаре.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-lightning mr-2 text-warning"></i>
                        <span><strong>Реклама в 1 клик:</strong> Публикуйте товары прямо из инвентаря на Kleinanzeigen.de.</span>
                    </div>
                </div>
            </div>
        `}_stepAiCreation(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-stars"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Реклама с помощью ИИ</h3>
                <p class="onboarding-step-text text-center">
                    Создавайте полную объявление за считанные секунды - с интегрированной <strong>Создание рекламы с помощью ИИ</strong>.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-magic mr-2 text-warning"></i>
                        <span><strong>Загрузил фотографии, готово:</strong> Просто загрузите фотографии — искусственный интеллект распознает товар и автоматически создаст название, описание, категорию и цену.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-pencil-square mr-2 text-warning"></i>
                        <span><strong>Настройте и опубликуйте:</strong> Проверьте предложение, адаптируйте его и разместите рекламу прямо на Kleinanzeigen.de.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-clock-history mr-2 text-warning"></i>
                        <span><strong>Экономьте время:</strong> Больше не нужно заполнять формы вручную — идеально для быстрого создания объявлений.</span>
                    </div>
                </div>
                <div class="onboarding-info-box mt-3">
                    <div class="onboarding-info-item">
                        <i class="bi bi-coin mr-2 text-warning"></i>
                        <span><strong>Кредиты:</strong> ${State.isPrivatePlan?"Ваш пакет содержит ежемесячные кредиты - например, 100 или 200 в зависимости от лицензии.":"Ваш бизнес-пакет содержит ежемесячные кредиты в соответствии с размером вашего пакета (например, Business 100 = 100 кредитов)."}</span>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-lightbulb mr-1 text-warning"></i>
                    Вы найдете кнопку «Реклама с ИИ» в верхней части панели меню приборной панели.
                </div>
            </div>
        `}_stepCrossPosting(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-share"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Кросс-постинг</h3>
                <p class="onboarding-step-text text-center">
                    Перенесите свои объявления или статьи из инвентаря всего за несколько кликов. <strong>другие платформы</strong>.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-globe mr-2 text-warning"></i>
                        <span><strong>Поддерживаемые платформы:</strong> eBay, Facebook Marketplace, Vinted, Willhaben, Markt.de и Flinkanzeigen.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-arrow-right-circle mr-2 text-warning"></i>
                        <span><strong>Как это работает:</strong> <strong>Название, описание, цена и изображения</strong> автоматически заполняются на соответствующей платформе. Категория, состояние, доставка и другая информация должна быть добавлена ​​вручную.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-arrow-left-right mr-2 text-warning"></i>
                        <span><strong>Импорт:</strong> Вы также можете просмотреть рекламу с <strong>eBay</strong> или <strong>Винтед</strong> перенесено в объявления – идеально подходит для использования существующих предложений.</span>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-lightbulb mr-1 text-warning"></i>
                    Совет: В разделе «Настройки» → Платформы → «Видимые рынки» вы указываете, какие платформы вам предлагаются для передачи — в панели инструментов и на Kleinanzeigen.de.
                </div>
            </div>
        `}_stepBackup(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-shield-check"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Резервное копирование данных</h3>
                <p class="onboarding-step-text text-center">
                    Ваши данные – статьи, фотографии, настройки – будут <strong>локально в вашем браузере</strong> Хранилище.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-exclamation-triangle mr-2 text-warning"></i>
                        <span><strong>Важно:</strong> Если вы переустановите браузер, обновите его или очистите кеш, ваши данные могут быть потеряны!</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-download mr-2 text-warning"></i>
                        <span><strong>Регулярно создавайте резервные копии:</strong> Вы можете создать и загрузить полную резервную копию со всеми изображениями в любое время в разделе «Настройки» (шестеренка вверху справа) → «Резервное копирование».</span>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-lightbulb mr-1 text-warning"></i>
                    Лучше всего создать свою первую резервную копию сразу после настройки - так что вы на безопасной стороне.
                </div>
            </div>
        `}_stepIntegrations(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-plug"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Интеграции и импорт</h3>
                <p class="onboarding-step-text text-center">
                    Подключите свой интернет-магазин и импортируйте товары автоматически.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-shop mr-2 text-warning"></i>
                        <span><strong>Подключение магазина:</strong> Подключите Shopify, WooCommerce и Shopware напрямую. Вы можете найти его в разделе «Магазины» на боковой панели.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-magic mr-2 text-warning"></i>
                        <span><strong>Импорт корма:</strong> Загрузите фид CSV, JSON или XML и преобразуйте продукты непосредственно в готовую рекламу. Вы можете найти его в разделе «Лента» на боковой панели.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-collection mr-2 text-warning"></i>
                        <span><strong>Массовая обработка:</strong> Редактируйте, копируйте или удаляйте сотни объявлений одновременно.</span>
                    </div>
                </div>
                <div class="onboarding-hint mt-3">
                    <i class="bi bi-info-circle mr-1"></i>
                    Совет: убедитесь, что всплывающие окна разрешены в браузере - это будет для вашего браузера. eBayТребуется аутентификация.
                </div>
            </div>
        `}_stepAutomation(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-robot"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Автоматизация</h3>
                <p class="onboarding-step-text text-center">
                    Экономьте время с автоматическими функциями.
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-reply-all mr-2 text-warning"></i>
                        <span><strong>Автоответчик:</strong> Автоматически отвечайте на входящие сообщения заранее заданным текстом.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-calendar-event mr-2 text-warning"></i>
                        <span><strong>Календарь:</strong> Запланируйте публикацию и обновление ваших объявлений.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-arrow-clockwise mr-2 text-warning"></i>
                        <span><strong>Синхронизация магазина:</strong> Автоматическое сравнение товаров вашего магазина с объявлениями.</span>
                    </div>
                </div>
            </div>
        `}_stepHelpBilling(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-life-preserver"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Помощь, часто задаваемые вопросы и самообслуживание</h3>
                <p class="onboarding-step-text text-center">
                    Все о помощи и вашем аккаунте можно найти в одном месте:
                </p>
                <div class="onboarding-info-box">
                    <div class="onboarding-info-item">
                        <i class="bi bi-question-circle mr-2 text-warning"></i>
                        <span><strong>«Помощь и поддержка»</strong> на боковой панели (слева) — обширный список часто задаваемых вопросов, ссылки для самообслуживания и контактная форма.</span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-person-gear mr-2 text-warning"></i>
                        <span>
                            <a href="https://kleinanzeigen-enhanced.de/nutzerwelt" target="_blank" class="text-warning">
                                <strong>Вызовите мир пользователей</strong>
                            </a>
                            Скачивать счета, управлять или отменять подписки
                        </span>
                    </div>
                    <div class="onboarding-info-item">
                        <i class="bi bi-chat-heart mr-2 text-warning"></i>
                        <span><strong>Кнопка обратной связи</strong> в личном кабинете вверху справа – для идей, пожеланий или проблем</span>
                    </div>
                </div>
            </div>
        `}_stepFinish(){return`
            <div class="onboarding-step">
                <div class="onboarding-icon-large text-center">
                    <i class="bi bi-rocket-takeoff"></i>
                </div>
                <h3 class="onboarding-step-title text-center">Все готово!</h3>
                <p class="onboarding-step-text text-center">
                    Нажмите на шаги напрямую — вы можете начать тур в любое время через «Первые шаги» на главной странице.
                </p>
                <div class="onboarding-checklist-preview">
                    <h6 class="mb-3">Ваши первые шаги:</h6>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="external" data-onboarding-target="https://www.kleinanzeigen.de/m-meine-anzeigen.html">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Зарегистрируйтесь на сайте Kleinanzeigen.de.</span>
                        <i class="bi bi-box-arrow-up-right ml-auto text-muted small"></i>
                    </div>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="settings" data-onboarding-target="profile-tab">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Заполните профиль в настройках</span>
                        <i class="bi bi-arrow-right ml-auto text-muted small"></i>
                    </div>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="section" data-onboarding-target="signaturen">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Создайте свой первый текстовый шаблон</span>
                        <i class="bi bi-arrow-right ml-auto text-muted small"></i>
                    </div>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="section" data-onboarding-target="anzeigen">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Сохранить первый дисплей в инвентаре</span>
                        <i class="bi bi-arrow-right ml-auto text-muted small"></i>
                    </div>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="settings" data-onboarding-target="general-tab">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Проверьте настройки</span>
                        <i class="bi bi-arrow-right ml-auto text-muted small"></i>
                    </div>
                    <div class="onboarding-checklist-preview-item onboarding-nav-clickable" data-onboarding-action="settings" data-onboarding-target="backup-tab">
                        <i class="bi bi-circle mr-2"></i>
                        <span>Создать резервную копию</span>
                        <i class="bi bi-arrow-right ml-auto text-muted small"></i>
                    </div>
                </div>
            </div>
        `}}