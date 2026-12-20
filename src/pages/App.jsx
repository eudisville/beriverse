import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Clients from "../components/Clients";
import Services from "../components/Services";
import Join from "../components/Join";
import News from "../components/News";
import Footer from "../components/Footer";
import WOM from "../assets/mas.jpg";
import ServicesPage from "./ServicesPage";
import RsePage from "./RsePage";
import IT from "../assets/it.jpg"
import "./styles/styles.css";

export default function App() {

  if (window.location.pathname === "/services") return <ServicesPage />;
  if (window.location.pathname === "/rse") return <RsePage />;

  return (
    <>
      <Nav />
      <main>
        {/* Place ton image dans /public/hero.jpg */}
        <Hero image="/hero.jpg" />
        <About />
        <Services title="La technologie, l’intelligence et la créativité au cœur de votre transformation." button="Nos services" href="/services" image={IT} />
        <Clients />
        {/* Place la photo d'équipe dans /public/team.jpg */}
        <Join image={WOM} />
        <News />
      </main>
      <Footer />
    </>
  );
}