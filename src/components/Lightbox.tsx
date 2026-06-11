import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui';
import type { GalleryItem } from '@/types';

export const Lightbox = ({ item, onClose }: { item: GalleryItem | null; onClose: () => void }) => (
  <AnimatePresence>
    {item ? (
      <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div
          initial={{ scale: 0.96, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.96, y: 20, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl overflow-hidden rounded-[30px] border border-white/15 bg-white shadow-luxe dark:bg-midnight"
        >
          <img src={item.src} alt={item.alt} className="h-[72vh] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 to-transparent p-6 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-gold-300">{item.category}</p>
            <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
          </div>
          <Button onClick={onClose} variant="secondary" className="absolute right-4 top-4">
            <X className="h-4 w-4" />
          </Button>
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);