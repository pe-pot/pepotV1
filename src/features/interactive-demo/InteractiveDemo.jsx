import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Wand2,
    Loader2,
    CheckCircle2,
} from "lucide-react";

export default function InteractiveDemo({
    gsapLoaded,
}) {
    const demoRef = useRef(null);

    const [state, setState] = useState("idle");

    const [inputText, setInputText] =
        useState(
            "Brainstorm: Need to redesign the onboarding flow. Make it look like Stripe but with dark mode. Due next Friday. Ask Sarah for the assets."
        );

    useEffect(() => {
        if (!gsapLoaded) return;

        window.gsap.fromTo(
            demoRef.current,
            {
                opacity: 0,
                y: 50,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,

                scrollTrigger: {
                    trigger: demoRef.current,
                    start: "top 80%",
                },
            }
        );
    }, [gsapLoaded]);

    const handleProcess = () => {
        if (!inputText.trim()) return;

        setState("processing");

        setTimeout(() => {
            setState("done");

            if (window.gsap) {
                window.gsap.fromTo(
                    ".task-card",
                    {
                        opacity: 0,
                        y: 20,
                        filter: "blur(5px)",
                    },
                    {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        duration: 0.6,
                        stagger: 0.1,
                        delay: 0.1,
                        ease: "back.out(1.5)",
                    }
                );
            }
        }, 1500);
    };

    return (
        <section
            ref={demoRef}
            className="py-32 px-6 border-y border-white/5 bg-zinc-950/50"
        >
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white mb-4">
                        Smart Product{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                            Thinking
                        </span>
                    </h2>

                    <p className="text-zinc-400 text-lg font-light">
                        A tiny demo: Turning chaotic notes
                        into structured UI instantly.
                    </p>
                </div>

                <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-2 shadow-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />

                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />

                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />

                        <span className="ml-4 text-xs font-mono text-zinc-500">
                            magic-parser.tsx
                        </span>
                    </div>

                    <div className="p-6 md:p-10 min-h-[300px] flex flex-col md:flex-row gap-8">
                        <div className="flex-1 flex flex-col gap-4">
                            <label className="text-sm text-zinc-500 font-medium uppercase tracking-wider">
                                Raw Input
                            </label>

                            <textarea
                                value={inputText}
                                onChange={(e) =>
                                    setInputText(e.target.value)
                                }
                                disabled={state !== "idle"}
                                className="w-full bg-transparent border-none resize-none text-zinc-300 text-lg leading-relaxed focus:ring-0 p-0 h-full min-h-[150px]"
                                placeholder="Type some messy notes here..."
                            />

                            {state === "idle" && (
                                <button
                                    onClick={handleProcess}
                                    className="mt-auto self-start px-6 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors flex items-center gap-2 group"
                                >
                                    <Wand2 className="w-4 h-4 text-violet-400 group-hover:rotate-12 transition-transform" />

                                    Format Magic
                                </button>
                            )}
                        </div>

                        <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

                        <div className="flex-1 flex flex-col gap-4 relative">
                            <label className="text-sm text-zinc-500 font-medium uppercase tracking-wider">
                                Clean UI
                            </label>

                            <div className="relative h-full">
                                {state === "idle" && (
                                    <div className="absolute inset-0 flex items-center justify-center text-zinc-600 border border-dashed border-white/10 rounded-xl">
                                        Waiting for input...
                                    </div>
                                )}

                                {state === "processing" && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-cyan-400 gap-4">
                                        <Loader2 className="w-8 h-8 animate-spin" />

                                        <span className="text-sm font-mono animate-pulse">
                                            Parsing entities & intents...
                                        </span>
                                    </div>
                                )}

                                {state === "done" && (
                                    <div className="flex flex-col gap-3">
                                        <div className="task-card p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />

                                            <div>
                                                <h4 className="text-white font-medium mb-1">
                                                    Redesign Onboarding Flow
                                                </h4>

                                                <div className="flex gap-2">
                                                    <span className="text-xs px-2 py-1 rounded bg-violet-500/20 text-violet-300 border border-violet-500/20">
                                                        Style: Stripe/Dark
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="task-card p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-zinc-600 mt-0.5 shrink-0" />

                                            <div>
                                                <h4 className="text-white font-medium mb-1">
                                                    Get assets from Sarah
                                                </h4>

                                                <span className="text-xs text-zinc-500">
                                                    Dependency
                                                </span>
                                            </div>
                                        </div>

                                        <div className="task-card mt-2 p-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 flex justify-between items-center">
                                            <span className="text-sm text-cyan-200">
                                                Deadline set
                                            </span>

                                            <span className="text-sm font-mono text-cyan-400">
                                                Next Friday
                                            </span>
                                        </div>

                                        <button
                                            onClick={() =>
                                                setState("idle")
                                            }
                                            className="mt-4 text-sm text-zinc-500 hover:text-white transition-colors flex items-center gap-1 self-start"
                                        >
                                            <Loader2 className="w-3 h-3 rotate-90" />

                                            Reset Demo
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}