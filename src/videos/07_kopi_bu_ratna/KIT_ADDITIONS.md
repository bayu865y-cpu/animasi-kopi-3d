# Kit additions — "Kopi Gratis Bu Ratna" (07_kopi_bu_ratna)

Video stok #3 (9 Des 2026): kopi gratis jam 5 sore ternyata dibayar lewat
toples oleh Rudi si ojol yang dulu ditolong Ratna. Naskah Al sendiri
(138 kata, 9 shot, 57,97 dtk, 1739 frame, pace 2,38 kata/detik).
Mengikuti aturan koreksi tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN
§3.2/§3.3): 1 dunia + 4 zona + 3 perubahan waktu, 27 framing (2,15 dtk/
framing), 6 dari 7 ukuran, push-in 33% (maks ~50%).

## Aturan yang dipakai (dari tonton ulang)

- **Tempat: 1 dunia + minimal 3 zona + minimal 1 perubahan waktu/cuaca.**
  Dunia video ini: warung kopi kampung (KampungWorld). Zona: Z1 kasir/
  depan warung, Z2 teras (meja T1/T2), Z3 jalan (lajur z 14,6), Z4 balik
  warung (sudut barat, x -29,3). Pindah zona 7x. Perubahan waktu: sore
  golden (hook, jam 5) -> pagi day (tokoh, jam 6) -> sore golden
  (korban1-temu, jam 5) -> kilas balik workshop (penjelasan "dulu",
  gelap/dingin) -> sore golden (penjelasan akhir + end, "besoknya").
- **Framing: 1 beat = 2-4 framing, total 20-39 per video, ~3 dtk/framing.**
  Video ini: 27 framing, rata-rata 2,15 dtk/framing (57,97 dtk / 27).
  Ukuran: ECU, CU, MCU, MS, FS, WS (6/7 — tanpa EWS; over-shoulder di
  sini MCU fov 30, pola Keranjang).
- **Variasi shot yang jujur:** 2 framing berurutan harus beda minimal 1
  dari skala/sudut/gerak; boleh mirip bila subjek/detail berubah, maks.
  2 berturut-turut, lalu wajib ganti. Yang dilarang: 3+ framing
  berturut-turut yang sama persis, dan pola yang sama untuk semua shot.
- **Kosakata move:** `move` hanya 'arc' | 'pullpush' | 'pan' | 'dolly' |
  'whip'; push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan
  move. Push-in (hold + push creep): 9/27 framing (33%). Move eksplisit:
  arc x8, dolly x8, pullpush x2, whip x0, crane x1.
- **Engine v1 TIDAK PUNYA dissolve** — gaya A di engine = take panjang
  dengan travelling internal antar key, bukan dissolve.
- **Caption 1-2 kata** (engine sudah benar); kata kunci kuning BELUM ADA
  di engine 3D — jangan pakai kuning di 3D sampai diimplementasi.
- **Suara DITUNDA** (perintah L 05:32 WIB) — video bisu dulu; audio/
  narasi dikerjakan nanti setelah videonya bagus.

## New props (story-local, set.tsx)

- **CounterProp** — meja kasir kayu di depan warung (-24, 2,6):
  badan 2,0×0,95×0,7 + papan atas + papan "KOPI GRATIS JAM 5" (teks
  dunia, canvas texture, pola kit `signTex`). Footprint x -25..-23,
  z 2,25..2,95 — tercatat di `solids.ts` sebagai 'counter warung'.
- **CoinJarProp** — toples kaca di atas kasir (-24, 2,6), tutup kayu,
  tumpukan koin emas 0-9 sesuai `st.jarLevel` (0 = kosong saat bukti,
  terisi bertahap saat temu lf 93-130, penuh di penjelasan/end).
  Dicatat di `takes.ts` PROPS sebagai `toples` (pusat y 1,11).
- **CoffeeCups** — gelas kopi (cangkir + kopi + piring) + piring
  gorengan di kasir; 2 gelas di tiap meja teras. Cluster tercatat di
  PROPS: `kopi` (kasir, pusat y 1,0), `kopi2` (meja T2, pusat y 0,82).
