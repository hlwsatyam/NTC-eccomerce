import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { heroSlides } from "../../static/data";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const Hero = () => {
  const [active, setActive] = useState(0);

  const nextSlide = useCallback(
    () => setActive((prev) => (prev + 1) % heroSlides.length),
    []
  );

  const prevSlide = () =>
    setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="w-full px-2 sm:px-4 pt-2 sm:pt-3 bg-transparent">
      <div className="w-[95%] sm:w-11/12 mx-auto">
        <div className="relative rounded-sm overflow-hidden shadow-md group">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative h-52 sm:h-72 md:h-[340px] w-full bg-no-repeat bg-cover bg-center"
              style={{ backgroundImage: `url(${heroSlides[active].bg})` }}
            >
              {/* Left gradient overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

              {/* Slide content */}
              <div className="relative z-10 h-full w-full flex items-center">
                <div className="max-w-2xl px-6 sm:px-10 md:px-12">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    className="text-xl sm:text-3xl md:text-4xl font-bold text-white leading-tight"
                  >
                    {heroSlides[active].heading}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-gray-200 max-w-md hidden sm:block"
                  >
                    {heroSlides[active].desc}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                    className="mt-3 sm:mt-5"
                  >
                    <Link
                      to={heroSlides[active].btnLink}
                      className="inline-block px-5 sm:px-8 py-2 sm:py-2.5 rounded-sm text-white text-xs sm:text-base font-semibold bg-orange-500 hover:bg-[#212121] shadow-lg transition"
                    >
                      {heroSlides[active].btn}
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-12 sm:w-10 sm:h-16 bg-white/90 hover:bg-white shadow rounded-sm flex items-center justify-center text-gray-600 hover:text-orange-500 transition"
          >
            <AiOutlineLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-12 sm:w-10 sm:h-16 bg-white/90 hover:bg-white shadow rounded-sm flex items-center justify-center text-gray-600 hover:text-orange-500 transition"
          >
            <AiOutlineRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === idx ? "w-6 bg-orange-500" : "w-2 bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
