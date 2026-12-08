# Probstat UAS Belajar

**Buka situs: https://1smam.github.io/probstat-uas-belajar/**

Ringkasan interaktif materi UAS **Probabilitas dan Statistika (IF2120 / IF2220)** dalam bahasa Indonesia: penjelasan Bab 8–11, 7 kalkulator statistika murni (tanpa dependensi eksternal), dan kuis latihan berbasis Bundel Soal UAS 2008–2024. Situs statis (HTML/CSS/JS murni), jalan di browser HP maupun laptop, tanpa instalasi.

## Isi

| Bab | Topik |
|---|---|
| 1 | Distribusi Sampel (Bab 8): CLT, rataan X̄, selisih dua rataan, Chi-Kuadrat S², Student-t &amp; F |
| 2 | Estimasi Parameter (Bab 9): penaksir tak bias &amp; efisien, CI rataan/proporsi/variansi/rasio, PI, tolerance limit, ukuran sampel |
| 3 | Uji Hipotesis &amp; Rataan (Bab 10 Bag. 1): konsep H₀/H₁, Error Tipe I (α), Tipe II (β), Power (1−β), P-value, uji 1 &amp; 2 rataan |
| 4 | Uji Proporsi &amp; Variansi (Bab 10 Bag. 2): Binomial eksak &amp; Z untuk 1/2 proporsi, uji χ² 1 variansi, uji F 2 variansi |
| 5 | Uji Chi-Kuadrat (Bab 10 Bag. 3): Goodness-of-Fit, Independensi, Homogenitas, dan Uji Beberapa Proporsi |
| 6 | Regresi &amp; Korelasi (Bab 11): model linier LSE, 5 sifat LSE, SSE/SSR/SST &amp; R², transformasi nonlinier, korelasi r |

**Lab kalkulator** (`lab.html`): 7 alat interaktif — tabel distribusi Z/t/χ²/F (+ kurva normal SVG), distribusi sampel (X̄, X̄₁−X̄₂, S²), kalkulator selang kepercayaan/PI/ukuran sampel, simulator Error Tipe I/II &amp; Power, uji hipotesis lengkap (rataan, proporsi, variansi), uji Chi-Kuadrat (GOF &amp; tabel kontingensi), serta regresi linier &amp; korelasi (+ scatter plot &amp; garis regresi SVG).

**Latihan &amp; Bundel Soal** (`latihan.html`): 54 soal kuis (9 soal per bab) dengan angka terverifikasi, peta soal UAS per tahun dari Bundel Soal 2008–2024, panduan cepat pemilihan uji statistik, dan cheat sheet rumus + nilai kritis Z/χ². Progres bab dan riwayat salah kuis tersimpan di `localStorage` browser dengan prefiks `probstat:`.

## Slide (PPT)

Folder [`ppt/`](ppt/) berisi satu deck `.pptx` 16:9 per bab:

- [1. Distribusi Sampel (Bab 8)](ppt/01-distribusi-sampel.pptx)
- [2. Estimasi Parameter &amp; Selang Kepercayaan (Bab 9)](ppt/02-estimasi-parameter.pptx)
- [3. Uji Hipotesis: Konsep, Error Tipe I/II &amp; Rataan (Bab 10 Bag. 1)](ppt/03-uji-hipotesis-rataan.pptx)
- [4. Uji Hipotesis Proporsi &amp; Variansi (Bab 10 Bag. 2)](ppt/04-uji-proporsi-variansi.pptx)
- [5. Uji Chi-Kuadrat: GOF, Independensi &amp; Homogenitas (Bab 10 Bag. 3)](ppt/05-uji-chi-kuadrat.pptx)
- [6. Regresi Linier Sederhana &amp; Korelasi (Bab 11)](ppt/06-regresi-korelasi.pptx)

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

Seluruh fungsi statistika ada di `assets/algos.js` dan dapat diuji langsung dengan Node:

```bash
node -e "const A=require('./assets/algos.js'); console.log(A.ciMeanT(79.3, 7.8, 12, 0.95)); console.log(A.chi2Contingency([[52,31,37],[148,119,113]]).chi2.toFixed(2))"
# CI 95% [74.34, 84.26], chi2 = 1.39
```

## Struktur

```
index.html  lab.html  latihan.html
ppt/01..06-*.pptx           # slide 16:9 per bab
materi/01..06-*.html        # satu file per bab
assets/{style.css,app.js,tools.js,algos.js,quiz.js,quiz-data.js}
```

## Catatan

Konten ditulis ulang dari slide kuliah IF2120/IF2220 dan pola soal pada Bundel Soal UAS; **bukan** salinan langsung slide atau bundel, dan berkas aslinya tidak disertakan. Cocokkan kembali dengan catatan dosen serta tabel statistik/pembulatan kelas Anda bila ada perbedaan kecil.
