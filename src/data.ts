import {
  Sparkles,
  ShieldCheck,
  Scan,
  CircleDot,
  Scissors,
  Baby,
  FlameKindling,
  Crown,
  Zap,
  SearchCheck,
  Paintbrush,
  SmilePlus,
  Syringe,
  BrainCircuit,
  Aperture,
  ShieldPlus,
} from "lucide-react";
import type { Service, NavLink, ClinicInfo, Testimonial } from "./types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description:
      "Cosmetic procedure that lightens and brightens the natural color of teeth, removing stains and discoloration.",
    icon: Sparkles,
    image: "/services-1.png",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description:
      "Permanent artificial tooth roots surgically placed into the jawbone for a stable foundation for replacement teeth.",
    icon: CircleDot,
    image: "/services-1.png",
  },
  {
    id: "dental-bridges",
    title: "Dental Bridges",
    description:
      "Fixed restorations that bridge the gap created by missing teeth, using adjacent teeth as anchors.",
    icon: BrainCircuit,
    image: "/services-1.png",
  },
  {
    id: "root-canals",
    title: "Root Canals",
    description:
      "Treatment that saves infected teeth by removing diseased pulp, cleaning, and sealing the inside of the tooth.",
    icon: Scan,
    image: "/services-1.png",
  },
  {
    id: "extractions",
    title: "Extractions",
    description:
      "Safe and painless tooth extractions with modern techniques and proper anesthesia for quick recovery.",
    icon: Scissors,
    image: "/services-2.png",
  },
  {
    id: "fillings-sealants",
    title: "Fillings & Sealants",
    description:
      "High-quality dental fillings and protective sealants to restore damaged teeth and prevent cavities.",
    icon: ShieldCheck,
    image: "/services-2.png",
  },
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning",
    description:
      "Professional cleaning to remove plaque, tartar, and stains, promoting healthy gums and oral hygiene.",
    icon: Paintbrush,
    image: "/services-2.png",
  },
  {
    id: "teeth-reshaping",
    title: "Teeth Reshaping",
    description:
      "Cosmetic contouring of teeth to improve appearance by altering length, shape, or surface for a uniform smile.",
    icon: SmilePlus,
    image: "/services-2.png",
  },
  {
    id: "veneers-crowns",
    title: "Veneers & Crowns",
    description:
      "Custom porcelain veneers and crowns to restore and enhance damaged, discolored, or misshapen teeth.",
    icon: Crown,
    image: "/services-3.png",
  },
  {
    id: "laser-dentistry",
    title: "Laser Dentistry",
    description:
      "Advanced laser technology for precise, painless treatments including gum reshaping and cavity treatment.",
    icon: Zap,
    image: "/services-3.png",
  },
  {
    id: "oral-surgery",
    title: "Oral Surgery",
    description:
      "Comprehensive oral surgical procedures including wisdom tooth removal and corrective jaw treatments.",
    icon: Syringe,
    image: "/services-3.png",
  },
  {
    id: "paediatrics",
    title: "Paediatric Dentistry",
    description:
      "Gentle, child-friendly dental care focused on early detection and preventive treatments for young patients.",
    icon: Baby,
    image: "/services-3.png",
  },
  {
    id: "x-ray",
    title: "Digital X-Ray",
    description:
      "State-of-the-art digital dental X-rays for accurate diagnostics with minimal radiation exposure.",
    icon: Aperture,
    image: "/services-4.png",
  },
  {
    id: "mouth-guards",
    title: "Mouth Guards",
    description:
      "Custom-fitted mouth guards for sports protection and teeth grinding (bruxism) treatment.",
    icon: ShieldPlus,
    image: "/services-4.png",
  },
  {
    id: "dental-checkups",
    title: "Check-ups",
    description:
      "Comprehensive dental examinations with oral cancer screening, gum assessment, and preventive plans.",
    icon: SearchCheck,
    image: "/services-4.png",
  },
  {
    id: "orthodontics",
    title: "Orthodontic Treatment",
    description:
      "Modern braces and clear aligners for correcting misaligned teeth, bite issues, and a perfect smile.",
    icon: FlameKindling,
    image: "/services-4.png",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Pratiksha Desai",
    role: "Dental Patient",
    content:
      "I am writing to express my deepest thanks for the exceptional care and treatment I received throughout my braces journey. From the very first consultation to the final adjustments, your entire team made me feel comfortable and well-cared for. I truly appreciate the professionalism, kindness, and expertise of everyone involved in my treatment.",
    rating: 5,
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    role: "Implant Patient",
    content:
      "The dental implant procedure was completely painless. Dr. Rohit Singh explained every step clearly and made sure I was comfortable throughout. The clinic is very clean and well-equipped. Highly recommended for anyone looking for quality dental care in Vrindavan.",
    rating: 5,
  },
  {
    id: "3",
    name: "Anita Sharma",
    role: "Regular Patient",
    content:
      "We have been visiting Shree Ji Cosmodent Clinic for our family dental needs for over 3 years. The entire staff is courteous and professional. Dr. Rohit Singh is incredibly skilled and always takes the time to explain treatment options. Best dental clinic in the area!",
    rating: 5,
  },
];

export const clinicInfo: ClinicInfo = {
  name: "Shree Ji Cosmodent Clinic",
  doctor: "Dr. Rohit Singh",
  address:
    "Shop Number-3, 100 Futa Road, Chaitanya Vihar, Phase-1, Vrindavan - 281121",
  phone: "+91 94578 06655",
  website: "shreejiclinic.com",
  rating: 4.9,
  reviewCount: 158,
  openHours: {
    monday: "10:00 AM – 8:00 PM",
    tuesday: "10:00 AM – 8:00 PM",
    wednesday: "10:00 AM – 8:00 PM",
    thursday: "10:00 AM – 8:00 PM",
    friday: "10:00 AM – 8:00 PM",
    saturday: "10:00 AM – 8:00 PM",
    sunday: "Closed",
  },
};
