'use client'

import {motion, useInView} from "motion/react";
import React, {useRef} from "react";

// Stepped easing gives the entrance a frame-by-frame, CRT-redraw feel.
const steps = (n: number) => (t: number) => Math.round(t * n) / n;

/**
 * A section that "loads in" with a pixel wipe the first time it scrolls into view.
 * Visibility is detected on the unclipped outer <section>; only the inner layer is clipped,
 * because a clip-path on the observed element makes IntersectionObserver see it as invisible.
 */
export default function RevealSection({id, children}: { id: string; children: React.ReactNode }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, {once: true, amount: 0.1});
    return (
        <section id={id} ref={ref}>
            <motion.div
                initial={{opacity: 0, x: 40, clipPath: 'inset(-24px -24px -24px 100%)'}}
                animate={inView ? {opacity: 1, x: 0, clipPath: 'inset(-24px -24px -24px -24px)'} : undefined}
                transition={{duration: 0.45, ease: steps(7)}}
            >
                {children}
            </motion.div>
        </section>
    );
}
