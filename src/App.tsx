import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PalaceConfigProvider } from './context/PalaceConfigContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ReceptionPage } from './pages/ReceptionPage';
import { RestaurantPage } from './pages/RestaurantPage';
import { BarPage } from './pages/BarPage';
import { WeddingHallPage } from './pages/WeddingHallPage';
import { ClubBuffetPage } from './pages/ClubBuffetPage';
import { StoryPage } from './pages/StoryPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <PalaceConfigProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reception" element={<ReceptionPage />} />
            <Route path="/restaurant" element={<RestaurantPage />} />
            <Route path="/bar" element={<BarPage />} />
            <Route path="/wedding-hall" element={<WeddingHallPage />} />
            <Route path="/club-buffet" element={<ClubBuffetPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </PalaceConfigProvider>
  );
}
