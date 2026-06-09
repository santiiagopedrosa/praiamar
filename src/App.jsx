import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Tide from './components/Tide.jsx';
import About from './components/About.jsx';
import Menu from './components/Menu.jsx';
import Reviews from './components/Reviews.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Tide top="var(--bay)" bottom="var(--sand)" />
      <About />
      <Tide top="var(--sand)" bottom="var(--slate)" />
      <Menu />
      <Tide top="var(--slate)" bottom="var(--sand)" />
      <Reviews />
      <Tide top="var(--sand)" bottom="var(--bay)" />
      <Visit />
      <Footer />
    </>
  );
}
