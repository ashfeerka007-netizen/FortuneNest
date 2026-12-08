import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BookingModal } from './components/BookingModal';
import { FloatingContactBar } from './components/FloatingContactBar';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AccommodationDetailPage } from './pages/AccommodationDetailPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(undefined);

  const handleOpenBooking = (preselectedRoom?: string) => {
    setSelectedRoom(preselectedRoom);
    setBookingOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#F7F2E5] text-[#073D25]">
        <Navbar onOpenBooking={handleOpenBooking} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<AboutPage onOpenBooking={handleOpenBooking} />} />
            <Route
              path="/accommodation"
              element={<AccommodationPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/accommodation/:slug"
              element={<AccommodationDetailPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/experiences"
              element={<ExperiencesPage onOpenBooking={handleOpenBooking} />}
            />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage onOpenBooking={handleOpenBooking} />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContactBar />
        <BookingModal
          key={selectedRoom ?? 'default'}
          isOpen={bookingOpen}
          preselectedRoom={selectedRoom}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
