import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./pages/LoadingScreen";
import HomePage from "./pages/homePage";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen">
      <HomePage />

      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>
    </div>
  );
}
