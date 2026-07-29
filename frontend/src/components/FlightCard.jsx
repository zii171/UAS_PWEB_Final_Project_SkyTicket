import { Link } from 'react-router-dom';
import { Plane, Calendar, Ban } from 'lucide-react';

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

const tripTypeLabel = {
  one_way: 'ONE-WAY',
  round_trip: 'ROUND TRIP',
};

export default function FlightCard({ flight }) {
  const soldOut = flight.availableSeats <= 0;
  const lowStock = !soldOut && flight.availableSeats <= 5;

  const CardWrapper = soldOut ? 'div' : Link;
  const wrapperProps = soldOut
    ? { 'aria-disabled': true }
    : { to: `/flights/${flight.id}` };

  return (
    <CardWrapper
      {...wrapperProps}
      className={`group block bg-white border rounded-[12px] overflow-hidden shadow-[0px_1px_3px_rgba(0,0,0,0.08)] transition-all ${
        soldOut
          ? 'border-border-light opacity-60 cursor-not-allowed grayscale'
          : 'border-border-light hover:shadow-[0px_4px_12px_rgba(0,0,0,0.12)] hover:border-gray-light'
      }`}
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={`${flight.imageUrl}?auto=format&fit=crop&w=600&q=60`}
          alt={flight.destinationCity}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-300 ${!soldOut && 'group-hover:scale-105'}`}
        />
        <span className="absolute top-3 left-3 bg-charcoal/85 text-white font-ui text-[10px] font-bold px-2.5 py-1 rounded-[4px] tracking-wide">
          {tripTypeLabel[flight.tripType]}
        </span>
        {soldOut && (
          <div className="absolute inset-0 bg-charcoal/50 flex items-center justify-center">
            <span className="flex items-center gap-1.5 bg-[#D32F2F] text-white font-ui text-xs font-bold px-3 py-1.5 rounded-[6px]">
              <Ban size={14} /> SOLD OUT
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1.5 text-xs text-gray-pale font-ui mb-1">
          <Plane size={13} /> {flight.airline}
        </div>
        <h3 className="font-ui font-bold text-charcoal text-[15px] mb-2 truncate">
          {flight.originCity} ({flight.originCode}) &rarr; {flight.destinationCity} ({flight.destinationCode})
        </h3>
        <p className="flex items-center gap-1 text-xs text-gray-pale mb-1">
          <Calendar size={12} /> {formatDate(flight.departureDate)} &middot; {flight.departureTime}
        </p>
        {lowStock && (
          <p className="text-[11px] font-ui font-semibold text-[#D32F2F] mb-2">
            Sisa {flight.availableSeats} kursi!
          </p>
        )}
        <div className="flex items-end justify-between mt-2">
          <div>
            <p className="text-[11px] text-gray-pale font-ui">mulai dari</p>
            <p className="font-ui font-extrabold text-ocean text-lg">{formatRupiah(flight.price)}</p>
          </div>
          <span className="font-ui text-xs font-semibold text-electric group-hover:underline">
            {soldOut ? 'Habis' : 'Pilih'}
          </span>
        </div>
      </div>
    </CardWrapper>
  );
}