// stage.ts — Kopi Gratis Bu Ratna (9 Des 2026)
// 3D Engine v1 · 1 DUNIA (warung kopi kampung, KampungWorld) + 4 ZONA +
// 3 perubahan waktu (sore golden -> pagi day -> sore golden -> kilas balik
// workshop -> sore golden). Zona: Z1 kasir/depan warung, Z2 teras (meja),
// Z3 jalan (skuter Rudi), Z4 balik warung (Ratna mengintai).
//
// Peta dunia (KampungWorld): warung x -29..-19 (fasad z 1,2..1,7), jalan
// z 12..21 (lajur z 14,6), bengkel x 21 (latar jauh). Kasir/meja di depan
// warung: counter (-24, 2,6), meja teras T1 (-18, 5,6) + T2 (-15,5, 5,0).
// Ratna berdiri DI BELAKANG counter di z 1,95 (celah 0,55 m antara fasad
// dan counter; checker PS butuh >=0,16 m dari kotak — 1,86 < 1,95 < 2,09).
// Kursi (sit: hip 0,5 m): A (-18, 4,4) B (-17,1, 4,7) C (-18, 6,9)
// D (-15,5, 3,9) E (-14,9, 4,1). Orang duduk TIDAK boleh di dalam kotak
// meja (kaki di luar footprint meja) — dicek: semua kursi >=0,55 m dari
// tepi meja. Karakter engine selalu menghadap kamera (billboard) — arah
// hadap diatur lewat gaze, bukan posisi.
//
// Skuter Rudi (kit <Scooter>): temu lf 0-60 masuk lewat jalan, parkir
// (-19, 10,8) lf 60-166, pergi lf 166-211. Rudi: naik skuter lf<60,
// berdiri di kasir lf 60-166 (cut menyembunyikan teleport), naik lagi
// lf>=166. Kilas balik (penjelasan lf 37-137): Rudi rebah di pinggir
// jalan (-10, 13,2), skuter parkir (-8,5, 13,8), Ratna menghampiri.

import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze, carOn, type Key} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SCOOTER, seatOnScooter} from '../../engine/kits/spbu/spbuData';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** level isi toples koin 0..1 (0 = kosong, 1 = penuh) */
  jarLevel: number;
};

type V3 = [number, number, number];
const CYAN = '#2bb5c9', ORANGE = '#e8662a';
/** a scooter standing still */
const park = (p: V3, ry: number, col: string, box?: string, fuel = 0.7): CarP => ({p, ry, col, box, fuel, kind: 'scooter', hl: SCOOTER.hl, hw: SCOOTER.hw});
/** a scooter on a path (frames, x, z keys): yaw follows the path */
const ride = (keys: Key[], lf: number, col: string, box?: string, fuel = 0.7): CarP => ({...carOn(keys, lf, col, 0), box, fuel, kind: 'scooter', hl: SCOOTER.hl, hw: SCOOTER.hw});
/** the rider of a scooter pose */
const rider = (who: PersonP['who'], c: CarP, o: Partial<PersonP> = {}): PersonP => ({who, p: seatOnScooter(c), sit: true, inCar: true, view: 'side', dir: Math.cos(c.ry ?? 0) >= 0 ? 1 : -1, act: 'idle', ...o});

// linear walk helper: [x, z0] -> [x, z1] over local frames [a, b]
function walkP(x: number, z0: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x, 0, z0 + (z1 - z0) * u];
}

