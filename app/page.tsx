import {Box, Container, Stack, Typography} from "@mui/material";
import React from "react";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import ProjectDetail, {PullRequest} from "@/app/component/projectDetail";
import NavBar from "@/app/component/navBar";
import SkillChip from "@/app/component/skillChip";
import SideNav from "@/app/component/sideNav";
import RevealSection from "@/app/component/revealSection";
import {PanelTitle, SubHeading} from "@/app/component/panelTitle";
import Pane from "@/app/component/pane";
import BlinkTitle from "@/app/component/blinkTitle";
import {SocialMedias} from "@/app/component/socialMedias";
import {ToBeContinue} from "@/app/component/toBeContinue";
import {asset, SKILL_GROUPS, TECH, Tech} from "@/app/const";
import {FONT, PIXEL, pixelBorder} from "@/theme";
import portfolioData from "@/app/data/portfolio.json";
import LatestActivity, {ActivityItem} from "@/app/component/latestActivity";
import ContributionCalendar, {ContributionCalendar as ContributionCalendarData} from "@/app/component/contributionCalendar";

type PortfolioData = {
    contributed: Record<string, { dateRange: string; prs: PullRequest[] }>;
    own: Record<string, { dateRange: string }>;
    latestActivity?: ActivityItem[];
    contributionCalendar?: ContributionCalendarData | null;
};

const data = portfolioData as PortfolioData;

const prsFor = (repo: string): PullRequest[] => data.contributed[repo]?.prs ?? [];
const dateFor = (repo: string): string | undefined =>
    data.contributed[repo]?.dateRange || data.own[repo]?.dateRange || undefined;

const myOpenSourceRepo = [
    {
        owner: "chengxilo",
        repo: "serify",
        description: "Cross-language serialization conformance framework — verifies byte-identical output across 9 language implementations from a single YAML schema, and detects mutation, non-determinism, and buffer aliasing.",
        url: "https://github.com/chengxilo/serify",
        tech: [TECH.Go, TECH.Test],
        date: dateFor("chengxilo/serify") ?? "Jul 2026 — Present",
    },
    {
        owner: "chengxilo",
        repo: "better-cuny",
        description: "Open-source browser extension for CUNY websites — one-click schedule export to Google Calendar, with 511+ installs.",
        url: "https://github.com/chengxilo/better-cuny",
        tech: [TECH.TypeScript, TECH.WXT, TECH.React, TECH.MUI],
        date: dateFor("chengxilo/better-cuny"),
    },
    {
        owner: "private",
        repo: "ddhelper-grubhelper",
        description: "Android automation tool built on AccessibilityService API to optimize schedule management for Doordash/Grubhub drivers.",
        tech: [TECH.Kotlin, TECH.JetpackCompose],
        date: "Jan 2025 — Oct 2025",
    },
    {
        owner: "chengxilo",
        repo: "robinhood-note",
        description: "A note-taking extension for Robinhood — capture trade ideas and reasoning directly on the Robinhood interface.",
        url: "https://github.com/chengxilo/robinhood-note",
        tech: [TECH.TypeScript, TECH.WXT, TECH.React, TECH.MUI],
        date: dateFor("chengxilo/robinhood-note"),
    },
    {
        owner: "private",
        repo: "hold-cloud-desktop",
        description: "Cloud desktop service platform built on Docker with gRPC — container desktop management, VNC access, and distributed VM monitoring across Tencent Cloud and Alibaba Cloud.",
        tech: [TECH.Docker, TECH.gRPC, TECH.Go, TECH.Gin, TECH.SQL, TECH.Redis, TECH.Linux],
        date: "Jan 2024 — Apr 2024",
    },
];

