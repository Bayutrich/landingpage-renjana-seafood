import { motion } from "motion/react";

// Animation variants for text reveal
const textReveal = (delay) => ({
  initial: { opacity: 0, y: -60 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: false, amount: 0.6 },
});

const Location = () => {
  return (
    <>
      <section id="location" aria-labelledby="location-title" className="relative isolate flex min-h-dvh snap-center snap-always items-center justify-center overflow-hidden px-6 py-12 sm:px-8 md:px-12 lg:px-20">
        {/* Title & Content */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-4 md:gap-10 md:grid-cols-[20rem_minmax(0,1fr)] lg:grid-cols-[25rem_minmax(0,1fr)]">
          <div className="order-1 text-center md:order-2 md:text-left">
            <motion.h1 {...textReveal(0.4)} id="location-title" className="font-title mx-auto max-w-[18ch] text-3xl font-bold leading-tight text-white sm:text-4xl md:mx-0 md:max-w-none lg:text-5xl">
              Temukan Outlet Kami.
            </motion.h1>
            <motion.p {...textReveal(0.7)} className="mt-2 text-sm tracking-widest text-white">
              Kami sangat bersemangat menanti kunjungan kamu. Nikmati promo khusus pembelian di tempat.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { delay: 0.4, duration: 0.5, ease: "easeOut" },
            }}
            viewport={{ once: false, amount: 0.6 }}
            className="order-2 mx-auto w-full max-w-sm overflow-hidden rounded-2xl md:order-1"
          >
            <a
              href="https://www.google.com/maps/dir//Jl.+Prof.+Dr.+Hamka,+Tambakaji,+Kec.+Ngaliyan,+Kota+Semarang,+Jawa+Tengah+50151/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x2e708b004b367735:0x56f7b8c9f4f03788?entry=s&ved=1t:269504&ictx=111"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi Renjana Seafood di Google Maps pada tab baru"
              className="group relative block aspect-4/3 overflow-hidden rounded-2xl shadow-xl shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <iframe
                title="Peta lokasi Renjana Seafood di Tambakaji, Semarang"
                src="https://maps.google.com/maps?cid=6266680584046655368&output=embed"
                aria-hidden="true"
                tabIndex={-1}
                className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale-40 transition-[filter] duration-500 ease-out group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
              />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Location;
