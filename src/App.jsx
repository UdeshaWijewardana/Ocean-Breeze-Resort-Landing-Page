import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Highlights from './components/sections/Highlights';
import Experiences from './components/sections/Experiences';
import Stays from './components/sections/Stays';
import Testimonials from './components/sections/Testimonials';
import Gallery from './components/sections/Gallery';
import Contact from './components/sections/Contact';

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen flex flex-col relative w-full overflow-hidden bg-white text-slate-800 font-sans">
        <Navbar />

        <main className="flex-grow w-full">
          <Hero />
          <Highlights />
          <Experiences />
          <Stays />
          <Testimonials />
          <Gallery />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
