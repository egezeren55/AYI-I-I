import { motion } from 'framer-motion';

const About = () => {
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
            Hakkımızda
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-nd-gold font-sans uppercase tracking-widest text-sm"
          >
            Tokat Ayışığı Okulları
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 mt-16 max-w-4xl">
        <div className="prose prose-lg prose-headings:font-serif prose-headings:text-nd-navy prose-p:text-gray-600 prose-p:leading-relaxed max-w-none">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-nd-gold/30 pb-4 inline-block">Biz Kimiz?</h2>
          
          <p className="mb-6 font-serif text-xl italic text-gray-700">
            "No bullying, just playing!" ve "Different languages same rhythms" gibi projelerle uluslararası alanda vizyonunu kanıtlamış eğitim kurumu.
          </p>

          <p className="mb-6">
            Tokat Ayışığı Okulları, kurulduğu günden bu yana bölgesinde eğitimin öncü kurumu olma vizyonuyla hareket etmektedir. 
            Amacımız sadece akademik başarı değil, aynı zamanda sosyal, kültürel ve ahlaki değerlerle donatılmış, 
            dünya ile entegre, kendine güvenen bireyler yetiştirmektir.
          </p>

          <p className="mb-6">
            Özellikle son 4 LGS sınavında çıkardığımız 10 Türkiye Birincisi, akademik kadromuzun özverili çalışmalarının ve 
            okulumuzda uygulanan modern eğitim sistemlerinin en somut göstergesidir.
          </p>

          <h3 className="text-2xl font-bold mt-12 mb-4">Uluslararası Projelerimiz</h3>
          <p className="mb-4">
            Okulumuzda sadece yerel değil, küresel ölçekte çalışmalar yapılmaktadır. eTwinning platformu üzerinden 
            <strong> İtalya, Romanya, Litvanya ve Yunanistan </strong> gibi birçok Avrupa ülkesiyle ortaklaşa yürüttüğümüz projeler sayesinde 
            öğrencilerimiz farklı kültürleri tanıma ve dil becerilerini geliştirme imkanı bulmaktadır.
          </p>
          <ul className="list-disc pl-6 mb-8 space-y-2 text-gray-600">
            <li><strong>Love Will Save The World:</strong> Akran zorbalığını önlemek ve sevgi dilini yaymak üzerine kurulu projemiz.</li>
            <li><strong>Different languages same rhythms:</strong> Sanatın ve müziğin evrensel diliyle kültürler arası köprü kurma projemiz.</li>
          </ul>

          <h3 className="text-2xl font-bold mt-12 mb-4">Güvenli İnternet ve Eğitim (e-Safety)</h3>
          <p>
            Öğrencilerimizin dijital çağda güvende kalması bizim için fiziksel güvenlikleri kadar önemlidir. 
            Okulumuz, e-Safety Label (Güvenli İnternet Etiketi) sahibi olup, öğrencilerimize ve velilerimize 
            düzenli olarak güvenli internet kullanımı ve dijital okuryazarlık eğitimleri vermektedir.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
