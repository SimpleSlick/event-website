import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/hero";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen">
      {/* ALWAYS mounted underneath - curtain reveals this, no pop */}
      <Hero />

      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>
    </div>
  );
}