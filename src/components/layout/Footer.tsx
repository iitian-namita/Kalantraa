import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#17130F] text-[#FFF8E8] relative overflow-hidden border-t border-[#B78A35]/30">
      
      {/* Top Founders Bar */}
      <div className="w-full bg-[#1B2A50] text-[#F7F1E4] py-3 px-4 border-y border-[#B78A35]/40 flex flex-wrap items-center justify-around text-xs font-mono tracking-[0.2em] uppercase">
        <span>Aastha</span>
        <span>·</span>
        <span>Shubhi</span>
        <span>·</span>
        <span>Yuvika</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-left">
          
          {/* Left Column: About Kalaantara */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A72C]">
              About Kalaantara
            </h4>
            <p className="font-sans text-sm text-[#FFF8E8]/80 leading-relaxed">
              An atelier dedicated to restoring ritual, poetry, and heirloom craft to contemporary Indian celebrations. Zero synthetic floral foam. One hundred percent living heritage.
            </p>
          </div>

          {/* Middle Column: Big Lotus Logo, Red Wordmark & Tagline (Center Aligned) */}
          <div className="text-center space-y-4 flex flex-col items-center justify-center pt-2">
            <img
              src="/logo.png"
              alt="Kalaantara Logo"
              className="h-24 w-24 sm:h-28 sm:w-28 object-contain mx-auto filter brightness-125"
            />
            <img
              src="/kalaantara_wordmark.png"
              alt="Kalaantara Wordmark"
              className="h-10 sm:h-12 w-auto object-contain mx-auto filter brightness-125"
            />
            <p className="font-serif italic text-sm text-[#F8F0DC]/80">
              “Where celebrations become living Indian art.”
            </p>
          </div>

          {/* Right Column: Contact Details */}
          <div className="space-y-4 md:text-right">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A72C]">
              Contact Details
            </h4>
            <div className="font-sans text-sm text-[#FFF8E8]/80 space-y-2">
              <p className="font-bold text-[#FFF8E8]">Mumbai Main Atelier</p>
              <p>Mumbai, Maharashtra, India</p>
              <p className="pt-2">
                Email: <a href="mailto:kalaantara06@gmail.com" className="underline hover:text-[#E5A72C]">kalaantara06@gmail.com</a>
              </p>
              <p>
                Phone / WhatsApp:{' '}
                <a 
                  href="https://wa.me/919096004120" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="underline hover:text-[#E5A72C] transition-colors"
                >
                  +91 90960 04120
                </a>
              </p>
              <p>
                Instagram: <a href="https://instagram.com/kalaantara06" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#E5A72C]">@kalaantara06</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#B78A35]/20 text-xs font-mono tracking-widest text-[#FFF8E8]/60 uppercase text-center space-y-2">
          <p>© 2026 KALAANTARA LLP. ALL RIGHTS RESERVED.</p>
          <p>Designed with passion in Mumbai.</p>
        </div>

      </div>
    </footer>
  );
};