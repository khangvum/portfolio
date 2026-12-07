import { Box, Container, Typography, Button, Grid } from "@mui/material";
import type { ReactNode } from "react";

import coatOfArms from "@app/assets/coat-of-arms.png";
import { useLanguage } from "@app/i18n/useLanguage";

import "./Hero.css";

type HeroProps = {
  title: string;
  subtitle: string;
  id?: string;
  cta?: {
    label: string;
    href?: string;
    onClick?: () => void;
    startIcon?: ReactNode;
  };
};

const Hero = ({ title, subtitle, id, cta }: HeroProps) => {
  const { translations } = useLanguage();

  return (
    <Box component="section" className="hero-root page-load-item" id={id}>
      <Container className="hero-container" maxWidth="xl">
        <Grid container spacing={4}>
          {/* Left Column: Coat of Arms */}
          <Grid size={{ xs: 12, md: 6 }} className="hero-coat-of-arms-col">
            <Box
              component="img"
              src={coatOfArms}
              alt={translations.hero.imageAlt}
              className="hero-coat-of-arms"
            />
          </Grid>

          {/* Right Column: Hero Content */}
          <Grid size={{ xs: 12, md: 6 }} className="hero-content-col">
            <Typography variant="h1" className="hero-title">
              {title}
            </Typography>

            <Box className="hero-divider" />

            <Typography variant="h5" className="hero-subtitle">
              {subtitle}
            </Typography>

            {cta && (
              <Button
                variant="contained"
                color="secondary"
                size="large"
                className="hero-button"
                href={cta.href}
                onClick={cta.onClick}
                startIcon={cta.startIcon}
              >
                {cta.label}
              </Button>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
