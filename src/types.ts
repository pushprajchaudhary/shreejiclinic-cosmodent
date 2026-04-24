import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  phone: string;
  service: string;
  message: string;
}

export interface ClinicInfo {
  name: string;
  doctor: string;
  address: string;
  phone: string;
  website: string;
  rating: number;
  reviewCount: number;
  openHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
}
