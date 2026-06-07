import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, Sparkles } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ onNavigate, onOpenConsultation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'La Misión', link: 'mision' },
    { label: 'Fases', link: 'fases' },
    { label: 'Impacto', link: 'impacto' },
    { label: 'Inversión', link: 'inversion' },
    { label: 'Patrocinios', link: 'patrocinios' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#030d1d]/85 backdrop-blur-md shadow-lg border-b border-[#aec6ff]/10 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleLinkClick('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="p-2 bg-gradient-to-br from-[#0E4EA8] to-[#FF7A00] rounded-xl flex items-center justify-center box-glow-blue transition-transform duration-300 group-hover:scale-110">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-display font-extrabold text-[#aec6ff] text-lg tracking-wider block leading-tight">
                EMBAJADORES
              </span>
              <span className="font-display font-semibold text-white text-xs tracking-[0.25em] block uppercase leading-none opacity-80">
                Del Futuro
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.link}
                onClick={() => handleLinkClick(item.link)}
                className="text-gray-300 hover:text-white font-medium text-sm transition-colors duration-200 hover:text-glow-blue cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#FF7A00] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 bg-gradient-to-r from-[#FF7A00] to-[#E55F00] text-white font-semibold text-sm rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-all duration-200 box-glow-orange flex items-center gap-1"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Haz parte de esta misión
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#0E4EA8]"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#061b3af2] backdrop-blur-xl border-b border-[#aec6ff]/10 py-4 px-6 animate-fade-in">
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.link}
                onClick={() => handleLinkClick(item.link)}
                className="text-left text-gray-200 hover:text-white font-medium py-2 border-b border-white/5"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onOpenConsultation();
                setIsOpen(false);
              }}
              className="w-full text-center py-3 bg-gradient-to-r from-[#FF7A00] to-[#E55F00] text-white font-bold rounded-lg box-glow-orange"
            >
              Haz parte de esta misión
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
