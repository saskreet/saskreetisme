import Hero from './components/Hero';
import About from './components/About';
import MusicSection from './components/Music';
import Videos from './components/Videos';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen milky-surface text-slate-900">
      <Navigation />
      <Hero />
      <MusicSection />
      <Videos />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
