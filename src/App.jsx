import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ONama from './components/ONama';
import Rezultati from './components/Rezultati';
import Treneri from './components/Treneri';
import Treninzi from './components/Treninzi';
import Kontakt from './components/Kontakt';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ONama />
        <Rezultati />
        <Treneri />
        <Treninzi />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}

export default App;
