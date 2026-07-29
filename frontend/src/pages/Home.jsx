import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Sparkles, ShieldCheck, Wallet, Quote } from 'lucide-react';
import heroImage from '../assets/hero.png';
import PartnerAirlines from '../components/PartnerAirlines';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FlightSearchForm from '../components/FlightSearchForm';
import FlightCard from '../components/FlightCard';
import FlightScheduleDeals from '../components/FlightScheduleDeals';
import PopularDestinationDeals from '../components/PopularDestinationDeals';
import { getFlights } from '../api/flights';

const testimonials = [
  {
    name: 'Rizky',
    location: 'Dompu',
    message:
      'Cari tiket pesawatnya gampang banget dan pilihan rutenya lengkap. Booking ke Bali jadi tanpa ribet!',
  },
  {
    name: 'Fajri',
    location: 'Wonosobo',
    message:
      'Harga tiket yang ditampilkan transparan, gak ada biaya tersembunyi. Bakal pake lagi buat perjalanan berikutnya.',
  },
  {
    name: 'Fauzi',
    location: 'Palangka Raya',
    message:
      'Tampilannya bersih dan gampang dipakai bahkan buat yang baru pertama kali booking tiket online.',
  },
];

const perks = [
  { icon: ShieldCheck, title: 'Booking Terjamin', desc: 'Konfirmasi instan dan data aman tersimpan.' },
  { icon: Wallet, title: 'Harga Transparan', desc: 'Tanpa biaya tersembunyi, harga sudah final.' },
  { icon: Sparkles, title: 'Rute Terlengkap', desc: 'Domestik & internasional dari berbagai maskapai.' },
];

export default function Home() {
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    getFlights()
      .then((data) => {
        if (isMounted) setFlights(data.slice(0, 8));
      })
      .catch(() => {
        if (isMounted) setError('Gagal memuat penerbangan. Pastikan backend berjalan.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Langit dan pesawat terbang"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(2,69,144,0.4) 0%, rgba(5,40,93,0.6) 100%)' }}
        />
        <div className="relative max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-center text-center">
          <span className="font-ui inline-flex items-center gap-1.5 bg-green-bright text-charcoal text-xs font-bold px-3 py-1.5 rounded-[20px] mb-5">
            <Sparkles size={14} /> Promo tiket spesial minggu ini
          </span>
          <h1 className="font-ui text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl mb-4">
            Temukan Tiket Pesawat Termurah, Mulai dari Sini
          </h1>
          <p className="text-cyan-light/90 text-base max-w-xl mb-10" style={{ fontFamily: 'var(--font-body)' }}>
            Bandingkan dan pesan tiket penerbangan domestik & internasional dengan harga terbaik.
          </p>
          <FlightSearchForm />
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 -mt-12 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
        {perks.map((perk) => (
          <div key={perk.title} className="bg-white rounded-[12px] p-6 shadow-[0px_4px_16px_rgba(0,0,0,0.12)] flex items-start gap-4">
            <div className="w-11 h-11 rounded-[8px] bg-cyan-light flex items-center justify-center shrink-0">
              <perk.icon size={22} className="text-ocean" />
            </div>
            <div>
              <h3 className="font-ui font-bold text-charcoal text-base mb-1">{perk.title}</h3>
              <p className="text-sm text-gray-pale" style={{ fontFamily: 'var(--font-body)' }}>{perk.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Top Flight Picks */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 mb-24 w-full">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-ui text-2xl font-bold text-charcoal mb-1">Rekomendasi Tiket Pesawat</h2>
            <p className="text-sm text-gray-pale" style={{ fontFamily: 'var(--font-body)' }}>
              Pilihan rute favorit para traveler minggu ini
            </p>
          </div>
          <Link to="/flights" className="font-ui text-sm font-semibold text-electric hover:underline hidden sm:block">
            Lihat semua &rarr;
          </Link>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-64 rounded-[12px] bg-off-white animate-pulse" />
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div className="bg-off-white border border-border-light rounded-[12px] p-8 text-center text-gray-pale font-ui">
            {error}
          </div>
        )}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flights.map((flight) => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        )}

        <Link to="/flights" className="font-ui text-sm font-semibold text-electric hover:underline block sm:hidden mt-6 text-center">
          Lihat semua &rarr;
        </Link>
      </section>
      
      <PartnerAirlines />
      <FlightScheduleDeals />
      <PopularDestinationDeals />

      {/* Testimonials */}
      <section id="testimoni" className="bg-off-white py-20 mb-0 w-full">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="font-ui text-2xl font-bold text-charcoal mb-1">Apa Kata Mereka</h2>
            <p className="text-sm text-gray-pale" style={{ fontFamily: 'var(--font-body)' }}>
              Pengalaman nyata dari pengguna skyticket
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-[12px] p-6 border border-border-light shadow-[0px_1px_3px_rgba(0,0,0,0.08)]">
                <Quote size={22} className="text-sky mb-3" />
                <p className="text-sm text-charcoal mb-4 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  "{t.message}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-ui font-bold text-sm text-charcoal">{t.name}</p>
                    <p className="text-xs text-gray-pale">{t.location}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} className="fill-green-bright text-green-bright" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
