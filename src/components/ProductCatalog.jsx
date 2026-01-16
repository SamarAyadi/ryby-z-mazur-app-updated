import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Search, X, Filter, ZoomIn, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Dried fish images
import suszoneSnacki from "@/assets/dried/suszone_snacki.png";
import suszoneIkra from "@/assets/dried/suszone_ikra.png";
import suszoneTunczyk from "@/assets/dried/suszone_tunczyk.png";
import suszoneLuz from "@/assets/dried/suszone_luz.png";
import suszoneMarlin from "@/assets/dried/suszone_marlin.png";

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

// Deli product images
import szynkaRybna from "@/assets/deli/szynka_rybna.png";
import salcesonRybny from "@/assets/deli/salceson_rybny.png";

// Smoked fish images (real uploaded photos only)
import poledwicaMarlin from "@/assets/smoked/poledwica_marlin.png";
import poledwicaTunczyk from "@/assets/smoked/poledwica_tunczyk.png";
import pstragPieczony from "@/assets/smoked/pstrag_pieczony.png";
import pstragFiletSlodkoOstry from "@/assets/smoked/pstrag_filet_slodko_ostry.png";
import wegorzWedzony2 from "@/assets/smoked/wegorz_wedzony_2.png";
import szczupakFilet from "@/assets/smoked/szczupak_filet.png";
import tunczykPoledwica from "@/assets/smoked/tunczyk_poledwica.png";
import pstragWedzonyCaly from "@/assets/smoked/pstrag_wedzony_caly.png";
import pstragDzwonkaSmoked from "@/assets/smoked/pstrag_dzwonka.png";

// Products data with category info
const products = [
  // Dried fish products
  { id: "szczupak", categoryId: "dried", image: suszoneSnacki, i18nKey: "catalog.products.szczupak" },
  { id: "karp", categoryId: "dried", image: suszoneIkra, i18nKey: "catalog.products.karp" },
  { id: "okon", categoryId: "dried", image: suszoneTunczyk, i18nKey: "catalog.products.okon" },
  { id: "ryby_suszone_luz", categoryId: "dried", image: suszoneLuz, i18nKey: "catalog.products.ryby_suszone_luz" },
  { id: "marlin_suszony", categoryId: "smoked", image: suszoneMarlin, i18nKey: "catalog.products.marlin_suszony" },
  // Smoked fish products (real photos only)
  { id: "wegorz_wedzony", categoryId: "smoked", image: wegorzWedzony2, i18nKey: "catalog.products.wegorz_wedzony" },
  { id: "szczupak_filet_wedzony", categoryId: "smoked", image: szczupakFilet, i18nKey: "catalog.products.szczupak_filet_wedzony" },
  { id: "tunczyk_poledwica_zimno", categoryId: "smoked", image: tunczykPoledwica, i18nKey: "catalog.products.tunczyk_poledwica_zimno" },
  { id: "pstrag_wedzony_caly", categoryId: "smoked", image: pstragWedzonyCaly, i18nKey: "catalog.products.pstrag_wedzony_caly" },
  { id: "pstrag_dzwonka_wedzona", categoryId: "smoked", image: pstragDzwonkaSmoked, i18nKey: "catalog.products.pstrag_dzwonka_wedzona" },
  { id: "poledwica_marlin", categoryId: "smoked", image: poledwicaMarlin, i18nKey: "catalog.products.poledwica_marlin" },
  { id: "poledwica_tunczyk", categoryId: "smoked", image: poledwicaTunczyk, i18nKey: "catalog.products.poledwica_tunczyk" },
  { id: "pstrag_pieczony", categoryId: "smoked", image: pstragPieczony, i18nKey: "catalog.products.pstrag_pieczony" },
  { id: "pstrag_filet_slodko_ostry", categoryId: "smoked", image: pstragFiletSlodkoOstry, i18nKey: "catalog.products.pstrag_filet_slodko_ostry" },
  // Jar marinades
  { id: "wegorz_sos", categoryId: "marinades", image: wegorzSos, i18nKey: "catalog.products.wegorz_sos" },
  { id: "wegorz_galareta", categoryId: "marinades", image: wegorzGalareta, i18nKey: "catalog.products.wegorz_galareta" },
  { id: "szczupak_galareta", categoryId: "marinades", image: szczupakGalareta, i18nKey: "catalog.products.szczupak_galareta" },
  { id: "sum_pieca", categoryId: "marinades", image: sumPieca, i18nKey: "catalog.products.sum_pieca" },
  { id: "sielawa_imbir", categoryId: "marinades", image: sielawaImbir, i18nKey: "catalog.products.sielawa_imbir" },
  { id: "sieja_dzwonka", categoryId: "marinades", image: siejaDzwonka, i18nKey: "catalog.products.sieja_dzwonka" },
  { id: "sandacz_galareta", categoryId: "marinades", image: sandaczGalareta, i18nKey: "catalog.products.sandacz_galareta" },
  { id: "ryby_mazur", categoryId: "marinades", image: rybyMazur, i18nKey: "catalog.products.ryby_mazur" },
  { id: "pstrag_galareta", categoryId: "marinades", image: pstragGalareta, i18nKey: "catalog.products.pstrag_galareta" },
  { id: "pstrag_dzwonka", categoryId: "marinades", image: pstragDzwonka, i18nKey: "catalog.products.pstrag_dzwonka" },
  { id: "okon_galareta", categoryId: "marinades", image: okonGalareta, i18nKey: "catalog.products.okon_galareta" },
  { id: "leszcz_filet", categoryId: "marinades", image: leszczFilet, i18nKey: "catalog.products.leszcz_filet" },
  { id: "karp_galareta", categoryId: "marinades", image: karpGalareta, i18nKey: "catalog.products.karp_galareta" },
// Deli products
  { id: "szynka_rybna", categoryId: "deli", image: szynkaRybna, i18nKey: "catalog.products.szynka_rybna" },
  { id: "salceson_rybny", categoryId: "deli", image: salcesonRybny, i18nKey: "catalog.products.salceson_rybny" },
];

