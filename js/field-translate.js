(() => {
  const excluded = /password|passwort|email|e-mail|phone|telefon|address|adresse|street|straße|postal|postcode|otp|token|payment|credit-card|iban|username|login|пароль|электронная почта|телефон|адрес|улица|почтовый индекс|(?:^|\W)plz(?:$|\W)/i;
  const editorSelector = 'input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"], [contenteditable=""]';
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647';
  host.hidden = true;
  const ui = host.attachShadow({ mode: 'closed' });
  ui.innerHTML = `
    <style>
      :host { font: 14px system-ui; color: #172516; }
      button { font: inherit; cursor: pointer; border: 1px solid #6b8864; border-radius: 6px; padding: 6px 10px; background: #fff; color: inherit; }
      button:disabled { cursor: default; opacity: .55; }
      #open { background: #254c27; color: white; }
      section { box-sizing: border-box; width: min(350px, calc(100vw - 32px)); padding: 12px; background: #fff; border: 1px solid #6b8864; border-radius: 10px; box-shadow: 0 4px 20px #0003; }
      textarea { box-sizing: border-box; width: 100%; min-height: 7em; margin: 8px 0; font: inherit; }
      #status { margin: 8px 0 0; overflow-wrap: anywhere; }
    </style>
    <button id="open" type="button">Перевести поле</button>
    <section hidden aria-label="Перевод поля">
      <button id="de" type="button">На немецкий</button>
      <button id="ru" type="button">На русский</button>
      <p id="status" role="status"></p>
      <textarea id="result" aria-label="Результат перевода" hidden></textarea>
      <button id="apply" type="button" disabled>Подставить</button>
      <button id="close" type="button">Закрыть</button>
    </section>`;
  const open = ui.getElementById('open');
  const panel = ui.querySelector('section');
  const status = ui.getElementById('status');
  const result = ui.getElementById('result');
  const apply = ui.getElementById('apply');
  let editor;
  let preview;
  let request = 0;

  function eligible(element) {
    if (!element?.isConnected || element.disabled || element.readOnly) return false;
    if (element instanceof HTMLInputElement && !['text', 'search'].includes(element.type)) return false;
    const identifiers = ['name', 'id', 'autocomplete', 'placeholder', 'aria-label']
      .map(attribute => element.getAttribute(attribute) || '').join(' ');
    return !excluded.test(identifiers);
  }

  function read(element) {
    return element.isContentEditable ? element.innerText : element.value;
  }

  function closePanel() {
    request++;
    preview = null;
    result.value = '';
    result.hidden = true;
    apply.disabled = true;
    panel.hidden = true;
    open.hidden = false;
  }

  function showEditor(event) {
    if (event.target === host || !(event.target instanceof Element)) return;
    const next = event.target.closest(editorSelector);
    if (!eligible(next)) {
      if (panel.hidden) {
        host.hidden = true;
        editor = null;
      }
      return;
    }
    if (editor !== next) closePanel();
    editor = next;
    if (!host.isConnected) document.body.append(host);
    host.hidden = false;
  }

  open.addEventListener('click', () => {
    panel.hidden = false;
    open.hidden = true;
    status.textContent = 'Выбери язык перевода.';
    ui.getElementById('de').focus();
  });

  async function translate(targetLanguage) {
    const currentRequest = ++request;
    preview = null;
    result.hidden = true;
    result.value = '';
    apply.disabled = true;
    const field = editor;
    const original = eligible(field) ? read(field) : '';
    if (!original?.trim()) {
      status.textContent = 'Сначала введи текст в поле.';
      return;
    }
    if (!globalThis.Translator) {
      status.textContent = 'В этом браузере нет встроенного перевода полей. Открой страницу в актуальном Chrome.';
      return;
    }
    status.textContent = 'Подготовка перевода…';
    const sourceLanguage = targetLanguage === 'de' ? 'ru' : 'de';
    let translator;
    try {
      translator = await globalThis.Translator.create({
        sourceLanguage, targetLanguage,
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', event => {
            if (request === currentRequest) status.textContent = 'Загрузка модели: ' + Math.round(100 * event.loaded) + '%';
          });
        }
      });
      if (request !== currentRequest) return;
      const translated = await translator.translate(original);
      if (request !== currentRequest) return;
      preview = { field, original };
      result.value = translated;
      result.lang = targetLanguage;
      result.hidden = false;
      apply.disabled = !translated.trim();
      status.textContent = 'Проверь перевод перед подстановкой.';
    } catch (error) {
      if (request === currentRequest) {
        status.textContent = error.name === 'QuotaExceededError'
          ? 'Текст слишком длинный. Попробуй перевести его по частям.'
          : 'Перевод не запустился. Проверь доступность локальной модели в браузере и попробуй снова.';
      }
    } finally {
      translator?.destroy();
    }
  }

  ui.getElementById('de').addEventListener('click', () => translate('de'));
  ui.getElementById('ru').addEventListener('click', () => translate('ru'));
  ui.getElementById('close').addEventListener('click', () => {
    closePanel();
    if (eligible(editor)) editor.focus();
  });
  apply.addEventListener('click', () => {
    if (!preview || !result.value.trim()) return;
    const { field, original } = preview;
    if (!eligible(field) || read(field) !== original) {
      status.textContent = 'Исходный текст изменился. Переведи поле ещё раз.';
      return;
    }
    const replacement = result.value;
    if (typeof field.maxLength === 'number' && field.maxLength >= 0 && replacement.length > field.maxLength) {
      status.textContent = 'Перевод превышает лимит поля. Сократи его в предпросмотре.';
      return;
    }
    field.focus();
    if (field.isContentEditable) {
      const range = document.createRange();
      range.selectNodeContents(field);
      const selection = document.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (!document.execCommand('insertText', false, replacement)) {
        status.textContent = 'Автоподстановка недоступна. Скопируй перевод из предпросмотра.';
        return;
      }
    } else {
      const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(prototype, 'value').set.call(field, replacement);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    }
    closePanel();
  });
  document.addEventListener('focusin', showEditor);
  if (document.activeElement?.matches(editorSelector)) showEditor({ target: document.activeElement });
})();
