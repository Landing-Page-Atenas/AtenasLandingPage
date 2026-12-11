import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GalleryCarousel from './components/GalleryCarousel';
import LocationSection from './components/LocationSection';
import TypologiesSection from './components/TypologiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import { COMMON_AREAS_GALLERY, INTERIOR_CATEGORIES } from './data/landingData';

export default function App() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [activeInteriorTab, setActiveInteriorTab] = useState(INTERIOR_CATEGORIES[0].id);

  const currentInteriorCategory =
    INTERIOR_CATEGORIES.find((cat) => cat.id === activeInteriorTab) || INTERIOR_CATEGORIES[0];

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <AboutSection />

        <GalleryCarousel
          id="areas"
          label="Descubre nuestros espacios"
          titlePrefix="Áreas"
          titleBold="comunes"
          items={COMMON_AREAS_GALLERY}
          direction="right"
          ariaLabel="Galería de áreas comunes"
          onSelectImage={setSelectedMedia}
        />

        <GalleryCarousel
          id="interiores"
          label="Diseñados para ti"
          titlePrefix="Nuestros"
          titleBold="interiores"
          items={currentInteriorCategory.items}
          direction="left"
          tinted
          ariaLabel={`Galería de interiores: ${currentInteriorCategory.label}`}
          tabs={INTERIOR_CATEGORIES}
          activeTabId={activeInteriorTab}
          onChangeTab={setActiveInteriorTab}
          onSelectImage={setSelectedMedia}
        />

        <LocationSection />
        <TypologiesSection onSelectMedia={setSelectedMedia} />
        <ContactSection />
      </main>

      <Footer />
      <Lightbox image={selectedMedia} onClose={() => setSelectedMedia(null)} />
    </>
  );
}
