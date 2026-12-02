import {Typography} from "@mui/material";
import React from "react";
import {FONT} from "@/theme";

// Phosphor-glow title with a brief CRT flicker every few seconds (CSS-only).
export default function BlinkTitle({title, fontSize = {xs: 40, sm: 52}}: {
    title: string;
    fontSize?: number | Record<string, number>;
}) {
    return (
        <Typography
            component="h1"
            sx={{
                fontFamily: FONT.term,
                fontSize,
                lineHeight: 1,
                color: 'text.primary',
                textShadow: '0 0 10px rgba(49,246,18,0.75)',
                animation: 'crt-flicker 6s steps(1) infinite',
                '@keyframes crt-flicker': {
                    '0%, 91%, 100%': {opacity: 1, transform: 'none'},
                    '92%': {opacity: 0.7, transform: 'translateX(-1px)'},
                    '93%': {opacity: 1, transform: 'translateX(1px)'},
                    '94%': {opacity: 0.85, transform: 'none'},
                },
                '@media (prefers-reduced-motion: reduce)': {animation: 'none'},
            }}
        >
            {title}
        </Typography>
    );
}