// Derive categories from product data
const categoryIds = [...new Set(products.map(p => p.categoryId))];
const categories = [
  { id: "all", i18nKey: "catalog.categories.all" },
  ...categoryIds.map(id => ({ id, i18nKey: `catalog.categories.${id}` }))
];

// Get counts per category
const categoryCounts = products.reduce((acc, product) => {
  acc[product.categoryId] = (acc[product.categoryId] || 0) + 1;
  return acc;
}, { all: products.length });

export function ProductCatalog() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.categoryId === activeCategory;
      const productName = t(`${product.i18nKey}.name`).toLowerCase();
      const matchesSearch = searchQuery === "" || productName.includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "name-asc") {
      result = [...result].sort((a, b) => 
        t(`${a.i18nKey}.name`).localeCompare(t(`${b.i18nKey}.name`))
      );
    } else if (sortBy === "name-desc") {
      result = [...result].sort((a, b) => 
        t(`${b.i18nKey}.name`).localeCompare(t(`${a.i18nKey}.name`))
      );
    } else if (sortBy === "category") {
      result = [...result].sort((a, b) => a.categoryId.localeCompare(b.categoryId));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, t]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setMobileMenuOpen(false);
  };

  return (
    <section id="catalog" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            {t("catalog.badge")}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-5 text-balance">
            {t("catalog.title")}
          </h2>
          <p className="text-muted-foreground text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            {t("catalog.subtitle")}
          </p>
        </motion.div>

        {/* Main Layout: Sidebar + Grid */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 bg-card rounded-2xl border border-border/30 p-5 shadow-lg">
              <h3 className="font-semibold text-foreground text-base mb-4 uppercase tracking-wide">
                {t("catalog.filters.categoriesLabel")}
              </h3>
              <nav className="space-y-1 max-h-[70vh] overflow-y-auto">
                {categories.map((category) => {
                  const count = categoryCounts[category.id] || 0;
                  const isActive = activeCategory === category.id;

                  return (
                    <button
                      type="button"
                      key={category.id}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleCategoryChange(category.id);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-sm ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      }`}
                    >
                      <span className={isActive ? "font-semibold" : "font-medium"}>
                        {t(category.i18nKey)}
                      </span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        isActive ? "bg-primary-foreground/20" : "bg-muted"
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            {/* Top Controls */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              {/* Mobile Category Button */}
              <div className="lg:hidden">
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto gap-2 bg-card">
                      <Filter className="h-4 w-4" />
                      {t("catalog.filters.title")}
                      {activeCategory !== "all" && (
                        <Badge variant="secondary" className="ml-1 text-xs">
                          {t(`catalog.categories.${activeCategory}`)}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 bg-background">
                    <SheetHeader>
                      <SheetTitle className="text-left">{t("catalog.filters.title")}</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 space-y-1">
                      {categories.map((category) => {
                        const count = categoryCounts[category.id] || 0;
                        const isActive = activeCategory === category.id;

                        return (
                          <button
                            type="button"
                            key={category.id}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleCategoryChange(category.id);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 text-sm ${
                              isActive
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                            }`}
                          >
                            <span className={isActive ? "font-semibold" : "font-medium"}>
                              {t(category.i18nKey)}
                            </span>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              isActive ? "bg-primary-foreground/20" : "bg-muted"
                            }`}>
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("catalog.searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 bg-card border-border/30 h-11"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-44 bg-card border-border/30 h-11">
                  <ArrowUpDown className="h-4 w-4 mr-2 text-muted-foreground" />
                  <SelectValue placeholder={t("catalog.sort.default")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">{t("catalog.sort.default")}</SelectItem>
                  <SelectItem value="name-asc">{t("catalog.sort.nameAsc")}</SelectItem>
                  <SelectItem value="name-desc">{t("catalog.sort.nameDesc")}</SelectItem>
                  <SelectItem value="category">{t("catalog.sort.category")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {t("catalog.showing", { count: filteredProducts.length })}
              </p>
              {activeCategory !== "all" && (
                <button
                  onClick={() => setActiveCategory("all")}
                  className="text-sm text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
                >
                  {t("catalog.filters.clear")}
                </button>
              )}
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {filteredProducts.map((product) => {
                  const isJar = product.categoryId === "marinades";
                  const categoryLabel = t(`catalog.categories.${product.categoryId}`);
                  
                  return (
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      onClick={() => setSelectedProduct(product)}
                      className="group cursor-pointer rounded-xl border border-border/30 bg-card shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                    >
                      {/* Image container */}
                      <div 
                        className="relative h-40 sm:h-48 md:h-52 overflow-hidden flex items-center justify-center p-4 sm:p-6"
                        style={{
                          background: isJar 
                            ? 'linear-gradient(135deg, hsl(45 80% 90% / 0.8) 0%, hsl(30 80% 92% / 0.6) 50%, hsl(45 80% 88% / 0.7) 100%)' 
                            : 'hsl(var(--muted) / 0.4)'
                        }}
                      >
                        <img
                          src={product.image}
                          alt={t(`${product.i18nKey}.name`)}
                          className="max-h-full max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        
                        {/* Category badge */}
                        <Badge 
                          variant="secondary" 
                          className="absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] sm:text-xs font-medium bg-background/90 backdrop-blur-sm text-foreground border-0 px-2 py-0.5 sm:px-2.5 sm:py-1"
                        >
                          {categoryLabel}
                        </Badge>
                        
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <div className="bg-background/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                              <ZoomIn className="h-5 w-5 text-foreground" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Product name */}
                      <div className="p-3 sm:p-4">
                        <h3 className="font-serif text-sm sm:text-base font-semibold text-foreground text-center line-clamp-2">
                          {t(`${product.i18nKey}.name`)}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg mb-4">
                  {t("catalog.noProducts")}
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                >
                  {t("catalog.resetFilters")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-background border-border/50">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl md:text-3xl text-foreground">
                  {t(`${selectedProduct.i18nKey}.name`)}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {t("catalog.quickView.description")}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                {/* Product Image */}
                <div 
                  className="relative rounded-xl overflow-hidden p-6 flex items-center justify-center aspect-square"
                  style={{
                    background: selectedProduct.categoryId === "marinades"
                      ? 'linear-gradient(135deg, hsl(45 80% 95% / 0.9) 0%, hsl(30 80% 93% / 0.8) 50%, hsl(45 80% 92% / 0.85) 100%)' 
                      : 'hsl(var(--muted) / 0.3)'
                  }}
                >
                  <img
                    src={selectedProduct.image}
                    alt={t(`${selectedProduct.i18nKey}.name`)}
                    className="max-h-full max-w-full object-contain drop-shadow-lg"
                  />
                  <Badge
                    className="absolute top-4 right-4 text-sm font-medium bg-background/90 text-foreground border-0 px-3 py-1"
                  >
                    {t(`catalog.categories.${selectedProduct.categoryId}`)}
                  </Badge>
                </div>
                
                {/* Product Details */}
                <div className="flex flex-col justify-center space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      {t("catalog.quickView.description")}
                    </h4>
                    <p className="text-foreground text-base leading-relaxed">
                      {t(`${selectedProduct.i18nKey}.description`)}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      {t("catalog.quickView.category")}
                    </h4>
                    <p className="text-foreground font-medium">
                      {t(`catalog.categories.${selectedProduct.categoryId}`)}
                    </p>
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setSelectedProduct(null)}
                    >
                      {t("catalog.quickView.close")}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default ProductCatalog;