- **TableProp + StoolProp** — 2 meja bundar (r 0,55, tinggi 0,75) di
  (-18, 5,6) dan (-15,5, 5,0) + 5 kursi (dudukan y 0,48 — cocok dengan
  pose `sit` hip 0,5 m). Meja tercatat di `solids.ts` ('table1',
  'table2'); kursi TIDAK didaftarkan (kecil — orang duduk DI ATASNYA;
  mendaftarkannya akan membuat checker mengira orang menembus kursi).
- **MenuBoard** — papan menu kopi di dinding depan warung (-21, 2,3):
  "MENU KOPI / KOPI TUBRUK 5K / KOPI SUSU 7K / TEH MANIS 4K /
  GORENGAN 2K" (canvas texture, pola kit `signTex`). Kritik #8.
- **Kettle + Thermos** — ceret tembaga (badan + cerat + gagang) dan
  termos merah di ujung timur kasir (-23,05, 2,85 / 2,35). Duduk di
  atas counter (solid 'counter warung') — tidak perlu solid baru.
  Kritik #8.
- **HangingCups** — rak kayu + 3 gelas gantung di dinding barat warung
  (-29,12, 2,0, 3,5), di luar solid 'bldg warung' (x -29). Kritik #9
  (identitas Z4 "sudut dapur").

## Reused (dari kit)

- **`<KampungWorld>`** — warung "WARUNG BU RATNA" + bengkel (latar jauh),
  jalan, pohon, tiang listrik. Pertama kali dipakai sebagai dunia utama
  video stok (sebelumnya hanya 02_ojol_telat).
- **`<Scooter>`** (kit) — skuter Rudi; masuk lewat jalan (temu),
  parkir (-13, 10,8), kilas balik parkir (-8,5, 13,8).
- **Karakter kampung** — `ratna`, `rudi`, `pelanggan`, `koordinator`
  (CHARACTERS_KAMPUNG.md); tidak ada karakter baru.

## Zones (1 dunia: warung kopi kampung)

- **Z1 kasir/depan warung** — hook, tokoh, bukti, penjelasan (F21, F24).
  Counter + toples + gelas; Ratna berdiri di celah 0,55 m antara fasad
  (z 1,7) dan counter (z 2,25) di z 1,95 (checker PS butuh >=0,16 m
  dari kotak: 1,86 < 1,95 < 2,09).
- **Z2 teras** — korban1, korban2, end. Meja T1/T2 + kursi; pelanggan
  duduk di kursi A, koordinator di kursi D, rombongan akhir di A/B/D/E.
  Semua kaki di luar footprint meja (>=0,55 m dari tepi meja).
- **Z3 jalan** — temu (Rudi masuk/pergi naik skuter), kilas balik
  penjelasan (Rudi rebah di pinggir jalan, Ratna menghampiri).
- **Z4 balik warung** — selidik. Ratna mengintip dari sudut barat
  (x -29,3, z 3,9) ke arah toples; 0,44 m di luar sumbu pandang kamera
  over-shoulder (aturan Keranjang: >=0,4 m).

## Daftar framing (27 framing — cek tetangga: tidak ada 3 yang sama)

