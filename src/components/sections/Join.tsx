import { motion } from "framer-motion";
import { peace } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openContactModal } from "../../store/slices/uiSlice";
import styles, { layout } from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";

const Join = () => {
  const dispatch = useAppDispatch();

  const handleJoinClick = () => {
    dispatch(openContactModal({ mode: "community", topic: "Robotics AI Community" }));
  };

  return (
    <motion.section
      id="team"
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
          src={peace}
          alt="Friendly Robotics AI community companion waving"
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
          className={`${styles.heading2} text-left md:text-right`}
        >
          Join, The <br className="sm:block hidden" />
          <span className="text-gradient">Community.</span>
        </motion.h2>

        <motion.p
          variants={fadeIn("left", "tween", 0.25, 0.8)}
          className={`${styles.paragraph} max-w-[540px] mt-5 text-left md:text-right`}
        >
          Connect with robotics engineers, AI researchers, and enterprise innovators shaping the
          next generation of autonomous systems. Get early access to SDK releases, developer
          workshops, and live hardware telemetry showcases.
        </motion.p>

        <motion.div
          variants={fadeIn("up", "tween", 0.35, 0.7)}
          className="mt-8 self-start md:self-end"
        >
          <Button variant="lets-try" onClick={handleJoinClick}>
            Let&apos;s Try
          </Button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Join;
