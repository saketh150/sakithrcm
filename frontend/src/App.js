import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Toaster } from 'sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ContactFormModal from './components/ContactFormModal';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ClearClaimPage from './pages/ClearClaimPage';
import SpecialtiesPage from './pages/SpecialtiesPage';
import PricingPage from './pages/PricingPage';
import CompliancePage from './pages/CompliancePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogArticlePage from './pages/BlogArticlePage';
import '@/App.css';

function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="App bg-[#0A1628] min-h-screen">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/clearclaim" element={<ClearClaimPage />} />
          <Route path="/specialties" element={<SpecialtiesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/compliance" element={<CompliancePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogArticlePage />} />
        </Routes>
        <Footer />
        <FloatingCTA onClick={() => setContactModalOpen(true)} />
        <ContactFormModal open={contactModalOpen} onOpenChange={setContactModalOpen} />
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;