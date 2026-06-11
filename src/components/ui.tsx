import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  as?: 'button' | 'link';
  to?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
};

export const Button = ({ as = 'button', to, variant = 'primary', className = '', children, ...props }: ButtonProps) => {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-transparent';
  const styles = {
    primary: 'bg-gold-500 text-white shadow-luxe hover:bg-gold-600 hover:-translate-y-0.5',
    secondary: 'border border-white/20 bg-white/80 text-midnight shadow-lg hover:border-gold-400 hover:bg-white dark:bg-white/10 dark:text-white',
    ghost: 'text-white/90 hover:bg-white/10'
  }[variant];

  if (as === 'link' && to) {
    return (
      <Link className={`${base} ${styles} ${className}`} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }: { eyebrow?: string; title: string; description?: string; align?: 'left' | 'center' }) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold-600 dark:text-gold-300">{eyebrow}</p> : null}
    <h2 className="font-display text-4xl leading-tight text-midnight dark:text-white sm:text-5xl">{title}</h2>
    {description ? <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">{description}</p> : null}
  </div>
);

export const GlassCard = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.65, ease: 'easeOut' }}
    className={`glass-panel luxury-border rounded-[28px] p-5 sm:p-6 ${className}`}
  >
    {children}
  </motion.div>
);

export const Badge = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center rounded-full border border-gold-500/20 bg-gold-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-gold-700 dark:text-gold-200 ${className}`}>
    {children}
  </span>
);

export const IconTile = ({ icon, label, className = '' }: { icon: ReactNode; label: string; className?: string }) => (
  <div className={`flex items-center gap-3 rounded-2xl border border-white/15 bg-white/60 px-4 py-3 text-sm shadow-sm backdrop-blur dark:bg-white/5 ${className}`}>
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-midnight text-white shadow-lg dark:bg-gold-500">{icon}</div>
    <span className="font-medium text-midnight dark:text-white">{label}</span>
  </div>
);

export const StarRating = ({ value }: { value: number }) => (
  <div className="flex items-center gap-1 text-gold-500">
    {Array.from({ length: 5 }).map((_, index) => (
      <span key={index}>{index < value ? '★' : '☆'}</span>
    ))}
  </div>
);