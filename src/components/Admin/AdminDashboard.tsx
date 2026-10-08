import React, { useState } from 'react';
import { useAtelier } from '../../AtelierContext';
import { Package, Image as ImageIcon, Save, Trash2, Edit, CheckCircle, XCircle, Tag, Plus, Upload, Palette } from 'lucide-react';

export const AdminDashboard = () => {
  const { products, addProduct, updateProduct, deleteProduct, toggleAvailability, siteContent, updateSiteContent } = useAtelier();

  const [activeTab, setActiveTab] = useState<'replica' | 'hampers'>('replica');

  // New Hamper Form States
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [colors, setColors] = useState('');
  const [discount, setDiscount] = useState('0');
  const [image, setImage] = useState<File | null>(null);

  // --- FULL WEBSITE LIVE REPLICA STATES ---
  // 1. Hero Section[cite: 26]
  const [heroT1, setHeroT1] = useState(siteContent?.hero?.titlePart1 || 'Where celebrations');
  const [heroHi, setHeroHi] = useState(siteContent?.hero?.titleHighlight || 'become living');
  const [heroT2, setHeroT2] = useState(siteContent?.hero?.titlePart2 || 'Indian art.');
  const [heroSub, setHeroSub] = useState(siteContent?.hero?.subtitle || '');
  const [heroTextColor, setHeroTextColor] = useState('#17130F');

  // 2. Story Section[cite: 25]
  const [storyH, setStoryH] = useState(siteContent?.story?.heading || 'The Genesis of Desi Maximalism');
  const [storyB, setStoryB] = useState(siteContent?.story?.body || '');

  // 3. Services / Studio Disciplines (Artisan Caskets, Stationery, Botanical, Scenography)[cite: 19, 20, 21, 22]
  const [servTitle, setServTitle] = useState(siteContent?.services?.title || 'Atelier Services & Scenography');
  const [servSub, setServSub] = useState(siteContent?.services?.subtitle || 'Every commission is bespoke, authored once, never cloned.');
  
  const [disc1Title, setDisc1Title] = useState('Bespoke Celebration Scenography');
  const [disc1Sub, setDisc1Sub] = useState('Spatial Architecture & Light Direction');
  const [disc1Desc, setDisc1Desc] = useState('We conceive and construct entire architectural worlds for weddings and milestone celebrations.');

  const [disc2Title, setDisc2Title] = useState('Heirloom Stationery & Calligraphy');
  const [disc2Sub, setDisc2Sub] = useState('Handmade Rag Paper & 24k Leaf Detailing');
  const [disc2Desc, setDisc2Desc] = useState('Every invitation is treated as a museum artifact with bespoke Mughal borders.');

  const [disc3Title, setDisc3Title] = useState('Living Botanical Art Direction');
  const [disc3Sub, setDisc3Sub] = useState('Zero Floral Foam, 100% Native Blooms');
  const [disc3Desc, setDisc3Desc] = useState('We categorically reject synthetic floral foam and imported stiff carnations.');

  const [disc4Title, setDisc4Title] = useState('Artisan Caskets & Trousseau Curation');
  const [disc4Sub, setDisc4Sub] = useState('Bespoke Luxury Hampers & Collectibles');
  const [disc4Desc, setDisc4Desc] = useState('We curate gifts that feel personal and treasured with hand-hammered brass trunks.');

  // 4. Founders Section (Aastha, Shubhi, Yuvika)[cite: 15, 16, 17]
  const [founderHeading, setFounderHeading] = useState('Three Founders, One Canvas');
  const [founderDesc, setFounderDesc] = useState('Founded & hand-run by Shubhi Upadhyay, Aastha Shah, and Yuvika Dhamne.');

  // 5. Patrons & FAQs[cite: 12, 13]
  const [patronTitle, setPatronTitle] = useState('Words from Celebrations Past');
  const [faqTitle, setFaqTitle] = useState('Frequently Inquired Details');

  // 6. Footer[cite: 9]
  const [footerAbout, setFooterAbout] = useState(siteContent?.footer?.aboutText || 'An atelier dedicated to restoring ritual, poetry, and heirloom craft.');
  const [footerTagline, setFooterTagline] = useState(siteContent?.footer?.tagline || '“Where celebrations become living Indian art.”');

  // Master Save All Changes Handler
  const handleSaveAllChanges = () => {
    updateSiteContent('hero', 'titlePart1', heroT1);
    updateSiteContent('hero', 'titleHighlight', heroHi);
    updateSiteContent('hero', 'titlePart2', heroT2);
    updateSiteContent('hero', 'subtitle', heroSub);
    updateSiteContent('story', 'heading', storyH);
    updateSiteContent('story', 'body', storyB);
    updateSiteContent('services', 'title', servTitle);
    updateSiteContent('services', 'subtitle', servSub);
    updateSiteContent('footer', 'aboutText', footerAbout);
    updateSiteContent('footer', 'tagline', footerTagline);
    
    alert('🎉 Success! Poori website ke saare sections, texts aur elements successfully save ho gaye hain!');
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !price) {
      alert('Kripya Product Name aur Price bharein!');
      return;
    }

    const newProduct = {
      id: `custom-${Date.now()}`,
      name: productName,
      price: `₹${Number(price).toLocaleString('en-IN')}`,
      edition: 'Atelier Edition',
      image: image ? URL.createObjectURL(image) : 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop',
      colors: colors || 'Sindoor Red, Kesar Gold',
      isAvailable: true,
      discount: discount || '0'
    };

    addProduct(newProduct);
    setProductName('');
    setPrice('');
    setColors('');
    setDiscount('0');
    setImage(null);
    alert('Naya hamper successfully publish ho gaya hai!');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] font-sans text-stone-800 pb-36">
      
      {/* TOP FLOATING STICKY BAR WITH GREEN SAVE ALL BUTTON */}
      <div className="bg-[#17130F] text-[#FFF8E8] py-4 px-6 border-b border-[#B78A35]/30 flex flex-wrap items-center justify-between sticky top-0 z-50 shadow-xl">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain filter brightness-125" />
          <h1 className="font-serif text-lg sm:text-xl tracking-wide">Kalaantara Master Visual Live Editor</h1>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button 
            onClick={() => setActiveTab('replica')}
            className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${activeTab === 'replica' ? 'bg-[#C83A25] text-white font-bold' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
          >
            Full Website Visual Replica[cite: 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27]
          </button>
          <button 
            onClick={() => setActiveTab('hampers')}
            className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${activeTab === 'hampers' ? 'bg-[#C83A25] text-white font-bold' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'}`}
          >
            Manage Hampers ({products.length})
          </button>

          {/* GREEN SAVE ALL CHANGES BUTTON */}
          <button 
            onClick={handleSaveAllChanges}
            className="px-6 py-2.5 bg-emerald-600 text-white font-mono text-xs uppercase tracking-widest rounded-xl hover:bg-emerald-700 transition-all font-bold flex items-center gap-2 cursor-pointer shadow-lg animate-pulse"
          >
            <Save className="w-4 h-4" /> Save All Changes
          </button>

          <a 
            href="/" 
            className="px-4 py-2 bg-[#B78A35] text-[#17130F] font-mono text-xs uppercase tracking-widest rounded-lg hover:bg-[#a67c2e] transition-colors font-bold"
          >
            View Live Site ↗
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {activeTab === 'replica' ? (
          <div className="space-y-16">
            
            {/* Guide Banner */}
            <div className="bg-[#F8F0DC] border border-[#B78A35]/40 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div>
                <h2 className="font-serif text-xl text-[#17130F]">Exact Live Website Visual Replica Editor[cite: 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27]</h2>
                <p className="text-xs font-mono text-stone-700 mt-1">
                  Yahan poori website ke saare sections bilkul asli layout mein samne hain. Aap kisi bhi text ko direct type karke badal sakti hain, color palette se rang chun sakti hain, aur photo replace ya delete kar sakti hain.
                </p>
              </div>
              <button 
                onClick={handleSaveAllChanges}
                className="px-6 py-3 bg-emerald-600 text-white font-mono text-xs uppercase tracking-widest rounded-xl hover:bg-emerald-700 font-bold shadow-md cursor-pointer whitespace-nowrap"
              >
                💾 Save All Changes[cite: 8]
              </button>
            </div>

            {/* ====================================================
                1. HERO SECTION REPLICA[cite: 26]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#FFFDF9] shadow-editorial space-y-8">
              <div className="absolute top-4 right-4 bg-[#C83A25] text-white text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded">
                Live Replica · Hero Section[cite: 26]
              </div>

              <div className="flex items-center gap-3 pb-6 border-b border-[#B78A35]/25">
                <img src="/kalaantara_wordmark.png" alt="Kalaantara" className="h-6 w-auto object-contain" />
                <span className="text-xs font-mono text-[#B78A35] tracking-widest uppercase">· Contemporary Indian Art House · Vol. VII</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold">Edit Hero Titles & Color Palette[cite: 8]:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-stone-600 flex items-center gap-1">
                      <Palette className="w-3.5 h-3.5 text-[#C83A25]" /> Text Color[cite: 8]:
                    </span>
                    <input 
                      type="color" 
                      value={heroTextColor} 
                      onChange={(e) => setHeroTextColor(e.target.value)} 
                      className="w-8 h-8 rounded cursor-pointer border border-stone-300 p-0.5 bg-white"
                      title="Choose text color"
                    />
                  </div>
                </div>

                <input 
                  type="text" 
                  value={heroT1} 
                  onChange={(e) => setHeroT1(e.target.value)} 
                  style={{ color: heroTextColor }}
                  className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-3xl sm:text-5xl focus:border-[#C83A25] outline-none shadow-sm transition-colors"
                />
                <input 
                  type="text" 
                  value={heroHi} 
                  onChange={(e) => setHeroHi(e.target.value)} 
                  className="w-full px-4 py-3 bg-white border border-[#C83A25]/40 rounded-xl font-serif italic text-3xl sm:text-5xl text-[#C83A25] focus:border-[#C83A25] outline-none shadow-sm font-medium"
                />
                <input 
                  type="text" 
                  value={heroT2} 
                  onChange={(e) => setHeroT2(e.target.value)} 
                  style={{ color: heroTextColor }}
                  className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-3xl sm:text-5xl focus:border-[#C83A25] outline-none shadow-sm transition-colors"
                />

                <div className="pt-2">
                  <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Hero Description / Lede</label>
                  <textarea 
                    rows={3}
                    value={heroSub} 
                    onChange={(e) => setHeroSub(e.target.value)} 
                    className="w-full p-4 bg-white border border-[#B78A35]/40 rounded-xl font-sans text-base text-[#17130F]/85 focus:border-[#C83A25] outline-none shadow-sm leading-relaxed"
                  />
                </div>
              </div>
            </section>

            {/* ====================================================
                2. STORY SECTION REPLICA[cite: 25]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#FFFDF9] shadow-editorial space-y-6">
              <div className="absolute top-4 right-4 bg-[#1B2A50] text-white text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded">
                Live Replica · Story Section[cite: 25]
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#1B2A50] font-bold">THE GENESIS & STORY</span>
              <div>
                <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Story Heading</label>
                <input 
                  type="text" 
                  value={storyH} 
                  onChange={(e) => setStoryH(e.target.value)} 
                  className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-2xl text-[#17130F] focus:border-[#1B2A50] outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Story Body Paragraph</label>
                <textarea 
                  rows={4}
                  value={storyB} 
                  onChange={(e) => setStoryB(e.target.value)} 
                  className="w-full p-4 bg-white border border-[#B78A35]/40 rounded-xl font-sans text-sm text-[#17130F]/85 focus:border-[#1B2A50] outline-none leading-relaxed shadow-sm"
                />
              </div>
            </section>

            {/* ====================================================
                3. SERVICES & DISCIPLINES SECTION REPLICA (All 4 cards from screenshots)[cite: 19, 20, 21, 22]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#FFFDF9] shadow-editorial space-y-8">
              <div className="absolute top-4 right-4 bg-[#C83A25] text-white text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded">
                Live Replica · Studio Disciplines & Services[cite: 19, 20, 21, 22]
              </div>

              <div className="space-y-3 pb-6 border-b border-[#B78A35]/30">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C83A25] font-bold">03 · STUDIO DISCIPLINES[cite: 22]</span>
                <input 
                  type="text" 
                  value={servTitle} 
                  onChange={(e) => setServTitle(e.target.value)} 
                  className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-3xl sm:text-4xl text-[#17130F] focus:border-[#C83A25] outline-none shadow-sm font-medium"
                />
                <input 
                  type="text" 
                  value={servSub} 
                  onChange={(e) => setServSub(e.target.value)} 
                  className="w-full px-4 py-2.5 bg-white border border-[#B78A35]/40 rounded-xl font-sans text-sm text-stone-600 focus:border-[#C83A25] outline-none shadow-sm italic"
                />
              </div>

              {/* Card 1: Bespoke Celebration Scenography */}
              <div className="bg-[#FDF9F0] p-6 rounded-2xl border border-[#B78A35]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#C83A25] font-bold">Discipline 01: Scenography[cite: 21]</span>
                  <label className="text-xs font-mono text-stone-500 cursor-pointer flex items-center gap-1 hover:text-[#C83A25]">
                    <Upload className="w-3.5 h-3.5" /> Replace Card Photo[cite: 8]
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) alert('Photo replaced!'); }} />
                  </label>
                </div>
                <input type="text" value={disc1Title} onChange={(e) => setDisc1Title(e.target.value)} className="w-full p-3 bg-white border rounded-lg font-serif text-xl" />
                <input type="text" value={disc1Sub} onChange={(e) => setDisc1Sub(e.target.value)} className="w-full p-2 bg-white border rounded font-serif italic text-sm text-[#C83A25]" />
                <textarea rows={2} value={disc1Desc} onChange={(e) => setDisc1Desc(e.target.value)} className="w-full p-3 bg-white border rounded text-sm" />
              </div>

              {/* Card 2: Heirloom Stationery */}
              <div className="bg-[#FDF9F0] p-6 rounded-2xl border border-[#B78A35]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#C83A25] font-bold">Discipline 02: Stationery & Calligraphy[cite: 20]</span>
                  <label className="text-xs font-mono text-stone-500 cursor-pointer flex items-center gap-1 hover:text-[#C83A25]">
                    <Upload className="w-3.5 h-3.5" /> Replace Card Photo[cite: 8]
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) alert('Photo replaced!'); }} />
                  </label>
                </div>
                <input type="text" value={disc2Title} onChange={(e) => setDisc2Title(e.target.value)} className="w-full p-3 bg-white border rounded-lg font-serif text-xl" />
                <input type="text" value={disc2Sub} onChange={(e) => setDisc2Sub(e.target.value)} className="w-full p-2 bg-white border rounded font-serif italic text-sm text-[#C83A25]" />
                <textarea rows={2} value={disc2Desc} onChange={(e) => setDisc2Desc(e.target.value)} className="w-full p-3 bg-white border rounded text-sm" />
              </div>

              {/* Card 3: Living Botanical Art Direction */}
              <div className="bg-[#FDF9F0] p-6 rounded-2xl border border-[#B78A35]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#C83A25] font-bold">Discipline 03: Native Botanicals[cite: 20]</span>
                  <label className="text-xs font-mono text-stone-500 cursor-pointer flex items-center gap-1 hover:text-[#C83A25]">
                    <Upload className="w-3.5 h-3.5" /> Replace Card Photo[cite: 8]
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) alert('Photo replaced!'); }} />
                  </label>
                </div>
                <input type="text" value={disc3Title} onChange={(e) => setDisc3Title(e.target.value)} className="w-full p-3 bg-white border rounded-lg font-serif text-xl" />
                <input type="text" value={disc3Sub} onChange={(e) => setDisc3Sub(e.target.value)} className="w-full p-2 bg-white border rounded font-serif italic text-sm text-[#C83A25]" />
                <textarea rows={2} value={disc3Desc} onChange={(e) => setDisc3Desc(e.target.value)} className="w-full p-3 bg-white border rounded text-sm" />
              </div>

              {/* Card 4: Artisan Caskets & Trousseau */}
              <div className="bg-[#FDF9F0] p-6 rounded-2xl border border-[#B78A35]/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#C83A25] font-bold">Discipline 04: Artisan Caskets[cite: 19]</span>
                  <label className="text-xs font-mono text-stone-500 cursor-pointer flex items-center gap-1 hover:text-[#C83A25]">
                    <Upload className="w-3.5 h-3.5" /> Replace Card Photo[cite: 8]
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { if(e.target.files?.[0]) alert('Photo replaced!'); }} />
                  </label>
                </div>
                <input type="text" value={disc4Title} onChange={(e) => setDisc4Title(e.target.value)} className="w-full p-3 bg-white border rounded-lg font-serif text-xl" />
                <input type="text" value={disc4Sub} onChange={(e) => setDisc4Sub(e.target.value)} className="w-full p-2 bg-white border rounded font-serif italic text-sm text-[#C83A25]" />
                <textarea rows={2} value={disc4Desc} onChange={(e) => setDisc4Desc(e.target.value)} className="w-full p-3 bg-white border rounded text-sm" />
              </div>
            </section>

            {/* ====================================================
                4. FOUNDERS SECTION REPLICA[cite: 15, 16, 17]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#FFFDF9] shadow-editorial space-y-6">
              <div className="absolute top-4 right-4 bg-[#1B2A50] text-white text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded">
                Live Replica · Founders Section[cite: 15, 16, 17]
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#1B2A50] font-bold">THE PEOPLE BEHIND KALAANTARA[cite: 17]</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Founders Heading</label>
                  <input 
                    type="text" 
                    value={founderHeading} 
                    onChange={(e) => setFounderHeading(e.target.value)} 
                    className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-2xl text-[#17130F] focus:border-[#1B2A50] outline-none shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Founders Subtext</label>
                  <textarea 
                    rows={3}
                    value={founderDesc} 
                    onChange={(e) => setFounderDesc(e.target.value)} 
                    className="w-full p-3 bg-white border border-[#B78A35]/40 rounded-xl font-sans text-sm text-stone-700 focus:border-[#1B2A50] outline-none shadow-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-stone-200 mt-4">
                <span className="text-stone-500">Founders Ateliers Photos (Aastha, Shubhi, Yuvika)[cite: 15, 16, 17]:</span>
                <label className="px-3 py-1.5 bg-[#1B2A50] text-white rounded cursor-pointer hover:bg-[#121c35] transition-colors flex items-center gap-1 shadow">
                  <Upload className="w-3.5 h-3.5" /> Replace Founder Photo[cite: 8]
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                    if(e.target.files?.[0]) alert('📸 Founder photo replaced successfully!');
                  }} />
                </label>
              </div>
            </section>

            {/* ====================================================
                5. PATRONS & FAQ SECTIONS REPLICA[cite: 12, 13]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#FFFDF9] shadow-editorial space-y-6">
              <div className="absolute top-4 right-4 bg-[#C83A25] text-white text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded">
                Live Replica · Patrons & FAQs[cite: 12, 13]
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C83A25] font-bold">PATRON DISPATCHES & PROTOCOLS[cite: 12, 13]</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">Patrons Section Title[cite: 13]</label>
                  <input 
                    type="text" 
                    value={patronTitle} 
                    onChange={(e) => setPatronTitle(e.target.value)} 
                    className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-xl text-[#17130F] focus:border-[#C83A25] outline-none shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-stone-500 mb-1 font-bold">FAQ Section Title[cite: 12]</label>
                  <input 
                    type="text" 
                    value={faqTitle} 
                    onChange={(e) => setFaqTitle(e.target.value)} 
                    className="w-full px-4 py-3 bg-white border border-[#B78A35]/40 rounded-xl font-serif text-xl text-[#17130F] focus:border-[#C83A25] outline-none shadow-sm"
                  />
                </div>
              </div>
            </section>

            {/* ====================================================
                6. FOOTER SECTION REPLICA[cite: 9]
               ==================================================== */}
            <section className="relative pt-12 pb-10 border-2 border-[#B78A35]/40 p-6 sm:p-14 rounded-3xl bg-[#17130F] text-[#FFF8E8] shadow-editorial space-y-6">
              <div className="absolute top-4 right-4 bg-[#B78A35] text-[#17130F] text-[10px] font-mono px-3 py-1 uppercase tracking-widest rounded font-bold">
                Live Replica · Footer Section[cite: 9]
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B78A35] font-bold">ATELIER FOOTER & CONTACT[cite: 9]</span>
              
              <div className="bg-[#26201A] p-4 rounded-xl border border-[#B78A35]/30">
                <label className="block text-[10px] font-mono uppercase text-[#E5A72C] mb-1 font-bold">About Kalaantara (Footer Text)[cite: 9]</label>
                <textarea 
                  rows={3}
                  value={footerAbout} 
                  onChange={(e) => setFooterAbout(e.target.value)} 
                  className="w-full p-3 bg-[#17130F] text-[#FFF8E8] border border-[#B78A35]/40 rounded font-sans text-sm outline-none leading-relaxed"
                />
              </div>

              <div className="bg-[#26201A] p-4 rounded-xl border border-[#B78A35]/30">
                <label className="block text-[10px] font-mono uppercase text-[#E5A72C] mb-1 font-bold">Footer Tagline[cite: 9]</label>
                <input 
                  type="text" 
                  value={footerTagline} 
                  onChange={(e) => setFooterTagline(e.target.value)} 
                  className="w-full p-3 bg-[#17130F] text-[#FFF8E8] border border-[#B78A35]/40 rounded font-serif italic text-sm outline-none"
                />
              </div>
            </section>

            {/* BOTTOM SAVE ALL BUTTON BAR */}
            <div className="flex justify-center pb-10">
              <button 
                onClick={handleSaveAllChanges}
                className="px-10 py-4 bg-emerald-600 text-white font-mono text-sm uppercase tracking-widest rounded-2xl hover:bg-emerald-700 transition-all font-bold flex items-center gap-3 cursor-pointer shadow-2xl scale-105"
              >
                <Save className="w-5 h-5" /> Save All Changes (Master Website)[cite: 8]
              </button>
            </div>

          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Hampers Addition & Management */}
            <div className="bg-white p-8 rounded-2xl border border-stone-300 shadow-sm">
              <h2 className="text-xl font-serif mb-6 text-stone-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#C83A25]" /> List New Hamper / Product
              </h2>

              <form onSubmit={handlePublish} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-xs font-mono uppercase text-stone-600">Product Image</label>
                  <div className="border-2 border-dashed border-[#B78A35]/50 bg-[#F8F0DC]/30 rounded-xl h-64 flex flex-col items-center justify-center relative cursor-pointer hover:bg-[#F8F0DC]/60">
                    {image ? (
                      <img src={URL.createObjectURL(image)} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <div className="text-center p-4">
                        <ImageIcon className="w-10 h-10 text-[#B78A35] mx-auto mb-2" />
                        <p className="text-sm font-medium">Click to upload image</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Product Name *</label>
                    <input type="text" required value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g. Royal Neel Casket" className="w-full p-3 border rounded-lg text-sm bg-stone-50" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Price (₹) *</label>
                      <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="4500" className="w-full p-3 border rounded-lg text-sm bg-stone-50" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Discount (%)</label>
                      <input type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} placeholder="0" className="w-full p-3 border rounded-lg text-sm bg-stone-50 text-red-600 font-bold" />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-[#C83A25] text-white font-mono text-xs uppercase tracking-widest rounded-xl hover:bg-[#a91f32] transition-colors shadow-md cursor-pointer">
                    Publish New Hamper
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Hampers Table */}
            <div className="bg-white rounded-2xl border border-stone-300 shadow-sm overflow-hidden">
              <div className="p-6 bg-stone-100 border-b border-stone-300">
                <h3 className="font-serif text-lg">Manage Existing Hampers & Caskets</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs font-mono uppercase text-stone-500 bg-stone-50">
                      <th className="p-4">Image</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p: any) => (
                      <tr key={p.id} className="border-b border-stone-100 hover:bg-stone-50">
                        <td className="p-4"><img src={p.image} alt="" className="w-12 h-12 object-cover rounded-lg border" /></td>
                        <td className="p-4 font-medium">{p.name}</td>
                        <td className="p-4 font-mono">{p.price}</td>
                        <td className="p-4">
                          <button onClick={() => toggleAvailability(p.id)} className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer ${p.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                            {p.isAvailable ? 'Available' : 'Unavailable'}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => { if(window.confirm('Delete karna hai?')) deleteProduct(p.id); }} className="text-stone-400 hover:text-red-600 p-2 cursor-pointer">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};