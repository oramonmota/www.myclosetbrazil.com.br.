import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstitutionalSection } from './components/InstitutionalSection';
import { LookbookGallery } from './components/LookbookGallery';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#361f21]">
      <Navbar />
      <main>
        <Hero />
        <LookbookGallery />
        <InstitutionalSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
