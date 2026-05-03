import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <div className="bg-white pb-20">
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
            Projeler & Politikalar
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-nd-gold font-sans uppercase tracking-widest text-sm"
          >
            eTwinning & Güvenli İnternet
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 max-w-5xl">
        
        {/* eTwinning Projects */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-serif font-bold text-nd-navy">eTwinning Projelerimiz</h2>
            <div className="h-1 flex-grow bg-gray-200"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
              <h3 className="text-2xl font-serif font-bold text-nd-navy mb-3">Different Languages Same Rhythms</h3>
              <p className="text-nd-gold font-semibold mb-4 text-sm uppercase">Müzik ve Sanatın Evrensel Dili</p>
              <p className="text-gray-600 font-sans leading-relaxed">
                Okulumuz Müdürü Ramazan MAVİŞ ve Müzik Öğretmenimiz Can SÖNMEZOCAK liderliğinde ESEP üzerinden yürütülmekte olan uluslararası proje. 
                İtalya, Romanya, Estonya, Yunanistan, Moldova, Ukrayna, İspanya ve Polonya'dan ortaklarla farklı dillerdeki ritimleri ve müzikleri bir araya getiriyoruz.
              </p>
            </div>
            
            <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
              <h3 className="text-2xl font-serif font-bold text-nd-navy mb-3">Love Will Save The World</h3>
              <p className="text-nd-gold font-semibold mb-4 text-sm uppercase">Dünyayı Sevgi Kurtaracak</p>
              <p className="text-gray-600 font-sans leading-relaxed">
                İngilizce Öğretmeni Filiz EKİNCİ koordinatörlüğünde İtalya, Romanya, Litvanya ve Yunanistan'dan öğretmenlerle yürütülen projemiz. 
                Temel amaç; öğrencilere sevginin önemini kavratmak, akran zorbalığını önlemek, doğa ve çevre sevgisini aşılamak. Proje sonunda ortak bir kitap yazılacak.
              </p>
            </div>
          </div>
        </section>

        {/* E-Safety & Policies */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-serif font-bold text-nd-navy">Güvenli İnternet (e-Safety)</h2>
            <div className="h-1 flex-grow bg-gray-200"></div>
          </div>
          
          <div className="bg-nd-light p-8 md:p-12 border-l-8 border-nd-navy">
            <h3 className="text-xl font-serif font-bold text-nd-navy mb-4">Dijital Dünyada Güvenli Adımlar</h3>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p>
                Tokat Ayışığı Okulları olarak, öğrencilerimizin internet ortamındaki güvenliği bizim için en öncelikli konulardan biridir. Bu kapsamda okulumuz e-Safety Label (Güvenli İnternet Etiketi) almaya hak kazanmıştır.
              </p>
              <p>
                Güvenli internet politikamız şunları kapsar:
              </p>
              <ul>
                <li>Öğrencilere düzenli olarak dijital vatandaşlık ve güvenli internet kullanımı eğitimleri vermek.</li>
                <li>Velilerimizi siber zorbalık ve internet bağımlılığı konularında bilgilendirmek.</li>
                <li>Okul içindeki internet ağını, zararlı içeriklere karşı filtrelemek.</li>
                <li>eTwinning ve benzeri dijital platformlarda kişisel verilerin korunmasına maksimum özen göstermek.</li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Projects;
