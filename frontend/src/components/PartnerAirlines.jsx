import { Link } from 'react-router-dom';
import { Plane } from 'lucide-react';
import { AIRLINES, slugify } from '../utils/slugify';

export default function PartnerAirlines() {
  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 mb-24 w-full">
      <div className="text-center mb-8">
        <h2 className="font-ui text-2xl font-bold text-charcoal dark:text-off-white mb-1">Maskapai Partner Kami</h2>
        <p className="text-sm text-gray-pale" style={{ fontFamily: 'var(--font-body)' }}>
          Kerja sama dengan maskapai domestik & internasional terpercaya
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {AIRLINES.map((airline) => (
          <Link
            key={airline}
            to={`/airline/${slugify(airline)}`}
            className="group flex flex-col items-center justify-center gap-3 bg-white dark:bg-slate border border-border-light dark:border-gray-mid rounded-[12px] p-6 text-center shadow-[0px_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0px_4px_12px_rgba(0,0,0,0.12)] hover:border-ocean transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-cyan-light dark:bg-ocean/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plane size={22} className="text-ocean dark:text-cyan-light" />
            </div>
            <span className="font-ui text-sm font-semibold text-charcoal dark:text-off-white">{airline}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}