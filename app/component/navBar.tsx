import {Box, Stack, Typography} from "@mui/material";
import React from "react";
import {asset} from "@/app/const";
import LiveClock from "@/app/component/liveClock";
import TypedPrompt from "@/app/component/typedPrompt";
import {FONT, PIXEL} from "@/theme";

export default function NavBar() {
    return (
        <Box
            component="nav"
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                bgcolor: PIXEL.bg,
                borderBottom: `1px solid ${PIXEL.border}`,
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{maxWidth: 1340, mx: "auto", px: {xs: 2, sm: 3}, height: 48}}
            >
                <Typography
                    component="a"
                    href="#"
                    sx={{
                        fontFamily: FONT.term,
                        fontSize: 23,
                        lineHeight: 1,
                        textDecoration: 'none',
                        color: 'text.secondary',
                        // Long lines are clipped rather than pushing the right-hand items off screen.
                        flex: 1,
                        minWidth: 0,
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        mr: 2,
                    }}
                >
                    <Box component="span" sx={{color: 'primary.main'}}>chengxi@luo</Box>:~$<TypedPrompt/>
                </Typography>

                <Stack direction="row" alignItems="center" spacing={2.5}>
                    <LiveClock/>
                    <Box
                        component="a"
                        href={asset('resume.pdf')}
                        download="Chengxi Luo Resume.pdf"
                        sx={{
                            fontFamily: FONT.term,
                            fontSize: 21,
                            lineHeight: 1,
                            textDecoration: 'none',
                            color: 'primary.main',
                            border: `1px solid ${PIXEL.green}`,
                            px: 1.25,
                            py: 0.5,
                            '&:hover': {color: PIXEL.bg, bgcolor: 'primary.main'},
                        }}
                    >
                        resume.pdf ↓
                    </Box>
                </Stack>
            </Stack>
        </Box>
    );
}
