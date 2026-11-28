import { motion } from "framer-motion";
import { close, menu } from "../../assets";
import { navLinks } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  closeMobileMenu,
  openContactModal,
  setActiveSection,
  toggleMobileMenu,
} from "../../store/slices/uiSlice";
import { fadeIn, navVariants } from "../../utils/motion";
import Button from "../ui/Button";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const isMobileMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  const handleNavClick = (sectionId: string) => {
    dispatch(setActiveSection(sectionId));
    dispatch(closeMobileMenu());
  };

  const handleContactClick = () => {
    dispatch(openContactModal({ mode: "contact", topic: "General Inquiry" }));
  };

  return (
    <motion.nav
      aria-label="Main navigation"
      variants={navVariants}
      initial="hidden"
      animate="show"
      className="relative z-50 w-full flex py-6 justify-between items-center"
    >
      <motion.a
        href="#home"
        onClick={() => handleNavClick("home")}
        variants={fadeIn("up", "tween", 0.1, 0.5)}
        initial="hidden"
        animate="show"
        className="font-poppins font-semibold text-[22px] leading-tight text-white tracking-tight hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
      >
        Mochrks
      </motion.a>

      {/* Desktop Navigation */}
      <div className="hidden sm:flex flex-1 items-center justify-end gap-8 md:gap-10">
        <ul className="list-none flex items-center gap-8 md:gap-10">
          {navLinks.map((nav) => {
            const isActive = activeSection === nav.id;
            return (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => handleNavClick(nav.id)}
                  className={`font-poppins text-[16px] transition-colors duration-200 hover:text-white ${
                    isActive ? "font-medium text-white" : "font-normal text-dimWhite"
                  }`}
                >
                  {nav.title}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center">
          <Button variant="contact" onClick={handleContactClick}>
            Contact
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="sm:hidden flex items-center gap-3">
        <Button variant="contact" onClick={handleContactClick} className="px-3.5 py-1 text-xs">
          Contact
        </Button>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          onClick={() => dispatch(toggleMobileMenu())}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <img
            src={isMobileMenuOpen ? close : menu}
            alt=""
            aria-hidden="true"
            className="w-[22px] h-[22px] object-contain"
          />
        </button>

        {isMobileMenuOpen && (
          <div className="sidebar absolute top-[76px] right-0 z-50 w-[220px] rounded-2xl border border-white/15 bg-[#1a1f35]/95 p-6 shadow-2xl backdrop-blur-xl">
            <ul className="list-none flex flex-col gap-4">
              {navLinks.map((nav) => {
                const isActive = activeSection === nav.id;
                return (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={() => handleNavClick(nav.id)}
                      className={`block font-poppins text-[17px] transition-colors ${
                        isActive
                          ? "font-semibold text-secondary"
                          : "font-medium text-dimWhite hover:text-white"
                      }`}
                    >
                      {nav.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
