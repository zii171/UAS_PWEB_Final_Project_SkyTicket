import { MapPin, Share2, MessageCircle, AtSign } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-24">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="text-green-bright" size={24} />
            <span className="font-ui text-lg font-extrabold">
              Sky<span className="text-green-bright">Ticket</span>
            </span>
          </div>
          <p className="text-sm text-cyan-light/80 leading-relaxed max-w-xs">
            Final Project Ujian Akhir Semester Pemograman Web Berbasis Framework Frontend dan Backend Menggunakan 
            React, NestJS dan MySQL untuk pencarian dan pemesanan tiket pesawat.
          </p>
        </div>

        <div>
          <h4 className="font-ui font-bold mb-3 text-sm uppercase tracking-wide text-cyan-light">Jelajahi</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="/flights" className="hover:text-green-bright transition-colors">Cari Tiket Pesawat</a></li>
            <li><a href="/#promo" className="hover:text-green-bright transition-colors">Promo</a></li>
            <li><a href="/#testimoni" className="hover:text-green-bright transition-colors">Testimoni</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-ui font-bold mb-3 text-sm uppercase tracking-wide text-cyan-light">Bantuan</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#" className="hover:text-green-bright transition-colors">Pusat Bantuan</a></li>
            <li><a href="#" className="hover:text-green-bright transition-colors">Syarat & Ketentuan</a></li>
            <li><a href="#" className="hover:text-green-bright transition-colors">Kebijakan Privasi</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-ui font-bold mb-3 text-sm uppercase tracking-wide text-cyan-light">Ikuti Kami</h4>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-bright hover:text-navy transition-colors"><AtSign size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-bright hover:text-navy transition-colors"><MessageCircle size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-bright hover:text-navy transition-colors"><Share2 size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60 font-ui">
        © {new Date().getFullYear()} SkyTicket  Final Project Ujian Akhir Semester Pemrograman Web 
      </div>
    </footer>
  );
}
