export type TeamMember = {
  id: string;
  name: string;
  initials: string;
  role: string;
  tenure: string;
  focus: string;
  bio: string;
  image: string;
  imageAlt: string;
};

export const founderId = "meera-kothari";

export const team: TeamMember[] = [
  {
    id: founderId,
    name: "Meera Kothari",
    initials: "MK",
    role: "Founder and principal designer",
    tenure: "With the studio since 2014",
    focus: "Design direction",
    image: "/residential/maninagar/maninagar-04.webp",
    imageAlt: "Warm living room with indoor trees and a rust sofa, used as Meera Kothari’s project study",

    bio: "Meera opened Studio Kesar after six years on hotel projects, wanting a practice small enough to stay with a house from the first visit to handover. She still leads every design review.",
  },
  {
    id: "arjun-desai",
    name: "Arjun Desai",
    initials: "AD",
    role: "Design director",
    tenure: "With the studio since 2017",
    focus: "Plans and joinery",
    image: "/residential/maninagar/maninagar-01.webp",
    imageAlt: "Open timber stair, used as Arjun Desai’s joinery study",

    bio: "Arjun draws the plans until the awkward corner disappears. He argues for fewer materials, and he is usually the person who notices that a door will hit the bed.",
  },
  {
    id: "leela-shah",
    name: "Leela Shah",
    initials: "LS",
    role: "Project architect",
    tenure: "With the studio since 2019",
    focus: "Site and coordination",
    image: "/residential/naran pura/naranpura-02.webp",
    imageAlt: "Working kitchen with white cabinets, used as Leela Shah’s site study",

    bio: "Leela keeps the drawings honest once work starts on site. Kitchens, services, and the last-minute niche are her territory, and contractors ask for her notes.",
  },
  {
    id: "kabir-mehta",
    name: "Kabir Mehta",
    initials: "KM",
    role: "Materials lead",
    tenure: "With the studio since 2021",
    focus: "Stone, fabric, and finish",
    image: "/residential/maninagar/maninagar-03.webp",
    imageAlt: "Carved wood screen and layered textiles, used as Kabir Mehta’s materials study",

    bio: "Kabir builds the sample board and then takes half of it away. He looks after stone, fabric, and the finishes people will still be touching in ten years.",
  },
];

export const history = [
  {
    year: "2014",
    title: "A rented room, two desks",
    text: "Meera Kothari starts the studio in Ahmedabad after leaving a hospitality firm. The first commissions are a bedroom, a small clinic waiting room, and a great deal of listening.",
  },
  {
    year: "2017",
    title: "The Maninagar house",
    text: "A full home renovation becomes the project that teaches the studio its pace. Arjun Desai joins, and joinery stops being something added at the end.",
  },
  {
    year: "2019",
    title: "Workplaces, properly",
    text: "A fit-out for a 40-person office opens the commercial side of the practice. Leela Shah comes in to run site coordination, which had started to outgrow a group chat.",
  },
  {
    year: "2021",
    title: "Outside the room",
    text: "Hospitality studies and exterior work enter the office in the same year. The team begins reviewing shade and arrival with the same care as a sofa layout.",
  },
  {
    year: "2024",
    title: "A studio of twelve",
    text: "Campus and learning projects become regular briefs. The office is still in Ahmedabad, still project-led, and still small enough that the principal knows which stone was approved.",
  },
] as const;