const contributedRepo = [
    {
        owner: "apache",
        repo: "iggy",
        description: "Apache Iggy: hyper-efficient persistent message streaming platform. Committer — 40+ merged PRs and 30+ reviews across the Go SDK, Rust server, and test infra; built leader redirection, the TCP connection lifecycle, the BDD suite, and the publish workflow.",
        url: "https://github.com/apache/iggy",
        tech: [TECH.Go, TECH.Rust, TECH.MessageQueue, TECH.BDD, TECH.GithubWorkflow],
        date: dateFor("apache/iggy"),
        prs: prsFor("apache/iggy"),
    },
    {
        owner: "cucumber",
        repo: "godog",
        description: "The official Cucumber BDD framework for Go.",
        url: "https://github.com/cucumber/godog",
        tech: [TECH.Go, TECH.BDD, TECH.Test],
        date: dateFor("cucumber/godog"),
        prs: prsFor("cucumber/godog"),
    },
    {
        owner: "grpc",
        repo: "grpc-go",
        description: "The Go language implementation of gRPC — HTTP/2-based RPC.",
        url: "https://github.com/grpc/grpc-go",
        tech: [TECH.Go, TECH.gRPC, TECH.HTTP2],
        date: dateFor("grpc/grpc-go"),
        prs: prsFor("grpc/grpc-go"),
    },
    {
        owner: "xournalpp",
        repo: "xournalpp",
        description: "Handwriting notetaking software with PDF annotation support.",
        url: "https://github.com/xournalpp/xournalpp",
        tech: [TECH.Cpp],
        date: dateFor("xournalpp/xournalpp"),
        prs: prsFor("xournalpp/xournalpp"),
    },
    {
        owner: "wxt-dev",
        repo: "wxt",
        description: "Next-gen web extension framework used by the Better CUNY and Robinhood Note extensions.",
        url: "https://github.com/wxt-dev/wxt",
        tech: [TECH.TypeScript, TECH.WXT],
        date: dateFor("wxt-dev/wxt"),
        prs: prsFor("wxt-dev/wxt"),
    }
];

const education = [
    {
        stage: 1,
        time: '2022 — 2024',
        title: 'Changsha University of Science & Technology',
        native: '长沙理工大学',
        subtitle: 'Software Engineering',
        location: 'Hunan, China',
    },
    {
        stage: 2,
        time: '2025 — 2026',
        title: 'CUNY Bernard M. Baruch College',
        subtitle: "Computer Science · Dean's List · GPA 3.91",
        location: 'New York, NY',
    },
    {
        stage: 3,
        time: '2026 — Present',
        title: 'University at Buffalo',
        subtitle: 'B.S. Computer Science · Expected May 2028',
        location: 'Buffalo, NY',
        current: true,
    },
];

type Experience = {
    title: string;
    org: string;
    time: string;
    location?: string;
    /** Optional bullet points; the card only makes room for them when there are any. */
    objectives?: string[];
    tech: Tech[];
};

const experience: Experience[] = [
    {
        title: 'Undergraduate Research Assistant',
        org: 'University at Buffalo · DRONES lab',
        time: 'Sep 2026 — Present',
        location: 'Buffalo, NY',
        tech: [TECH.ROS, TECH.FastLIO, TECH.Linux],
    },
    {
        title: 'Committer',
        org: 'Apache Iggy · Apache Software Foundation',
        time: 'Jun 2025 — Present',
        location: 'Remote',
        tech: [TECH.Go, TECH.Rust, TECH.MessageQueue, TECH.BDD],
    },
];

/* ---------- profile data ---------- */

const allPrs = Object.values(data.contributed).flatMap(c => c.prs);
const mergedPrs = allPrs.filter(pr => pr.state === 'merged').length;

// Weekly contribution totals for the last 16 weeks, drawn as a bar sparkline.
const recentWeeks = (data.contributionCalendar?.weeks ?? []).slice(-16)
    .map(week => week.reduce((sum, day) => sum + day.count, 0));
const sparkMax = Math.max(1, ...recentWeeks);

const gitStats: [string, string][] = [
    ['merged PRs', String(mergedPrs)],
    ['repos', `${Object.keys(data.contributed).length} contributed`],
    ['contribs', `${(data.contributionCalendar?.totalContributions ?? 0).toLocaleString('en-US')} in last year`],
];

