import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface TitreSectionProps {
  /** Le sous-titre affiché au-dessus du titre principal */
  sousTitre?: string;
  /** Le titre principal de la section */
  titre: string;
  /** La description sous le titre */
  description?: string;
  /** Alignement du texte (left, center, right) */
  align?: "left" | "center" | "right";
  /** Couleur personnalisée pour la ligne et le texte */
  couleur?: string;
  /** Délai d'animation personnalisé en secondes */
  delai?: number;
  /** Composant enfant optionnel à afficher sous la description */
  children?: ReactNode;
}

const TitreSection = ({
  sousTitre,
  titre,
  description,
  align = "left",
  couleur = "#0A476C",
  delai = 0,
  children,
}: TitreSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Effet parallaxe basé sur le défilement
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  // Transformations pour l'effet parallaxe
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.98, 0.96]);

  // Classes d'alignement
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className="container mx-auto px-6 relative z-10 "
    >
      <motion.div
        className={`flex flex-col ${alignmentClasses[align]} mb-16`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2,
              delayChildren: delai,
            },
          },
        }}
      >
        {/* Ligne et sous-titre */}
        <motion.div
          className={`flex ${align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start"} items-center gap-4 mb-4`}
          variants={{
            hidden: { opacity: 0, x: align === "right" ? 30 : -30 },
            visible: { 
              opacity: 1, 
              x: 0,
              transition: {
                duration: 0.6,
                ease: "easeOut"
              }
            }
          }}
        >
          {align !== "right" && (
            <motion.div 
              className="h-1 w-12"
              style={{ backgroundColor: couleur }}
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: delai + 0.1 }}
            />
          )}
          
          {sousTitre && (
            <motion.span
              className="font-semibold uppercase tracking-wider text-sm inline-block"
              style={{ color: couleur }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: {
                    duration: 0.6,
                    ease: "backOut"
                  }
                }
              }}
            >
              {sousTitre}
            </motion.span>
          )}
          
          {align === "right" && (
            <motion.div 
              className="h-1 w-12"
              style={{ backgroundColor: couleur }}
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: delai + 0.1 }}
            />
          )}
        </motion.div>

        {/* Titre principal avec effet de révélation */}
        <div className="relative overflow-hidden">
          <motion.h2
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-4"
            style={{ color: couleur }}
            variants={{
              hidden: { 
                opacity: 0, 
                y: 50,
                filter: "blur(10px)"
              },
              visible: { 
                opacity: 1, 
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 0.8,
                  ease: [0.6, 0.05, 0.01, 0.9]
                }
              }
            }}
          >
            {titre}
          </motion.h2>
          
          {/* Effet de soulignement animé */}
          <motion.div
            className="h-1 absolute bottom-0 left-0"
            style={{ backgroundColor: couleur }}
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: delai + 0.3, ease: "easeInOut" }}
          />
        </div>

        {/* Description avec effet de fade */}
        {description && (
          <motion.div
            className="max-w-2xl mt-6"
            variants={{
              hidden: { 
                opacity: 0, 
                y: 30,
                clipPath: "inset(0 100% 0 0)"
              },
              visible: { 
                opacity: 1, 
                y: 0,
                clipPath: "inset(0 0% 0 0%)",
                transition: {
                  duration: 0.8,
                  delay: 0.2,
                  ease: "easeInOut"
                }
              }
            }}
          >
            <p className="text-muted-foreground font-lora text-lg">
              {description}
            </p>
          </motion.div>
        )}

        {/* Contenu enfant optionnel */}
        {children && (
          <motion.div
            className="mt-8"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: 0.4
                }
              }
            }}
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default TitreSection;