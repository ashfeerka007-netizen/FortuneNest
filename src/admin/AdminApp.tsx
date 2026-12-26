import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, BedDouble, CalendarDays, ClipboardList, LayoutDashboard, LogOut } from 'lucide-react';
import { BrandEmblem } from '../components/BotanicalDivider';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { AdminAuth } from './AdminAuth';
import { BookingCalendar } from './components/BookingCalendar';
import { BookingFormModal } from './components/BookingFormModal';
import { BookingList } from './components/BookingList';
import { DashboardHome } from './components/DashboardHome';
import { RoomManagement } from './components/RoomManagement';
import type { AdminAccommodation, BookingRecord } from './types';

type AdminTab = 'dashboard' | 'calendar' | 'bookings' | 'rooms';

export default function AdminApp() {
  const [userId, setUserId] = useState<string | null>(null);
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(
    isSupabaseConfigured && Boolean(supabase)
  );
  const [isAuthorizedOwner, setIsAuthorizedOwner] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [rooms, setRooms] = useState<AdminAccommodation[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(null);
  const [modalRoomId, setModalRoomId] = useState<string | undefined>(undefined);
  const [modalCheckIn, setModalCheckIn] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = 'Owner Booking Desk | Fortune Nest';
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');
    return () => {
      robots?.remove();
    };
  }, []);

  // Verify the JWT with getClaims() rather than trusting raw getSession().user,
  // and keep DB lookups outside onAuthStateChange to avoid auth-lock deadlocks.
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return;
    }

    let cancelled = false;

    const loadVerifiedUser = async () => {
      const { data, error } = await supabase!.auth.getClaims();
      if (cancelled) return;
      if (error || !data?.claims?.sub) {
        setUserId(null);
        setIsAuthorizedOwner(false);
        setCheckingAuth(false);
        return;
      }
      setUserId(data.claims.sub);
    };

    loadVerifiedUser();

    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryMode(true);
      } else if (event === 'SIGNED_OUT') {
        setIsRecoveryMode(false);
        setUserId(null);
        setIsAuthorizedOwner(false);
        setRooms([]);
        setBookings([]);
        setDataError(null);
        setCheckingAuth(false);
        return;
      } else if (event === 'USER_UPDATED') {
        setIsRecoveryMode(false);
      }
      void loadVerifiedUser();
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!userId || !supabase) {
      return;
    }

    let cancelled = false;

    supabase
      .from('authorized_owners')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle()
      .then(async ({ data: ownerRow, error }) => {
        if (cancelled) return;

        if (error) {
          setIsAuthorizedOwner(false);
          setAuthError(`Unable to verify owner authorization: ${error.message}`);
          await supabase!.auth.signOut();
          setCheckingAuth(false);
          return;
        }

        if (!ownerRow) {
          setIsAuthorizedOwner(false);
          setAuthError('This account is not authorized for the Fortune Nest owner dashboard.');
          await supabase!.auth.signOut();
          setCheckingAuth(false);
          return;
        }

        setAuthError(null);
        setIsAuthorizedOwner(true);
        setCheckingAuth(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const loadData = useCallback(async () => {
    if (!supabase || !isAuthorizedOwner) return;
    setLoadingData(true);
    setDataError(null);
    const [roomsRes, bookingsRes] = await Promise.all([
      supabase.from('accommodations').select('*').order('sort_order', { ascending: true }),
      supabase.from('bookings').select('*').order('check_in', { ascending: true }),
    ]);

    if (roomsRes.error || bookingsRes.error) {
      setDataError(
        roomsRes.error?.message || bookingsRes.error?.message || 'Failed to load property data.'
      );
    }
    if (roomsRes.data) setRooms(roomsRes.data as AdminAccommodation[]);
    if (bookingsRes.data) setBookings(bookingsRes.data as BookingRecord[]);
    setLoadingData(false);
  }, [isAuthorizedOwner]);

  useEffect(() => {
    if (!isAuthorizedOwner || !supabase) return;
    let cancelled = false;
    Promise.all([
      supabase.from('accommodations').select('*').order('sort_order', { ascending: true }),
      supabase.from('bookings').select('*').order('check_in', { ascending: true }),
    ]).then(([roomsRes, bookingsRes]) => {
      if (cancelled) return;
      if (roomsRes.error || bookingsRes.error) {
        setDataError(
          roomsRes.error?.message || bookingsRes.error?.message || 'Failed to load property data.'
        );
      } else {
        setDataError(null);
      }
      if (roomsRes.data) setRooms(roomsRes.data as AdminAccommodation[]);
      if (bookingsRes.data) setBookings(bookingsRes.data as BookingRecord[]);
    });
    return () => {
      cancelled = true;
    };
  }, [isAuthorizedOwner]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#073D25] text-[#F7F2E5]">
        <p className="text-sm tracking-wider">Verifying owner session...</p>
      </div>
    );
  }

  if (!userId || !isAuthorizedOwner || isRecoveryMode) {
    return (
      <AdminAuth
        authError={authError}
        recoveryMode={isRecoveryMode && Boolean(userId) && isAuthorizedOwner}
        onClearAuthError={() => setAuthError(null)}
        onPasswordUpdated={() => setIsRecoveryMode(false)}
      />
    );
  }

  const openNewBookingModal = (roomId?: string, checkInDate?: string) => {
    setEditingBooking(null);
    setModalRoomId(roomId);
    setModalCheckIn(checkInDate);
    setModalOpen(true);
  };

  const openEditBookingModal = (booking: BookingRecord) => {
    setEditingBooking(booking);
    setModalRoomId(undefined);
    setModalCheckIn(undefined);
    setModalOpen(true);
  };

  const tabs: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar', icon: CalendarDays },
    { id: 'bookings', label: 'Bookings', icon: ClipboardList },
    { id: 'rooms', label: 'Rooms & Tariffs', icon: BedDouble },
  ];

  return (
    <div className="min-h-screen bg-[#F7F2E5] text-[#073D25]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#D9AD32]/25 bg-[#073D25] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandEmblem className="h-9 w-11" />
            <div>
              <p className="font-serif text-lg font-semibold leading-none tracking-wider">
                FORTUNE NEST
              </p>
              <p className="text-[10px] tracking-[0.22em] text-[#D9AD32] uppercase">
                Owner Booking Desk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden text-xs font-medium text-[#F7F2E5]/85 hover:text-[#D9AD32] sm:inline"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => supabase?.auth.signOut()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D9AD32]/50 px-3 text-xs font-semibold text-[#D9AD32] hover:bg-[#D9AD32] hover:text-[#073D25] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Owner dashboard sections"
          className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-sm px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D9AD32] text-[#073D25]'
                    : 'text-[#F7F2E5]/85 hover:bg-white/10'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {dataError && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2 rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dataError}</span>
          </div>
        )}
        {loadingData && rooms.length === 0 ? (
          <p className="text-sm text-[#073D25]/75">Loading property data...</p>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardHome
                rooms={rooms}
                bookings={bookings}
                onAddBooking={() => openNewBookingModal()}
                onOpenBooking={openEditBookingModal}
              />
            )}
            {activeTab === 'calendar' && (
              <BookingCalendar
                rooms={rooms}
                bookings={bookings}
                onCreateAtCell={(roomId, dateIso) => openNewBookingModal(roomId, dateIso)}
                onSelectBooking={openEditBookingModal}
              />
            )}
            {activeTab === 'bookings' && (
              <BookingList
                rooms={rooms}
                bookings={bookings}
                onAddBooking={() => openNewBookingModal()}
                onSelectBooking={openEditBookingModal}
              />
            )}
            {activeTab === 'rooms' && (
              <RoomManagement rooms={rooms} onRefresh={loadData} />
            )}
          </>
        )}
      </main>

      <BookingFormModal
        key={editingBooking?.id || `${modalRoomId || 'new'}-${modalCheckIn || 'today'}`}
        isOpen={modalOpen}
        rooms={rooms}
        existingBooking={editingBooking}
        initialRoomId={modalRoomId}
        initialCheckIn={modalCheckIn}
        onClose={() => setModalOpen(false)}
        onSaved={loadData}
      />
    </div>
  );
}
