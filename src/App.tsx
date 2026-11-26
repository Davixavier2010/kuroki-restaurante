import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutOmakase } from './components/AboutOmakase';
import { MenuSection } from './components/MenuSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { IntroAnimation } from './components/IntroAnimation';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [preselectedDish, setPreselectedDish] = useState<string | undefined>(undefined);

  const handleOpenReservation = (dishName?: string) => {
    setPreselectedDish(dishName);
    setReservationModalOpen(true);
  };

  const handleCloseReservation = () => {
    setReservationModalOpen(false);
    setPreselectedDish(undefined);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#ECE8DE] selection:bg-[#D4A373] selection:text-[#0A0B0D]">
      {/* 2-second Opening Animation: Hossomaki rolling + Hashi pickup */}
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}

      {/* Navigation Header */}
      <Navbar onOpenReservation={() => handleOpenReservation()} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenReservation={() => handleOpenReservation()} />

        {/* 2. About & Japanese Ethos Section */}
        <AboutOmakase />

        {/* 3. Interactive Menu Section with search, categories, and ordering */}
        <MenuSection onSelectDishForReservation={(dish) => handleOpenReservation(dish)} />

        {/* 4. Location & Operating Hours Section */}
        <LocationSection />

        {/* 5. Contact Section with Phone 12 97407-0207 */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={() => handleOpenReservation()} />

      {/* Floating Direct WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Interactive Reservation Booking Modal (Supabase integration) */}
      <ReservationModal
        isOpen={reservationModalOpen}
        onClose={handleCloseReservation}
        preselectedDish={preselectedDish}
      />
    </div>
  );
}

export default App;
