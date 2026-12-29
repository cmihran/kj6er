// =========================================================
// Antenna plans data. Edit this file to add/update plans.
// index.html reads from here.
// =========================================================
//
// To add a plan, copy an entry and change the four fields:
//   name:     short title shown on the card
//   specs:    one-line description (bands, length, notes)
//   category: which group the plan belongs to, must match a
//             name in CATEGORY_ORDER below, or add a new one
//   href:     bit.ly link to the PDF
//   beta:     optional, set to true to show a BETA label on the card

const CATEGORY_ORDER = [
  "Overview",
  "Quarterwave Verticals",
  "Halfwave Verticals",
  "Fullwave Verticals",
  "Non-Resonant Verticals",
  "Parasitic & Phased Arrays",
];

const GUIDES_CATEGORY_ORDER = ["Every-Ham Guides"];

const PRIMERS_CATEGORY_ORDER = ["Primers"];

const PLANS = [
  // ---- Overview ----
  {
    name: "KJ6ER Antennas Family",
    specs: "Overview of the Complete KJ6ER Antenna Plans Portfolio",
    category: "Overview",
    href: "https://bit.ly/KJ6ERAntennasFamily",
  },
  // ---- Primers ----
  {
    name: "KJ6ER Antennas Primer 1",
    specs: "In-depth Research, Analyses and KJ6ER Antennas Guide",
    category: "Primers",
    href: "https://bit.ly/KJ6ERAntennasPrimer1",
  },
  {
    name: "KJ6ER Antennas Primer 2",
    specs: "Antenna System Efficiency: Effective Radiated Power (ERP)",
    category: "Primers",
    href: "https://bit.ly/KJ6ERAntennasPrimer2",
  },
  // ---- Every-Ham Guides (alphabetical) ----
  {
    name: "Antenna Radiation to Propagation: The RF Journey",
    specs: "Follow Your Signal from Antenna Fields to the Ionosphere",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERAntennaRadiation",
    beta: true,
  },
  {
    name: "Common-Mode Current (CMC): The Unwanted Antenna",
    specs: "What is CMC, Why RF Choking is Essential and Effective",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERCommonMode",
  },
  {
    name: "Smith Chart: Making RF Impedance Visible",
    specs: "An Introduction to the Smith Chart and How To Use It",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERSmithChart",
  },
  {
    name: "Space Weather Metrics Guide",
    specs: "Understanding the Most Important Space Weather Metrics",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERSpaceWeather",
  },
  {
    name: "Sporadic-E Propagation",
    specs: "Leveraging Sporadic-E with KJ6ER 6-Meter Antennas",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERSporadicE",
  },
  {
    name: "Summer Doldrums & Solar Minimum",
    specs: "Understanding the Summer Doldrums and the Solar Minimum",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERSummerDoldrums",
  },
  {
    name: "Summer Field Day and Portable Antennas",
    specs: "Deploying KJ6ER Antennas during the ARRL Summer Field Day",
    category: "Every-Ham Guides",
    href: "https://bit.ly/KJ6ERSummerFieldDay",
  },

  // ---- Quarterwave Verticals ----
  {
    name: "PERformer",
    specs: "40M–6M · Omni/Directional Elevated Tuned Linked Radials",
    category: "Quarterwave Verticals",
    href: "https://bit.ly/KJ6ERPERformer",
  },
  {
    name: "PERformer NVIS",
    specs: "40M–6M · Omnidirectional High Angle Radiation Variant",
    category: "Quarterwave Verticals",
    href: "https://bit.ly/KJ6ERPERformerNVIS",
  },

  // ---- Halfwave Verticals ----
  {
    name: "Challenger",
    specs: "20M–6M · Omnidirectional Off-Center Fed with 4:1 Unun",
    category: "Halfwave Verticals",
    href: "https://bit.ly/KJ6ERChallenger",
  },
  {
    name: "Dominator",
    specs: "17M–10M · Omnidirectional End-Fed with 49/56:1 Unun",
    category: "Halfwave Verticals",
    href: "https://bit.ly/KJ6ERDominator",
  },

  // ---- Fullwave Verticals ----
  {
    name: "Hammer",
    specs: "40M–10M · Halfsquare Bidirectional with 9:1 Unun",
    category: "Fullwave Verticals",
    comingSoon: true,
  },
  {
    name: "Thruster",
    specs: "20M–6M · Triangular Loop Bidirectional with 4:1 Balun",
    category: "Fullwave Verticals",
    href: "https://bit.ly/KJ6ERThruster",
  },

  // ---- Non-Resonant Verticals ----
  {
    name: "Majestic",
    specs: "40M–6M · Non-Resonant, No-Touch Vertical with 9:1 Unun",
    category: "Non-Resonant Verticals",
    href: "https://bit.ly/KJ6ERMajestic",
  },

  // ---- Parasitic & Phased Arrays ----
  {
    name: "PERformer 2-Element Parasitic Array",
    specs: "40M–6M · Directional Vertical Beam",
    category: "Parasitic & Phased Arrays",
    href: "https://bit.ly/KJ6ERParasiticPERformerArray",
  },
  {
    name: "PERformer 2-Element Phased Array",
    nameHtml: "PERformer 2-Element <u>Phased</u> Array",
    specs: "40M–6M · Bi/Directional Vertical Beam Variant",
    category: "Parasitic & Phased Arrays",
    href: "https://bit.ly/KJ6ERPhasedPERformerArray",
  },
  {
    name: "Challenger 2-Element Parasitic Array",
    specs: "20M–6M · Directional Off-Center Fed Beam with 4:1 Unun",
    category: "Parasitic & Phased Arrays",
    href: "https://bit.ly/KJ6ERChallenger",
  },
  {
    name: "Dominator 2-Element Parasitic Array",
    specs: "17M–10M · Directional End-Fed Beam with 49/56:1 Unun",
    category: "Parasitic & Phased Arrays",
    href: "https://bit.ly/KJ6ERParasiticDominatorArray",
  },
  {
    name: "Marauder 2-Element Parasitic Array",
    specs: "20M–10M · Directional Moxon Vertical Beam with 49/56:1 Unun",
    category: "Parasitic & Phased Arrays",
    href: "https://bit.ly/KJ6ERMarauder",
  },
];
