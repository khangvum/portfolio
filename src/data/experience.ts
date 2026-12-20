/** @brief Shared repository metadata attached to an experience point. */
export type ExperiencePointMetadata = {
  linkText: string;
  linkUrl: string;
};

/** @brief Shared metadata for one localized experience entry. */
export type ExperienceMetadata = {
  pointLinks: (ExperiencePointMetadata[] | null)[];
};

/** @brief Shared experience metadata, ordered to match each locale's job list. */
export const experienceMetadata: ExperienceMetadata[] = [
  {
    pointLinks: [
      [
        {
          linkText: "khangvum/reqnroll-automation",
          linkUrl: "https://github.com/khangvum/reqnroll-automation",
        },
      ],
      null,
      null,
    ],
  },
  {
    pointLinks: [
      null,
      [
        {
          linkText: "khangvum-com/answer-files",
          linkUrl: "https://github.com/khangvum-com/answer-files",
        },
      ],
      null,
    ],
  },
  {
    pointLinks: [
      [
        {
          linkText: "khangvum/nixos-wsl",
          linkUrl: "https://github.com/khangvum/nixos-wsl",
        },
      ],
      [
        {
          linkText: "khangvum-com/ansible-config",
          linkUrl: "https://github.com/khangvum-com/ansible-config",
        },
        {
          linkText: "khangvum-com/terraform-infra",
          linkUrl: "https://github.com/khangvum-com/terraform-infra",
        },
      ],
      null,
    ],
  },
];
