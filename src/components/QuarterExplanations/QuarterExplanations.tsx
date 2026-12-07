import { useEffect, useRef, type CSSProperties } from "react";
import { Box, Typography } from "@mui/material";

import type { Locale } from "@app/i18n/config";

import "./QuarterExplanations.css";

const QUARTER_ACCENTS = {
  canada: "var(--secondary-main)",
  martyrs: "#8F1D2D",
  baptism: "#286D95",
  hope: "#34764D",
} as const;

const EMPHASIZED_MARTYRS: Record<Locale, string> = {
  en: "117 Vietnamese Martyrs",
  fr: "117 martyrs vietnamiens",
  it: "117 martiri vietnamiti",
  la: "centum septendecim martyres Vietnamici",
  nl: "117 Vietnamese martelaren",
};

type QuarterCopy = {
  name: string;
  label: string;
  description: string;
};

type Quarter = {
  content: QuarterCopy;
  accent: keyof typeof QUARTER_ACCENTS;
};

type QuarterCardStyle = CSSProperties & {
  "--quarter-accent": string;
};

type QuarterExplanationsProps = {
  locale: Locale;
  quarters: Quarter[];
};

const QuarterExplanations = ({
  locale,
  quarters,
}: QuarterExplanationsProps) => {
  const cardsRef = useRef<HTMLDivElement>(null);

  const emphasizedTerms = [
    "Ichthys",
    "Lạc Việt",
    "Thăng Long",
    EMPHASIZED_MARTYRS[locale],
  ];

  const emphasizeTerms = (text: string) => {
    const escapeRegExp = (value: string) =>
      value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(
      `(${emphasizedTerms.map(escapeRegExp).join("|")})`,
      "gi",
    );

    return text
      .split(pattern)
      .map((part, index) =>
        emphasizedTerms.some(
          (term) => term.toLocaleLowerCase() === part.toLocaleLowerCase(),
        ) ? (
          <strong key={`${part}-${index}`}>{part}</strong>
        ) : (
          part
        ),
      );
  };

  useEffect(() => {
    const cardsContainer = cardsRef.current;
    if (!cardsContainer || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.addEventListener(
              "animationend",
              () => entry.target.classList.remove("is-visible"),
              { once: true },
            );
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    cardsContainer
      .querySelectorAll(".arms-section")
      .forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <Box className="arms-cards" ref={cardsRef}>
      {quarters.map(({ content, accent }, index) => (
        <Box
          component="article"
          key={content.name}
          aria-labelledby={`arms-quarter-${index + 1}`}
          className="arms-section"
          tabIndex={0}
          style={
            {
              "--quarter-accent": QUARTER_ACCENTS[accent],
            } as QuarterCardStyle
          }
        >
          <Box
            component="span"
            className="arms-section-number"
            aria-hidden="true"
          >
            {index + 1}
          </Box>
          <Typography className="arms-section-label">
            {content.label}
          </Typography>
          <Typography
            variant="h2"
            id={`arms-quarter-${index + 1}`}
            className="arms-section-title"
          >
            {content.name}
          </Typography>
          <Typography className="arms-section-copy">
            {emphasizeTerms(content.description)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default QuarterExplanations;
