/* Функция 3. Форма заявки с проверкой и предпросмотром (contacts.html).
   Учебная имитация: данные никуда не отправляются.
   Хранение: последняя проверенная заявка пишется в localStorage (ключ kk-demo-booking);
   кнопка «Очистить сохранённую заявку» удаляет ключ. */
(function () {
  var form = document.getElementById('booking-form');
  if (!form) return;
  var KEY = 'kk-demo-booking';
  var summary = document.getElementById('b-summary'), preview = document.getElementById('b-preview');
  var previewBody = document.getElementById('b-preview-body'), clearBtn = document.getElementById('b-clear');
  var dateEl = document.getElementById('b-date');
  var NAMES = { quest: 'Квест', hall: 'Игровой зал', party: 'Праздник' };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var now = new Date();
  var todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  dateEl.min = todayStr;

  function field(id) { return document.getElementById(id); }
  function setErr(id, text) {
    var el = field(id), box = el.closest('.field'), msg = document.getElementById(id + '-error');
    msg.textContent = text || ''; box.classList.toggle('invalid', !!text);
    if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  function validate() {
    var errs = [];
    var name = field('b-name').value.trim();
    var nameErr = '';
    if (name.length < 2) nameErr = 'Введите имя не короче двух символов.';
    else if (/\d/.test(name)) nameErr = 'В имени не должно быть цифр.';
    setErr('b-name', nameErr); if (nameErr) errs.push(['b-name', nameErr]);

    var digits = field('b-phone').value.replace(/\D/g, '');
    var phoneErr = '';
    if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) digits = digits.slice(1);
    if (digits.length !== 10) phoneErr = 'Телефон: 10 цифр после +7, например 900 123-45-67.';
    setErr('b-phone', phoneErr); if (phoneErr) errs.push(['b-phone', phoneErr]);

    var d = dateEl.value, dateErr = '';
    if (!d) dateErr = 'Выберите дату визита.';
    else if (d < todayStr) dateErr = 'Эта дата уже прошла. Выберите сегодняшний или будущий день.';
    setErr('b-date', dateErr); if (dateErr) errs.push(['b-date', dateErr]);

    var timeErr = field('b-time').value ? '' : 'Выберите время начала.';
    setErr('b-time', timeErr); if (timeErr) errs.push(['b-time', timeErr]);

    var p = field('b-people').value.trim() === '' ? NaN : Number(field('b-people').value);
    var peopleErr = (!Number.isInteger(p) || p < 2 || p > 14) ? 'Количество гостей — целое число от 2 до 14.' : '';
    setErr('b-people', peopleErr); if (peopleErr) errs.push(['b-people', peopleErr]);

    var consent = field('b-consent'), consentErr = consent.checked ? '' : 'Отметьте, что понимаете: это учебная форма без реальной отправки.';
    document.getElementById('b-consent-error').textContent = consentErr; if (consentErr) errs.push(['b-consent', consentErr]);
    return errs;
  }
  function render(data, saved) {
    previewBody.innerHTML = '';
    var rows = [['Имя', data.name], ['Телефон', '+7 ' + data.phone], ['Услуга', NAMES[data.service]], ['Дата и время', data.date + ', ' + data.time], ['Гостей', String(data.people)], ['Комментарий', data.comment || '—']];
    rows.forEach(function (r) {
      var dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = r[0]; dd.textContent = r[1]; previewBody.appendChild(dt); previewBody.appendChild(dd);
    });
    document.getElementById('b-preview-title').textContent = saved ? 'Последняя пробная заявка (из памяти браузера)' : 'Предпросмотр заявки';
    preview.hidden = false;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errs = validate();
    if (errs.length) {
      summary.hidden = false; preview.hidden = true;
      summary.innerHTML = '<strong>Форма не отправлена — исправьте ' + errs.length + ' ' + (function (n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'поле' : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 'поля' : 'полей'; })(errs.length) + ':</strong><ul></ul>';
      var ul = summary.querySelector('ul');
      errs.forEach(function (x) { var li = document.createElement('li'); li.textContent = x[1]; ul.appendChild(li); });
      field(errs[0][0]).focus();
      return;
    }
    summary.hidden = true;
    var ph = field('b-phone').value.replace(/\D/g, ''); if (ph.length === 11) ph = ph.slice(1);
    var data = { name: field('b-name').value.trim(), phone: ph.slice(0, 3) + ' ' + ph.slice(3, 6) + '-' + ph.slice(6, 8) + '-' + ph.slice(8), service: field('b-service').value, date: dateEl.value, time: field('b-time').value, people: Number(field('b-people').value), comment: field('b-comment').value.trim() };
    render(data, false);
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (x) { /* хранилище недоступно — предпросмотр всё равно показан */ }
    preview.focus();
  });
  clearBtn.addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (x) {}
    preview.hidden = true; form.reset(); summary.hidden = true;
    ['b-name', 'b-phone', 'b-date', 'b-time', 'b-people'].forEach(function (id) { setErr(id, ''); });
    document.getElementById('b-consent-error').textContent = '';
    field('b-name').focus();
  });
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.name) render(s, true); } catch (x) {}
})();
