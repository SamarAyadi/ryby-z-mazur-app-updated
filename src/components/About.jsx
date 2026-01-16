import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Award, Clock, Leaf, Trophy } from "lucide-react";
import aboutImage from "@/assets/about_smokehouse.png";

export function About() {
  const { t } = useTranslation();

  const badges = [
    { key: "established", icon: Clock },
    { key: "artisan", icon: Award },
    { key: "sustainable", icon: Leaf },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10" />
              <img
                src={aboutImage}
                alt="Traditional fish drying craftsmanship"
                className="w-full rounded-2xl shadow-2xl"
                data-testid="img-about"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 lg:-bottom-8 lg:-right-8 bg-primary text-primary-foreground px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-lg sm:rounded-xl shadow-xl"
              >
                <span className="font-serif text-base sm:text-xl lg:text-2xl font-bold">
                  {t("about.badges.established")}
                </span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              {t("about.subtitle")}
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-3 mb-8 text-balance"
              data-testid="text-about-title"
            >
              {t("about.title")}
            </h2>

            <div className="space-y-5 text-muted-foreground text-base lg:text-lg leading-relaxed">
              <p data-testid="text-about-intro">{t("about.intro")}</p>
              <p data-testid="text-about-location">{t("about.location")}</p>
              
              {/* Award Highlight */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex items-start gap-4 p-5 bg-primary/5 rounded-xl border border-primary/10"
              >
                <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <p className="text-foreground font-medium" data-testid="text-about-award">
                  {t("about.award")}
                </p>
              </motion.div>
              
              <p data-testid="text-about-tradition">{t("about.tradition")}</p>
              <p data-testid="text-about-quality">{t("about.quality")}</p>
              <p data-testid="text-about-customers">{t("about.customers")}</p>
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              {badges.map(({ key, icon: Icon }) => (
                <Badge
                  key={key}
                  variant="secondary"
                  className="px-5 py-2.5 text-sm font-semibold bg-secondary/80 hover:bg-secondary transition-colors"
                  data-testid={`badge-${key}`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {t(`about.badges.${key}`)}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}