/* Kuis: pilih topik, jawab, lihat penjelasan. Riwayat salah disimpan di localStorage (probstat:quizHist). */
(function () {
  'use strict';
  const host = document.getElementById('quiz');
  if (!host || !window.QUIZ) return;
  const store = window.PROBStore;
  const names = {}; window.PROBNav.forEach(n => names[n.id] = n.title);
  let hist = store.get('quizHist', {}); // {idx: 'ok'|'bad'}
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topics = ['semua', ...window.PROBNav.map(n => n.id), 'salah'];
  let cur = 'semua', score = 0, answered = 0, items = [];

  host.innerHTML = '<div class="row" style="margin-bottom:8px"><div><label style="font-size:.82rem;color:var(--muted)">Topik</label><select id="qt" style="width:100%;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:inherit"></select></div></div><div id="ql"></div><div class="score" id="qs"></div>';
  const sel = host.querySelector('#qt');
  sel.innerHTML = topics.map(t => '<option value="' + t + '">' + (t === 'semua' ? 'Semua topik (' + window.QUIZ.length + ' soal)' : t === 'salah' ? 'Ulangi yang pernah salah' : names[t]) + '</option>').join('');
  sel.onchange = () => { cur = sel.value; render(); };

  function render() {
    score = 0; answered = 0;
    const all = window.QUIZ.map((q, i) => Object.assign({ i }, q));
    items = shuffle(all.filter(q => cur === 'semua' ? true : cur === 'salah' ? hist[q.i] === 'bad' : q.t === cur));
    const list = host.querySelector('#ql'); list.innerHTML = '';
    if (!items.length) list.innerHTML = '<div class="box ok">Belum ada soal salah. Kerjakan kuis dulu.</div>';
    items.forEach((q, n) => {
      const order = shuffle(q.o.map((t, k) => ({ t, k })));
      const d = document.createElement('div'); d.className = 'q';
      d.innerHTML = '<p class="qt">' + (n + 1) + '. ' + q.q + ' <small style="color:var(--muted)">· ' + names[q.t] + '</small></p>';
      order.forEach(o => {
        const b = document.createElement('button'); b.className = 'opt'; b.textContent = o.t;
        b.onclick = () => {
          if (d.dataset.done) return; d.dataset.done = 1; answered++;
          const ok = o.k === q.a; if (ok) score++;
          hist[q.i] = ok ? 'ok' : 'bad'; store.set('quizHist', hist);
          d.querySelectorAll('.opt').forEach((x, idx) => { if (order[idx].k === q.a) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          const w = document.createElement('div'); w.className = 'why'; w.textContent = (ok ? '✔ Benar. ' : '✘ Kurang tepat. ') + q.w; d.appendChild(w);
          stat();
        };
        d.appendChild(b);
      });
      list.appendChild(d);
    });
    stat();
  }
  function stat() {
    const bad = Object.values(hist).filter(v => v === 'bad').length;
    host.querySelector('#qs').textContent = 'Skor sesi ini: ' + score + ' / ' + answered + ' dijawab dari ' + items.length + '  ·  tercatat salah: ' + bad;
  }
  render();
})();
