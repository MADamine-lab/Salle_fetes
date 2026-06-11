import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Crown, Sparkles, Users, SquareStack } from 'lucide-react';
import { Button, Container, GlassCard, SectionHeading } from '@/components/ui';
import { Seo } from '@/components/Seo';
import { siteInfo, services, testimonials, venueStats } from '@/data/siteData';

const featuredServiceLabels = ['Planification de luxe', 'Traiteur haut de gamme', 'Design floral', 'Hospitalité VIP'];

export const HomePage = () => {
  const highlights = useMemo(() => venueStats.slice(0, 3), []);

  return (
    <>
      <Seo title="Espace El Hana | Salle des Fêtes" description="Mariages de luxe, fiançailles, séminaires et événements d'entreprise à l'Espace El Hana à Sousse, Tunisie." />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.22),transparent_35%),linear-gradient(180deg,rgba(7,22,47,0.82),rgba(7,22,47,0.58))]" />
        <div className="absolute inset-0 opacity-25 mix-blend-screen">
          {siteInfo.heroVideo ? (
            <video className="h-full w-full object-cover" autoPlay loop muted playsInline poster={siteInfo.heroImage}>
              <source src={siteInfo.heroVideo} />
            </video>
          ) : (
            <img src={siteInfo.heroImage} alt="Espace El Hana Salle des Fêtes" className="h-full w-full object-cover" />
          )}
        </div>

        <Container className="relative z-10 flex min-h-[100svh] items-center py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <BadgeHero />
              <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                Espace El Hana - Là où vos rêves deviennent réalité
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
                Un espace de luxe moderne à Sousse, Tunisie, conçu pour des mariages, fiançailles, séminaires et événements d'entreprise inoubliables.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button as="link" to="/contact" variant="primary">
                  Demander un devis <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" to="/gallery" variant="secondary">
                  Explorer la Galerie
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {highlights.map((stat) => (
                  <GlassCard key={stat.label} className="bg-white/10 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.28em] text-gold-200">{stat.label}</p>
                    <p className="mt-3 font-display text-4xl">{stat.value}</p>
                    <p className="text-sm text-white/75">{stat.suffix}</p>
                  </GlassCard>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="grid gap-4"
            >
              <GlassCard className="bg-white/85 p-6 dark:bg-midnight/80">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600 dark:text-gold-300">Expérience Premium</p>
                <h2 className="mt-3 font-display text-4xl text-midnight dark:text-white">Élégant, atmosphérique et entièrement coordonné.</h2>
                <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {featuredServiceLabels.map((label) => (
                    <div key={label} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-gold-500" />
                      {label}
                    </div>
                  ))}
                </div>
              </GlassCard>

              <div className="grid gap-4 sm:grid-cols-2">
                <GlassCard className="bg-white/85 p-5 dark:bg-white/5">
                  <div className="flex items-center gap-3 text-gold-500"><Users className="h-5 w-5" /> Capacité</div>
                  <p className="mt-4 font-display text-4xl text-midnight dark:text-white">1200</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Réceptions assises et planification optimale</p>
                </GlassCard>
                <GlassCard className="bg-white/85 p-5 dark:bg-white/5">
                  <div className="flex items-center gap-3 text-gold-500"><SquareStack className="h-5 w-5" /> Surface</div>
                  <p className="mt-4 font-display text-4xl text-midnight dark:text-white">2500m²</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Espace dédié pour une mise en scène immersive</p>
                </GlassCard>
              </div>

              <GlassCard className="bg-white/85 p-6 dark:bg-white/5">
                <div className="flex items-center gap-3 text-gold-500"><Crown className="h-5 w-5" /> Notre Promesse</div>
                <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                  Du premier accueil au dernier au revoir, chaque détail est conçu pour être raffiné, fluide et mémorable.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="section-shell">
        <Container>
          <SectionHeading
            eyebrow="Aperçu de la Salle"
            title="Une destination de choix pour des célébrations extraordinaires."
            description="Nos salles flexibles et notre hospitalité polie créent une toile raffinée pour des événements à la fois grandioses et intimes."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <GlassCard key={service.id}>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-300">{service.title}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <GlassCard>
              <SectionHeading
                eyebrow="Aperçu de la Galerie"
                title="Une atmosphère visuelle inspirée par les plus beaux détails de la salle."
                description="Un avant-goût des entrées de mariage, de la décoration et des moments lumineux dans la grande salle."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {['Mariages', 'Fiançailles', 'Espace VIP'].map((item) => (
                  <span key={item} className="rounded-full border border-white/20 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-midnight dark:bg-white/5 dark:text-white">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <Button as="link" to="/gallery" variant="primary">Voir la Galerie complète</Button>
              </div>
            </GlassCard>

            <div className="grid gap-5 sm:grid-cols-1">
              <GlassCard className="overflow-hidden p-0">
                <img src={siteInfo.heroImage} alt="Ambiance de mariage" className="h-full min-h-64 w-full object-cover" />
              </GlassCard>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-shell pt-0">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <GlassCard>
              <SectionHeading eyebrow="Témoignages" title="Nos invités parlent de l'atmosphère, du service et de l'élégance." />
              <div className="mt-6 space-y-4">
                {testimonials.slice(0, 2).map((testimonial) => (
                  <div key={testimonial.id} className="rounded-2xl border border-white/20 bg-white/60 p-4 dark:bg-white/5">
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{testimonial.quote}</p>
                    <p className="mt-3 font-semibold text-midnight dark:text-white">{testimonial.name}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button as="link" to="/testimonials" variant="secondary">Lire d'autres avis</Button>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col justify-between bg-gradient-to-br from-midnight via-slate-900 to-midnight text-white">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-300">Contactez-nous</p>
                <h2 className="mt-3 font-display text-5xl">Les événements élégants commencent par une conversation.</h2>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button as="link" to="/contact" variant="primary">Nous Contacter</Button>
              </div>
            </GlassCard>
          </div>
        </Container>
      </section>
    </>
  );
};

const BadgeHero = () => (
  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-white/90 backdrop-blur">
    <Sparkles className="h-4 w-4 text-gold-300" /> Sousse, Tunisie
  </div>
);
