import type { GalleryItem, NavLink, ServiceItem, Testimonial, VenueStat } from '@/types';

import mainImg from '@/storage/main.png';
import img1 from '@/storage/Screenshot 2026-06-10 164651.png';
import img2 from '@/storage/Screenshot 2026-06-10 173305.png';
import img3 from '@/storage/WhatsApp Image 2026-.jpeg';
import img4 from '@/storage/WhatsApp Image 2026-06-.jpeg';
import img5 from '@/storage/WhatsApp Image 2026-06-11 .jpeg';
import img6 from '@/storage/WhatsApp Image 2026-06-11 at 4.26.37 AM.jpeg';
import img7 from '@/storage/WhatsApp Image 2026.jpeg';
import img8 from '@/storage/Screenshot 2026-06-10 164651.png';
import img9 from '@/storage/Screenshot 2026-06-10 173305.png';
import img10 from '@/storage/WhatsApp Image 2026-.jpeg';

export const siteInfo = { name: 'Espace El Hana', city: 'Sousse, Tunisie', instagram: 'https://www.instagram.com/espace.elhana.sousse/', facebook: 'https://www.facebook.com/p/Espace-El-HANA-100057155211531/', whatsapp: 'https://wa.me/21693197735', phone: '+216 93 197 735', email: 'msghedamsi@gmail.com', address: 'Sousse, Tunisie', mapQuery: 'Espace El Hana Sousse Tunisia', heroVideo: '', heroImage: mainImg };

export const navigationLinks: NavLink[] = [ { label: 'Accueil', to: '/' }, { label: 'À Propos', to: '/about' }, { label: 'Galerie', to: '/gallery' }, { label: 'Services', to: '/services' }, { label: 'Témoignages', to: '/testimonials' }, { label: 'Contact', to: '/contact' } ];

export const venueStats: VenueStat[] = [ { label: 'Capacité', value: '1200', suffix: 'personnes' }, { label: 'Espace', value: '2500', suffix: 'm²' }, { label: 'Événements', value: '4', suffix: 'catégories' }, { label: 'Évaluation', value: '5.0', suffix: '/5' } ];

export const venueStory = [ "Espace El Hana allie le luxe contemporain à la chaleur de l'hospitalité tunisienne, créant un cadre mémorable pour des célébrations raffinées.", "Chaque salle, chaque détail et chaque composition florale sont conçus pour offrir une atmosphère cinématographique, intime et élégante.", "Notre équipe coordonne chaque instant avec discrétion et précision, de la première visite à la dernière danse." ];

export const venueValues = [ 'Hospitalité irréprochable', 'Conception sur mesure', 'Service culinaire haut de gamme', 'Expérience client fluide' ];

export const services: ServiceItem[] = [ { id: 'wedding-org', title: 'Organisation de Mariages', description: 'Planification complète pour cérémonies, réceptions et célébrations personnalisées.', icon: 'sparkles' }, { id: 'catering', title: 'Service Traiteur', description: "Menus raffinés avec service à l'assiette, buffets, desserts et boissons signatures.", icon: 'utensilsCrossed' }, { id: 'decoration', title: 'Décoration', description: "Design floral de luxe, conception de scènes, art de la table et éclairage d'ambiance.", icon: 'palette' }, { id: 'dj', title: 'DJ & Animation', description: 'Sonorisation, éclairage, moments en direct et ambiance festive.', icon: 'music2' }, { id: 'photo', title: 'Photographie & Vidéo', description: 'Couverture élégante pour des souvenirs intemporels.', icon: 'camera' }, { id: 'corporate', title: 'Entreprise', description: "Lancements de produits, galas et célébrations d'entreprise.", icon: 'briefcaseBusiness' }, { id: 'seminar', title: 'Séminaires', description: 'Salles de conférence, aménagement scénique et support.', icon: 'presentation' }, { id: 'vip', title: 'Réception VIP', description: 'Salons privés et accueil haut de gamme pour les invités de marque.', icon: 'crown' } ];

export const testimonials: Testimonial[] = [ { id: 't1', name: 'Nour & Karim', eventType: 'Mariage', rating: 5, quote: "La salle était magique de l'entrée à la dernière chanson. La coordination, les fleurs et le service étaient exceptionnels.", location: 'Sousse' }, { id: 't2', name: 'Ines B.', eventType: 'Fiançailles', rating: 5, quote: "Sophistiqué, chaleureux et incroyablement bien organisé. L'éclairage et la décoration ont transformé toute la soirée.", location: 'Monastir' }, { id: 't3', name: 'Yassine M.', eventType: "Événement d'Entreprise", rating: 5, quote: "Notre séminaire s'est déroulé à un niveau premium. L'équipe a géré chaque détail avec professionnalisme.", location: 'Tunisie' } ];

export const galleryCategories = ['Tout', 'Mariages', 'Fiançailles', "Événements d'entreprise", 'Décor', 'Espace VIP'] as const;

export const galleryItems: GalleryItem[] = [ { id: 'g1', title: 'Moment Magique', category: 'Mariages', src: img1, alt: 'Mariages', span: 'tall' }, { id: 'g2', title: 'Robe de mariée', category: 'Mariages', src: img2, alt: 'Mariages', span: 'wide' }, { id: 'g3', title: 'Décor majestueux', category: 'Décor', src: img3, alt: 'Décor' }, { id: 'g4', title: 'Ambiance lumineuse', category: "Événements d'entreprise", src: img4, alt: 'Événement' }, { id: 'g5', title: "Porte d'entrée", category: 'Espace VIP', src: img5, alt: 'VIP', span: 'tall' }, { id: 'g6', title: 'Danse et célébration', category: 'Mariages', src: img6, alt: 'Mariage' }, { id: 'g7', title: 'Ambiance colorée', category: 'Décor', src: img7, alt: 'Décor' }, { id: 'g8', title: 'Espace spacieux', category: "Événements d'entreprise", src: img8, alt: 'Événement', span: 'wide' }, { id: 'g9', title: 'Bouquets et lumière', category: 'Fiançailles', src: img9, alt: 'Fiançailles' }, { id: 'g10', title: 'Soirée inoubliable', category: 'Mariages', src: img10, alt: 'Soirée' } ];

export const socialLinks = [ { label: 'Instagram', href: siteInfo.instagram }, { label: 'Facebook', href: siteInfo.facebook }, { label: 'WhatsApp', href: siteInfo.whatsapp } ];