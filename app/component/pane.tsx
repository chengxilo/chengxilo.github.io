import {Box, SxProps, Theme} from "@mui/material";
import React from "react";
import {FONT, PIXEL} from "@/theme";

// A terminal-multiplexer style pane: a 1px frame with its title set into the top border.
export default function Pane({title, right, children, sx}: {
    title?: string;
    right?: string;
    children: React.ReactNode;
    sx?: SxProps<Theme>;
}) {
    const label = {
        position: 'absolute',
        top: 0,
        transform: 'translateY(-55%)',
        px: 0.75,
        bgcolor: PIXEL.bg,
        fontFamily: FONT.term,
        fontSize: 19,
        lineHeight: 1,
        whiteSpace: 'nowrap',
    } as const;

    return (
        <Box sx={[{
            position: 'relative',
            border: `1px solid ${PIXEL.border}`,
            bgcolor: 'rgba(3,8,3,0.9)',
        }, ...(Array.isArray(sx) ? sx : [sx])]}>
            {title && (
                <Box component="span" sx={{...label, left: 12, color: 'primary.main'}}>
                    ┤ {title} ├
                </Box>
            )}
            {right && (
                <Box component="span" sx={{...label, right: 12, color: 'text.disabled'}}>
                    {right}
                </Box>
            )}
            {children}
        </Box>
    );
}
