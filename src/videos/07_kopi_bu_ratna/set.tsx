// Set & hero props for "Kopi Gratis Bu Ratna" (9 Des 2026)
// 1 dunia: warung kopi kampung (KampungWorld, warung "WARUNG BU RATNA").
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   CounterProp  — meja kasir kayu di depan warung (-24, 2.6) + papan
//                  "KOPI GRATIS JAM 5" (teks dunia, canvas texture).
//   CoinJarProp  — toples kaca di atas kasir; level koin 0..1 dari stage
//                  (kosong saat bukti, terisi bertahap saat temu, penuh
//                  di penjelasan/end).
//   CoffeeCups   — gelas kopi + piring gorengan di kasir, 2 gelas di tiap
//                  meja teras (cluster 'kopi' / 'kopi_teras' / 'kopi2').
//   TableProp + StoolProp — 2 meja bundar + 5 kursi teras (duduk hip 0,5 m).
//   MenuBoard    — papan menu kopi di dinding depan warung (Z1, kritik #8).
//   Kettle+Thermos — ceret tembaga + termos merah di ujung timur kasir
//                  (Z1, kritik #8 — penanda warung kopi di shot kasir).
//   HangingCups  — rak gelas gantung di dinding barat warung (Z4, kritik
//                  #9 — identitas "sudut dapur" untuk zona balik warung).
// Reused: <KampungWorld>, kit <Scooter> (skuter Rudi, dari st.cars).
// Zona: Z1 kasir, Z2 teras (T1/T2), Z3 jalan, Z4 balik warung.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld, Scooter} from '../../engine/kits/spbu/spbu';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- canvas sign (pola kit: teks dicat ke canvas -> CanvasTexture) ----
const signCache = new Map<string, THREE.Texture>();
const signTex = (text: string, bg = '#241726', fg = '#ffe24a', w = 512, h = 256) => {
  const k = [text, bg, fg].join('|');
  if (!signCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const L = text.split('\n');
    let fs = 92;
    g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
    while (Math.max(...L.map((s) => g.measureText(s).width)) > w * 0.86 && fs > 20) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
    L.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.15));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    signCache.set(k, t);
  }
  return signCache.get(k)!;
};

// ---- meja kasir kayu + papan "KOPI GRATIS JAM 5" (teks dunia) ----
// Footprint x -25..-23, z 2,25..2,95, tinggi 0,95 (lihat solids.ts).
const CounterProp: React.FC = () => (
  <group name="counter_warung_0700">
    <mesh position={[-24, 0.475, 2.6]} castShadow receiveShadow>
      <boxGeometry args={[2.0, 0.95, 0.7]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[-24, 0.98, 2.6]} castShadow receiveShadow>
      <boxGeometry args={[2.1, 0.06, 0.8]} />
      <meshStandardMaterial color="#a9713f" roughness={0.6} />
    </mesh>
    {/* papan harga di muka counter, menghadap pelanggan (+z) */}
    <mesh position={[-24, 0.55, 2.97]}>
      <planeGeometry args={[1.4, 0.7]} />
      <meshBasicMaterial map={signTex('KOPI GRATIS\nJAM 5 SORE')} />
    </mesh>
  </group>
);

// ---- toples koin di atas kasir (level 0..1 = tinggi tumpukan koin) ----
// Perbaikan cacat 1 (still F03/F15 lama): kaca lama (#a8d4ee, opacity
// 0,35) + kamera ECU yang terlalu dekat membuat toples jadi silinder
// pink/ungu blur raksasa yang tidak terbaca. Kaca kini hampir bening
// (#cfe6f2, opacity 0,28) + pita label krem + label "KOIN" menghadap
// kamera ECU (az 60) — toples terbaca sebagai toples kaca berlabel di
// atas kasir, kosong (level 0) atau berisi koin emas (level > 0).
const CoinJarProp: React.FC<{level: number}> = ({level}) => {
  const coins = Math.round(level * 9);
  return (
    <group position={[-24, 0.95, 2.6]} name="toples_0700">
      {/* badan kaca — hampir bening, bukan pink */}
      <mesh position={[0, 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.32, 20]} />
        <meshStandardMaterial color="#cfe6f2" transparent opacity={0.28} roughness={0.05} />
      </mesh>
      {/* pita label krem di sepertiga bawah + tulisan KOIN menghadap az 60 */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.132, 0.132, 0.07, 20]} />
        <meshStandardMaterial color="#f1e6c8" roughness={0.6} />
      </mesh>
      <mesh position={[0.117, 0.06, 0.0675]} rotation={[0, Math.PI / 3, 0]}>
        <planeGeometry args={[0.16, 0.07]} />
        <meshBasicMaterial map={signTex('KOIN', '#f1e6c8', '#5f3f24', 256, 128)} />
      </mesh>
      {/* tumpukan koin emas */}
      {Array.from({length: coins}, (_, i) => (
        <mesh key={i} position={[0, 0.03 + i * 0.022, 0]}>
          <cylinderGeometry args={[0.105, 0.105, 0.02, 16]} />
          <meshStandardMaterial color="#f4bc2a" roughness={0.35} metalness={0.3} />
        </mesh>
      ))}
      {/* tutup kayu */}
      <mesh position={[0, 0.345, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.03, 20]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    </group>
  );
};