export default function Home() {
    const sections = [
        {id: 'about', label: 'About', content: <AboutPanel/>},
        {id: 'education', label: 'Education', content: <EducationPanel/>},
        {id: 'work', label: 'Work', content: <WorkPanel/>},
        {id: 'skills', label: 'Skills', content: <SkillsPanel/>},
        ...(data.contributionCalendar || data.latestActivity?.length
            ? [{id: 'activity', label: 'Activity', content: <ActivityPanel/>}]
            : []),
    ];
    const navSections = sections.map(({id, label}) => ({id, label}));

    return (
        <Box sx={{color: 'text.primary', minHeight: '100vh', position: 'relative'}}>
            <NavBar/>

            <Container maxWidth={false} sx={{maxWidth: 1340, px: {xs: 2, sm: 3}, pt: {xs: 8, sm: 11}, pb: 6}}>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: {xs: '1fr', md: '140px minmax(0, 1fr)'},
                    gap: {md: 2},
                }}>
                    <Box sx={{display: {xs: 'none', md: 'block'}}}>
                        <SideNav variant="rail" sections={navSections}/>
                    </Box>
                    <Box>
                    <SideNav variant="bar" sections={navSections}/>
                    <Box sx={{
                        position: 'relative',
                        bgcolor: 'rgba(5,10,5,0.88)',
                        boxShadow: `${pixelBorder()}, 10px 10px 0 2px rgba(49,246,18,0.06)`,
                        mx: '2px',
                    }}>
                        {sections.map((sec, i) => (
                            <RevealSection key={sec.id} id={sec.id}>
                                <Box sx={{
                                    px: {xs: 2, sm: 3},
                                    pt: {xs: 3, sm: 4},
                                    pb: {xs: 4, sm: 5},
                                    borderTop: i === 0 ? 'none' : `2px dashed ${PIXEL.border}`,
                                }}>
                                    {sec.content}
                                </Box>
                            </RevealSection>
                        ))}
                    </Box>
                    </Box>
                </Box>

                <Stack alignItems="center" spacing={1} sx={{pt: 6}}>
                    <Typography sx={{fontFamily: FONT.term, fontSize: 19, color: 'text.disabled'}}>
                        © 2026 Chengxi Luo · [process completed]
                    </Typography>
                </Stack>
            </Container>
        </Box>
    );
}

/* ---------- whoami (inside About Me) ---------- */

