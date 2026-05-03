import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-nd-navy text-white pt-16 pb-8 border-t-8 border-nd-gold">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block bg-white p-2 rounded-lg transition-transform duration-300 hover:scale-105 shadow-lg h-20 flex items-center justify-center">
              <img src="/images/logo2-1-e1726866761374.png" alt="Tokat Ayışığı Okulları" className="h-full w-auto object-contain" />
            </Link>
            <p className="text-gray-300 font-sans text-sm leading-relaxed">
              Geleceği aydınlatan güçlü bir eğitim. Geleneksel değerlerimizden kopmadan, modern eğitim yaklaşımları ile yeni nesiller yetiştiriyoruz.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" className="bg-white/10 p-2 rounded-full hover:bg-[#1877F2] hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://twitter.com" className="bg-white/10 p-2 rounded-full hover:bg-black hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="https://instagram.com" className="bg-white/10 p-2 rounded-full hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:border-transparent transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://youtube.com" className="bg-white/10 p-2 rounded-full hover:bg-[#FF0000] hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-nd-gold border-b-2 border-nd-gold/30 pb-2 inline-block">Hızlı Erişim</h4>
            <ul className="space-y-3 font-sans">
              <li><Link to="/hakkimizda" className="text-gray-300 hover:text-nd-gold transition-colors block">Hakkımızda</Link></li>
              <li><Link to="/kadromuz" className="text-gray-300 hover:text-nd-gold transition-colors block">Eğitim Kadromuz</Link></li>
              <li><Link to="/projeler" className="text-gray-300 hover:text-nd-gold transition-colors block">Projeler & Etkinlikler</Link></li>
              <li><Link to="/iletisim" className="text-gray-300 hover:text-nd-gold transition-colors block">İletişim ve Ulaşım</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-nd-gold transition-colors block">Güvenli İnternet</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-nd-gold border-b-2 border-nd-gold/30 pb-2 inline-block">İletişim Bilgileri</h4>
            <ul className="space-y-4 font-sans text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-nd-gold shrink-0 mt-1" />
                <span>Karşıyaka Mah. Orhan Gazi Cad. No: 4<br />Tokat / Merkez</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-nd-gold shrink-0" />
                <span>+90 (356) 214 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-nd-gold shrink-0" />
                <span>info@tokatayisigiokullari.com.tr</span>
              </li>
            </ul>
          </div>

          {/* Interactive Map */}
          <div className="h-48 bg-white/5 rounded-lg border border-white/10 relative overflow-hidden group flex items-center justify-center">
            <iframe 
              src="https://maps.google.com/maps?q=Tokat%20Ay%C4%B1%C5%9F%C4%B1%C4%9F%C4%B1%20Okullar%C4%B1&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Kampüs Haritası"
            ></iframe>
            <div className="absolute inset-0 bg-nd-navy/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <Link to="/iletisim" className="btn-gold py-2 px-4 text-sm pointer-events-auto">Daha Büyük Harita</Link>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between font-sans text-sm text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Tokat Ayışığı Okulları. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <Link to="/gizlilik" className="hover:text-nd-gold transition-colors">Gizlilik Politikası</Link>
            <Link to="/kullanim" className="hover:text-nd-gold transition-colors">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
