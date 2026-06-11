export interface GalleryItem { id: string; title: string; category: string; src: string; alt: string; span?: 'tall' | 'wide' | 'normal'; }

export interface ServiceItem { id: string; title: string; description: string; icon: string; }

export interface Testimonial { id: string; name: string; eventType: string; rating: number; quote: string; location: string; }

export interface VenueStat { label: string; value: string; suffix?: string; }

export interface NavLink { label: string; to: string; }