| # | beat | zona | skala | az/el | gerak |
|---|---|---|---|---|---|
| 1 | hook | Z1+Z2 | WS grup | 25 / 9 | hold |
| 2 | hook | Z1 | MCU ratna | -20 / 5 | arc |
| 3 | hook | Z1 | ECU toples | 60 / 2 | dolly |
| 4 | tokoh | Z1 | MS ratna | 15 / 4 | hold |
| 5 | tokoh | Z1 | CU kopi | -25 / 20 | dolly |
| 6 | tokoh | Z1 | CU ratna | -5 / 7 | arc |
| 7 | korban1 | Z2 | FS grup | 5 / 5 | hold |
| 8 | korban1 | Z2 | MCU pelanggan | -15 / 5 | arc |
| 9 | korban1 | Z2 | MCU pelanggan | -85 / 4 | pullpush (over-shoulder) |
| 10 | korban2 | Z2 | MCU koordinator | 25 / 6 | hold |
| 11 | korban2 | Z2 | ECU kopi2 | -10 / 15 | dolly |
| 12 | korban2 | Z2 | CU koordinator | -30 / 8 | pullpush |
| 13 | bukti | Z1 | MS ratna | -20 / 4 | hold |
| 14 | bukti | Z1 | CU ratna | 15 / 0 | arc |
| 15 | bukti | Z1 | ECU toples | 60 / 0 | dolly |
| 16 | selidik | Z4 | WS ratna | -15 / 6 | hold |
| 17 | selidik | Z4 | CU ratna | -35 / 2 | arc |
| 18 | temu | Z3 | WS rudi | 0 / 7 | hold |
| 19 | temu | Z1 | MS rudi | -15 / 2 | dolly |
| 20 | temu | Z3 | MS rudi | 20 / 5 | dolly |
| 21 | penjelasan | Z1 | MCU ratna | 15 / 6 | hold |
| 22 | penjelasan | Z3 | MS rudi | -10 / -4 | arc (kilas balik, low angle) |
| 23 | penjelasan | Z3 | MCU ratna+rudi | 20 / 2 | dolly (kilas balik) |
| 24 | penjelasan | Z1 | CU ratna | 15 / 4 | arc |
| 25 | end | Z2 | FS grup | 18 / 0 | crane 2 |
| 26 | end | Z2 | MS grup | 18 / 2 | dolly |
| 27 | end | Z2 | MCU rudi | 10 / 5 | arc |

Angka referensi (pembanding): 20-39 framing per video, median ~3,1 dtk/
framing. Video ini: 27 framing, 2,15 dtk/framing — di dalam rentang
referensi, sedikit lebih cepat dari median (mendekati gaya B).

## Cek 7 cacat Keranjang v2 (9 Des 2026, still final dibaca satu per satu)

Temuan perbandingan langsung Keranjang v2 vs referensi — dicek di 12 still
Kopi (F01/F03/F05/F07/F09/F11/F15/F16/F18/F22/F23/F25):

1. **Ruang kosong (lantai kosong sepertiga bawah): ADA, diperbaiki.**
   F01/F07/F16/F18/F25 (WS/FS) + F22 (MS): sepertiga bawah = trotoar/
   jalan kosong. Perbaikan: el diturunkan di framing lebar — F01 9→5,
   F07 9→5, F16 10→6, F18 6→3, F25 el 2→0 + crane 4→2 — agar kamera
   lebih sejajar mata, pita lantai menyempit, langit/latar terisi.
   (Subjek tetap di tengah frame — solver memusatkan rect; el hanya
   mengubah tinggi kamera + rasio lantai/langit.) Verifikasi ulang
   dengan still F01/F07/F16/F18/F25 setelah perubahan.
2. **Caption menutupi subjek: MINOR — wajah & prop kunci bersih.**
   Caption (~70% tinggi frame) menutupi PAKAIAN/kaki di F09 (dress
   pelanggan), F16 (dress Ratna), F22 (kaki Rudi), F23 (dress Ratna +
   rompi Rudi), F18 (boks skuter). TIDAK menutupi wajah (semua wajah
   bersih) atau prop kunci (toples/gelas bersih di ECU/CU: F03/F05/
   F11/F15 caption jatuh di meja/kasir kosong). Tidak diubah — menggeser
   subjek ke atas pita caption butuh ubah rect y engine (kit-level),
   risikonya lebih besar dari cacatnya.
3. **Wajah tersembunyi: TIDAK ADA.** Tiap beat menampilkan wajah tokoh
   utama. Satu-satunya pengecualian F11 (ECU gelas — wajah koordinator
   hanya dagu di tepi atas), tapi beat korban2 menampilkan wajahnya di
   F10/F12. Tidak ada beat penuh dari belakang.
4. **Teks terbalik: TIDAK ADA.** "WARUNG BU RATNA" + "KOPI GRATIS JAM 5
   SORE" terbaca benar di semua sudut kamera yang dipakai (F01/F18).
   Tidak ada papan kosong.
