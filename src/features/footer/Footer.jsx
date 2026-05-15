import { useEffect, useRef } from "react";

import {
  Mail,
  ExternalLink,
  Cat,
  Bird,
} from "lucide-react";

import Magnetic from "../../components/common/Magnetic";

export default function Footer({
  gsapLoaded,
}) {
  const footerRef = useRef(null);

  useEffect(() => {
    if (!gsapLoaded) return;

    window.gsap.fromTo(
      footerRef.current,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      }
    );
  }, [gsapLoaded]);

  return (
    <footer
      ref={footerRef}
      className="pb-12 pt-20 px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <Magnetic>
          <a
            href="mailto:hello@example.com"
            className="group inline-flex flex-col items-center gap-6 mb-20 cursor-pointer"
          >
            <span className="text-6xl md:text-[8rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 group-hover:from-indigo-400 group-hover:to-cyan-400 transition-all duration-500">
              Let's Talk.
            </span>

            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
              <Mail className="w-5 h-5 text-zinc-400 group-hover:text-white" />

              <span className="text-zinc-300 group-hover:text-white font-medium">
                hello@creator.dev
              </span>
            </div>
          </a>
        </Magnetic>

        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-zinc-500 text-sm gap-4">
          <p>
            © 2024 Creative Developer. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              <Bird className="w-4 h-4" />

              Twitter
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              <Cat className="w-4 h-4" />

              GitHub
            </a>

            <a
              href="#"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              Read.cv

              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}