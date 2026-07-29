import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, PlaneTakeoff, PlaneLanding, Calendar, Users, ArrowLeftRight, AlertCircle } from 'lucide-react';
import { todayISO, maxBookingDateISO, validateDepartureDate } from '../utils/dateValidation';

const tripTypes = [
  { key: 'one_way', label: 'One-way' },
  { key: 'round_trip', label: 'Round-trip' },
];

export default function FlightSearchForm() {
  const [tripType, setTripType] = useState('round_trip');
  const [originCity, setOriginCity] = useState('Jakarta');
  const [destinationCity, setDestinationCity] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [passengers, setPassengers] = useState(1);
  const navigate = useNavigate();

  const swapCities = () => {
    setOriginCity(destinationCity);
    setDestinationCity(originCity);
  };

  const handleDateChange = (value) => {
    setDepartureDate(value);
    const result = validateDepartureDate(value);
    setDateError(result.valid ? '' : result.message);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const result = validateDepartureDate(departureDate);
    if (!result.valid) {
      setDateError(result.message);
      return;
    }
    const params = new URLSearchParams();
    if (originCity) params.set('originCity', originCity);
    if (destinationCity) params.set('destinationCity', destinationCity);
    if (departureDate) params.set('departureDate', departureDate);
    params.set('tripType', tripType);
    navigate(`/flights?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white rounded-[12px] shadow-[0px_4px_16px_rgba(0,0,0,0.12)] p-4 sm:p-5 max-w-4xl w-full"
    >
      <div className="flex gap-2 mb-4">
        {tripTypes.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTripType(t.key)}
            className={`font-ui text-xs font-bold px-4 py-1.5 rounded-[16px] transition-colors ${
              tripType === t.key
                ? 'bg-cyan-light text-ocean border border-sky'
                : 'bg-off-white text-gray-mid border border-transparent hover:bg-border-light/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
          <div className="flex items-center gap-2 px-4 py-3 rounded-[8px] border border-border-light focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
            <PlaneTakeoff size={17} className="text-gray-pale shrink-0" />
            <input
              type="text"
              value={originCity}
              onChange={(e) => setOriginCity(e.target.value)}
              placeholder="Dari kota mana?"
              className="w-full outline-none text-sm font-ui text-charcoal placeholder:text-gray-pale"
            />
          </div>

          <button
            type="button"
            onClick={swapCities}
            aria-label="Tukar kota"
            className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-ocean text-white shadow-[0px_2px_6px_rgba(0,0,0,0.2)] hover:bg-emerald transition-colors"
          >
            <ArrowLeftRight size={14} />
          </button>

          <div className="flex items-center gap-2 px-4 py-3 rounded-[8px] border border-border-light focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
            <PlaneLanding size={17} className="text-gray-pale shrink-0" />
            <input
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="Mau ke mana?"
              className="w-full outline-none text-sm font-ui text-charcoal placeholder:text-gray-pale"
            />
          </div>
        </div>

        <div className="flex flex-col md:w-52 shrink-0">
          <div
            className={`flex items-center gap-2 px-4 py-3 rounded-[8px] border transition-all ${
              dateError ? 'border-[#D32F2F]' : 'border-border-light focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)]'
            }`}
          >
            <Calendar size={17} className="text-gray-pale shrink-0" />
            <input
              type="date"
              value={departureDate}
              min={todayISO()}
              max={maxBookingDateISO()}
              onChange={(e) => handleDateChange(e.target.value)}
              className="w-full outline-none text-sm font-ui text-charcoal"
            />
          </div>
          {dateError && (
            <p className="flex items-center gap-1 text-[11px] text-[#D32F2F] font-ui mt-1">
              <AlertCircle size={12} /> {dateError}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 px-4 py-3 rounded-[8px] border border-border-light md:w-40">
          <Users size={17} className="text-gray-pale shrink-0" />
          <input
            type="number"
            min={1}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full outline-none text-sm font-ui text-charcoal"
          />
        </div>

        <button
          type="submit"
          disabled={!!dateError}
          className="font-ui flex items-center justify-center gap-2 text-sm font-bold text-white px-6 py-3 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald hover:shadow-[0px_4px_12px_rgba(2,69,144,0.32)] transition-all shrink-0 disabled:bg-gray-light disabled:shadow-none"
        >
          <Search size={17} /> Cari Tiket
        </button>
      </div>
    </form>
  );
}