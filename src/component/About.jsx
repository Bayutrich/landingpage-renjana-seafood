import { motion } from "motion/react";
import aboutImage from "../assets/about/h-about.jpg";

// Animation variants for text reveal
const textReveal = (delay) => ({
  initial: { opacity: 0, x: 80 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: false, amount: 0.6 },
});

const About = () => {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="relative isolate flex h-dvh snap-start items-center justify-center overflow-hidden px-6 sm:px-8 md:px-12 lg:px-20">
        {/* Hero Title & Content */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[20rem_minmax(0,1fr)] lg:grid-cols-[25rem_minmax(0,1fr)]">
          <div className="order-2 text-center md:order-2 md:text-left">
            <motion.h1 {...textReveal(0.3)} id="home-title" className="font-title mx-auto max-w-[18ch] text-3xl font-bold leading-tight text-white sm:text-4xl md:mx-0 md:max-w-none lg:text-5xl">
              Tentang Kami
            </motion.h1>
            <motion.p {...textReveal(0.6)} className="mt-2 text-sm tracking-widest text-white">
              Renjana Seafood merupakan perusahaan yang bergerak di bidang distribusi dan perdagangan hasil laut atau budi daya ikan yang bertempat di Kota Semarang, Jawa Tengah.
            </motion.p>
            <motion.p {...textReveal(0.9)} className="mt-2 text-sm tracking-widest text-white">
              Kami berfokus pada penyediaan produk seafood yang berkualitas dengan menjaga kesegaran dan kelayakan produk. Kami juga menerapkan manajemen waktu agar proses distribusi selalu berjalan dengan baik.
            </motion.p>
          </div>

          {/* Hero IMG */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{
              opacity: 1,
              x: 0,
              transition: { delay: 0.6, duration: 0.5, ease: "easeOut" },
            }}
            viewport={{ once: false, amount: 0.6 }}
            className="order-1 mx-auto h-50 w-50 overflow-hidden rounded-2xl md:order-1 sm:h-55 sm:w-55 md:h-80 md:w-53 lg:h-100 lg:w-60"
          >
            <img src={aboutImage} alt="About" className="h-full w-full object-cover object-[center_45%] transition-transform duration-300 ease-out hover:scale-105 active:scale-105 motion-reduce:transition-none" fetchPriority="high" />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
