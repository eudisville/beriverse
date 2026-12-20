import React from 'react'
import Nav from '../components/Nav'
import MediaSection from '../components/MediaSection'
import serveurs from "../assets/hero.jpg";
import Join from '../components/Join';
import News from '../components/News';
import Team from "../assets/team.jpg";
import Clients from '../components/Clients';
import Footer from '../components/Footer';

function RsePage() {
  return (
    <div>
      <Nav />

        <MediaSection
            id="centres-de-donnees"
            image={serveurs}
            imageAlt="Baie de serveurs avec câbles réseau turquoise"
            title="La technologie au service d'un avenir plus inclusif"
            paragraphs={[
              "Chez Beriverse, nous croyons que le progrès technologique doit profiter à tous. À travers nos programmes, nous mettons notre expertise, nos ressources et nos partenariats au service d'initiatives qui favorisent l'accès au numérique, le développement des compétences et l'émergence de nouvelles opportunités. Parce que construire l'avenir, c'est aussi veiller à ce que chacun puisse y prendre part.",
        ]}
        />

        <Clients />
        <Join image={Team} />
        <News />
        <Footer />
    </div>
  )
}

export default RsePage
