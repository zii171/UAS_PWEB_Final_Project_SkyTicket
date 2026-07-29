import { useState, useEffect } from 'react';

const tripTypeOptions = [
  { value: 'one_way', label: 'One-way' },
  { value: 'round_trip', label: 'Round-trip' },
];

const seatClassOptions = ['Economy', 'Premium Economy', 'Business'];

const emptyForm = {
  airline: '',
  flightNumber: '',
  originCity: '',
  originCode: '',
  destinationCity: '',
  destinationCode: '',
  destinationCountry: '',
  tripType: 'one_way',
  departureDate: '',
  departureTime: '',
  returnDate: '',
  seatClass: 'Economy',
  price: '',
  availableSeats: '50',
  isDomestic: true,
  isPopular: false,
  isDirect: true,
  imageUrl: '',
};

export default function FlightForm({ initialData, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        airline: initialData.airline || '',
        flightNumber: initialData.flightNumber || '',
        originCity: initialData.originCity || '',
        originCode: initialData.originCode || '',
        destinationCity: initialData.destinationCity || '',
        destinationCode: initialData.destinationCode || '',
        destinationCountry: initialData.destinationCountry || '',
        tripType: initialData.tripType || 'one_way',
        departureDate: initialData.departureDate || '',
        departureTime: initialData.departureTime || '',
        returnDate: initialData.returnDate || '',
        seatClass: initialData.seatClass || 'Economy',
        price: initialData.price || '',
        availableSeats: initialData.availableSeats ?? '50',
        isDomestic: initialData.isDomestic ?? true,
        isPopular: initialData.isPopular ?? false,
        isDirect: initialData.isDirect ?? true,
        imageUrl: initialData.imageUrl || '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (field) => (e) => {
    const value =
      e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      availableSeats: Number(form.availableSeats),
      returnDate: form.tripType === 'round_trip' ? form.returnDate || null : null,
    });
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-[8px] border border-border-light text-sm font-ui text-charcoal outline-none focus:border-sky focus:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all';
  const labelClass = 'font-ui text-sm font-semibold text-charcoal block mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Maskapai</label>
          <input required value={form.airline} onChange={handleChange('airline')} className={inputClass} placeholder="Garuda Indonesia" />
        </div>
        <div>
          <label className={labelClass}>Nomor Penerbangan</label>
          <input required value={form.flightNumber} onChange={handleChange('flightNumber')} className={inputClass} placeholder="GA-402" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Kota Asal</label>
          <input required value={form.originCity} onChange={handleChange('originCity')} className={inputClass} placeholder="Jakarta" />
        </div>
        <div>
          <label className={labelClass}>Kode Bandara Asal</label>
          <input required value={form.originCode} onChange={handleChange('originCode')} className={inputClass} placeholder="CGK" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Kota Tujuan</label>
          <input required value={form.destinationCity} onChange={handleChange('destinationCity')} className={inputClass} placeholder="Bali / Denpasar" />
        </div>
        <div>
          <label className={labelClass}>Kode Bandara Tujuan</label>
          <input required value={form.destinationCode} onChange={handleChange('destinationCode')} className={inputClass} placeholder="DPS" />
        </div>
      </div>

      <div>
        <label className={labelClass}>Negara Tujuan</label>
        <input required value={form.destinationCountry} onChange={handleChange('destinationCountry')} className={inputClass} placeholder="Indonesia" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Tipe Trip</label>
          <select value={form.tripType} onChange={handleChange('tripType')} className={inputClass}>
            {tripTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Kelas Kursi</label>
          <select value={form.seatClass} onChange={handleChange('seatClass')} className={inputClass}>
            {seatClassOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Tanggal Berangkat</label>
          <input required type="date" value={form.departureDate} onChange={handleChange('departureDate')} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Jam Berangkat</label>
          <input required type="time" value={form.departureTime} onChange={handleChange('departureTime')} className={inputClass} />
        </div>
      </div>

      {form.tripType === 'round_trip' && (
        <div>
          <label className={labelClass}>Tanggal Kembali</label>
          <input type="date" value={form.returnDate || ''} onChange={handleChange('returnDate')} className={inputClass} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Harga per Penumpang (Rp)</label>
          <input required type="number" min="0" value={form.price} onChange={handleChange('price')} className={inputClass} placeholder="1500000" />
        </div>
        <div>
          <label className={labelClass}>Kursi Tersedia</label>
          <input required type="number" min="0" value={form.availableSeats} onChange={handleChange('availableSeats')} className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>URL Gambar Destinasi</label>
        <input required value={form.imageUrl} onChange={handleChange('imageUrl')} className={inputClass} placeholder="https://..." />
      </div>

      <div className="flex flex-wrap gap-5 pt-1">
        <label className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
          <input type="checkbox" checked={form.isDomestic} onChange={handleChange('isDomestic')} className="w-4 h-4 accent-ocean" />
          Domestik
        </label>
        <label className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
          <input type="checkbox" checked={form.isDirect} onChange={handleChange('isDirect')} className="w-4 h-4 accent-ocean" />
          Penerbangan Langsung
        </label>
        <label className="flex items-center gap-2 text-sm font-ui text-charcoal cursor-pointer">
          <input type="checkbox" checked={form.isPopular} onChange={handleChange('isPopular')} className="w-4 h-4 accent-ocean" />
          Tampilkan di Destinasi Populer
        </label>
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="font-ui text-sm font-semibold px-5 py-2.5 rounded-[24px] border-2 border-border-light text-gray-mid hover:bg-off-white transition-colors"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="font-ui text-sm font-bold text-white px-6 py-2.5 rounded-[24px] bg-ocean hover:bg-emerald transition-colors disabled:bg-gray-light"
        >
          {isSubmitting ? 'Menyimpan...' : initialData ? 'Simpan Perubahan' : 'Tambah Penerbangan'}
        </button>
      </div>
    </form>
  );
}
