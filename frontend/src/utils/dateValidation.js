export const todayISO = () => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString().split('T')[0];
};

export const maxBookingDateISO = (monthsAhead = 11) => {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsAhead);
  return d.toISOString().split('T')[0];
};

export function validateDepartureDate(dateStr) {
  if (!dateStr) return { valid: true, message: '' };

  const selected = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(selected.getTime())) {
    return { valid: false, message: 'Format tanggal tidak valid.' };
  }
  if (selected < today) {
    return { valid: false, message: 'Tanggal keberangkatan tidak boleh di masa lalu.' };
  }

  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 11);
  if (selected > maxDate) {
    return { valid: false, message: 'Pencarian tiket maksimal 11 bulan ke depan.' };
  }

  return { valid: true, message: '' };
}


export function validateReturnDate(returnDateStr, departureDateStr) {
  if (!returnDateStr) return { valid: true, message: '' };
  if (!departureDateStr) {
    return { valid: false, message: 'Isi tanggal berangkat terlebih dahulu.' };
  }

  const departure = new Date(`${departureDateStr}T00:00:00`);
  const ret = new Date(`${returnDateStr}T00:00:00`);

  if (ret < departure) {
    return { valid: false, message: 'Tanggal pulang tidak boleh sebelum tanggal berangkat.' };
  }
  return { valid: true, message: '' };
}