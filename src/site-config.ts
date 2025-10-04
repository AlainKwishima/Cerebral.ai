export const siteConfig = {
  name: "Cerebral",
  description: "Futuristic AI SaaS Landing Page. Built by Alain Kwishima.",
  creator: "MrInspection",
  links: {
    repositoryUrl: "https://github.com/AlainKwishima/Cerebral.ai",
    creatorGithubUrl: "https://github.com/AlainKwishima/",
    deploymentUrl: "https://Cerebral-ai.vercel.app/"
  },
  openGraph: {
    imageUrl: "https://Cerebral-ai.vercel.app/opengraph-image.png",
    imageWidth: 1200,
    imageHeight: 630,
  },
  twitter: {
    creator: "@MrInspection",
    cardType: "summary_large_image",
    imageUrl: "https://Cerebral-ai.vercel.app/opengraph-image.png"
  },
}

export type SiteConfig = typeof siteConfig