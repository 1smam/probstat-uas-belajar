/* Bank soal kuis Probstat UAS (54 soal: 9 per bab).
   t = id topik di PROBNav ('sampling','estimasi','hiprata','hippv','chi2','regresi'),
   q = pertanyaan, o = pilihan, a = indeks jawaban benar, w = penjelasan. */
window.QUIZ = [
  /* ===================== 1. DISTRIBUSI SAMPEL (9 soal) ===================== */
  {
    t: 'sampling',
    q: 'Bola lampu memiliki umur rata-rata μ = 800 jam dan simpangan baku σ = 40 jam. Jika diambil sampel acak n = 16 bola lampu, peluang rataan sampel X̄ < 775 jam adalah…',
    o: ['0,0062', '0,0228', '0,2660', '0,9938'],
    a: 0,
    w: 'SE = σ/√n = 40/√16 = 10. z = (775 − 800)/10 = −2,50 → P(Z < −2,50) = 0,0062.'
  },
  {
    t: 'sampling',
    q: '(UAS 2021/2022) Botol susu murni bervolume rata-rata 250 ml dengan σ = 3 ml. Peluang 49 botol acak memiliki volume total kurang dari 12,213 liter (12.213 ml) adalah…',
    o: ['0,039', '0,961', '0,059', '0,941'],
    a: 0,
    w: 'Total < 12.213 ml berarti X̄ < 12213/49 = 249,245 ml. SE = 3/√49 = 3/7 ≈ 0,4286. z = (249,245 − 250)/0,4286 = −1,76 → P(Z < −1,76) ≈ 0,0390.'
  },
  {
    t: 'sampling',
    q: 'Menurut Teorema Limit Pusat (CLT), jika sampel acak berukuran besar n diambil dari populasi sembarang (μ, σ² berhingga), maka distribusi X̄ mendekati…',
    o: ['Normal dengan rataan μ dan variansi σ²/n', 'Normal dengan rataan μ dan variansi σ²', 'Student-t dengan rataan 0 dan variansi 1', 'Chi-kuadrat dengan derajat kebebasan n − 1'],
    a: 0,
    w: 'CLT menyatakan X̄ → N(μ, σ²/n) saat n besar (umumnya n ≥ 30), sehingga simpangan baku X̄ (standard error) adalah σ/√n.'
  },
  {
    t: 'sampling',
    q: '(UAS 2008/2009) Pabrik TV A memiliki μ₁ = 6,5 th (σ₁ = 0,9; n₁ = 36) dan Pabrik B memiliki μ₂ = 6,0 th (σ₂ = 0,8; n₂ = 49). Peluang X̄_A − X̄_B > 1 tahun paling dekat dengan…',
    o: ['0,0040', '0,0400', '0,1401', '0,9960'],
    a: 0,
    w: 'μ_(X̄₁−X̄₂) = 0,5; SE = √(0,81/36 + 0,64/49) = √0,03556 = 0,1886. z = (1 − 0,5)/0,1886 = 2,65 → P(Z > 2,65) = 0,0040.'
  },
  {
    t: 'sampling',
    q: '(UAS 2020/2021) Ekspedisi mengklaim rata-rata durasi 30 jam. Dari n = 20 sampel didapat x̄ = 29 jam dan s = 3 jam. Batas atas nilai t₀,₀₅ (ekor kanan 0,05) dan nilai t sampel berturut-turut adalah…',
    o: ['t₀,₀₅(19) = 1,729 dan t = −1,49', 't₀,₀₅(19) = 2,093 dan t = −1,49', 't₀,₀₅(20) = 1,725 dan t = −0,33', 't₀,₀₅(19) = 1,729 dan t = −0,33'],
    a: 0,
    w: 'df = n − 1 = 19. Nilai t₀,₀₅(19) = 1,729 (sedangkan 2,093 adalah t₀,₀₂₅). Statistik t = (29 − 30)/(3/√20) = −1,4907.'
  },
  {
    t: 'sampling',
    q: '(UAS 2021/2022) Email diklaim rata-rata 5 detik. Dari n = 12 sampel diperoleh x̄ = 3,5 detik dan s = 1,3 detik. Jika syarat puas adalah −t₀,₀₅ < t < t₀,₀₅ (df = 11), kesimpulannya…',
    o: ['t = −4,00 berada di luar [−1,796; 1,796], klaim tidak dapat dibenarkan', 't = −1,15 berada di dalam [−1,796; 1,796], klaim dibenarkan', 't = −4,00 berada di dalam [−1,729; 1,729], klaim dibenarkan', 't = −3,50 dengan df = 12, klaim ditolak'],
    a: 0,
    w: 'df = 12 − 1 = 11 → t₀,₀₅(11) = 1,796. t = (3,5 − 5)/(1,3/√12) = −3,997 ≈ −4,00, jauh di luar rentang penerimaan.'
  },
  {
    t: 'sampling',
    q: '(UAS 2012/2013) Sampel acak n = 12 USB diambil dari populasi normal bervariansi σ² = 3. Peluang variansi sampel S² > 4,71 adalah…',
    o: ['≈ 0,100 (χ² = 17,27; df = 11)', '≈ 0,050 (χ² = 19,68; df = 11)', '≈ 0,900 (χ² = 17,27; df = 11)', '≈ 0,025 (χ² = 21,92; df = 11)'],
    a: 0,
    w: 'χ² = (n − 1)s²/σ² = 11 × 4,71 / 3 = 17,27 dengan df = 11. Dari tabel χ²(11), P(χ² > 17,27) = 0,1001 ≈ 10%.'
  },
  {
    t: 'sampling',
    q: 'Jika f₀,₀₅(10, 6) = 4,06, maka nilai f₀,₉₅(6, 10) adalah…',
    o: ['0,246', '4,060', '−4,060', '0,950'],
    a: 0,
    w: 'Identitas distribusi F: f_(1−α)(v₁, v₂) = 1 / f_α(v₂, v₁). Jadi f₀,₉₅(6, 10) = 1 / 4,06 = 0,2463.'
  },
  {
    t: 'sampling',
    q: 'Untuk menghitung peluang statistik rasio dua variansi sampel (S₁²/σ₁²) / (S₂²/σ₂²) dari dua populasi normal independen, distribusi yang dipakai adalah…',
    o: ['Distribusi F dengan v₁ = n₁ − 1 dan v₂ = n₂ − 1', 'Distribusi χ² dengan v = n₁ + n₂ − 2', 'Distribusi t dengan v = n₁ + n₂ − 2', 'Distribusi Normal baku Z'],
    a: 0,
    w: 'Rasio dua variabel χ² bebas yang masing-masing dibagi derajat kebebasannya mengikuti distribusi F(n₁ − 1, n₂ − 1).'
  },

  /* ===================== 2. ESTIMASI PARAMETER (9 soal) ===================== */
  {
    t: 'estimasi',
    q: 'Suatu penaksir titik Θ̂ dikatakan tak bias (unbiased) dan paling efisien bagi parameter θ apabila…',
    o: ['E(Θ̂) = θ dan memiliki variansi Var(Θ̂) paling kecil dibanding penaksir tak bias lain', 'E(Θ̂) = 0 dan simpangan bakunya sama dengan σ populasi', 'Selalu menghasilkan nilai persis sama dengan θ pada setiap sampel', 'Memiliki derajat kebebasan terbesar'],
    a: 0,
    w: 'Definisi penaksir tak bias adalah E(Θ̂) = θ. Di antara semua penaksir tak bias, yang bervariansi minimum disebut paling efisien.'
  },
  {
    t: 'estimasi',
    q: '(UAS 2020/2021) Dari n = 12 mahasiswa IF ITB diperoleh rata-rata 79,3 baris kode/jam dengan s = 7,8 (σ tak diketahui, populasi normal). Selang kepercayaan 95% bagi μ adalah…',
    o: ['[74,34 ; 84,26]', '[74,89 ; 83,71]', '[73,13 ; 83,91]', '[74,13 ; 84,57]'],
    a: 0,
    w: 'σ tak diketahui → pakai t dengan df = 11, t₀,₀₂₅(11) = 2,201. ME = 2,201 × 7,8/√12 = 4,956 → 79,3 ± 4,96 = [74,34 ; 84,26].'
  },
  {
    t: 'estimasi',
    q: '(UAS 2021/2022) Tujuh botol berisi air: 8,8; 9,2; 8,8; 9,4; 8,4; 9,2; 9,2. Estimasi selang kepercayaan 95% bagi rataan μ (asumsi normal) adalah…',
    o: ['[8,68 ; 9,32]', '[8,74 ; 9,26]', '[8,60 ; 9,40]', '[8,50 ; 9,50]'],
    a: 0,
    w: 'x̄ = 9,0; s² = 0,72/6 = 0,12 → s = 0,3464. df = 6 → t₀,₀₂₅(6) = 2,4469. ME = 2,4469 × 0,3464/√7 = 0,3204 → [8,68 ; 9,32].'
  },
  {
    t: 'estimasi',
    q: '(UAS 2021/2022) Dari 40 pelamar, nilai rata-rata tes 80 dengan σ populasi = 5 diketahui. Prediction interval 95% untuk nilai 1 pelamar berikutnya (x₀) adalah…',
    o: ['[70,08 ; 89,92]', '[78,45 ; 81,55]', '[69,77 ; 90,23]', '[71,67 ; 88,33]'],
    a: 0,
    w: 'PI (σ diketahui): x̄ ± z₀,₀₂₅ · σ · √(1 + 1/n) = 80 ± 1,96 × 5 × √(41/40) = 80 ± 9,922 = [70,08 ; 89,92].'
  },
  {
    t: 'estimasi',
    q: '(UAS 2020/2021) Suatu eksperimen berdistribusi normal dengan σ = 0,0015. Agar galat taksiran μ tidak melebihi e = 0,0005 pada kepercayaan 95%, ukuran sampel minimal adalah…',
    o: ['35', '34', '33', '36'],
    a: 0,
    w: 'n = (z₀,₀₂₅ · σ / e)² = (1,96 × 0,0015 / 0,0005)² = (5,88)² = 34,57 → selalu dibulatkan ke atas menjadi 35.'
  },
  {
    t: 'estimasi',
    q: '(UAS 2020/2021) Software e-Gov versi 2.0 berhasil di 34 dari 40 kota. Versi lama memiliki tingkat sukses p = 0,8. Dengan CI 95%, pernyataan yang tepat adalah…',
    o: ['CI = [0,739 ; 0,961]; belum terbukti lebih baik dari versi 1.0 karena 0,8 ada di dalam selang', 'CI = [0,739 ; 0,961]; terbukti lebih baik karena p̂ = 0,85 > 0,8', 'CI = [0,712 ; 0,943]; belum terbukti lebih baik', 'CI = [0,805 ; 0,895]; terbukti lebih baik'],
    a: 0,
    w: 'p̂ = 34/40 = 0,85; SE = √(0,85×0,15/40) = 0,05646; ME = 1,96 × 0,05646 = 0,1107 → [0,739 ; 0,961]. Karena 0,80 masih di dalam selang, belum cukup bukti versi 2.0 lebih baik.'
  },
  {
    t: 'estimasi',
    q: '(UAS 2021/2022) Dari 500 mahasiswa, 300 memakai provider X. Ukuran sampel minimal agar galat taksiran proporsi ≤ 0,03 pada kepercayaan 95% adalah…',
    o: ['1025 (≈ 1024)', '722', '1492', '1597'],
    a: 0,
    w: 'p̂ = 300/500 = 0,6. n = z² · p̂(1−p̂) / e² = 1,96² × 0,6 × 0,4 / 0,03² = 1024,4 → dibulatkan ke atas menjadi 1025.'
  },
  {
    t: 'estimasi',
    q: '(UAS 2021/2022) Kabel USB rusak: 60 dari 1500 (proses lama) dan 75 dari 2000 (proses baru). Selang kepercayaan 95% untuk p₁ − p₂ adalah…',
    o: ['[−0,0104 ; 0,0154]', '[−0,0084 ; 0,0134]', '[0,0301 ; 0,0499]', '[0,0292 ; 0,0458]'],
    a: 0,
    w: 'p̂₁ = 0,04; p̂₂ = 0,0375; selisih = 0,0025; SE = √(0,04×0,96/1500 + 0,0375×0,9625/2000) = 0,006607; ME = 1,96 × 0,006607 = 0,01295 → [−0,0104 ; 0,0154].'
  },
  {
    t: 'estimasi',
    q: '(UAS 2021/2022) Sungai Cikapundung: Stasiun A (n₁ = 15, s₁ = 0,7) dan Stasiun B (n₂ = 12, s₂ = 0,2). Selang kepercayaan 98% untuk rasio simpangan baku σ₁/σ₂ adalah…',
    o: ['[1,69 ; 6,88]', '[2,85 ; 47,33]', '[1,75 ; 6,71]', '[3,05 ; 44,96]'],
    a: 0,
    w: 's₁²/s₂² = 0,49/0,04 = 12,25. f₀,₀₁(14,11) = 4,293; f₀,₀₁(11,14) = 3,864. CI σ₁²/σ₂² = [12,25/4,293 ; 12,25×3,864] = [2,85 ; 47,33]. Akar kuadratnya → CI σ₁/σ₂ = [1,69 ; 6,88].'
  },

  /* ===================== 3. UJI HIPOTESIS & RATAAN (9 soal) ===================== */
  {
    t: 'hiprata',
    q: 'Kesalahan Tipe I (α) dan Kesalahan Tipe II (β) dalam pengujian hipotesis secara berturut-turut berarti…',
    o: ['Menolak H₀ padahal H₀ benar; gagal menolak H₀ padahal H₀ salah', 'Menerima H₀ padahal H₀ benar; menolak H₀ padahal H₀ salah', 'Gagal menolak H₀ padahal H₀ salah; menolak H₀ padahal H₀ benar', 'Selalu berjumlah α + β = 1'],
    a: 0,
    w: 'α = P(Tolak H₀ | H₀ benar) dan β = P(Gagal tolak H₀ | H₁ benar). Keduanya bukan komplemen (α + β ≠ 1), namun untuk n tetap keduanya berlawanan arah.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2006/2007) Printer berdistribusi normal dengan μ = 200 lembar/menit, σ = 15. Diuji n = 9 kali; puas bila 191 < X̄ < 209. Nilai α (jika μ = 200) dan β (jika μ = 215) adalah…',
    o: ['α = 0,0719 dan β = 0,1151', 'α = 0,0027 dan β = 0,0228', 'α = 0,0359 dan β = 0,8849', 'α = 0,0500 dan β = 0,1151'],
    a: 0,
    w: 'SE = 15/√9 = 5. Under H₀: z = ±(9/5) = ±1,8 → α = 2·P(Z < −1,8) = 0,0719 (tabel 0,0718). Under μ=215: β = P(191 ≤ X̄ ≤ 209) = P(−4,8 ≤ Z ≤ −1,2) = 0,1151.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2021/2022) Soal restoran dengan angka sama (μ₀ = 200, σ = 15, selang penerimaan 191 < X̄ < 209), tetapi ukuran sampel diperbesar menjadi n = 25. Nilai α dan β (jika μ₁ = 215) berubah menjadi…',
    o: ['α = 0,0027 dan β = 0,0228', 'α = 0,0719 dan β = 0,1151', 'α = 0,0456 dan β = 0,0968', 'α = 0,0027 dan β = 0,9772'],
    a: 0,
    w: 'SE = 15/√25 = 3. z₀ = ±9/3 = ±3 → α = 2·P(Z < −3) = 0,0027. z₁ = (209−215)/3 = −2 → β = P(Z < −2) = 0,0228. Memperbesar n menurunkan α dan β sekaligus!'
  },
  {
    t: 'hiprata',
    q: '(UAS 2020/2021) Jika power (kekuatan uji) terhadap alternatif H₁: p = 0,7 adalah 0,80, maka peluang kesalahan Tipe II (β) adalah…',
    o: ['0,20', '0,80', '0,05', '0,40'],
    a: 0,
    w: 'Power = 1 − β = P(Tolak H₀ | H₁ benar). Maka β = 1 − Power = 1 − 0,80 = 0,20.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2020/2021) Benang kail diklaim μ = 15 kg (σ = 0,5 kg). Uji H₁: μ < 15 dengan n = 50 dan daerah kritis X̄ < 14,9. Peluang kesalahan Tipe I (α) paling dekat dengan…',
    o: ['7,9%', '5,0%', '10,0%', '15,7%'],
    a: 0,
    w: 'SE = 0,5/√50 = 0,07071. z = (14,9 − 15)/0,07071 = −1,414 → α = P(Z < −1,414) = 0,0786 ≈ 7,9%.'
  },
  {
    t: 'hiprata',
    q: 'Bagaimana cara memperkecil kesalahan Tipe I (α) dan Tipe II (β) secara bersamaan?',
    o: ['Memperbesar ukuran sampel n', 'Menggeser nilai kritis ke arah ekor', 'Memperbesar tingkat signifikansi α', 'Mengganti uji satu arah menjadi dua arah'],
    a: 0,
    w: 'Pada n tetap, menggeser batas kritis membuat α dan β bergerak berlawanan arah. Satu-satunya cara memperkecil keduanya sekaligus adalah menambah ukuran sampel n.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2014/2015) Waktu pengerjaan soal UAS diduga μ = 35 menit. Dari n = 20 mahasiswa didapat x̄ = 33,1 menit dan s = 4,3 menit. Untuk uji H₁: μ < 35 pada α = 0,05, keputusan yang benar adalah…',
    o: ['t = −1,976 < −1,729 (P-value = 0,0314 < 0,05) → Tolak H₀', 't = −1,976 > −2,093 → Gagal tolak H₀', 'z = −1,976 < −1,645 → Tolak H₀ (pakai distribusi Z)', 't = −0,442 > −1,729 → Gagal tolak H₀'],
    a: 0,
    w: 'σ tak diketahui dan n = 20 → uji t dengan df = 19. Daerah kritis 1-ekor kiri t < −t₀,₀₅(19) = −1,729. t = (33,1 − 35)/(4,3/√20) = −1,976 → Tolak H₀.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2009/2010) Umur harddisk berdistribusi normal (σ = 40 hari). Diuji H₀: μ = 800 vs H₁: μ ≠ 800 dengan α = 0,12 dari n = 30 dan x̄ = 788. Nilai z dan P-value dua arah adalah…',
    o: ['z = −1,643; P-value = 0,1003 < 0,12 → Tolak H₀', 'z = −1,643; P-value = 0,0502 < 0,12 → Tolak H₀', 'z = −1,643; P-value = 0,1003 > 0,05 → Gagal tolak H₀', 'z = −0,300; P-value = 0,764 → Gagal tolak H₀'],
    a: 0,
    w: 'SE = 40/√30 = 7,303. z = −12/7,303 = −1,643. Karena uji 2 arah, P-value = 2·P(Z < −1,643) = 0,1003 < α = 0,12 → Tolak H₀.'
  },
  {
    t: 'hiprata',
    q: '(UAS 2020/2021) Uji apakah rata-rata lulus kurikulum lama (x̄₁ = 4,5; σ₁ = 0,3; n₁ = 60) lebih dari 0,15 tahun di atas kurikulum baru (x̄₂ = 4,3; σ₂ = 0,4; n₂ = 90) pada α = 0,05. Pernyataan yang benar adalah…',
    o: ['z = 0,873 dengan daerah kritis Z > 1,645 → Gagal tolak H₀', 't = 0,873 dengan df = 148 → Tolak H₀', 'z = 3,493 > 1,645 → Tolak H₀', 'z = 0,873 > 1,645 → Tolak H₀'],
    a: 0,
    w: 'σ₁, σ₂ diketahui → uji Z dua rataan dengan d₀ = 0,15. SE = √(0,09/60 + 0,16/90) = 0,05725. z = ((4,5 − 4,3) − 0,15)/0,05725 = 0,8733 < 1,645 → Gagal tolak H₀.'
  },

  /* ===================== 4. UJI PROPORSI & VARIANSI (9 soal) ===================== */
  {
    t: 'hippv',
    q: 'Pada uji hipotesis 1 proporsi dengan ukuran sampel kecil (misal n = 15, p₀ = 0,7), statistik uji yang tepat digunakan adalah…',
    o: ['Distribusi Binomial eksak X ~ Bin(n, p₀)', 'Aproksimasi Normal baku Z tanpa syarat', 'Distribusi Student-t dengan df = n − 1', 'Distribusi Chi-Kuadrat dengan df = 1'],
    a: 0,
    w: 'Jika n kecil (np₀ < 5 atau n(1−p₀) < 5), aproksimasi normal tidak akurat; hitung P-value langsung dari distribusi Binomial(n, p₀).'
  },
  {
    t: 'hippv',
    q: '(Bab 10 Ex 10.10) Obat lama efektif 60%. Obat baru diuji pada n = 100 pasien dan 70 sembuh. Uji H₁: p > 0,60 pada α = 0,05 menghasilkan…',
    o: ['z = 2,041; P-value = 0,0206 < 0,05 → Tolak H₀ (obat baru lebih baik)', 'z = 2,041; P-value = 0,0412 > 0,05 → Gagal tolak H₀', 'z = 1,420; P-value = 0,0778 > 0,05 → Gagal tolak H₀', 'z = 2,182; P-value = 0,0146 < 0,05 → Tolak H₀'],
    a: 0,
    w: 'SE memakai p₀ di bawah H₀: SE = √(0,6×0,4/100) = 0,04899. z = (0,70 − 0,60)/0,04899 = 2,041 → P(Z > 2,041) = 0,0206 < 0,05 → Tolak H₀.'
  },
  {
    t: 'hippv',
    q: '(UAS 2020/2021) ITB menduga paling banyak 25% mahasiswa ingin kuliah offline (H₀: p = 0,25 vs H₁: p > 0,25). Dari 90 sampel, 28 memilih offline. Pada α = 0,05…',
    o: ['z = 1,339; P-value ≈ 0,090 → Gagal tolak H₀', 'z = 1,339; P-value ≈ 0,910 → Gagal tolak H₀', 'z = 1,339; P-value ≈ 0,090 → Tolak H₀', 'z = 2,110; P-value ≈ 0,017 → Tolak H₀'],
    a: 0,
    w: 'p̂ = 28/90 = 0,3111; SE = √(0,25×0,75/90) = 0,04564. z = (0,3111 − 0,25)/0,04564 = 1,339 → P(Z > 1,339) = 0,0903 > 0,05 → Gagal tolak H₀.'
  },
  {
    t: 'hippv',
    q: '(UAS 2021/2022) Survei tol: lokasi 1 setuju 63/100, lokasi 2 setuju 59/125. Uji satu arah apakah proporsi lokasi 1 lebih tinggi menghasilkan P-value paling dekat dengan…',
    o: ['0,0091', '0,0062', '0,0073', '0,0181'],
    a: 0,
    w: 'p̂₁ = 0,63; p̂₂ = 0,472; p̂_pool = 122/225 = 0,5422; SE = √(0,5422×0,4578×(1/100 + 1/125)) = 0,06684; z = 0,158/0,06684 = 2,364 → P(Z > 2,364) = 0,00905 ≈ 0,0091.'
  },
  {
    t: 'hippv',
    q: '(UAS 2011/2012) Survei server: IT setuju 30/50 (60%) dan Finance setuju 60/125 (48%). Pada uji H₁: p_IT > p_Fin dengan α = 0,05, nilai z dan kesimpulannya adalah…',
    o: ['z = 1,435; P-value = 0,0757 > 0,05 → Gagal tolak H₀', 'z = 1,435; P-value = 0,0757 < 0,05 → Tolak H₀', 'z = 1,980; P-value = 0,0239 < 0,05 → Tolak H₀', 'z = 2,900; P-value = 0,0019 < 0,05 → Tolak H₀'],
    a: 0,
    w: 'p̂_pool = 90/175 = 0,5143; SE = √(0,5143×0,4857×(1/50 + 1/125)) = 0,08363. z = (0,60 − 0,48)/0,08363 = 1,435 → P = 0,0757 > 0,05 → Gagal tolak H₀.'
  },
  {
    t: 'hippv',
    q: 'Pada uji 2 proporsi H₀: p₁ = p₂, mengapa standard error dihitung memakai proporsi gabungan p̂ = (x₁ + x₂)/(n₁ + n₂)?',
    o: ['Karena di bawah asumsi H₀ benar, kedua populasi berbagi satu proporsi p yang sama', 'Agar nilai SE selalu lebih besar daripada selisih proporsi', 'Karena n₁ dan n₂ wajib sama besar', 'Agar statistik uji mengikuti distribusi t'],
    a: 0,
    w: 'Di bawah H₀: p₁ = p₂ = p, taksiran terbaik bagi p tunggal tersebut adalah proporsi gabungan p̂_pool = (x₁ + x₂)/(n₁ + n₂).'
  },
  {
    t: 'hippv',
    q: '(UAS 2020/2021 & 2021/2022) Uji H₀: σ = 6 vs H₁: σ < 6 dari sampel n = 20 dengan s = 4,51. Nilai χ² dan P-value terdekat adalah…',
    o: ['χ² = 10,74 (df = 19); P-value ≈ 0,07 (7%)', 'χ² = 10,74 (df = 19); P-value ≈ 0,01 (1%)', 'χ² = 11,30 (df = 20); P-value ≈ 0,15 (15%)', 'χ² = 15,03 (df = 19); P-value ≈ 0,20 (20%)'],
    a: 0,
    w: 'χ² = (n − 1)s²/σ₀² = 19 × (4,51)² / 6² = 19 × 20,3401 / 36 = 10,735 dengan df = 19. Ekor kiri P(χ²₁₉ < 10,735) = 0,0676 ≈ 7%.'
  },
  {
    t: 'hippv',
    q: '(Bab 10 Ex 10.12) Baterai diklaim σ = 0,9 tahun. Sampel n = 10 menghasilkan s = 1,2 tahun. Uji H₁: σ > 0,9 pada α = 0,05 (χ²₀,₀₅(9) = 16,919) menyimpulkan…',
    o: ['χ² = 16,00 < 16,919 → Gagal tolak H₀', 'χ² = 16,00 > 14,684 → Tolak H₀', 'χ² = 17,78 > 16,919 → Tolak H₀', 'χ² = 12,00 < 16,919 → Gagal tolak H₀'],
    a: 0,
    w: 'χ² = 9 × 1,44 / 0,81 = 16,00. Karena 16,00 < χ²₀,₀₅(9) = 16,919 (P-value = 0,0669 > 0,05), gagal menolak H₀.'
  },
  {
    t: 'hippv',
    q: '(UAS 2021/2022) Uji rasio dua variansi (dua arah) pekerja pria (n₁ = 10, s₁ = 6,1) dan wanita (n₂ = 15, s₂ = 5,3). Nilai statistik f dan kisaran P-value-nya adalah…',
    o: ['f = 1,325 (df = 9, 14); P-value > 0,05 (≈ 0,615)', 'f = 1,325; P-value antara 0,01 dan 0,05', 'f = 1,151; P-value < 0,01', 'f = 0,755; P-value antara 0,01 dan 0,05'],
    a: 0,
    w: 'f = s₁²/s₂² = 37,21/28,09 = 1,325 dengan df₁ = 9, df₂ = 14. Nilai kritis atas f₀,₀₂₅(9,14) = 3,21; P-value dua arah = 0,615 > 0,05.'
  },

  /* ===================== 5. UJI CHI-KUADRAT (9 soal) ===================== */
  {
    t: 'chi2',
    q: '(UAS 2021/2022) Diberikan 40 data sampel dan kita ingin menguji apakah data tersebut mengikuti distribusi Eksponensial. Uji yang tepat adalah…',
    o: ['Uji kecocokan (Goodness-of-Fit test)', 'Uji hipotesis rataan satu populasi', 'Uji rasio dua variansi (uji F)', 'Uji independensi tabel kontingensi'],
    a: 0,
    w: 'Goodness-of-Fit test membandingkan frekuensi observasi dengan frekuensi ekspektasi dari distribusi teoretis tertentu (Uniform, Binomial, Normal, Eksponensial, dll.).'
  },
  {
    t: 'chi2',
    q: '(UAS 2020/2021) Distribusi nilai Probstat (N = 100): A = 14, B = 18, C = 32, D = 20, E = 16. Uji kecocokan Uniform pada α = 0,05 (χ²₀,₀₅(4) = 9,488) menyimpulkan…',
    o: ['Bukan Uniform karena χ² = 10,0 > 9,488 (Tolak H₀)', 'Uniform karena χ² = 10,0 > 9,488', 'Uniform karena χ² = 8,2 < 9,488', 'Bukan Uniform karena χ² = 5,0 < 9,488'],
    a: 0,
    w: 'Eᵢ = 100/5 = 20. χ² = (36 + 4 + 144 + 0 + 16)/20 = 200/20 = 10,0. Karena 10,0 > 9,488 (P = 0,0404 < 0,05), Tolak H₀ → bukan Uniform.'
  },
  {
    t: 'chi2',
    q: 'Sebuah dadu dilempar 120 kali dengan hasil muka 1–6: 20, 22, 17, 18, 19, 24. Statistik χ² dan derajat kebebasannya untuk uji dadu setimbang adalah…',
    o: ['χ² = 1,70 dengan df = 5 (Gagal tolak H₀)', 'χ² = 1,70 dengan df = 6 (Gagal tolak H₀)', 'χ² = 17,0 dengan df = 5 (Tolak H₀)', 'χ² = 11,07 dengan df = 5 (Tolak H₀)'],
    a: 0,
    w: 'Eᵢ = 20, df = k − 1 = 5. χ² = (0 + 4 + 9 + 4 + 1 + 16)/20 = 34/20 = 1,70 < 11,070 → dadu masih wajar dianggap seimbang.'
  },
  {
    t: 'chi2',
    q: '(UAS 2020/2021) Kompetensi AI: ITB 52/200, UI 31/150, UGM 37/150. Pada uji H₀: proporsi ketiga kampus sama (α = 0,05), hasil yang benar adalah…',
    o: ['χ² = 1,39 (df = 2 < 5,991) → Gagal tolak H₀', 'χ² = 1,39 → Tolak H₀', 'χ² = 1,31 → Gagal tolak H₀', 'χ² = 6,29 → Tolak H₀'],
    a: 0,
    w: 'Total kompeten = 120 dari 500 (24%). Ekspektasi: ITB 48 & 152; UI 36 & 114; UGM 36 & 114. χ² = 16/48 + 25/36 + 1/36 + 16/152 + 25/114 + 1/114 = 1,389 ≈ 1,39 < 5,991 → Gagal tolak H₀.'
  },
  {
    t: 'chi2',
    q: 'Pada tabel kontingensi berukuran r baris × c kolom, rumus frekuensi ekspektasi sel (i, j) dan derajat kebebasannya adalah…',
    o: ['Eᵢⱼ = (Total baris i × Total kolom j) / N dan df = (r − 1)(c − 1)', 'Eᵢⱼ = N / (r × c) dan df = r·c − 1', 'Eᵢⱼ = (Total baris i + Total kolom j) / 2 dan df = r + c − 2', 'Eᵢⱼ = (Total baris i × Total kolom j) / (r·c) dan df = (r − 1)(c − 1)'],
    a: 0,
    w: 'Untuk uji independensi, homogenitas, maupun multi-proporsi, Eᵢⱼ = (Rᵢ · Cⱼ) / N dan df = (r − 1)(c − 1).'
  },
  {
    t: 'chi2',
    q: '(UAS 2020/2021) Survei kebijakan sekolah luring: 2 kelompok pelajar (SMA, Mahasiswa) × 3 pendapat (Terima, Tolak, Tidak tahu), α = 0,025. Diperoleh χ² = 22,152. Pernyataan yang SALAH adalah…',
    o: ['Keputusan: pendapat kedua kelompok pelajar saling bebas', 'Derajat kebebasan df = (2 − 1)(3 − 1) = 2', 'Daerah kritis adalah χ² > χ²₀,₀₂₅(2) = 7,378', 'H₁: pendapat dan kelompok pelajar tidak saling bebas'],
    a: 0,
    w: 'Karena χ² = 22,152 jauh lebih besar dari nilai kritis 7,378, H₀ ditolak → pendapat dan kelompok pelajar TIDAK saling bebas.'
  },
  {
    t: 'chi2',
    q: 'Perbedaan utama antara Uji Independensi dan Uji Homogenitas pada tabel kontingensi terletak pada…',
    o: ['Cara pengambilan sampel (1 sampel besar diklasifikasi 2 arah vs beberapa sampel dari populasi berbeda dengan ukuran tiap kelompok ditentukan di awal)', 'Rumus statistik χ² yang berbeda sama sekali', 'Derajat kebebasan yang berbeda', 'Uji homogenitas memakai uji dua arah sedangkan independensi satu arah'],
    a: 0,
    w: 'Keduanya memakai rumus χ² dan df = (r − 1)(c − 1) yang identik! Bedanya hanya pada desain sampling dan rumusan hipotesisnya.'
  },
  {
    t: 'chi2',
    q: 'Mengapa daerah kritis uji Chi-Kuadrat (GOF, Independensi, Homogenitas) selalu hanya berada di ekor kanan (χ² > χ²_α)?',
    o: ['Karena (Oᵢ − Eᵢ)² ≥ 0 sehingga penyimpangan dari H₀ selalu memperbesar nilai χ²', 'Karena distribusi Chi-Kuadrat simetris terhadap nol', 'Karena H₁ selalu bertanda lebih kecil (<)', 'Karena derajat kebebasan selalu genap'],
    a: 0,
    w: 'Jika Oᵢ persis sama dengan Eᵢ, χ² = 0. Semakin menyimpang observasi dari ekspektasi, semakin besar χ² ke kanan.'
  },
  {
    t: 'chi2',
    q: 'Syarat aturan praktis (rule of thumb) agar aproksimasi distribusi Chi-Kuadrat valid pada uji GOF maupun kontingensi adalah…',
    o: ['Frekuensi ekspektasi setiap sel Eᵢ ≥ 5 (jika ada yang < 5, gabungkan sel berdekatan)', 'Frekuensi observasi setiap sel Oᵢ ≥ 30', 'Jumlah total baris harus sama dengan jumlah kolom', 'Data harus berdistribusi Normal baku'],
    a: 0,
    w: 'Agar aproksimasi χ² akurat, setiap frekuensi harapan Eᵢ minimal 5; sel dengan Eᵢ < 5 digabungkan terlebih dahulu sebelum menghitung df.'
  },

  /* ===================== 6. REGRESI & KORELASI (9 soal) ===================== */
  {
    t: 'regresi',
    q: 'Metode Least Squares Estimator (LSE) pada regresi linier sederhana ŷ = b₀ + b₁x memilih b₀ dan b₁ sedemikian rupa sehingga…',
    o: ['Jumlah kuadrat residual SSE = Σ(yᵢ − ŷᵢ)² minimum', 'Jumlah residual Σ(yᵢ − ŷᵢ) maksimum', 'Jumlah kuadrat total SST = Σ(yᵢ − ȳ)² minimum', 'Semua titik data pasti dilalui garis lurus'],
    a: 0,
    w: 'LSE meminimumkan SSE = Σeᵢ² dengan menurunkan terhadap b₀ dan b₁, yang otomatis menghasilkan Σeᵢ = 0 dan garis melalui titik (x̄, ȳ).'
  },
  {
    t: 'regresi',
    q: '(UAS 2020/2021) Garis regresi linier ŷ = 3 + b₁x melalui titik (2, 7). Jika x̄ adalah rata-rata data x, maka rata-rata data y (ȳ) adalah…',
    o: ['2x̄ + 3', 'x̄ + 3', 'x̄ − 2', '3x̄ + 2'],
    a: 0,
    w: 'Substitusi (2, 7): 7 = 3 + 2b₁ → b₁ = 2, sehingga ŷ = 3 + 2x. Karena garis regresi LSE selalu melewati (x̄, ȳ), maka ȳ = 2x̄ + 3.'
  },
  {
    t: 'regresi',
    q: '(UAS 2020/2021) Persamaan regresi dari 4 data adalah ŷ = 3x + 4. Jika nilai x masing-masing 32, 24, 29, dan 27, maka rata-rata y (ȳ) adalah…',
    o: ['88', '84', '68', '100'],
    a: 0,
    w: 'x̄ = (32 + 24 + 29 + 27)/4 = 112/4 = 28. Karena garis LSE pasti melalui (x̄, ȳ), maka ȳ = 3(28) + 4 = 88.'
  },
  {
    t: 'regresi',
    q: '(UAS 2021/2022) Garis regresi suhu (y) terhadap curah hujan (x) adalah ŷ = 5x + c. Diketahui salah satu DATA HARIAN adalah (4,3 ; 33). Apa yang dapat disimpulkan tentang rata-rata suhu ȳ?',
    o: ['Tidak dapat disimpulkan dari informasi yang ada (titik data tunggal belum tentu terletak di garis regresi)', 'ȳ = 5x̄ + 11,5', 'ȳ = 5x̄ + 8', 'ȳ = 8x̄ + 5'],
    a: 0,
    w: 'Jebakan klasik UAS! Garis regresi PASTI melewati titik rata-rata (x̄, ȳ), tetapi TIDAK harus melewati sembarang titik data (xᵢ, yᵢ) karena ada residual eᵢ. Jadi c tidak bisa dicari dari 1 titik data.'
  },
  {
    t: 'regresi',
    q: '(UAS 2021/2022) Data 12 mahasiswa: Σx = 419 (x̄ ≈ 34,9), Σy = 671 (ȳ ≈ 55,9), Σx² = 15917, Σxy = 23537. Model regresi dan arah hubungannya adalah…',
    o: ['ŷ = 52,98 + 0,08x; hubungan positif (nilai IF2220 naik, prediksi IF3270 ikut naik)', 'ŷ = 59,28 − 0,80x; hubungan negatif', 'ŷ = 52,98 + 0,08x; hubungan negatif', 'ŷ = 34,90 + 55,90x; hubungan positif'],
    a: 0,
    w: 'Dengan jumlah eksak (419, 671): S_xx = 15917 − 419²/12 = 1286,92; S_xy = 23537 − 419×671/12 = 107,92; b₁ = 0,0839 ≈ 0,08 (> 0, positif) dan b₀ = 52,98.'
  },
  {
    t: 'regresi',
    q: '(UAS 2020/2021) Diketahui garis regresi ŷ = 5,2 + 3x dan rasio simpangan baku s_y / s_x = 1. Berapa koefisien korelasi r?',
    o: ['Tidak mungkin terjadi (r = b₁·s_x/s_y = 3 melanggar syarat −1 ≤ r ≤ 1 → tidak ada jawaban yang valid)', 'r = +3', 'r = +1', 'r = −1'],
    a: 0,
    w: 'Rumus r = b₁ · (s_x / s_y). Jika b₁ = 3 dan s_y/s_x = 1, maka r = 3, padahal korelasi mutlak berada di [−1, 1]. Jadi kombinasi angka tersebut mustahil (Jawaban tidak ada).'
  },
  {
    t: 'regresi',
    q: 'Pada regresi linier sederhana dengan SST = 200 dan SSE = 30, nilai koefisien determinasi R² dan maknanya adalah…',
    o: ['R² = 0,85 (85% variasi Y dapat dijelaskan oleh model linier X)', 'R² = 0,15 (15% variasi Y dijelaskan oleh model)', 'R² = 0,85 (slope garis regresi adalah 0,85)', 'R² = 6,67 (model sangat cocok)'],
    a: 0,
    w: 'R² = 1 − SSE/SST = 1 − 30/200 = 0,85. Untuk regresi linier sederhana, R² = r² dan berada di antara 0 dan 1.'
  },
  {
    t: 'regresi',
    q: 'Untuk melinierkan model eksponensial y = α · e^(βx) agar dapat ditaksir dengan regresi linier sederhana, transformasi yang tepat adalah…',
    o: ['y* = ln(y) terhadap x (menjadi ln y = ln α + βx)', 'y* = 1/y terhadap x', 'y* = ln(y) terhadap x* = ln(x)', 'y* = √y terhadap x²'],
    a: 0,
    w: 'Model eksponensial y = αe^(βx) dilinierkan dengan ln y = ln α + βx. Sedangkan model pangkat y = αx^β memakai ln y vs ln x.'
  },
  {
    t: 'regresi',
    q: 'Jika garis regresi linier memiliki slope negatif (misal ŷ = 42,17 − 6,95x), maka pernyataan yang PASTI benar mengenai korelasi r adalah…',
    o: ['Koefisien korelasi r bernilai negatif (−1 ≤ r < 0)', 'Koefisien korelasi r bernilai positif', 'Koefisien determinasi R² bernilai negatif', 'SSE lebih besar dari SST'],
    a: 0,
    w: 'Tanda r selalu sama dengan tanda b₁ karena r = b₁·(s_x/s_y) dan s_x, s_y > 0. Sementara R² = r² ≥ 0 dan 0 ≤ SSE ≤ SST.'
  }
];
