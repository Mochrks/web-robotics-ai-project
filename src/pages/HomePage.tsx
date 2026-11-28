import { useEffect } from "react";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import DataAnalysis from "../components/sections/DataAnalysis";
import Hero from "../components/sections/Hero";
import Join from "../components/sections/Join";
import OurProduct from "../components/sections/OurProduct";
import SecureData from "../components/sections/SecureData";
import Services from "../components/sections/Services";
import ContactModal from "../components/ui/ContactModal";
import DetailModal from "../components/ui/DetailModal";
import Toast from "../components/ui/Toast";
import VideoDemoModal from "../components/ui/VideoDemoModal";
import { useAppDispatch } from "../store/hooks";
import { setActiveSection } from "../store/slices/uiSlice";
import styles from "../styles/style";

const OBSERVED_SECTIONS = ["home", "about", "services", "analytics", "product", "team"];

const HomePage = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            dispatch(setActiveSection(entry.target.id));
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [dispatch]);

  return (
    <div className="bg-primary w-full overflow-x-clip min-h-screen flex flex-col">
      <header className={`${styles.paddingX} ${styles.flexCenter} relative z-50`}>
        <div className={styles.boxWidth}>
          <Navbar />
        </div>
      </header>

      <main className="flex-1">
        <div className={`bg-primary ${styles.flexStart} sm:pb-16 pb-8`}>
          <div className={styles.boxWidth}>
            <Hero />
          </div>
        </div>

        <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
          <div className={styles.boxWidth}>
            <SecureData />
            <Services />
            <DataAnalysis />
            <OurProduct />
            <Join />
          </div>
        </div>
      </main>

      <Footer />

      {/* Interactive Modals & Feedback */}
      <DetailModal />
      <VideoDemoModal />
      <ContactModal />
      <Toast />
    </div>
  );
};

export default HomePage;