function ProfilePane() {
    return (
        <Pane title="whoami" sx={{p: {xs: 2.5, sm: 2.75}, pt: {xs: 3, sm: 3.25}, height: '100%', display: 'flex', flexDirection: 'column'}}>
            <Stack direction="row" spacing={1.75} alignItems="center">
                <Box sx={{p: '3px', border: `1px solid ${PIXEL.borderBright}`, flexShrink: 0}}>
                    <Box
                        component="img"
                        src={asset('image/mouse.jpg')}
                        alt="Chengxi Luo"
                        sx={{display: 'block', width: 84, height: 84, objectFit: 'cover'}}
                    />
                </Box>
                <Box sx={{minWidth: 0, whiteSpace: 'nowrap'}}>
                    <BlinkTitle title="Chengxi Luo" fontSize={30}/>
                    <Typography sx={{fontFamily: FONT.term, fontSize: 19, color: 'text.secondary', lineHeight: 1.1, mt: 0.5}}>
                        罗成熙 · chengxilo
                    </Typography>
                    <Box
                        component="a"
                        href="mailto:cluo5@buffalo.edu"
                        sx={{
                            mt: 0.75,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.75,
                            fontFamily: FONT.mono,
                            fontSize: 13,
                            lineHeight: 1.2,
                            color: 'text.primary',
                            textDecoration: 'none',
                            '&:hover': {color: 'primary.main'},
                        }}
                    >
                        <MailOutlineIcon sx={{fontSize: 16, color: 'primary.main'}}/>
                        cluo5@buffalo.edu
                    </Box>
                    <Box sx={{display: 'inline-flex', alignItems: 'center', gap: 0.75, mt: 0.75, fontFamily: FONT.term, fontSize: 19, lineHeight: 1, color: 'primary.main'}}>
                        <Box component="span" sx={{
                            width: 7, height: 7, bgcolor: 'primary.main',
                            boxShadow: '0 0 8px rgba(49,246,18,0.9)',
                            animation: 'status-blink 1.6s steps(1) infinite',
                            '@keyframes status-blink': {'50%': {opacity: 0.25}},
                        }}/>
                        open to work
                    </Box>
                </Box>
            </Stack>

            <Box sx={{my: 2, borderTop: `1px dashed ${PIXEL.border}`}}/>

            <Typography sx={{fontFamily: FONT.term, fontSize: 20, color: 'text.secondary', lineHeight: 1.2, mb: 1}}>
                <Box component="span" sx={{color: 'primary.main'}}>$</Box> cat currently.txt
            </Typography>
            <Stack spacing={1}>
                {[
                    <>Undergraduate Research Assistant at <Hl>UB DRONES Lab</Hl></>,
                    <><Hl>Apache Iggy</Hl> committer</>,
                    <>Working on <Hl href="https://github.com/chengxilo/serify">serify</Hl></>,
                    <>Undergraduate student majoring in Computer Science at <Hl>University at Buffalo</Hl></>,
                ].map((line, i) => (
                    <Stack key={i} direction="row" spacing={1} alignItems="flex-start">
                        <Box component="span" sx={{fontFamily: FONT.term, fontSize: 19, lineHeight: 1.15, color: 'primary.main'}}>▸</Box>
                        <Typography sx={{fontFamily: FONT.mono, fontSize: 13.5, color: 'text.secondary', lineHeight: 1.6}}>{line}</Typography>
                    </Stack>
                ))}
            </Stack>

            <Box sx={{mt: 'auto', pt: 1.25, borderTop: `1px dashed ${PIXEL.border}`, display: 'flex', justifyContent: {xs: 'flex-start', md: 'center'}}}>
                <SocialMedias direction="row"/>
            </Box>
        </Pane>
    );
}

/** `git stats` strip shown under the bio: numbers on the left, a 16-week bar sparkline on the right. */
function GitStatsPane() {
    return (
        <Pane title="git stats --author=chengxilo" sx={{p: 2.25, pt: 2.75}}>
            <Stack direction={{xs: 'column', sm: 'row'}} spacing={{xs: 2, sm: 3}} alignItems={{sm: 'flex-end'}}>
                <Stack spacing={0.25} sx={{fontFamily: FONT.mono, fontSize: 14, lineHeight: 1.7, flexShrink: 0}}>
                    {gitStats.map(([k, v]) => (
                        <Stack key={k} direction="row" spacing={1}>
                            <Box component="span" sx={{color: 'text.disabled', minWidth: 90}}>{k}</Box>
                            <Box component="span" sx={{color: 'text.primary'}}>{v}</Box>
                        </Stack>
                    ))}
                </Stack>
                {recentWeeks.length > 0 && (
                    <Box sx={{flex: 1, minWidth: 0}}>
                        <Stack
                            direction="row"
                            alignItems="flex-end"
                            spacing="3px"
                            aria-label="Weekly contributions over the last 16 weeks"
                            sx={{height: 56}}
                        >
                            {recentWeeks.map((n, i) => {
                                // Quantise to 8 steps so the bars read as pixel blocks.
                                const level = Math.max(1, Math.round((n / sparkMax) * 8));
                                return (
                                    <Box key={i} title={`${n} contributions`} sx={{
                                        flex: 1,
                                        height: `${(level / 8) * 100}%`,
                                        bgcolor: n === 0 ? 'rgba(49,246,18,0.12)' : 'primary.main',
                                        boxShadow: n === 0 ? 'none' : '0 0 6px rgba(49,246,18,0.45)',
                                    }}/>
                                );
                            })}
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" sx={{fontFamily: FONT.term, fontSize: 16, color: 'text.disabled', mt: 0.5}}>
                            <span>16 weeks ago</span><span>this week</span>
                        </Stack>
                    </Box>
                )}
            </Stack>
        </Pane>
    );
}

