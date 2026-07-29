import { useEffect, useState, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, PlaneTakeoff, PlaneLanding, Calendar, ArrowDownWideNarrow, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FlightCard from '../components/FlightCard';
import FilterSidebar, { defaultFilters, getTimeSlot } from '../components/FilterSidebar';
import { getFlights } from '../api/flights';
import { todayISO, maxBookingDateISO, validateDepartureDate } from '../utils/dateValidation';

const tripTypes = [
  { key: '', label: 'Semua' },
  { key: 'one_way', label: 'One-way' },
  { key: 'round_trip', label: 'Round-trip' },
];

const sortOptions = [
  { value: 'departure_asc', label: 'Tanggal Keberangkatan' },
  { value: 'price_asc', label: 'Harga Termurah' },
  { value: 'price_desc', label: 'Harga Termahal' },
  { value: 'duration_asc', label: 'Durasi Tersingkat' },
];

export default function Flights() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [flights, setFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateError, setDateError] = useState('');
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState('price_asc');

  const originCity = searchParams.get('originCity') || '';
  const destinationCity = searchParams.get('destinationCity') || '';
  const departureDate = searchParams.get('departureDate') || '';
  const tripType = searchParams.get('tripType') || '';
  const destinationCountry = searchParams.get('destinationCountry') || '';

  const fetchData = useCallback(() => {
    const dateCheck = validateDepartureDate(departureDate);
    if (!dateCheck.valid) {
      setDateError(dateCheck.message);
      setFlights([]);
      setIsLoading(false);
      return;
    }
    setDateError('');
    setIsLoading(true);
    setError('');
    const query = {};
    if (originCity) query.originCity = originCity;
    if (destinationCity) query.destinationCity = destinationCity;
    if (departureDate) query.departureDate = departureDate;
    if (tripType) query.tripType = tripType;
    if (destinationCountry) query.destinationCountry = destinationCountry;

    getFlights(query)
      .then(setFlights)
      .catch(() => setError('Gagal memuat penerbangan. Pastikan backend berjalan.'))
      .finally(() => setIsLoading(false));
  }, [originCity, destinationCity, departureDate, tripType, destinationCountry]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const airlineOptions = useMemo(
    () => [...new Set(flights.map((f) => f.airline))].sort(),
    [flights],
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  const visibleFlights = useMemo(() => {
    let result = flights.filter((f) => {
      if (filters.airlines.length > 0 && !filters.airlines.includes(f.airline)) return false;
      if (filters.direct === 'direct' && !f.isDirect) return false;
      if (filters.direct === 'transit' && f.isDirect) return false;
      if (filters.timeSlots.length > 0 && !filters.timeSlots.includes(getTimeSlot(f.departureTime))) return false;
      if (filters.minPrice && Number(f.price) < Number(filters.minPrice)) return false;
      if (filters.maxPrice && Number(f.price) > Number(filters.maxPrice)) return false;
      if (filters.maxDuration && (f.durationMinutes ?? 0) > Number(filters.maxDuration)) return false;
      if (filters.refundableOnly && !f.refundable) return false;
      if (filters.minBaggage && (f.baggageKg ?? 0) < Number(filters.minBaggage)) return false;
      if (filters.hideSoldOut && f.availableSeats <= 0) return false;
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price_asc':
          return Number(a.price) - Number(b.price);
        case 'price_desc':
          return Number(b.price) - Number(a.price);
        case 'duration_asc':
          return (a.durationMinutes ?? Infinity) - (b.durationMinutes ?? Infinity);
        default:
          return new Date(`${a.departureDate}T${a.departureTime}`) - new Date(`${b.departureDate}T${b.departureTime}`);
      }
    });

    return result;
  }, [flights, filters, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-off-white py-10">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6">
          <h1 className="font-ui text-2xl md:text-3xl font-bold text-charcoal mb-1">Cari Tiket Pesawat</h1>
          <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
            {visibleFlights.length} penerbangan tersedia untuk kamu
          </p>

          <div className="bg-white rounded-[12px] border border-border-light p-4 flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-border-light">
              <PlaneTakeoff size={17} className="text-gray-pale shrink-0" />
              <input
                type="text"
                defaultValue={originCity}
                onKeyDown={(e) => e.key === 'Enter' && updateParam('originCity', e.target.value)}
                onBlur={(e) => updateParam('originCity', e.target.value)}
                placeholder="Dari kota mana?"
                className="w-full outline-none text-sm font-ui text-charcoal"
              />
            </div>

            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-border-light">
              <PlaneLanding size={17} className="text-gray-pale shrink-0" />
              <input
                type="text"
                defaultValue={destinationCity}
                onKeyDown={(e) => e.key === 'Enter' && updateParam('destinationCity', e.target.value)}
                onBlur={(e) => updateParam('destinationCity', e.target.value)}
                placeholder="Cari kota atau negara tujuan..."
                className="w-full outline-none text-sm font-ui text-charcoal"
              />
            </div>

            <div className="flex flex-col md:w-48">
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-[8px] border ${dateError ? 'border-[#D32F2F]' : 'border-border-light'}`}>
                <Calendar size={17} className="text-gray-pale shrink-0" />
                <input
                  type="date"
                  value={departureDate}
                  min={todayISO()}
                  max={maxBookingDateISO()}
                  onChange={(e) => updateParam('departureDate', e.target.value)}
                  className="w-full outline-none text-sm font-ui text-charcoal"
                />
              </div>
              {dateError && (
                <p className="flex items-center gap-1 text-[11px] text-[#D32F2F] font-ui mt-1">
                  <AlertCircle size={12} /> {dateError}
                </p>
              )}
            </div>

            <select
              value={tripType}
              onChange={(e) => updateParam('tripType', e.target.value)}
              className="px-4 py-2.5 rounded-[8px] border border-border-light text-sm font-ui text-charcoal outline-none md:w-44"
            >
              {tripTypes.map((t) => (
                <option key={t.key} value={t.key}>{t.label}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-10 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <FilterSidebar
            filters={filters}
            onChange={handleFilterChange}
            onReset={resetFilters}
            airlineOptions={airlineOptions}
          />

          <div>
            <div className="flex items-center justify-end mb-4">
              <div className="flex items-center gap-2">
                <ArrowDownWideNarrow size={15} className="text-gray-pale" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-[8px] border border-border-light text-sm font-ui text-charcoal outline-none"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>Urutkan: {opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-64 rounded-[12px] bg-off-white animate-pulse" />
                ))}
              </div>
            )}

            {error && !isLoading && (
              <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center text-gray-pale font-ui">
                {error}
              </div>
            )}

            {!isLoading && !error && visibleFlights.length === 0 && (
              <div className="bg-off-white border border-border-light rounded-[12px] p-10 text-center font-ui">
                <SlidersHorizontal size={28} className="mx-auto text-gray-pale mb-3" />
                <p className="text-charcoal font-semibold mb-1">Tidak ada penerbangan ditemukan</p>
                <p className="text-sm text-gray-pale">Coba ubah kota, tanggal, atau kendurkan filter di sidebar.</p>
              </div>
            )}

            {!isLoading && !error && visibleFlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {visibleFlights.map((flight) => (
                  <FlightCard key={flight.id} flight={flight} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}