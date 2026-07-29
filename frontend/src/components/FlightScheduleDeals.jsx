import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getFlights } from '../api/flights';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

const tabs = [
  { key: 'all', label: 'Round Trip' },
  { key: 'domestic', label: 'Domestic' },
  { key: 'international', label: 'International' },
];

export default function FlightScheduleDeals() {
  const [activeTab, setActiveTab] = useState('domestic');
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const query = {};
    if (activeTab === 'domestic') query.isDomestic = 'true';
    if (activeTab === 'international') query.isDomestic = 'false';
    getFlights(query)
      .then((data) => setFlights(data.slice(0, 8)))
      .catch(() => setFlights([]))
      .finally(() => setIsLoading(false));
  }, [activeTab]);

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 mb-24 w-full">
      <h2 className="font-ui text-2xl font-bold text-charcoal mb-4">Jadwal Penerbangan &amp; Penawaran Spesial</h2>

      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`font-ui text-xs font-bold px-4 py-2 rounded-[16px] transition-colors ${
              activeTab === tab.key
                ? 'bg-cyan-light text-ocean border border-sky'
                : 'bg-off-white text-gray-mid border border-transparent hover:bg-border-light/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-20 rounded-[12px] bg-off-white animate-pulse" />
          ))}
        </div>
      )}

      {!isLoading && flights.length === 0 && (
        <div className="bg-off-white border border-border-light rounded-[12px] p-8 text-center text-gray-pale font-ui text-sm">
          Belum ada jadwal penerbangan untuk kategori ini.
        </div>
      )}

      {!isLoading && flights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {flights.map((flight) => (
            <Link
              key={flight.id}
              to={`/flights/${flight.id}`}
              className="flex items-center justify-between gap-4 bg-white border border-border-light rounded-[12px] p-4 hover:shadow-[0px_4px_12px_rgba(0,0,0,0.1)] hover:border-gray-light transition-all"
            >
              <div className="min-w-0">
                <p className="font-ui text-xs text-gray-pale mb-0.5">{flight.airline}</p>
                <p className="font-ui font-bold text-sm text-charcoal truncate">
                  {flight.originCity} ({flight.originCode}) &#8644; {flight.destinationCity} ({flight.destinationCode})
                </p>
                <p className="text-xs text-gray-pale mt-0.5">{formatDate(flight.departureDate)}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="text-right">
                  <p className="font-ui font-bold text-electric text-base">{formatRupiah(flight.price)}</p>
                  <p className="text-[11px] text-gray-pale font-ui">
                    {flight.tripType === 'round_trip' ? 'Round Trip' : 'One-way'}
                  </p>
                </div>
                <ChevronRight size={18} className="text-gray-pale" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
