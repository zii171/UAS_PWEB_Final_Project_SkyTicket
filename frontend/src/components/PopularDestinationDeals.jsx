import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFlights } from '../api/flights';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const formatShortDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });

export default function PopularDestinationDeals() {
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getFlights({ isPopular: 'true' })
      .then((data) => {
        const byCountry = {};
        data.forEach((flight) => {
          if (!byCountry[flight.destinationCountry]) {
            byCountry[flight.destinationCountry] = {
              country: flight.destinationCountry,
              imageUrl: flight.imageUrl,
              flights: [],
            };
          }
          byCountry[flight.destinationCountry].flights.push(flight);
        });
        setGroups(Object.values(byCountry));
      })
      .catch(() => setGroups([]))
      .finally(() => setIsLoading(false));
  }, []);

  if (!isLoading && groups.length === 0) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 mb-24 w-full">
      <h2 className="font-ui text-2xl font-bold text-charcoal mb-1">Penawaran Penerbangan ke Destinasi Populer</h2>
      <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
        Jelajahi penawaran tiket pesawat terbaik ke destinasi favorit dunia
      </p>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 rounded-[12px] bg-off-white animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((group) => (
            <div key={group.country} className="border border-border-light rounded-[12px] overflow-hidden bg-white">
              <div className="relative h-32">
                <img
                  src={`${group.imageUrl}?auto=format&fit=crop&w=500&q=60`}
                  alt={group.country}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-4 font-ui text-lg font-bold text-white">{group.country}</span>
                <span className="absolute top-3 right-3 font-ui text-[11px] font-bold text-ocean bg-white px-3 py-1 rounded-[16px]">
                  Explore Flight
                </span>
              </div>
              <div className="p-4 flex flex-col gap-3">
                {group.flights.slice(0, 2).map((flight) => (
                  <Link
                    key={flight.id}
                    to={`/flights/${flight.id}`}
                    className="flex items-center justify-between gap-3 hover:bg-off-white -mx-2 px-2 py-1 rounded-[8px] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-ui text-xs font-semibold text-charcoal truncate">
                        {flight.originCity} ({flight.originCode}) &#8644; {flight.destinationCity} ({flight.destinationCode})
                      </p>
                      <p className="text-[11px] text-gray-pale">
                        {formatShortDate(flight.departureDate)}
                        {flight.returnDate ? ` - ${formatShortDate(flight.returnDate)}` : ''}
                      </p>
                    </div>
                    <p className="font-ui text-xs font-bold text-electric shrink-0">
                      Dari {formatRupiah(flight.price)}
                    </p>
                  </Link>
                ))}
                {group.flights.length > 2 && (
                  <Link
                    to={`/flights?destinationCountry=${encodeURIComponent(group.country)}`}
                    className="font-ui text-xs font-semibold text-electric hover:underline text-center pt-1"
                  >
                    See More Flight
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
