// Solids & gate waivers for "Kopi Gratis Bu Ratna" (9 Des 2026)
// KampungWorld: spbuSolids() difilter ke bangunan warung + bengkel +
// counter bengkel + ban (pola 02_ojol_telat) + kotak baru: counter kasir
// dan 2 meja teras. Kursi TIDAK didaftarkan (kecil, 0,48 m — orang duduk
// DI ATASNYA; mendaftarkannya akan membuat checker mengira orang menembus
// kursi). Toples di atas counter tidak butuh kotak sendiri (di atas
// kotak counter; kamera ECU di atasnya, y >= 1,0).
import {spbuSolids} from '../../engine/kits/spbu/spbuData';
type Box = [number, number, number, number, number, number, string];
const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];
const MINE: Box[] = [
  // meja kasir kayu (-24, 2.6): x -25..-23, z 2,25..2,95, tinggi 0,95
  [-25, -23, 0, 0.95, 2.25, 2.95, 'counter warung'],
  // meja teras T1 (-18, 5.6): r 0,55, tinggi 0,75
  [-18.55, -17.45, 0, 0.75, 5.05, 6.15, 'table1'],
  // meja teras T2 (-15.5, 5.0): r 0,55, tinggi 0,75
  [-16.05, -14.95, 0, 0.75, 4.45, 5.55, 'table2'],
  // meja depan T3 (-20.5, 8.5): r 0,55, tinggi 0,75 (foreground F01)
  [-21.05, -19.95, 0, 0.75, 7.95, 9.05, 'table3'],
];
export const SOLIDS: Box[] = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
