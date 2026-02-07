
import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Rooms from './sections/Rooms';
import Dining from './sections/Dining';
import Amenities from './sections/Amenities';
import Gallery from './sections/Gallery';
import Reservation from './sections/Reservation';

function App() {
  return (
    <SmoothScroll>
      <div className="bg-luxury-black min-h-screen text-white font-sans antialiased selection:bg-luxury-gold selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Rooms />
          <Dining />
          <Amenities />
          <Gallery />
          <Reservation />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
