import { motion } from "framer-motion";
import { favicon } from "../../assets";
import { footerLinks, socialMedia } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { openContactModal, openVideoModal, setActiveSection } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import type { FooterLinkItem } from "../../types";

const Footer = () => {
  const dispatch = useAppDispatch();

  const handleFooterAction = (item: FooterLinkItem) => {
    if (item.action === "video") {
      dispatch(openVideoModal());
      return;
    }
    if (item.action === "contact" || item.action === "community" || item.action === "demo") {
      dispatch(openContactModal({ mode: item.action, topic: item.topic }));
      return;
    }
    if (item.href?.startsWith("#")) {
      dispatch(setActiveSection(item.href.slice(1)));
    }
  };

  return (
    <footer
      className={`flex justify-center items-center ${styles.paddingY} flex-col relative overflow-hidden w-full`}
    >
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute z-[0] w-[60%] h-[60%] -right-[20%] top-0 blue__gradient opacity-50" />
      <div className="pointer-events-none absolute z-[0] w-[60%] h-[60%] -left-[20%] -bottom-[20%] pink__gradient opacity-30" />

      <div className={`${styles.boxWidth} ${styles.paddingX} flex flex-col relative z-[1]`}>
        <div className={`${styles.flexStart} md:flex-row flex-col mb-8 w-full`}>
          <div className="flex-1 flex flex-col justify-start md:mr-10 mr-0">
            <motion.a
              href="#home"
              onClick={() => dispatch(setActiveSection("home"))}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-row items-center w-fit"
            >
              <img
                src={favicon}
                alt="Mochrks Robotics AI logo"
                loading="lazy"
                decoding="async"
                className="w-[64px] h-[64px] object-contain"
              />
              <span className="ml-3 font-poppins font-bold text-white text-[24px]">
                ROBOTICS<span className="text-gradient"> AI</span>
              </span>
            </motion.a>
            <p className={`${styles.paragraph} mt-4 max-w-[320px]`}>
              A new way to explore and innovate in the world of Robotics and Artificial
              Intelligence.
            </p>
          </div>

          <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap gap-6 md:mt-0 mt-10">
            {footerLinks.map((column) => (
              <div key={column.title} className="flex flex-col min-w-[150px]">
                <h3 className="font-poppins font-medium text-[18px] leading-[27px] text-white">
                  {column.title}
                </h3>
                <ul className="list-none mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li
                      key={link.name}
                      className="font-poppins font-normal text-[15px] leading-[24px] text-dimWhite"
                    >
                      {link.action === "scroll" && link.href ? (
                        <a
                          href={link.href}
                          onClick={() => handleFooterAction(link)}
                          className="hover:text-secondary transition-colors duration-200"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleFooterAction(link)}
                          className="text-left hover:text-secondary transition-colors duration-200"
                        >
                          {link.name}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-between items-center md:flex-row flex-col gap-5 pt-6 border-t border-[#3F3E45]">
          <p className="font-poppins font-normal text-center text-[15px] sm:text-[16px] leading-[26px] text-white/90">
            Copyright © 2026 <span className="text-secondary font-semibold">Mochrks</span>. All
            Rights Reserved.
          </p>

          <div className="flex flex-row items-center gap-6">
            {socialMedia.map((social) => (
              <motion.a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Mochrks on ${social.name}`}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="inline-flex items-center justify-center rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <img
                  src={social.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-[21px] h-[21px] object-contain"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
