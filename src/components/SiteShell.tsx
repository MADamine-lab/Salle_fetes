import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MoonStar, PanelLeftClose, Phone, SunMedium, Instagram, MessageCircle } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { navigationLinks, siteInfo } from '@/data/siteData';
import { useTheme } from '@/context/ThemeContext';
import { Button, Container } from '@/components/ui';

const navItemClass = ({ isActive }: { isActive: boolean }) =>
  "text-sm font-medium transition-colors " + (isActive ? 'text-gold-500' : 'text-slate-600 hover:text-midnight dark:text-slate-300 dark:hover:text-white');

export const SiteShell = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-transparent text-midnight dark:text-white">
      <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-midnight/70">
        <Container className="flex items-center justify-between gap-4 py-4">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 via-gold-500 to-amber-200 text-lg font-bold text-midnight shadow-luxe">
              EH
            </div>
            <div>
              <p className="font-display text-2xl leading-none">Espace El Hana</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Salle des Fêtes</p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-7 lg:flex">
            {navigationLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={navItemClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button as="link" to={siteInfo.whatsapp} variant="secondary" className="px-4 py-2.5">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </Button>
            <Button onClick={toggleTheme} variant="secondary" className="px-4 py-2.5">
              {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/80 text-midnight shadow-sm dark:bg-white/10 dark:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <PanelLeftClose className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/20 bg-white/90 dark:bg-midnight/90 lg:hidden"
            >
              <Container className="grid gap-3 py-4">
                {navigationLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className={navItemClass}>
                    {link.label}
                  </NavLink>
                ))}
                <div className="flex flex-wrap gap-3 pt-3">
                  <Button as="link" to={siteInfo.instagram} variant="secondary" className="px-4 py-2.5">
                    <Instagram className="h-4 w-4" /> Instagram
                  </Button>
                  <Button as="link" to={siteInfo.whatsapp} variant="secondary" className="px-4 py-2.5">
                    <Phone className="h-4 w-4" /> Appel
                  </Button>
                  <Button onClick={toggleTheme} variant="secondary" className="px-4 py-2.5">
                    {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                  </Button>
                </div>
              </Container>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main key={location.pathname} className="relative">
        <Outlet />
      </main>

      <footer className="border-t border-white/20 bg-white/70 py-10 backdrop-blur-xl dark:border-white/10 dark:bg-midnight/80">
        <Container className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl text-midnight dark:text-white">Espace El Hana</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
              Mariages de luxe, événements d'entreprise raffinés et une hospitalité impeccable à Sousse, Tunisie.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600 dark:text-gold-300">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>{siteInfo.phone}</p>
              <p>{siteInfo.email}</p>
              <p>{siteInfo.address}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold-600 dark:text-gold-300">Réseaux Sociaux</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button as="link" to={siteInfo.instagram} variant="secondary" className="px-4 py-2.5">
                Instagram
              </Button>
              <Button as="link" to={siteInfo.whatsapp} variant="secondary" className="px-4 py-2.5">
                WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
};
