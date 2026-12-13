export type NavItem = {
  id: string;
  label: string;
};

export const GetNavItems = (): NavItem[] => [
  { id: "about",               label: "About" },
  { id: "expertise",           label: "Expertise" },
  { id: "tech-stacks",         label: "Tech stacks" },
  { id: "architecture",        label: "Architecture" },
  { id: "engineering-impact",  label: "Engineering Impact" },
  { id: "leadership",          label: "Leadership" },
  { id: "offer",               label: "I offer" },
  { id: "career",              label: "Career" },
];