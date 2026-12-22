import { useRef } from "react";
import "../../page_css/bgmi.css";
import Background from "../../components/sub_components/bgmiBackground";
import Header from "../../components/sub_components/bgmiHeader";
import Hero from "../../components/sub_components/bgmiHero";
import ShootLayer from "../../components/sub_components/shootlayer";
import {
  Flow, Points, Airdrop, Loot, Countdown, Register, Footer,
} from "../../components/sub_components/bgmiSections";

export default function BgmiPage() {
  const mainRef = useRef<HTMLElement>(null);
  return (
    <div className="bgmi min-h-screen overflow-x-hidden" id="top">
      <Background />
      <Header />
      <main ref={mainRef}>
        <Hero />
        <div className="bg-belt" />
        <Flow />
        <div className="bg-belt" />
        <Points />
        <Airdrop />
        <div className="bg-belt" />
        <Loot />
        <Countdown />
        <Register />
      </main>
      <Footer />
      <ShootLayer mainRef={mainRef} />
    </div>
  );
}