import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-gray-50 pb-20">
      {/* Header Banner */}
      <div className="relative pt-32 pb-20 text-center border-b-8 border-nd-gold overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/okul-logo.png')] bg-contain bg-center bg-no-repeat bg-white"></div>
        <div className="absolute inset-0 bg-nd-navy/[0.85]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            İletişim & Ulaşım
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-nd-gold font-sans uppercase tracking-widest text-sm"
          >
            Bize Ulaşın
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 shadow-md border-t-4 border-nd-navy">
            <h2 className="text-3xl font-serif font-bold text-nd-navy mb-6">Mesaj Gönderin</h2>
            <p className="text-gray-600 font-sans mb-8">
              Öğrenci kayıtları, insan kaynakları veya diğer sorularınız için aşağıdaki formu doldurarak bize ulaşabilirsiniz.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-nd-navy mb-2">Ad Soyad</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-nd-gold focus:ring-1 focus:ring-nd-gold transition-colors" placeholder="Adınız Soyadınız" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-nd-navy mb-2">E-posta</label>
                  <input type="email" className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-nd-gold focus:ring-1 focus:ring-nd-gold transition-colors" placeholder="E-posta adresiniz" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-nd-navy mb-2">Konu</label>
                <select className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-nd-gold focus:ring-1 focus:ring-nd-gold transition-colors bg-white">
                  <option>Kayıt ve Kabul</option>
                  <option>Bursluluk Sınavı</option>
                  <option>İnsan Kaynakları (İş Başvurusu)</option>
                  <option>Genel Bilgi</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-nd-navy mb-2">Mesajınız</label>
                <textarea rows={5} className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-nd-gold focus:ring-1 focus:ring-nd-gold transition-colors" placeholder="Mesajınızı buraya yazın..."></textarea>
              </div>

              <button type="submit" className="btn-gold w-full flex justify-center items-center gap-2">
                <Send size={18} />
                Mesajı Gönder
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-nd-navy mb-6">İletişim Bilgileri</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="bg-nd-light p-3 rounded text-nd-navy">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-nd-navy mb-1">Adres</h4>
                  <p className="text-gray-600 font-sans">Karşıyaka Mah. Orhan Gazi Cad. No: 4<br />Tokat / Merkez</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-nd-light p-3 rounded text-nd-navy">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-nd-navy mb-1">Telefon</h4>
                  <p className="text-gray-600 font-sans">+90 (356) 214 00 00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-nd-light p-3 rounded text-nd-navy">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-nd-navy mb-1">E-posta</h4>
                  <p className="text-gray-600 font-sans">info@tokatayisigiokullari.com.tr</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-nd-light p-3 rounded text-nd-navy">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-nd-navy mb-1">Çalışma Saatleri</h4>
                  <p className="text-gray-600 font-sans">Pazartesi - Cuma: 08:30 - 17:30<br />Cumartesi: 09:00 - 13:00</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-80 bg-gray-200 rounded overflow-hidden relative border-2 border-white shadow-md">
              <iframe 
                src="https://maps.google.com/maps?q=Tokat%20Ay%C4%B1%C5%9F%C4%B1%C4%9F%C4%B1%20Okullar%C4%B1&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Kampüs Konumu"
              ></iframe>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
