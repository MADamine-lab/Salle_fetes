import { BriefcaseBusiness, Camera, Crown, Music2, Palette, Presentation, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Container, GlassCard, SectionHeading } from '@/components/ui';
import { Seo } from '@/components/Seo';
import { services } from '@/data/siteData';

const icons = {
  sparkles: Sparkles,
  utensilsCrossed: UtensilsCrossed,
  palette: Palette,
  music2: Music2,
  camera: Camera,
  briefcaseBusiness: BriefcaseBusiness,
  presentation: Presentation,
  crown: Crown
} as const;

export const ServicesPage = () => (
  <>
    <Seo title="Services | Espace El Hana" description="Explore wedding organization, catering, decoration, entertainment, photography, and corporate event services." />
    <section className="section-shell pt-20">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Tout le nécessaire pour un événement de luxe impeccable."
          description="Notre équipe peut coordonner l'expérience complète ou vous accompagner sur les aspects que vous souhaitez le plus mettre en avant."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <GlassCard key={service.id} className="flex h-full flex-col gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600 dark:bg-gold-500/20 dark:text-gold-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-3xl text-midnight dark:text-white">{service.title}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </Container>
    </section>
  </>
);