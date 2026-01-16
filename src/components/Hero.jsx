import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroDriedFish from "@/assets/hero_dried_fish_premium.png";
import heroFreshFish from "@/assets/hero_fresh_fish.png";
import heroFrozenFish from "@/assets/hero_frozen_fish_new.png";
import heroJarMarinades from "@/assets/hero_jar_marinades.png";
import smokehouseInterior from "@/assets/smokehouse_interior.png";

const slides = [
  {
    id: 1,
    image: heroDriedFish,
    titlePl: "Tradycyjne Ryby Suszone",
    titleEn: "Traditional Dried Fish",
    subtitlePl: "Nasza firma od lat zajmuje się produkcją ryb suszonych metodą tradycyjną, z wykorzystaniem naturalnych technik suszenia.",
    subtitleEn: "Our company has been producing dried fish for years using traditional methods and natural drying techniques.",
  },
  {
    id: 2,
    image: heroFreshFish,
    titlePl: "Świeże Ryby",
    titleEn: "Fresh Fish",
    subtitlePl: "Najlepsze gatunki ryb słodkowodnych z Jezior Mazurskich.",
    subtitleEn: "The finest freshwater fish species from the Masurian Lakes.",
  },
  {
    id: 3,
    image: heroFrozenFish,
    titlePl: "Ryby Mrożone",
    titleEn: "Frozen Fish",
    subtitlePl: "Świeżość zamknięta w lodzie — dostępna przez cały rok.",
    subtitleEn: "Freshness locked in ice — available year-round.",
  },
  {
    id: 4,
    image: heroJarMarinades,
    titlePl: "Marynaty w Słoikach",
    titleEn: "Jar Marinades",
    subtitlePl: "",
    subtitleEn: "",
    contentPosition: "top",
  },
  {
    id: 5,
    image: smokehouseInterior,
    titlePl: "Rzemieślnicza Jakość",
    titleEn: "Artisan Quality",
    subtitlePl: "Każda ryba jest ręcznie przygotowywana i suszona według tradycyjnych receptur.",
    subtitleEn: "Each fish is hand-prepared and dried according to traditional recipes.",
  },
];

const AUTOPLAY_INTERVAL = 5000;

export function Hero() {
  const { t, i18n } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const autoplayRef = useRef(null);

  const currentLang = i18n.language?.startsWith("pl") ? "pl" : "en";
  const minSwipeDistance = 50;

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
    autoplayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);
  }, []);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  }, []);

  useEffect(() => {
    if (!isPaused) {
      startAutoplay();
    }
    return () => stopAutoplay();
  }, [isPaused, startAutoplay, stopAutoplay]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    stopAutoplay();
    startAutoplay();
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const scrollToProducts = () => {
    const element = document.querySelector("#products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      data-testid="section-hero"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt={currentLang === "pl" ? slides[currentSlide].titlePl : slides[currentSlide].titleEn}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </motion.div>
      </AnimatePresence>

      <div className={`relative z-10 h-full flex flex-col items-center text-center px-4 sm:px-6 ${
        slides[currentSlide].contentPosition === "top" 
          ? "justify-start pt-32 sm:pt-40" 
          : "justify-center pt-16"
      }`}>
        <motion.div
          key={`content-${currentSlide}`}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="max-w-4xl w-full"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block px-4 sm:px-5 py-1.5 sm:py-2 bg-primary text-primary-foreground text-xs sm:text-sm font-semibold tracking-wide uppercase rounded-full mb-6 sm:mb-8 shadow-lg"
          >
            {t("hero.badge")}
          </motion.span>
          <h1
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-[1.1] text-balance px-2"
            data-testid="text-hero-title"
          >
            {currentLang === "pl" ? slides[currentSlide].titlePl : slides[currentSlide].titleEn}
          </h1>
          {slides[currentSlide].subtitlePl && (
            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/85 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-2"
              data-testid="text-hero-subtitle"
            >
              {currentLang === "pl" ? slides[currentSlide].subtitlePl : slides[currentSlide].subtitleEn}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
              data-testid="btn-hero-cta"
            >
              {t("hero.cta")}
            </Button>
            <Button
              size="lg"
              onClick={scrollToContact}
              className="border-2 border-white/50 bg-black/30 text-white hover:bg-black/50 hover:border-white/70 font-semibold px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base backdrop-blur-sm transition-all w-full sm:w-auto shadow-lg"
              data-testid="btn-hero-contact"
            >
              {t("hero.contactUs")}
            </Button>
          </div>
        </motion.div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md text-white transition-all border border-white/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md text-white transition-all border border-white/10"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-10 bg-white"
                : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={scrollToProducts}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </motion.button>
    </section>
  );
}