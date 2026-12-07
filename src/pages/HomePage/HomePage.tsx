import { Box } from "@mui/material";

import About from "@app/components/About";
import Contact from "@app/components/Contact";
import Experience from "@app/components/Experience";
import Hero from "@app/components/Hero";
import Projects from "@app/components/Projects";
import { getCoatOfArmsPath } from "@app/i18n/config";
import { useLanguage } from "@app/i18n/useLanguage";

const HomePage = () => {
  const { locale, translations } = useLanguage();

  return (
    <>
      <Hero
        id="home"
        title="Khang Vu"
        subtitle={translations.hero.subtitle}
        cta={{
          label: translations.hero.button,
          href: getCoatOfArmsPath(locale),
        }}
      />

      <Box className="page-load-item about-section">
        <About />
      </Box>

      <Box className="page-load-item experience-section">
        <Experience />
      </Box>

      <Box className="page-load-item projects-section">
        <Projects />
      </Box>

      <Box component="footer" className="page-load-item contact-section">
        <Contact />
      </Box>
    </>
  );
};

export default HomePage;
