export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Product Lead",
    role: "B2B SaaS",
    company: "Crashly",
    quote:
      "Fawad has that rare mix of speed and thoughtfulness. We shipped quickly without ever feeling like we were cutting corners on quality.",
  },
  {
    name: "Founder",
    role: "AI Automation Studio",
    company: "Revenue Near Me",
    quote:
      "He translated a fuzzy idea into a clear product roadmap and shipped the first working prototype in weeks, not months.",
  },
  {
    name: "Head of Engineering",
    role: "Media & Content",
    company: "Dunya Digital",
    quote:
      "Our mobile experience went from fragile and hard to change to something stable, performant, and easy for our team to iterate on.",
  },
];

