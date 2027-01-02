/**
 * LoadingScreen: spinner -> centang -> fade out
 *
 * Kebutuhan : React, Tailwind CSS, dan motion (npm install motion)
 * Pemakaian : <LoadingScreen />
 *             <LoadingScreen isLoading={sedangAmbilData} />  // ikut menunggu data
 *
 * Isi file: 1) Pengaturan  2) Data animasi  3) Deteksi halaman siap
 *           4) Ikon spinner & centang       5) Layar utama
 */
import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

// ===== 1. PENGATURAN (ubah di sini) =====
const SETTINGS = {
  colors: {
    background: "rgba(0, 0, 0, 0.8)", // warna latar belakang layar
    arc1: "#ffffff", // busur utama, juga lingkaran di belakang centang
    arc2: "#30cfc9",
    arc3: "#f9a61b",
    check: "#ffffff",
  },
  sizeClass: "size-24", // ukuran ikon (class Tailwind), mis. "size-16" atau "size-32"
  strokeWidth: 8.4, // tebal garis
  frameMs: 40, // kecepatan spinner: makin kecil makin cepat
  checkDuration: 0.35, // detik, lama centang digambar
  holdDuration: 0.6, // detik, jeda setelah centang sebelum fade out
  fadeDuration: 0.55, // detik, lama fade out
  maxLoadingMs: 8000, // batas tunggu event "load" jika ada aset yang macet
};

// ===== 2. DATA ANIMASI (diukur dari GIF, tidak perlu diubah) =====
// Tiap pasangan = sudut [awal, akhir] per frame; 0 = jam 12; null = tersembunyi.
// Urutan menentukan tumpukan: yang terakhir berada paling atas.
const ARCS = [
  {
    color: SETTINGS.colors.arc3,
    frames: [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      [6, 7],
      [6, 20],
      [6, 37],
      [18, 61],
      [28, 90],
      [42, 120],
      [58, 130],
      [78, 144],
      [100, 162],
      [126, 181],
      [153, 202],
      [182, 224],
      [211, 246],
      [239, 267],
      [265, 287],
      [288, 311],
      [308, 319],
      [326, 326],
      null,
      null,
      null,
      null,
      null,
      null,
    ],
  },
  {
    color: SETTINGS.colors.arc2,
    frames: [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      [6, 7],
      [6, 20],
      [6, 37],
      [14, 60],
      [26, 88],
      [44, 120],
      [68, 150],
      [96, 178],
      [128, 204],
      [158, 226],
      [186, 246],
      [212, 263],
      [234, 278],
      [254, 290],
      [270, 301],
      [285, 310],
      [298, 318],
      [308, 326],
      [318, 332],
      [326, 336],
      [332, 341],
      [338, 344],
      [344, 348],
      [348, 350],
      [-9, -8],
      [-7, -7],
      [-6, -6],
    ],
  },
  {
    color: SETTINGS.colors.arc1,
    frames: [
      [0, 0],
      [0, 4],
      [0, 16],
      [0, 36],
      [0, 66],
      [0, 100],
      [0, 137],
      [0, 172],
      [0, 204],
      [0, 232],
      [0, 256],
      [0, 276],
      [0, 294],
      [0, 308],
      [0, 320],
      [0, 330],
      [0, 339],
      [0, 346],
      [0, 360],
      [0, 360],
      [0, 360],
      [14, 359],
      [26, 360],
      [44, 360],
      [67, 360],
      [95, 360],
      [126, 360],
      [156, 360],
      [185, 360],
      [210, 360],
      [233, 360],
      [252, 360],
      [270, 360],
      [284, 360],
      [296, 360],
      [308, 360],
      [317, 360],
      [325, 360],
      [332, 360],
      [338, 360],
      [344, 360],
      [348, 360],
      [-9, 0],
      [-6, 0],
      [-4, 0],
      [-2, 0],
      [-1, 0],
      [0, 0],
    ],
  },
];

// ===== 3. DETEKSI HALAMAN SIAP =====
/** true setelah halaman selesai dimuat */
function usePageLoad() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const finish = () => setIsReady(true);
    const fallbackTimer = setTimeout(finish, SETTINGS.maxLoadingMs);

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return isReady;
}

