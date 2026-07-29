import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Plane, CalendarCheck, LayoutGrid } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import FlightForm from '../components/FlightForm';
import { useToast } from '../hooks/useToast';
import {
  getFlights,
  createFlight,
  updateFlight,
  deleteFlight,
} from '../api/flights';
import { getBookings, confirmBooking } from '../api/bookings';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const bookingStatusStyle = {
  pending: 'bg-cyan-light text-ocean border-sky',
  confirmed: 'bg-[#FFF4E5] text-[#B26A00] border-[#FFB020]',
  paid: 'bg-[#E8F5E9] text-green-success border-green-success',
  expired: 'bg-off-white text-gray-pale border-border-light',
  cancelled: 'bg-off-white text-gray-pale border-border-light',
};

const bookingStatusLabel = {
  pending: 'Menunggu Konfirmasi',
  confirmed: 'Bisa Dibayar',
  paid: 'Sudah Dibayar',
  expired: 'Kedaluwarsa',
  cancelled: 'Dibatalkan',
};

const tabs = [
  { key: 'flights', label: 'Penerbangan', icon: LayoutGrid },
  { key: 'bookings', label: 'Booking', icon: CalendarCheck },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('flights');
  const { toast, showToast, clearToast } = useToast();

  const [flights, setFlights] = useState([]);
  const [isLoadingFlights, setIsLoadingFlights] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFlight, setEditingFlight] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [isLoadingBookings, setIsLoadingBookings] = useState(true);

  const fetchFlights = () => {
    setIsLoadingFlights(true);
    getFlights()
      .then(setFlights)
      .catch(() => showToast('Gagal memuat penerbangan.', 'error'))
      .finally(() => setIsLoadingFlights(false));
  };

  const fetchBookings = () => {
    setIsLoadingBookings(true);
    getBookings()
      .then(setBookings)
      .catch(() => showToast('Gagal memuat booking.', 'error'))
      .finally(() => setIsLoadingBookings(false));
  };

  useEffect(() => {
    fetchFlights();
    fetchBookings();
  }, []);

  const openCreateModal = () => {
    setEditingFlight(null);
    setIsModalOpen(true);
  };

  const openEditModal = (flight) => {
    setEditingFlight(flight);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingFlight) {
        await updateFlight(editingFlight.id, formData);
        showToast('Penerbangan berhasil diperbarui.');
      } else {
        await createFlight(formData);
        showToast('Penerbangan berhasil ditambahkan.');
      }
      setIsModalOpen(false);
      fetchFlights();
    } catch (err) {
      showToast(err.response?.data?.message || 'Gagal menyimpan penerbangan.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus penerbangan ini? Tindakan tidak bisa dibatalkan.')) return;
    try {
      await deleteFlight(id);
      showToast('Penerbangan berhasil dihapus.');
      fetchFlights();
    } catch {
      showToast('Gagal menghapus penerbangan.', 'error');
    }
  };

  const handleConfirmBooking = async (id) => {
    try {
      await confirmBooking(id);
      showToast('Booking berhasil dikonfirmasi. Pengguna sudah bisa lanjut ke pembayaran.');
      fetchBookings();
    } catch (err) {
      showToast(err.response?.data?.message || 'Gagal mengkonfirmasi booking.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-10 w-full flex-1">
        <h1 className="font-ui text-2xl font-bold text-charcoal mb-1">Dashboard Admin</h1>
        <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
          Kelola data penerbangan dan booking pengguna
        </p>

        <div className="flex gap-1 border-b border-border-light mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`font-ui flex items-center gap-1.5 text-sm px-4 py-3 border-b-[3px] transition-colors ${
                activeTab === tab.key
                  ? 'text-ocean border-ocean font-semibold'
                  : 'text-gray-mid border-transparent hover:bg-off-white'
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'flights' && (
          <div>
            <div className="flex justify-end mb-4">
              <button
                onClick={openCreateModal}
                className="font-ui flex items-center gap-1.5 text-sm font-bold text-white px-5 py-2.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all"
              >
                <Plus size={17} /> Tambah Penerbangan
              </button>
            </div>

            {isLoadingFlights ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-[12px] bg-off-white animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {flights.map((flight) => (
                  <div
                    key={flight.id}
                    className="bg-white border border-border-light rounded-[12px] p-4 flex items-center gap-4 shadow-[0px_1px_3px_rgba(0,0,0,0.08)]"
                  >
                    <img
                      src={`${flight.imageUrl}?auto=format&fit=crop&w=150&q=60`}
                      alt={flight.destinationCity}
                      className="w-20 h-20 object-cover rounded-[8px] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-ui font-bold text-charcoal truncate">
                        {flight.originCity} ({flight.originCode}) &rarr; {flight.destinationCity} ({flight.destinationCode})
                      </h3>
                      <p className="flex items-center gap-1 text-xs text-gray-pale mb-1">
                        <Plane size={12} /> {flight.airline} &middot; {flight.flightNumber}
                      </p>
                      <div className="flex items-center gap-3 text-xs font-ui">
                        <span className="text-gray-pale">{flight.departureDate}</span>
                        <span className="font-bold text-ocean">{formatRupiah(flight.price)}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        onClick={() => openEditModal(flight)}
                        className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-border-light text-ocean hover:bg-cyan-light transition-colors"
                        aria-label="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(flight.id)}
                        className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-border-light text-[#D32F2F] hover:bg-[#FDECEA] transition-colors"
                        aria-label="Hapus"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="overflow-x-auto">
            {isLoadingBookings ? (
              <div className="flex flex-col gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-16 rounded-[12px] bg-off-white animate-pulse" />
                ))}
              </div>
            ) : bookings.length === 0 ? (
              <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center font-ui text-gray-pale">
                Belum ada booking dari pengguna.
              </div>
            ) : (
              <table className="w-full text-sm border border-border-light rounded-[12px] overflow-hidden">
                <thead className="bg-off-white font-ui text-xs uppercase text-gray-mid">
                  <tr>
                    <th className="text-left px-4 py-3">Pengguna</th>
                    <th className="text-left px-4 py-3">Kode</th>
                    <th className="text-left px-4 py-3">Rute</th>
                    <th className="text-left px-4 py-3">Tanggal</th>
                    <th className="text-left px-4 py-3">Total</th>
                    <th className="text-left px-4 py-3">Status</th>
                    <th className="text-left px-4 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light bg-white">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-3">
                        <p className="font-ui font-semibold text-charcoal">{b.user?.name}</p>
                        <p className="text-xs text-gray-pale">{b.user?.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs font-ui text-charcoal">{b.bookingCode}</td>
                      <td className="px-4 py-3 font-ui text-charcoal">
                        {b.flight?.originCode} &rarr; {b.flight?.destinationCode}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-pale font-ui">{b.flight?.departureDate}</td>
                      <td className="px-4 py-3 font-ui font-semibold text-ocean">{formatRupiah(b.totalPrice)}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`font-ui text-xs font-bold px-2.5 py-1 rounded-[16px] border ${bookingStatusStyle[b.status]}`}
                        >
                          {bookingStatusLabel[b.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {b.status === 'pending' ? (
                          <button
                            onClick={() => handleConfirmBooking(b.id)}
                            className="font-ui text-xs font-bold text-white px-3 py-1.5 rounded-[16px] bg-ocean hover:bg-emerald transition-colors"
                          >
                            Konfirmasi
                          </button>
                        ) : (
                          <span className="text-xs text-gray-pale font-ui">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingFlight ? 'Edit Penerbangan' : 'Tambah Penerbangan Baru'}
      >
        <FlightForm
          initialData={editingFlight}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      <Footer />
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
}