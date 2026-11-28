import { motion } from "framer-motion";
import { robot3 } from "../../assets";
import styles, { layout } from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";

const DataAnalysis = () => (
  <motion.section
    id="analytics"
    variants={staggerContainer(0.1, 0.1)}
    initial="hidden"
    whileInView="show"
    viewport={viewportConfig}
    className={`${layout.section} relative`}
  >
    <div className="pointer-events-none absolute z-0 w-[32%] h-[50%] -left-[12%] top-[20%] rounded-full gradient-02-3 opacity-35" />

    <motion.div
      variants={fadeIn("right", "tween", 0.15, 0.8)}
      className={`${layout.sectionInfo} relative z-10`}
    >
      <motion.h2 variants={textVariant(0.1)} className={`${styles.heading2} text-gradient`}>
        Data Analysis, <br className="sm:block hidden" /> Effective data analysis requires careful
        planning
      </motion.h2>
      <p className={`${styles.paragraph} max-w-[560px] mt-5`}>
        Data analysis helps identify areas for improvement, detect anomalies or errors in telemetry,
        and provide actionable insights into operational performance. It also requires careful
        consideration of ethical and privacy standards related to data collection and use.
      </p>
    </motion.div>

    <motion.div
      variants={fadeIn("left", "tween", 0.2, 0.8)}
      className={`${layout.sectionImg} flex-col relative z-10`}
    >
      <img
        src={robot3}
        alt="AI robotic system visualizing enterprise data analysis"
        loading="lazy"
        decoding="async"
        className="w-full max-w-[440px] h-auto object-contain"
      />
    </motion.div>
  </motion.section>
);

export default DataAnalysis;