// ===== 4. IKON SPINNER & CENTANG =====
const TOTAL = ARCS[0].frames.length;
const FULL_RING = 20; // nomor frame saat lingkaran putih utuh
const RADIUS = 40;

const point = (deg) => {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + RADIUS * Math.sin(rad)).toFixed(3)} ${(50 - RADIUS * Math.cos(rad)).toFixed(3)}`;
};

// Path busur pada posisi frame (boleh pecahan, agar gerakan halus)
const arcPath = (frames, position) => {
  const index = Math.floor(position) % TOTAL;
  const t = position % 1;
  const from = frames[index];
  const to = frames[(index + 1) % TOTAL];
  if (!from) return "";

  const [start, end] = from.map((v, i) => (to ? v + (to[i] - v) * t : v));
  const sweep = Math.min(359.99, Math.max(0.1, end - start));
  const large = sweep > 180 ? 1 : 0;

  return `M ${point(start)} A ${RADIUS} ${RADIUS} 0 ${large} 1 ${point(start + sweep)}`;
};

function Arc({ color, frames, position }) {
  const d = useTransform(position, (p) => arcPath(frames, p));
  return <motion.path d={d} stroke={color} />;
}

/**
 * Berputar terus selama memuat. Saat isReady, putaran diteruskan sampai
 * lingkaran putih utuh, lalu centang digambar di dalamnya.
 */
function LoaderIcon({ isReady, onComplete }) {
  const reduceMotion = useReducedMotion();
  const position = useMotionValue(reduceMotion ? FULL_RING : 0);
  const [spinDone, setSpinDone] = useState(false);
  // Dihitung saat render, jadi tidak perlu setState langsung di dalam effect
  const showCheck = isReady && (reduceMotion || spinDone);

  useEffect(() => {
    if (reduceMotion) {
      position.set(FULL_RING);
      return;
    }

    const from = position.get() % TOTAL;
    let target = from + TOTAL;
    if (isReady) target = from <= FULL_RING ? FULL_RING : FULL_RING + TOTAL;

    const controls = animate(position, [from, target], {
      duration: ((target - from) * SETTINGS.frameMs) / 1000,
      ease: "linear",
      repeat: isReady ? 0 : Infinity,
      onComplete: () => isReady && setSpinDone(true),
    });

    return () => controls.stop();
  }, [isReady, reduceMotion, position]);

  return (
    <svg viewBox="0 0 100 100" className={SETTINGS.sizeClass} fill="none" strokeWidth={SETTINGS.strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ARCS.map((arc) => (
        <Arc key={arc.color} {...arc} position={position} />
      ))}

      {showCheck && (
        <motion.path
          d="m31 51 13 13 26-28" // bentuk centang
          stroke={SETTINGS.colors.check}
          initial={{ pathLength: reduceMotion ? 1 : 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: reduceMotion ? 0 : SETTINGS.checkDuration, ease: "easeOut" },
            opacity: { duration: 0.01 },
          }}
          onAnimationComplete={onComplete}
        />
      )}
    </svg>
  );
}

// ===== 5. LAYAR UTAMA =====
// Catatan: isLoading hanya berpengaruh selama loading screen masih tampil.
export default function LoadingScreen({ isLoading = false }) {
  const pageLoaded = usePageLoad();
  const isReady = pageLoaded && !isLoading;
  const [isDone, setIsDone] = useState(false);
  const reduceMotion = useReducedMotion();
  const isVisible = !isDone;

  // Kunci scroll selama loading screen tampil
  useEffect(() => {
    if (!isVisible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          role="status"
          className="fixed inset-0 z-100 backdrop-blur-sm flex items-center justify-center"
          style={{ backgroundColor: SETTINGS.colors.background }}
          exit={{ opacity: 0 }}
          // delay memberi waktu untuk melihat centang sebelum fade out
          transition={{ duration: reduceMotion ? 0 : SETTINGS.fadeDuration, delay: SETTINGS.holdDuration, ease: "easeInOut" }}
        >
          <span className="sr-only">{isReady ? "Halaman siap" : "Memuat halaman"}</span>

          <LoaderIcon isReady={isReady} onComplete={() => setIsDone(true)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
