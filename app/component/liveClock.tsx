'use client'

import {Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {FONT} from "@/theme";

const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
});

// tmux-style status clock showing local time in Buffalo. Renders after mount to avoid hydration drift.
export default function LiveClock() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const id = setInterval(() => setNow(new Date()), 15_000);
        return () => clearInterval(id);
    }, []);

    if (!now) return null;
    return (
        <Typography sx={{
            display: {xs: 'none', sm: 'block'},
            fontFamily: FONT.term,
            fontSize: 20,
            color: 'text.disabled',
            whiteSpace: 'nowrap',
        }}>
            Buffalo, NY · {fmt.format(now).replace(',', '')}
        </Typography>
    );
}
