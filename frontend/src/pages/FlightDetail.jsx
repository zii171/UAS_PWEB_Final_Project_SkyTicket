import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plane, Calendar, Users, AlertCircle, Armchair, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { getFlightById } from '../api/flights';
import { createBooking } from '../api/bookings';
import { useAuth } from '../context/AuthContext';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export default function FlightDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast, showToast, clearToast } = useToast();

  const [flight, setFlight] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [infantCount, setInfantCount] = useState(0);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getFlightById(id)
      .then(setFlight)
      .catch(() => setError('Penerbangan tidak ditemukan.'))
      .finally(() => setIsLoading(false));
  }, [id]);

  const payingPassengers = Number(adultCount) + Number(childCount);
  const totalPrice = flight ? payingPassengers * Number(flight.price) : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/flights/${id}` } });
      return;
    }

    setIsSubmitting(true);
    try {
      await createBooking({
        flightId: Number(id),
        adultCount: Number(adultCount),
        childCount: Number(childCount),
        infantCount: Number(infantCount),
      });
      showToast('Booking tiket berhasil dibuat!');
      setTimeout(() => navigate('/my-bookings'), 1000);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Gagal membuat booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-ocean border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !flight) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4">
          <div>
            <p className="font-ui text-lg font-bold text-charcoal mb-2">{error || 'Penerbangan tidak ditemukan'}</p>
            <button onClick={() => navigate('/flights')} className="text-electric font-ui text-sm hover:underline">
              &larr; Kembali ke pencarian tiket
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <img
            src={`${flight.imageUrl}?auto=format&fit=crop&w=1000&q=70`}
            alt={flight.destinationCity}
            className="w-full h-56 md:h-80 object-cover rounded-[12px] mb-6"
          />

          <span className="font-ui inline-flex items-center gap-1.5 bg-cyan-light text-ocean text-xs font-bold px-3 py-1 rounded-[16px] border border-sky mb-3">
            <Plane size={13} /> {flight.airline} &middot; {flight.flightNumber}
          </span>
          <h1 className="font-ui text-2xl md:text-3xl font-bold text-charcoal mb-4">
            {flight.originCity} ({flight.originCode}) &rarr; {flight.destinationCity} ({flight.destinationCode})
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-off-white rounded-[8px] p-3">
              <p className="text-[11px] text-gray-pale font-ui mb-1 flex items-center gap-1"><Calendar size={12} /> Berangkat</p>
              <p className="font-ui font-bold text-sm text-charcoal">{flight.departureDate}</p>
            </div>
            <div className="bg-off-white rounded-[8px] p-3">
              <p className="text-[11px] text-gray-pale font-ui mb-1 flex items-center gap-1"><Clock size={12} /> Jam Terbang</p>
              <p className="font-ui font-bold text-sm text-charcoal">{flight.departureTime}</p>
            </div>
            {flight.returnDate && (
              <div className="bg-off-white rounded-[8px] p-3">
                <p className="text-[11px] text-gray-pale font-ui mb-1 flex items-center gap-1"><Calendar size={12} /> Kembali</p>
                <p className="font-ui font-bold text-sm text-charcoal">{flight.returnDate}</p>
              </div>
            )}
            <div className="bg-off-white rounded-[8px] p-3">
              <p className="text-[11px] text-gray-pale font-ui mb-1 flex items-center gap-1"><Armchair size={12} /> Kelas</p>
              <p className="font-ui font-bold text-sm text-charcoal">{flight.seatClass}</p>
            </div>
          </div>

          <h2 className="font-ui font-bold text-lg text-charcoal mb-2">Detail Penerbangan</h2>
          <p className="text-charcoal leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
            Penerbangan {flight.isDirect ? 'langsung (direct)' : 'dengan transit'} dari{' '}
            {flight.originCity} menuju {flight.destinationCity}, {flight.destinationCountry} pada{' '}
            {formatDate(flight.departureDate)}. Tersedia {flight.availableSeats} kursi kelas {flight.seatClass}.
          </p>
        </div>

        {/* Booking Form */}
        <aside>
          <div className="bg-white border border-border-light rounded-[12px] shadow-[0px_4px_16px_rgba(0,0,0,0.12)] p-6 sticky top-24">
            <p className="text-xs text-gray-pale font-ui mb-1">harga per penumpang</p>
            <p className="font-ui font-extrabold text-2xl text-ocean mb-5">
              {formatRupiah(flight.price)}
            </p>

            {formError && (
              <div className="flex items-center gap-2 bg-[#FDECEA] border border-[#D32F2F] text-[#D32F2F] text-xs px-3 py-2.5 rounded-[8px] mb-4 font-ui">
                <AlertCircle size={15} className="shrink-0" /> {formError}
              </div>
            )}

            <form onSubmit={handleBooking} className="flex flex-col gap-4">
              <div>
                <label className="font-ui text-sm font-semibold text-charcoal flex items-center gap-1.5 mb-1.5">
                  <Users size={15} /> Dewasa
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={adultCount}
                  onChange={(e) => setAdultCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui text-charcoal"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Anak</label>
                  <input
                    type="number"
                    min={0}
                    value={childCount}
                    onChange={(e) => setChildCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui text-charcoal"
                  />
                </div>
                <div>
                  <label className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Bayi</label>
                  <input
                    type="number"
                    min={0}
                    value={infantCount}
                    onChange={(e) => setInfantCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui text-charcoal"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm font-ui border-t border-border-light pt-3">
                <span className="text-gray-pale">{payingPassengers} penumpang berbayar</span>
                <span className="font-bold text-charcoal">{formatRupiah(totalPrice)}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-ui text-sm font-bold text-white px-6 py-3.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all disabled:bg-gray-light disabled:shadow-none"
              >
                {isSubmitting ? 'Memproses...' : isAuthenticated ? 'Pesan Tiket Sekarang' : 'Masuk untuk Booking'}
              </button>
            </form>
          </div>
        </aside>
      </section>

      <Footer />
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
}
