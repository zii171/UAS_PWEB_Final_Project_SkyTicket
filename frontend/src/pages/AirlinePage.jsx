import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Plane, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FlightCard from '../components/FlightCard';
import { getFlights } from '../api/flights';
import { airlineNameFromSlug } from '../utils/slugify';

export default function AirlinePage() {
  const { slug } = useParams();
  const airlineName = airlineNameFromSlug(slug);
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!airlineName) return;
    setIsLoading(true);
    getFlights({ airline: airlineName })
      .then(setFlights)
      .catch(() => setError('Gagal memuat penerbangan maskapai ini.'))
      .finally(() => setIsLoading(false));
  }, [airlineName]);

  if (!airlineName) {
    return <Navigate to="/flights" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section
        className="relative overflow-hidden py-16 md:py-20"
        style={{ background: 'linear-gradient(135deg, #024590 0%, #05285D 100%)' }}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 text-center">
          <Link to="/flights" className="inline-flex items-center gap-1.5 text-cyan-light text-xs font-ui font-semibold mb-4 hover:underline">
            <ArrowLeft size={14} /> Kembali ke Pencarian
          </Link>
          <div className="w-16 h-16 mx-auto rounded-full bg-white/15 flex items-center justify-center mb-4">
            <Plane size={30} className="text-white" />
          </div>
          <h1 className="font-ui text-3xl md:text-4xl font-extrabold text-white mb-2">{airlineName}</h1>
          <p className="text-cyan-light/90 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
            {isLoading ? 'Memuat jadwal penerbangan...' : `${flights.length} penerbangan tersedia dari ${airlineName}`}
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-10 w-full flex-1">
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-[12px] bg-off-white animate-pulse" />
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center text-gray-pale font-ui">
            {error}
          </div>
        )}

        {!isLoading && !error && flights.length === 0 && (
          <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center font-ui">
            <p className="text-charcoal font-semibold mb-1">Belum ada jadwal tersedia</p>
            <p className="text-sm text-gray-pale">Coba cek maskapai lain atau ubah tanggal pencarian.</p>
          </div>
        )}

        {!isLoading && !error && flights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flights.map((flight) => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}