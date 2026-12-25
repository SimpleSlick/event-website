import "../../page_css/webReplication.css";
import Background from "../../components/sub_components/webBackground";
import Header from "../../components/sub_components/webHeader";
import Hero from "../../components/sub_components/webHero";
import Compare from "../../components/sub_components/webCompare";
import {
  Rounds,
  Rules,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/webSections";
export default function WebReplicationPage() {
  return (
    <div className="wr min-h-screen" id="top">
      <Background />
      <Header />
      <main>
        <Hero />
        <Rounds />
        <Compare />
        <Rules />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
