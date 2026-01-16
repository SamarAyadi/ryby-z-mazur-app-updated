import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider.jsx";
import logo from "@/assets/logo.png";

const navItems = [
  { key: "home", href: "#home" },
  { key: "products", href: "#catalog" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];

export function LanguageNavbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang = i18n.language?.startsWith("pl") ? "pl" : "en";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to md+ (768px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
    setLocation(`/${lang}`);
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-black/20 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <nav className="flex items-center justify-between gap-4 h-[60px] md:h-[72px]">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="flex items-center gap-3 h-full"
              data-testid="link-logo"
            >
              <div className={`h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 rounded-full overflow-hidden flex items-center justify-center ring-1 ${
                isScrolled ? "ring-foreground/10" : "ring-white/20"
              }`}>
                <img src={logo} alt="Ryby z Mazur logo" className="h-full w-full object-contain" />
              </div>
            </a>

            {/* Desktop nav links - hidden on mobile, visible on md+ */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isScrolled
                      ? "text-foreground/80 hover:text-foreground hover:bg-accent"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                  data-testid={`link-nav-${item.key}`}
                >
                  {t(`nav.${item.key}`)}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {/* Language switcher - visible on all screens */}
              <div className={`flex items-center gap-1 rounded-lg p-1 ${
                isScrolled ? "bg-secondary" : "bg-white/15 backdrop-blur-sm"
              }`}>
                <button
                  onClick={() => switchLanguage("en")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    currentLang === "en"
                      ? isScrolled 
                        ? "bg-background text-foreground shadow-sm"
                        : "bg-white/90 text-gray-900 shadow-sm"
                      : isScrolled
                        ? "text-muted-foreground hover:text-foreground"
                        : "text-white/80 hover:text-white"
                  }`}
                  data-testid="btn-lang-en"
                >
                  EN
                </button>
                <button
                  onClick={() => switchLanguage("pl")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    currentLang === "pl"
                      ? isScrolled 
                        ? "bg-background text-foreground shadow-sm"
                        : "bg-white/90 text-gray-900 shadow-sm"
                      : isScrolled
                        ? "text-muted-foreground hover:text-foreground"
                        : "text-white/80 hover:text-white"
                  }`}
                  data-testid="btn-lang-pl"
                >
                  PL
                </button>
              </div>

              {/* Desktop: theme toggle - hidden on mobile */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className={`hidden md:flex ${
                  isScrolled ? "" : "text-white hover:bg-white/10 hover:text-white"
                }`}
                data-testid="btn-theme-toggle"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              {/* Mobile: hamburger menu - ONLY visible below md (768px) */}
              <div className="block md:!hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(true)}
                  className={isScrolled ? "" : "text-white hover:bg-white/10 hover:text-white"}
                  data-testid="btn-mobile-menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu overlay - md:hidden = hidden on md and up */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-background md:hidden"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-4 h-[60px] border-b border-border">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full overflow-hidden flex items-center justify-center ring-1 ring-foreground/10">
                  <img src={logo} alt="Ryby z Mazur logo" className="h-full w-full object-contain" />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <div className="flex-1 flex flex-col justify-center px-6 gap-6">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-2xl font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {t(`nav.${item.key}`)}
                  </motion.a>
                ))}
              </div>

              <div className="px-6 pb-8 space-y-4">
                <div className="flex items-center justify-center gap-2 bg-secondary rounded-lg p-1">
                  <button
                    onClick={() => {
                      switchLanguage("en");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      currentLang === "en"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      switchLanguage("pl");
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                      currentLang === "pl"
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground"
                    }`}
                  >
                    Polski
                  </button>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    toggleTheme();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {theme === "light" ? (
                    <>
                      <Moon className="h-4 w-4 mr-2" /> Dark Mode
                    </>
                  ) : (
                    <>
                      <Sun className="h-4 w-4 mr-2" /> Light Mode
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}