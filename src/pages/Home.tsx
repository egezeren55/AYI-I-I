import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Award, Globe, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-nd-navy overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/okul-binasi.jpg')] bg-cover bg-center"></div>
          {/* Back to 85% opacity */}
          <div className="absolute inset-0 bg-gradient-to-br from-nd-navy/[0.85] via-[#0a1b32]/[0.85] to-black/[0.85]"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl mx-auto"
          >
            Güçlü Bir Gelecek İçin <br />
            <span className="text-nd-gold">Ayışığı Eğitim Kurumları</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-sans"
          >
            Özgüveni yüksek, dünyaya entegre, akademik ve sosyal açıdan donanımlı liderler yetiştiriyoruz.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="https://tokatayisigiokullari.com.tr/?p=1350" target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center justify-center gap-2">
              Bursluluk Sınavı
              <ArrowRight size={20} />
            </a>
            <Link to="/hakkimizda" className="btn-secondary !bg-transparent !text-white !border-white hover:!bg-white hover:!text-nd-navy">
              Okulumuzu Keşfedin
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-nd-gold rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Distinction/Highlights Section */}
      <section className="py-20 bg-nd-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border-t-4 border-nd-navy shadow-md hover:shadow-xl transition-shadow">
              <Award className="text-nd-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold text-nd-navy mb-4">Akademik Mükemmellik</h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                2025 LGS'de 500 tam puan alan Türkiye Birincilerimizle geleneğimizi sürdürüyoruz. Son 4 yılda 10 Türkiye Birincisi.
              </p>
            </div>
            <div className="bg-white p-8 border-t-4 border-nd-navy shadow-md hover:shadow-xl transition-shadow">
              <Globe className="text-nd-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold text-nd-navy mb-4">Küresel Vizyon</h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                eTwinning projeleriyle "Zorbalığa Hayır, Oyuna Evet" ve "Love Will Save The World" gibi uluslararası işbirlikleri.
              </p>
            </div>
            <div className="bg-white p-8 border-t-4 border-nd-navy shadow-md hover:shadow-xl transition-shadow">
              <Shield className="text-nd-gold mb-6" size={40} />
              <h3 className="text-2xl font-serif font-bold text-nd-navy mb-4">Güvenli Kampüs</h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                e-Safety Label (Güvenli İnternet) etiketine sahip okulumuzda, öğrencilerimiz hem fiziksel hem de dijital olarak güvende.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News (Bizden Haberler) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-nd-navy mb-4">Bizden Haberler</h2>
              <div className="w-24 h-1 bg-nd-gold"></div>
            </div>
            <Link to="/projeler" className="hidden md:flex items-center gap-2 text-nd-navy font-bold hover:text-nd-blue transition-colors">
              Tüm Haberler <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Featured News */}
            <div className="group cursor-pointer">
              <div className="overflow-hidden rounded-sm mb-6 h-[400px]">
                <img 
                  src="/images/Birinciler-4-yil-874x1024.png" 
                  alt="LGS Başarısı" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 object-top"
                />
              </div>
              <div className="flex items-center gap-4 text-sm font-sans font-semibold text-nd-gold uppercase tracking-wider mb-3">
                <Calendar size={16} />
                <span>2025 LGS GURUR TABLOMUZ</span>
              </div>
              <h3 className="text-3xl font-serif font-bold text-nd-navy mb-4 group-hover:text-nd-blue transition-colors">
                Son 4 Sınavda 10 Türkiye Birincisi
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed mb-6">
                2025 LGS Sınavında tüm sorulara doğru cevap vererek 500 tam puan alan Türkiye Birincilerimiz ile geleneğimizi devam ettiriyoruz...
              </p>
            </div>

            {/* Other News Items */}
            <div className="flex flex-col justify-between">
              <div className="group cursor-pointer flex gap-6 pb-8 border-b border-gray-200">
                <div className="w-1/3 shrink-0 overflow-hidden rounded-sm h-32">
                  <img src="/images/lovewillsavetheworld1-1.jpg" alt="eTwinning" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-nd-navy mb-2 group-hover:text-nd-blue transition-colors">
                    DÜNYA'YI SEVGİ KURTARACAK Projesi
                  </h4>
                  <p className="text-gray-600 font-sans text-sm line-clamp-3">
                    İtalya, Romanya, Litvanya ve Yunanistan'dan toplam 17 öğretmenle eTwinning projemiz başladı. Amacımız akran zorbalığını önlemek.
                  </p>
                </div>
              </div>

              <div className="group cursor-pointer flex gap-6 py-8 border-b border-gray-200">
                <div className="w-1/3 shrink-0 overflow-hidden rounded-sm h-32">
                  <img src="/images/WhatsApp-Image-2024-10-12-at-22.37.02.jpeg" alt="Zorbalığa Hayır" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-nd-navy mb-2 group-hover:text-nd-blue transition-colors">
                    Zorbalığa Hayır Oyuna Evet
                  </h4>
                  <p className="text-gray-600 font-sans text-sm line-clamp-3">
                    Projesiyle altı ülkeden 29 Öğretmen ve öğrenci bir araya geldi. Öğretmenlerimize başarılar diliyoruz.
                  </p>
                </div>
              </div>

              <div className="group cursor-pointer flex gap-6 pt-8">
                <div className="w-1/3 shrink-0 overflow-hidden rounded-sm h-32">
                  <img src="/images/Forma11-722x1024.jpeg" alt="Okul Formaları" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-top" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-nd-navy mb-2 group-hover:text-nd-blue transition-colors">
                    2025-2026 Eğitim Öğretim Yılı Okul Formalarımız
                  </h4>
                  <p className="text-gray-600 font-sans text-sm line-clamp-3">
                    Yeni eğitim dönemi için tasarlanan modern ve rahat okul formalarımız velilerimizin beğenisine sunuldu.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 md:hidden">
            <Link to="/projeler" className="btn-secondary w-full flex justify-center items-center gap-2">
              Tüm Haberler <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-nd-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/bursluluk-819x1024.jpeg')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Geleceğin Liderleri Arasına Katılın
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-sans">
            Ayışığı Okulları ailesine katılmak ve size özel burs imkanlarından faydalanmak için hemen başvurun.
          </p>
          <a href="https://tokatayisigiokullari.com.tr/?p=1350" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-2 text-lg px-8 py-4">
            Bursluluk Sınavı Başvurusu
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
