import { useEffect, useState } from "react";

export default function useGSAP() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      setLoaded(true);
      return;
    }

    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = src;

        script.onload = resolve;
        script.onerror = reject;

        document.head.appendChild(script);
      });
    };

    const initGSAP = async () => {
      try {
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        );

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        );

        window.gsap.registerPlugin(window.ScrollTrigger);

        setLoaded(true);
      } catch (error) {
        console.error("Failed to load GSAP", error);
      }
    };

    initGSAP();
  }, []);

  return loaded;
}