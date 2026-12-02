'use client'

import GithubLogo from '@/public/icon/github.svg'
import InstagramLogo from '@/public/icon/instgram.svg'
import LinkedinLogo from '@/public/icon/linkedin.svg'
import {Stack, IconButton, Tooltip} from "@mui/material"
import EmailIcon from '@mui/icons-material/Email';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import React from "react";
import {asset} from "@/app/const";
import {PIXEL} from "@/theme";

const iconButtonSx = {
    color: PIXEL.glow,
    width: 36,
    height: 36,
    borderRadius: 0,
    '&:hover': {
        color: PIXEL.green,
        bgcolor: PIXEL.hover,
        filter: 'drop-shadow(0 0 4px rgba(49,246,18,0.8))',
    },
    '& svg': {fill: 'currentColor'},
};

const external = {target: '_blank', rel: 'noopener noreferrer'};

export function SocialMedias({direction = 'column'}: { direction?: 'row' | 'column' }) {
    const placement = direction === 'column' ? 'left' : 'top';
    return (
        <Stack direction={direction} spacing={1} alignItems="center">
            <Tooltip title="GitHub" placement={placement} disableInteractive arrow>
                <IconButton component="a" href="https://github.com/chengxilo" {...external} aria-label="GitHub" sx={iconButtonSx}>
                    <GithubLogo width={22} height={22}/>
                </IconButton>
            </Tooltip>
            <Tooltip title="LinkedIn" placement={placement} disableInteractive arrow>
                <IconButton component="a" href="https://www.linkedin.com/in/chengxi-luo-41b750322/" {...external} aria-label="LinkedIn" sx={iconButtonSx}>
                    <LinkedinLogo width={22} height={22}/>
                </IconButton>
            </Tooltip>
            <Tooltip title="Instagram" placement={placement} disableInteractive arrow>
                <IconButton component="a" href="https://www.instagram.com/chengxi_luo/" {...external} aria-label="Instagram" sx={iconButtonSx}>
                    <InstagramLogo width={22} height={22}/>
                </IconButton>
            </Tooltip>
            <Tooltip title="Email" placement={placement} disableInteractive arrow>
                <IconButton component="a" href="mailto:chengxi.luo2004@gmail.com" aria-label="Email" sx={iconButtonSx}>
                    <EmailIcon sx={{fontSize: 24}}/>
                </IconButton>
            </Tooltip>
            <Tooltip title="Resume" placement={placement} disableInteractive arrow>
                <IconButton component="a" href={asset('resume.pdf')} download="Chengxi Luo Resume.pdf" aria-label="Resume" sx={iconButtonSx}>
                    <FileDownloadIcon sx={{fontSize: 24}}/>
                </IconButton>
            </Tooltip>
        </Stack>
    );
}
