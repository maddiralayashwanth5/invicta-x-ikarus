import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/app/components/ui/sonner';
import '@/styles/fest-theme.css';
import { useEffect } from 'react';

// Preload hero images to prevent loading flicker
const preloadImages = [
  '/logos/eagle.png',
  '/logos/ikarus-hero.png',
  '/logos/invicta-hero.png',
  '/logos/purple-side.png',
  '/logos/orange-side.png',
  '/logos/ikarus-nav.png',
  '/logos/invicta-nav.png',
];

// Pages
import { HomePage } from '@/app/pages/HomePage';
import { AboutPage } from '@/app/pages/AboutPage';
import { CommitteePage } from '@/app/pages/CommitteePage';
import { IkarusPage } from '@/app/pages/IkarusPage';
import { InvictaPage } from '@/app/pages/InvictaPage';
import { FAQsPage } from '@/app/pages/FAQsPage';
import { ContactPage } from '@/app/pages/ContactPage';

// Layout
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';

export default function App() {
  // Preload images on app mount to prevent loading flicker
  useEffect(() => {
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/committee" element={<CommitteePage />} />
            <Route path="/ikarus" element={<IkarusPage />} />
            <Route path="/invicta" element={<InvictaPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}
