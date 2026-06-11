import { Building2, HandHeart, Sparkles, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Container, GlassCard, SectionHeading } from '@/components/ui';
import { Seo } from '@/components/Seo';
import { siteInfo, venueStory, venueValues } from '@/data/siteData';

export const AboutPage = () => (
  <>
    <Seo title="À Propos | Espace El Hana" description="Découvrez l'histoire, les valeurs, l'équipe et l'expérience événementielle de luxe de l'Espace El Hana à Sousse." />
    <section className="section-shell pt-20">
      <Container>
        <SectionHeading
          eyebrow="À Propos"
          title="L'hospitalité de luxe au service de votre célébration."
          description="Espace El Hana allie architecture élégante, service attentionné et conception d'événements de premier plan au cœur de Sousse."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <GlassCard className="space-y-5">
            {venueStory.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                {paragraph}
              </p>
            ))}
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {venueValues.map((value) => (
                <div key={value} className="rounded-2xl border border-white/20 bg-white/60 px-4 py-3 text-sm font-semibold text-midnight dark:bg-white/5 dark:text-white">
                  {value}
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid gap-4">
            {[
              { title: 'La Salle', text: `${siteInfo.name} offre des célébrations haut de gamme avec une chaleur tunisienne signature.`, icon: Building2 },
              { title: 'Expérience', text: "L'éclairage, la direction florale, le flux des invités et le service sont gérés avec une précision raffinée.", icon: Sparkles },
              { title: 'Notre Équipe', text: "Une équipe dévouée d'organisateurs, d'hôtes et de professionnels de l'événementiel accompagne chaque réservation.", icon: Users },
              { title: 'Style de Service', text: "Discret, attentif et sur mesure pour que les hôtes et les invités se sentent privilégiés.", icon: HandHeart }
            ].map(({ title, text, icon: Icon }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <GlassCard className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600 dark:bg-gold-500/20 dark:text-gold-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-midnight dark:text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  </>
);