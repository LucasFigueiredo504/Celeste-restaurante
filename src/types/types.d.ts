export interface FooterCol {
  title: string;
  links: string[];
}

export interface InfoItem {
  icon: React.ReactNode;
  label: string;
  detail: string;
}

interface Testimonial {
  name: string;
  text: string;
  initials: string;
  stars: number;
}
