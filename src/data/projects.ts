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
  location: string;
  year: string;
  area: string;
  scope: string;
  materials: string;
  summary: string;
  story: string[];
  images: ProjectImage[];
};

const residential = "Residential interiors";
const commercial = "Commercial interiors";
const institutional = "Institutional spaces";
const hospitality = "Hospitality";
const exterior = "Exterior design";

export const projects: Project[] = [
  {
    slug: "akhbarnagar-residence",
    title: "Akhbarnagar Residence",
    category: "residential",
    categoryLabel: residential,
    location: "Akhbarnagar, Ahmedabad",
    year: "2024",
    area: "3,180 sq ft",
    scope: "Full home interior",
    materials: "Limewash, oak, fluted glass, linen",
    summary:
      "A family home opened up around daylight, with quieter rooms set behind a pale timber screen.",
    story: [
      "The family wanted one house that could host Sunday lunches and still feel calm on a Tuesday morning. The plan keeps the living, dining, and kitchen in one long view, then tucks the bedrooms behind a slower, narrower passage.",
      "Storage is built into the walls so the rooms can stay spare. A fluted-glass partition takes the edge off the western light without closing the kitchen off from the conversation.",
      "The palette stays close to the building’s existing plaster: warm white, honeyed wood, and a few darker stones at the places people touch every day.",
    ],
    images: [
      {
        src: "/residential/akhbarnagar/akhbarnagar-02.webp",
        alt: "Pale living room with a low sofa, wood screen, and daylight from tall openings",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-01.webp",
        alt: "Open dining area with a dark table, light chairs, and a view into the kitchen",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-05.webp",
        alt: "Kitchen with a long white island and warm under-cabinet light",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-04.webp",
        alt: "Bedroom with a low upholstered bed and a curved bedside niche",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-06.webp",
        alt: "Compact kitchen counter in white lacquer with a slim brass tap",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-07.webp",
        alt: "Second living corner with a wall-mounted television and soft grey seating",
        width: 1800,
        height: 1013,
      },
      {
        src: "/residential/akhbarnagar/akhbarnagar-03.webp",
        alt: "Wardrobe wall with slim framed doors and a quiet dressing corner",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    slug: "maninagar-courtyard-home",
    title: "Maninagar Courtyard Home",
    category: "residential",
    categoryLabel: residential,
    location: "Maninagar, Ahmedabad",
    year: "2023",
    area: "2,640 sq ft",
    scope: "Renovation and joinery",
    materials: "Teak, cane, lime plaster, indoor plants",
    summary:
      "An older house reworked so the stair, the plants, and the evening sitting room share one rhythm.",
    story: [
      "The original stair was the most beautiful thing in the house, and also the thing that split every floor in two. The renovation treats it as the centre rather than an obstacle.",
      "Joinery is darker here than in the studio’s newer apartments. Cane, teak, and a deep red bedspread keep the rooms from feeling like a show flat.",
      "Planting is not decoration at the end. It is planned with the light: a tall corner by the window, a lower tray where the afternoon sun actually lands.",
    ],
    images: [
      {
        src: "/residential/maninagar/maninagar-04.webp",
        alt: "Living room with indoor trees, a rust sofa, and warm evening light",
        width: 1216,
        height: 810,
      },
      {
        src: "/residential/maninagar/maninagar-01.webp",
        alt: "Wood stair with open risers and a patterned tile floor",
        width: 1200,
        height: 1800,
      },
      {
        src: "/residential/maninagar/maninagar-03.webp",
        alt: "Corner lounge with a carved wood screen and layered cushions",
        width: 1216,
        height: 810,
      },
      {
        src: "/residential/maninagar/maninagar-05.webp",
        alt: "Bedroom niche with a curved headboard, books, and a small lamp",
        width: 1216,
        height: 810,
      },
      {
        src: "/residential/maninagar/maninagar-02.webp",
        alt: "Close view of a carved timber column and stair detail",
        width: 792,
        height: 1188,
      },
      {
        src: "/residential/maninagar/maninagar-06.webp",
        alt: "Bedroom with a deep red bed and a pale stone floor",
        width: 1200,
        height: 1800,
      },
    ],
  },
  {
    slug: "naranpura-apartment",
    title: "Naranpura Apartment",
    category: "residential",
    categoryLabel: residential,
    location: "Naranpura, Ahmedabad",
    year: "2025",
    area: "1,420 sq ft",
    scope: "Apartment interior",
    materials: "Walnut, sage upholstery, stone, matte lacquer",
    summary:
      "A compact apartment planned around two bedrooms, a working kitchen, and one generous sitting room.",
    story: [
      "The brief was practical: two people working from home, parents visiting twice a year, and no appetite for furniture that only looks right in a photograph.",
      "The sitting room takes the longer wall for seating and leaves a clear path to the balcony. Bedroom storage runs floor to ceiling so the floor can stay empty.",
      "A small study nook borrows light from the living room instead of becoming a closed third bedroom that nobody would use.",
    ],
    images: [
      {
        src: "/residential/naran pura/naranpura-05.webp",
        alt: "Sitting room with a sage sofa, round tables, and a wood media wall",
        width: 1800,
        height: 1350,
      },
      {
        src: "/residential/naran pura/naranpura-01.webp",
        alt: "Bedroom with a wide upholstered headboard and warm bedside lamps",
        width: 1800,
        height: 1350,
      },
      {
        src: "/residential/naran pura/naranpura-02.webp",
        alt: "Kitchen with white cabinets, a stone backsplash, and open shelving",
        width: 972,
        height: 547,
      },
      {
        src: "/residential/naran pura/naranpura-03.webp",
        alt: "Tall wardrobe and study niche in dark wood",
        width: 547,
        height: 972,
      },
      {
        src: "/residential/naran pura/naranpura-04.webp",
        alt: "Second bedroom with a wall-mounted television and a low console",
        width: 547,
        height: 972,
      },
    ],
  },
  {
    slug: "south-bhopal-house",
    title: "South Bhopal House",
    category: "residential",
    categoryLabel: residential,
    location: "South Bhopal",
    year: "2022",
    area: "2,900 sq ft",
    scope: "Home interior",
    materials: "Oak, linen, pale stone, black metal",
    summary:
      "A quieter house where the bedrooms face the garden and the kitchen is planned for actual cooking.",
    story: [
      "This was a ground-up interior in a new house. The architecture was already simple, so the work was about proportion: how wide a passage feels, how high a headboard should stop, where the light switch actually belongs.",
      "The main bedroom is the stillest room in the project. A long window, a low bed, and almost no loose furniture.",
      "The kitchen is the exception. It is brighter, harder-wearing, and arranged so two people can work without crossing paths.",
    ],
    images: [
      {
        src: "/residential/south bhopal/south-bhopal-03.webp",
        alt: "Main bedroom with a low platform bed, sheer curtains, and garden light",
        width: 1800,
        height: 1200,
      },
      {
        src: "/residential/south bhopal/south-bhopal-04.webp",
        alt: "Kitchen with light wood cabinets and a long stone counter",
        width: 1800,
        height: 1200,
      },
      {
        src: "/residential/south bhopal/south-bhopal-01.webp",
        alt: "Guest bedroom in warm grey with a simple upholstered bed",
        width: 1800,
        height: 1200,
      },
      {
        src: "/residential/south bhopal/south-bhopal-02.webp",
        alt: "Second bedroom with a pale headboard and filtered daylight",
        width: 1800,
        height: 1200,
      },
    ],
  },
  {
    slug: "indigo-workplace",
    title: "Indigo Workplace",
    category: "commercial",
    categoryLabel: commercial,
    location: "Ahmedabad",
    year: "2024",
    area: "6,800 sq ft",
    scope: "Office fit-out",
    materials: "Ash, acoustic felt, glass, linoleum",
    summary:
      "A workplace with rooms for focus, a shared table for reviews, and a reception that does not shout.",
    story: [
      "The client was tired of offices that photograph well and exhaust people by Thursday. The plan gives the open desks a clear edge, then adds smaller rooms for calls and a lounge that is actually allowed to be soft.",
      "Glass is used where a team needs to be seen, not as a default. Acoustic felt takes the ceiling so the room does not ring.",
      "Reception is a short pause: one seat, one material, and a view through to the working floor rather than a logo wall.",
    ],
    images: [
      {
        src: "/commercial/office-5.webp",
        alt: "Open office with black task chairs, wood desks, and a planted divider",
        width: 800,
        height: 533,
      },
      {
        src: "/commercial/office-1.webp",
        alt: "Meeting lounge with a pale sofa, round table, and artwork",
        width: 880,
        height: 676,
      },
      {
        src: "/commercial/office-2.webp",
        alt: "Workstation bay with a large display and a slim wood desk",
        width: 896,
        height: 640,
      },
      {
        src: "/commercial/office-3.webp",
        alt: "Reception lounge with a rust sofa and a dark accent wall",
        width: 880,
        height: 676,
      },
      {
        src: "/commercial/office-4.webp",
        alt: "Focus room with a long desk and a glass partition",
        width: 800,
        height: 533,
      },
    ],
  },
  {
    slug: "bazaar-street",
    title: "Bazaar Street",
    category: "commercial",
    categoryLabel: commercial,
    location: "Ahmedabad",
    year: "2023",
    area: "Street block",
    scope: "Retail frontage and public edge",
    materials: "Stone, metal screens, signage, planting",
    summary:
      "A retail street studied as a sequence of shopfronts, shade, and evening light rather than a single store.",
    story: [
      "The ask was not one shop. It was how a short street could feel occupied after six, when the shutters usually come down.",
      "Shopfronts are kept generous and the signage is held to a single band, so the architecture can be read from the far end of the lane.",
      "Trees and a narrow canopy do the practical work: shade at three, and a lit edge after dark.",
    ],
    images: [
      {
        src: "/commercial/commercial-7.webp",
        alt: "Tree-lined shopping street with continuous shopfronts",
        width: 1800,
        height: 1199,
      },
      {
        src: "/commercial/commercial-2.webp",
        alt: "Corner retail building lit at dusk with a deep overhang",
        width: 1800,
        height: 1440,
      },
      {
        src: "/commercial/commercial-8.webp",
        alt: "Glass canopy over a pedestrian street at blue hour",
        width: 1800,
        height: 1061,
      },
      {
        src: "/commercial/commercial-4.webp",
        alt: "Pale retail building with a lit ground floor and rooftop planting",
        width: 1800,
        height: 1125,
      },
    ],
  },
  {
    slug: "glass-quarter",
    title: "Glass Quarter",
    category: "commercial",
    categoryLabel: commercial,
    location: "Ahmedabad",
    year: "2025",
    area: "Mixed-use study",
    scope: "Atrium, tower, and plaza",
    materials: "Glass, stone, timber soffits, landscape",
    summary:
      "A mixed-use study pairing a tall glass front with an interior atrium and a planted public plaza.",
    story: [
      "This project is a design study for a client comparing three sites. The images hold the same brief: a building that can be commercial at the ground and quieter above.",
      "The atrium is the public room. Escalators are pulled to the edge so the centre stays open for light and for people who are only passing through.",
      "Outside, the plaza is terraced rather than paved flat. Steps become seating when the shops are open.",
    ],
    images: [
      {
        src: "/commercial/commercial-6.webp",
        alt: "Glass tower rising above a low podium at dusk",
        width: 1800,
        height: 1260,
      },
      {
        src: "/commercial/commercial-1.webp",
        alt: "Multi-level shopping atrium with escalators and a skylight",
        width: 1800,
        height: 1200,
      },
      {
        src: "/commercial/commercial-3.webp",
        alt: "Low commercial buildings arranged around a landscaped court",
        width: 1800,
        height: 755,
      },
      {
        src: "/commercial/commercial-5.webp",
        alt: "Night plaza with wide steps, trees, and warm path lighting",
        width: 1459,
        height: 820,
      },
    ],
  },
  {
    slug: "learning-court",
    title: "Learning Court",
    category: "institutional",
    categoryLabel: institutional,
    location: "Ahmedabad",
    year: "2024",
    area: "Campus interiors",
    scope: "Courtyard, library, and classrooms",
    materials: "Brick, timber, acoustic board, daylight",
    summary:
      "A campus interior organised around a shaded court, with classrooms that can change between lecture and group work.",
    story: [
      "Schools often ask for flexibility and then receive rooms that are only flexible on a drawing. Here the furniture is light enough to move, and the walls that must stay fixed are the ones that hold books, storage, and acoustics.",
      "The courtyard is the organiser. Classrooms look into it, so the deepest room still has a sense of outside.",
      "The library is a long aisle rather than a grand hall. Students can find a table without crossing a silent performance of a library.",
    ],
    images: [
      {
        src: "/institutional/institutional-01.webp",
        alt: "Shaded campus courtyard with people walking between brick buildings",
        width: 1680,
        height: 1120,
      },
      {
        src: "/institutional/institutional-02.webp",
        alt: "Lecture hall with tiered seating and a bright stage",
        width: 800,
        height: 543,
      },
      {
        src: "/institutional/institutional-09.webp",
        alt: "Classroom seminar with students seated around a speaker",
        width: 1360,
        height: 907,
      },
      {
        src: "/institutional/institutional-06.webp",
        alt: "Library aisle lined with tall bookcases",
        width: 839,
        height: 473,
      },
      {
        src: "/institutional/institutional-12.webp",
        alt: "Colourful classroom with movable desks and a stair-seat",
        width: 1036,
        height: 760,
      },
      {
        src: "/institutional/institutional-13.webp",
        alt: "Wide classroom with rows of desks and high windows",
        width: 1040,
        height: 756,
      },
      {
        src: "/institutional/institutional-10.webp",
        alt: "Computer studio with curved desks and shared screens",
        width: 600,
        height: 400,
      },
      {
        src: "/institutional/institutional-05.webp",
        alt: "Campus building seen through trees",
        width: 1024,
        height: 630,
      },
      {
        src: "/institutional/institutional-11.webp",
        alt: "White institutional building with a regular window grid",
        width: 1024,
        height: 576,
      },
    ],
  },
  {
    slug: "residence-hall",
    title: "Residence Hall",
    category: "institutional",
    categoryLabel: institutional,
    location: "Ahmedabad",
    year: "2023",
    area: "Student housing",
    scope: "Rooms and shared corridor",
    materials: "Painted plaster, pine, cotton, linoleum",
    summary:
      "Student rooms with enough colour to feel occupied, and a corridor that brings the garden inside.",
    story: [
      "The housing brief was modest: durable rooms, two beds, a desk that can hold a laptop and a steel tiffin, and a corridor that does not feel like a service passage.",
      "Colour is used on one wall, not every surface. It gives each room a face without making the building hard to repaint in five years.",
      "The planted corridor is the small luxury. It is the walk from a class back to a room, and it should not feel leftover.",
    ],
    images: [
      {
        src: "/institutional/institutional-08.webp",
        alt: "Shared student room with yellow walls, two beds, and blue linen",
        width: 602,
        height: 402,
      },
      {
        src: "/institutional/institutional-07.webp",
        alt: "Dormitory room with simple beds and a large window",
        width: 1800,
        height: 1200,
      },
      {
        src: "/institutional/institutional-03.webp",
        alt: "Tall planted corridor with light falling between columns",
        width: 960,
        height: 1440,
      },
    ],
  },
  {
    slug: "palm-court",
    title: "Palm Court",
    category: "hospitality",
    categoryLabel: hospitality,
    location: "Coastal Gujarat",
    year: "2025",
    area: "Resort study",
    scope: "Landscape, decks, and arrival",
    materials: "Timber decks, stone, planting, linen shade",
    summary:
      "A resort study of shaded decks, palm courts, and an arrival that unfolds before the room key is handed over.",
    story: [
      "Hospitality work at the studio usually starts outdoors. Guests decide how a place feels before they see the minibar.",
      "Palm Court is planned as a series of slow reveals: a bridge, a shaded pavilion, a pool that is heard before it is seen.",
      "The planting is dense on purpose. Shade is the amenity, and the timber decks are cut back wherever a tree needs the ground.",
    ],
    images: [
      {
        src: "/hospitality/hospitality-05.webp",
        alt: "Resort pool framed by palms and a low pavilion",
        width: 1800,
        height: 1000,
      },
      {
        src: "/hospitality/hospitality-01.webp",
        alt: "Wooden bridge crossing a planted resort court",
        width: 1800,
        height: 999,
      },
      {
        src: "/hospitality/hospitality-04.webp",
        alt: "Shaded timber pavilion opening onto a lawn",
        width: 1800,
        height: 1199,
      },
      {
        src: "/hospitality/hospitality-02.webp",
        alt: "Formal garden with a circular lawn and surrounding rooms",
        width: 1800,
        height: 900,
      },
      {
        src: "/hospitality/hospitality-03.webp",
        alt: "Evening garden with a lit pergola and dense tropical planting",
        width: 1800,
        height: 1000,
      },
      {
        src: "/hospitality/hospitality-06.webp",
        alt: "Low resort building glowing behind a line of palms",
        width: 1800,
        height: 1440,
      },
    ],
  },
  {
    slug: "pool-pavilion",
    title: "Pool Pavilion",
    category: "hospitality",
    categoryLabel: hospitality,
    location: "Western India",
    year: "2024",
    area: "Guest pavilions",
    scope: "Pool decks and day rooms",
    materials: "Teak, cane, stone coping, outdoor linen",
    summary:
      "Guest pavilions pulled apart just enough that a pool deck can feel private without becoming a compound.",
    story: [
      "The pavilions share a pool and refuse to share a view of each other’s bedrooms. Roofs overlap, walls do not.",
      "Day beds sit in the shade line, not in the decorative centre of the deck. The furniture is there to be used at two in the afternoon.",
      "A darker evening court closes the sequence: lower light, heavier timber, and a place to eat that is not the restaurant.",
    ],
    images: [
      {
        src: "/hospitality/hospitality-11.webp",
        alt: "Timber day pavilion with lounge chairs beside a pool",
        width: 1800,
        height: 1409,
      },
      {
        src: "/hospitality/hospitality-10.webp",
        alt: "Still pool reflecting palms and a shaded colonnade",
        width: 1800,
        height: 1000,
      },
      {
        src: "/hospitality/hospitality-12.webp",
        alt: "Open-air dining court under a dark timber roof",
        width: 1800,
        height: 1124,
      },
      {
        src: "/hospitality/hospitality-08.webp",
        alt: "Aerial view of guest wings wrapped around a green court",
        width: 1800,
        height: 1000,
      },
      {
        src: "/hospitality/hospitality-09.webp",
        alt: "Angular pavilion with a deep roof and a reflecting pool",
        width: 1800,
        height: 1440,
      },
      {
        src: "/hospitality/hospitality-07.webp",
        alt: "Resort wing at dusk with warm interior light",
        width: 1800,
        height: 1012,
      },
    ],
  },
  {
    slug: "house-fronts",
    title: "House Fronts",
    category: "exterior",
    categoryLabel: exterior,
    location: "Ahmedabad and nearby",
    year: "2022–2025",
    scope: "Residential elevations",
    area: "Houses and small blocks",
    materials: "Brick, lime render, stone, metal screens",
    summary:
      "A set of house fronts where the elevation is a climate device first and a photograph second.",
    story: [
      "These studies share a rule: the street face should shade the rooms behind it. Screens, deep windows, and a planted edge do that work before any ornament is discussed.",
      "Some are single houses. Some are small residential blocks. The massing changes; the idea of a thick, useful facade does not.",
      "Night views are checked as carefully as day views. A house that only works in a daylight render is not finished.",
    ],
    images: [
      {
        src: "/exterior-designer/exterior-r-7.webp",
        alt: "White classical house front with a lit portico and palms",
        width: 1800,
        height: 1349,
      },
      {
        src: "/exterior-designer/exterior-r-6.webp",
        alt: "Modern villa with a tall window bay and a gated court",
        width: 1800,
        height: 1000,
      },
      {
        src: "/exterior-designer/exterior-r-1.webp",
        alt: "Residential street with low houses and evening traffic",
        width: 1800,
        height: 1001,
      },
      {
        src: "/exterior-designer/exterior-r-5.webp",
        alt: "Corner house with balconies and a stone boundary wall",
        width: 1662,
        height: 950,
      },
      {
        src: "/exterior-designer/exterior-r-4.webp",
        alt: "Slender residential tower seen from the street",
        width: 1425,
        height: 791,
      },
      {
        src: "/exterior-designer/exterior-r-3.webp",
        alt: "Square residential block with a deep planted setback",
        width: 1800,
        height: 1800,
      },
      {
        src: "/exterior-designer/exterior-re-1.webp",
        alt: "Row of townhouses with pitched roofs and front gardens",
        width: 960,
        height: 640,
      },
      {
        src: "/exterior-designer/exterior-re-4.webp",
        alt: "Brick house elevation with a tall recessed window",
        width: 1152,
        height: 720,
      },
      {
        src: "/exterior-designer/exterior-re-3.webp",
        alt: "Apartment elevation with repeated balconies",
        width: 1024,
        height: 640,
      },
      {
        src: "/exterior-designer/exterior-re-5.webp",
        alt: "Street-level view of a mixed residential frontage",
        width: 880,
        height: 676,
      },
      {
        src: "/exterior-designer/exterior-re-2.webp",
        alt: "Close elevation study of a house entry",
        width: 880,
        height: 733,
      },
      {
        src: "/exterior-designer/exterior-r-2.webp",
        alt: "Small residential block with a simple rendered facade",
        width: 819,
        height: 545,
      },
    ],
  },
  {
    slug: "civic-facades",
    title: "Civic Facades",
    category: "exterior",
    categoryLabel: exterior,
    location: "Western India",
    year: "2024",
    area: "Commercial elevations",
    scope: "Exterior design studies",
    materials: "Glass, metal fins, stone, landscape",
    summary:
      "Commercial elevations tested for shade, signage, and how the ground floor meets the street.",
    story: [
      "A commercial front fails when the ground floor is only a plinth for the floors above. These studies start at the pavement.",
      "Fins and overhangs are sized for the west sun, then checked again so they do not turn the lobby into a cave.",
      "One waterfront scheme sits in the set because the client asked what the same practice would do with a public edge instead of a city street.",
    ],
    images: [
      {
        src: "/exterior-designer/exterior-c-6.webp",
        alt: "Long commercial colonnade with a lit interior behind the columns",
        width: 1800,
        height: 1440,
      },
      {
        src: "/exterior-designer/exterior-c-1.webp",
        alt: "Low commercial building with a deep roof and a reflecting pool",
        width: 1800,
        height: 1200,
      },
      {
        src: "/exterior-designer/exterior-c-9.webp",
        alt: "Tall residential-commercial tower with a patterned crown",
        width: 1800,
        height: 1760,
      },
      {
        src: "/exterior-designer/exterior-c-5.webp",
        alt: "Street elevation of a mid-rise commercial block at dusk",
        width: 1800,
        height: 1200,
      },
      {
        src: "/exterior-designer/exterior-c-7.webp",
        alt: "Glass commercial front with a wide pedestrian approach",
        width: 1800,
        height: 1200,
      },
      {
        src: "/exterior-designer/exterior-c-4.webp",
        alt: "Corner commercial building with lit office floors",
        width: 1800,
        height: 1236,
      },
      {
        src: "/exterior-designer/exterior-c-8.webp",
        alt: "Horizontal commercial block stretching along a road",
        width: 1800,
        height: 730,
      },
      {
        src: "/commercial/commercial-10.webp",
        alt: "Waterfront promenade at sunset with a long linear canopy",
        width: 1800,
        height: 1199,
      },
      {
        src: "/commercial/commercial-16.webp",
        alt: "Night aerial of a lit public plaza and market roofs",
        width: 1600,
        height: 900,
      },
      {
        src: "/exterior-designer/exterior-c-3.webp",
        alt: "Commercial court with red canopies and evening activity",
        width: 1228,
        height: 691,
      },
      {
        src: "/exterior-designer/exterior-c-2.webp",
        alt: "Night street elevation with a continuous band of light",
        width: 1228,
        height: 691,
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectIndex(slug: string) {
  return projects.findIndex((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = getProjectIndex(slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export function projectsInCategory(category: Project["category"]) {
  return projects.filter((project) => project.category === category);
}
