import Navbar from './components/Navbar.jsx';
import Hero, { TrustBar } from './components/Hero.jsx';
import Services from './components/Services.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import QuoteForm from './components/QuoteForm.jsx';
import About from './components/About.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <HowItWorks />
        <QuoteForm />
        <About />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
