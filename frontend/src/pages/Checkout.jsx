import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  AlertCircle, User, Phone, Mail, Luggage, ShieldCheck, Tag,
  CreditCard, Wallet, Landmark, QrCode, Download, CheckCircle2, Clock3,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CountdownTimer from '../components/CountdownTimer';
import ProgressStepper from '../components/ProgressStepper';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';
import {
  getBookingById,
  checkoutBooking,
  previewPromoCode,
  payBooking,
  downloadETicket,
} from '../api/bookings';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const EXTRA_BAGGAGE_PRICE = 150000;
const MONEY_BACK_GUARANTEE_PRICE = 50000;

const emptyPassenger = () => ({
  name: '',
  idNumber: '',
  nationality: 'Indonesia',
  dateOfBirth: '',
  seatPreference: 'any',
});

const paymentMethods = [
  { value: 'bank_transfer', label: 'Transfer Bank', icon: Landmark },
  { value: 'e_wallet', label: 'E-Wallet', icon: Wallet },
  { value: 'virtual_account', label: 'Virtual Account', icon: QrCode },
  { value: 'credit_card', label: 'Kartu Kredit/Debit', icon: CreditCard },
];

const checkoutSteps = ['Data Penumpang', 'Pembayaran', 'Selesai'];

function getCurrentStep(mode, bookingStatus) {
  if (bookingStatus === 'paid') return 2;
  if (mode === 'review') return 1;
  return 0;
}

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast, showToast, clearToast } = useToast();

  const [booking, setBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mode, setMode] = useState('edit'); 

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [passengers, setPassengers] = useState([]);
  const [extraBaggage, setExtraBaggage] = useState(false);
  const [moneyBackGuarantee, setMoneyBackGuarantee] = useState(false);

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [isCheckingPromo, setIsCheckingPromo] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const fetchBooking = useCallback(() => {
    setIsLoading(true);
    getBookingById(id)
      .then((data) => {
        setBooking(data);
        if (data.passengers && data.passengers.length > 0) {
          setMode('review');
        }
      })
      .catch(() => showToast('Gagal memuat data booking.', 'error'))
      .finally(() => setIsLoading(false));
  }, [id]);

  useEffect(() => {
    fetchBooking();
  }, [fetchBooking]);

  useEffect(() => {
    if (booking) {
      const count = booking.adultCount + booking.childCount;
      setPassengers((prev) =>
        prev.length === count ? prev : Array.from({ length: count }, emptyPassenger),
      );
    }
  }, [booking]);

  const updatePassenger = (index, field, value) => {
    setPassengers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    );
  };

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setIsCheckingPromo(true);
    setPromoError('');
    try {
      const result = await previewPromoCode(id, promoInput.trim());
      setAppliedPromo(result);
      showToast(`Kode promo ${result.code} berhasil diterapkan!`);
    } catch (err) {
      setAppliedPromo(null);
      setPromoError(err.response?.data?.message || 'Kode promo tidak valid.');
    } finally {
      setIsCheckingPromo(false);
    }
  };

  const subtotal = booking ? Number(booking.subtotal) : 0;
  const taxAmount = booking ? Number(booking.taxAmount) : 0;
  const addOnsTotal =
    (extraBaggage ? EXTRA_BAGGAGE_PRICE : 0) + (moneyBackGuarantee ? MONEY_BACK_GUARANTEE_PRICE : 0);
  const discountAmount = appliedPromo?.discountAmount || 0;
  const totalPrice = subtotal + taxAmount + addOnsTotal - discountAmount;

  const handleSubmitCheckout = async (e) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);
    try {
      const updated = await checkoutBooking(id, {
        contactName,
        contactPhone,
        contactEmail,
        passengers,
        extraBaggage,
        moneyBackGuarantee,
        promoCode: appliedPromo?.code,
      });
      setBooking(updated);
      setMode('review');
      showToast('Data checkout tersimpan, silakan lanjutkan pembayaran.');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Gagal menyimpan data checkout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePay = async () => {
    setFormError('');
    setIsPaying(true);
    try {
      const updated = await payBooking(id, paymentMethod);
      setBooking(updated);
      showToast('Pembayaran berhasil! E-Tiket sudah bisa diunduh.');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Gagal memproses pembayaran.');
    } finally {
      setIsPaying(false);
    }
  };

  const handleDownloadETicket = async () => {
    try {
      const blob = await downloadETicket(id);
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

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4">
          <p className="font-ui text-charcoal">Booking tidak ditemukan.</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (booking.status === 'pending') {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4 py-20">
          <div className="max-w-md">
            <Clock3 size={40} className="mx-auto text-ocean mb-4" />
            <h1 className="font-ui text-xl font-bold text-charcoal mb-2">Menunggu Konfirmasi Admin</h1>
            <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
              Booking kode <strong>{booking.bookingCode}</strong> sedang menunggu konfirmasi admin.
              Halaman pembayaran akan terbuka otomatis setelah dikonfirmasi.
            </p>
            <Link to="/my-bookings" className="font-ui text-sm font-semibold text-electric hover:underline">
              &larr; Kembali ke Booking Saya
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (booking.status === 'expired' || booking.status === 'cancelled') {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4 py-20">
          <div className="max-w-md">
            <AlertCircle size={40} className="mx-auto text-[#D32F2F] mb-4" />
            <h1 className="font-ui text-xl font-bold text-charcoal mb-2">
              {booking.status === 'expired' ? 'Batas Waktu Pembayaran Habis' : 'Booking Dibatalkan'}
            </h1>
            <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
              Silakan lakukan pemesanan ulang untuk penerbangan ini.
            </p>
            <Link to="/flights" className="font-ui text-sm font-semibold text-electric hover:underline">
              &larr; Cari tiket lagi
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (booking.status === 'paid') {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-center px-4 py-20">
          <div className="max-w-md bg-white border border-border-light rounded-[12px] shadow-[0px_4px_16px_rgba(0,0,0,0.1)] p-8">
            <CheckCircle2 size={44} className="mx-auto text-green-success mb-4" />
            <h1 className="font-ui text-xl font-bold text-charcoal mb-2">Pembayaran Berhasil!</h1>
            <p className="text-sm text-gray-pale mb-1" style={{ fontFamily: 'var(--font-body)' }}>
              Kode Booking: <strong className="text-charcoal">{booking.bookingCode}</strong>
            </p>
            <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
              {booking.flight?.originCity} ({booking.flight?.originCode}) &rarr; {booking.flight?.destinationCity} ({booking.flight?.destinationCode})
            </p>
            <button
              onClick={handleDownloadETicket}
              className="font-ui w-full flex items-center justify-center gap-2 text-sm font-bold text-white px-6 py-3.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all mb-3"
            >
              <Download size={16} /> Unduh E-Tiket (PDF)
            </button>
            <Link to="/my-bookings" className="font-ui text-sm font-semibold text-electric hover:underline">
              Lihat semua booking saya
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="font-ui text-2xl font-bold text-charcoal mb-1">Checkout & Pembayaran</h1>
          <p className="text-sm text-gray-pale mb-4" style={{ fontFamily: 'var(--font-body)' }}>
            Kode Booking: <strong>{booking.bookingCode}</strong>
          </p>

          {booking.paymentDeadline && (
            <div className="mb-6">
              <CountdownTimer deadline={booking.paymentDeadline} onExpire={fetchBooking} />
            </div>
          )}

          {formError && (
            <div className="flex items-center gap-2 bg-[#FDECEA] border border-[#D32F2F] text-[#D32F2F] text-sm px-4 py-3 rounded-[8px] mb-4 font-ui">
              <AlertCircle size={16} className="shrink-0" /> {formError}
            </div>
          )}

          <ProgressStepper steps={checkoutSteps} currentStep={getCurrentStep(mode, booking.status)} />
          {mode === 'edit' && (
            <form onSubmit={handleSubmitCheckout} className="flex flex-col gap-6">
              {/* Data Kontak */}
              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <h2 className="font-ui font-bold text-charcoal mb-4">Data Kontak</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-3 py-2.5">
                    <User size={15} className="text-gray-pale shrink-0" />
                    <input required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Nama Lengkap" className="w-full outline-none text-sm font-ui" />
                  </div>
                  <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-3 py-2.5">
                    <Phone size={15} className="text-gray-pale shrink-0" />
                    <input required value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="Nomor HP" className="w-full outline-none text-sm font-ui" />
                  </div>
                  <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-3 py-2.5">
                    <Mail size={15} className="text-gray-pale shrink-0" />
                    <input required type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Email" className="w-full outline-none text-sm font-ui" />
                  </div>
                </div>
              </div>

              {/* Data Penumpang */}
              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <h2 className="font-ui font-bold text-charcoal mb-4">Data Penumpang</h2>
                <div className="flex flex-col gap-4">
                  {passengers.map((p, index) => (
                    <div key={index} className="border border-border-light rounded-[8px] p-4">
                      <p className="font-ui text-xs font-bold text-ocean mb-3">Penumpang {index + 1}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <input
                          required
                          value={p.name}
                          onChange={(e) => updatePassenger(index, 'name', e.target.value)}
                          placeholder="Nama Lengkap (sesuai KTP/Paspor)"
                          className="px-3 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui"
                        />
                        <input
                          required
                          value={p.idNumber}
                          onChange={(e) => updatePassenger(index, 'idNumber', e.target.value)}
                          placeholder="NIK/Paspor"
                          className="px-3 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          required
                          value={p.nationality}
                          onChange={(e) => updatePassenger(index, 'nationality', e.target.value)}
                          placeholder="Kewarganegaraan"
                          className="px-3 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui"
                        />
                        <input
                          required
                          type="date"
                          value={p.dateOfBirth}
                          onChange={(e) => updatePassenger(index, 'dateOfBirth', e.target.value)}
                          className="px-3 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui"
                        />
                        <select
                          value={p.seatPreference}
                          onChange={(e) => updatePassenger(index, 'seatPreference', e.target.value)}
                          className="px-3 py-2.5 border border-border-light rounded-[8px] outline-none text-sm font-ui"
                        >
                          <option value="window">Jendela</option>
                          <option value="aisle">Lorong</option>
                          <option value="any">Terserah</option>
                        </select>
                      </div>
                    </div>
                  ))}
                  {booking.infantCount > 0 && (
                    <p className="text-xs text-gray-pale font-ui italic">
                      {booking.infantCount} bayi (infant) ikut tanpa kursi terpisah, tidak perlu isi data terpisah.
                    </p>
                  )}
                </div>
              </div>

              {/* Add-ons */}
              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <h2 className="font-ui font-bold text-charcoal mb-4">Fitur Ekstra (Opsional)</h2>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center justify-between gap-3 border border-border-light rounded-[8px] px-4 py-3 cursor-pointer">
                    <span className="flex items-center gap-2 text-sm font-ui text-charcoal">
                      <Luggage size={16} className="text-ocean" /> Tambah Kuota Bagasi
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="text-xs text-gray-pale font-ui">{formatRupiah(EXTRA_BAGGAGE_PRICE)}</span>
                      <input type="checkbox" checked={extraBaggage} onChange={(e) => setExtraBaggage(e.target.checked)} className="w-4 h-4 accent-ocean" />
                    </span>
                  </label>
                  <label className="flex items-center justify-between gap-3 border border-border-light rounded-[8px] px-4 py-3 cursor-pointer">
                    <span className="flex items-center gap-2 text-sm font-ui text-charcoal">
                      <ShieldCheck size={16} className="text-ocean" /> Garansi 100% Uang Kembali
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="text-xs text-gray-pale font-ui">{formatRupiah(MONEY_BACK_GUARANTEE_PRICE)}</span>
                      <input type="checkbox" checked={moneyBackGuarantee} onChange={(e) => setMoneyBackGuarantee(e.target.checked)} className="w-4 h-4 accent-ocean" />
                    </span>
                  </label>
                </div>
              </div>

              {/* Promo Code */}
              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <h2 className="font-ui font-bold text-charcoal mb-4">Kode Promo</h2>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 border border-border-light rounded-[8px] px-3 py-2.5">
                    <Tag size={15} className="text-gray-pale shrink-0" />
                    <input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder="Masukkan kode promo"
                      className="w-full outline-none text-sm font-ui uppercase"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={isCheckingPromo}
                    className="font-ui text-sm font-semibold px-5 py-2.5 rounded-[8px] border-2 border-ocean text-ocean hover:bg-cyan-light transition-colors disabled:opacity-50"
                  >
                    {isCheckingPromo ? 'Mengecek...' : 'Terapkan'}
                  </button>
                </div>
                {promoError && <p className="text-xs text-[#D32F2F] font-ui mt-2">{promoError}</p>}
                {appliedPromo && (
                  <p className="text-xs text-green-success font-ui mt-2">
                    Kode {appliedPromo.code} diterapkan — hemat {formatRupiah(appliedPromo.discountAmount)}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-ui text-sm font-bold text-white px-6 py-3.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all disabled:bg-gray-light"
              >
                {isSubmitting ? 'Menyimpan...' : 'Simpan & Lanjut ke Pembayaran'}
              </button>
            </form>
          )}

          {mode === 'review' && (
            <div className="flex flex-col gap-6">
              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-ui font-bold text-charcoal">Ringkasan Data</h2>
                  <button
                    type="button"
                    onClick={() => setMode('edit')}
                    className="font-ui text-xs font-semibold text-electric hover:underline"
                  >
                    Ubah Data
                  </button>
                </div>
                <p className="text-sm font-ui text-charcoal mb-1">{booking.contactName} &middot; {booking.contactPhone}</p>
                <p className="text-sm text-gray-pale mb-3">{booking.contactEmail}</p>
                <div className="flex flex-col gap-1">
                  {(booking.passengers || []).map((p, i) => (
                    <p key={i} className="text-xs text-gray-pale font-ui">
                      {i + 1}. {p.name} — {p.idNumber} ({p.nationality})
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-border-light rounded-[12px] p-5">
                <h2 className="font-ui font-bold text-charcoal mb-4">Metode Pembayaran</h2>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.map((pm) => (
                    <label
                      key={pm.value}
                      className={`flex items-center gap-2 border rounded-[8px] px-4 py-3 cursor-pointer transition-colors ${
                        paymentMethod === pm.value ? 'border-ocean bg-cyan-light' : 'border-border-light'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.value}
                        checked={paymentMethod === pm.value}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-ocean"
                      />
                      <pm.icon size={16} className="text-ocean" />
                      <span className="text-sm font-ui text-charcoal">{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={isPaying}
                className="font-ui text-sm font-bold text-white px-6 py-3.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all disabled:bg-gray-light"
              >
                {isPaying ? 'Memproses Pembayaran...' : `Bayar Sekarang - ${formatRupiah(booking.totalPrice)}`}
              </button>
            </div>
          )}
        </div>

        {/* Sticky Order Summary */}
        <aside>
          <div className="bg-white border border-border-light rounded-[12px] shadow-[0px_4px_16px_rgba(0,0,0,0.1)] p-6 sticky top-24">
            <h2 className="font-ui font-bold text-charcoal mb-4">Ringkasan Pesanan</h2>
            <p className="font-ui font-semibold text-sm text-charcoal mb-1">
              {booking.flight?.airline} &middot; {booking.flight?.flightNumber}
            </p>
            <p className="text-xs text-gray-pale mb-4">
              {booking.flight?.originCity} ({booking.flight?.originCode}) &rarr; {booking.flight?.destinationCity} ({booking.flight?.destinationCode})
              <br />
              {booking.flight?.departureDate} &middot; {booking.flight?.departureTime}
            </p>

            <div className="flex flex-col gap-2 text-sm font-ui border-t border-border-light pt-4">
              <div className="flex justify-between text-gray-pale">
                <span>Subtotal Tiket</span>
                <span>{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-pale">
                <span>Pajak & Biaya Layanan</span>
                <span>{formatRupiah(taxAmount)}</span>
              </div>
              {addOnsTotal > 0 && (
                <div className="flex justify-between text-gray-pale">
                  <span>Fitur Ekstra</span>
                  <span>{formatRupiah(addOnsTotal)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-success">
                  <span>Diskon</span>
                  <span>- {formatRupiah(discountAmount)}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center border-t border-border-light mt-3 pt-3">
              <span className="font-ui font-bold text-charcoal">Total</span>
              <span className="font-ui font-extrabold text-ocean text-xl">{formatRupiah(totalPrice)}</span>
            </div>
          </div>
        </aside>
      </section>

      <Footer />
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
}