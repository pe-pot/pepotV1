import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

import Magnetic from "../../components/common/Magnetic";

export default function Hero({ gsapLoaded }) {
    const textRef = useRef(null);
    const glowRef = useRef(null);

    useEffect(() => {
        if (!gsapLoaded) return;

        const lines =
            textRef.current.querySelectorAll(".reveal-text");

        window.gsap.fromTo(
            lines,
            {
                y: 50,
                opacity: 0,
                filter: "blur(10px)",
            },
            {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1.2,
                stagger: 0.15,
                ease: "power4.out",
                delay: 0.2,
            }
        );

        window.gsap.to(glowRef.current, {
            scale: 1.1,
            opacity: 0.6,
            duration: 4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
        });

        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;

            const x =
                (e.clientX / innerWidth - 0.5) * 40;

            const y =
                (e.clientY / innerHeight - 0.5) * 40;

            window.gsap.to(glowRef.current, {
                x,
                y,
                duration: 2,
                ease: "power2.out",
            });
        };

        window.addEventListener(
            "mousemove",
            handleMouseMove
        );

        return () => {
            window.removeEventListener(
                "mousemove",
                handleMouseMove
            );
        };
    }, [gsapLoaded]);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
            <div
                ref={glowRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full blur-[120px] opacity-40 pointer-events-none mix-blend-screen"
                style={{
                    background:
                        "radial-gradient(circle, rgba(124,58,237,0.4) 0%, rgba(6,182,212,0.1) 50%, rgba(0,0,0,0) 70%)",
                }}
            />

            <div
                className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center"
                ref={textRef}
            >
                <div className="reveal-text inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
                    <Sparkles className="w-4 h-4 text-cyan-400" />

                    <span className="text-sm font-medium tracking-wide text-zinc-300">
                        Available for new opportunities
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter text-white mb-6 leading-[1.1]">
                    <div className="reveal-text overflow-hidden leading-tight">
                        Digital experiences
                    </div>

                    <div className="reveal-text overflow-hidden leading-tight">
                        that blur the line
                    </div>

                    <div className="reveal-text overflow-hidden leading-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400 pb-2">
                        between logic and magic.
                    </div>
                </h1>

                <p className="reveal-text text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 font-light leading-relaxed">
                    I'm a creative developer specializing in
                    premium web apps, motion design, and
                    interactive spaces. I build software
                    that feels human.
                </p>

                <div className="reveal-text flex flex-col sm:flex-row gap-6 items-center">
                    <Magnetic>
                        <button className="group relative px-8 py-4 bg-white text-black rounded-full font-medium text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95">
                            <span className="relative z-10 flex items-center gap-2">
                                See my work

                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>

                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />

                            <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 font-medium">
                                See my work

                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </Magnetic>
                </div>
            </div>
        </section>
    );
}