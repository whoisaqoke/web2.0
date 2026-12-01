// Общий скрипт каталога. Данные страницы задаются в window.CATALOG (см. HTML страницы).
(() => {
  const C = window.CATALOG, P = C.items;
  const $ = s => document.querySelector(s), fmt = n => '$' + n.toLocaleString('ru-RU');
  const list = $('#list'), cnt = $('#cartCount'), range = $('#fPrice'); let cart = 0;
  const word = n => { const m = n % 10, h = n % 100; return n + (m == 1 && h != 11 ? ' модель' : m > 1 && m < 5 && (h < 10 || h > 20) ? ' модели' : ' моделей') };
  const card = x => `<article class="prod">
    <div class="pic">${x.b ? `<span class="badge meta">${x.b}</span>` : ''}<button class="heart" aria-label="В избранное: ${x.n}" aria-pressed="false">♡</button>
      ${x.img ? `<img src="${x.img}" alt="${x.n}" loading="lazy" style="width:100%;height:100%;object-fit:contain;background:#f4f4f5">` : `<span class="art ${x.k || C.art}" style="--a:${x.c[0]};--b:${x.c[1]}" role="img" aria-label="${x.n}"></span>`}</div>
    <p class="meta">${x.s}</p>
    <h3>${x.n} <span>${fmt(x.p)}</span></h3>
    <p class="rate"><span class="stars" aria-hidden="true">★★★★★</span> ${String(x.r).replace('.', ',')} (${x.rv})<span class="meta" style="margin-left:auto">${x.note || ''}</span></p>
    <button class="btn btn-l add">Быстро в корзину ↗</button></article>`;
  function render() {
    const types = [...document.querySelectorAll('#fType input:checked')].map(i => i.value), max = +range.value;
    $('#priceOut').textContent = fmt(max);
    const r = P.filter(x => (!types.length || types.includes(x.t)) && x.p <= max), s = $('#sort').value;
    r.sort(s === 'asc' ? (a, b) => a.p - b.p : s === 'desc' ? (a, b) => b.p - a.p : s === 'rate' ? (a, b) => b.r - a.r : (a, b) => b.rv - a.rv);
    list.innerHTML = r.map(card).join('');
    $('#count').textContent = word(r.length);
    $('#empty').hidden = r.length > 0;
  }
  document.querySelector('.filters').addEventListener('input', render);
  $('#sort').addEventListener('change', render);
  $('#reset').onclick = () => { document.querySelectorAll('#fType input').forEach(i => i.checked = false); range.value = range.max; $('#sort').value = 'pop'; render() };
  list.addEventListener('click', e => {
    const add = e.target.closest('.add'), h = e.target.closest('.heart');
    if (add && !add.disabled) { cnt.textContent = ++cart; cnt.parentElement.classList.add('has'); const old = add.textContent; add.textContent = 'Добавлено ✓'; add.disabled = true; setTimeout(() => { add.textContent = old; add.disabled = false }, 1400) }
    if (h) { const on = h.getAttribute('aria-pressed') !== 'true'; h.setAttribute('aria-pressed', on); h.textContent = on ? '♥' : '♡' }
  });
  render();
})();
