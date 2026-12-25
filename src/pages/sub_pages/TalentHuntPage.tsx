import "../../page_css/talent.css";
import Background from "../../components/sub_components/talentBackground";
import Header from "../../components/sub_components/talentHeader";
import Hero from "../../components/sub_components/talentHero";
import ClapMeter from "../../components/sub_components/talentClapMeter";
import {
  Rounds,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/talentSections";

export default function TalentHuntPage() {
  return (
    <div className="th min-h-screen" id="top">
      <Background />
      <Header />
      <main>
        <Hero />
        <Rounds />
        <ClapMeter />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
