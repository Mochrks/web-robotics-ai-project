import { motion } from "framer-motion";
import { robot } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openVideoModal, setActiveSection } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";

const Hero = () => {
  const dispatch = useAppDispatch();

  const handleExploreClick = () => {
    dispatch(setActiveSection("product"));
    const target = document.getElementById("product");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex md:flex-row flex-col items-center gap-10 sm:py-10 py-6"
    >
      {/* Left Content Column */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6 relative z-10 w-full`}
      >
        <motion.div variants={textVariant(0.1)} className="w-full">
          <h1 className="font-poppins font-semibold text-[44px] xs:text-[56px] sm:text-[68px] md:text-[76px] leading-[1.12] text-white tracking-tight">
            Smart &amp; <br className="sm:block hidden" />
            <span className="text-gradient">Technology</span>
          </h1>
        </motion.div>

        <motion.p
          variants={textVariant(0.2)}
          className={`${styles.paragraph} max-w-[600px] mt-6 sm:mt-8 text-left`}
        >
          Our team of experts is dedicated to creating innovative solutions that simplify complex
          processes, increase productivity, and enhance safety. We understand that every industry
          has its unique challenges, and we work closely with our clients to develop customized
          robotic solutions that meet their specific needs.
        </motion.p>

        <motion.div
          variants={fadeIn("up", "tween", 0.3, 0.7)}
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
        >
          <Button variant="explore" onClick={handleExploreClick}>
            Explore Now
          </Button>
          <Button variant="watch" onClick={() => dispatch(openVideoModal())}>
            Watch now
          </Button>
        </motion.div>
      </motion.div>

      {/* Right Visual Column */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full xl:px-0 sm:px-16 px-6 md:px-0">
        {/* Decorative Vertical Guide Lines */}
        <div className="pointer-events-none hidden md:block absolute z-0 border-l border-gray-300 h-[140%] -left-[10%] top-[-15%] opacity-5" />
        <div className="pointer-events-none hidden md:block absolute z-0 border-l border-gray-300 h-[140%] right-[48%] top-[-15%] opacity-5" />
        <div className="pointer-events-none hidden md:block absolute z-0 border-l border-gray-300 h-[140%] right-[4%] top-[-15%] opacity-5" />

        {/* Ambient Gradients */}
        <div className="pointer-events-none absolute z-[1] w-[110%] h-[55%] -left-[25%] top-[10%] rounded-full gradient-01-1 opacity-75" />
        <div className="pointer-events-none absolute z-[1] w-[40%] h-[35%] left-[5%] top-[30%] rounded-full gradient-02-2 opacity-60" />
        <div className="pointer-events-none absolute z-[0] w-[55%] h-[50%] -left-[20%] top-[40%] rounded-full gradient-02 opacity-50" />

        {/* Primary Hero Robot Image */}
        <motion.div
          variants={fadeIn("left", "tween", 0.2, 0.9)}
          initial="hidden"
          whileInView="show"
          viewport={viewportConfig}
          className="relative z-[5] w-full flex justify-center"
        >
          <img
            src={robot}
            alt="Autonomous Robotics AI humanoid assistant"
            fetchPriority="high"
            className="w-full max-w-[440px] md:max-w-[520px] h-auto object-contain relative z-[5]"
          />
        </motion.div>

        {/* Glass Accent & Brand Statement */}
        <motion.div
          variants={fadeIn("up", "tween", 0.35, 0.7)}
          initial="hidden"
          whileInView="show"
          viewport={viewportConfig}
          className="relative z-[6] -mt-6 sm:-mt-10 w-full max-w-[560px] glass px-5 py-4 sm:px-7 sm:py-5"
        >
          <p className="font-poppins font-normal text-dimWhite text-sm sm:text-[15px] leading-relaxed text-left md:text-center">
            Whether you&apos;re looking to streamline your production line, automate your warehouse,
            or enhance your healthcare services,{" "}
            <span className="text-white font-medium">Robotics AI</span> has the expertise and
            experience to help you achieve your goals.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
