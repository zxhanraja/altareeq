
export interface NavLink {
  label: string;
  path: string;
}

export interface JobCategory {
  id: string;
  title: string;
  icon: string;
  count: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Country {
  name: string;
  flag: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface ApplicationForm {
  fullName: string;
  phone: string;
  email: string;
  jobCategory: string;
  experience: string;
  preferredCountry: string;
  cv: File | null;
}
