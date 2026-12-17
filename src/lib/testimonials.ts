import type { Testimonial as WallTestimonial } from "@/components/testimonial-wall-clean";

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar?: string;
  seed?: string;
  link?: string;
};

export const wallTestimonials: WallTestimonial[] = [
  {
    quote:
      "Jonas rebuilt our site from scratch and made it dead simple for homeowners to book a service call. Our inbound leads jumped in the first month.",
    name: "Marcus Delgado",
    role: "Owner",
    company: "Crossroads HVAC · Victoria, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Fast, clear, and zero agency fluff. He listened to what our customers actually needed and shipped our new wholesale portal ahead of schedule.",
    name: "Hannah Kowalski",
    role: "Founder",
    company: "Barton Creek Roasters · Austin, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Patients used to call the front desk just to figure out our forms. Now everything is clean, mobile friendly, and saves our staff hours every week.",
    name: "David Trevino",
    role: "Managing Partner",
    company: "Gulf Coast Dental Group · Victoria, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "We went from a clunky template to a site that actually reflects our studio. Bookings from mobile doubled within three weeks of launch.",
    name: "Rachelle Brooks",
    role: "Co-Founder",
    company: "South Congress Pilates · Austin, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Most developers talk in circles. Jonas gave us a straight timeline, built our custom quote tool, and trained our team in one afternoon.",
    name: "Clint Henderson",
    role: "Operations Director",
    company: "Victoria Steel & Supply · Victoria, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Jonas thinks like a business owner, not just a coder. He simplified our intake flow and cut drop-offs by nearly half.",
    name: "Priya Nair",
    role: "CEO",
    company: "Zilker Health Partners · Austin, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Our catering orders used to get lost in email threads. The order page Jonas built paid for itself in the first two weekends.",
    name: "Tessa Morales",
    role: "Owner",
    company: "Navarro Street Bakery · Victoria, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Clean design, loads instantly, and customers constantly mention how easy it is to pick a package and book online.",
    name: "Jordan Reyes",
    role: "Founder",
    company: "Eastside Auto Detail · Austin, TX",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "Reliable, responsive, and obsessed with the details that actually close deals. Easily the best tech hire we have made.",
    name: "Garrett Boone",
    role: "Principal",
    company: "Guadalupe Valley Builders · Victoria, TX",
    rating: 5,
    verified: true,
  },
];

export const testimonials: Testimonial[] = wallTestimonials.map((item, i) => ({
  id: i + 1,
  name: item.name,
  role: [item.role, item.company].filter(Boolean).join(" · "),
  text: item.quote,
}));
