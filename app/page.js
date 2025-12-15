"use client";

import { useEffect, useMemo, useState } from "react";

export default function Page() {
    const [menuOpen, setMenuOpen] = useState(false);

    const videos = {
        vision: {
            label: "WATCH THIS 4MIN VIDEO TO UNDERSTAND THE COMPANY VISION",
        },
        sgmPresentation: { label: "FULL COMPANY PRESENTATION" },
        connectProvider: { label: "CONNECT FOREX PROVIDER" },
        sgmBasket: { label: "SAGEMASTER BASKET" },
        omniAssist: { label: "SAGEMASTER OMNI ASSIST" },
        wowOverview: { label: "SAGEMASTER AND WOW — QUICK OVERVIEW" },
    };

    // Affiliate pricing context (displayed in pricing section)
    const affiliateInfo = {
        title: "Affiliate distributor discount (included in the prices above)",
        body: [
            "The bundle prices shown here are the discounted affiliate prices you can get by joining with a distributor.",
            "Extra benefit: you also get access to the distributor’s community, support, and onboarding.",
            "It’s literally their job to make sure you get started on the right path when you join.",
        ],
        note: "If you join without a distributor, you may miss out on the extra community + guided onboarding layer.",
    };

    const bundles = [
        {
            name: "Premium Bundle",
            price: "$999",
            tagline:
                "Access the tools and education you need to get started, then upgrade as you grow.",
            includes: [
                "WOW Premium Access",
                "SGM Crypto – Intermediate",
                "SGM Forex – Intermediate",
                "DeepSage Basic",
                "Full platform access: TITAN, SHIFT, RELIC",
            ],
            pricing: [
                "$999 for the first month",
                "$149/month thereafter",
                "6 months: $1,499 total (lower effective monthly cost)",
                "12 months: $2,079 total (best value)",
            ],
            highlight: false,
            msrpCompare: null,
        },
        {
            name: "Signature Bundle",
            price: "$1,799",
            tagline: "For serious traders who wants full access right away.",
            includes: [
                "WOW Signature Access (full strategy library)",
                "SGM Crypto – Advanced",
                "AI Basket Pro",
                "SGM Forex – Advanced",
                "SFX Intelligent Backtest – Basic",
                "DeepSage Basic",
                "Full platform access: TITAN, SHIFT, RELIC",
            ],
            pricing: [
                "$1,799 for the first month",
                "$149/month thereafter",
                "6 months: $2,299 total (lower effective monthly cost)",
                "12 months: $2,879 total (best value)",
            ],
            highlight: true,
            msrpCompare: {
                label: "Comparable non-distributor option",
                price: "$3,000",
                copy: "The $3,000 bundle is basically the Signature Bundle — joining with a distributor unlocks the discounted path + community onboarding.",
                savingsLabel: "You save",
            },
        },
    ];

    const faqs = [
        {
            q: "Is this for beginners or experienced traders?",
            a: "Both. WOW focuses on structured education (beginner → advanced), while SageMaster and DeepSage help you apply that education with systems, tools, and support.",
        },
        {
            q: "Do I need to be online all day to trade?",
            a: "No. The goal is to reduce stress and decision fatigue using structured strategies, automation options, and AI-assisted analysis—so you can stay consistent without living on charts.",
        },
        {
            q: "What does 'connect your broker' mean?",
            a: "It means linking your trading account to tools/strategies so signals or rules can be executed faster and more consistently. (Exact setup depends on broker/platform.)",
        },
        {
            q: "Do you offer support?",
            a: "Yes—AI support via DeepSage plus human support available 24/7 (as described).",
        },
        {
            q: "What do I get by joining with a distributor?",
            a: "You get access to the distributor’s community, support, and onboarding—plus the affiliate-discount bundle pricing shown on this page. Their job is to help you get started correctly.",
        },
    ];

    const menuLinks = useMemo(
        () => [
            { href: "#home", label: "Home", icon: <IconHome /> },
            { href: "#sagemaster", label: "SageMaster", icon: <IconBolt /> },
            { href: "#wow", label: "WOW", icon: <IconGraduation /> },
            { href: "#deepsage", label: "DeepSage", icon: <IconBrain /> },
            { href: "#pricing", label: "Pricing", icon: <IconTag /> },
            { href: "#about", label: "About", icon: <IconGlobe /> },
            { href: "#faq", label: "FAQ", icon: <IconHelp /> },
        ],
        []
    );

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    return (
        <main className="min-h-screen text-white bg-[#060909]">
            {/* Cinematic background */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(16,185,129,0.12),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_80%,rgba(16,185,129,0.09),transparent_60%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.0),rgba(0,0,0,0.40))]" />
            </div>

            {/* Desktop sidebar (always visible >=1200px) */}
            <DesktopSidebar links={menuLinks} />

            {/* Header: ONLY hamburger (small screens only) */}
            <Header onOpenMenu={() => setMenuOpen(true)} />

            {/* Mobile overlay menu */}
            <MobileMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                links={menuLinks}
            />

            {/* Content padding when sidebar is visible */}
            <div className="min-[1200px]:pl-[320px]">
                {/* HERO */}
                <Section id="home" className="pt-10 md:pt-16">
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <Kicker>WE ARE BE</Kicker>

                            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight italic">
                                Better Experience
                            </h1>

                            <p className="mt-5 text-white/75 leading-relaxed max-w-xl">
                                A community-driven network marketing company in
                                the fintech sector. <br />
                                This page is created by independent affiliates
                                to display the BE ecosystem and its benefits.
                            </p>

                            <div className="mt-7 space-y-3">
                                <HighlightLine icon={<IconGraduation />}>
                                    Trading education delivered by professionals
                                </HighlightLine>
                                <HighlightLine icon={<IconBrain />}>
                                    AI tools for analysis + structured execution
                                </HighlightLine>
                            </div>

                            <div className="mt-7 grid gap-4 sm:grid-cols-2">
                                <InfoCard
                                    title="Path of least resistance"
                                    icon={<IconPath />}
                                >
                                    We help people become consistent traders
                                    with a clear, guided approach.
                                </InfoCard>
                                <InfoCard
                                    title="No more noise"
                                    icon={<IconFilter />}
                                >
                                    There’s so much info out there — we make it
                                    simple, structured, and actionable.
                                </InfoCard>
                            </div>

                            <div className="mt-8 flex items-center gap-3 text-xs text-white/45">
                                <IconShield />
                                <p>
                                    Trading involves risk. Education and tools
                                    do not guarantee profits.
                                </p>
                            </div>
                        </div>

                        <div className="md:justify-self-end">
                            <YouTubeCard
                                title={videos.vision.label}
                                url="https://www.youtube.com/watch?v=MQ7Q95YL7Tg&t=6s"
                            />
                        </div>
                    </div>
                </Section>

                <Divider />

                {/* SAGEMASTER */}
                <Section id="sagemaster">
                    {/* Title + selling summary ABOVE the grid */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight italic">
                            <span className="text-emerald-300">SAGEMASTER</span>
                        </h2>

                        <p className="mt-4 text-xl md:text-2xl font-semibold italic text-white/90">
                            Plug in proven systems. Trade with structure.
                        </p>

                        <p className="mt-5 text-white/75 leading-relaxed max-w-2xl">
                            SageMaster is the execution layer of the ecosystem —
                            built to help you follow rules, reduce emotion, and
                            stay consistent. Choose the approach you want, set
                            your risk parameters, and let the system do the
                            heavy lifting while you stay in control.
                        </p>
                        <p className="mt-5 text-white/75 leading-relaxed max-w-2xl">
                            Connect with your broker easily with an API and let
                            the strategies run 24/7 — no manual execution needed
                            after setup.
                        </p>

                        <div className="mt-5 grid gap-3 sm:grid-cols-3 max-w-2xl">
                            <Pill icon={<IconLink />}>Connect in minutes</Pill>
                            <Pill icon={<IconSliders />}>
                                Choose your approach
                            </Pill>
                            <Pill icon={<IconClock />}>Runs 24/7</Pill>
                        </div>
                    </div>

                    {/* GRID */}
                    <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
                        {/* Row 1, Col 2: Video (mobile FIRST) */}
                        <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1">
                            <YouTubeCard
                                title={videos.sgmPresentation.label}
                                url="https://www.youtube.com/watch?v=ssMH-gtJDDI&feature=youtu.be"
                            />
                        </div>
                        {/* Row 1, Col 1: Crypto (mobile SECOND) */}
                        <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1">
                            <ForexStyleCard
                                title="AI-Powered Crypto Trading — Simplified"
                                icon={<IconBot />}
                                desc="Set rules once, then let the system execute with structured cashflow strategies - (DCA, Grid, Omni) So you trade with consistency and rules instead of emotion."
                                pills={[
                                    {
                                        icon: <IconSliders />,
                                        text: "Set rules fast",
                                    },
                                    {
                                        icon: <IconInfinity />,
                                        text: "Runs 24/7",
                                    },
                                    {
                                        icon: <IconCalm />,
                                        text: "Less emotion",
                                    },
                                ]}
                                steps={[
                                    "Pick strategy type (DCA / Grid / Omni)",
                                    "Choose risk + position sizing rules",
                                    "Press start and sit back",
                                    "The AI tells your broker account when to buy and sell",
                                ]}
                            />
                        </div>
                        {/* Row 2, Col 1: Basket (always under Crypto) */}
                        <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
                            <ForexStyleCard
                                title="AI Basket — Build your own AI crypto fund"
                                icon={<IconBlocksBetter />}
                                desc="Create a basket, apply presets or custom rules, and keep allocation disciplined with automated logic."
                                pills={[
                                    {
                                        icon: <IconRotate />,
                                        text: "Auto-rebalance",
                                    },
                                    {
                                        icon: <IconCheckCircle />,
                                        text: "Presets or custom",
                                    },
                                    {
                                        icon: <IconChart />,
                                        text: "Performance tracking",
                                    },
                                ]}
                                steps={[
                                    "Select coins + allocation",
                                    "Enable DCA + rebalance logic",
                                    "Auto buy feature - To truly set & forget",
                                    "Monitor, refine and reinvest over time",
                                ]}
                            />
                        </div>
                        {/* Row 2, Col 2: Forex card — ALWAYS under video on large screens */}
                        <div className="order-4 lg:order-none lg:col-start-2 lg:row-start-2">
                            <ForexStyleCard
                                title="Forex & Indices — Copy pro traders"
                                icon={<IconLink />}
                                desc="Connect to vetted professionals and let their trade execution run through your broker account — with speed, structure, and clarity."
                                pills={[
                                    {
                                        icon: <IconLink />,
                                        text: "Connect broker",
                                    },
                                    {
                                        icon: <IconSliders />,
                                        text: "Pick provider",
                                    },
                                    { icon: <IconClock />, text: "Runs 24/7" },
                                ]}
                                steps={[
                                    "Connect your broker account",
                                    "Choose a marketplace provider",
                                    "Set your risk rules or copy presets made by the trader",
                                    "Executes automatically within 200ms of the signal",
                                ]}
                            />
                        </div>
                    </div>
                </Section>

                <Divider />

                {/* WOW */}
                <Section id="wow">
                    <div className="grid gap-10 lg:grid-cols-3 lg:items-start">
                        {/* LEFT */}
                        <div className="lg:col-span-2">
                            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight italic">
                                <span className="text-emerald-300">WOW</span> —
                                World of Wisdom
                            </h2>
                            <p className="mt-4 text-xl md:text-2xl font-semibold italic text-white/90">
                                Professional Trading Education for the Modern
                                Investor
                            </p>

                            <p className="mt-6 text-white/75 leading-relaxed max-w-xl">
                                WOW is a professional education platform created
                                to make trading accessible, understandable, and
                                actionable for everyone.
                            </p>

                            <div className="mt-7 grid gap-3 sm:grid-cols-2">
                                <Chip icon={<IconCoinBetter />}>Crypto</Chip>
                                <Chip icon={<IconArrows />}>Forex</Chip>
                                <Chip icon={<IconBlocksBetter />}>Indices</Chip>
                                <Chip icon={<IconChart />}>Stocks</Chip>
                            </div>

                            <div className="mt-7 space-y-4 text-white/75 leading-relaxed max-w-xl">
                                <p>
                                    Our vision is to remove the noise around
                                    financial markets by combining{" "}
                                    <span className="text-white font-semibold">
                                        proper education
                                    </span>{" "}
                                    with{" "}
                                    <span className="text-emerald-300 font-semibold">
                                        powerful AI-driven tools
                                    </span>
                                    .
                                </p>
                                <p>
                                    Long-term success comes from understanding
                                    markets, applying proven strategies, and
                                    using technology to support smart
                                    decision-making — not from hype or
                                    shortcuts.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT: only “What you’ll get” card */}
                        <div className="lg:col-span-1">
                            <div className="mt-2 rounded-3xl bg-white/5 p-6">
                                <div className="flex items-center gap-3">
                                    <IconNotebook />
                                    <h3 className="text-lg font-semibold italic">
                                        What you’ll get inside WOW
                                    </h3>
                                </div>
                                <ul className="mt-4 space-y-2 text-white/70">
                                    <li className="flex gap-2">
                                        <IconDot />
                                        <span>
                                            Live sessions with pro traders and
                                            masters in their field
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconDot />
                                        <span>
                                            In-depth courses and guided learning
                                            paths on crypto, forex, stocks,
                                            indices and personal development
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconDot />
                                        <span>Trading community forum</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconDot />
                                        <span>
                                            Guided paths on how to use the
                                            SageMaster tool suite with clarity
                                            and confidence
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </Section>

                <Divider />

                {/* DEEPSAGE */}
                <Section id="deepsage">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight italic">
                            <span className="text-emerald-300">
                                DeepSage — Your second brain
                            </span>
                        </h2>
                        <p className="mt-4 text-xl md:text-2xl font-semibold italic text-white/90">
                            AI Trading Analysis — As Easy as Chatting
                        </p>

                        <p className="mt-6 text-white/75 leading-relaxed max-w-3xl">
                            DeepSage helps you understand any market fast — then
                            turns that analysis into a clear plan: bias, key
                            levels, invalidation, and what to watch next. It’s
                            built to reduce guesswork and keep your decisions
                            structured.
                        </p>
                        <p className="mt-6 text-white/75 leading-relaxed max-w-3xl">
                            Just ask DeepSage about any asset or market
                            condition, and it will provide you with a
                            comprehensive analysis. It can make trade ideas for
                            you, or help you evaluate your own setups with
                            clear, step-by-step logic.
                        </p>
                        {/* Simple “title + small description” list (no cards) */}
                        <div className="mt-10 grid gap-6 md:grid-cols-2">
                            <SimpleFeature
                                icon={<IconChart />}
                                title="Charts + indicators (made simple)"
                                desc="Trend, support/resistance, RSI/MACD, moving averages, patterns, volume — explained in plain English."
                            />
                            <SimpleFeature
                                icon={<IconGlobe />}
                                title="Fundamentals + macro + news"
                                desc="Explains what matters right now: economic releases, regulation, narratives — and how they can move price."
                            />
                            <SimpleFeature
                                icon={<IconPulse />}
                                title="Sentiment + crowd bias"
                                desc="Reads the mood: bullish/bearish/neutral, confidence levels, and where traders are likely overreacting."
                            />
                            <SimpleFeature
                                icon={<IconBot />}
                                title="Strategy logic (rules, not vibes)"
                                desc="Helps build structured approaches like DCA, Grid, baskets — and explains why/when they work."
                            />
                            <SimpleFeature
                                icon={<IconTarget />}
                                title="Risk + position sizing"
                                desc="Defines invalidation, stop logic, R:R targets, sizing, and portfolio exposure — so you stay consistent."
                            />
                            <SimpleFeature
                                icon={<IconReplay />}
                                title="Backtesting + iteration"
                                desc="Simulate ideas on historical data, identify weak points, and refine rules before going live."
                            />
                        </div>

                        {/* “Insane analytics” sell — professional */}
                        <div className="mt-10 rounded-3xl bg-white/5 p-6">
                            <div className="flex items-start gap-3">
                                <span className="text-emerald-200 mt-0.5">
                                    <IconBrain />
                                </span>
                                <div>
                                    <p className="text-white/80 leading-relaxed">
                                        What makes DeepSage powerful isn’t one
                                        indicator — it’s how it{" "}
                                        <span className="text-white font-semibold">
                                            combines the full picture
                                        </span>
                                        : technical structure + macro/news +
                                        sentiment + strategy logic, and then
                                        gives you a{" "}
                                        <span className="text-emerald-300 font-semibold">
                                            step-by-step decision framework
                                        </span>
                                        .
                                    </p>

                                    <ul className="mt-5 space-y-2 text-sm text-white/70">
                                        <li className="flex gap-2">
                                            <IconCheckSmall />
                                            <span>
                                                “Here are the levels, here’s the
                                                bias, here’s the invalidation.”
                                            </span>
                                        </li>
                                        <li className="flex gap-2">
                                            <IconCheckSmall />
                                            <span>
                                                “If X happens, do Y — otherwise
                                                stay patient.”
                                            </span>
                                        </li>
                                        <li className="flex gap-2">
                                            <IconCheckSmall />
                                            <span>
                                                “Here’s the risk, sizing, and
                                                what would make this idea
                                                wrong.”
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <p className="mt-6 text-white text-xs leading-relaxed max-w-3xl">
                            Disclaimer: Deepsage is a tool to support your
                            decision-making. Always review and validate any
                            trade ideas before executing.
                        </p>
                        {/* Support block */}
                        <div className="mt-8 rounded-3xl bg-white/5 p-6">
                            <div className="flex items-start gap-3">
                                <IconHeadset />
                                <div>
                                    <p className="text-white/75 leading-relaxed">
                                        DeepSage can also act as support for
                                        SageMaster — helping users understand
                                        setups, settings, and best practices for
                                        running strategies.
                                    </p>
                                    <p className="mt-3 text-white/70">
                                        Human customer support is also
                                        accessible{" "}
                                        <span className="font-semibold">
                                            24/7
                                        </span>
                                        .
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Section>

                <Divider />

                {/* PRICING */}
                <Section id="pricing">
                    <div className="flex items-end justify-between gap-6 flex-wrap">
                        <div>
                            <Kicker>Bundles</Kicker>
                            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight italic">
                                Simple pricing, serious value
                            </h2>
                            <p className="mt-4 text-white/70 max-w-2xl">
                                Pick the bundle that matches your level. Both
                                include a first-month setup price, then a lower
                                monthly cost afterward.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white/5 px-5 py-4 text-sm text-white/70 flex items-center gap-3">
                            <IconInfinity />
                            <span>
                                Why longer term?{" "}
                                <span className="text-emerald-300 font-semibold">
                                    Lower effective monthly cost
                                </span>{" "}
                                + uninterrupted access.
                            </span>
                        </div>
                    </div>

                    <div className="mt-10 grid gap-6 lg:grid-cols-2">
                        {bundles.map((b) => (
                            <PricingCard key={b.name} bundle={b} />
                        ))}
                    </div>
                    {/* Affiliate panel */}
                    <div className="mt-10 rounded-[28px] bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(255,255,255,0.04))] p-6">
                        <div className="flex items-start gap-3">
                            <IconHandshake />
                            <div className="w-full">
                                <p className="text-sm font-semibold text-emerald-200">
                                    {affiliateInfo.title}
                                </p>
                                <ul className="mt-3 space-y-2 text-sm text-white/75">
                                    {affiliateInfo.body.map((line) => (
                                        <li key={line} className="flex gap-2">
                                            <IconDot />
                                            <span>{line}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-4 text-xs text-white/55 flex items-center gap-2">
                                    <IconInfo />
                                    {affiliateInfo.note}
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Separate non-affiliate lane (more clear) */}
                    <div className="mt-8 rounded-[28px] border border-white/10 bg-black/30 p-6">
                        <div className="flex items-start justify-between gap-6 flex-wrap">
                            <div>
                                <p className="text-sm font-semibold text-white flex items-center gap-2">
                                    <IconTag /> Non-affiliate option (separate
                                    path)
                                </p>
                                <p className="mt-2 text-white/70 max-w-2xl">
                                    There’s a comparable option around{" "}
                                    <span className="text-white font-semibold">
                                        $3,000
                                    </span>
                                    . Joining with an affiliate distributor is
                                    what unlocks the discounted bundle pricing
                                    on this page — plus onboarding + community
                                    support.
                                </p>

                                <ul className="mt-4 space-y-2 text-sm text-white/70">
                                    <li className="flex gap-2">
                                        <IconCheckSmall />
                                        <span>
                                            Discounted entry pricing (as
                                            displayed in bundles)
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconCheckSmall />
                                        <span>
                                            Hands-on onboarding (setup +
                                            guidance)
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconCheckSmall />
                                        <span>
                                            Community + ongoing support layer
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="rounded-2xl bg-white/5 px-5 py-4">
                                <p className="mt-1 text-3xl font-extrabold text-white">
                                    $3,000
                                </p>
                                <p className="mt-1 text-xs text-white/55">
                                    More expensive, less guided
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 rounded-3xl bg-white/5 p-6">
                        <div className="flex items-center gap-3">
                            <IconLock />
                            <h3 className="text-lg font-semibold italic">
                                Why choose a longer term?
                            </h3>
                        </div>
                        <p className="mt-3 text-white/70 leading-relaxed">
                            Locking in 6 or 12 months reduces your effective
                            monthly cost and guarantees uninterrupted access to
                            strategies, tools, and AI support — without paying
                            full monthly pricing every month.
                        </p>
                    </div>
                </Section>

                <Divider />

                {/* ABOUT / COMMUNITY */}
                <Section id="about">
                    <div className="grid gap-10 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <Kicker>About Better Experience</Kicker>
                            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight italic">
                                A global digital growth platform
                            </h2>

                            <div className="mt-6 space-y-4 text-white/75 leading-relaxed max-w-2xl">
                                <p>
                                    Better Experience (BE / BE Club) is a
                                    technology-driven platform focused on
                                    digital entrepreneurship, financial
                                    education, and community growth.
                                </p>
                                <p>
                                    Members join BE to access educational
                                    content, AI-enhanced tools, and
                                    community-based support while developing
                                    skills in trading, investing, and digital
                                    business.
                                </p>
                            </div>

                            <div className="mt-9 grid gap-4 md:grid-cols-2">
                                <FeatureCard
                                    title="Community & Experience"
                                    desc="A global ecosystem that extends beyond the platform."
                                    bullets={[
                                        {
                                            text: "Active community sharing insights & support",
                                            icon: <IconUsers />,
                                        },
                                        {
                                            text: "Live events + retreats & international meet-ups",
                                            icon: <IconTicket />,
                                        },
                                        {
                                            text: "Interactive learning culture with mentorship circles",
                                            icon: <IconMentor />,
                                        },
                                    ]}
                                />
                                <FeatureCard
                                    title="Affiliate & Growth Opportunity"
                                    desc="Earn by introducing others to the platform (tier specifics vary)."
                                    bullets={[
                                        {
                                            text: "Share access to tools and training",
                                            icon: <IconShare />,
                                        },
                                        {
                                            text: "Earn commissions on referrals",
                                            icon: <IconCash />,
                                        },
                                        {
                                            text: "Build a business around education & community",
                                            icon: <IconBuild />,
                                        },
                                    ]}
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="rounded-[28px] bg-white/5 p-6">
                                <div className="flex items-center gap-3">
                                    <IconCompass />
                                    <h3 className="text-xl font-semibold italic">
                                        The takeaway
                                    </h3>
                                </div>

                                <ul className="mt-5 space-y-3 text-white/75">
                                    <li className="flex gap-2">
                                        <IconCheck />
                                        <span>
                                            ✔ Learning + growth platform for
                                            digital entrepreneurs
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconCheck />
                                        <span>
                                            ✔ Community-centric education and
                                            tools
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconCheck />
                                        <span>
                                            ✔ SageMaster + DeepSage support
                                            stack
                                        </span>
                                    </li>
                                    <li className="flex gap-2">
                                        <IconCheck />
                                        <span>
                                            ✔ Events, retreats, and global
                                            engagement
                                        </span>
                                    </li>
                                </ul>

                                <div className="mt-6 rounded-2xl bg-black/35 p-4 text-sm text-white/65">
                                    Note: Online sentiment can be mixed for
                                    large global communities. Always evaluate
                                    opportunities carefully and understand the
                                    risks.
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <PrimaryButton
                                        href="#home"
                                        icon={<IconUp />}
                                    >
                                        Back to top
                                    </PrimaryButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </Section>

                <Divider />

                {/* FAQ */}
                <Section id="faq">
                    <div className="max-w-3xl">
                        <Kicker>FAQ</Kicker>
                        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight italic">
                            Quick answers
                        </h2>
                        <p className="mt-4 text-white/70">
                            Keep it simple. Here’s what most people ask first.
                        </p>

                        <div className="mt-8 space-y-3">
                            {faqs.map((f) => (
                                <Accordion key={f.q} q={f.q} a={f.a} />
                            ))}
                        </div>
                    </div>
                </Section>

                <Footer />
            </div>
        </main>
    );
}

