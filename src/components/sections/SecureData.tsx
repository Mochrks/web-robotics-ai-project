import { motion } from "framer-motion";
import { robot2 } from "../../assets";
import styles, { layout } from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";

const SecureData = () => (
  <motion.section
    id="about"
    variants={staggerContainer(0.1, 0.1)}
    initial="hidden"
    whileInView="show"
    viewport={viewportConfig}
    className={layout.section}
  >
    <motion.div
      variants={fadeIn("right", "tween", 0.15, 0.8)}
      className={`${layout.sectionImg} flex-col`}
    >
      <img
        src={robot2}
        alt="Encrypted neural security robotic system"
        loading="lazy"
        decoding="async"
        className="w-full max-w-[420px] h-auto object-contain"
      />
    </motion.div>

    <motion.div
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${layout.sectionInfo} items-start md:items-end`}
    >
      <motion.h2
        variants={textVariant(0.15)}
        className={`${styles.heading2} text-left md:text-right text-gradient`}
      >
        Secure Data, <br className="sm:block hidden" /> Secure data AI is crucial.
      </motion.h2>
      <motion.p
        variants={fadeIn("left", "tween", 0.25, 0.8)}
        className={`${styles.paragraph} max-w-[540px] mt-5 text-left md:text-right`}
      >
        Secure data AI involves implementing measures to safeguard sensitive information used in AI
        models, such as end-to-end encryption, zero-trust access controls, and data anonymization
        techniques across every autonomous robotic node.
      </motion.p>
    </motion.div>
  </motion.section>
);

export default SecureData;
