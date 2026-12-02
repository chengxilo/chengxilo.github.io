import {createTheme} from "@mui/material";

// Green-phosphor terminal palette from the original site, tuned for long-form reading.
export const PIXEL = {
    green: '#31f612',
    text: '#d6ffc4',
    textDim: '#a3bfa1',
    textFaint: '#66806a',
    glow: '#ccf8bd',
    border: '#3d5a3a',
    borderBright: '#626860',
    panel: '#050a05',
    hover: 'rgba(49,246,18,0.07)',
    bg: '#000000',
} as const;

export const FONT = {
    // Headings, labels, prompts: VT323, a CRT terminal face. Reads best ~1.3x a normal mono size.
    term: `'VT323', monospace`,
    // Monospace for the terminal-style profile pane and prompts.
    mono: `'JetBrains Mono', 'Noto Sans SC', ui-monospace, monospace`,
    // Section headings in the main pane: crisp 8-bit face.
    display: `'Press Start 2P', 'VT323', monospace`,
    // Body copy in the main pane: a clean sans for comfortable reading.
    body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
} as const;

// Notched pixel border: four offset shadows leave the corners cut out.
export const pixelBorder = (color: string = PIXEL.border, w = 2) =>
    `0 -${w}px 0 0 ${color}, 0 ${w}px 0 0 ${color}, -${w}px 0 0 0 ${color}, ${w}px 0 0 0 ${color}`;

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {main: PIXEL.green},
        secondary: {main: '#a7d1a9'},
        background: {default: PIXEL.bg, paper: PIXEL.panel},
        text: {
            primary: PIXEL.text,
            secondary: PIXEL.textDim,
            disabled: PIXEL.textFaint,
        },
        divider: PIXEL.border,
    },
    typography: {
        fontFamily: FONT.body,
        fontSize: 15,
        body1: {lineHeight: 1.7},
        body2: {lineHeight: 1.7},
    },
    shape: {borderRadius: 0},
    components: {
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    fontFamily: FONT.term,
                    fontSize: 16,
                    backgroundColor: PIXEL.bg,
                    color: PIXEL.text,
                    border: `1px solid ${PIXEL.borderBright}`,
                    borderRadius: 0,
                },
                arrow: {color: PIXEL.borderBright},
            },
        },
        MuiCssBaseline: {
            styleOverrides: {
                html: {
                    scrollBehavior: 'smooth',
                    // Keep anchor jumps clear of the fixed top bar (matches SideNav's READ_LINE).
                    scrollPaddingTop: 88,
                },
                body: {
                    backgroundColor: PIXEL.bg,
                    overflowX: 'hidden',
                    // Faint pixel grid behind everything.
                    backgroundImage:
                        'linear-gradient(rgba(49,246,18,0.035) 1px, transparent 1px),' +
                        'linear-gradient(90deg, rgba(49,246,18,0.035) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                },
                // Subtle CRT scanlines over the whole page.
                'body::after': {
                    content: '""',
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 1000,
                    background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
                },
                'img[src$=".gif"]': {imageRendering: 'pixelated'},
                '::selection': {backgroundColor: PIXEL.green, color: PIXEL.bg},
                'a:focus-visible, button:focus-visible': {
                    outline: `2px dashed ${PIXEL.green}`,
                    outlineOffset: 2,
                },
            },
        },
    },
});

export default darkTheme;
