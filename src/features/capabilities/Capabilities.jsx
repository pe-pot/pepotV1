import { useEffect, useRef } from "react";

import {
    Code2,
    Wand2,
    Gamepad2,
    Palette,
} from "lucide-react";

export default function Capabilities({
    gsapLoaded,
}) {
    const sectionRef = useRef(null);

    const capabilities = [
        {
            icon: <Code2 className="w-6 h-6" />,
            title: "Web App Solutions",
            desc: "Production-ready, highly interactive React and Next.js applications.",
        },

        {
            icon: <Wand2 className="w-6 h-6" />,
            title: "Motion Design",
            desc: "Award-winning GSAP choreography and fluid UI micro-interactions.",
        },

        {
            icon: <Gamepad2 className="w-6 h-6" />,
            title: "Game Development",
            desc: "WebGL and canvas-based interactive experiences and mini-games.",
        },

        {
            icon: <Palette className="w-6 h-6" />,
            title: "Web Design",
            desc: "Awwwards-level art direction, typography, and premium glassmorphic UI.",
        },
    ];

    useEffect(() => {
        if (!gsapLoaded) return;

        const cards =
            sectionRef.current.querySelectorAll(
                ".cap-card"
            );

        window.gsap.fromTo(
            cards,
            {
                y: 80,
                opacity: 0,
                scale: 0.95,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
            }
        );
    }, [gsapLoaded]);

    return (
        <section
            ref={sectionRef}
            className="py-32 px-6 relative"
        >
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-16">
                    Selected{" "}
                    <span className="text-zinc-500">
                        Capabilities
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {capabilities.map((cap, i) => (
                        <div
                            key={i}
                            className="cap-card group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition-colors duration-500 overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500" />

                            <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300 ease-out">
                                    {cap.icon}
                                </div>

                                <div>
                                    <h3 className="text-2xl font-medium text-white mb-3">
                                        {cap.title}
                                    </h3>

                                    <p className="text-zinc-400 font-light leading-relaxed">
                                        {cap.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}