import "../../page_css/trading.css";
import Background from "../../components/sub_components/tradingBackground";
import Header from "../../components/sub_components/tradingHeader";
import Hero from "../../components/sub_components/tradingHero";
import Simulator from "../../components/sub_components/tradingSimulator";
import {
  How,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/tradingSection";

export default function DummyTradingPage() {
  return (
    <div className="dt min-h-screen" id="top">
      <Background />
      <Header />
      <main>
        <Hero />
        <Simulator />
        <How />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
