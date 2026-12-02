export type Person = {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
};

export const founder: Person = {
  name: "Neel Vora",
  role: "Founder & Principal Architect",
  bio: "Neel founded Form & Living in Ahmedabad with a simple idea: a well-made space should feel natural to the people who use it. He leads the studio’s design direction and guides each project from its first sketch through delivery.",
  image: "/images/about/neel-vora.webp",
  imageAlt: "Studio founder Neel Vora in the material library, with a scale model in the foreground",
};

export const team: Person[] = [
  {
    name: "Mira Shah",
    role: "Senior Interior Designer",
    bio: "Develops the studio’s material palettes and interior details, from the first sample board to the last fitting.",
    image: "/images/about/mira-shah.webp",
    imageAlt: "Senior interior designer Mira Shah in the studio",
  },
  {
    name: "Ira Desai",
    role: "Interior Designer",
    bio: "Shapes calm, practical rooms through close attention to light, colour, and everyday routines.",
    image: "/images/about/ira-desai.webp",
    imageAlt: "Interior designer Ira Desai in a material library",
  },
  {
    name: "Kabir Patel",
    role: "Project Lead",
    bio: "Coordinates consultants and site teams to keep delivery aligned with the agreed design.",
    image: "/images/about/kabir-patel.webp",
    imageAlt: "Project lead Kabir Patel reviewing drawings in the studio",
  },
  {
    name: "Aanya Rao",
    role: "Materials Consultant",
    bio: "Researches finishes and natural materials, helping each project find a coherent, durable palette.",
    image: "/images/about/aanya-rao.webp",
    imageAlt: "Materials consultant Aanya Rao in the studio",
  },
];

export const history = [
  {
    year: "2014",
    title: "A studio begins",
    text: "Neel Vora opens Form & Living in Ahmedabad with a small practice focused on architecture, interiors, and careful project delivery.",
  },
  {
    year: "2017",
    title: "Materials become part of the conversation",
    text: "Residential work brings a closer focus on samples, joinery, and the details that make a room feel personal. Mira Shah joins the team.",
  },
  {
    year: "2019",
    title: "More hands on the drawings",
    text: "The project list grows, and Ira Desai joins to develop interiors with particular attention to light, colour, and daily routines.",
  },
  {
    year: "2021",
    title: "From design into delivery",
    text: "Kabir Patel joins as project lead, strengthening coordination between consultants, the studio, and the site team.",
  },
  {
    year: "2024",
    title: "A dedicated materials practice",
    text: "Aanya Rao joins as materials consultant. The five-person studio continues to work closely across residential, workplace, and hospitality briefs.",
  },
] as const;
