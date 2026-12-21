import { useState } from "react";
import "../../page_css/bugHunt.css";
import CodeRain from "../../components/sub_components/CodeRain";
import Header from "../../components/sub_components/Header";
import Hero from "../../components/sub_components/Hero";
import SquashBugs from "../../components/sub_components/SquashBugs";
import {
  Rounds,
  Prizes,
  Countdown,
  Register,
  Footer,
} from "../../components/sub_components/Sections";
export default function BugHuntPage() {
  const [squashed, setSquashed] = useState(0);
  return (
    <div className="bh min-h-screen" id="top">
      <CodeRain />
      <Header squashed={squashed} />
      <main>
        <Hero />
        <Rounds />
        <Prizes />
        <Countdown />
        <Register />
      </main>
      <Footer />
      <SquashBugs onSquash={() => setSquashed((s) => s + 1)} />
    </div>
  );
}
