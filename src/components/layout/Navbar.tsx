import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MughalFloralMotif, HandwrittenNote } from '../common/DecorativeMotifs';
import { BrushUnderline, HandDrawnCircle, PaintSplatter, HandDrawnStar } from '../common/PaintLanguage';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Story', href: '#story', color: 'sindoor' as const },
    { label: 'Experiences', href: '#experiences', color: 'peacock' as const },
    { label: 'Services', href: '#services', color: 'haldi' as const },
    { label: 'Hampers', href: '#hampers', color: 'marigold' as const },
    { label: 'Founders', href: '#founders', color: 'mehendi' as const },
    { label: 'Patrons', href: '#patrons', color: 'gulabi' as const },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF8E8]/95 backdrop-blur-md border-b border-[#B78A35]/30 py-1.5 shadow-xs'
          : 'bg-[#FFF8E8]/95 border-b border-[#B78A35]/20 py-2 sm:py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Zone 1: Pure Image Logo without text */}
          <a
            href="#"
            className="flex items-center group focus-visible:outline-2 focus-visible:outline-[#C83A25] relative transition-transform duration-300 hover:scale-105"
            aria-label="Kalaantara Home"
          >
     <img
              src="/logo.png"
              alt="Kalaantara Logo"
              style={{ height: '80px', width: 'auto', objectFit: 'contain' }}
              className="h-[80px] w-auto object-contain select-none"
            />
</a>
          {/* Zone 2: 4-6 clean text navigation links with organic hover underlines */}
          <nav
            className="hidden md:flex items-center space-x-7 lg:space-x-9"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHoveredNav(link.label)}
                onMouseLeave={() => setHoveredNav(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-xs font-sans uppercase tracking-[0.15em] font-medium text-[#17130F]/80 hover:text-[#C83A25] transition-colors relative py-1 whitespace-nowrap group"
              >
                <span>{link.label}</span>
                {hoveredNav === link.label && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-1.5 pointer-events-none animate-in fade-in duration-150">
                    <BrushUnderline color={link.color} width="w-full" />
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-medium text-[#FFF8E8] bg-[#17130F] hover:bg-[#C83A25] transition-all shadow-editorial-sm active:translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C83A25] cursor-pointer hover:shadow-editorial-vermilion"
            >
              <span>Let's Create</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#17130F] hover:text-[#C83A25] focus-visible:outline-2 focus-visible:outline-[#C83A25] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Editorial Poster Menu with Handcrafted Indian Studio Vibe */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[88px] z-40 bg-[#FFF8E8] border-t border-[#B78A35]/30 p-6 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200 md:hidden">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#B78A35]/20">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#B78A35]">
                  INDEX · ATELIER DIRECTORY
                </span>
                <HandDrawnStar color="kesar" size={14} />
              </div>
              <MughalFloralMotif className="w-6 h-6" color="#C83A25" />
            </div>

            <nav className="flex flex-col space-y-3">
              {navLinks.map((link, idx) => (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex items-center justify-between text-left py-2.5 border-b border-[#B78A35]/15 group cursor-pointer"
                >
                  <span className="font-serif text-3xl text-[#17130F] group-hover:text-[#C83A25] transition-colors">
                    {link.label}
                  </span>
                  <HandDrawnCircle color={link.color} badgeSize="w-8 h-8">
                    <span className="text-xs text-[#17130F]">0{idx + 1}</span>
                  </HandDrawnCircle>
                </button>
              ))}
            </nav>

            <div className="pt-2 relative">
              <HandwrittenNote
                text="“Every ritual is an invitation to inhabit art.”"
                author="Kalaantara Atelier"
                className="w-full text-center"
              />
              <PaintSplatter color="haldi" className="absolute -bottom-2 right-2 w-8 h-8" />
            </div>
          </div>

          <div className="pt-6 border-t border-[#B78A35]/20 space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3.5 text-center font-serif text-base tracking-widest text-[#FFF8E8] bg-[#C83A25] shadow-editorial flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>COMMISSION AN ATELIER</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <p className="text-center text-[10px] font-mono tracking-widest text-[#17130F]/60 uppercase">
              Jaipur · New Delhi · Mumbai · Worldwide
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

