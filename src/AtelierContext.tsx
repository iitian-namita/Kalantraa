import React, { createContext, useContext, useState, useEffect } from 'react';
import { HAMPERS } from './data/content';

interface AtelierContextType {
  products: any[];
  addProduct: (product: any) => void;
  updateProduct: (id: string, updatedData: any) => void;
  deleteProduct: (id: string) => void;
  toggleAvailability: (id: string) => void;
  siteContent: any;
  updateSiteContent: (section: string, key: string, value: string) => void;
}

const AtelierContext = createContext<AtelierContextType | undefined>(undefined);

export const AtelierProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('kalaantara_hampers_sync');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return HAMPERS.map(h => ({
      id: h.id,
      name: h.name,
      price: h.price,
      edition: h.edition,
      image: h.image,
      colors: 'Sindoor Red, Kesar Gold',
      isAvailable: true,
      discount: '0'
    }));
  });

  const [siteContent, setSiteContent] = useState(() => {
    const savedText = localStorage.getItem('kalaantara_site_texts');
    if (savedText) {
      try { return JSON.parse(savedText); } catch (e) { console.error(e); }
    }
    return {
      hero: {
        titlePart1: "Where celebrations",
        titleHighlight: "become living",
        titlePart2: "Indian art.",
        subtitle: "In an age of generic banquet halls and synthetic floral arches, Kalaantara restores celebration to its sacred lineage: unhurried, hand-carved, starlit, and unapologetically rich in Indian artistic heritage."
      },
      story: {
        heading: "The Genesis of Desi Maximalism",
        body: "Born in the courtyards of Jaipur and the ateliers of New Delhi, Kalaantara is a rejection of sanitized, hotel-packaged celebrations. We believe Indian festivity is an immersive visual poetry."
      },
      experiences: {
        title: "Curated Immersion Experiences",
        subtitle: "Each experience is conceived as a collectible spatial suite — choreographed with indigenous acoustics, heritage aromas, and bespoke illumination."
      },
      services: {
        title: "Atelier Services & Scenography",
        subtitle: "Every commission is bespoke, authored once, never cloned."
      },
      footer: {
        aboutText: "An atelier dedicated to restoring ritual, poetry, and heirloom craft to contemporary Indian celebrations. Zero synthetic floral foam. One hundred percent living heritage.",
        tagline: "“Where celebrations become living Indian art.”"
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('kalaantara_hampers_sync', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kalaantara_site_texts', JSON.stringify(siteContent));
  }, [siteContent]);

  const addProduct = (newProd: any) => {
    setProducts([newProd, ...products]);
  };

  const updateProduct = (id: string, updatedData: any) => {
    setProducts(products.map((p: any) => p.id === id ? { ...p, ...updatedData } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p: any) => p.id !== id));
  };

  const toggleAvailability = (id: string) => {
    setProducts(products.map((p: any) => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p));
  };

  const updateSiteContent = (section: string, key: string, value: string) => {
    setSiteContent((prev: any) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  return (
    <AtelierContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, toggleAvailability, siteContent, updateSiteContent }}>
      {children}
    </AtelierContext.Provider>
  );
};

export const useAtelier = () => {
  const context = useContext(AtelierContext);
  if (!context) throw new Error('useAtelier must be used within an AtelierProvider');
  return context;
};