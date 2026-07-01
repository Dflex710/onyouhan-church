export type NavItem = {
  label: string;
  href: string;
};

export type WorshipSchedule = {
  title: string;
  time: string;
  description: string;
};

export type IdentityPoint = {
  title: string;
  description: string;
};

export type NextGenerationCard = {
  title: string;
  description: string;
};

export type OfferingCard = {
  title: string;
  description: string;
  items?: string[];
};

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export type ChurchInfo = {
  name: string;
  denomination: string;
  address: string;
  phone: string;
  email: string;
  bank: {
    name: string;
    account: string;
  };
  youtubeUrl: string;
  blogUrl: string;
};
