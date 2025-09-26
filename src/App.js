import React, { useState } from 'react';
import './App.css';

// Import all the final components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import WelcomeSection from './components/WelcomeSection';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import Facility from './components/Facility';
import CallToAction from './components/CallToAction';
import InstagramFeed from './components/InstagramFeed';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="App">
      <Header onMenuClick={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />
      <main>
        <HeroSection />
        <WelcomeSection />
        <Programs />
        <WhyChooseUs />
        <Facility />
        <CallToAction />
        <InstagramFeed />
        <Testimonials />
        <FAQ />
        <ContactUs />
      </main>
      <Footer />
    </div>
  );
}

export default App;