/* ---------- panels ---------- */

function AboutPanel() {
    return (
        <>
            <PanelTitle index="01">About Me</PanelTitle>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {xs: '1fr', md: '330px minmax(0, 1fr)'},
                gap: {xs: 3.5, md: 4},
                // Stretch both columns to the same height so whoami's bottom lines up with git stats.
                alignItems: 'stretch',
                pt: 1,
            }}>
                <ProfilePane/>
                <Box sx={{
                    color: 'text.secondary',
                    '& p': {m: 0, mb: 2, fontSize: 16.5, lineHeight: 1.8},
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <Typography component="p">
                        Hi! I&apos;m <Hl>Chengxi Luo (罗成熙)</Hl>, a Computer Science undergraduate at
                        the <Hl>University at Buffalo</Hl> and an undergraduate research assistant in the DRONES Lab.
                        My path here has taken me from Changsha, China, to New York City, and now to Buffalo.
                    </Typography>
                    <Typography component="p">
                        I enjoy building software end to end, from the interfaces people click on to the
                        infrastructure underneath, and I&apos;m an active open-source contributor and a committer
                        on Apache Iggy.
                    </Typography>
                    <Typography component="p">
                        Through this website, I hope to document my journey, share insights and projects, and reflect
                        on the process of learning, experimenting, and creating.
                    </Typography>
                    <Typography component="p">
                        I&apos;m always happy to learn something new. If you have an interesting problem or an idea
                        you&apos;d like to work on together, feel free to reach out!
                    </Typography>
                    <Box sx={{mt: 'auto', pt: 3.5}}>
                        <GitStatsPane/>
                    </Box>
                </Box>
            </Box>
        </>
    );
}

/** Highlighted name inside running text, optionally a link. */
function Hl({children, href}: { children: React.ReactNode; href?: string }) {
    return href
        ? <Box component="a" href={href} target="_blank" rel="noopener noreferrer" sx={{color: 'text.primary', textDecorationColor: PIXEL.border, '&:hover': {color: 'primary.main'}}}>{children}</Box>
        : <Box component="span" sx={{color: 'text.primary'}}>{children}</Box>;
}

