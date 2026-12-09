// Light story for "Kopi Gratis Bu Ratna" (9 Des 2026)
// 1 dunia (warung kopi kampung) + PERUBAHAN WAKTU (koreksi tonton ulang):
// sore golden (hook, jam 5) -> pagi day (tokoh, jam 6) -> sore golden
// (korban1 s.d. temu, jam 5) -> kilas balik workshop (penjelasan, "dulu"
// Rudi kehujanan — gelap/dingin) -> sore golden (penjelasan akhir + end,
// "besoknya" jam 5). TOD berganti tepat pada cut (hook->tokoh 6.71 dtk,
// tokoh->korban1 12.25 dtk, masuk kilas balik 43.33 dtk, keluar 46.69 dtk).
// Mood naik saat Ratna memeriksa dan mengintai (bukti/selidik), puncak
// saat Rudi menyelipkan uang (temu), paling gelap di kilas balik hujan,
// lalu reda untuk penjelasan dan end.
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [6.71, 'day'],
  [12.25, 'golden'],
  [43.33, 'workshop'],
  [46.69, 'golden'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** store mood 0..1 (0 = bright, 1 = deep tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 23.73) return 0.3;
  if (t < 29.93) return 0.45;
  if (t < 42.11) return 0.55;
  if (t < 46.69) return 0.7;
  return 0.3;
};
export const LAMPS = KIT_LAMPS.slice(3);          // only the warung bulbs (the first three belong to the petrol pumps)
export const SHAFTS: [number, number][] = [[-24, 4], [-18, 6]];
