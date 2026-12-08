/* Pustaka matematika statistika murni (tanpa dependensi eksternal).
   Bekerja di browser (window.PROBAlgos) dan Node (module.exports). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PROBAlgos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- Fungsi khusus: logGamma, Incomplete Gamma, Incomplete Beta ---------- */
  const LANCZOS_P = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7
  ];

  function logGamma(z) {
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = LANCZOS_P[0];
    for (let i = 1; i < LANCZOS_P.length; i++) x += LANCZOS_P[i] / (z + i);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function gammaSeries(a, x) {
    const gln = logGamma(a);
    if (x <= 0) return 0;
    let ap = a, sum = 1 / a, del = sum;
    for (let n = 1; n <= 300; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-14) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - gln);
  }

  function gammaCF(a, x) {
    const gln = logGamma(a);
    const FPMIN = 1e-300;
    let b = x + 1 - a;
    let c = 1 / FPMIN;
    let d = 1 / b;
    let h = d;
    for (let i = 1; i <= 300; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b;
      if (Math.abs(d) < FPMIN) d = FPMIN;
      c = b + an / c;
      if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-14) break;
    }
    return Math.exp(-x + a * Math.log(x) - gln) * h;
  }

  function gammaP(a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) return gammaSeries(a, x);
    return 1 - gammaCF(a, x);
  }

  function betacf(a, b, x) {
    const FPMIN = 1e-300;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1;
    let d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 300; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-14) break;
    }
    return h;
  }

  function betainc(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }

  /* ---------- Distribusi Normal, t, Chi-Kuadrat, F, Binomial ---------- */
  function normalPDF(z) {
    return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  }

  function normalCDF(z) {
    if (!isFinite(z)) return z > 0 ? 1 : 0;
    if (z === 0) return 0.5;
    const g = gammaP(0.5, 0.5 * z * z);
    return z > 0 ? 0.5 * (1 + g) : 0.5 * (1 - g);
  }

  // Acklam's approximation + 1 langkah Newton-Raphson
  function normalInv(p) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    if (p === 0.5) return 0;
    const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239];
    const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
    const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
    const plow = 0.02425, phigh = 1 - plow;
    let q, r, x;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
          ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    } else if (p <= phigh) {
      q = p - 0.5; r = q * q;
      x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
          (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
           ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    const err = normalCDF(x) - p;
    return x - err / normalPDF(x);
  }

  function tCDF(t, df) {
    if (!isFinite(t)) return t > 0 ? 1 : 0;
    if (t === 0) return 0.5;
    const x = df / (df + t * t);
    const ib = 0.5 * betainc(x, df / 2, 0.5);
    return t > 0 ? 1 - ib : ib;
  }

  function tInv(p, df) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    if (p === 0.5) return 0;
    if (p < 0.5) return -tInv(1 - p, df);
    let lo = 0, hi = 1;
    while (tCDF(hi, df) < p) hi *= 2;
    for (let i = 0; i < 80; i++) {
      const mid = 0.5 * (lo + hi);
      if (tCDF(mid, df) < p) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function chi2CDF(x, df) {
    if (x <= 0) return 0;
    if (!isFinite(x)) return 1;
    return gammaP(df / 2, x / 2);
  }

  function chi2Inv(p, df) {
    if (p <= 0) return 0;
    if (p >= 1) return Infinity;
    let lo = 0, hi = Math.max(1, df);
    while (chi2CDF(hi, df) < p) hi *= 2;
    for (let i = 0; i < 80; i++) {
      const mid = 0.5 * (lo + hi);
      if (chi2CDF(mid, df) < p) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function fCDF(x, d1, d2) {
    if (x <= 0) return 0;
    if (!isFinite(x)) return 1;
    const z = (d1 * x) / (d1 * x + d2);
    return betainc(z, d1 / 2, d2 / 2);
  }

  function fInv(p, d1, d2) {
    if (p <= 0) return 0;
    if (p >= 1) return Infinity;
    let lo = 0, hi = 1;
    while (fCDF(hi, d1, d2) < p) hi *= 2;
    for (let i = 0; i < 80; i++) {
      const mid = 0.5 * (lo + hi);
      if (fCDF(mid, d1, d2) < p) lo = mid; else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function binomPMF(k, n, p) {
    if (k < 0 || k > n) return 0;
    if (p === 0) return k === 0 ? 1 : 0;
    if (p === 1) return k === n ? 1 : 0;
    const lc = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
    return Math.exp(lc + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function binomCDF(k, n, p) {
    let s = 0;
    for (let i = 0; i <= Math.floor(k); i++) s += binomPMF(i, n, p);
    return Math.min(1, s);
  }

  /* ---------- Statistik deskriptif sampel ---------- */
  function sampleStats(arr) {
    const n = arr.length;
    const sum = arr.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const sumSq = arr.reduce((a, b) => a + b * b, 0);
    const ss = arr.reduce((a, b) => a + (b - mean) * (b - mean), 0);
    const variance = n > 1 ? ss / (n - 1) : 0;
    return { n, sum, sumSq, mean, variance, sd: Math.sqrt(variance) };
  }

  /* ---------- Bab 8: Distribusi Sampel ---------- */
  function sampleMeanProb(mu, sigma, n, a, b) {
    const se = sigma / Math.sqrt(n);
    const hasA = a !== null && a !== undefined && a !== '' && isFinite(Number(a));
    const hasB = b !== null && b !== undefined && b !== '' && isFinite(Number(b));
    const zLow = hasA ? (Number(a) - mu) / se : -Infinity;
    const zHigh = hasB ? (Number(b) - mu) / se : Infinity;
    const prob = normalCDF(zHigh) - normalCDF(zLow);
    return { mu, sigma, n, se, zLow, zHigh, prob };
  }

  function diffMeanProb(mu1, s1, n1, mu2, s2, n2, a, b) {
    const mean = mu1 - mu2;
    const se = Math.sqrt((s1 * s1) / n1 + (s2 * s2) / n2);
    const hasA = a !== null && a !== undefined && a !== '' && isFinite(Number(a));
    const hasB = b !== null && b !== undefined && b !== '' && isFinite(Number(b));
    const zLow = hasA ? (Number(a) - mean) / se : -Infinity;
    const zHigh = hasB ? (Number(b) - mean) / se : Infinity;
    const prob = normalCDF(zHigh) - normalCDF(zLow);
    return { mean, se, zLow, zHigh, prob };
  }

  /* ---------- Bab 9: Estimasi Parameter & Selang Kepercayaan ---------- */
  function ciMeanZ(xbar, sigma, n, conf) {
    const alpha = 1 - conf;
    const z = normalInv(1 - alpha / 2);
    const se = sigma / Math.sqrt(n);
    const me = z * se;
    return { xbar, se, z, me, lower: xbar - me, upper: xbar + me, conf };
  }

  function ciMeanT(xbar, s, n, conf) {
    const df = n - 1;
    const alpha = 1 - conf;
    const t = tInv(1 - alpha / 2, df);
    const se = s / Math.sqrt(n);
    const me = t * se;
    return { xbar, df, se, t, me, lower: xbar - me, upper: xbar + me, conf };
  }

  function predInterval(xbar, s, n, conf, knownSigma) {
    const alpha = 1 - conf;
    const factor = Math.sqrt(1 + 1 / n);
    const df = knownSigma ? null : n - 1;
    const crit = knownSigma ? normalInv(1 - alpha / 2) : tInv(1 - alpha / 2, df);
    const me = crit * s * factor;
    return { xbar, s, n, df, knownSigma: !!knownSigma, factor, crit, me, lower: xbar - me, upper: xbar + me, conf };
  }

  function sampleSizeMean(sigma, e, conf) {
    const z = normalInv(1 - (1 - conf) / 2);
    const exact = Math.pow((z * sigma) / e, 2);
    return { n: Math.ceil(exact), exact, z, sigma, e, conf };
  }

  function ciDiffMean(x1, s1, n1, x2, s2, n2, conf, mode) {
    const m = mode || 'z';
    const diff = x1 - x2;
    const alpha = 1 - conf;
    let se, crit, df = null, sp = null, dfExact = null;
    if (m === 'z') {
      se = Math.sqrt((s1 * s1) / n1 + (s2 * s2) / n2);
      crit = normalInv(1 - alpha / 2);
    } else if (m === 'pooled') {
      df = n1 + n2 - 2;
      const sp2 = ((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / df;
      sp = Math.sqrt(sp2);
      se = sp * Math.sqrt(1 / n1 + 1 / n2);
      crit = tInv(1 - alpha / 2, df);
    } else {
      const v1 = (s1 * s1) / n1, v2 = (s2 * s2) / n2;
      se = Math.sqrt(v1 + v2);
      dfExact = Math.pow(v1 + v2, 2) / ((v1 * v1) / (n1 - 1) + (v2 * v2) / (n2 - 1));
      df = Math.round(dfExact);
      crit = tInv(1 - alpha / 2, df);
    }
    const me = crit * se;
    return { diff, se, crit, df, dfExact, sp, me, lower: diff - me, upper: diff + me, mode: m, conf };
  }

  function ciProp(x, n, conf) {
    const pHat = x / n;
    const z = normalInv(1 - (1 - conf) / 2);
    const se = Math.sqrt((pHat * (1 - pHat)) / n);
    const me = z * se;
    return { pHat, se, z, me, lower: pHat - me, upper: pHat + me, conf };
  }

  function ciDiffProp(x1, n1, x2, n2, conf) {
    const p1 = x1 / n1, p2 = x2 / n2, diff = p1 - p2;
    const z = normalInv(1 - (1 - conf) / 2);
    const se = Math.sqrt((p1 * (1 - p1)) / n1 + (p2 * (1 - p2)) / n2);
    const me = z * se;
    return { p1, p2, diff, se, z, me, lower: diff - me, upper: diff + me, conf };
  }

  function sampleSizeProp(pHat, e, conf) {
    const p = (pHat === null || pHat === undefined || pHat === '' || isNaN(Number(pHat))) ? 0.5 : Number(pHat);
    const z = normalInv(1 - (1 - conf) / 2);
    const exact = (z * z * p * (1 - p)) / (e * e);
    return { n: Math.ceil(exact), exact, z, p, e, conf };
  }

  function ciVar(s, n, conf) {
    const df = n - 1;
    const alpha = 1 - conf;
    const chi2Right = chi2Inv(1 - alpha / 2, df); // χ²_{α/2}
    const chi2Left = chi2Inv(alpha / 2, df);      // χ²_{1-α/2}
    const lowerVar = (df * s * s) / chi2Right;
    const upperVar = (df * s * s) / chi2Left;
    return {
      s2: s * s, df, chi2Left, chi2Right,
      lowerVar, upperVar,
      lowerSD: Math.sqrt(lowerVar), upperSD: Math.sqrt(upperVar), conf
    };
  }

  function ciVarRatio(s1, n1, s2, n2, conf) {
    const df1 = n1 - 1, df2 = n2 - 1;
    const alpha = 1 - conf;
    const ratio = (s1 * s1) / (s2 * s2);
    const fUpper1 = fInv(1 - alpha / 2, df1, df2); // f_{α/2}(v1, v2)
    const fUpper2 = fInv(1 - alpha / 2, df2, df1); // f_{α/2}(v2, v1)
    const lowerVar = ratio / fUpper1;
    const upperVar = ratio * fUpper2;
    return {
      ratio, df1, df2, fUpper1, fUpper2,
      lowerVar, upperVar,
      lowerSD: Math.sqrt(lowerVar), upperSD: Math.sqrt(upperVar), conf
    };
  }

  /* ---------- Bab 10: Error Tipe I/II & Uji Hipotesis ---------- */
  function type12Mean(mu0, mu1, sigma, n, low, high, tail) {
    const t = tail || 'two';
    const se = sigma / Math.sqrt(n);
    let z0L = null, z0H = null, z1L = null, z1H = null, alpha, beta;
    if (t === 'two') {
      z0L = (low - mu0) / se; z0H = (high - mu0) / se;
      alpha = normalCDF(z0L) + (1 - normalCDF(z0H));
      z1L = (low - mu1) / se; z1H = (high - mu1) / se;
      beta = Math.max(0, normalCDF(z1H) - normalCDF(z1L));
    } else if (t === 'left') {
      z0L = (low - mu0) / se;
      alpha = normalCDF(z0L);
      z1L = (low - mu1) / se;
      beta = 1 - normalCDF(z1L);
    } else {
      z0H = (high - mu0) / se;
      alpha = 1 - normalCDF(z0H);
      z1H = (high - mu1) / se;
      beta = normalCDF(z1H);
    }
    return { se, alpha, beta, power: 1 - beta, z0L, z0H, z1L, z1H, tail: t };
  }

  function tailDecision(stat, dist, df, alpha, tail) {
    const cdf = dist === 'z' ? normalCDF : (x => tCDF(x, df));
    const inv = dist === 'z' ? normalInv : (p => tInv(p, df));
    let critLow = null, critHigh = null, pValue, reject;
    if (tail === 'left') {
      critLow = inv(alpha);
      pValue = cdf(stat);
      reject = stat < critLow;
    } else if (tail === 'right') {
      critHigh = inv(1 - alpha);
      pValue = 1 - cdf(stat);
      reject = stat > critHigh;
    } else {
      critLow = inv(alpha / 2);
      critHigh = inv(1 - alpha / 2);
      pValue = 2 * Math.min(cdf(stat), 1 - cdf(stat));
      reject = stat < critLow || stat > critHigh;
    }
    return { critLow, critHigh, pValue, reject };
  }

  function hypTestMean(type, p) {
    const alpha = p.alpha ?? 0.05;
    const tail = p.tail || 'two';
    const d0 = p.d0 ?? 0;
    let stat, se, df = null, sp = null, dist = 'z';
    if (type === '1z') {
      se = p.sigma / Math.sqrt(p.n);
      stat = (p.xbar - p.mu0) / se;
    } else if (type === '1t') {
      dist = 't'; df = p.n - 1;
      se = p.s / Math.sqrt(p.n);
      stat = (p.xbar - p.mu0) / se;
    } else if (type === '2z') {
      se = Math.sqrt((p.s1 * p.s1) / p.n1 + (p.s2 * p.s2) / p.n2);
      stat = ((p.x1 - p.x2) - d0) / se;
    } else if (type === '2t-pooled') {
      dist = 't'; df = p.n1 + p.n2 - 2;
      const sp2 = ((p.n1 - 1) * p.s1 * p.s1 + (p.n2 - 1) * p.s2 * p.s2) / df;
      sp = Math.sqrt(sp2);
      se = sp * Math.sqrt(1 / p.n1 + 1 / p.n2);
      stat = ((p.x1 - p.x2) - d0) / se;
    } else {
      dist = 't';
      const v1 = (p.s1 * p.s1) / p.n1, v2 = (p.s2 * p.s2) / p.n2;
      se = Math.sqrt(v1 + v2);
      df = Math.round(Math.pow(v1 + v2, 2) / ((v1 * v1) / (p.n1 - 1) + (v2 * v2) / (p.n2 - 1)));
      stat = ((p.x1 - p.x2) - d0) / se;
    }
    const dec = tailDecision(stat, dist, df, alpha, tail);
    return Object.assign({ type, dist, stat, se, df, sp, alpha, tail }, dec);
  }

  function hypTestProp(p) {
    const alpha = p.alpha ?? 0.05;
    const tail = p.tail || 'two';
    if (p.n2 !== undefined && p.n2 !== null) {
      const p1 = p.x1 / p.n1, p2 = p.x2 / p.n2;
      const pPool = (p.x1 + p.x2) / (p.n1 + p.n2);
      const se = Math.sqrt(pPool * (1 - pPool) * (1 / p.n1 + 1 / p.n2));
      const stat = (p1 - p2) / se;
      const dec = tailDecision(stat, 'z', null, alpha, tail);
      return Object.assign({ mode: '2p', p1, p2, pPool, se, stat, alpha, tail }, dec);
    }
    const pHat = p.x / p.n;
    if (p.exact) {
      let pValue;
      if (tail === 'left') pValue = binomCDF(p.x, p.n, p.p0);
      else if (tail === 'right') pValue = 1 - binomCDF(p.x - 1, p.n, p.p0);
      else {
        const expMean = p.n * p.p0;
        pValue = p.x <= expMean ? Math.min(1, 2 * binomCDF(p.x, p.n, p.p0)) : Math.min(1, 2 * (1 - binomCDF(p.x - 1, p.n, p.p0)));
      }
      return { mode: '1p-exact', pHat, stat: p.x, pValue, reject: pValue < alpha, critLow: null, critHigh: null, alpha, tail };
    }
    const se = Math.sqrt((p.p0 * (1 - p.p0)) / p.n);
    const stat = (pHat - p.p0) / se;
    const dec = tailDecision(stat, 'z', null, alpha, tail);
    return Object.assign({ mode: '1p', pHat, se, stat, alpha, tail }, dec);
  }

  function hypTestVar(p) {
    const alpha = p.alpha ?? 0.05;
    const tail = p.tail || 'two';
    const df = p.n - 1;
    const stat = (df * p.s * p.s) / (p.sigma0 * p.sigma0);
    let critLow = null, critHigh = null, pValue, reject;
    if (tail === 'left') {
      critLow = chi2Inv(alpha, df);
      pValue = chi2CDF(stat, df);
      reject = stat < critLow;
    } else if (tail === 'right') {
      critHigh = chi2Inv(1 - alpha, df);
      pValue = 1 - chi2CDF(stat, df);
      reject = stat > critHigh;
    } else {
      critLow = chi2Inv(alpha / 2, df);
      critHigh = chi2Inv(1 - alpha / 2, df);
      pValue = 2 * Math.min(chi2CDF(stat, df), 1 - chi2CDF(stat, df));
      reject = stat < critLow || stat > critHigh;
    }
    return { stat, df, critLow, critHigh, pValue, reject, alpha, tail };
  }

  function hypTestVarRatio(p) {
    const alpha = p.alpha ?? 0.05;
    const tail = p.tail || 'two';
    const df1 = p.n1 - 1, df2 = p.n2 - 1;
    const stat = (p.s1 * p.s1) / (p.s2 * p.s2);
    let critLow = null, critHigh = null, pValue, reject;
    if (tail === 'left') {
      critLow = fInv(alpha, df1, df2);
      pValue = fCDF(stat, df1, df2);
      reject = stat < critLow;
    } else if (tail === 'right') {
      critHigh = fInv(1 - alpha, df1, df2);
      pValue = 1 - fCDF(stat, df1, df2);
      reject = stat > critHigh;
    } else {
      critLow = fInv(alpha / 2, df1, df2);
      critHigh = fInv(1 - alpha / 2, df1, df2);
      pValue = 2 * Math.min(fCDF(stat, df1, df2), 1 - fCDF(stat, df1, df2));
      reject = stat < critLow || stat > critHigh;
    }
    return { stat, df1, df2, critLow, critHigh, pValue, reject, alpha, tail };
  }

  /* ---------- Bab 10 Bag. 3: Uji Chi-Kuadrat ---------- */
  function chi2GOF(obs, exp, alpha, paramsEstimated) {
    const a = alpha ?? 0.05;
    const total = obs.reduce((s, v) => s + v, 0);
    const e = (exp && exp.length === obs.length) ? exp.slice() : obs.map(() => total / obs.length);
    const terms = obs.map((o, i) => Math.pow(o - e[i], 2) / e[i]);
    const chi2 = terms.reduce((s, v) => s + v, 0);
    const df = obs.length - 1 - (paramsEstimated || 0);
    const crit = chi2Inv(1 - a, df);
    const pValue = 1 - chi2CDF(chi2, df);
    return { obs: obs.slice(), exp: e, terms, total, chi2, df, crit, pValue, reject: chi2 > crit, alpha: a };
  }

  function chi2Contingency(matrix, alpha) {
    const a = alpha ?? 0.05;
    const r = matrix.length, c = matrix[0].length;
    const rowTotals = matrix.map(row => row.reduce((s, v) => s + v, 0));
    const colTotals = Array.from({ length: c }, (_, j) => matrix.reduce((s, row) => s + row[j], 0));
    const total = rowTotals.reduce((s, v) => s + v, 0);
    const expected = matrix.map((row, i) => row.map((_, j) => (rowTotals[i] * colTotals[j]) / total));
    let chi2 = 0;
    for (let i = 0; i < r; i++) {
      for (let j = 0; j < c; j++) {
        chi2 += Math.pow(matrix[i][j] - expected[i][j], 2) / expected[i][j];
      }
    }
    const df = (r - 1) * (c - 1);
    const crit = chi2Inv(1 - a, df);
    const pValue = 1 - chi2CDF(chi2, df);
    return { obs: matrix, expected, rowTotals, colTotals, total, chi2, df, crit, pValue, reject: chi2 > crit, alpha: a };
  }

  /* ---------- Bab 11: Regresi Linier Sederhana & Korelasi ---------- */
  function linearRegression(xs, ys) {
    const n = xs.length;
    const xbar = xs.reduce((a, b) => a + b, 0) / n;
    const ybar = ys.reduce((a, b) => a + b, 0) / n;
    let Sxx = 0, Syy = 0, Sxy = 0;
    for (let i = 0; i < n; i++) {
      const dx = xs[i] - xbar, dy = ys[i] - ybar;
      Sxx += dx * dx; Syy += dy * dy; Sxy += dx * dy;
    }
    const b1 = Sxy / Sxx;
    const b0 = ybar - b1 * xbar;
    const yhat = xs.map(x => b0 + b1 * x);
    const residuals = ys.map((y, i) => y - yhat[i]);
    const SSE = residuals.reduce((s, e) => s + e * e, 0);
    const SST = Syy;
    const SSR = SST - SSE;
    const R2 = SST > 0 ? 1 - SSE / SST : 1;
    const r = (Sxx > 0 && Syy > 0) ? Sxy / Math.sqrt(Sxx * Syy) : 0;
    const predict = x => b0 + b1 * x;
    return { n, xbar, ybar, Sxx, Syy, Sxy, b0, b1, SSE, SSR, SST, R2, r, yhat, residuals, predict };
  }

  function linearRegressionFromSummary(n, xbar, ybar, sumX2, sumXY, sumY2) {
    const Sxx = sumX2 - n * xbar * xbar;
    const Sxy = sumXY - n * xbar * ybar;
    const b1 = Sxy / Sxx;
    const b0 = ybar - b1 * xbar;
    let Syy = null, r = null, R2 = null, SST = null, SSR = null, SSE = null;
    if (sumY2 !== undefined && sumY2 !== null) {
      Syy = sumY2 - n * ybar * ybar;
      SST = Syy;
      SSR = b1 * Sxy;
      SSE = SST - SSR;
      R2 = SST > 0 ? SSR / SST : 1;
      r = (Sxx > 0 && Syy > 0) ? Sxy / Math.sqrt(Sxx * Syy) : 0;
    }
    const predict = x => b0 + b1 * x;
    return { n, xbar, ybar, Sxx, Sxy, Syy, b0, b1, R2, r, SSE, SSR, SST, predict };
  }

  return {
    logGamma, gammaP, betainc,
    normalPDF, normalCDF, normalInv,
    tCDF, tInv, chi2CDF, chi2Inv, fCDF, fInv,
    binomPMF, binomCDF, sampleStats,
    sampleMeanProb, diffMeanProb,
    ciMeanZ, ciMeanT, predInterval, sampleSizeMean,
    ciDiffMean, ciProp, ciDiffProp, sampleSizeProp,
    ciVar, ciVarRatio,
    type12Mean, hypTestMean, hypTestProp, hypTestVar, hypTestVarRatio,
    chi2GOF, chi2Contingency,
    linearRegression, linearRegressionFromSummary
  };
});