5. **Prop berulang copy-paste: TIDAK ADA (tidak ada rak produk).**
   Warung ini tidak punya rak dagangan — propnya meja/kursi/gelas/
   toples (furnitur + prop hero, wajar sama). Papan tanda berisi teks,
   tidak ada yang kosong.
6. **Pose sama berulang: TIDAK ADA.** Ratna: di balik kasir / berdiri
   / mengintip / menyodorkan kopi / duduk. Rudi: naik skuter / rebah
   lemas / terkejut / duduk tersenyum. Pelanggan: duduk / bertanya
   (lengan terbuka). Koordinator: berdiri menghitung / duduk.
7. **Cahaya datar: SEBAGIAN — sudah berlapis, tidak diubah.**
   TOD golden (sore jam 5) memberi cahaya hangat + bayangan pohon/
   skuter/meja terlihat di still; kilas balik TOD 'workshop' lebih
   gelap/dingin (F22/F23) sehingga ada kontras waktu. Tidak seterang
   merata Keranjang v2 — tapi tetap lembut, tanpa satu sumber cahaya
   keras. MOOD 0,3→0,7 dipertahankan (mengubahnya butuh uji ulang
   seluruh pencahayaan).

8. **Set harus terbaca sebagai warung kopi: ADA, diperbaiki.**
   Kritik L: dinding + meja kayu bisa terbaca "gudang kayu". Sebelum
   perbaikan, penanda kopi hanya papan KOPI GRATIS + gelas + toples.
   Ditambah (set.tsx): papan MENU KOPI di dinding depan warung
   ("KOPI TUBRUK 5K / KOPI SUSU 7K / TEH MANIS 4K / GORENGAN 2K",
   terbaca penuh di F01, sebagian di F07/F18), ceret tembaga + termos
   merah di ujung timur kasir (terlihat di F01/F18, sengaja di luar
   frame ECU/CU ujung barat F03/F05/F15). Still F01 membuktikan: orang
   asing langsung bilang "warung kopi" (papan menu + papan KOPI GRATIS
   + gelas + toples + ceret/termos). Yang belum ada: asap/uap kopi dan
   biji kopi (efek/partikel belum ada di engine — dicatat, bukan
   dibiarkan kosong).
9. **Zona harus terasa beda: ADA, diperkuat.**
   Kritik L: 4 zona Keranjang terasa 1 tempat membosankan. Zona Kopi
   (nomor tetap Z1 kasir / Z2 teras / Z3 jalan / Z4 balik warung —
   pemetaan L Z1 jalan/Z3 kasir tidak dipakai karena staging sudah
   jadi; yang diperkuat identitas visualnya):
   - Z1 kasir: counter + toples + papan MENU KOPI + ceret/termos +
     papan KOPI GRATIS — warna dominan kayu oranye + papan hitam,
     cahaya golden sore, prop khas: toples koin + ceret.
   - Z2 teras: meja bundar + kursi + gelas di meja + papan menu di
     latar dinding — warna dominan cokelat meja + hijau lapangan,
     cahaya golden sore, prop khas: meja teras + gelas.
   - Z3 jalan: jalan aspal gelap + skuter biru + warung di latar —
     warna dominan aspal ungu-gelap + langit biru, cahaya golden,
     prop khas: skuter + boks oranye. Kilas balik Z3: TOD 'workshop'
     (gelap/dingin, jalan biru tua) — zona yang sama terasa beda
     waktu.
   - Z4 balik warung: dinding barat + rak gelas gantung (3 gelas di
     rak kayu, baru — tadinya dinding polos) + Ratna mengintip —
     warna dominan dinding oranye + atap teal, prop khas: rak gelas.
   Tiap zona punya prop khas + warna dominan + cahaya sendiri;
   penonton merasakan pindah tempat (kasir → teras → jalan → balik
   warung → kilas balik jalan gelap) walau satu warung.

## Perbaikan 3 cacat (9 Des 2026, still final dibaca satu per satu)

