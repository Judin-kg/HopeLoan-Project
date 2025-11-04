import logo from './logo.svg';
import './App.css';
import Navabar from './components/Navabar';
import Home from './Home';
import Faqs from './components/Faqs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import ServicePage from './components/ServicePage';
import HomePage from './components/HomePage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppChat from './components/WhatsAppChat';
import LearnMore from './components/LearnMore';



function App() {
  return (
    <div className="App">
       
        <Navabar/>
        <HomePage />
        <About/>
        <LearnMore />
        <ServicePage />
        
        <Testimonials />
        <Contact />
        <Faqs />
        <Footer />
        <WhatsAppChat />

    </div>
  );
}

export default App;


