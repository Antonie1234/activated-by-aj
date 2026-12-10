import { readTestimonials } from '@/lib/testimonials';
import TestimonialsClient from './TestimonialsClient';

// Read on every request so newly approved reviews show without a redeploy.
export const dynamic = 'force-dynamic';

export default async function Testimonials() {
  const testimonials = await readTestimonials();
  return <TestimonialsClient initialTestimonials={testimonials} />;
}
