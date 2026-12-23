export type Product = {
  name: string;
  slug: string;
  category: string;
  image: string;
  summary: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  featured?: boolean;
};
export const categories = [
  "Main Distribution Boards",
  "Sub Distribution Boards",
  "Single Phase Distribution Boards",
  "Three Phase Distribution Boards",
  "Motor Control Centres",
  "Motor Control Panels",
  "Automatic Transfer Switch Panels",
  "Power Factor Correction Panels",
  "Solar Distribution & Protection Panels",
  "Electrical Enclosures",
  "Custom Switchgear Assemblies",
  "Electrical Accessories",
];
export const products: Product[] = [
  {
    name: "Main Distribution Boards",
    slug: "main-distribution-boards",
    category: categories[0],
    image:
      "/new1.webp",
    summary:
      "Purpose-designed main distribution solutions for commercial and industrial electrical systems.",
    description:
      "PROCUT designs and manufactures main distribution board assemblies around each project's electrical architecture, installation environment and specified components.",
    features: [
      "Project-specific design and configuration",
      "Component selection to project specification",
      "Fabricated enclosure options",
      "Assembly and inspection",
    ],
    specs: [
      { label: "Configuration", value: "Defined to project requirements" },
      { label: "Enclosure", value: "Selected to installation environment" },
      {
        label: "Electrical ratings",
        value: "Confirmed during technical review",
      },
    ],
    featured: true,
  },
  {
    name: "Sub Distribution Boards",
    slug: "sub-distribution-boards",
    category: categories[1],
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Distribution for floors, departments, production areas and dedicated circuits.",
    description:
      "Sub distribution boards manufactured to suit the layout and requirements of individual buildings, facilities and operational areas.",
    features: [
      "Custom circuit arrangement",
      "Clear circuit identification",
      "Multiple enclosure formats",
      "Designed around site requirements",
    ],
    specs: [
      { label: "Application", value: "Commercial and industrial distribution" },
      { label: "Circuit schedule", value: "Project-defined" },
    ],
    featured: true,
  },
  {
    name: "Motor Control Centres",
    slug: "motor-control-centres",
    category: categories[4],
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Centralised motor control assemblies configured for plant and process applications.",
    description:
      "Motor control centre solutions developed in consultation with project engineers and clients, with layouts and component selections confirmed against the project specification.",
    features: [
      "Project-specific motor grouping",
      "Control and protection integration",
      "Maintainability considered in layout",
      "Technical review before manufacture",
    ],
    specs: [
      { label: "Control philosophy", value: "Project-defined" },
      { label: "Motor schedule", value: "Client / engineer supplied" },
    ],
    featured: true,
  },
  {
    name: "Automatic Transfer Switch Panels",
    slug: "automatic-transfer-switch-panels",
    category: categories[6],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Transfer panel assemblies for applications requiring managed source changeover.",
    description:
      "ATS panel requirements are reviewed against the source arrangement, load profile, switching strategy and project-specific operating requirements.",
    features: [
      "Source and load review",
      "Control arrangement defined per project",
      "Component options reviewed",
      "Installation interface planning",
    ],
    specs: [
      { label: "Source arrangement", value: "Confirmed per project" },
      { label: "Transfer strategy", value: "Specified by client / engineer" },
    ],
  },
  {
    name: "Solar Distribution & Protection Panels",
    slug: "solar-distribution-protection-panels",
    category: categories[8],
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Electrical distribution and protection assemblies for solar installations.",
    description:
      "Solar electrical panel assemblies designed around the system architecture, equipment selection and installation requirements supplied for the project.",
    features: [
      "System-specific configuration",
      "AC and DC requirements reviewed",
      "Protection coordination considered",
      "Integration with wider distribution",
    ],
    specs: [
      { label: "System details", value: "Required for technical review" },
      {
        label: "Equipment compatibility",
        value: "Confirmed during specification",
      },
    ],
    featured: true,
  },
  {
    name: "Custom Electrical Enclosures",
    slug: "custom-electrical-enclosures",
    category: categories[9],
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Fabricated enclosure solutions developed for specific electrical and industrial applications.",
    description:
      "Custom enclosure work starts with the equipment, dimensions, environment, access and mounting requirements. Final materials and finish are agreed during quotation.",
    features: [
      "Made-to-requirement dimensions",
      "Equipment and access planning",
      "Mounting and entry positions considered",
      "Fabrication finish options",
    ],
    specs: [
      { label: "Dimensions", value: "Customer / project defined" },
      { label: "Material and finish", value: "Confirmed at enquiry stage" },
    ],
    featured: true,
  },
  {
    name: "Power Factor Correction Panels",
    slug: "power-factor-correction-panels",
    category: categories[7],
    image:
      "/new3.webp",
    summary:
      "Power factor correction panel solutions specified for the electrical installation.",
    description:
      "Panel requirements are developed from the installation's measured or documented load characteristics and the desired operating outcome.",
    features: [
      "Load information review",
      "Project-specific sizing",
      "Component selection review",
      "Integration planning",
    ],
    specs: [
      { label: "Required input", value: "Load and power factor information" },
    ],
  },
  {
    name: "Custom Switchgear Assemblies",
    slug: "custom-switchgear-assemblies",
    category: categories[10],
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Switchgear assemblies configured around project requirements and equipment selection.",
    description:
      "Custom switchgear assemblies are developed from project drawings, operating requirements and agreed component specifications.",
    features: [
      "Project-led configuration",
      "Equipment integration",
      "Fabricated assembly options",
      "Technical documentation review",
    ],
    specs: [{ label: "Assembly details", value: "Project-specific" }],
  },
  {
    name: "Single & Three Phase Boards",
    slug: "single-three-phase-boards",
    category: categories[2],
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Single and three phase distribution boards for a range of building applications.",
    description:
      "Board layout and component selection are confirmed against the electrical design and requirements of the intended installation.",
    features: [
      "Single or three phase configurations",
      "Circuit schedule options",
      "Project-specific enclosure",
      "Quotation against requirements",
    ],
    specs: [
      {
        label: "Phase configuration",
        value: "Single or three phase as specified",
      },
    ],
  },
  {
    name: "Three Phase Distribution Boards",
    slug: "three-phase-distribution-boards",
    category: categories[3],
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=85",
    summary:
      "Three phase distribution assemblies for installations with defined power distribution requirements.",
    description:
      "Three phase boards are configured to suit the project load schedule, incoming supply, circuit requirements and selected protective devices.",
    features: [
      "Three phase configuration",
      "Project-defined circuit schedule",
      "Component coordination",
      "Enclosure selected for installation",
    ],
    specs: [
      {
        label: "Supply and ratings",
        value: "Confirmed from project specification",
      },
    ],
  },
  {
    name: "Motor Control Panels",
    slug: "motor-control-panels",
    category: categories[5],
    image:
      "/new1.webp",
    summary:
      "Dedicated motor control panels for individual machines and equipment packages.",
    description:
      "Motor control panels are developed around the motor data, control philosophy, protection requirements and equipment interfaces provided for the project.",
    features: [
      "Motor and load data review",
      "Control interface planning",
      "Protection requirements reviewed",
      "Equipment-specific assembly",
    ],
    specs: [{ label: "Motor data", value: "Required for technical review" }],
  },

];