/* ----------------------- components ----------------------- */

function Header({ onOpenMenu }) {
    return (
        <header className="sticky top-0 z-50 bg-[#060909]/70 backdrop-blur border-b border-white/10 min-[1200px]:hidden">
            <div className="mx-auto flex max-w-6xl items-center justify-end px-4 py-4">
                <button
                    type="button"
                    onClick={onOpenMenu}
                    className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 h-10 w-10 transition"
                    aria-label="Open menu"
                >
                    <IconHamburger />
                </button>
            </div>
        </header>
    );
}

function DesktopSidebar({ links }) {
    return (
        <aside className="hidden min-[1200px]:block fixed left-0 top-0 h-full w-[320px] z-[70] bg-[#070a0a] border-r border-white/10">
            <div className="p-6">
                <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-sm font-semibold text-white">Menu</p>
                    <p className="mt-1 text-xs text-white/60">
                        Jump to any section instantly.
                    </p>
                </div>

                <nav className="mt-5 space-y-2">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 transition"
                        >
                            <span className="text-emerald-200">{l.icon}</span>
                            <span className="font-semibold">{l.label}</span>
                            <span className="ml-auto text-white/35">
                                <IconChevron />
                            </span>
                        </a>
                    ))}
                </nav>

                <div className="mt-6 rounded-2xl bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(255,255,255,0.03))] p-4">
                    <div className="flex items-start gap-3">
                        <IconSpark />
                        <p className="text-sm text-white/75">
                            Tip: Start with the vision video, then check
                            bundles.
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

