import {Box, Stack, Typography} from "@mui/material";
import React from "react";
import {FONT, PIXEL} from "@/theme";

export function PanelTitle({index, children}: { index?: string; children: React.ReactNode }) {
    return (
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{mb: 2.5}}>
            {index && (
                <Typography sx={{fontFamily: FONT.display, fontSize: {xs: 12, sm: 13}, color: 'text.disabled', flexShrink: 0}}>
                    {index}
                </Typography>
            )}
            <Typography component="h2" sx={{
                fontFamily: FONT.display,
                fontSize: {xs: 14, sm: 16},
                lineHeight: 1.4,
                color: 'text.primary',
                textShadow: '0 0 10px rgba(49,246,18,0.45)',
                flexShrink: 0,
            }}>
                {children}
            </Typography>
            <Box sx={{
                flex: 1,
                height: 2,
                backgroundImage: `linear-gradient(90deg, ${PIXEL.border} 50%, transparent 50%)`,
                backgroundSize: '8px 2px',
            }}/>
        </Stack>
    );
}

export function SubHeading({children}: { children: React.ReactNode }) {
    return (
        <Typography component="h3" sx={{fontFamily: FONT.term, fontSize: 23, color: 'primary.main', mt: 3.5, mb: 1.5, lineHeight: 1}}>
            <Box component="span" sx={{color: 'text.disabled'}}>&gt; </Box>
            {children}
        </Typography>
    );
}