// skuter temu: masuk jalan (lf 0-50) -> belok ke apron (50-60) -> parkir
// (60-166) -> pergi (166-211). Rudi naik skuter lf<60 dan lf>=166.
const TEMU_RIDE: Key[] = [[0, -28, 14.6], [50, -19, 14.6], [60, -19, 10.8], [166, -19, 10.8], [211, -14, 13.5]];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 17;
  let jarLevel = 0;

  if (shot === 'hook') {
    // Z1 KASIR + Z2 TERAS (sore, golden): Ratna di balik counter, toples
    // kosong; seorang pelanggan duduk di meja teras (latar) — dia figuran
    // di sini (baru bertanya di korban1). Dia membuat F1 (WS grup) jadi
    // establishing yang benar: grup membentang 6 m (x -24..-18) sehingga
    // kamera WS mundur ~10 m dan seluruh depan warung + teras terlihat.
    // (WS 1 orang di engine hanya ~3,4 m — terlalu dekat untuk establishing.)
    P.push(
      {
        who: 'ratna',
        p: [-24, 0, 1.95],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('hook', 'tapi'), 'shrug', 'confused'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'pelanggan',
        p: [-18, 0, 4.4],
        sit: true,
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-24, 1.0, 1.95],
      },
    );
  } else if (shot === 'tokoh') {
    // Z1 KASIR (pagi, day): Ratna membuka warung
    clock = 6;
    P.push({
      who: 'ratna',
      p: [-24, 0, 1.95],
      ...seq(lf, [
        [0, 'present', 'happy'],
        [W('tokoh', 'Kopi,'), 'point', 'happy'],
        [W('tokoh', 'semuanya'), 'wink', 'happy'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'korban1') {
    // Z2 TERAS: pelanggan duduk di meja T1 (kursi A), Ratna di samping meja
    P.push(
      {
        who: 'pelanggan',
        p: [-18, 0, 4.4],
        sit: true,
        talk: true,
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('korban1', 'bertanya:'), 'point', 'surprised'],
          [W('korban1', 'siapa'), 'shrug', 'confused'],
        ]),
        gaze: [-19.3, 1.2, 5.0],
      },
      {
        who: 'ratna',
        p: [-19.3, 0, 5.0],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('korban1', 'siapa'), 'shrug', 'confused'],
        ]),
        gaze: [-18, 1.0, 4.4],
      },
    );
    K.push(park([-13, 0, 10.8], Math.PI / 2, CYAN, ORANGE));
  } else if (shot === 'korban2') {
    // Z2 TERAS: koordinator duduk di meja T2 (kursi D) menghitung;
    // pelanggan tetap duduk di T1 (latar), Ratna di kasir
    P.push(
      {
        who: 'koordinator',
        p: [-15.5, 0, 3.9],
        sit: true,
        ...seq(lf, [
          [0, 'think', 'worried'],
          [W('korban2', 'tiga'), 'point', 'worried'],
          [W('korban2', 'pasti'), 'shrug', 'worried'],
        ]),
        gaze: [-15.5, 0.85, 5.0],
      },
      {
        who: 'pelanggan',
        p: [-18, 0, 4.4],
        sit: true,
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [-15.5, 1.0, 3.9],
      },
      {
        who: 'ratna',
        p: [-24, 0, 1.95],
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [-18, 1.0, 4.4],
      },
    );
    K.push(park([-13, 0, 10.8], Math.PI / 2, CYAN, ORANGE));
  } else if (shot === 'bukti') {
    // Z1 KASIR: Ratna memeriksa toples — kosong
    P.push({
      who: 'ratna',
      p: [-24, 0, 1.95],
      ...seq(lf, [
        [0, 'think', 'suspicious'],
        [W('bukti', 'kosong.'), 'present', 'surprised'],
        [W('bukti', 'Tidak'), 'shrug', 'confused'],
      ]),
      gaze: [-24, 1.1, 2.6],
    });
  } else if (shot === 'selidik') {
    // Z4 BALIK WARUNG: Ratna mengintip dari sudut barat warung (x -29,3)
    // ke arah toples di kasir; 0,68 m di luar sumbu pandang kamera
    // over-shoulder (aturan Keranjang: >=0,4 m).
    P.push({
      who: 'ratna',
      p: [-29.3, 0, 3.9],
      ...seq(lf, [
        [0, 'lookSide', 'suspicious'],
        [W('selidik', 'menunggu'), 'think', 'determined'],
      ]),
      gaze: [-24, 1.1, 2.6],
    });
  } else if (shot === 'temu') {
    // Z3 JALAN -> Z1 KASIR: Rudi masuk naik skuter, menyelipkan uang
    // ke toples, pergi tanpa memesan. Ratna TIDAK ada (tak terlihat).
    clock = 16.83;
    const sc = ride(TEMU_RIDE, lf, CYAN, ORANGE);
    K.push(sc);
    if (lf < 60 || lf >= 166) {
      P.push(rider('rudi', sc, {expr: 'happy', gaze: 'cam'}));
    } else {
      // di kasir: menyelipkan uang ke toples (lf 93 = kata "menyelipkan"),
      // lalu menoleh memastikan tak ada yang melihat
      P.push({
        who: 'rudi',
        p: [-22.8, 0, 3.6],
        ...seq(lf, [
          [60, 'idle', 'happy'],
          [93, 'present', 'happy'],
          [123, 'lookSide', 'happy'],
        ]),
        gaze: [-24, 1.1, 2.6],
      });
    }
    // toples terisi bertahap saat Rudi menyelipkan uang (lf 93-130)
    jarLevel = lf < 93 ? 0 : sm01(cl((lf - 93) / 37, 0, 1));
  } else if (shot === 'penjelasan') {
    // Z1 KASIR + kilas balik Z3 JALAN (TOD workshop lf 37-137):
    // F21 Ratna bercerita di kasir -> F22/F23 kilas balik (Rudi rebah
    // kehujanan, Ratna memberinya kopi) -> F24 kembali ke kasir, toples
    // kini penuh koin. Semua pindah posisi terjadi tepat pada cut.
    jarLevel = 1;
    if (lf < 37) {
      P.push({
        who: 'ratna',
        p: [-24, 0, 1.95],
        talk: true,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('penjelasan', 'dulu'), 'point', 'happy'],
        ]),
        gaze: 'cam',
      });
    } else if (lf < 137) {
      // kilas balik: Rudi rebah di pinggir jalan, skuter di sampingnya
      K.push(park([-8.5, 0, 13.8], Math.PI / 2, CYAN, ORANGE));
      P.push({
        who: 'rudi',
        p: [-10, 0, 13.2],
        ...seq(lf, [
          [37, 'slump', 'tired'],
          [108, 'lookSide', 'surprised'],
        ]),
        gaze: [-10.8, 1.0, 12.4],
      });
      if (lf >= 98) {
        // Ratna datang membawa kopi (F23)
        P.push({
          who: 'ratna',
          p: [-10.8, 0, 12.4],
          ...seq(lf, [[98, 'present', 'happy']]),
          gaze: [-10, 1.0, 13.2],
        });
      }
    } else {
      P.push({
        who: 'ratna',
        p: [-24, 0, 1.95],
        ...seq(lf, [[137, 'point', 'proud']]),
        gaze: [-24, 1.1, 2.6],
      });
    }
  } else if (shot === 'end') {
    // Z2 TERAS (sore, golden): semuanya duduk bersama minum kopi gratis.
    // Ratna + pelanggan di meja T1 (kursi A/B), Rudi + koordinator di
    // meja T2 (kursi D/E). Rudi duduk menghadap kamera, tersenyum.
    jarLevel = 1;
    P.push(
      {
        who: 'ratna',
        p: [-18, 0, 4.4],
        sit: true,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('end', 'tersenyum.'), 'wink', 'happy'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'pelanggan',
        p: [-17.1, 0, 4.7],
        sit: true,
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('end', 'tersenyum.'), 'bounce', 'happy'],
        ]),
        gaze: [-18, 1.0, 4.4],
      },
      {
        who: 'rudi',
        p: [-15.5, 0, 3.9],
        sit: true,
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('end', 'duduk'), 'wink', 'smug'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'koordinator',
        p: [-14.9, 0, 4.1],
        sit: true,
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('end', 'tersenyum.'), 'cheer', 'happy'],
        ]),
        gaze: [-15.5, 1.0, 3.9],
      },
    );
    K.push(park([-13, 0, 10.8], Math.PI / 2, CYAN, ORANGE));
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    jarLevel,
  };
}
