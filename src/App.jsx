import Grain from './components/Grain.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import NameStory from './components/NameStory.jsx';
import Productions from './components/Productions.jsx';
import MembersCarousel from './components/MembersCarousel.jsx';
import Repertoire from './components/Repertoire.jsx';
import Links from './components/Links.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Grain />
      <Header />
      <Hero />
      <About />
      <NameStory />
      <Productions />
      <MembersCarousel />
      <Repertoire />
      <Links />
      <Footer />
    </>
  );
}
