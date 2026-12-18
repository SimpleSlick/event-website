import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./pages/LoadingScreen";
import HomePage from "./pages/homePage";
import LiquidBackground from "./components/liquidBackground";
import GoldRainfall from "./components/GoldRainFall";
import Navbar from "./components/navbar";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen">
      <LiquidBackground />

      {!loading && <GoldRainfall />}
      {!loading && <Navbar />}

      <div className="relative z-10">
        <HomePage />
      </div>

      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>
    </div>
  );
}