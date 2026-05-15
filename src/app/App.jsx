import { useEffect } from 'react';

// --------------------------------------------------------------------
// components
import Grain from "../components/common/Grain";
import LoaderScreen from "../components/common/LoaderScreen";
import useGSAP from "../hooks/useGSAP";

// features
import Capabilities from '../features/capabilities/Capabilities';
import Footer from '../features/footer/Footer';
import Hero from "../features/hero/Hero";
import InteractiveDemo from '../features/interactive-demo/InteractiveDemo';
import Philosophy from "../features/philosophy/Philosophy";
// --------------------------------------------------------------------

export default function App() {
  const gsapLoaded = useGSAP();

  // Smooth scroll styles (emulating Lenis/Locomotive)
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    document.body.style.backgroundColor = '#050505';
    document.body.style.color = '#ffffff';
    document.body.style.fontFamily = 'Inter, system-ui, sans-serif';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-cyan-500/30 selection:text-cyan-200">
      <Grain />

      {!gsapLoaded ? (
        <LoaderScreen />
      ) : (
        <main className="relative z-10">
          <Hero gsapLoaded={gsapLoaded} />
          <Capabilities gsapLoaded={gsapLoaded} />
          <InteractiveDemo gsapLoaded={gsapLoaded} />
          <Philosophy gsapLoaded={gsapLoaded} />
          <Footer gsapLoaded={gsapLoaded} />
        </main>
      )}
    </div>
  );
}