import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Plane, X, ArrowRight, Download } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { getBookings, deleteBooking, downloadETicket } from '../api/bookings';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const statusStyle = {
  pending: 'bg-cyan-light text-ocean border-sky',
  confirmed: 'bg-[#FFF4E5] text-[#B26A00] border-[#FFB020]',
  paid: 'bg-[#E8F5E9] text-green-success border-green-success',
  expired: 'bg-off-white text-gray-pale border-border-light',
  cancelled: 'bg-off-white text-gray-pale border-border-light',
};

const statusLabel = {
  pending: 'Menunggu Konfirmasi',
  confirmed: 'Bisa Dibayar',
  paid: 'Sudah Dibayar',
  expired: 'Kedaluwarsa',
  cancelled: 'Dibatalkan',
};

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast, showToast, clearToast } = useToast();

  const fetchBookings = () => {
    setIsLoading(true);
    getBookings()
      .then(setBookings)
      .catch(() => showToast('Gagal memuat data booking.', 'error'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (!confirm('Batalkan booking ini?')) return;
    try {
      await deleteBooking(id);
      showToast('Booking berhasil dibatalkan.');
      fetchBookings();
    } catch {
      showToast('Gagal membatalkan booking.', 'error');
    }
  };

  const handleDownload = async (booking) => {
    try {
      const blob = await downloadETicket(booking.id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `eticket-${booking.bookingCode}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      showToast('Gagal mengunduh e-tiket.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-10 w-full flex-1">
        <h1 className="font-ui text-2xl font-bold text-charcoal mb-1">Booking Saya</h1>
        <p className="text-sm text-gray-pale mb-8" style={{ fontFamily: 'var(--font-body)' }}>
          Riwayat dan status pemesanan tiket pesawatmu
        </p>

        {isLoading && (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-32 rounded-[12px] bg-off-white animate-pulse" />
            ))}
          </div>
        )}

        {!isLoading && bookings.length === 0 && (
          <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center font-ui">
            <p className="text-charcoal font-semibold mb-2">Belum ada booking</p>
            <Link to="/flights" className="text-electric text-sm hover:underline">
              Cari tiket pesawat sekarang &rarr;
            </Link>
          </div>
        )}

        {!isLoading && bookings.length > 0 && (
          <div className="flex flex-col gap-4">
            {bookings.map((booking) => {
              const totalPassengers = booking.adultCount + booking.childCount + booking.infantCount;
              return (
                <div
                  key={booking.id}
                  className="bg-white border border-border-light rounded-[12px] shadow-[0px_1px_3px_rgba(0,0,0,0.08)] p-5 flex flex-col md:flex-row gap-4 md:items-center"
                >
                  <img
                    src={`${booking.flight?.imageUrl}?auto=format&fit=crop&w=200&q=60`}
                    alt={booking.flight?.destinationCity}
                    className="w-full md:w-32 h-28 object-cover rounded-[8px] shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-ui font-bold text-charcoal">
                        {booking.flight?.originCity} ({booking.flight?.originCode}) &rarr;{' '}
                        {booking.flight?.destinationCity} ({booking.flight?.destinationCode})
                      </h3>
                      <span
                        className={`font-ui text-xs font-bold px-3 py-1 rounded-[16px] border shrink-0 ${statusStyle[booking.status]}`}
                      >
                        {statusLabel[booking.status]}
                      </span>
                    </div>
                    <p className="flex items-center gap-1 text-xs text-gray-pale mb-1">
                      <Plane size={12} /> {booking.flight?.airline} &middot; {booking.flight?.flightNumber}
                    </p>
                    <p className="text-[11px] text-gray-pale font-ui mb-2">Kode Booking: {booking.bookingCode}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-gray-pale font-ui mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} /> {booking.flight?.departureDate} &middot; {booking.flight?.departureTime}
                      </span>
                      <span className="flex items-center gap-1"><Users size={13} /> {totalPassengers} penumpang</span>
                    </div>
                    <p className="font-ui font-bold text-ocean">{formatRupiah(booking.totalPrice)}</p>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    {booking.status === 'confirmed' && (
                      <Link
                        to={`/checkout/${booking.id}`}
                        className="font-ui flex items-center justify-center gap-1.5 text-xs font-bold text-white px-4 py-2.5 rounded-[24px] bg-ocean hover:bg-emerald transition-colors"
                      >
                        Lanjut ke Pembayaran <ArrowRight size={14} />
                      </Link>
                    )}
                    {booking.status === 'paid' && (
                      <button
                        onClick={() => handleDownload(booking)}
                        className="font-ui flex items-center justify-center gap-1.5 text-xs font-bold text-white px-4 py-2.5 rounded-[24px] bg-ocean hover:bg-emerald transition-colors"
                      >
                        <Download size={14} /> Unduh E-Tiket
                      </button>
                    )}
                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="font-ui flex items-center justify-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-[24px] border-2 border-[#D32F2F] text-[#D32F2F] hover:bg-[#FDECEA] transition-colors"
                      >
                        <X size={14} /> Batalkan
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
}