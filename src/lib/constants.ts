export const SITE_NAME = "Homestead Hondas LLC";
export const SITE_DESCRIPTION =
  "Vintage Honda parts and vehicles. Specializing in 80s and 90s Honda Civic, Accord, Prelude, Integra, CRX, and more.";
export const SITE_TAGLINE = "Vintage Honda Parts & Vehicles";

export const SOCIAL_LINKS = {
  ebay: {
    label: "eBay Store",
    url: "#", // Replace with actual URL
    icon: "ebay",
  },
  facebook: {
    label: "Facebook",
    url: "#", // Replace with actual URL
    icon: "facebook",
  },
  instagram: {
    label: "Instagram",
    url: "#", // Replace with actual URL
    icon: "instagram",
  },
} as const;

export const FAQ_ITEMS = [
  {
    question: "What Honda models do you typically carry?",
    answer:
      "We specialize in vintage Hondas from the 1980s and 1990s, including Civic, Accord, Prelude, Integra, CRX, and more. Our inventory changes frequently, so check back often or contact us about specific models.",
  },
  {
    question: "How do I request a specific part?",
    answer:
      "Visit our Contact page and fill out the inquiry form. Include the year, model, and specific part you're looking for. We'll check our current inventory and get back to you as quickly as possible.",
  },
  {
    question: "Do you ship parts?",
    answer:
      "Yes, we ship parts nationwide. Shipping costs vary depending on the size and weight of the part. We'll provide a shipping quote when you inquire about a specific part.",
  },
  {
    question: "Can I pick up parts locally?",
    answer:
      "Absolutely! Local pickup is available. Contact us to arrange a time and we'll have your parts ready.",
  },
  {
    question: "Do you sell complete vehicles?",
    answer:
      "Yes! When we source a Honda that's in good overall condition, we'll clean it up and offer it for sale as a complete vehicle. Check our inventory page for vehicles currently listed as 'For Sale'.",
  },
  {
    question: "What's your return policy?",
    answer:
      "Since most of our parts are used/vintage, all sales are final. However, we thoroughly inspect and honestly describe every part. If there's an issue with your order, contact us and we'll work to make it right.",
  },
  {
    question: "How do I know if a part will fit my car?",
    answer:
      "When you inquire about a part, provide your vehicle's year, model, trim, and chassis code. We'll confirm compatibility before any sale. If you're unsure of your chassis code, we can help you figure it out.",
  },
] as const;

export const VEHICLE_STATUS_LABELS: Record<string, string> = {
  parting_out: "Parting Out",
  for_sale: "For Sale",
  sold: "Sold",
};
