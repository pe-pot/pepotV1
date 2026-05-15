import { useEffect, useRef } from "react";

export default function Magnetic({ children, className = "" }) {
    const ref = useRef(null);

    useEffect(() => {
        if (!window.gsap) return;

        const el = ref.current;

        if (!el) return;

        const xTo = window.gsap.quickTo(el, "x", {
            duration: 1,
            ease: "elastic.out(1, 0.3)",
        });

        const yTo = window.gsap.quickTo(el, "y", {
            duration: 1,
            ease: "elastic.out(1, 0.3)",
        });

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;

            const rect = el.getBoundingClientRect();

            const x = clientX - (rect.left + rect.width / 2);
            const y = clientY - (rect.top + rect.height / 2);

            xTo(x * 0.4);
            yTo(y * 0.4);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
        };

        el.addEventListener("mousemove", handleMouseMove);
        el.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            el.removeEventListener("mousemove", handleMouseMove);
            el.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <div
            ref={ref}
            className={`relative inline-block ${className}`}
        >
            {children}
        </div>
    );
}