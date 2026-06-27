import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import Footer from './components/Footer';
import TrendingPlants from './sections/TrendingPlants';
import TopSellingPlants from './sections/TopSellingPlants';
import Reviews from './sections/Reviews';
import O2Plants from './sections/O2Plants';

function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <HeroBanner />
        <TrendingPlants />
        <TopSellingPlants />
        <Reviews />
        <O2Plants />
      </main>
      <Footer />
    </div>
  );
}

export default App;