// ---- satu gelas kopi (cangkir + kopi + piring) ----
const Cup: React.FC<{p: [number, number, number]; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.008, 0]} castShadow>
      <cylinderGeometry args={[0.07, 0.055, 0.015, 16]} />
      <meshStandardMaterial color="#f1ede2" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.055, 0]} castShadow>
      <cylinderGeometry args={[0.042, 0.036, 0.09, 16]} />
      <meshStandardMaterial color="#fbf3e0" roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.095, 0]}>
      <cylinderGeometry args={[0.036, 0.036, 0.008, 16]} />
      <meshStandardMaterial color="#3a2418" roughness={0.3} />
    </mesh>
    <mesh position={[0.05, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.025, 0.008, 8, 16]} />
      <meshStandardMaterial color="#fbf3e0" roughness={0.5} />
    </mesh>
  </group>
);

// ---- piring gorengan di kasir ----
const GorenganPlate: React.FC = () => (
  <group position={[-23.15, 1.01, 2.6]}>
    <mesh position={[0, 0.008, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.12, 0.02, 16]} />
      <meshStandardMaterial color="#f1ede2" roughness={0.5} />
    </mesh>
    {[-0.06, 0.02, 0.08].map((x, i) => (
      <mesh key={i} position={[x, 0.045, (i % 2 === 0 ? -0.03 : 0.04)]}>
        <sphereGeometry args={[0.045, 10, 8]} />
        <meshStandardMaterial color={i === 1 ? '#c98f3e' : '#d9a04a'} roughness={0.6} />
      </mesh>
    ))}
  </group>
);

// ---- papan menu kopi di dinding depan warung (Z1 kasir) ----
// Kritik L #8: set harus TERBACA sebagai warung kopi — papan menu kopi
// (bukan cuma papan KOPI GRATIS) + ceret + termos di kasir membuat
// dinding kayu terbaca sebagai warung kopi, bukan gudang kayu.
// Papan di muka selatan warung (z 1,72), x -21 — timur counter, terlihat
// di F01/F07/F18 (wide) tanpa menutupi papan WARUNG BU RATNA (di atap).
const MenuBoard: React.FC = () => (
  <mesh position={[-21, 2.3, 1.73]}>
    <planeGeometry args={[1.7, 1.15]} />
    <meshBasicMaterial
      map={signTex('MENU KOPI\nKOPI TUBRUK 5K\nKOPI SUSU 7K\nTEH MANIS 4K\nGORENGAN 2K', '#3a2418', '#ffe9b0', 512, 640)}
    />
  </mesh>
);

// ---- ceret (ketel kopi) + termos di ujung timur kasir (Z1) ----
// Ujung timur (x -23,05) — jauh dari toples/gelas barat (ECU/CU F03/F05/
// F15 membingkai ujung barat, ceret+termos tidak masuk frame). Duduk di
// atas counter (sudah solid 'counter warung') — tidak perlu solid baru.
const Kettle: React.FC = () => (
  <group position={[-23.05, 1.01, 2.85]} name="ceret_0700">
    <mesh position={[0, 0.07, 0]} castShadow>
      <cylinderGeometry args={[0.085, 0.1, 0.14, 16]} />
      <meshStandardMaterial color="#b87333" roughness={0.35} metalness={0.5} />
    </mesh>
    <mesh position={[0, 0.155, 0]}>
      <cylinderGeometry args={[0.03, 0.03, 0.03, 12]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    <mesh position={[0.1, 0.09, 0]} rotation={[0, 0, -0.7]}>
      <cylinderGeometry args={[0.012, 0.02, 0.14, 8]} />
      <meshStandardMaterial color="#b87333" roughness={0.35} metalness={0.5} />
    </mesh>
    <mesh position={[-0.09, 0.09, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.045, 0.01, 8, 16]} />
      <meshStandardMaterial color="#3a3a3a" roughness={0.5} metalness={0.4} />
    </mesh>
  </group>
);

const Thermos: React.FC = () => (
  <group position={[-23.05, 1.01, 2.35]} name="termos_0700">
    <mesh position={[0, 0.11, 0]} castShadow>
      <cylinderGeometry args={[0.06, 0.06, 0.22, 16]} />
      <meshStandardMaterial color="#c0392b" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.235, 0]}>
      <cylinderGeometry args={[0.045, 0.045, 0.04, 12]} />
      <meshStandardMaterial color="#e8e8e8" roughness={0.3} metalness={0.6} />
    </mesh>
  </group>
);

