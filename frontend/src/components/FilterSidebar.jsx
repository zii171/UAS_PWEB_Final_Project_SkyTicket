import { SlidersHorizontal, RotateCcw } from 'lucide-react';

export const TIME_SLOTS = [
  { key: 'pagi', label: 'Pagi (00.00–11.59)' },
  { key: 'siang', label: 'Siang (12.00–14.59)' },
  { key: 'sore', label: 'Sore (15.00–18.59)' },
  { key: 'malam', label: 'Malam (19.00–23.59)' },
];

export function getTimeSlot(departureTime) {
  if (!departureTime) return null;
  const hour = Number(departureTime.split(':')[0]);
  if (hour < 12) return 'pagi';
  if (hour < 15) return 'siang';
  if (hour < 19) return 'sore';
  return 'malam';
}

export const defaultFilters = {
  airlines: [],
  direct: '',
  timeSlots: [],
  minPrice: '',
  maxPrice: '',
  maxDuration: '', 
  refundableOnly: false,
  minBaggage: '',
  hideSoldOut: false,
};

const durationOptions = [
  { value: '', label: 'Semua durasi' },
  { value: '120', label: 'Maks 2 jam' },
  { value: '240', label: 'Maks 4 jam' },
  { value: '480', label: 'Maks 8 jam' },
];

const baggageOptions = [
  { value: '', label: 'Semua' },
  { value: '15', label: 'Min. 15 kg' },
  { value: '20', label: 'Min. 20 kg' },
  { value: '25', label: 'Min. 25 kg' },
];

export default function FilterSidebar({ filters, onChange, onReset, airlineOptions = [] }) {
  const toggleArrayValue = (key, value) => {
    const current = filters[key];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    onChange(key, next);
  };

  return (
    <aside className="bg-white border border-border-light rounded-[12px] p-5 h-fit sticky top-24 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="font-ui font-bold text-charcoal flex items-center gap-2 text-sm">
          <SlidersHorizontal size={16} className="text-ocean" /> Filter
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-ui font-semibold text-electric hover:underline"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      {/* Maskapai */}
      {airlineOptions.length > 0 && (
        <div>
          <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Maskapai</p>
          <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
            {airlineOptions.map((airline) => (
              <label key={airline} className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => toggleArrayValue('airlines', airline)}
                  className="accent-ocean"
                />
                {airline}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Direct / Transit */}
      <div>
        <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Rute</p>
        <div className="flex flex-col gap-2">
          {[
            { value: '', label: 'Semua' },
            { value: 'direct', label: 'Langsung (Direct)' },
            { value: 'transit', label: 'Transit' },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
              <input
                type="radio"
                name="directFilter"
                checked={filters.direct === opt.value}
                onChange={() => onChange('direct', opt.value)}
                className="accent-ocean"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Waktu keberangkatan */}
      <div>
        <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Waktu Keberangkatan</p>
        <div className="flex flex-col gap-2">
          {TIME_SLOTS.map((slot) => (
            <label key={slot.key} className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={filters.timeSlots.includes(slot.key)}
                onChange={() => toggleArrayValue('timeSlots', slot.key)}
                className="accent-ocean"
              />
              {slot.label}
            </label>
          ))}
        </div>
      </div>

      {/* Harga */}
      <div>
        <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Rentang Harga</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onChange('minPrice', e.target.value)}
            className="w-full px-3 py-2 rounded-[8px] border border-border-light text-sm font-ui outline-none focus:border-sky"
          />
          <span className="text-gray-pale text-sm">–</span>
          <input
            type="number"
            min={0}
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onChange('maxPrice', e.target.value)}
            className="w-full px-3 py-2 rounded-[8px] border border-border-light text-sm font-ui outline-none focus:border-sky"
          />
        </div>
      </div>

      {/* Durasi */}
      <div>
        <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Durasi Penerbangan</p>
        <select
          value={filters.maxDuration}
          onChange={(e) => onChange('maxDuration', e.target.value)}
          className="w-full px-3 py-2 rounded-[8px] border border-border-light text-sm font-ui outline-none focus:border-sky"
        >
          {durationOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Bagasi */}
      <div>
        <p className="font-ui text-xs font-bold text-charcoal uppercase tracking-wide mb-2">Bagasi</p>
        <select
          value={filters.minBaggage}
          onChange={(e) => onChange('minBaggage', e.target.value)}
          className="w-full px-3 py-2 rounded-[8px] border border-border-light text-sm font-ui outline-none focus:border-sky"
        >
          {baggageOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Refundable & Sold out */}
      <div className="flex flex-col gap-2 pt-1 border-t border-border-light">
        <label className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer pt-3">
          <input
            type="checkbox"
            checked={filters.refundableOnly}
            onChange={(e) => onChange('refundableOnly', e.target.checked)}
            className="accent-ocean"
          />
          Hanya yang Refundable
        </label>
        <label className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
          <input
            type="checkbox"
            checked={filters.hideSoldOut}
            onChange={(e) => onChange('hideSoldOut', e.target.checked)}
            className="accent-ocean"
          />
          Sembunyikan yang Sold Out
        </label>
      </div>
    </aside>
  );
}