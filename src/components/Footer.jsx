import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Facebook } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/p/Ryby-z-Mazur-100057253488774/", label: "Facebook" },
];

const navLinks = [
  { key: "home", href: "#home" },
  { key: "products", href: "#catalog" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Footer() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith("pl") ? "pl" : "en";

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 lg:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="inline-flex items-center gap-4 mb-4"
              data-testid="link-footer-logo"
            >
              <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] md:h-20 md:w-20 rounded-full overflow-hidden flex items-center justify-center ring-1 ring-foreground/10">
                <img src={logo} alt="Ryby z Mazur logo" className="h-full w-full object-contain" />
              </div>
              <span className="text-lg font-semibold text-foreground">Ryby z Mazur</span>
            </a>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-testid={`link-footer-${link.key}`}
                  >
                    {t(`nav.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.connect")}
            </h4>
            <div className="flex">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 bg-secondary rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase()}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-foreground mb-4">
              {t("footer.newsletter.title")}
            </h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder={t("footer.newsletter.placeholder")}
                className="flex-1 min-w-0"
                data-testid="input-newsletter"
              />
              <Button className="w-full sm:w-auto whitespace-nowrap" data-testid="btn-newsletter">
                {t("footer.newsletter.button")}
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Ryby z Mazur. {t("footer.copyright")}
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-privacy"
            >
              {t("footer.privacy")}
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-terms"
            >
              {t("footer.terms")}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
