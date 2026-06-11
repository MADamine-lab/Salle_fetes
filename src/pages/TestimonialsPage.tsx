import { Container, SectionHeading } from '@/components/ui';
import { Seo } from '@/components/Seo';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { testimonials } from '@/data/siteData';

export const TestimonialsPage = () => (
  <>
    <Seo title="Testimonials | Espace El Hana" description="Read customer testimonials and rating highlights for weddings, engagements, and corporate events." />
    <section className="section-shell pt-20">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Le genre d'expérience dont les clients se souviennent."
          description="Quelques mots de couples et d'hôtes qui nous ont confié l'organisation de leurs journées les plus importantes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <TestimonialCarousel testimonials={testimonials} />
          <div className="grid gap-4">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="rounded-[28px] border border-white/20 bg-white/70 p-5 shadow-sm dark:bg-white/5">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-300">{testimonial.eventType}</p>
                <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{testimonial.quote}</p>
                <p className="mt-4 font-semibold text-midnight dark:text-white">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  </>
);