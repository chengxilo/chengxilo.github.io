'use client'

import {Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {FONT} from "@/theme";

export function ToBeContinue() {
    const [dotCount, setDotCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setDotCount(prev => (prev + 1) % 6), 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Typography sx={{
            width: '100%',
            textAlign: 'right',
            fontFamily: FONT.term,
            fontSize: 16,
            color: 'text.secondary',
            mt: 0.5,
        }}>
            to be continue{'.'.repeat(dotCount + 1)}
        </Typography>
    );
}
