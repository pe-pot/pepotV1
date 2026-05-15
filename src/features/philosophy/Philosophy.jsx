import { useEffect, useRef } from "react";

export default function Philosophy({
    gsapLoaded,
}) {
    const textRef = useRef(null);

    useEffect(() => {
        if (!gsapLoaded) return;

        window.gsap.fromTo(
            textRef.current,
            {
                opacity: 0,
                filter: "blur(20px)",
                scale: 0.9,
            },
            {
                opacity: 1,
                filter: "blur(0px)",
                scale: 1,
                duration: 1.5,
                ease: "power2.out",

                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 60%",
                },
            }
        );
    }, [gsapLoaded]);

    return (
        <section className="py-32 px-6 flex items-center justify-center min-h-[60vh]">
            <div
                ref={textRef}
                className="max-w-3xl text-center"
            >
                <p className="text-2xl md:text-4xl text-zinc-300 font-light leading-relaxed">
                    "I believe software shouldn't just
                    work—it should{" "}
                    <span className="text-white font-medium italic">
                        feel
                    </span>{" "}
                    right. Speed, craft, and clarity are
                    not optional. They are the baseline."
                </p>
            </div>
        </section>
    );
}