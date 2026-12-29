import { motion } from "motion/react";
import homeImage from "../assets/contact/x-hero2.jpg";

// Animation variants for text reveal
const textReveal = (delay) => ({
  initial: { opacity: 0, y: 60 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: false, amount: 0.6 },
});

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate flex min-h-dvh snap-center snap-always items-center justify-center overflow-hidden px-6 sm:px-8 md:px-12 lg:px-20 py-12">
      <img src={homeImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[center_45%]" fetchPriority="high" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-slate-950/55 via-slate-950/55 to-slate-950" />

      <div className="relative z-10 mx-auto w-full max-w-4xl translate-y-10 text-center">
        <motion.p {...textReveal(0.4)} className="text-sm tracking-[0.3em] text-white/85">
          Punya Pertanyaan?
        </motion.p>
        <motion.h1 {...textReveal(0.7)} id="contact-title" className="font-title mx-auto max-w-[18ch] text-4xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Yuk Mulai Order Sekarang!
        </motion.h1>
        <motion.div {...textReveal(1)} className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/628975460702"
            target="_blank"
            className="rounded-xl border-2 border-slate-200 bg-black/10 px-5 py-2 text-sm font-medium text-slate-200 shadow-md duration-300 transition-colors hover:text-white hover:border-white hover:bg-black/30 focus-visible:bg-white/10 focus-visible:text-white"
          >
            WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
