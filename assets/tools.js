/* Kalkulator & simulator statistika interaktif. Dipasang ke <div class="tool" data-tool="nama"> */
(function () {
  'use strict';
  const A = window.PROBAlgos;
  const $ = (r, s) => r.querySelector(s.replace(/#(\w+)/g, '[data-i="$1"]'));
  const nums = s => String(s).split(/[\s,;]+/).filter(Boolean).map(Number).filter(x => !isNaN(x));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f = (x, d) => (x === null || x === undefined || !isFinite(x)) ? '—' : Number(x).toFixed(d === undefined ? 4 : d);
  const fld = (id, label, val, type) => '<div><label>' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val) + '"></div>';

  const T = {};

  /* ---------- 1. Tabel Interaktif Distribusi (Z, t, chi2, F) ---------- */
  T.dist = {
    title: 'Tabel Interaktif Distribusi (Z · t · χ² · F)',
    html: () => '<div class="row">' +
      '<div><label>Distribusi</label><select id="d">' +
      '<option value="z">Normal Baku Z</option><option value="t">Student-t (df)</option>' +
      '<option value="chi2">Chi-Kuadrat χ² (df)</option><option value="f">Distribusi F (df₁, df₂)</option></select></div>' +
      '<div><label>Mode hitung</label><select id="m">' +
      '<option value="cdf">Dari nilai x → Peluang (CDF &amp; ekor kanan)</option>' +
      '<option value="inv">Dari peluang α (ekor kanan) → Nilai kritis</option></select></div></div>' +
      '<div class="row" id="pbox">' +
      fld('xv', 'Nilai x (atau α ekor kanan, mis. 0.05)', -2.5) +
      fld('df1', 'df / df₁ (untuk t, χ², F)', 19, 'number') +
      fld('df2', 'df₂ (khusus F)', 11, 'number') +
      '</div><button class="btn">Hitung</button><div class="out"></div>',
    run(root) {
      const dist = $(root, '#d').value, mode = $(root, '#m').value;
      const x = +$(root, '#xv').value, df1 = Math.max(1, +$(root, '#df1').value), df2 = Math.max(1, +$(root, '#df2').value);
      let out = '';
      if (mode === 'cdf') {
        let pLeft;
        if (dist === 'z') pLeft = A.normalCDF(x);
        else if (dist === 't') pLeft = A.tCDF(x, df1);
        else if (dist === 'chi2') pLeft = A.chi2CDF(x, df1);
        else pLeft = A.fCDF(x, df1, df2);
        const pRight = 1 - pLeft;
        const sym = dist === 'z' ? 'Z' : dist === 't' ? 'T(' + df1 + ')' : dist === 'chi2' ? 'χ²(' + df1 + ')' : 'F(' + df1 + ',' + df2 + ')';
        out = '<p><span class="pill">P(' + sym + ' ≤ ' + f(x, 4) + ') = ' + f(pLeft, 5) + '</span> ' +
          '<span class="pill good">P(' + sym + ' > ' + f(x, 4) + ') = ' + f(pRight, 5) + '</span></p>';
        if (dist === 'z') {
          out += drawNormalSVG(x);
          out += '<div class="formula">Z = ' + f(x, 4) + '\nP(Z ≤ ' + f(x, 4) + ') = ' + f(pLeft, 6) + '   (tabel A.3)\nP(Z > ' + f(x, 4) + ') = ' + f(pRight, 6) + '\nP(|Z| > ' + f(Math.abs(x), 4) + ') = ' + f(2 * Math.min(pLeft, pRight), 6) + '  (2-ekor)</div>';
        } else {
          out += '<div class="formula">Distribusi: ' + sym + '\nP(X ≤ ' + f(x, 4) + ') = ' + f(pLeft, 6) + '\nP(X > ' + f(x, 4) + ') = ' + f(pRight, 6) + '</div>';
        }
      } else {
        const a = x;
        if (!(a > 0 && a < 1)) { $(root, '.out').innerHTML = '<div class="box bad">Masukkan peluang α di antara 0 dan 1 (contoh: 0.05 atau 0.025).</div>'; return; }
        let critR, critL;
        if (dist === 'z') { critR = A.normalInv(1 - a); critL = A.normalInv(a); }
        else if (dist === 't') { critR = A.tInv(1 - a, df1); critL = A.tInv(a, df1); }
        else if (dist === 'chi2') { critR = A.chi2Inv(1 - a, df1); critL = A.chi2Inv(a, df1); }
        else { critR = A.fInv(1 - a, df1, df2); critL = A.fInv(a, df1, df2); }
        const label = dist === 'z' ? 'z' : dist === 't' ? 't' : dist === 'chi2' ? 'χ²' : 'f';
        out = '<p><span class="pill">' + label + '<sub>' + a + '</sub> (ekor kanan ' + a + ') = ' + f(critR, 4) + '</span> ' +
          '<span class="pill good">' + label + '<sub>' + f(1 - a, 4) + '</sub> (ekor kiri ' + a + ') = ' + f(critL, 4) + '</span></p>' +
          '<div class="formula">Notasi Walpole (luas sebelah kanan = α = ' + a + '):\n' +
          '  ekor kanan  (P(X > c) = ' + a + ') : ' + f(critR, 5) + '\n' +
          '  ekor kiri   (P(X < c) = ' + a + ') : ' + f(critL, 5) +
          (dist === 'f' ? '\nCek identitas F: 1 / f_' + a + '(' + df2 + ',' + df1 + ') = 1 / ' + f(A.fInv(1 - a, df2, df1), 4) + ' = ' + f(1 / A.fInv(1 - a, df2, df1), 4) : '') + '</div>';
      }
      $(root, '.out').innerHTML = out;
    },
    after(root) {
      const m = $(root, '#m'), xv = $(root, '#xv');
      m.onchange = () => {
        if (m.value === 'inv' && (+xv.value <= 0 || +xv.value >= 1)) xv.value = 0.05;
        T.dist.run(root);
      };
      $(root, '#d').onchange = () => T.dist.run(root);
    }
  };

  function drawNormalSVG(z) {
    const W = 520, H = 130, pad = 24, zMin = -3.8, zMax = 3.8;
    const X = v => pad + ((v - zMin) / (zMax - zMin)) * (W - 2 * pad);
    const Y = d => H - 24 - (d / 0.42) * (H - 36);
    let curve = '', shade = '';
    const zc = Math.max(zMin, Math.min(zMax, z));
    for (let i = 0; i <= 120; i++) {
      const v = zMin + (i / 120) * (zMax - zMin);
      const px = X(v).toFixed(1), py = Y(A.normalPDF(v)).toFixed(1);
      curve += (i ? 'L' : 'M') + px + ',' + py;
    }
    shade = 'M' + X(zMin).toFixed(1) + ',' + Y(0).toFixed(1);
    for (let i = 0; i <= 80; i++) {
      const v = zMin + (i / 80) * (zc - zMin);
      shade += 'L' + X(v).toFixed(1) + ',' + Y(A.normalPDF(v)).toFixed(1);
    }
    shade += 'L' + X(zc).toFixed(1) + ',' + Y(0).toFixed(1) + 'Z';
    let ticks = '';
    [-3, -2, -1, 0, 1, 2, 3].forEach(t => {
      ticks += '<text x="' + X(t).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + t + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Kurva Normal Baku">' +
      '<path class="shade" d="' + shade + '"/>' +
      '<line class="ax" x1="' + pad + '" x2="' + (W - pad) + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/>' +
      '<path class="ln" d="' + curve + '"/>' +
      '<line class="ln2" x1="' + X(zc).toFixed(1) + '" x2="' + X(zc).toFixed(1) + '" y1="' + Y(0) + '" y2="' + Y(A.normalPDF(zc)).toFixed(1) + '"/>' +
      ticks + '</svg>';
  }

  /* ---------- 2. Distribusi Sampel ---------- */
  T.sampling = {
    title: 'Kalkulator Distribusi Sampel (X̄ · X̄₁−X̄₂ · S²)',
    html: () => '<div class="row"><div><label>Jenis distribusi sampel</label><select id="sm">' +
      '<option value="1mean">1 Rataan Sampel X̄ (CLT / Normal)</option>' +
      '<option value="2mean">Selisih 2 Rataan Sampel (X̄₁ − X̄₂)</option>' +
      '<option value="var">Variansi Sampel S² (Chi-Kuadrat)</option></select></div></div>' +
      '<div id="sf"></div><button class="btn">Hitung</button><div class="out"></div>',
    renderFields(root) {
      const m = $(root, '#sm').value;
      const box = $(root, '#sf');
      if (m === '1mean') {
        box.innerHTML = '<div class="row">' + fld('mu', 'μ populasi', 800) + fld('sg', 'σ populasi', 40) + fld('n', 'Ukuran sampel n', 16, 'number') + '</div>' +
          '<div class="row">' + fld('lo', 'Batas bawah a (kosong = −∞)', '') + fld('hi', 'Batas atas b (kosong = +∞)', 775) + '</div>';
      } else if (m === '2mean') {
        box.innerHTML = '<div class="row">' + fld('m1', 'μ₁', 50) + fld('s1', 'σ₁ (simp. baku)', 3) + fld('n1', 'n₁', 5, 'number') + '</div>' +
          '<div class="row">' + fld('m2', 'μ₂', 40) + fld('s2', 'σ₂ (simp. baku)', 2) + fld('n2', 'n₂', 4, 'number') + '</div>' +
          '<div class="row">' + fld('lo', 'Batas bawah a (kosong = −∞)', '') + fld('hi', 'Batas atas b (kosong = +∞)', 8.2) + '</div>';
      } else {
        box.innerHTML = '<div class="row">' + fld('n', 'Ukuran sampel n', 12, 'number') + fld('v0', 'Variansi populasi σ²', 3) + fld('vs', 'Variansi sampel s²', 4.71) + '</div>';
      }
      box.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    },
    run(root) {
      const m = $(root, '#sm').value;
      if (m === '1mean') {
        const mu = +$(root, '#mu').value, sg = +$(root, '#sg').value, n = +$(root, '#n').value;
        const lo = $(root, '#lo').value.trim(), hi = $(root, '#hi').value.trim();
        const r = A.sampleMeanProb(mu, sg, n, lo === '' ? null : +lo, hi === '' ? null : +hi);
        $(root, '.out').innerHTML = '<p><span class="pill">P = ' + f(r.prob, 5) + ' (' + (r.prob * 100).toFixed(2) + '%)</span></p>' +
          '<div class="formula">μ_X̄ = ' + mu + ',   SE = σ/√n = ' + sg + '/√' + n + ' = ' + f(r.se, 4) + '\n' +
          (lo !== '' ? 'z_bawah = (' + lo + ' − ' + mu + ') / ' + f(r.se, 4) + ' = ' + f(r.zLow, 4) + '\n' : '') +
          (hi !== '' ? 'z_atas  = (' + hi + ' − ' + mu + ') / ' + f(r.se, 4) + ' = ' + f(r.zHigh, 4) + '\n' : '') +
          'Peluang = ' + f(r.prob, 5) + '</div>';
      } else if (m === '2mean') {
        const m1 = +$(root, '#m1').value, s1 = +$(root, '#s1').value, n1 = +$(root, '#n1').value;
        const m2 = +$(root, '#m2').value, s2 = +$(root, '#s2').value, n2 = +$(root, '#n2').value;
        const lo = $(root, '#lo').value.trim(), hi = $(root, '#hi').value.trim();
        const r = A.diffMeanProb(m1, s1, n1, m2, s2, n2, lo === '' ? null : +lo, hi === '' ? null : +hi);
        $(root, '.out').innerHTML = '<p><span class="pill">P = ' + f(r.prob, 5) + ' (' + (r.prob * 100).toFixed(2) + '%)</span></p>' +
          '<div class="formula">μ_(X̄₁−X̄₂) = ' + m1 + ' − ' + m2 + ' = ' + f(r.mean, 4) + '\nSE = √(σ₁²/n₁ + σ₂²/n₂) = √(' + (s1 * s1) + '/' + n1 + ' + ' + (s2 * s2) + '/' + n2 + ') = ' + f(r.se, 4) + '\n' +
          (lo !== '' ? 'z_bawah = ' + f(r.zLow, 4) + '\n' : '') +
          (hi !== '' ? 'z_atas  = ' + f(r.zHigh, 4) + '\n' : '') +
          'Peluang = ' + f(r.prob, 5) + '</div>';
      } else {
        const n = +$(root, '#n').value, v0 = +$(root, '#v0').value, vs = +$(root, '#vs').value;
        const df = n - 1, chi2 = df * vs / v0;
        const pL = A.chi2CDF(chi2, df), pR = 1 - pL;
        $(root, '.out').innerHTML = '<p><span class="pill">χ² = ' + f(chi2, 4) + ' (df = ' + df + ')</span> ' +
          '<span class="pill good">P(S² > ' + vs + ') = ' + f(pR, 5) + '</span></p>' +
          '<div class="formula">χ² = (n − 1) s² / σ² = ' + df + ' × ' + vs + ' / ' + v0 + ' = ' + f(chi2, 4) + '\nP(S² ≤ ' + vs + ') = ' + f(pL, 5) + '\nP(S² > ' + vs + ') = ' + f(pR, 5) + '</div>';
      }
    },
    after(root) {
      T.sampling.renderFields(root);
      $(root, '#sm').onchange = () => { T.sampling.renderFields(root); T.sampling.run(root); };
    }
  };

  /* ---------- 3. Estimasi Parameter & Selang Kepercayaan ---------- */
  T.ci = {
    title: 'Kalkulator Selang Kepercayaan (CI), Prediksi (PI) & Ukuran Sampel',
    html: () => '<div class="row"><div><label>Jenis estimasi</label><select id="cm">' +
      '<option value="meanT">CI Rataan μ (σ tak diketahui · uji t)</option>' +
      '<option value="meanZ">CI Rataan μ (σ diketahui · uji Z)</option>' +
      '<option value="pi">Prediction Interval observasi baru x₀</option>' +
      '<option value="diffMean">CI Selisih 2 Rataan (μ₁ − μ₂)</option>' +
      '<option value="prop">CI Proporsi 1 Populasi (p)</option>' +
      '<option value="diffProp">CI Selisih 2 Proporsi (p₁ − p₂)</option>' +
      '<option value="var">CI Variansi σ² &amp; σ</option>' +
      '<option value="varRatio">CI Rasio 2 Variansi (σ₁²/σ₂² &amp; σ₁/σ₂)</option>' +
      '<option value="nMean">Ukuran Sampel Minimal Rataan (n)</option>' +
      '<option value="nProp">Ukuran Sampel Minimal Proporsi (n)</option>' +
      '</select></div>' + fld('cf', 'Tingkat kepercayaan (mis. 0.95)', 0.95) + '</div>' +
      '<div id="cfbox"></div><button class="btn">Hitung</button><div class="out"></div>',
    renderFields(root) {
      const m = $(root, '#cm').value, box = $(root, '#cfbox');
      if (m === 'meanT') {
        box.innerHTML = '<div class="row">' + fld('xb', 'Rataan sampel x̄', 79.3) + fld('sd', 'Simpangan baku sampel s', 7.8) + fld('n', 'Ukuran sampel n', 12, 'number') + '</div>';
      } else if (m === 'meanZ') {
        box.innerHTML = '<div class="row">' + fld('xb', 'Rataan sampel x̄', 2.6) + fld('sd', 'Simpangan baku populasi σ', 0.3) + fld('n', 'Ukuran sampel n', 36, 'number') + '</div>';
      } else if (m === 'pi') {
        box.innerHTML = '<div class="row">' + fld('xb', 'Rataan sampel x̄', 80) + fld('sd', 'σ atau s', 5) + fld('n', 'Ukuran sampel n', 40, 'number') +
          '<div><label>σ populasi diketahui?</label><select id="ks"><option value="1">Ya (pakai Z)</option><option value="0">Tidak (pakai t)</option></select></div></div>';
      } else if (m === 'diffMean') {
        box.innerHTML = '<div class="row">' + fld('x1', 'x̄₁', 3.11) + fld('s1', 's₁ / σ₁', 0.771) + fld('n1', 'n₁', 15, 'number') + '</div>' +
          '<div class="row">' + fld('x2', 'x̄₂', 2.07) + fld('s2', 's₂ / σ₂', 0.448) + fld('n2', 'n₂', 12, 'number') +
          '<div><label>Metode</label><select id="dm"><option value="pooled">t-pooled (σ₁=σ₂)</option><option value="welch">t-Welch (σ₁≠σ₂)</option><option value="z">Z (σ diketahui)</option></select></div></div>';
      } else if (m === 'prop') {
        box.innerHTML = '<div class="row">' + fld('x', 'Jumlah sukses x', 34, 'number') + fld('n', 'Ukuran sampel n', 40, 'number') + '</div>';
      } else if (m === 'diffProp') {
        box.innerHTML = '<div class="row">' + fld('x1', 'x₁', 60, 'number') + fld('n1', 'n₁', 1500, 'number') + fld('x2', 'x₂', 75, 'number') + fld('n2', 'n₂', 2000, 'number') + '</div>';
      } else if (m === 'var') {
        box.innerHTML = '<div class="row">' + fld('sd', 'Simpangan baku sampel s', 0.9083) + fld('n', 'Ukuran sampel n', 5, 'number') + '</div>';
      } else if (m === 'varRatio') {
        box.innerHTML = '<div class="row">' + fld('s1', 's₁', 3.07) + fld('n1', 'n₁', 15, 'number') + fld('s2', 's₂', 0.80) + fld('n2', 'n₂', 12, 'number') + '</div>';
      } else if (m === 'nMean') {
        box.innerHTML = '<div class="row">' + fld('sd', 'Simpangan baku σ', 0.0015) + fld('er', 'Batas galat maksimal e', 0.0005) + '</div>';
      } else {
        box.innerHTML = '<div class="row">' + fld('ph', 'Taksiran p̂ (kosong = 0.5 konservatif)', 0.6) + fld('er', 'Batas galat maksimal e', 0.03) + '</div>';
      }
      box.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    },
    run(root) {
      const m = $(root, '#cm').value, cf = +$(root, '#cf').value;
      if (!(cf > 0 && cf < 1)) { $(root, '.out').innerHTML = '<div class="box bad">Tingkat kepercayaan harus antara 0 dan 1 (misal 0.95).</div>'; return; }
      let html = '';
      if (m === 'meanT') {
        const r = A.ciMeanT(+$(root, '#xb').value, +$(root, '#sd').value, +$(root, '#n').value, cf);
        html = '<p><span class="pill">CI ' + (cf * 100).toFixed(0) + '%: [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">df = n − 1 = ' + r.df + ',   t_(α/2) = ' + f(r.t, 4) + ',   SE = s/√n = ' + f(r.se, 4) + '\nMargin of Error = ' + f(r.me, 4) + '\nSelang = ' + r.xbar + ' ± ' + f(r.me, 4) + ' = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'meanZ') {
        const r = A.ciMeanZ(+$(root, '#xb').value, +$(root, '#sd').value, +$(root, '#n').value, cf);
        html = '<p><span class="pill">CI ' + (cf * 100).toFixed(0) + '%: [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">z_(α/2) = ' + f(r.z, 4) + ',   SE = σ/√n = ' + f(r.se, 4) + '\nMargin of Error = ' + f(r.me, 4) + '\nSelang = ' + r.xbar + ' ± ' + f(r.me, 4) + ' = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'pi') {
        const ks = $(root, '#ks').value === '1';
        const r = A.predInterval(+$(root, '#xb').value, +$(root, '#sd').value, +$(root, '#n').value, cf, ks);
        html = '<p><span class="pill">PI ' + (cf * 100).toFixed(0) + '%: [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">Faktor √(1 + 1/n) = ' + f(r.factor, 5) + ',   ' + (ks ? 'z_(α/2)' : 't_(α/2, df=' + r.df + ')') + ' = ' + f(r.crit, 4) + '\nMargin = ' + f(r.me, 4) + '\nSelang prediksi x₀ = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'diffMean') {
        const r = A.ciDiffMean(+$(root, '#x1').value, +$(root, '#s1').value, +$(root, '#n1').value, +$(root, '#x2').value, +$(root, '#s2').value, +$(root, '#n2').value, cf, $(root, '#dm').value);
        html = '<p><span class="pill">CI ' + (cf * 100).toFixed(0) + '% (μ₁−μ₂): [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">x̄₁ − x̄₂ = ' + f(r.diff, 4) + (r.sp ? ',   s_p = ' + f(r.sp, 4) : '') + (r.df ? ',   df = ' + r.df : '') + '\nSE = ' + f(r.se, 4) + ',   nilai kritis = ' + f(r.crit, 4) + ',   ME = ' + f(r.me, 4) + '\nSelang = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'prop') {
        const r = A.ciProp(+$(root, '#x').value, +$(root, '#n').value, cf);
        html = '<p><span class="pill">p̂ = ' + f(r.pHat, 4) + '</span> <span class="pill good">CI: [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">z_(α/2) = ' + f(r.z, 4) + ',   SE = √(p̂q̂/n) = ' + f(r.se, 5) + ',   ME = ' + f(r.me, 4) + '\nSelang p = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'diffProp') {
        const r = A.ciDiffProp(+$(root, '#x1').value, +$(root, '#n1').value, +$(root, '#x2').value, +$(root, '#n2').value, cf);
        html = '<p><span class="pill">p̂₁−p̂₂ = ' + f(r.diff, 4) + '</span> <span class="pill good">CI: [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</span></p>' +
          '<div class="formula">p̂₁ = ' + f(r.p1, 4) + ',   p̂₂ = ' + f(r.p2, 4) + ',   SE = ' + f(r.se, 5) + ',   z = ' + f(r.z, 4) + '\nSelang (p₁ − p₂) = [' + f(r.lower, 4) + ', ' + f(r.upper, 4) + ']</div>';
      } else if (m === 'var') {
        const r = A.ciVar(+$(root, '#sd').value, +$(root, '#n').value, cf);
        html = '<p><span class="pill">CI σ²: [' + f(r.lowerVar, 4) + ', ' + f(r.upperVar, 4) + ']</span> ' +
          '<span class="pill good">CI σ: [' + f(r.lowerSD, 4) + ', ' + f(r.upperSD, 4) + ']</span></p>' +
          '<div class="formula">df = ' + r.df + ',   s² = ' + f(r.s2, 4) + '\nχ²_(1−α/2) = ' + f(r.chi2Left, 4) + ',   χ²_(α/2) = ' + f(r.chi2Right, 4) + '\nCI σ² = [' + f(r.lowerVar, 4) + ', ' + f(r.upperVar, 4) + ']\nCI σ  = [' + f(r.lowerSD, 4) + ', ' + f(r.upperSD, 4) + ']</div>';
      } else if (m === 'varRatio') {
        const r = A.ciVarRatio(+$(root, '#s1').value, +$(root, '#n1').value, +$(root, '#s2').value, +$(root, '#n2').value, cf);
        html = '<p><span class="pill">CI σ₁²/σ₂²: [' + f(r.lowerVar, 3) + ', ' + f(r.upperVar, 3) + ']</span> ' +
          '<span class="pill good">CI σ₁/σ₂: [' + f(r.lowerSD, 3) + ', ' + f(r.upperSD, 3) + ']</span></p>' +
          '<div class="formula">s₁²/s₂² = ' + f(r.ratio, 4) + ',   f_(α/2)(' + r.df1 + ',' + r.df2 + ') = ' + f(r.fUpper1, 3) + ',   f_(α/2)(' + r.df2 + ',' + r.df1 + ') = ' + f(r.fUpper2, 3) + '\nCI σ₁²/σ₂² = [' + f(r.lowerVar, 4) + ', ' + f(r.upperVar, 4) + ']\nCI σ₁/σ₂   = [' + f(r.lowerSD, 4) + ', ' + f(r.upperSD, 4) + ']</div>';
      } else if (m === 'nMean') {
        const r = A.sampleSizeMean(+$(root, '#sd').value, +$(root, '#er').value, cf);
        html = '<p><span class="pill">n minimal = ' + r.n + '</span></p>' +
          '<div class="formula">n = (z_(α/2) · σ / e)² = (' + f(r.z, 4) + ' × ' + r.sigma + ' / ' + r.e + ')² = ' + f(r.exact, 2) + ' → dibulatkan ke atas: ' + r.n + '</div>';
      } else {
        const ph = $(root, '#ph').value.trim();
        const r = A.sampleSizeProp(ph === '' ? null : +ph, +$(root, '#er').value, cf);
        html = '<p><span class="pill">n minimal = ' + r.n + '</span></p>' +
          '<div class="formula">p = ' + r.p + ',   z_(α/2) = ' + f(r.z, 4) + '\nn = z² · p(1−p) / e² = ' + f(r.exact, 2) + ' → dibulatkan ke atas: ' + r.n + '</div>';
      }
      $(root, '.out').innerHTML = html;
    },
    after(root) {
      T.ci.renderFields(root);
      $(root, '#cm').onchange = () => { T.ci.renderFields(root); T.ci.run(root); };
    }
  };

  /* ---------- 4. Kesalahan Tipe I (α), Tipe II (β) & Power ---------- */
  T.err12 = {
    title: 'Simulator Kesalahan Tipe I (α), Tipe II (β) & Power (1 − β)',
    html: () => '<div class="row">' +
      fld('m0', 'μ₀ (hipotesis nol)', 200) + fld('m1', 'μ₁ (nilai benar alternatif)', 215) +
      fld('sg', 'σ populasi', 15) + fld('n', 'Ukuran sampel n', 9, 'number') + '</div>' +
      '<div class="row"><div><label>Arah daerah kritis</label><select id="tl">' +
      '<option value="two">Dua arah (tolak jika x̄ < bawah atau x̄ > atas)</option>' +
      '<option value="left">Ekor kiri (tolak jika x̄ < bawah)</option>' +
      '<option value="right">Ekor kanan (tolak jika x̄ > atas)</option></select></div>' +
      fld('lo', 'Batas kritis bawah', 191) + fld('hi', 'Batas kritis atas', 209) + '</div>' +
      '<button class="btn">Hitung α, β, Power</button><div class="out"></div>',
    run(root) {
      const m0 = +$(root, '#m0').value, m1 = +$(root, '#m1').value, sg = +$(root, '#sg').value, n = +$(root, '#n').value;
      const tl = $(root, '#tl').value, lo = +$(root, '#lo').value, hi = +$(root, '#hi').value;
      const r = A.type12Mean(m0, m1, sg, n, lo, hi, tl);
      let formula = 'SE = σ/√n = ' + sg + '/√' + n + ' = ' + f(r.se, 4) + '\n';
      if (tl === 'two') {
        formula += 'Di bawah H₀ (μ=' + m0 + '): z₁ = ' + f(r.z0L, 3) + ', z₂ = ' + f(r.z0H, 3) + ' → α = ' + f(r.alpha, 5) + '\n' +
          'Di bawah H₁ (μ=' + m1 + '): z₁ = ' + f(r.z1L, 3) + ', z₂ = ' + f(r.z1H, 3) + ' → β = P(' + lo + ' ≤ X̄ ≤ ' + hi + ' | μ=' + m1 + ') = ' + f(r.beta, 5);
      } else if (tl === 'left') {
        formula += 'Di bawah H₀ (μ=' + m0 + '): z₀ = ' + f(r.z0L, 3) + ' → α = P(X̄ < ' + lo + ') = ' + f(r.alpha, 5) + '\n' +
          'Di bawah H₁ (μ=' + m1 + '): z₁ = ' + f(r.z1L, 3) + ' → β = P(X̄ ≥ ' + lo + ') = ' + f(r.beta, 5);
      } else {
        formula += 'Di bawah H₀ (μ=' + m0 + '): z₀ = ' + f(r.z0H, 3) + ' → α = P(X̄ > ' + hi + ') = ' + f(r.alpha, 5) + '\n' +
          'Di bawah H₁ (μ=' + m1 + '): z₁ = ' + f(r.z1H, 3) + ' → β = P(X̄ ≤ ' + hi + ') = ' + f(r.beta, 5);
      }
      formula += '\nPower (kekuatan uji) = 1 − β = ' + f(r.power, 5);
      $(root, '.out').innerHTML =
        '<p><span class="pill bad">α (Tipe I) = ' + f(r.alpha, 4) + ' (' + (r.alpha * 100).toFixed(2) + '%)</span> ' +
        '<span class="pill">β (Tipe II) = ' + f(r.beta, 4) + ' (' + (r.beta * 100).toFixed(2) + '%)</span> ' +
        '<span class="pill good">Power = ' + f(r.power, 4) + ' (' + (r.power * 100).toFixed(2) + '%)</span></p>' +
        '<div class="formula">' + formula + '</div>';
    }
  };

  /* ---------- 5. Uji Hipotesis (Rataan, Proporsi, Variansi) ---------- */
  T.hyptest = {
    title: 'Kalkulator Uji Hipotesis (Rataan · Proporsi · Variansi)',
    html: () => '<div class="row"><div><label>Jenis uji</label><select id="ht">' +
      '<option value="1z">1 Rataan (Z · σ diketahui)</option>' +
      '<option value="1t">1 Rataan (t · σ tak diketahui)</option>' +
      '<option value="2z">2 Rataan (Z · σ₁, σ₂ diketahui)</option>' +
      '<option value="2t-pooled">2 Rataan (t-pooled · σ₁ = σ₂)</option>' +
      '<option value="1p">1 Proporsi (Z · sampel besar)</option>' +
      '<option value="1p-exact">1 Proporsi (Binomial eksak · sampel kecil)</option>' +
      '<option value="2p">2 Proporsi (Z-pooled)</option>' +
      '<option value="var">1 Variansi (χ²)</option>' +
      '<option value="varRatio">Rasio 2 Variansi (F)</option></select></div>' +
      '<div><label>Hipotesis alternatif H₁</label><select id="tl">' +
      '<option value="right">Ekor kanan (&gt;)</option><option value="left">Ekor kiri (&lt;)</option><option value="two">Dua arah (≠)</option></select></div>' +
      fld('al', 'Signifikansi α', 0.05) + '</div><div id="hf"></div><button class="btn">Uji Hipotesis</button><div class="out"></div>',
    renderFields(root) {
      const m = $(root, '#ht').value, box = $(root, '#hf');
      if (m === '1z') {
        box.innerHTML = '<div class="row">' + fld('xb', 'x̄ sampel', 71.8) + fld('m0', 'μ₀ (H₀)', 70) + fld('sd', 'σ populasi', 8.9) + fld('n', 'n', 100, 'number') + '</div>';
      } else if (m === '1t') {
        box.innerHTML = '<div class="row">' + fld('xb', 'x̄ sampel', 33.1) + fld('m0', 'μ₀ (H₀)', 35) + fld('sd', 's sampel', 4.3) + fld('n', 'n', 20, 'number') + '</div>';
        $(root, '#tl').value = 'left';
      } else if (m === '2z' || m === '2t-pooled') {
        box.innerHTML = '<div class="row">' + fld('x1', 'x̄₁', 4.5) + fld('s1', m === '2z' ? 'σ₁' : 's₁', 0.3) + fld('n1', 'n₁', 60, 'number') + '</div>' +
          '<div class="row">' + fld('x2', 'x̄₂', 4.3) + fld('s2', m === '2z' ? 'σ₂' : 's₂', 0.4) + fld('n2', 'n₂', 90, 'number') + fld('d0', 'Selisih d₀ (H₀)', 0.15) + '</div>';
      } else if (m === '1p' || m === '1p-exact') {
        box.innerHTML = '<div class="row">' + fld('x', 'Sukses x', m === '1p' ? 70 : 8, 'number') + fld('n', 'n', m === '1p' ? 100 : 15, 'number') + fld('p0', 'p₀ (H₀)', m === '1p' ? 0.6 : 0.7) + '</div>';
        if (m === '1p-exact') { $(root, '#tl').value = 'two'; $(root, '#al').value = 0.10; }
      } else if (m === '2p') {
        box.innerHTML = '<div class="row">' + fld('x1', 'x₁', 120, 'number') + fld('n1', 'n₁', 200, 'number') + fld('x2', 'x₂', 240, 'number') + fld('n2', 'n₂', 500, 'number') + '</div>';
      } else if (m === 'var') {
        box.innerHTML = '<div class="row">' + fld('sd', 'Simp. baku sampel s', 1.2) + fld('s0', 'σ₀ (H₀)', 0.9) + fld('n', 'n', 10, 'number') + '</div>';
      } else {
        box.innerHTML = '<div class="row">' + fld('s1', 's₁', 4) + fld('n1', 'n₁', 12, 'number') + fld('s2', 's₂', 5) + fld('n2', 'n₂', 10, 'number') + '</div>';
        $(root, '#tl').value = 'two'; $(root, '#al').value = 0.10;
      }
      box.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    },
    run(root) {
      const m = $(root, '#ht').value, tail = $(root, '#tl').value, alpha = +$(root, '#al').value;
      let r, statName = 'z', extra = '';
      if (m === '1z') {
        r = A.hypTestMean('1z', { xbar: +$(root, '#xb').value, mu0: +$(root, '#m0').value, sigma: +$(root, '#sd').value, n: +$(root, '#n').value, alpha, tail });
      } else if (m === '1t') {
        statName = 't';
        r = A.hypTestMean('1t', { xbar: +$(root, '#xb').value, mu0: +$(root, '#m0').value, s: +$(root, '#sd').value, n: +$(root, '#n').value, alpha, tail });
        extra = 'df = ' + r.df + ', ';
      } else if (m === '2z' || m === '2t-pooled') {
        statName = m === '2z' ? 'z' : 't';
        r = A.hypTestMean(m, { x1: +$(root, '#x1').value, s1: +$(root, '#s1').value, n1: +$(root, '#n1').value, x2: +$(root, '#x2').value, s2: +$(root, '#s2').value, n2: +$(root, '#n2').value, d0: +$(root, '#d0').value, alpha, tail });
        if (r.df) extra = 'df = ' + r.df + ', s_p = ' + f(r.sp, 4) + ', ';
      } else if (m === '1p' || m === '1p-exact') {
        statName = m === '1p' ? 'z' : 'X (binomial)';
        r = A.hypTestProp({ x: +$(root, '#x').value, n: +$(root, '#n').value, p0: +$(root, '#p0').value, alpha, tail, exact: m === '1p-exact' });
        extra = 'p̂ = ' + f(r.pHat, 4) + ', ';
      } else if (m === '2p') {
        r = A.hypTestProp({ x1: +$(root, '#x1').value, n1: +$(root, '#n1').value, x2: +$(root, '#x2').value, n2: +$(root, '#n2').value, alpha, tail });
        extra = 'p̂₁ = ' + f(r.p1, 4) + ', p̂₂ = ' + f(r.p2, 4) + ', p̂_pool = ' + f(r.pPool, 4) + ', ';
      } else if (m === 'var') {
        statName = 'χ²';
        r = A.hypTestVar({ s: +$(root, '#sd').value, sigma0: +$(root, '#s0').value, n: +$(root, '#n').value, alpha, tail });
        extra = 'df = ' + r.df + ', ';
      } else {
        statName = 'f';
        r = A.hypTestVarRatio({ s1: +$(root, '#s1').value, n1: +$(root, '#n1').value, s2: +$(root, '#s2').value, n2: +$(root, '#n2').value, alpha, tail });
        extra = 'df₁ = ' + r.df1 + ', df₂ = ' + r.df2 + ', ';
      }
      const critStr = tail === 'two' ? (statName + ' < ' + f(r.critLow, 4) + ' atau ' + statName + ' > ' + f(r.critHigh, 4))
        : tail === 'left' ? (statName + ' < ' + f(r.critLow, 4)) : (statName + ' > ' + f(r.critHigh, 4));
      const boxCls = r.reject ? 'bad' : 'ok';
      const verdict = r.reject ? 'TOLAK H₀' : 'GAGAL TOLAK H₀';
      $(root, '.out').innerHTML =
        '<div class="box ' + boxCls + '"><span class="t">' + verdict + '</span>' +
        'Statistik uji ' + statName + ' = <b>' + f(r.stat, 4) + '</b> · P-value = <b>' + f(r.pValue, 5) + '</b> ' + (r.pValue < alpha ? '<' : '≥') + ' α = ' + alpha + '</div>' +
        '<div class="formula">' + extra + (r.se ? 'SE = ' + f(r.se, 5) + '\n' : '') +
        'Statistik uji ' + statName + ' = ' + f(r.stat, 5) + '\n' +
        (r.critLow !== null || r.critHigh !== null ? 'Daerah kritis (α=' + alpha + '): ' + critStr + '\n' : '') +
        'P-value = ' + f(r.pValue, 6) + '  →  ' + verdict + '</div>';
    },
    after(root) {
      T.hyptest.renderFields(root);
      $(root, '#ht').onchange = () => { T.hyptest.renderFields(root); T.hyptest.run(root); };
    }
  };

  /* ---------- 6. Uji Chi-Kuadrat (GOF & Tabel Kontingensi) ---------- */
  T.chi2 = {
    title: 'Kalkulator Uji Chi-Kuadrat (Goodness-of-Fit & Tabel Kontingensi)',
    html: () => '<div class="row"><div><label>Jenis uji Chi-Kuadrat</label><select id="xm">' +
      '<option value="cont">Tabel Kontingensi (Independensi · Homogenitas · Multi-Proporsi)</option>' +
      '<option value="gof">Goodness-of-Fit (Kecocokan Distribusi)</option></select></div>' +
      fld('al', 'Signifikansi α', 0.05) + '</div><div id="xf"></div><button class="btn">Hitung χ²</button><div class="out"></div>',
    renderFields(root) {
      const m = $(root, '#xm').value, box = $(root, '#xf');
      if (m === 'cont') {
        box.innerHTML = '<label>Matriks frekuensi observasi (1 baris = 1 kategori baris; contoh UAS 2020/2021 ITB/UI/UGM)</label>' +
          '<textarea id="mx">52 31 37\n148 119 113</textarea>';
      } else {
        box.innerHTML = '<div class="row">' + fld('ob', 'Frekuensi observasi Oᵢ (contoh nilai A–E)', '14 18 32 20 16') +
          fld('ex', 'Frekuensi ekspektasi Eᵢ (kosong = uniform)', '') + '</div>';
      }
      box.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    },
    run(root) {
      const m = $(root, '#xm').value, alpha = +$(root, '#al').value;
      if (m === 'gof') {
        const obs = nums($(root, '#ob').value), expRaw = $(root, '#ex').value.trim();
        const exp = expRaw ? nums(expRaw) : null;
        if (obs.length < 2) { $(root, '.out').innerHTML = '<div class="box bad">Masukkan minimal 2 sel observasi.</div>'; return; }
        const r = A.chi2GOF(obs, exp, alpha);
        let tb = '<table><tr><th>Sel</th>' + obs.map((_, i) => '<th>#' + (i + 1) + '</th>').join('') + '<th>Total</th></tr>' +
          '<tr><td>Oᵢ</td>' + r.obs.map(v => '<td>' + v + '</td>').join('') + '<td>' + r.total + '</td></tr>' +
          '<tr><td>Eᵢ</td>' + r.exp.map(v => '<td>' + f(v, 2) + '</td>').join('') + '<td>' + f(r.exp.reduce((a, b) => a + b, 0), 2) + '</td></tr>' +
          '<tr><td>(O−E)²/E</td>' + r.terms.map(v => '<td>' + f(v, 3) + '</td>').join('') + '<td><b>' + f(r.chi2, 4) + '</b></td></tr></table>';
        const verdict = r.reject ? 'TOLAK H₀ (distribusi tidak sesuai ekspektasi)' : 'GAGAL TOLAK H₀ (sesuai ekspektasi)';
        $(root, '.out').innerHTML = tb +
          '<div class="box ' + (r.reject ? 'bad' : 'ok') + '"><span class="t">' + verdict + '</span>' +
          'χ² = <b>' + f(r.chi2, 4) + '</b> · df = ' + r.df + ' · χ²<sub>' + alpha + '</sub> = ' + f(r.crit, 4) + ' · P-value = ' + f(r.pValue, 5) + '</div>';
      } else {
        const mat = $(root, '#mx').value.trim().split('\n').map(l => nums(l)).filter(r => r.length);
        if (mat.length < 2 || mat[0].length < 2) { $(root, '.out').innerHTML = '<div class="box bad">Tabel kontingensi minimal 2×2.</div>'; return; }
        const r = A.chi2Contingency(mat, alpha);
        let tb = '<table><tr><th>Baris \\ Kolom</th>' + r.colTotals.map((_, j) => '<th>K' + (j + 1) + '</th>').join('') + '<th>Total</th></tr>';
        r.obs.forEach((row, i) => {
          tb += '<tr><td>B' + (i + 1) + '</td>' + row.map((v, j) => '<td>' + v + ' <small style="color:var(--muted)">(' + f(r.expected[i][j], 2) + ')</small></td>').join('') + '<td><b>' + r.rowTotals[i] + '</b></td></tr>';
        });
        tb += '<tr><td><b>Total</b></td>' + r.colTotals.map(v => '<td><b>' + v + '</b></td>').join('') + '<td><b>' + r.total + '</b></td></tr></table>';
        const verdict = r.reject ? 'TOLAK H₀ (ada keterkaitan / proporsi berbeda)' : 'GAGAL TOLAK H₀ (saling bebas / homogen)';
        $(root, '.out').innerHTML = tb +
          '<p style="color:var(--muted);font-size:.86rem">Angka dalam kurung adalah frekuensi ekspektasi Eᵢⱼ = (Total baris × Total kolom) / N.</p>' +
          '<div class="box ' + (r.reject ? 'bad' : 'ok') + '"><span class="t">' + verdict + '</span>' +
          'χ² = <b>' + f(r.chi2, 4) + '</b> · df = (' + r.obs.length + '−1)(' + r.colTotals.length + '−1) = ' + r.df + ' · χ²<sub>' + alpha + '</sub> = ' + f(r.crit, 4) + ' · P-value = ' + f(r.pValue, 5) + '</div>';
      }
    },
    after(root) {
      T.chi2.renderFields(root);
      $(root, '#xm').onchange = () => { T.chi2.renderFields(root); T.chi2.run(root); };
    }
  };

  /* ---------- 7. Regresi Linier Sederhana & Korelasi (+ SVG Scatter) ---------- */
  T.regresi = {
    title: 'Kalkulator Regresi Linier Sederhana & Korelasi (+ Grafik Scatter)',
    html: () => '<div class="row"><div><label>Mode input</label><select id="rm">' +
      '<option value="raw">Pasangan data (x, y) + grafik scatter</option>' +
      '<option value="summary">Ringkasan statistik (n, x̄, ȳ, Σx², Σxy)</option></select></div>' +
      fld('xp', 'Prediksi untuk x₀', 50) + '</div><div id="rf"></div><button class="btn">Hitung Regresi</button><div class="out"></div>',
    renderFields(root) {
      const m = $(root, '#rm').value, box = $(root, '#rf');
      if (m === 'raw') {
        box.innerHTML = '<label>Data (1 baris = x y; contoh lama belajar vs nilai)</label>' +
          '<textarea id="xy">10 45\n20 52\n30 61\n40 68\n50 74\n60 85</textarea>';
      } else {
        box.innerHTML = '<div class="row">' + fld('n', 'n', 12, 'number') + fld('xb', 'x̄', 34.9) + fld('yb', 'ȳ', 55.9) + '</div>' +
          '<div class="row">' + fld('sx2', 'Σxᵢ²', 15917) + fld('sxy', 'Σxᵢyᵢ', 23537) + '</div>';
      }
      box.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    },
    run(root) {
      const m = $(root, '#rm').value, xp = +$(root, '#xp').value;
      if (m === 'raw') {
        const rows = $(root, '#xy').value.trim().split('\n').map(l => nums(l)).filter(r => r.length >= 2);
        if (rows.length < 2) { $(root, '.out').innerHTML = '<div class="box bad">Masukkan minimal 2 pasangan data (x y).</div>'; return; }
        const xs = rows.map(r => r[0]), ys = rows.map(r => r[1]);
        const r = A.linearRegression(xs, ys);
        const sign = r.b1 >= 0 ? ' + ' : ' − ';
        const svg = drawScatterSVG(xs, ys, r);
        let tb = '<table><tr><th>xᵢ</th><th>yᵢ</th><th>ŷᵢ</th><th>Residual eᵢ = yᵢ−ŷᵢ</th></tr>' +
          xs.map((x, i) => '<tr><td>' + x + '</td><td>' + ys[i] + '</td><td>' + f(r.yhat[i], 3) + '</td><td>' + f(r.residuals[i], 3) + '</td></tr>').join('') + '</table>';
        $(root, '.out').innerHTML =
          '<p><span class="pill">ŷ = ' + f(r.b0, 4) + sign + f(Math.abs(r.b1), 4) + 'x</span> ' +
          '<span class="pill good">R² = ' + f(r.R2, 4) + ' (' + (r.R2 * 100).toFixed(1) + '%)</span> ' +
          '<span class="pill">r = ' + f(r.r, 4) + '</span></p>' + svg +
          '<div class="formula">x̄ = ' + f(r.xbar, 4) + ',   ȳ = ' + f(r.ybar, 4) + '\nS_xx = ' + f(r.Sxx, 4) + ',   S_xy = ' + f(r.Sxy, 4) + ',   S_yy = ' + f(r.Syy, 4) + '\nSSE = ' + f(r.SSE, 4) + ',   SSR = ' + f(r.SSR, 4) + ',   SST = ' + f(r.SST, 4) + '\nPrediksi pada x₀ = ' + xp + '  →  ŷ(' + xp + ') = ' + f(r.predict(xp), 4) + '</div>' + tb;
      } else {
        const r = A.linearRegressionFromSummary(+$(root, '#n').value, +$(root, '#xb').value, +$(root, '#yb').value, +$(root, '#sx2').value, +$(root, '#sxy').value);
        const sign = r.b1 >= 0 ? ' + ' : ' − ';
        $(root, '.out').innerHTML =
          '<p><span class="pill">ŷ = ' + f(r.b0, 2) + sign + f(Math.abs(r.b1), 2) + 'x</span> ' +
          '<span class="pill good">ŷ(' + xp + ') = ' + f(r.predict(xp), 2) + '</span></p>' +
          '<div class="formula">S_xx = Σx² − n·x̄² = ' + f(r.Sxx, 4) + '\nS_xy = Σxy − n·x̄·ȳ = ' + f(r.Sxy, 4) + '\nb₁ = S_xy / S_xx = ' + f(r.b1, 5) + '\nb₀ = ȳ − b₁·x̄ = ' + f(r.b0, 5) + '\nGaris regresi: ŷ = ' + f(r.b0, 4) + sign + f(Math.abs(r.b1), 4) + 'x\nPrediksi x₀ = ' + xp + '  →  ŷ = ' + f(r.predict(xp), 4) + '</div>';
      }
    },
    after(root) {
      T.regresi.renderFields(root);
      $(root, '#rm').onchange = () => { T.regresi.renderFields(root); T.regresi.run(root); };
    }
  };

  function drawScatterSVG(xs, ys, r) {
    const W = 540, H = 220, padL = 44, padR = 20, padT = 16, padB = 30;
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys, ...r.yhat), maxY = Math.max(...ys, ...r.yhat);
    const spanX = Math.max(1e-6, maxX - minX), spanY = Math.max(1e-6, maxY - minY);
    const x0 = minX - 0.1 * spanX, x1 = maxX + 0.1 * spanX;
    const y0 = minY - 0.12 * spanY, y1 = maxY + 0.12 * spanY;
    const X = v => padL + ((v - x0) / (x1 - x0)) * (W - padL - padR);
    const Y = v => H - padB - ((v - y0) / (y1 - y0)) * (H - padT - padB);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Scatter plot dan garis regresi">' +
      '<line class="ax" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + (H - padB) + '" y2="' + (H - padB) + '"/>' +
      '<line class="ax" x1="' + padL + '" x2="' + padL + '" y1="' + padT + '" y2="' + (H - padB) + '"/>';
    // residual lines
    xs.forEach((x, i) => {
      s += '<line class="ln2" x1="' + X(x).toFixed(1) + '" x2="' + X(x).toFixed(1) + '" y1="' + Y(ys[i]).toFixed(1) + '" y2="' + Y(r.yhat[i]).toFixed(1) + '"/>';
    });
    // fitted line
    s += '<line class="ln" x1="' + X(x0).toFixed(1) + '" y1="' + Y(r.predict(x0)).toFixed(1) + '" x2="' + X(x1).toFixed(1) + '" y2="' + Y(r.predict(x1)).toFixed(1) + '"/>';
    // points
    xs.forEach((x, i) => {
      s += '<circle class="dot" cx="' + X(x).toFixed(1) + '" cy="' + Y(ys[i]).toFixed(1) + '" r="4.2"/>';
    });
    // ticks
    for (let k = 0; k <= 4; k++) {
      const xv = x0 + (k / 4) * (x1 - x0), yv = y0 + (k / 4) * (y1 - y0);
      s += '<text x="' + X(xv).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + f(xv, 1) + '</text>';
      s += '<text x="' + (padL - 6) + '" y="' + (Y(yv) + 4).toFixed(1) + '" text-anchor="end">' + f(yv, 1) + '</text>';
    }
    return s + '</svg>';
  }

  /* ---------- Pemasangan ---------- */
  document.querySelectorAll('.tool[data-tool]').forEach(root => {
    const t = T[root.dataset.tool];
    if (!t) return;
    root.innerHTML = '<div class="tt">' + t.title + '</div>' + t.html();
    root.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    root.querySelectorAll('.btn').forEach(b => b.addEventListener('click', () => t.run(root)));
    root.querySelectorAll('input,select,textarea').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && i.tagName !== 'TEXTAREA') t.run(root); }));
    if (t.after) t.after(root);
    t.run(root);
  });
})();
