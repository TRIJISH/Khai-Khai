import React, { createContext, useContext, useEffect, useState } from 'react';

export interface PalaceConfig {
  brand: string;
  tagline: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  mapsQueryUrl: string;
}

const DEFAULT_CONFIG: PalaceConfig = {
  brand: 'KHAI KHAI',
  tagline: 'The Royal Taste of Bengal.',
  whatsapp: '919830098300',
  phone: '+91 33 4000 1890',
  email: 'concierge@khaikhaipalace.com',
  address: '14 Raja Nabakrishna Street, Sovabazar Heritage Quarter, Kolkata 700005',
  hours: 'Daily: 08:00 AM – 11:30 PM (Royal Bar until 01:00 AM)',
  instagramHandle: '@khaikhaipalace',
  instagramUrl: 'https://www.instagram.com/',
  facebookUrl: 'https://www.facebook.com/',
  youtubeUrl: 'https://www.youtube.com/',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Sovabazar+Rajbari+Kolkata',
};

const PalaceConfigContext = createContext<PalaceConfig>(DEFAULT_CONFIG);

export function PalaceConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<PalaceConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    let active = true;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.brand === 'string') {
          setConfig((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Fallback defaults already active
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PalaceConfigContext.Provider value={config}>
      {children}
    </PalaceConfigContext.Provider>
  );
}

export function usePalaceConfig(): PalaceConfig {
  return useContext(PalaceConfigContext);
}
