export const categories = [
  { id: "all", label: "All" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "institutional", label: "Institutional" },
  { id: "hospitality", label: "Hospitality" },
  { id: "exterior", label: "Exterior" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: Exclude<CategoryId, "all">;
  categoryLabel: string;
  scope: string;
  materials: string;
  summary: string;
  story: string[];
  images: ProjectImage[];
};

function gallery(folder: string, views: [name: string, alt: string, width?: number, height?: number][]): ProjectImage[] {
  return views.map(([name, alt, width = 1152, height = 864]) => ({
    src: `/images/generated/${folder}/${name}.webp`, alt, width, height,
  }));
}

const residential = "Residential interiors";
const commercial = "Commercial interiors";
const institutional = "Institutional spaces";
const hospitality = "Hospitality";
const exterior = "Exterior design";

export const projects: Project[] = [
  {
    slug: "akhbarnagar-residence",
    title: "Window Bay House",
    category: "residential",
    categoryLabel: residential,
    scope: "Family home interior",
    materials: "Timber, cream linen, rust textiles",
    summary: "A broad window bay and a curved banquette give a family home two places to gather.",
    story: ["A deep window bay offers a second place to sit without taking up floor space. Timber ceiling strips lead from the lounge to the dining area, where a curved bench makes space for an extra guest."],
    images: gallery("akhbarnagar-residence", [
      ["living-room", "Bright cream lounge with rust accents and timber ceiling strips", 1280, 720],
      ["dining-room", "Curved dining banquette with a timber table and warm rust accents"],
    ]),
  },
  {
    slug: "maninagar-courtyard-home",
    title: "Teak Courtyard Home",
    category: "residential",
    categoryLabel: residential,
    scope: "Courtyard renovation concept",
    materials: "Reclaimed teak, patterned tile, greenery",
    summary: "Patterned tile and reclaimed teak frame a planted interior courtyard.",
    story: ["The courtyard gives both the lounge and stair a view of plants and daylight. A timber screen makes the stairs feel separate without turning them into a closed passage."],
    images: gallery("maninagar-courtyard-home", [
      ["garden-lounge", "Timber-framed sitting room looking into a leafy courtyard over patterned tile"],
      ["screened-stair", "Diagonal view of a stair behind teak screening beside courtyard planting"],
    ]),
  },
  {
    slug: "naranpura-apartment",
    title: "Sage Window Apartment",
    category: "residential",
    categoryLabel: residential,
    scope: "Compact apartment interior",
    materials: "Walnut, sage upholstery, matte stone",
    summary: "A compact apartment with room for a proper desk and an inviting sofa.",
    story: ["The desk is built against a window so it can borrow daylight without using an entire room. Walnut keeps the study connected to the sitting area, where sage upholstery contrasts with pale stone."],
    images: gallery("naranpura-apartment", [
      ["sage-living", "Sage seating and walnut in a compact living room"],
      ["window-study", "Walnut work nook at a window in warm afternoon light"],
    ]),
  },
  {
    slug: "south-bhopal-house",
    title: "Red Oxide House",
    category: "residential",
    categoryLabel: residential,
    scope: "Family home interior",
    materials: "Red oxide flooring, lime plaster, woven textiles",
    summary: "A book-lined living space and a bedroom softly lit through timber shutters.",
    story: ["Low shelving keeps favorite books close to the seating. Red oxide flooring runs into the bedroom, where timber shutters and woven textiles soften the sharper afternoon light."],
    images: gallery("south-bhopal-house", [
      ["library-lounge", "Book-lined lounge with red flooring and woven upholstery"],
      ["quiet-bedroom", "Sunlit lime plaster bedroom with wood shutters and woven textiles"],
    ]),
  },
  {
    slug: "indigo-workplace",
    title: "Indigo Studio Office",
    category: "commercial",
    categoryLabel: commercial,
    scope: "Creative workplace fit-out",
    materials: "Ash, blue felt, clay accents, glass",
    summary: "A workplace with shared tables, a visible meeting room, and bold blocks of color.",
    story: ["Desk clusters leave a clear path through the studio. An enclosed meeting room creates a place for conversations without losing the borrowed light or the view across the floor."],
    images: gallery("indigo-workplace", [
      ["open-studio", "Creative office with clustered desks and cobalt and clay accents"],
      ["meeting-room", "Glazed meeting room with ash wood and colored upholstery"],
    ]),
  },
  {
    slug: "bazaar-street",
    title: "Citrus Craft Shop",
    category: "commercial",
    categoryLabel: commercial,
    scope: "Small retail interior",
    materials: "Terrazzo, plaster, woven wares",
    summary: "Colorful display plinths give handmade objects space to stand on their own.",
    story: ["Low plinths give the shop a clear line of sight from the entrance. A recessed display offers a quieter background for smaller objects and their textures."],
    images: gallery("bazaar-street", [
      ["shop-floor", "Craft shop with citrus-colored display plinths and a terrazzo floor"],
      ["display-alcove", "Recessed display alcove with woven goods against pale plaster"],
    ]),
  },
  {
    slug: "glass-quarter",
    title: "Terrazzo Quarter",
    category: "commercial",
    categoryLabel: commercial,
    scope: "Office reception and consultation",
    materials: "Glass, green terrazzo, brushed steel",
    summary: "A transparent arrival space gives way to a warmer, more private room.",
    story: ["A green terrazzo floor guides visitors across a glass-fronted reception. The consultation room balances that openness with terracotta tones and a smaller seating arrangement."],
    images: gallery("glass-quarter", [
      ["arrival-lobby", "Workplace lobby with green terrazzo and tall glass panels"],
      ["consultation-room", "Private workplace conversation room with terracotta accents"],
    ]),
  },
  {
    slug: "learning-court",
    title: "Learning Commons",
    category: "institutional",
    categoryLabel: institutional,
    scope: "Shared learning and workshop spaces",
    materials: "Plywood, coral and teal finishes",
    summary: "A stepped gathering area and a daylit workshop support different ways to learn.",
    story: ["The steps double as seating for a group or a place to read on your own. A separate workshop has clear floor space around the tables and tall windows for daylight."],
    images: gallery("learning-court", [
      ["learning-commons", "Stepped plywood seating with coral and teal accents in a learning commons"],
      ["workshop-room", "Educational workshop with shared tables and a tall window"],
    ]),
  },
  {
    slug: "residence-hall",
    title: "Maple Residence Hall",
    category: "institutional",
    categoryLabel: institutional,
    scope: "Student housing common areas",
    materials: "Maple, cork, violet upholstery",
    summary: "Student housing with room for group conversation and quiet work.",
    story: ["The lounge brings students together around low, informal seating. Cork-backed study alcoves along a separate corridor give individuals a place to work without taking over the shared room."],
    images: gallery("residence-hall", [
      ["shared-lounge", "Student lounge with low seating, maple joinery, and muted violet accents"],
      ["study-corridor", "Student housing corridor with recessed study alcoves"],
    ]),
  },
  {
    slug: "palm-court",
    title: "Fern Court Dining",
    category: "hospitality",
    categoryLabel: hospitality,
    scope: "Courtyard restaurant concept",
    materials: "Coral plaster, cane, green upholstery",
    summary: "A leafy dining room opens to a terrace that comes into its own after sunset.",
    story: ["Cane and greenery soften the edges of a coral-plastered dining room. Lanterns keep the terrace usable into the evening without washing out the garden."],
    images: gallery("palm-court", [
      ["dining-room", "Courtyard restaurant with coral plaster, cane chairs, and lush planting"],
      ["garden-terrace", "Garden dining terrace lit by lanterns at dusk"],
    ]),
  },
  {
    slug: "pool-pavilion",
    title: "Tealwater Pavilion",
    category: "hospitality",
    categoryLabel: hospitality,
    scope: "Resort pool and sheltered bar",
    materials: "Sand-colored stone, teal tile, timber",
    summary: "A teal pool and shaded timber bar share a stone terrace.",
    story: ["A shaded shelter gives swimmers somewhere to sit without leaving the pool terrace. Natural stone connects the two spaces, while teal tile marks the edge of the water."],
    images: gallery("pool-pavilion", [
      ["poolside", "Teal-tiled pool alongside a sand-colored stone resort pavilion"],
      ["shaded-bar", "Sheltered timber bar beside the pool terrace"],
    ]),
  },
  {
    slug: "house-fronts",
    title: "Porch & Screen",
    category: "exterior",
    categoryLabel: exterior,
    scope: "Two residential facade studies",
    materials: "Terracotta screens and pale brick",
    summary: "Two ways for a house to meet the street: a porous screen or a deep porch.",
    story: ["A terracotta lattice filters light and limits direct views in one concept. In the other, a broad brick porch creates a sheltered transition from street to front door."],
    images: gallery("house-fronts", [
      ["terracotta-screen", "Urban house front with a perforated terracotta screen"],
      ["white-brick-porch", "Pale brick house with a broad shaded porch"],
    ]),
  },
  {
    slug: "civic-facades",
    title: "Public Thresholds",
    category: "exterior",
    categoryLabel: exterior,
    scope: "Two civic entry studies",
    materials: "Sand-toned masonry, concrete, planting",
    summary: "A sculptural entrance and a planted colonnade explore two ways to welcome visitors.",
    story: ["The masonry entry uses shadow to show where to approach the building. The colonnade takes a different approach, guiding visitors along a shaded, planted walkway."],
    images: gallery("civic-facades", [
      ["arched-entrance", "Civic entrance framed by sculptural sand-colored masonry"],
      ["shaded-walkway", "Outdoor concrete colonnade with greenery along a shaded path"],
    ]),
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function projectsInCategory(category: Project["category"]) {
  return projects.filter((project) => project.category === category);
}