function EducationPanel() {
    const NODE_ROW = 56; // fixed row height so nodes of different sizes sit on the same path
    // Near-square cards (desktop). Content that needs more room simply makes the card taller.
    const CARD_RATIO = '6 / 5';
    return (
        <>
            <PanelTitle index="02">Education</PanelTitle>
            <Box sx={{
                position: 'relative',
                display: 'grid',
                // Past schools narrower, the current one wider, then a "to be continued" slot.
                gridTemplateColumns: {xs: '1fr', lg: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.45fr) minmax(0, 1fr)'},
                gap: {xs: 3, lg: 2.5},
                pt: {lg: 1},
                alignItems: 'start',
            }}>
                {/* Dashed path connecting the stages, running on into the next one */}
                <Box sx={{
                    position: 'absolute',
                    display: {xs: 'none', lg: 'block'},
                    left: '6%', right: '2%', top: 8 + NODE_ROW / 2 - 1,
                    height: 2,
                    backgroundImage: `linear-gradient(90deg, ${PIXEL.borderBright} 50%, transparent 50%)`,
                    backgroundSize: '10px 2px',
                }}/>
                {education.map(e => {
                    const cur = !!e.current;
                    return (
                        <Stack key={e.stage} alignItems={{xs: 'flex-start', lg: 'center'}} spacing={1.25} sx={{position: 'relative'}}>
                            <Stack direction={{xs: 'row', lg: 'column'}} alignItems="center" justifyContent="center"
                                   sx={{minHeight: {lg: NODE_ROW}}}>
                                <Box sx={{
                                    width: cur ? 20 : 14, height: cur ? 20 : 14,
                                    bgcolor: cur ? 'primary.main' : PIXEL.bg,
                                    boxShadow: pixelBorder(cur ? PIXEL.green : PIXEL.borderBright),
                                    position: 'relative', zIndex: 1,
                                    opacity: cur ? 1 : 0.8,
                                    ...(cur && {
                                        animation: 'edu-node-blink 1.2s steps(1) infinite',
                                        '@keyframes edu-node-blink': {
                                            '0%': {boxShadow: `${pixelBorder(PIXEL.green)}, 0 0 14px rgba(49,246,18,0.85)`},
                                            '50%': {boxShadow: `${pixelBorder(PIXEL.green)}, 0 0 0 rgba(49,246,18,0)`, filter: 'brightness(0.6)'},
                                        },
                                        '@media (prefers-reduced-motion: reduce)': {animation: 'none'},
                                    }),
                                }}/>
                            </Stack>
                            <Box sx={{
                                width: '100%',
                                aspectRatio: {lg: CARD_RATIO},
                                p: cur ? 2.5 : 1.75,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                gap: cur ? 0.75 : 0.5,
                                mx: '2px',
                                textAlign: {lg: 'center'},
                                boxShadow: pixelBorder(cur ? PIXEL.green : PIXEL.border),
                                bgcolor: cur ? 'rgba(49,246,18,0.04)' : 'transparent',
                                opacity: cur ? 1 : 0.8,
                            }}>
                                <Typography sx={{fontFamily: FONT.term, fontSize: cur ? 21 : 16, lineHeight: 1.1, color: cur ? 'primary.main' : 'text.disabled'}}>
                                    {e.time}
                                </Typography>
                                {e.native && (
                                    <Typography sx={{fontSize: cur ? 16 : 13.5, color: 'text.secondary'}}>{e.native}</Typography>
                                )}
                                <Typography sx={{fontSize: cur ? 20 : 15, fontWeight: 600, color: 'text.primary', lineHeight: 1.35}}>
                                    {e.title}
                                </Typography>
                                <Typography sx={{fontSize: cur ? 16 : 13.5, color: 'text.secondary', lineHeight: 1.5}}>{e.subtitle}</Typography>
                                <Typography sx={{fontFamily: FONT.term, fontSize: cur ? 19 : 16, color: 'text.disabled', pt: 0.5}}>
                                    📍 {e.location}
                                </Typography>
                            </Box>
                        </Stack>
                    );
                })}

                {/* What comes next: a ghost stage, so the current school doesn't read as the end */}
                <Stack alignItems={{xs: 'flex-start', lg: 'center'}} spacing={1.25} sx={{position: 'relative'}}>
                    <Stack alignItems="center" justifyContent="center" sx={{minHeight: {lg: NODE_ROW}, display: {xs: 'none', lg: 'flex'}}}>
                        <Box sx={{
                            fontFamily: FONT.term, fontSize: 27, lineHeight: 1,
                            color: 'text.disabled',
                            bgcolor: PIXEL.bg,
                            px: 0.75,
                            position: 'relative', zIndex: 1,
                            letterSpacing: '0.15em',
                        }}>
                            ···
                        </Box>
                    </Stack>
                    <Box sx={{
                        width: '100%',
                        // Same size as the past-school cards.
                        aspectRatio: {lg: CARD_RATIO},
                        mx: {lg: '2px'},
                        display: 'grid',
                        placeItems: 'center',
                        border: {lg: `2px dashed ${PIXEL.border}`},
                        textAlign: 'center',
                        px: 1,
                    }}>
                        <Box sx={{width: '100%', '& p': {textAlign: {xs: 'left', lg: 'center'}}}}>
                            <ToBeContinue/>
                        </Box>
                    </Box>
                </Stack>
            </Box>
        </>
    );
}

