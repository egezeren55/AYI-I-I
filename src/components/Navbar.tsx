import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hakkımızda', path: '/hakkimizda' },
    { name: 'Kadromuz', path: '/kadromuz' },
    { name: 'Projeler', path: '/projeler' },
    { name: 'İletişim', path: '/iletisim' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-nd-navy/95 backdrop-blur-md shadow-lg py-2 border-b-2 border-nd-gold' : 'bg-nd-navy py-4 border-b-4 border-nd-gold'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-white p-2 rounded-lg transition-transform duration-300 group-hover:scale-105 shadow-lg w-auto h-12 md:h-16 flex items-center justify-center">
              <img src="/images/logo2-1-e1726866761374.png" alt="Tokat Ayışığı Okulları" className="h-full w-auto object-contain" />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans font-medium text-sm uppercase tracking-wider transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-nd-gold' : 'text-white hover:text-nd-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://tokatayisigiokullari.com.tr/?p=1350" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-gold hidden lg:flex items-center gap-2 py-2 px-5 text-sm uppercase"
            >
              <GraduationCap size={18} />
              Bursluluk Sınavı
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-nd-gold transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-nd-navy border-t border-nd-gold/30 mt-4 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-sans font-medium text-lg uppercase tracking-wider block p-2 border-l-4 transition-colors ${
                    location.pathname === link.path ? 'border-nd-gold text-nd-gold bg-white/5' : 'border-transparent text-white hover:text-nd-gold hover:border-nd-gold/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://tokatayisigiokullari.com.tr/?p=1350" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn-gold flex items-center justify-center gap-2 mt-2 w-full uppercase"
              >
                <GraduationCap size={18} />
                Bursluluk Sınavı Başvurusu
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
