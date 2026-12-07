/* Подстановка данных игры на странице game.html по параметру ?id=...
   Без параметра остаётся игра, записанная в HTML (Каркассон). */
(function () {
  if (typeof GAMES === 'undefined') return;
  var id = new URLSearchParams(location.search).get('id');
  var g = GAMES.filter(function (x) { return x.id === id; })[0];
  var msg = document.getElementById('game-msg');
  if (id && !g) { msg.hidden = false; msg.textContent = 'Игры с кодом «' + id + '» нет в каталоге. Показана игра по умолчанию; выберите другую в каталоге.'; return; }
  if (!g) return;
  function set(k, v) { var el = document.querySelector('[data-f="' + k + '"]'); if (el) el.textContent = v; }
  set('title', g.title); set('crumb', g.title); set('lead', g.short);
  set('players', g.min + '–' + g.max); set('time', g.time + ' минут'); set('age', g.age + '+'); set('typeName', g.typeName);
  set('about', g.about); set('how', g.how); set('studio', g.studio);
  var img = document.getElementById('game-img'); img.src = 'img/game-' + g.id + '.webp'; img.alt = 'Фото настольной игры «' + g.title + '»';
  document.title = g.title + ' — описание и правила в студии «Ключ и Кубик»';
})();
