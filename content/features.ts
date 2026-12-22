export type FeatureItem = {
  title: string;
  body: string;
};

export type WhyChooseUsContent = {
  heading: string;
  lead: string;
  features: FeatureItem[];
  sideHeading: string;
  sideParagraph: string;
  checklist: string[];
};

// TODO: Confirm placeholder copy and "100% Organic Flour" claim (Open Question 11).
export const whyChooseUsContent: WhyChooseUsContent = {
  heading: "Why Choose Us",
  lead: "Every bake starts with simple ingredients and a slow, patient rise.",
  features: [
    {
      title: "Small-batch baking",
      body: "Each tray leaves the oven on the day it is sold.",
    },
    {
      title: "Chosen ingredients",
      body: "Flour and fruit are picked for taste first.",
    },
  ],
  sideHeading: "Baked From The Heart",
  sideParagraph:
    "Our bakers start before sunrise and work from recipes built on simple ingredients.",
  checklist: [
    // TODO: Confirm organic certification/claim with owner before launch.
    "100% Organic Flour",
    "Fresh Daily",
    "Family Recipes",
    "No Artificial Preservatives",
  ],
};
