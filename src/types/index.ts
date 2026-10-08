export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  handwrittenNote: string;
  portrait: string;
  discipline: string;
  yearJoined: string;
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  location: string;
  atmosphere: string;
  elements: string[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  visualTag: string;
}

export interface Hamper {
  id: string;
  name: string;
  edition: string;
  price: string;
  description: string;
  contents: string[];
  image: string;
  materials: string;
  availability: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  client: string;
  location: string;
  year: string;
  event: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  celebrationType: string;
  date: string;
  city: string;
  guestCount: string;
  colors: string;
  vision: string;
}
