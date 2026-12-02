import {Box} from "@mui/material";
import React from "react";
import {FONT, PIXEL} from "@/theme";

export default function SkillChip({label, small}: { label: string; small?: boolean }) {
    return (
        <Box
            component="span"
            sx={{
                display: 'inline-block',
                fontFamily: FONT.term,
                fontSize: small ? 16 : 18,
                lineHeight: 1.2,
                color: small ? 'text.secondary' : 'text.primary',
                px: small ? 0.6 : 0.9,
                py: small ? 0 : 0.2,
                border: `1px solid ${PIXEL.border}`,
                '&:hover': {
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    bgcolor: PIXEL.hover,
                },
            }}
        >
            {label}
        </Box>
    );
}