function MobileMenu({ open, onClose, links }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[60]">
            <button
                aria-label="Close menu overlay"
                onClick={onClose}
                className="absolute inset-0 bg-black/70"
            />
            <div className="absolute right-0 top-0 h-full w-[320px] bg-[#070a0a] border-l border-white/10 p-5">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Menu</p>
                    <button
                        onClick={onClose}
                        className="rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 h-10 w-10 inline-flex items-center justify-center transition"
                        aria-label="Close menu"
                    >
                        <IconX />
                    </button>
                </div>

                <div className="mt-4 rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/60">
                        Quick jump to the sections below.
                    </p>
                </div>

                <nav className="mt-5 space-y-2">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={onClose}
                            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 transition"
                        >
                            <span className="text-emerald-200">{l.icon}</span>
                            <span className="font-semibold">{l.label}</span>
                            <span className="ml-auto text-white/35">
                                <IconChevron />
                            </span>
                        </a>
                    ))}
                </nav>

                <div className="mt-6 rounded-2xl bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(255,255,255,0.03))] p-4">
                    <div className="flex items-start gap-3">
                        <IconSpark />
                        <p className="text-sm text-white/75">
                            Tip: Start with the vision video, then scroll to
                            pricing.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Footer() {
    return (
        <footer className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-4 py-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className="text-sm font-semibold">
                            <span className="text-emerald-300">BE</span> Better
                            Experience overview
                        </p>
                        <p className="mt-2 text-sm text-white/60 max-w-md">
                            Trading education, AI-driven tools, and a global
                            community built to help you learn with structure.
                        </p>
                        <p className="mt-2 text-sm text-white/60 max-w-md">
                            This site is not created by Better Experience, it is
                            an independent landing page to promote Better
                            Experience&apos;s products and services. Created by
                            independent affiliate marketers in BE.
                        </p>
                    </div>

                    <div className="text-sm text-white/55 space-y-2">
                        <p className="font-semibold text-white/70 flex items-center gap-2">
                            <IconShield />
                            Disclaimer
                        </p>
                        <p>
                            Trading involves risk and can result in losses.
                            Nothing on this site is financial advice.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function Divider() {
    return (
        <div className="mx-auto max-w-6xl px-4">
            <div className="h-px w-full bg-white/10" />
        </div>
    );
}

function Section({ id, className = "", children }) {
    return (
        <section
            id={id}
            className={`mx-auto max-w-6xl px-4 py-16 md:py-24 ${className}`}
        >
            {children}
        </section>
    );
}

function Kicker({ children }) {
    return (
        <p className="text-emerald-300 font-extrabold tracking-tight uppercase text-3xl md:text-4xl italic">
            {children}
        </p>
    );
}

function HighlightLine({ children, icon }) {
    return (
        <div className="flex items-start gap-3">
            <span className="mt-0.5 text-emerald-200">{icon}</span>
            <p className="text-white/85">
                <span className="text-emerald-300 font-semibold">
                    {children}
                </span>
            </p>
        </div>
    );
}

function TwoCol({ title, subtitle, children, right, flip = false }) {
    return (
        <div
            className={`grid gap-10 md:grid-cols-2 md:items-start ${
                flip ? "md:[&>div:first-child]:order-2" : ""
            }`}
        >
            <div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight italic">
                    <span className="text-emerald-300">{title}</span>
                </h2>
                <p className="mt-4 text-xl md:text-2xl font-semibold italic text-white/90">
                    {subtitle}
                </p>
                <div className="mt-6">{children}</div>
            </div>

            {/* Vertical divider like the screenshot */}
            <div className="md:justify-self-end w-full md:pl-10 md:border-l md:border-white/15">
                {right}
            </div>
        </div>
    );
}

function Pill({ children, icon }) {
    return (
        <div className="rounded-full bg-black/30 px-4 py-2 text-xs font-semibold text-white/80 inline-flex items-center gap-2">
            <span className="text-emerald-200">{icon}</span>
            <span>{children}</span>
        </div>
    );
}

function InfoCard({ title, children, icon }) {
    return (
        <div className="rounded-3xl bg-white/5 px-5 py-5">
            <div className="flex items-start gap-3">
                <span className="text-emerald-200 mt-0.5">{icon}</span>
                <div>
                    <p className="text-sm font-semibold text-white italic">
                        {title}
                    </p>
                    <p className="mt-2 text-sm text-white/70 leading-relaxed">
                        {children}
                    </p>
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ title, desc, bullets }) {
    return (
        <div className="rounded-3xl bg-white/5 px-6 py-6">
            <h3 className="text-lg font-semibold italic">{title}</h3>
            <p className="mt-3 text-white/70 leading-relaxed">{desc}</p>
            <ul className="mt-5 space-y-2 text-white/65 text-sm">
                {bullets.map((b) => (
                    <li key={b.text} className="flex items-start gap-2">
                        <span className="text-emerald-200 mt-0.5">
                            {b.icon}
                        </span>
                        <span>{b.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Chip({ children, icon }) {
    return (
        <div className="inline-flex items-center gap-2 justify-center rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-emerald-200">
            <span className="text-emerald-200">{icon}</span>
            <span>{children}</span>
        </div>
    );
}

function ForexStyleCard({ title, desc, pills, steps, icon }) {
    return (
        <div className="rounded-3xl bg-white/5 p-6">
            <div className="flex items-start gap-3">
                <span className="text-emerald-200 mt-0.5">{icon}</span>
                <div>
                    <h3 className="text-lg font-semibold italic">{title}</h3>
                    <p className="mt-2 text-white/70 leading-relaxed">{desc}</p>
                </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {pills.map((p) => (
                    <Pill key={p.text} icon={p.icon}>
                        {p.text}
                    </Pill>
                ))}
            </div>

            <div className="mt-5 rounded-2xl bg-black/30 p-4">
                <p className="text-xs font-semibold text-white/80 uppercase italic">
                    How it works
                </p>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                    {steps.map((s) => (
                        <li key={s} className="flex gap-2">
                            <IconCheckSmall />
                            <span>{s}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function PricingCard({ bundle }) {
    const compare = bundle.msrpCompare;
    const savings =
        compare?.price && bundle?.price
            ? parseMoney(compare.price) - parseMoney(bundle.price)
            : null;

    return (
        <div
            className={[
                "rounded-[28px] p-7",
                bundle.highlight
                    ? "bg-[linear-gradient(135deg,rgba(16,185,129,0.18),rgba(255,255,255,0.04))]"
                    : "bg-white/5",
            ].join(" ")}
        >
            <div className="flex items-start justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-emerald-200">
                            {bundle.highlight ? <IconSpark /> : <IconCrown />}
                        </span>
                        <h3 className="text-2xl font-extrabold italic">
                            {bundle.name}
                        </h3>
                    </div>

                    <p className="mt-2 text-white/70">{bundle.tagline}</p>

                    {compare ? (
                        <div className="mt-4 rounded-2xl bg-black/35 px-4 py-3">
                            <p className="text-xs font-semibold text-emerald-200 flex items-center gap-2">
                                <IconTag />
                                {compare.label}
                            </p>
                            <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                                <p className="text-sm text-white/65 line-through">
                                    {compare.price}
                                </p>
                                <p className="text-sm text-white/70">
                                    vs affiliate price{" "}
                                    <span className="text-emerald-200 font-semibold">
                                        {bundle.price}
                                    </span>
                                </p>
                                {typeof savings === "number" && savings > 0 ? (
                                    <span className="text-xs font-semibold text-emerald-200">
                                        • {compare.savingsLabel} $
                                        {savings.toLocaleString()}
                                    </span>
                                ) : null}
                            </div>
                            <p className="mt-2 text-xs text-white/65 leading-relaxed">
                                {compare.copy}
                            </p>
                        </div>
                    ) : null}
                </div>

                <div className="text-right">
                    <p className="text-sm text-white/60">Starting</p>
                    <p className="text-3xl font-extrabold text-emerald-200">
                        {bundle.price}
                    </p>
                </div>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
                <div>
                    <p className="text-sm font-semibold text-white flex items-center gap-2">
                        <IconList />
                        Includes
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                        {bundle.includes.map((i) => (
                            <li key={i} className="flex gap-2">
                                <IconCheckSmall />
                                <span>{i}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <p className="text-sm font-semibold text-white flex items-center gap-2">
                        <IconCalendar />
                        Pricing
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                        {bundle.pricing.map((p) => (
                            <li key={p} className="flex gap-2">
                                <IconDot />
                                <span>{p}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
                <a
                    href="#faq"
                    className="rounded-xl bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition inline-flex items-center gap-2"
                >
                    <IconHelp />
                    Questions?
                </a>
            </div>
        </div>
    );
}

function Accordion({ q, a }) {
    return (
        <details className="group rounded-3xl bg-white/5 p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white flex items-center justify-between gap-4">
                <span className="flex items-center gap-3">
                    <span className="text-emerald-200">
                        <IconHelp />
                    </span>
                    {q}
                </span>
                <span className="text-white/50 group-open:rotate-45 transition">
                    +
                </span>
            </summary>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">{a}</p>
        </details>
    );
}

function PrimaryButton({ href, children, icon }) {
    return (
        <a
            href={href}
            className="rounded-xl bg-emerald-300 px-5 py-3 text-sm font-semibold text-black hover:bg-emerald-200 transition inline-flex items-center gap-2"
        >
            {icon}
            {children}
        </a>
    );
}

function GhostButton({ href, children, icon }) {
    return (
        <a
            href={href}
            className="rounded-xl bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition inline-flex items-center gap-2"
        >
            {icon}
            {children}
        </a>
    );
}

/* ----------------------- YouTube embed ----------------------- */

function YouTubeCard({ title, url }) {
    const { id, start } = parseYouTube(url);

    return (
        <div className="w-full">
            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
                <div className="relative aspect-video w-full">
                    <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1${
                            start ? `&start=${start}` : ""
                        }`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </div>
            </div>
            <p className="mt-4 text-center text-xs font-semibold tracking-wide text-white/85 uppercase italic">
                {title}
            </p>
        </div>
    );
}

function parseYouTube(url) {
    try {
        const u = new URL(url);
        const v = u.searchParams.get("v");
        const t = u.searchParams.get("t");
        const id = v || u.pathname.split("/").filter(Boolean).pop();
        const start = t ? parseTimeToSeconds(t) : 0;
        return { id, start };
    } catch {
        return { id: "", start: 0 };
    }
}

function parseTimeToSeconds(t) {
    if (!t) return 0;
    if (/^\d+$/.test(t)) return Number(t);
    let total = 0;
    const m = t.match(/(\d+)m/);
    const s = t.match(/(\d+)s/);
    if (m) total += Number(m[1]) * 60;
    if (s) total += Number(s[1]);
    return total;
}

function parseMoney(v) {
    if (!v) return 0;
    const n = String(v).replace(/[^0-9.]/g, "");
    const parsed = Number(n);
    return Number.isFinite(parsed) ? parsed : 0;
}

/* ----------------------- icons (simple, consistent) ----------------------- */

function IconHamburger() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-white/85"
            />
        </svg>
    );
}

function IconX() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-white/85"
            />
        </svg>
    );
}

function IconChevron() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function IconDot() {
    return (
        <svg
            className="min-w-[18px]"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 12h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCheckSmall() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M20 6L9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCheck() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M20 6L9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconSpark() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 2l1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-3.5L12 2z"
                fill="currentColor"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconAward() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 15a5 5 0 100-10 5 5 0 000 10z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M8 14l-1 8 5-3 5 3-1-8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconShield() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white/55"
            />
        </svg>
    );
}

function IconHome() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1v-10.5z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBolt() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"
                fill="currentColor"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconGraduation() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 3l10 6-10 6L2 9l10-6z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M6 12v6c0 1.5 3 3 6 3s6-1.5 6-3v-6"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBrain() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M9 4a3 3 0 00-3 3v1a2 2 0 000 4v1a3 3 0 003 3h1v-12H9z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M15 4a3 3 0 013 3v1a2 2 0 010 4v1a3 3 0 01-3 3h-1V4h1z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconTag() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M20 13l-7 7-11-11V2h7l11 11z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M7.5 7.5h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconGlobe() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M2 12h20"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 2c3 3 3 17 0 20-3-3-3-17 0-20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconHelp() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M12 17h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconPath() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 4h6v6H4V4zM14 14h6v6h-6v-6z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M10 7h4a3 3 0 013 3v4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconFilter() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 5h18l-7 8v6l-4-2v-4L3 5z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconLink() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M10 13a5 5 0 010-7l1-1a5 5 0 017 7l-1 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M14 11a5 5 0 010 7l-1 1a5 5 0 01-7-7l1-1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconSliders() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M2 14h4M10 12h4M18 16h4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconClock() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 6v6l4 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconInfinity() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M8 9c-2 0-4 1.5-4 3s2 3 4 3c3 0 5-6 8-6 2 0 4 1.5 4 3s-2 3-4 3c-3 0-5-6-8-6z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCalm() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 14c2 0 2-4 4-4s2 4 4 4 2-4 4-4 2 4 4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconRotate() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M21 12a9 9 0 10-3 6.7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M21 12v-6h-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCheckCircle() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M22 12a10 10 0 11-20 0 10 10 0 0120 0z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M16 9l-5 6-3-3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconChart() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 19V5M4 19h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M8 15l3-3 3 2 5-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

/* Icon relevance upgrades */
function IconCoinBetter() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 21c4.4 0 8-1.8 8-4V7c0-2.2-3.6-4-8-4S4 4.8 4 7v10c0 2.2 3.6 4 8 4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M4 7c0 2.2 3.6 4 8 4s8-1.8 8-4"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M4 12c0 2.2 3.6 4 8 4s8-1.8 8-4"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBot() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 3v3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M7 10h10a4 4 0 014 4v3a4 4 0 01-4 4H7a4 4 0 01-4-4v-3a4 4 0 014-4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M9 14h.01M15 14h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconReplay() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M21 12a9 9 0 10-3.2 6.9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M21 12v-6h-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconPulse() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 12h4l2-6 4 12 2-6h6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconArrows() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M7 7h10l-2-2M17 17H7l2 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBlocks() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 4h7v7H4V4zM13 4h7v7h-7V4zM4 13h7v7H4v-7zM13 13h7v7h-7v-7z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBlocksBetter() {
    return <IconBlocks />;
}

function IconNotebook() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M7 3h12v18H7a2 2 0 01-2-2V5a2 2 0 012-2z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M7 7h12"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M5 7h2M5 11h2M5 15h2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconTarget() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 16a4 4 0 100-8 4 4 0 000 8z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 12h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconHeadset() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 12a8 8 0 0116 0v6a2 2 0 01-2 2h-2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M4 14h2a2 2 0 012 2v2H6a2 2 0 01-2-2v-2zM20 14h-2a2 2 0 00-2 2v2h2a2 2 0 002-2v-2z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconHandshake() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M7 12l2-2a2 2 0 012.8 0l.4.4a2 2 0 002.8 0L17 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M3 12l4-4 4 4-4 4-4-4zM21 12l-4-4-4 4 4 4 4-4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconInfo() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white/55"
            />
            <path
                d="M12 10v6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-white/55"
            />
            <path
                d="M12 7h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-white/55"
            />
        </svg>
    );
}

function IconLock() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M7 11V8a5 5 0 0110 0v3"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M6 11h12v10H6V11z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconUsers() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M17 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M9.5 11a4 4 0 100-8 4 4 0 000 8z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M22 21v-2a4 4 0 00-3-3.87"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M16.5 3.13a4 4 0 010 7.75"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconTicket() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 9V7a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 010 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 010-4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 7v10"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconMentor() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 20s-4-2-8-2V6c4 0 8 2 8 2s4-2 8-2v12c-4 0-8 2-8 2z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 8v12"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconShare() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M16 6l-4-4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
            <path
                d="M12 2v14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCash() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 7h18v10H3V7z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M12 14a2 2 0 100-4 2 2 0 000 4z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconBuild() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M3 21h18"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M7 21V8l5-5 5 5v13"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCompass() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 22a10 10 0 100-20 10 10 0 000 20z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M14.5 9.5l-2 5-5 2 2-5 5-2z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconUp() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M12 19V5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-black"
            />
            <path
                d="M5 12l7-7 7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black"
            />
        </svg>
    );
}

function IconList() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M8 6h13M8 12h13M8 18h13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-emerald-200"
            />
            <path
                d="M3 6h.01M3 12h.01M3 18h.01"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCalendar() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M7 3v3M17 3v3M4 7h16v14H4V7z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
            <path
                d="M4 11h16"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}

function IconCrown() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path
                d="M5 8l3 6 4-8 4 8 3-6v10H5V8z"
                stroke="currentColor"
                strokeWidth="2"
                className="text-emerald-200"
            />
        </svg>
    );
}
function SimpleFeature({ icon, title, desc }) {
    return (
        <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/0 p-4">
            <span className="text-emerald-200 mt-0.5">{icon}</span>
            <div>
                <p className="text-sm font-semibold italic text-white">
                    {title}
                </p>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {desc}
                </p>
            </div>
        </div>
    );
}
