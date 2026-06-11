import { Navigate, Route, Routes } from 'react-router-dom';
import { SiteShell } from '@/components/SiteShell';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { TestimonialsPage } from '@/pages/TestimonialsPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const App = () => (
  <Routes>
    <Route element={<SiteShell />}>
      <Route index element={<HomePage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="testimonials" element={<TestimonialsPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="venue" element={<Navigate to="/" replace />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
