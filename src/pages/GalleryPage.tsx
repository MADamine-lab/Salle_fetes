import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Badge, Button, GlassCard, SectionHeading } from '@/components/ui';
import { Lightbox } from '@/components/Lightbox';
import { Seo } from '@/components/Seo';
import { galleryCategories, galleryItems } from '@/data/siteData';
import type { GalleryItem } from '@/types';

export const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof galleryCategories)[number]>('Tout');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const items = useMemo(
    () => galleryItems.filter((item) => activeCategory === 'Tout' || item.category === activeCategory),
    [activeCategory]
  );

  return (
    <>
      <Seo title="Gallery | Espace El Hana" description="Browse weddings, engagements, decor, VIP areas, and corporate event inspiration from Espace El Hana." />
      <section className="section-shell pt-20">
        <Container>
          <SectionHeading
            eyebrow="Gallery"
            title="Un aperçu soigneusement sélectionné de nos moments les plus élégants."
            description="Filtrer par type d'événement et ouvrir n'importe quelle image dans la visionneuse complète."
          />

          <div className="mt-10 flex flex-wrap gap-3">
            {galleryCategories.map((category) => (
              <Button key={category} onClick={() => setActiveCategory(category)} variant={activeCategory === category ? 'primary' : 'secondary'} className="px-4 py-2.5">
                {category}
              </Button>
            ))}
          </div>

          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {items.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -6 }}
                onClick={() => setSelectedItem(item)}
                className="mb-5 block w-full break-inside-avoid overflow-hidden rounded-[28px] text-left shadow-luxe"
              >
                <GlassCard className="overflow-hidden p-0">
                  <div className={`relative overflow-hidden ${item.span === 'tall' ? 'h-[500px]' : item.span === 'wide' ? 'h-[320px]' : 'h-[360px]'}`}>
                    <img src={item.src} alt={item.alt} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <Badge className="border-white/20 bg-white/10 text-white">{item.category}</Badge>
                      <h3 className="mt-3 font-display text-3xl">{item.title}</h3>
                    </div>
                  </div>
                </GlassCard>
              </motion.button>
            ))}
          </div>
        </Container>
      </section>

      <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
};