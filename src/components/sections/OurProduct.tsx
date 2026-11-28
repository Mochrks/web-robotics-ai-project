import { motion } from "framer-motion";
import { PRODUCTS } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectProduct } from "../../store/slices/catalogSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";

const OurProduct = () => {
  const dispatch = useAppDispatch();
  const selectedProductId = useAppSelector((state) => state.catalog.selectedProductId);

  return (
    <motion.section
      id="product"
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.flexCenter} ${styles.paddingY} flex-col w-full`}
    >
      <div className="w-full flex flex-col items-center">
        <motion.p
          variants={textVariant(0.1)}
          className="font-poppins text-sm font-semibold uppercase tracking-[0.2em] text-secondary text-center"
        >
          Our Products
        </motion.p>

        <motion.h2
          variants={textVariant(0.2)}
          className="mt-2 font-poppins font-semibold sm:text-[46px] text-[30px] max-w-[900px] text-gradient text-center sm:leading-[60px] leading-[40px] w-full"
        >
          Revolutionize Your Life with Our Advanced AI Robot.
        </motion.h2>

        <motion.p
          variants={textVariant(0.25)}
          className={`${styles.paragraph} max-w-[820px] mt-5 text-center`}
        >
          Our products are designed to simplify complex tasks and improve efficiency across
          industries — from manufacturing and logistics to healthcare and security. Select any AI
          module below to inspect capabilities and performance metrics.
        </motion.p>

        <div className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-8 w-full max-w-[920px]">
          {PRODUCTS.map((product, index) => {
            const isSelected = selectedProductId === product.id;
            return (
              <motion.button
                key={product.id}
                type="button"
                variants={fadeIn("up", "tween", 0.1 + index * 0.08, 0.65)}
                onClick={() => dispatch(selectProduct(product.id))}
                aria-label={`Inspect ${product.name} AI module`}
                className={`group flex flex-col items-center rounded-[24px] border p-4 sm:p-5 w-[156px] xs:w-[196px] sm:w-[240px] transition-all duration-300 hover:-translate-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isSelected || product.highlight
                    ? "border-secondary/60 bg-secondary/[0.08] shadow-[0_12px_36px_rgba(0,246,255,0.16)]"
                    : "border-white/10 bg-white/[0.03] hover:border-secondary/45 hover:bg-white/[0.06]"
                }`}
              >
                <div className="w-full flex items-center justify-center">
                  <img
                    src={product.icon}
                    alt={`${product.name} robotic AI module`}
                    loading="lazy"
                    decoding="async"
                    className="w-[120px] xs:w-[140px] sm:w-[152px] h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs text-dimWhite text-center line-clamp-2 leading-relaxed">
                  {product.tagline}
                </p>
                <span className="mt-2.5 text-[11px] font-semibold uppercase tracking-wider text-secondary opacity-85 group-hover:opacity-100">
                  Inspect Module →
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default OurProduct;
