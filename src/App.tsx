import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { BookingModal } from './components/BookingModal';
import { FloatingContactBar } from './components/FloatingContactBar';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AccommodationDetailPage } from './pages/AccommodationDetailPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { trackConversionEvent } from './utils/analytics';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/**
 * Preserves backward compatibility for legacy hash URLs such as /#/accommodation/suite-room
 * by redirecting them to clean BrowserRouter paths.
 */
function HashCompatRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#/')) {
      const target = hash.slice(1);
      navigate(target, { replace: true });
    }
  }, [navigate]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | undefined>(undefined);

  const handleOpenBooking = (preselectedRoom?: string) => {
    setSelectedRoom(preselectedRoom);
    setBookingOpen(true);
    trackConversionEvent('booking_modal_opened', {
      source: preselectedRoom ? 'room_cta' : 'general_cta',
      roomCategory: preselectedRoom,
    });
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#073D25] text-[#F7F2E5]">
            <p className="text-sm tracking-wider">Loading Owner Booking Desk...</p>
          </div>
        }
      >
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <div
        className="flex min-h-screen flex-col bg-[#F7F2E5] text-[#073D25]"
        inert={bookingOpen || undefined}
      >
        <Navbar onOpenBooking={handleOpenBooking} />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<AboutPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about/" element={<AboutPage onOpenBooking={handleOpenBooking} />} />
            <Route
              path="/accommodation"
              element={<AccommodationPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/accommodation/"
              element={<AccommodationPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/accommodation/:slug"
              element={<AccommodationDetailPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/accommodation/:slug/"
              element={<AccommodationDetailPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/experiences"
              element={<ExperiencesPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/experiences/"
              element={<ExperiencesPage onOpenBooking={handleOpenBooking} />}
            />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/" element={<GalleryPage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/" element={<GuidesPage />} />
            <Route path="/guides/:slug" element={<GuideDetailPage />} />
            <Route path="/guides/:slug/" element={<GuideDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/privacy/" element={<PrivacyPage />} />
            <Route path="/policies" element={<PoliciesPage />} />
            <Route path="/policies/" element={<PoliciesPage />} />
            <Route path="*" element={<HomePage onOpenBooking={handleOpenBooking} />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContactBar />
        <MobileActionBar onOpenBooking={() => handleOpenBooking()} />
      </div>
      <BookingModal
        key={selectedRoom ?? 'default'}
        isOpen={bookingOpen}
        preselectedRoom={selectedRoom}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <HashCompatRedirect />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
