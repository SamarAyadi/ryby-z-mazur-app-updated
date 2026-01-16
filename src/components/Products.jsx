import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";

import suszoneSnacki from "@/assets/dried/suszone_snacki.png";
import suszoneIkra from "@/assets/dried/suszone_ikra.png";
import suszoneTunczyk from "@/assets/dried/suszone_tunczyk.png";

const products = [
  { id: "szczupak", image: suszoneSnacki },
  { id: "karp", image: suszoneIkra },
  { id: "okon", image: suszoneTunczyk },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export function Products() {
  const { t } = useTranslation();

  return (
    <section id="products" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            {t("catalog.categories.suszone")}
          </span>
          <h2
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-5 text-balance"
            data-testid="text-products-title"
          >
            {t("products.title")}
          </h2>
          <p
            className="text-muted-foreground text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed"
            data-testid="text-products-subtitle"
          >
            {t("products.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <Card
                className="overflow-hidden group card-hover border-0 shadow-md bg-card"
                data-testid={`card-product-${product.id}`}
              >
                <AspectRatio ratio={4 / 3}>
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={product.image}
                      alt={t(`products.items.${product.id}.name`)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </AspectRatio>
                <CardContent className="p-6 lg:p-8">
                  <h3
                    className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-3"
                    data-testid={`text-product-name-${product.id}`}
                  >
                    {t(`products.items.${product.id}.name`)}
                  </h3>
                  <p
                    className="text-muted-foreground text-sm lg:text-base leading-relaxed"
                    data-testid={`text-product-desc-${product.id}`}
                  >
                    {t(`products.items.${product.id}.description`)}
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