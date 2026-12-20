import Nav from "../components/Nav";
import ServicesHeader from "../components/ServicesHeader";
import MediaSection from "../components/MediaSection";
import ServicesCatalog from "../components/ServicesCatalog";
import Footer from "../components/Footer";
import serveurs from "../assets/wom.jpg"; // ← ton image
import Clients from "../components/Clients";
import Services from "../components/Services";
import TS from "../assets/ts.jpg"
import Join from "../components/Join";
import News from "../components/News";
import Team from "../assets/mkd.jpg"

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>

        <MediaSection
          id="centres-de-donnees"
          image={serveurs}
          imageAlt=""
          title="Explorez nos expertises. Imaginez les possibilités"
          paragraphs={[
            "Chez Beriverse, nous combinons technologie, expertise et créativité pour accompagner les entreprises et les particuliers. De la conception de solutions numériques à la formation, nous développons des réponses concrètes pour simplifier les processus, renforcer les compétences et créer de nouvelles opportunités.",

            "Notre approche repose sur la compréhension de vos enjeux et la recherche de solutions adaptées à vos objectifs. Nous associons expertise technique, vision stratégique et innovation pour vous aider à gagner en efficacité, à révéler votre potentiel et à créer durablement de la valeur.",
          ]}
        />

        <ServicesHeader />

        <ServicesCatalog />

        <Clients />

        <Services title="Des projets qui ont propulsé nos clients" button="Voir nos réalisations" href="https://www.behance.net/beriversestudio" image={TS} />

        <Join image={Team} />
        <News />
      </main>
      <Footer />
    </>
  );
}