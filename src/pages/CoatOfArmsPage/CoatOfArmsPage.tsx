import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Box, Typography } from "@mui/material";

import Contact from "@app/components/Contact";
import Hero from "@app/components/Hero";
import QuarterExplanations from "@app/components/QuarterExplanations";
import { getLocalePath } from "@app/i18n/config";
import { useLanguage } from "@app/i18n/useLanguage";

import "./CoatOfArmsPage.css";

const CoatOfArmsPage = () => {
  const { locale, translations } = useLanguage();
  const { coatOfArms } = translations;

  return (
    <Box component="section" className="coat-of-arms-page">
      <Hero
        title={coatOfArms.title}
        subtitle={coatOfArms.subtitle}
        cta={{
          label: coatOfArms.home,
          href: getLocalePath(locale),
          startIcon: <ArrowBackIcon />,
        }}
      />

      <Box
        component="div"
        id="arms-explanation"
        className="page-load-item coat-of-arms-content"
      >
        <Box className="arms-container">
          <Box className="coat-of-arms-intro">
            <Typography className="coat-of-arms-intro-copy">
              {coatOfArms.intro}
            </Typography>
            <Box className="coat-of-arms-intro-divider" />
          </Box>

          <QuarterExplanations
            locale={locale}
            quarters={[
              { content: coatOfArms.firstQuarter, accent: "canada" },
              { content: coatOfArms.secondQuarter, accent: "martyrs" },
              { content: coatOfArms.thirdQuarter, accent: "baptism" },
              { content: coatOfArms.fourthQuarter, accent: "hope" },
            ]}
          />
        </Box>
      </Box>

      <Box className="page-load-item coat-of-arms-contact">
        <Contact />
      </Box>
    </Box>
  );
};

export default CoatOfArmsPage;
