import { motion } from 'framer-motion';

const Staff = () => {
  // Placeholder data for the staff
  const staffMembers = [
    { name: "Ramazan MAVİŞ", role: "Okul Müdürü & Kurucu", subject: "Yönetim" },
    { name: "Filiz EKİNCİ", role: "İngilizce Öğretmeni", subject: "Yabancı Dil & eTwinning Koordinatörü" },
    { name: "Can SÖNMEZOCAK", role: "Müzik Öğretmeni", subject: "Sanat" },
    { name: "Ahmet YILMAZ", role: "Matematik Öğretmeni", subject: "Sayısal Bilimler" },
    { name: "Ayşe KAYA", role: "Fen Bilgisi Öğretmeni", subject: "Sayısal Bilimler" },
    { name: "Mehmet DEMİR", role: "Türkçe Öğretmeni", subject: "Sözel Bilimler" },
  ];

  return (
    <div className="bg-gray-50 pb-20 min-h-screen">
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
            Eğitim Kadromuz
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-nd-gold font-sans uppercase tracking-widest text-sm"
          >
            Alanında Uzman Eğitmenler
          </motion.p>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="container mx-auto px-4 mt-16 max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {staffMembers.map((member, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index} 
              className="bg-white p-6 border-t-4 border-nd-navy shadow-md hover:shadow-xl transition-all group"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden border-2 border-nd-gold">
                {/* Fallback avatar */}
                <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-bold text-nd-navy mb-1 group-hover:text-nd-blue transition-colors">{member.name}</h3>
                <p className="text-nd-gold font-sans font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 font-sans text-sm">{member.subject}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center max-w-2xl mx-auto">
          <p className="text-gray-600 font-sans italic text-lg border-l-4 border-nd-gold pl-6 py-2 text-left">
            "Öğretmenler proje sayesinde çocukların 21. yüzyılda akademik başarı ve IQ kadar, sosyal ve sanatsal beceriler ile EQ'nun da değer kazanması gerektiği bilincine ulaşmalarını hedefliyor."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Staff;
