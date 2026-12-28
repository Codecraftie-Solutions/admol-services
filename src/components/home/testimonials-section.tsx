import { Testimonials } from "./testimonials";
import { visibleTestimonials, type Testimonial } from "@/content/home";
import { getTestimonials } from "@/sanity/testimonials";

/**
 * Approved testimonials from Sanity. Until any exist, fall back to the draft quotes,
 * which are only shown outside production.
 */
export async function TestimonialsSection() {
  const cms = await getTestimonials();
  const items: Testimonial[] = cms.length
    ? cms.map((t) => ({
        quote: t.quote,
        name: t.name,
        role: t.location ? `${t.role}, ${t.location}` : t.role,
        service: t.service,
      }))
    : visibleTestimonials();
  return <Testimonials testimonials={items} />;
}