Al melihat sendiri 6 still Kopi (F01/F03/F09/F15/F18/F25) dan menemukan
3 cacat — diperbaiki SEBELUM render GitHub (supaya tidak mengulang
Keranjang: render dulu, ketahuan cacat sesudahnya).

1. **ECU toples tidak terbaca (PALING PENTING) — DIPERBAIKI.**
   Still F03/F15 lama: toples = silinder pink/ungu blur raksasa yang
   memenuhi frame + gelas putih kecil di tepi kiri; orang tidak bisa
   tahu itu toples koin kosong (padahal toples kosong = BUKTI UTAMA).
   Akar masalah: (a) rect prop di `takes.ts` PROPS.toples [0,16, 0,18,
   0,16] = tepat sebesar toples -> solver ECU menaruh kamera ~0,8 m
   dan dinding kaca memenuhi frame; (b) kaca #a8d4ee opacity 0,35
   + cahaya golden + counter oranye di belakangnya = pink.
   Perbaikan: rect -> [0,30, 0,32, 0,30] (toples utuh + sedikit konteks
   kasir; kamera mundur ~1,5 m); kaca -> #cfe6f2 opacity 0,28
   roughness 0,05 (hampir bening); pita label krem + label "KOIN"
   (canvas texture, menghadap az 60 — arah kamera ECU F03/F15).
   Patokan: ECU referensi (ref05 display pompa, ref01 ECU emas) — prop
   HARUS tajam + berkonteks, tidak pernah crop abstrak. Aturan baru:
   **rect ECU prop harus mencakup prop UTUH + konteks, bukan tepat
   sebesar prop** (rect yang terlalu rapat membuat kamera terlalu
   dekat dan prop jadi dinding blur). Verifikasi: still baru F03/F15.
   Efek samping: wajah Ratna kini masuk tepi frame di ECU (EDGE x19
   di hook2/bukti2 — lunak, bukan hard; wajahnya di tepi, bukan
   menutupi toples).

