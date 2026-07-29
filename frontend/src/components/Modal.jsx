import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    if (isOpen) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.48)' }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[12px] p-6 w-full max-w-[600px] max-h-[90vh] overflow-y-auto shadow-[0px_8px_32px_rgba(0,0,0,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-light">
          <h3 className="font-ui text-2xl font-bold text-charcoal">{title}</h3>
          <button onClick={onClose} className="text-gray-pale hover:text-charcoal transition-colors" aria-label="Tutup">
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
