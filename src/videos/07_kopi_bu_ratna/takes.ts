// Continuous camera takes for "Kopi Gratis Bu Ratna" (9 Des 2026)
// Aturan KOREKSI tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3):
//   - 1 DUNIA (warung kopi kampung) + 4 ZONA + 3 perubahan waktu
//     (sore golden -> pagi day -> sore golden -> kilas balik workshop
//     -> sore golden). Bukan "minimal 2 lokasi" (aturan lama itu SALAH).
//   - 1 beat = 2-4 framing; total 27 framing, rata-rata 2,15 dtk/framing
//     (referensi: 20-39 framing, median ~3,1 dtk).
//   - Rotasi skala: 6 dari 7 ukuran dipakai (ECU, CU, MCU, MS, FS, WS;
//     tanpa EWS — over-shoulder di sini MCU fov 30, pola Keranjang).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maks. 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//     Engine TIDAK PUNYA dissolve — jangan tulis dissolve di sini.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (hold + push creep, tanpa move eksplisit): 9/27 framing (33%).
//     Move eksplisit: arc x8, dolly x8, pullpush x2, crane x1 (tanpa whip —
//     whip "aim leads" menarik aim kamera sebelum subjek teleport, sehingga
//     pipi subjek keluar frame di frame hold terakhir; dolly menggerakkan
//     aim+posisi bersama sehingga subjek tetap di frame. F18/F19/F20 pakai
//     smooth: 0 agar jendela averaging camAt tidak mengintip transisi;
//     F18 (subjek melaju) pakai track: 2 agar anchor tidak tertinggal).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1+Z2     WS  grup az 25 el 9 hold      -> MCU ratna az -20 el 5 arc
//                         -> ECU toples az 60 el 2 dolly (WS grup: Ratna di kasir +
//                            pelanggan duduk di teras — grup 6 m sehingga kamera WS
//                            mundur ~10 m; WS 1 orang di engine hanya ~3,4 m.
//                            az 25 (bukan 10): tiang listrik kit di (-20, 12,6) tepat
//                            di depan kamera az 10 — tiang raksasa di tengah frame.
//                            az 25 menggeser kamera 3,2 m ke timur, tiang jadi bingkai
//                            tepi kiri. ECU toples az 60: dari samping, agar wajah
//                            Ratna tidak tepat di belakang toples kaca — kalau az 0,
//                            wajah + gelas terlihat SEOLAH di dalam toples.
//                            el 9 (bukan 5): menunduk memotong langit mati — langit
//                            kosong di F01 tinggal ~15% + terisi kanopi pohon tinggi
//                            di belakang warung (TallTree, set.tsx). el 5 memberi
//                            langit biru kosong ~40% + awan elips datar.
//   tokoh      Z1 kasir  MS  az 15  el 4  hold          -> CU kopi az -25 el 20 dolly
//                         (el 20: kamera menunduk ke gelas di atas kasir — el 0
//                          membuat papan KOPI GRATIS mendominasi frame)
//                         -> CU ratna az -5 el 7 arc
//   korban1    Z2 teras  FS  az 5   el 5  hold          -> MCU pelanggan az -15 el 5 arc
//                         -> MCU pelanggan az -88 el 4 pullpush (OVER-SHOULDER: kamera
//                            di belakang Ratna, az -85, fov 30; punggung/bahu Ratna
//                            ~0,57 m di luar sumbu — sepotong kepala di tepi kiri frame.
//                            az -83 menaruh SETENGAH kepalanya di frame (EDGE x23);
//                            az -95 mengeluarkannya sepenuhnya (bukan over-shoulder).
//                            EDGE warning di sini EXPECTED (over-shoulder = kepala
//                            di tepi), seperti di Keranjang v2.
//                            sy -0,3: kaki pelanggan + alas kursi di bawah frame
//                            menumpuk jadi blob hitam besar di kanan bawah
//                            (still F09 lama) — sy menggeser framing ke bawah
//                            sehingga kaki/alas keluar frame, wajah tetap aman
//                            di tengah frame. JANGAN naikkan sy: blob kembali.
//   korban2    Z2 teras  MCU koordinator az 25 el 6 hold -> ECU kopi2 az -10 el 15 dolly
//                         -> CU koordinator az -30 el 8 pullpush
//   bukti      Z1 kasir  MS  az -20 el 4  hold          -> CU ratna az 15 el 0 arc
//                         -> ECU toples az 60 el 0 dolly (sama seperti F3: az 60)
//   selidik    Z4 balik  WS  az -15 el 6  hold         -> CU ratna az -35 el 2 arc
//                         (Ratna mengintip dari sudut barat warung; az -15: kamera
//                          di barat-daya, warung + kasir/toples di latar belakang.
//                          az 45 SALAH: warung keluar frame, Ratna tampak berdiri
//                          sendirian di lapangan — still F16 membuktikannya)
//   temu       Z3 jalan  WS  az 0   el 7  hold          -> MS rudi az -15 el 2 dolly
//                         -> MS rudi az 20 el 5 dolly (kamera mengikuti Rudi pergi)
//                            el 7 (bukan 3): menunduk memotong langit mati di atas
//                            atap warung — langit tinggal ~15% + terisi kanopi
//                            pohon tinggi (TallTree, set.tsx).
//   penjelasan Z1 kasir  MS ratna az 15 el 6 hold       -> MS rudi az -10 el -4 arc
//                         (KILAS BALIK workshop: Rudi rebah kehujanan, low angle)
//                         -> MCU ratna+rudi az 20 el 2 dolly (kilas balik: Ratna
//                            memberinya kopi) -> CU ratna az 15 el 4 arc pada kata
//                            "Sejak" (46,69 dtk — tepat saat kilas balik berakhir
//                            dan TOD kembali golden: toples kini penuh)
//   end        Z2 teras  FS  grup az 18 el 0 crane 2   -> MS grup az 18 el 2 dolly
//                         -> MCU rudi+koordinator az 10 el 5 arc (2-shot: koordinator
//                            di samping Rudi — MCU 1 orang memotong wajahnya di tepi.
//                            FS bukan WS: WS grup (lebar 3,1 m) membuat orangnya kecil
//                            (~15% tinggi frame) dan 2/3 frame bawah jadi trotoar kosong;
//                            crane 8 memperparah (kamera menunduk 10°) — still F25
//                            membuktikannya. FS + crane 4 = rombongan terlihat + crane
//                            tetap terasa. Wide/establishing video ini tetap F1 (WS grup).
//                            az 18 (bukan -18): kamera di tenggara rombongan, melihat
//                            ke barat-laut — dinding warung + papan menu jadi latar,
//                            langit tinggal sedikit di atas atap. az -18 melihat ke
//                            timur-laut: latarnya lapangan hijau kosong + langit biru
//                            ~45% + awan elips raksasa (still F25 lama). F26 ikut +18
//                            agar latarnya konsisten dengan F25.)
// Zona: Z1 kasir/depan warung, Z2 teras (meja T1/T2), Z3 jalan (lajur z 14,6),
// Z4 balik warung (sudut barat, x -29,3). Pindah zona 7x. Waktu: sore
// (golden) -> pagi (day) -> sore (golden) -> kilas balik (workshop) -> sore.
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/temu/end),
// low angle ✓ (penjelasan F22 el -4), high angle/crane ✓ (crane 2 end,
// el 5-6 hook/selidik), over-shoulder ✓ (korban1 F9 MCU fov 30),
// ECU insert prop ✓ (hook F3 + bukti F15 ECU toples, ecu: true).
//
// ECU pada prop memakai rect GROUP (single=false untuk non-char) —
// framing ketat yang benar; opsi ecu: true membebaskan checker head-box.
// Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya di
// dekat dinding warung dan meja teras).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // toples koin di atas kasir (-24, 2.6), pusat y 1,13.
  // Rect HARUS mencakup toples UTUH (badan kaca 0,26 + tutup 0,28 + tinggi
  // 0,38) + sedikit konteks kasir: rect lama [0,16, 0,18, 0,16] = tepat
  // sebesar toples -> solver ECU menaruh kamera ~0,8 m dan dinding kaca
  // memenuhi frame (still F03/F15: silinder pink blur raksasa, toples
  // tidak terbaca). Rect 0,30/0,32/0,30 memundurkan kamera ~1,5 m
  // sehingga toples terbaca sebagai toples kaca di atas kasir (tutup +
  // badan + dasar + kasir di bawahnya), bandingkan ECU referensi
  // (ref05 display pompa, ref01 ECU emas): prop tajam + berkonteks.
  toples: [[-24, 1.13, 2.6], [0.3, 0.32, 0.3]],
  // 2 gelas kopi di ujung barat kasir (rapat, agar CU-nya ketat — rect
  // selebar seluruh counter membuat kamera mundur 4,25 m dan papan KOPI
  // GRATIS mendominasi). Rect HARUS sesuai bentang ASLI gelas (piring +
  // gagang): 0,54 m, bukan 0,36 m — rect yang terlalu sempit membuat
  // gelas terpotong tepi frame (still F05). Pusat (-24,55, 2,53): 0,4 m
  // di barat toples, di luar footprint-nya.
  kopi: [[-24.55, 1.06, 2.53], [0.27, 0.06, 0.1]],
  // 1 gelas di meja teras T2 (ECU = 1 gelas; rect 2 gelas membuat kamera
  // mundur 1,8 m dan gelasnya kecil)
  kopi2: [[-15.8, 0.82, 4.8], [0.12, 0.06, 0.12]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 KASIR + Z2 TERAS (sore, golden): WS grup (Ratna di kasir + pelanggan duduk di teras) sebagai establishing warung, lalu MCU Ratna saat "kopi", ECU toples kosong saat "tidak ada yang pernah membayarnya"',
    keys: [
      K(R.hook, ['ratna', 'pelanggan'], 'WS', 25, 9, 55, {push: 1.04, arc: 0}),
      K(T('hook', 'di'), 'ratna', 'MCU', -20, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0}),
      K(T('hook', 'tidak'), 'prop:toples', 'ECU', 60, 2, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 KASIR (pagi, day): MS Ratna membuka warung, CU gelas+gorengan saat "Kopi,", CU Ratna tersenyum saat "senyum"',
    keys: [
      K(R.tokoh, 'ratna', 'MS', 15, 4, 44, {push: 1.05, arc: 0}),
      K(T('tokoh', 'Kopi,'), 'prop:kopi', 'CU', -25, 20, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
      K(T('tokoh', 'senyum'), 'ratna', 'CU', -5, 7, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06, arc: 0}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 TERAS: FS pelanggan duduk di meja T1 + Ratna di samping meja, MCU pelanggan saat "memesan", MCU over-shoulder dari belakang Ratna saat "siapa yang bayar kopi ini?"',
    keys: [
      K(R.korban1, ['pelanggan', 'ratna'], 'FS', 5, 5, 50, {push: 1.04, arc: 0}),
      K(T('korban1', 'memesan'), 'pelanggan', 'MCU', -15, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08, arc: 0}),
      K(T('korban1', 'siapa'), 'pelanggan', 'MCU', -85, 4, 30, {move: 'pullpush', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, sy: -0.3}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z2 TERAS: MCU koordinator menghitung di meja T2, ECU gelas-gelas saat "tiga puluh gelas", CU koordinator khawatir saat "warung ini pasti rugi"',
    keys: [
      K(R.korban2, 'koordinator', 'MCU', 25, 6, 40, {push: 1.05, arc: 0}),
      K(T('korban2', 'tiga'), 'prop:kopi2', 'ECU', -10, 15, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
      K(T('korban2', 'gratis'), 'koordinator', 'CU', -30, 8, 40, {move: 'pullpush', lead: 0.2, dur: 0.8, push: 1.06, arc: 0}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z1 KASIR: MS Ratna di kasir, CU Ratna memeriksa toples saat "kosong.", ECU toples kosong saat "tidak ada yang membayar"',
    keys: [
      K(R.bukti, 'ratna', 'MS', -20, 4, 44, {push: 1.05, arc: 0}),
      K(T('bukti', 'kosong.'), 'ratna', 'CU', 15, 0, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06, arc: 0}),
      K(T('bukti', 'tidak', 2), 'prop:toples', 'ECU', 60, 0, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z4 BALIK WARUNG: WS Ratna mengintip dari sudut barat warung, CU wajahnya mengintip saat "menunggu siapa yang mengisi toples itu"',
    keys: [
      K(R.selidik, 'ratna', 'WS', -15, 6, 50, {push: 1.04, arc: 0}),
      K(T('selidik', 'menunggu'), 'ratna', 'CU', -35, 2, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0}),
    ],
  },
  {
    name: 'temu',
    why: 'Z3 JALAN -> Z1 KASIR: WS Rudi masuk naik skuter di jalan, MS Rudi menyelipkan uang di kasir saat "Rudi", MS dolly mengikuti Rudi pergi saat "pergi tanpa memesan"',
    keys: [
      K(R.temu, 'rudi', 'WS', 0, 7, 50, {push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'Rudi'), 'rudi', 'MS', -15, 2, 44, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'pergi'), 'rudi', 'MS', 20, 5, 44, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, smooth: 0}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 KASIR + kilas balik Z3 JALAN: MCU Ratna bercerita, MS low-angle Rudi rebah kehujanan (TOD workshop), CU Ratna memberinya kopi (kilas balik), CU Ratna di kasir saat "membayar" (kembali golden, toples penuh)',
    keys: [
      K(R.penjelasan, 'ratna', 'MS', 15, 6, 44, {push: 1.05, arc: 0}),
      K(T('penjelasan', 'kehujanan'), 'rudi', 'MS', -10, -4, 44, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0}),
      K(T('penjelasan', 'memberinya'), ['ratna', 'rudi'], 'MCU', 20, 2, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.02, arc: 0}),
      K(T('penjelasan', 'Sejak'), 'ratna', 'CU', 15, 4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06, arc: 0}),
    ],
  },
  {
    name: 'end',
    why: 'Z2 TERAS (sore, golden): FS crane-up keempatnya duduk bersama di teras, MS rombongan saat "kali ini", MCU Rudi tersenyum saat "duduk bersama mereka"',
    keys: [
      K(R.end, ['ratna', 'pelanggan', 'koordinator', 'rudi'], 'FS', 18, 0, 50, {crane: 2, push: 1.04, arc: 0}),
      K(T('end', 'dan'), ['ratna', 'pelanggan', 'koordinator', 'rudi'], 'MS', 18, 2, 50, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0}),
      K(T('end', 'duduk'), ['rudi', 'koordinator'], 'MCU', 10, 5, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.07, arc: 0}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 38.17, a: 0.012, z: 0.012}, // Rudi menyelipkan uang ke toples (temu)
  {t: 46.69, a: 0.01, z: 0.01},   // "Sejak itu" — toples kini penuh (penjelasan)
  {t: 55.65, a: 0.01, z: 0.01},   // "duduk" — rombongan tertawa (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
