const stories = [
  ["A quieter family lounge", "Illustrated interview still of a woman in a cream and blue sari seated in a lounge"],
  ["Room for two", "Illustrated interview still of a couple sitting on an apartment sofa"],
  ["Making room for guests", "Illustrated interview still of a man in a linen kurta in a sunlit room"],
  ["A kitchen for everyday use", "Illustrated interview still of a woman in an olive top in a bright kitchen"],
  ["A workspace with a front door", "Illustrated interview still of a man in a muted red shirt in a studio"],
  ["Gathering at the table", "Illustrated interview still of two women in saris seated at a dining bench"],
  ["Focus in a shared office", "Illustrated interview still of a man wearing glasses in a shared office"],
  ["A brighter place to sit", "Illustrated interview still of an older couple seated by a window"],
  ["Welcoming guests indoors", "Illustrated interview still of a woman in a rust top in a leafy hospitality space"],
  ["Finding a warmer palette", "Illustrated interview still of a man in a blue overshirt beside timber paneling"],
] as const;

export const testimonials = stories.map(([name, alt], index) => ({
  name,
  alt,
  image: `/images/generated/testimonials/${String(index + 1).padStart(2, "0")}.webp`,
}));
