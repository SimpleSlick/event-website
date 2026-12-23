import "../../page_css/reel.css";
import Background from "../../components/sub_components/reelBackground";
import Header from "../../components/sub_components/reelHeader";
import Hero from "../../components/sub_components/reelHero";
import Timeline from "../../components/sub_components/reelTimeline";
import {
  Flow,
  Judge,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/reelSections";

export default function ReelMakingPage() {
  return (
    <div className="rm min-h-screen" id="top">
      <Background />
      <Header />
      <main>
        <Hero />
        <Flow />
        <Timeline />
        <Judge />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
