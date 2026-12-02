'use client'

import {Box, Stack} from "@mui/material";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {FONT, PIXEL} from "@/theme";

export type NavSection = { id: string; label: string };

// Anchor jumps place a section's top just under the fixed top bar.
export const READ_LINE = 88;
// A section becomes "current" once its top rises above this line: about a third of the way down
// the viewport, so it highlights as soon as its content is the main thing on screen.
const activationLine = () => Math.max(READ_LINE, window.innerHeight / 3);
const ROW = 24; // fixed height of one rail row; nodes sit at the vertical centre of their row

/**
 * Section rail. Desktop: a vertical dashed rail with one node per section; a green fill runs down
 * the rail and is aligned with the nodes — it reaches node N exactly when section N's top rises to
 * about a third of the way down the viewport, and moves proportionally while you read through a section. The current
 * section's label is enlarged. Mobile: a compact sticky bar. Number keys 1–9 jump to a section.
 */
export default function SideNav({sections, variant}: { sections: NavSection[]; variant: 'rail' | 'bar' }) {
    const [pos, setPos] = useState(0); // fractional position along the rail, 0 … n-1
    // Distance (px) from each section's top to the next one's: the rail spaces its nodes by these.
    const [spans, setSpans] = useState<number[]>([]);

    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            const line = activationLine();
            const tops = sections.map(s => document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity);
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            let next: number;
            if (atBottom) {
                next = sections.length - 1;
            } else {
                let i = 0;
                tops.forEach((t, k) => { if (t <= line + 1) i = k; });
                if (i >= sections.length - 1 || tops[0] > line + 1) {
                    next = tops[0] > line + 1 ? 0 : sections.length - 1;
                } else {
                    // Progress through section i = how far its top has moved past the line,
                    // relative to the distance until section i+1 arrives there.
                    const span = tops[i + 1] - tops[i];
                    const t = Math.min(1, Math.max(0, (line - tops[i]) / Math.max(1, span)));
                    next = i + t;
                }
            }
            const rounded = Math.round(next * 1000) / 1000;
            setPos(prev => (prev === rounded ? prev : rounded));

            const measured = tops.slice(1).map((t, k) => Math.round(t - tops[k]));
            setSpans(prev => (prev.join() === measured.join() ? prev : measured));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        measure(); // measure right away so the rail never starts out collapsed
        window.addEventListener('scroll', onScroll, {passive: true});
        window.addEventListener('resize', onScroll);
        // Re-measure the moment any section changes size (expanding a PR list, images/fonts settling).
        const ro = new ResizeObserver(onScroll);
        sections.forEach(s => {
            const el = document.getElementById(s.id);
            if (el) ro.observe(el);
        });
        // Web fonts change text metrics once they load; measure again then.
        let alive = true;
        document.fonts?.ready.then(() => { if (alive) onScroll(); });
        return () => {
            alive = false;
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            ro.disconnect();
            if (frame) cancelAnimationFrame(frame);
        };
    }, [sections]);

    const jump = useCallback((i: number) => {
        const el = document.getElementById(sections[i]?.id);
        if (!el) return;
        window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - READ_LINE, behavior: 'smooth'});
        history.replaceState(null, '', `#${sections[i].id}`);
    }, [sections]);

    useEffect(() => {
        if (variant !== 'rail') return; // one keyboard handler is enough
        const onKey = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            const el = e.target as HTMLElement | null;
            if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
            if (/^[1-9]$/.test(e.key) && Number(e.key) <= sections.length) {
                e.preventDefault();
                jump(Number(e.key) - 1);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [variant, sections.length, jump]);

    const active = Math.min(sections.length - 1, Math.floor(pos + 0.0001));

    if (variant === 'rail') return (
        <Rail sections={sections} spans={spans} pos={pos} active={active} jump={jump}/>
    );

    return (
        <>
            {/* Mobile bar */}
            <Stack direction="row" sx={{
                display: {xs: 'flex', md: 'none'},
                position: 'sticky',
                top: 48,
                zIndex: 20,
                bgcolor: 'rgba(3,8,3,0.96)',
                borderBottom: `2px solid ${PIXEL.border}`,
                overflowX: 'auto',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': {display: 'none'},
                mx: -2,
                mb: 2,
            }}>
                {sections.map((s, i) => (
                    <Box
                        key={s.id}
                        component="a"
                        href={`#${s.id}`}
                        onClick={(e: React.MouseEvent) => { e.preventDefault(); jump(i); }}
                        sx={{
                            flexShrink: 0,
                            textDecoration: 'none',
                            fontFamily: FONT.display,
                            fontSize: 9,
                            textTransform: 'uppercase',
                            px: 1.5,
                            py: 1.5,
                            color: i === active ? PIXEL.bg : 'text.secondary',
                            bgcolor: i === active ? 'primary.main' : 'transparent',
                        }}
                    >
                        {s.label}
                    </Box>
                ))}
            </Stack>
        </>
    );
}

/** Smallest gap between two nodes, so labels of short sections never collide. */
const MIN_GAP = 34;

/**
 * Lay out node offsets along a rail of `length` px, with gaps proportional to `spans`
 * but never smaller than MIN_GAP (the shortfall is taken proportionally from the larger gaps).
 */
function layoutNodes(spans: number[], length: number): number[] {
    const n = spans.length;
    if (n === 0 || length <= 0) return Array(n + 1).fill(0);
    const total = spans.reduce((a, b) => a + b, 0) || 1;
    let gaps = spans.map(sp => (sp / total) * length);
    const pinned = new Array(n).fill(false);
    // Pin too-small gaps to MIN_GAP and rescale the rest until stable (at most n passes).
    for (let pass = 0; pass < n; pass++) {
        let changed = false;
        gaps.forEach((g, i) => { if (!pinned[i] && g < MIN_GAP) { pinned[i] = true; changed = true; } });
        if (!changed) break;
        const free = length - pinned.filter(Boolean).length * MIN_GAP;
        const freeSpan = spans.reduce((acc, sp, i) => acc + (pinned[i] ? 0 : sp), 0) || 1;
        gaps = spans.map((sp, i) => (pinned[i] ? MIN_GAP : Math.max(0, free) * (sp / freeSpan)));
    }
    const offsets = [0];
    gaps.forEach(g => offsets.push(offsets[offsets.length - 1] + g));
    return offsets;
}

/**
 * Desktop rail, ~0.618 of the window height. Node spacing follows how tall each section really is
 * (with a minimum gap), so the green fill advances at the same rate as you scroll through content
 * and still lands exactly on node N when section N becomes current.
 */
function Rail({sections, spans, pos, active, jump}: {
    sections: NavSection[];
    spans: number[];
    pos: number;
    active: number;
    jump: (i: number) => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setHeight(el.clientHeight));
        ro.observe(el);
        setHeight(el.clientHeight);
        return () => ro.disconnect();
    }, []);

    const length = Math.max(0, height - ROW);
    // Until sections are measured, fall back to even spacing.
    const offsets = spans.length === sections.length - 1
        ? layoutNodes(spans, length)
        : sections.map((_, i) => (sections.length > 1 ? (i * length) / (sections.length - 1) : 0));
    const k = Math.min(sections.length - 1, Math.floor(pos));
    const fill = k >= sections.length - 1
        ? offsets[sections.length - 1]
        : offsets[k] + (pos - k) * (offsets[k + 1] - offsets[k]);

    return (
        <Box component="nav" aria-label="Sections" sx={{
            display: {xs: 'none', md: 'block'},
            position: 'sticky',
            top: READ_LINE + 8,
        }}>
            <Box
                ref={ref}
                sx={{
                    position: 'relative',
                    // About the golden ratio (~0.618) of the space below the top bar.
                    height: `calc((100vh - ${READ_LINE + 8 + 48}px) * 0.618)`,
                    minHeight: 260,
                }}
            >
                {/* dashed rail between the first and last node */}
                <Box sx={{
                    position: 'absolute', left: 7, top: ROW / 2, width: 2, height: offsets[sections.length - 1] ?? 0,
                    backgroundImage: `linear-gradient(${PIXEL.borderBright} 50%, transparent 50%)`,
                    backgroundSize: '2px 8px',
                }}/>
                {/* progress fill, aligned with the nodes */}
                <Box sx={{
                    position: 'absolute', left: 7, top: ROW / 2, width: 2,
                    height: fill,
                    bgcolor: 'primary.main',
                    boxShadow: '0 0 8px rgba(49,246,18,0.7)',
                }}/>
                {sections.map((s, i) => {
                    const selected = i === active;
                    const reached = i <= pos + 0.0001;
                    return (
                        <Box
                            key={s.id}
                            component="a"
                            href={`#${s.id}`}
                            aria-current={selected ? 'true' : undefined}
                            onClick={(e: React.MouseEvent) => { e.preventDefault(); jump(i); }}
                            sx={{
                                position: 'absolute',
                                left: 0,
                                top: offsets[i] ?? 0,
                                height: ROW,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.25,
                                textDecoration: 'none',
                                whiteSpace: 'nowrap',
                                '&:hover .label': {color: 'primary.main'},
                            }}
                        >
                            <Box sx={{
                                width: 16, height: 16, flexShrink: 0,
                                bgcolor: reached ? 'primary.main' : PIXEL.bg,
                                border: `2px solid ${reached ? PIXEL.green : PIXEL.borderBright}`,
                                boxShadow: selected ? '0 0 12px rgba(49,246,18,0.9)' : 'none',
                                transform: selected ? 'scale(1.25)' : 'none',
                                transition: 'transform 160ms steps(3)',
                            }}/>
                            <Box className="label" sx={{
                                fontFamily: FONT.display,
                                textTransform: 'uppercase',
                                lineHeight: 1,
                                fontSize: selected ? 12 : 8,
                                color: selected ? 'text.primary' : (reached ? 'text.secondary' : 'text.disabled'),
                                textShadow: selected ? '0 0 10px rgba(49,246,18,0.6)' : 'none',
                                transition: 'font-size 160ms steps(3), color 160ms steps(2)',
                            }}>
                                {s.label}
                            </Box>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}
