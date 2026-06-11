import { Facebook, Instagram, Mail, MapPinned, MessageCircle, Phone } from 'lucide-react';
import { Button, Container, GlassCard, SectionHeading } from '@/components/ui';
import { Seo } from '@/components/Seo';
import { siteInfo, socialLinks } from '@/data/siteData';

export const ContactPage = () => (
  <>
    <Seo title="Contact | Espace El Hana" description="Prenez contact avec Espace El Hana, consultez le plan, appelez-nous ou contactez-nous sur WhatsApp et Instagram." />
    <section className="section-shell pt-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Discutez avec notre équipe et planifiez votre prochaine célébration."
          description="Appelez-nous directement ou contactez-nous sur les réseaux sociaux pour une assistance rapide."
        />

        <div className="mt-12">
          <GlassCard>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/60 p-4 dark:bg-white/5">
                <Phone className="h-5 w-5 text-gold-500" /> {siteInfo.phone}
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/60 p-4 dark:bg-white/5">
                <Mail className="h-5 w-5 text-gold-500" /> {siteInfo.email}
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/60 p-4 dark:bg-white/5">
                <MapPinned className="h-5 w-5 text-gold-500" /> {siteInfo.address}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button as="link" to={siteInfo.whatsapp} variant="primary">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </Button>
                <Button as="link" to={siteInfo.instagram} variant="secondary">
                  <Instagram className="h-4 w-4" /> Instagram
                </Button>
                <Button as="link" to={siteInfo.facebook} variant="secondary">
                  <Facebook className="h-4 w-4" /> Facebook
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="mt-6 overflow-hidden p-0">
          <iframe
            title="Espace El Hana on map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(siteInfo.mapQuery)}&output=embed`}
            className="h-[420px] w-full border-0"
            loading="lazy"
          />
        </GlassCard>

        <div className="mt-6 flex flex-wrap gap-3">
          {socialLinks.map((link) => (
            <Button key={link.label} as="link" to={link.href} variant="secondary">
              {link.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  </>
);