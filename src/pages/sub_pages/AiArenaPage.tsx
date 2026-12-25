import "../../page_css/arena.css";
import Background from "../../components/sub_components/aiBackground";
import Header from "../../components/sub_components/aiHeader";
import Hero from "../../components/sub_components/aiHero";
import Rounds from "../../components/sub_components/aiRound";
import TryArena from "../../components/sub_components/aiTryArena";
import {
  Rules,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/aiSections";

export default function AiArenaPage() {
  return (
    <div className="ai-page min-h-screen" id="top">
      <Background />
      <Header />
      <main>
        <Hero />
        <Rounds />
        <TryArena />
        <Rules />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
