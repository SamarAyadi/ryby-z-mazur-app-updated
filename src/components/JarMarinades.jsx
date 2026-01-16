import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Jar product images
import wegorzSos from "@/assets/jars/wegorz_sos.webp";
import wegorzGalareta from "@/assets/jars/wegorz_galareta.webp";
import szczupakGalareta from "@/assets/jars/szczupak_galareta.webp";
import sumPieca from "@/assets/jars/sum_pieca.webp";
import sielawaImbir from "@/assets/jars/sielawa_imbir.webp";
import siejaDzwonka from "@/assets/jars/sieja_dzwonka.webp";
import sandaczGalareta from "@/assets/jars/sandacz_galareta.webp";
import rybyMazur from "@/assets/jars/ryby_mazur.webp";
import pstragGalareta from "@/assets/jars/pstrag_galareta.webp";
import pstragDzwonka from "@/assets/jars/pstrag_dzwonka.webp";
import okonGalareta from "@/assets/jars/okon_galareta.webp";
import leszczFilet from "@/assets/jars/leszcz_filet.webp";
import karpGalareta from "@/assets/jars/karp_galareta.webp";

const jarMarinades = [
  { id: "wegorz_sos", image: wegorzSos },
  { id: "wegorz_galareta", image: wegorzGalareta },
  { id: "szczupak_galareta", image: szczupakGalareta },
  { id: "sum_pieca", image: sumPieca },
  { id: "sielawa_imbir", image: sielawaImbir },
  { id: "sieja_dzwonka", image: siejaDzwonka },
  { id: "sandacz_galareta", image: sandaczGalareta },
  { id: "ryby_mazur", image: rybyMazur },
  { id: "pstrag_galareta", image: pstragGalareta },
  { id: "pstrag_dzwonka", image: pstragDzwonka },
  { id: "okon_galareta", image: okonGalareta },
  { id: "leszcz_filet", image: leszczFilet },
  { id: "karp_galareta", image: karpGalareta },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export function JarMarinades() {
  const { t } = useTranslation();

  return (
    <section id="marinades" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            {t("marinades.badge")}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-5 text-balance">
            {t("marinades.title")}
          </h2>
          <p className="text-muted-foreground text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            {t("marinades.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {jarMarinades.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <Card className="overflow-hidden group border border-border/50 bg-card shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="relative bg-gradient-to-b from-muted/20 to-muted/40 p-6">
                  <div className="h-48 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={t(`marinades.items.${product.id}.name`)}
                      className="h-full w-auto max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <Badge 
                    variant="secondary" 
                    className="absolute top-3 right-3 text-xs font-medium bg-primary/10 text-primary border-0"
                  >
                    {t("marinades.jarBadge")}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2 line-clamp-1">
                    {t(`marinades.items.${product.id}.name`)}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-1">
                    {t(`marinades.items.${product.id}.description`)}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
