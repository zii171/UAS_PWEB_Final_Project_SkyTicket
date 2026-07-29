import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getRemaining(deadline) {
  const diff = new Date(deadline).getTime() - Date.now();
  return Math.max(0, diff);
}

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function CountdownTimer({ deadline, onExpire }) {
  const [remaining, setRemaining] = useState(() => getRemaining(deadline));

  useEffect(() => {
    const interval = setInterval(() => {
      const next = getRemaining(deadline);
      setRemaining(next);
      if (next <= 0) {
        clearInterval(interval);
        onExpire?.();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline, onExpire]);

  const isUrgent = remaining < 5 * 60 * 1000; 

  return (
    <div
      className={`font-ui flex items-center gap-2 px-4 py-2.5 rounded-[8px] border text-sm font-bold ${
        isUrgent
          ? 'bg-[#FDECEA] border-[#D32F2F] text-[#D32F2F]'
          : 'bg-cyan-light border-sky text-ocean'
      }`}
    >
      <Clock size={16} />
      {remaining > 0 ? (
        <span>Selesaikan pembayaran dalam {formatDuration(remaining)}</span>
      ) : (
        <span>Waktu pembayaran habis</span>
      )}
    </div>
  );
}