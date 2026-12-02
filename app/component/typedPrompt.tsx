'use client'

import {Box} from "@mui/material";
import React, {useEffect, useState} from "react";

// What the shell "types". The first line always comes first; the rest are friendly classics:
//  - "Hello, World!": the traditional first program, popularised by K&R's The C Programming Language.
//  - "sudo make me a sandwich": xkcd #149.
const LINES = [
    'sudo have a good day ~ :)',
    'echo "Hello, World!"',
    'sudo make me a sandwich',
    'while true; do smile; done',
    'git commit -m "thanks for stopping by"',
];

// Keys next to each letter on a QWERTY keyboard, for believable typos.
const NEIGHBOURS: Record<string, string> = {
    a: 'sq', b: 'vn', c: 'xv', d: 'sf', e: 'wr', f: 'dg', g: 'fh', h: 'gj', i: 'uo', j: 'hk', k: 'jl',
    l: 'k', m: 'n', n: 'bm', o: 'ip', p: 'o', q: 'w', r: 'et', s: 'ad', t: 'ry', u: 'yi', v: 'cb',
    w: 'qe', x: 'zc', y: 'tu', z: 'x',
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

type Step = { text: string; delay: number };

/** Turn one line into a sequence of screen states with human-like timing. */
function typeLine(line: string): Step[] {
    const steps: Step[] = [];
    let typoUsed = false;
    let t = '';
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        // Occasionally hit a neighbouring key, notice, pause, and fix it (at most once per line).
        const near = NEIGHBOURS[ch];
        if (!typoUsed && near && i > 2 && Math.random() < 0.06) {
            typoUsed = true;
            const wrong = near[Math.floor(Math.random() * near.length)];
            steps.push({text: t + wrong, delay: rand(110, 190)});
            steps.push({text: t, delay: rand(350, 650)}); // "oops" … backspace
        }
        t += ch;
        let delay = rand(95, 200);
        if (line[i - 1] === ' ') delay += rand(60, 260); // starting a new word
        if (Math.random() < 0.07) delay += rand(300, 700); // a moment of hesitation
        steps.push({text: t, delay});
    }
    return steps;
}

/**
 * Simulated typing after the shell prompt: types a line slowly with human-like pauses and the odd
 * corrected typo, holds it, erases it, then moves on to the next. Static when motion is reduced.
 */
export default function TypedPrompt() {
    const [text, setText] = useState('');
    const [typing, setTyping] = useState(false);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setText(LINES[0]);
            return;
        }
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;
        const wait = (ms: number) => new Promise<void>(res => { timer = setTimeout(res, ms); });

        (async () => {
            await wait(900); // let the page settle first
            for (let n = 0; !cancelled; n = (n + 1) % LINES.length) {
                const line = LINES[n];
                await wait(rand(500, 900)); // thinking before typing
                setTyping(true);
                for (const step of typeLine(line)) {
                    if (cancelled) return;
                    await wait(step.delay);
                    setText(step.text);
                }
                setTyping(false);
                await wait(n === 0 ? 5200 : 3800); // read it
                // Erase faster than typing, like holding backspace.
                setTyping(true);
                for (let k = line.length - 1; k >= 0 && !cancelled; k--) {
                    await wait(rand(28, 48));
                    setText(line.slice(0, k));
                }
                setTyping(false);
            }
        })();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    return (
        <Box component="span" sx={{color: 'text.primary', whiteSpace: 'pre'}}>
            {text ? ` ${text}` : ' '}
            <Box component="span" aria-hidden sx={{
                color: 'primary.main',
                // Solid while keys are being pressed, blinking while idle — like a real terminal.
                animation: typing ? 'none' : 'cursor-blink 1s steps(1) infinite',
                '@keyframes cursor-blink': {'50%': {opacity: 0}},
            }}>█</Box>
        </Box>
    );
}