// ---- rak gelas gantung di dinding barat warung (Z4 balik warung) ----
// Kritik L #9: Z4 (balik warung) tadinya dinding kayu polos — tidak punya
// identitas. Rak gelas gantung memberi Z4 identitas "sudut dapur warung".
// Menempel di muka barat dinding (x -29,08, di luar solid 'bldg warung'),
// y 2,0 (di atas kepala Ratna), z 3,5 — terlihat di F16 tanpa menutupi
// Ratna (ia di (-29,3, 3,9), rak 0,4 m di selatannya).
const HangingCups: React.FC = () => (
  <group position={[-29.12, 2.0, 3.5]} name="rak_gelas_0700">
    <mesh position={[0, 0, 0]} castShadow>
      <boxGeometry args={[0.12, 0.04, 0.7]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    {[-0.22, 0, 0.22].map((z, i) => (
      <mesh key={i} position={[-0.02, -0.08, z]}>
        <cylinderGeometry args={[0.035, 0.028, 0.08, 12]} />
        <meshStandardMaterial color={i === 1 ? '#fbf3e0' : '#dfe9f2'} roughness={0.5} />
      </mesh>
    ))}
  </group>
);

// ---- pohon tinggi di belakang warung (cacat 2: langit kosong) ----
// Gaya kit Tree (spbu.tsx): batang #6b4a32 + kanopi #4f9a45/#5fae52 —
// tapi skala ~2x (kanopi 5-6,5 m) supaya tajuk naik di atas atap warung
// (3,5 m) dan mengisi pita langit di F01/F18. Pohon kit (skala 1, kanopi
// ~3 m) tersembunyi di balik atap — itu sebabnya langit kosong. Lima
// pohon di sisi utara warung (z -4..-5,5), di luar solid bangunan.
const TallTree: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 2}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 1.8, 10]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[1.0, 12, 10]} />
      <meshStandardMaterial color="#4f9a45" roughness={0.8} />
    </mesh>
    <mesh position={[0.45, 2.1, 0.2]}>
      <sphereGeometry args={[0.7, 12, 10]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
    <mesh position={[-0.4, 2.2, -0.1]}>
      <sphereGeometry args={[0.7, 12, 10]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
  </group>
);

// ---- meja bundar teras ----
const TableProp: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.55, 0.55, 0.05, 20]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.37, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.05, 0.72, 12]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[0.3, 0.32, 0.04, 16]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
  </group>
);

// ---- kursi teras (dudukan y 0,48 — cocok dengan pose sit hip 0,5 m) ----
const StoolProp: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.48, 0]} castShadow>
      <cylinderGeometry args={[0.22, 0.22, 0.06, 16]} />
      <meshStandardMaterial color="#a9713f" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.24, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.04, 0.45, 10]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[0.18, 0.2, 0.04, 14]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({st}) => (
  <>
    <KampungWorld warung="WARUNG BU RATNA" bengkel="BENGKEL JAYA ABADI" bengkelBg="#2a5f9a" />
    {st.cars.map((c, i) => <Scooter key={i} c={c} />)}
    <CounterProp />
    <CoinJarProp level={st.jarLevel} />
    <MenuBoard />
    <Kettle />
    <Thermos />
    <HangingCups />
    {/* gelas di kasir: 2 di ujung barat (rapat, untuk CU F5), 1 di ujung
        timur. JANGAN letakkan gelas di dekat (-24, 2.6) — itu footprint
        toples (r 0,13); gelas di sana terlihat SEOLAH di dalam toples
        kaca (still F15 membuktikannya). */}
    <Cup p={[-24.75, 1.01, 2.5]} ry={0.4} />
    <Cup p={[-24.4, 1.01, 2.55]} ry={-0.3} />
    <Cup p={[-23.5, 1.01, 2.5]} ry={0.9} />
    <GorenganPlate />
    {/* pohon tinggi di belakang warung (cacat 2 — isi langit F01/F18) */}
    <TallTree p={[-31, 0, -4]} s={2.1} />
    <TallTree p={[-26.5, 0, -5.5]} s={2.3} />
    <TallTree p={[-21, 0, -4.5]} s={1.9} />
    <TallTree p={[-16, 0, -5.5]} s={2.2} />
    <TallTree p={[-12, 0, -4]} s={2.0} />
    {/* meja + kursi teras */}
    <TableProp p={[-18, 0, 5.6]} />
    <TableProp p={[-15.5, 0, 5.0]} />
    {/* meja depan T3 + kursi (foreground F01 — mengisi trotoar kosong bawah) */}
    <TableProp p={[-20.5, 0, 8.5]} />
    <StoolProp p={[-21.2, 0, 7.8]} />
    <StoolProp p={[-19.8, 0, 9.2]} />
    <Cup p={[-20.7, 0.78, 8.3]} ry={0.2} />
    <Cup p={[-20.3, 0.78, 8.7]} ry={1.0} />
    <StoolProp p={[-18, 0, 4.4]} />
    <StoolProp p={[-17.1, 0, 4.7]} />
    <StoolProp p={[-18, 0, 6.9]} />
    <StoolProp p={[-15.5, 0, 3.9]} />
    <StoolProp p={[-14.9, 0, 4.1]} />
    {/* gelas di meja teras */}
    <Cup p={[-18.3, 0.78, 5.4]} ry={0.2} />
    <Cup p={[-17.7, 0.78, 5.8]} ry={1.1} />
    <Cup p={[-15.8, 0.78, 4.8]} ry={-0.5} />
    <Cup p={[-15.2, 0.78, 5.2]} ry={0.7} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
