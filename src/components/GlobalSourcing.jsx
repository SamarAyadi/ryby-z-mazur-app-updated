import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";
import sourcingMap from "@/assets/sourcing_map.png";

const sourcingRegions = [
  {
    regionKey: "northAmerica",
    countries: ["canada", "usa"]
  },
  {
    regionKey: "europe",
    countries: ["netherlands", "germany", "norway", "denmark", "spain"]
  },
  {
    regionKey: "asia",
    countries: ["china"]
  },
  {
    regionKey: "local",
    countries: ["masuria"]
  }
];

export function GlobalSourcing() {
  const { t } = useTranslation();

  return (
    <section id="sourcing" className="py-20 bg-background" data-testid="section-sourcing">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6">
            <Globe className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground" data-testid="text-sourcing-title">
              {t("sourcing.title")}
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2" data-testid="text-sourcing-subtitle">
            {t("sourcing.subtitle")}
          </p>
        </motion.div>

        {/* Country Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12"
        >
          {sourcingRegions.map((region, index) => (
            <motion.div
              key={region.regionKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="bg-card border border-border rounded-xl p-3 sm:p-4 md:p-5"
            >
              <h3 className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                <span className="truncate">{t(`sourcing.regions.${region.regionKey}`)}</span>
              </h3>
              <ul className="space-y-1 sm:space-y-1.5">
                {region.countries.map((country) => (
                  <li 
                    key={country} 
                    className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5 sm:gap-2"
                  >
                    <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary/60 shrink-0" />
                    <span className="truncate">{t(`sourcing.countries.${country}`)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full rounded-xl overflow-hidden shadow-lg border border-border"
        >
          <img
            src={sourcingMap}
            alt={t("sourcing.imageAlt")}
            className="w-full h-auto object-cover"
            data-testid="img-sourcing-infographic"
          />
        </motion.div>
      </div>
    </section>
  );
}
