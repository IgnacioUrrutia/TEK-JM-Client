import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { analytics } from './services/firebase';
import { logEvent } from 'firebase/analytics';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import About from './components/About/About';
import Metrics from './components/Metrics/Metrics';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Admin from './pages/Admin';
import './App.css';

function HomePage() {
  useEffect(() => {
    // Log page view en Analytics
    try {
      logEvent(analytics, 'page_view', {
        page_title: 'TEK JM - Inicio',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    } catch (error) {
      console.log('Analytics no configurado aún');
    }
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Metrics />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
