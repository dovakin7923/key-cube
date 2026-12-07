/* Функция 1. Поиск и фильтр игр (games.html).
   Вход: текст поиска, число игроков, максимум времени, тип.
   Карточки уже есть в HTML; скрипт скрывает неподходящие по data-атрибутам. */
(function () {
  var form = document.getElementById('filter-form');
  if (!form) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-game]'));
  var q = document.getElementById('f-q'), players = document.getElementById('f-players');
  var time = document.getElementById('f-time'), type = document.getElementById('f-type');
  var err = document.getElementById('f-players-error'), count = document.getElementById('f-count');
  var empty = document.getElementById('f-empty'), emptyMsg = document.getElementById('f-empty-msg');

  function apply() {
    var text = q.value.trim().toLowerCase();
    var raw = players.value.trim();
    var n = null;
    err.textContent = '';
    players.parentNode.classList.remove('invalid');
    if (raw !== '') {
      n = Number(raw);
      if (!Number.isInteger(n) || n < 1 || n > 12) {
        err.textContent = 'Введите целое число игроков от 1 до 12 или оставьте поле пустым.';
        players.parentNode.classList.add('invalid');
        n = null; // фильтр по игрокам не применяем, пока значение неверное
      }
    }
    var maxTime = time.value === '' ? null : Number(time.value);
    var shown = 0;
    cards.forEach(function (c) {
      var ok = true;
      if (text && (c.dataset.title + ' ' + c.dataset.text).toLowerCase().indexOf(text) === -1) ok = false;
      if (n !== null && (n < Number(c.dataset.min) || n > Number(c.dataset.max))) ok = false;
      if (maxTime !== null && Number(c.dataset.time) > maxTime) ok = false;
      if (type.value && c.dataset.type !== type.value) ok = false;
      c.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = 'Найдено игр: ' + shown + ' из ' + cards.length;
    empty.hidden = shown !== 0;
    if (shown === 0) {
      emptyMsg.textContent = 'По вашим условиям игр нет' + (text ? ' (запрос «' + q.value.trim() + '»)' : '') +
        '. Уберите часть условий или нажмите «Сбросить».';
    }
  }
  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  form.addEventListener('submit', function (e) { e.preventDefault(); apply(); });
  form.addEventListener('reset', function () { setTimeout(apply, 0); });
  document.getElementById('f-reset-empty').addEventListener('click', function () { form.reset(); apply(); q.focus(); });
  apply();
})();