function WorkPanel() {
    return (
        <>
            <PanelTitle index="03">Work</PanelTitle>
            <SubHeading>Experience</SubHeading>
            <ExperienceList/>

            <SubHeading>Open Source</SubHeading>
            <Stack spacing={0} sx={{borderTop: `1px solid ${PIXEL.border}`}}>
                {contributedRepo.map(e => <ProjectDetail key={`${e.owner}/${e.repo}`} {...e}/>)}
            </Stack>

            <SubHeading>Projects</SubHeading>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))'},
                gap: 2,
            }}>
                {myOpenSourceRepo.map(e => (
                    <Box key={e.repo} sx={{
                        mx: '2px',
                        boxShadow: pixelBorder(PIXEL.border),
                        '& > div': {borderBottom: 'none', height: '100%'},
                    }}>
                        <ProjectDetail {...e}/>
                    </Box>
                ))}
            </Box>
            <ToBeContinue/>
        </>
    );
}

function ExperienceList() {
    return (
        <Stack spacing={2.5}>
            {experience.map(q => (
                <Box key={q.title} sx={{p: 2, mx: '2px', boxShadow: pixelBorder(PIXEL.border)}}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2} sx={{mb: 1}}>
                        <Box>
                            <Typography sx={{fontSize: 18, fontWeight: 600, color: 'text.primary'}}>{q.title}</Typography>
                            <Typography sx={{fontSize: 15, color: 'text.secondary'}}>{q.org}</Typography>
                        </Box>
                        <Stack alignItems="flex-end" spacing={0.5} sx={{flexShrink: 0}}>
                            <Box component="span" sx={{
                                fontFamily: FONT.display, fontSize: 9, color: PIXEL.bg, bgcolor: 'primary.main', px: 0.75, py: 0.5,
                            }}>
                                CURRENT
                            </Box>
                            <Typography sx={{fontFamily: FONT.term, fontSize: 17, color: 'text.disabled', whiteSpace: 'nowrap'}}>
                                {q.time}
                            </Typography>
                        </Stack>
                    </Stack>
                    {q.objectives?.length ? (
                        <Stack spacing={0.5} sx={{mb: 1.5}}>
                            {q.objectives.map(o => (
                                <Stack key={o} direction="row" spacing={1}>
                                    <Box component="span" sx={{fontFamily: FONT.term, fontSize: 18, color: 'primary.main', lineHeight: 1.3}}>▸</Box>
                                    <Typography sx={{fontSize: 15, color: 'text.secondary'}}>{o}</Typography>
                                </Stack>
                            ))}
                        </Stack>
                    ) : null}
                    <Stack direction="row" flexWrap="wrap" gap={0.75}>
                        {q.tech.map(t => <SkillChip key={t} label={t} small/>)}
                    </Stack>
                </Box>
            ))}
        </Stack>
    );
}

function SkillsPanel() {
    return (
        <>
            <PanelTitle index="04">Skills</PanelTitle>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))'},
                gap: 2,
            }}>
                {SKILL_GROUPS.map(group => (
                    <Box key={group.title} sx={{p: 1.75, mx: '2px', boxShadow: pixelBorder(PIXEL.border)}}>
                        <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{mb: 1.25}}>
                            <Typography sx={{fontFamily: FONT.display, fontSize: 11, color: 'primary.main'}}>
                                {group.title.toUpperCase()}
                            </Typography>
                            <Typography sx={{fontFamily: FONT.term, fontSize: 18, color: 'text.disabled'}}>
                                ×{group.items.length}
                            </Typography>
                        </Stack>
                        <Stack direction="row" flexWrap="wrap" gap={0.75}>
                            {group.items.map(item => <SkillChip key={item} label={item} small/>)}
                        </Stack>
                    </Box>
                ))}
            </Box>
        </>
    );
}

function ActivityPanel() {
    return (
        <>
            <PanelTitle index="05">Activity</PanelTitle>
            {data.contributionCalendar && (
                <Box sx={{mb: 3}}>
                    <ContributionCalendar calendar={data.contributionCalendar}/>
                </Box>
            )}
            {data.latestActivity && data.latestActivity.length > 0 && (
                <LatestActivity items={data.latestActivity}/>
            )}
        </>
    );
}
