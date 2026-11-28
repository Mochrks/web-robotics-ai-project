import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROBOT_SERVICES } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { selectService } from "../../store/slices/catalogSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";

const Services = () => {
  const dispatch = useAppDispatch();

  return (
    <motion.section
      id="services"
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} flex-col glass2 rounded-[20px] box-shadow w-full`}
    >
      <div className="w-full flex flex-col items-center">
        <motion.p
          variants={textVariant(0.1)}
          className="font-poppins text-sm font-semibold uppercase tracking-[0.2em] text-secondary text-center"
        >
          Services
        </motion.p>

        <motion.h2
          variants={textVariant(0.2)}
          className="mt-2 font-poppins font-semibold sm:text-[44px] text-[28px] text-gradient text-center sm:leading-[58px] leading-[38px] max-w-[920px]"
        >
          Our Purpose Is To Deliver Excellence In Service And Execution
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          {ROBOT_SERVICES.map((unit, index) => {
            const direction = index === 0 ? "right" : index === 1 ? "up" : "left";
            return (
              <motion.button
                key={unit.id}
                type="button"
                variants={fadeIn(direction, "tween", 0.15 + index * 0.1, 0.75)}
                onClick={() => dispatch(selectService(unit.id))}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161927]/55 p-5 text-left transition-all duration-300 hover:-translate-y-2 hover:border-secondary/50 hover:bg-[#1b2035]/80 hover:shadow-[0_16px_40px_rgba(0,246,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-secondary">
                    {unit.code}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-dimWhite transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-secondary" />
                </div>

                <div className="my-5 flex h-[240px] sm:h-[260px] w-full items-end justify-center">
                  <img
                    src={unit.image}
                    alt={unit.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h3 className="font-poppins text-lg font-semibold text-white group-hover:text-secondary transition-colors">
                    {unit.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-dimWhite leading-snug">{unit.role}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Services;
