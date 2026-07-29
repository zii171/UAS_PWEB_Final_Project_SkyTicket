import { useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div
      className={`fixed bottom-6 right-6 z-[60] flex items-center gap-2 px-5 py-3.5 rounded-[8px] shadow-[0px_4px_16px_rgba(0,0,0,0.16)] font-ui text-sm font-medium text-white ${
        isSuccess ? 'bg-green-success' : 'bg-[#D32F2F]'
      }`}
      role="alert"
    >
      {isSuccess ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
      {message}
    </div>
  );
}
