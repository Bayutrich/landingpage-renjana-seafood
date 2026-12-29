import { useState } from "react";
import { motion } from "motion/react";
import { MdOutlineKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Product as dataProduct } from "../mockData/dataProduct";

const horizontalOffsetClasses = {
  center: "-translate-x-1/2",
  left: [
    "",
    "translate-x-[calc(-50%_-_20%)] sm:translate-x-[calc(-50%_-_30%)] md:translate-x-[calc(-50%_-_45%)] lg:translate-x-[calc(-50%_-_60%)]",
    "translate-x-[calc(-50%_-_40%)] sm:translate-x-[calc(-50%_-_60%)] md:translate-x-[calc(-50%_-_90%)] lg:translate-x-[calc(-50%_-_120%)]",
  ],
  right: [
    "",
    "translate-x-[calc(-50%_+_20%)] sm:translate-x-[calc(-50%_+_30%)] md:translate-x-[calc(-50%_+_45%)] lg:translate-x-[calc(-50%_+_60%)]",
    "translate-x-[calc(-50%_+_40%)] sm:translate-x-[calc(-50%_+_60%)] md:translate-x-[calc(-50%_+_90%)] lg:translate-x-[calc(-50%_+_120%)]",
  ],
};

const Product = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const productCount = dataProduct.length;

  const changeProduct = (direction) => {
    setActiveIndex((currentIndex) => (currentIndex + direction + productCount) % productCount);
  };

  const getOffset = (index) => {
    const offset = (index - activeIndex + productCount) % productCount;
    return offset > productCount / 2 ? offset - productCount : offset;
  };

  if (productCount === 0) return null;

  return (
    <section id="product" aria-label="Produk seafood" className="relative isolate flex min-h-dvh snap-center snap-always items-center justify-center overflow-hidden px-5 py-12 md:px-10 lg:px-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-slate-950 via-slate-800/35 to-slate-950" />
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.5, ease: "easeOut" } }}
        viewport={{ once: false, amount: 0.6 }}
        className="relative mx-auto w-full max-w-5xl"
        role="group"
        aria-label="Carousel produk seafood"
      >
        <div className="relative h-[min(64vh,36rem)] min-h-80">
          {dataProduct.map((product, index) => {
            const offset = getOffset(index);
            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = distance <= 2;
            const horizontalOffset = distance === 0 ? horizontalOffsetClasses.center : horizontalOffsetClasses[offset < 0 ? "left" : "right"][Math.min(distance, 2)];

            return (
              <motion.article
                key={`${product.id}-${index}`}
                initial={false}
                animate={{
                  y: isActive ? 0 : distance * 10,
                  scale: isActive ? 1 : distance === 1 ? 0.78 : 0.62,
                  opacity: isVisible ? (isActive ? 1 : distance === 1 ? 0.62 : 0.42) : 0,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                style={{ zIndex: isActive ? 10 : 10 - distance }}
                aria-hidden={!isActive}
                className={`absolute left-1/2 top-1/2 flex h-full w-[min(68vw,20rem)] ${horizontalOffset} -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/50 transition-[translate] duration-700 ease-in-out`}
              >
                <img src={product.img} alt={product.title} className="h-[60%] w-full shrink-0 object-cover" loading="lazy" />
                <div className="flex min-h-0 flex-1 flex-col justify-center px-6 py-5 text-center sm:px-8">
                  <h2 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">{product.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300 sm:text-base">{product.desc}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => changeProduct(-1)}
          aria-label="Produk sebelumnya"
          className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-800/70 text-2xl text-white/80 shadow-lg transition duration-300 hover:border-white/15 hover:text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:left-0"
        >
          <MdOutlineKeyboardDoubleArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => changeProduct(1)}
          aria-label="Produk berikutnya"
          className="absolute right-5 top-1/2 z-20 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-800/70 text-2xl text-white/80 shadow-lg transition duration-300 hover:border-white/15 hover:text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-0"
        >
          <MdOutlineKeyboardDoubleArrowRight aria-hidden="true" />
        </button>

        <p className="absolute left-1/2 top-full mt-5 -translate-x-1/2 text-center text-sm tracking-widest text-slate-400" aria-live="polite">
          Renjana Product | {String(activeIndex + 1).padStart(2, "0")} <span className=" text-slate-600">/</span> {String(productCount).padStart(2, "0")} |
        </p>
      </motion.div>
    </section>
  );
};

export default Product;
