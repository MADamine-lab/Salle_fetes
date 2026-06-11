import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { StarRating, GlassCard } from '@/components/ui';
import type { Testimonial } from '@/types';

export const TestimonialCarousel = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const testimonial = testimonials[index];

  return (
    <GlassCard className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_35%)]" />
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="relative z-10"
        >
          <Quote className="h-9 w-9 text-gold-500" />
          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl text-midnight dark:text-white">{testimonial.name}</h3>
              <p className="text-sm uppercase tracking-[0.25em] text-gold-600 dark:text-gold-300">{testimonial.eventType}</p>
            </div>
            <StarRating value={testimonial.rating} />
          </div>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{testimonial.quote}</p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">{testimonial.location}</p>
        </motion.div>
      </AnimatePresence>
      <div className="relative z-10 mt-8 flex gap-2">
        {testimonials.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(itemIndex)}
            className={`h-2.5 rounded-full transition-all ${itemIndex === index ? 'w-10 bg-gold-500' : 'w-2.5 bg-slate-300 dark:bg-slate-600'}`}
            aria-label={`Show testimonial from ${item.name}`}
          />
        ))}
      </div>
    </GlassCard>
  );
};