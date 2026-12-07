/* Функция 2. Калькулятор стоимости (prices.html).
   Формулы:
   Зал:      120 ₽ × людей × часов
   Квест:    1800 ₽ за команду до 4 человек + 350 ₽ за каждого сверх 4 (максимум 6)
   Праздник: 4500 ₽ за 2 часа для 8 гостей + 400 ₽ за каждого сверх 8 (максимум 14)
   Выходной (пт с 17:00, сб, вс): +15 %. Промокод ИГРА10: −10 % после наценки. */
(function () {
  var form = document.getElementById('calc-form');
  if (!form) return;
  var service = document.getElementById('c-service'), people = document.getElementById('c-people');
  var hours = document.getElementById('c-hours'), weekend = document.getElementById('c-weekend'), promo = document.getElementById('c-promo');
  var out = document.getElementById('c-result'), errBox = document.getElementById('c-errors');
  var empty = document.getElementById('c-empty');
  var hoursField = document.getElementById('c-hours-field');
  var LIMITS = { hall: [1, 12], quest: [2, 6], party: [2, 14] };
  function rub(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }

  function toggleHours() { hoursField.hidden = service.value !== 'hall'; }
  service.addEventListener('change', toggleHours); toggleHours();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errors = [];
    [people, hours, promo].forEach(function (el) { el.parentNode.classList.remove('invalid'); });
    var lim = LIMITS[service.value];
    var p = people.value.trim() === '' ? NaN : Number(people.value);
    if (!Number.isInteger(p)) { errors.push(['Укажите количество человек целым числом.', people]); }
    else if (p < lim[0] || p > lim[1]) { errors.push(['Для выбранной услуги количество человек — от ' + lim[0] + ' до ' + lim[1] + '.', people]); }
    var h = 1;
    if (service.value === 'hall') {
      h = hours.value.trim() === '' ? NaN : Number(hours.value);
      if (!Number.isInteger(h) || h < 1 || h > 6) errors.push(['Укажите время в зале целым числом часов от 1 до 6.', hours]);
    }
    var code = promo.value.trim().toUpperCase();
    if (code && code !== 'ИГРА10') errors.push(['Промокод «' + promo.value.trim() + '» не найден. Проверьте написание или оставьте поле пустым.', promo]);

    if (errors.length) {
      errBox.hidden = false; out.hidden = true; empty.hidden = true;
      errBox.innerHTML = '<strong>Исправьте, чтобы получить расчёт:</strong><ul></ul>';
      var ul = errBox.querySelector('ul');
      errors.forEach(function (x) { var li = document.createElement('li'); li.textContent = x[0]; ul.appendChild(li); x[1].parentNode.classList.add('invalid'); });
      errors[0][1].focus();
      return;
    }
    errBox.hidden = true;
    var lines = [], base;
    if (service.value === 'hall') { base = 120 * p * h; lines.push('Игровой зал: 120 ₽ × ' + p + ' чел. × ' + h + ' ч = ' + rub(base)); }
    else if (service.value === 'quest') {
      base = 1800 + Math.max(0, p - 4) * 350;
      lines.push('Квест: команда до 4 человек — 1 800 ₽' + (p > 4 ? '; доплата за ' + (p - 4) + ' чел. × 350 ₽' : ''));
    } else {
      base = 4500 + Math.max(0, p - 8) * 400;
      lines.push('Праздник (2 часа): 4 500 ₽ за 8 гостей' + (p > 8 ? '; доплата за ' + (p - 8) + ' чел. × 400 ₽' : ''));
    }
    var total = base;
    if (weekend.checked) { total = Math.round(total * 115) / 100; lines.push('Выходной тариф: +15 % → ' + rub(total)); }
    if (code === 'ИГРА10') { total = Math.round(total * 90) / 100; lines.push('Промокод ИГРА10: −10 % → ' + rub(total)); }
    out.hidden = false; empty.hidden = true;
    out.innerHTML = '<p class="label">Предварительная стоимость</p><p class="total"></p><ul></ul><p class="hint">Расчёт предварительный и не является офертой. Итог подтверждает администратор.</p>';
    out.querySelector('.total').textContent = rub(total);
    var list = out.querySelector('ul');
    lines.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; list.appendChild(li); });
    var perPerson = document.createElement('li'); perPerson.textContent = 'На одного человека: около ' + rub(total / p); list.appendChild(perPerson);
    if (window.matchMedia('(max-width:860px)').matches) out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  form.addEventListener('reset', function () { errBox.hidden = true; out.hidden = true; empty.hidden = false; setTimeout(toggleHours, 0); [people, hours, promo].forEach(function (el) { el.parentNode.classList.remove('invalid'); }); });
})();