2. **Langit kosong di shot lebar — DIPERBAIKI.**
   Still F01/F18/F25 lama: ~30-40% atas = langit biru kosong + awan
   elips putih datar yang murahan; ~25-30% bawah = trotoar/jalan
   kosong; tokoh terjepit di pita tengah yang tipis. Akar masalah:
   (a) grup WS 6 m -> rentang vertikal frame ~10,7 m, sedangkan
   dinding warung hanya 3,5 m — langit/pavement pasti mendominasi;
   (b) pohon kit (skala 1, kanopi ~3 m) tersembunyi di balik atap.
   Perbaikan: `TallTree` (set.tsx, gaya kit Tree spbu.tsx — batang
   #6b4a32 + kanopi #4f9a45/#5fae52, skala ~2x, kanopi 5-6,5 m), 5
   pohon di sisi utara warung (z -4..-5,5) — tajuk naik di atas atap
   dan mengisi pita langit di F01/F18; el F01 5->9, F18 3->7
   (menunduk memotong langit mati); meja depan T3 (-20,5, 8,5) + 2
   kursi + 2 gelas sebagai foreground F01 (mengisi trotoar kosong
   bawah; solid 'table3' di solids.ts); az F25/F26 -18->+18 — kamera
   di tenggara rombongan melihat ke barat-laut, dinding warung +
   papan menu jadi latar (az -18 melihat ke timur-laut: latarnya
   lapangan hijau kosong + langit ~45% + awan elips raksasa).
   Target: langit kosong <=20% dan harus ada isinya (kanopi/atap).
   Verifikasi: still baru F01/F18/F25.

3. **Blob hitam aneh di F09 — DIPERBAIKI.**
   Still F09 lama: bentuk hitam besar di kanan bawah (seperti sepatu
   raksasa / bola hitam). Diagnosis terukur (skrip diag.ts — proyeksi
   charPts ke NDC pada rt 16,3): kamera F09 di (-21,16, 1,06, 5,15),
   kaki pelanggan + alas kursi A/B menumpuk di NDC y -0,65..-0,94
   (kaki pelanggan di (-0,23/-0,89) & (0,15/-0,89), alas kursi A di
   (-0,04/-0,87), alas kursi B di (0,73/-0,65)) — kamera rendah +
   dekat + menghadap tokoh duduk membuat kaki + alas kursi membesar
   dan bergabung jadi massa hitam di bawah frame. Wajah pelanggan
   sudah bagus — jangan rusak shot ini. Perbaikan: `sy: -0,3` pada
   key F09 (menggeser framing ke bawah sehingga kaki + alas kursi
   keluar dari bawah frame; wajah tetap aman di tengah frame, kepala
   Ratna tetap di tepi kanan sebagai over-shoulder). JANGAN naikkan
   sy: blob kembali. Aturan baru: **framing MCU tokoh duduk harus
   dicek kaki/alas kursinya** — kalau kaki masuk frame bawah dan
   membesar, pakai sy negatif (bukan ganti ukuran, karena CU akan
   membunuh efek over-shoulder). Verifikasi: still baru F09.

### Hasil verifikasi perbaikan (9 Des 2026, ~10:14 WIB)

- Still baru (skala 0,5, `out/stills-kopi-v2/`), dibaca satu per satu:
  F01 f0012 (langit ~15% + kanopi pohon di atas atap, foreground T3
  terisi), F03 f0150 + F15 f0860 (toples kaca kosong + label "KOIN"
  terbaca jelas — cacat 1 hilang di kedua ECU), F09 f0490 (blob
  hitam hilang; kaki kecil di tepi bawah; over-shoulder Ratna kini
  terasa), F18 f1060 (kanopi mengisi langit ~15%, Rudi + skuter
  jelas), F25 f1535 (latar dinding warung + pohon, langit ~15-20%).
  Ketiga cacat HILANG. Sisa minor (diterima): kaca toples masih
  sedikit pink (cahaya hangat di belakang); wajah Ratna masuk tepi
  frame di ECU (EDGE lunak); caption masih menutupi dress pelanggan
  (F09) dan sedikit menutupi skuter (F18); bawah F18 ~25% jalan
  aspal (terbaca sebagai jalan); awan elips masih terlihat kecil di
  pojok atas F01.
- `tsc --noEmit` bersih, 0 error. Gates PASS hard=0, waived=0,
  warnings=67 (EDGE lunak: bukti2 x19, hook2 x19, korban12 x21,
  tokoh1 x7, OFFC penjelasan0 x1).
- Test render 30 frame pertama (kode pasca-perbaikan): exit 0,
  `out/test-kopi-30.mp4`, 710.070 byte, h264 1080x1920 30fps,
  1,000 dtk, SHA-256
  `4e9bb93d1af3fb0fd9f6e09a359cd3594f643a19ab0c7e4b3dbb0796794cfa87`
  (file lama 613.034 byte SHA `666d4256…` tertimpa — jangan pakai).
- File sementara dibersihkan: `diag.ts` + `webpack.mjs` dihapus,
  `src/engine/tools/stills.mjs` dikembalikan ke
  `browserExecutable: '/usr/bin/google-chrome'`. Folder story kembali
  tepat 11 file. Naskah/timeline TIDAK diubah; tidak ada render
  penuh, repo, upload, atau audio.

## New camera patterns (untuk dipakai video berikutnya)

- **Over-shoulder MCU fov 30** (korban1 F9): subjek orang yang ditanya,
  kamera di belakang orang yang bertanya (az -85), fov 30 — punggung/
  bahu orang depan ~0,57 m di luar sumbu, sepotong kepala di tepi kiri
  frame. az -83 menaruh SETENGAH kepala orang depan di frame (gates
  EDGE x23); az -95 mengeluarkannya sepenuhnya — bukan over-shoulder
  lagi (still F09 membuktikannya: tidak ada Ratna sama sekali). EDGE
  warning di sini EXPECTED (over-shoulder = kepala di tepi frame),
  seperti di Keranjang v2 — jangan "memperbaiki" warning itu sampai
  efek over-shoulder-nya hilang. Verifikasi dengan still frame (gates
  tidak memeriksa ada/tidaknya orang depan di frame).
- **Kilas balik dalam satu beat** (penjelasan F22/F23): TOD 'workshop'
  (gelap/dingin) + zona berbeda (jalan) + staging berbeda (Rudi rebah)
  di tengah beat; TOD kembali 'golden' tepat pada cut F24. TOD di
  `look.ts` berbasis detik — pergantian harus tepat pada cut framing.
- **Toples berlevel** (stage `jarLevel` 0..1): prop yang berubah isi
  mengikuti narasi — kosong -> terisi bertahap (temu lf 93-130) -> penuh.
  Posisi prop tetap; yang berubah hanya isi di dalamnya.
- **Pose duduk di teras** (`sit: true`): kursi y 0,48 cocok dengan hip
  0,5 m; kaki orang duduk harus di luar footprint meja (solids) agar
  tidak kena PS. Karakter engine selalu menghadap kamera (billboard) —
  arah hadap diatur lewat `gaze`, bukan posisi.
- **Setiap key set `arc: 0`** (pola Keranjang v2 — ARC_DRIFT ±5°
  berbahaya di dekat dinding warung dan meja teras).
- **Rect prop harus RAPAT (temuan still video ini).** Solver kamera
  menyesuaikan jarak dengan LEBAR rect prop: rect selebar seluruh
  counter (1,5 m) membuat kamera CU mundur 4,25 m — papan KOPI GRATIS
  mendominasi frame, gelasnya kecil di tepi. Rect 2 gelas rapat (0,6 m)
  + el 20 (menunduk ke atas kasir) baru memberi CU gelas yang benar.
  ECU = 1 gelas (rect 0,24 m); rect 2 gelas (0,7 m) membuat kamera
  mundur 1,8 m dan gelasnya kecil.
- **ECU prop kaca: jangan dari azimuth yang menempatkan wajah orang
  tepat di belakang prop.** Toples kaca transparan + wajah Ratna di
  belakangnya (az 0) membuat wajah + gelas terlihat SEOLAH di dalam
  toples. Az 60 (dari samping, latar dinding warung) menghilangkan
  kebingungan itu.
- **WS 1 orang di engine hanya ~3,4 m** (rect WS single mengisi frame
  dengan badan orang) — terlalu dekat untuk establishing. Establishing
  yang benar butuh subjek GRUP yang membentang (F1: Ratna di kasir +
  pelanggan duduk di teras, 6 m → kamera WS ~10 m). Pelanggan di hook
  adalah figuran (baru bertanya di korban1).
- **Kamera vs subjek yang teleport / bergerak cepat** (temuan gates
  video ini — 3 bug kamera, semua diperbaiki tanpa mengubah naskah):
  - `smoothed()` mengambil sampel subjek dengan langkah 2/30 dtk —
    jendela ±10 frame (bukan ±5). Bila jendela itu mencapai frame saat
    subjek TELEPORT (pindah posisi mendadak), sampel pasca-teleport
    ikut dirata-rata dan anchor tertarik ke posisi baru → kamera
    bergerak sendiri selama hold → CROP. Obat: `track: 2` pada key
    sebelum teleport (jendela ±2 frame).
  - `camAt` merata-rata posisi kamera ±n frame (n = `smooth`, default
    5); jendela itu "mengintip" frame transisi berikutnya sebelum
    waktunya. Obat: `smooth: 0` pada key di sekitar transisi besar.
  - Move `whip` memakai "aim leads" (aim bergerak dulu, posisi
    menyusul) — buruk bila subjek teleport saat transisi: aim sudah
    pergi sebelum subjek pindah. Obat: pakai `dolly` (aim+posisi
    bergerak bersama) untuk transisi yang melibatkan teleport.
  - Subjek yang MELAJU (skuter) butuh `smooth: 0, track: 2` agar
    kamera tidak tertinggal ~0,9 m di belakangnya (kepala keluar
    frame ke kanan).
  - Checker melewati CROP/OCCL/FGBLOCK saat `moving=true` (transisi
    antar key) — hanya CAMIN yang tetap diperiksa. Jadi teleport
    HARUS terjadi di dalam jendela transisi (moving), bukan di frame
    hold.
