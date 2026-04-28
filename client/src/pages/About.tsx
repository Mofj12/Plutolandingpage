import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const navLinks = ["Product", "Pricing", "Integrations", "Resources", "Company"];

const featureIcons = [
  { label: "Corporate Cards", icon: "/figmaAssets/icons-icon-library-1.svg", bg: "bg-[#fde9ac]" },
  { label: "Bill Payments", icon: "/figmaAssets/icons-icon-library.svg", bg: "bg-[#aff1c8]" },
  { label: "Reimbursements", icon: "/figmaAssets/icons-icon-library-2.svg", bg: "bg-[#aff1c8]" },
  { label: "AI-Powered Sync", icon: "/figmaAssets/icons-icon-library-3.svg", bg: "bg-[#ffc398]" },
  { label: "Real-Time Tracking", icon: "/figmaAssets/icons-icon-library.svg", bg: "bg-[#aff1c8]" },
];

const featureCards = [
  {
    title: "Full access to Pluto's product suite",
    description: "Cards, bills, reimbursements, AI, ERP sync — all included. No feature limits.",
    iconSrc: "/figmaAssets/icons-icon-library-1.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#fde9ac]",
  },
  {
    title: "Real-time spend tracking & control",
    description: "Know exactly what's been spent, by whom, before month end.",
    iconSrc: "/figmaAssets/icons-icon-library.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#aff1c8]",
  },
  {
    title: "Highest cashback on every spend",
    description: "2% uncapped FX + up to 1% domestic. Earn while your team spends.",
    iconSrc: "/figmaAssets/icons-icon-library-3.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#ffc398]",
  },
  {
    title: "Dedicated support, end to end",
    description: "A dedicated Pluto Account Manager from day one. Onboarding included.",
    iconSrc: "/figmaAssets/icons-icon-library-2.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#aff1c8]",
  },
];

const platformFeatures = [
  {
    title: "Programmable cards with real-time limits & control",
    description: "Set spend limits, merchant controls, and real-time alerts for every card and every team member.",
    tag: "Cards",
  },
  {
    title: "Custom approval workflows, enforced automatically",
    description: "Build multi-level approval chains that trigger automatically — no manual chasing needed.",
    tag: "Approvals",
  },
  {
    title: "Every transaction, captured and collected automatically",
    description: "Receipts, memos, and tax codes collected at point of spend. Your finance team will thank you.",
    tag: "Receipts",
  },
  {
    title: "AI that reads, categorises & processes",
    description: "Our AI engine extracts, classifies, and syncs every transaction to your ERP in seconds.",
    tag: "AI Sync",
  },
];

const trustedCompanies = [
  "Talabat", "Noon", "Careem", "Fetchr", "Deliveroo",
  "Snapchat", "Zomato", "Cliniq", "Floward", "Mumzworld",
  "Anghami", "Dubizzle", "Bayut", "Propertyfinder", "YAP",
];

const stats = [
  { value: "10,000+", label: "Cards Issued" },
  { value: "AED 2B+", label: "Transactions Processed" },
  { value: "98%", label: "Customer Satisfaction" },
];

export const About = (): JSX.Element => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#052f31] [font-family:'Inter_Tight',Helvetica]">
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 w-full bg-[#021314] border-b border-[#1d4143]">
        <div className="mx-auto flex max-w-[1376px] items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-[18px]">
              <img
                className="h-[28px] w-auto"
                alt="Pluto logo"
                src="/figmaAssets/pluto-logo.png"
              />
              <div className="h-[28px] w-px bg-[#1d4143]" />
              <img
                className="h-[28px] w-auto object-cover"
                alt="Tamara"
                src="/figmaAssets/wordmark-gradient-1.png"
              />
            </div>
            <div className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  data-testid={`nav-link-${link.toLowerCase()}`}
                  className="text-sm font-medium text-[#f1ebe2]/70 transition-colors hover:text-[#f1ebe2]"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden text-sm font-medium text-[#f1ebe2]/70 transition-colors hover:text-[#f1ebe2] lg:block"
            >
              Sign in
            </a>
            <Button
              data-testid="button-get-started-nav"
              className="rounded-md bg-[#36dd76] px-5 py-2 text-sm font-bold text-[#052f31] hover:bg-[#36dd76]/90"
              onClick={() => document.getElementById("signup-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get started for free
            </Button>
            <button
              className="block text-[#f1ebe2] lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="border-t border-[#1d4143] bg-[#021314] px-6 py-4 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="block py-2 text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2]"
              >
                {link}
              </a>
            ))}
            <a href="#" className="block py-2 text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2]">
              Sign in
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden bg-[#052f31] px-6 pb-0 pt-16 lg:px-10 lg:pt-20">
        <div className="mx-auto flex max-w-[1376px] flex-col items-center gap-12 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex max-w-[560px] flex-col items-start gap-7 lg:pb-16">
            <Badge className="inline-flex h-8 items-center justify-center gap-3 rounded-[90px] bg-[#1d4143] px-4 py-1 text-[#f1ebe2] hover:bg-[#1d4143]">
              <span className="relative h-[13px] w-7">
                <span className="absolute left-[15px] top-0 h-[13px] w-[13px] rounded-full bg-[#f1ebe2]" />
                <img
                  className="absolute left-px top-0 h-[13px] w-[13px]"
                  alt="Subtract"
                  src="/figmaAssets/subtract.svg"
                />
              </span>
              <span className="text-sm font-medium">Exclusive for Tamara Merchants</span>
            </Badge>
            <h1 className="[font-family:'Inter_Tight',Helvetica] text-[52px] font-extrabold leading-[1.05] tracking-[-1px] text-[#f1ebe2] lg:text-[68px]">
              Chaos Out.{" "}
              <br />
              <span className="[font-family:'Libre_Caslon_Condensed',Helvetica] italic font-bold text-[#36dd76]">
                Control in.
              </span>
            </h1>
            <p className="text-lg font-medium leading-[1.5] text-[#f1ebe2]/80">
              Manage all company spend in one place. Corporate cards, bill payments, reimbursements, and AI-powered ERP sync — all free for Tamara Merchants.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                data-testid="button-get-started-hero"
                className="h-12 rounded-md bg-[#36dd76] px-8 text-base font-bold text-[#052f31] hover:bg-[#36dd76]/90"
                onClick={() => document.getElementById("signup-form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get started for free
              </Button>
              <Button
                data-testid="button-see-how"
                variant="outline"
                className="h-12 rounded-md border-[#f1ebe2]/30 bg-transparent px-8 text-base font-bold text-[#f1ebe2] hover:bg-[#f1ebe2]/10 hover:text-[#f1ebe2]"
              >
                See how it works
              </Button>
            </div>
          </div>
          <div className="relative w-full flex-1 overflow-hidden rounded-t-2xl bg-[#0d2b2d] shadow-2xl lg:max-w-[740px]">
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section className="w-full bg-[#021314] px-6 py-8 lg:px-10">
        <div className="mx-auto max-w-[1376px]">
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8">
            {featureIcons.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded ${f.bg}`}>
                  <img src={f.icon} alt={f.label} className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-[#f1ebe2]/80">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PLUTO ── */}
      <section className="w-full px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto flex max-w-[1376px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex max-w-[480px] flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#36dd76]">About Pluto</p>
            <h2 className="[font-family:'Inter_Tight',Helvetica] text-[36px] font-bold leading-[1.15] text-[#f1ebe2] lg:text-[44px]">
              The spend management platform built for modern teams
            </h2>
            <p className="text-base font-medium leading-[1.65] text-[#f1ebe2]/70">
              Pluto is the UAE's leading spend management platform. Issue cards instantly, automate approvals, collect receipts, and sync to your ERP — all in one place. Trusted by thousands of businesses across the region.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Visa & Mastercard", "Multi-currency", "ERP Sync", "AI Receipts"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#36dd76]/30 px-4 py-1.5 text-sm font-medium text-[#36dd76]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-full flex-1 flex-col gap-4 lg:max-w-[680px]">
            <AboutProductMockup />
          </div>
        </div>
      </section>

      {/* ── FREE FOR TAMARA MERCHANTS ── */}
      <section className="w-full bg-[#021314] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1376px]">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#36dd76]">Free For Tamara Merchants</p>
            <h2 className="mt-3 [font-family:'Inter_Tight',Helvetica] text-[36px] font-bold leading-[1.15] text-[#f1ebe2] lg:text-[48px]">
              Everything Pluto offers.{" "}
              <span className="[font-family:'Libre_Caslon_Condensed',Helvetica] italic text-[#36dd76]">
                At no cost.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-[600px] text-base font-medium leading-[1.65] text-[#f1ebe2]/70">
              As a Tamara Merchant, you get full access to Pluto's complete platform — completely free. No subscriptions, no setup fees, no limits.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#2d5254] bg-[#0d2b2d] p-8">
              <div className="mb-4 inline-flex rounded-full bg-red-900/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
                Without Pluto
              </div>
              <ul className="flex flex-col gap-4">
                {[
                  "Manual expense reporting — hours wasted",
                  "Lost receipts and missing documentation",
                  "No real-time visibility on team spending",
                  "Month-end surprises and budget overruns",
                  "Chasing approvals over WhatsApp",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#f1ebe2]/60">
                    <span className="mt-1 text-red-400">✕</span>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#36dd76]/30 bg-[#0d2b2d] p-8">
              <div className="mb-4 inline-flex rounded-full bg-[#36dd76]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#36dd76]">
                With Pluto — Free
              </div>
              <ul className="flex flex-col gap-4">
                {[
                  "Real-time spend visibility across all cards",
                  "Automated receipt collection at point of spend",
                  "Custom approval workflows, fully automated",
                  "Instant ERP sync — no manual data entry",
                  "Dedicated Pluto Account Manager",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#f1ebe2]">
                    <span className="mt-1 text-[#36dd76]">✓</span>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#1d4143] bg-[#0a1e1f]">
            <PricingMockup />
          </div>
        </div>
      </section>

      {/* ── THE CHAOS BEFORE PLUTO ── */}
      <section className="w-full px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto flex max-w-[1376px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex max-w-[480px] flex-col gap-6">
            <div className="flex items-center gap-3">
              <img
                className="h-[28px] w-auto"
                alt="Pluto"
                src="/figmaAssets/pluto-logo.png"
              />
              <span className="text-sm font-semibold uppercase tracking-widest text-[#f1ebe2]/50">
                The Chaos Before Pluto
              </span>
            </div>
            <h2 className="[font-family:'Inter_Tight',Helvetica] text-[36px] font-bold leading-[1.15] text-[#f1ebe2] lg:text-[44px]">
              Sound familiar?
            </h2>
            <div className="flex flex-col gap-4">
              {[
                {
                  title: "Scattered spending",
                  desc: "Petty cash, personal cards, and multiple bank accounts — no single source of truth.",
                },
                {
                  title: "Receipt chaos",
                  desc: "Finance teams spend weeks chasing paper receipts and WhatsApp photos at month end.",
                },
                {
                  title: "Zero visibility",
                  desc: "No one knows how much has been spent until the bank statement arrives.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-[#1d4143] bg-[#0a1e1f] p-5">
                  <p className="text-base font-semibold text-[#f1ebe2]">{item.title}</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#f1ebe2]/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex w-full flex-1 items-center justify-center lg:max-w-[600px]">
            <ChaosBeforeMockup />
          </div>
        </div>
      </section>

      {/* ── EXTENDING TAMARA WITH PLUTO ── */}
      <section className="w-full bg-[#021314] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto flex w-full max-w-[1376px] flex-col items-center gap-[74px]">
          <div className="flex w-full max-w-[929px] flex-col items-center gap-[58px] text-center">
            <header className="flex items-center gap-[33.27px]">
              <img
                className="h-[32.61px] w-[115.98px]"
                alt="Pluto logo"
                src="/figmaAssets/pluto-logo.png"
              />
              <img
                className="h-[39.92px] w-[1.17px]"
                alt="Line"
                src="/figmaAssets/line-233.svg"
              />
              <img
                className="h-[36.02px] w-[111.1px] object-cover"
                alt="Wordmark gradient"
                src="/figmaAssets/wordmark-gradient-1.png"
              />
            </header>
            <div className="flex w-full flex-col items-center justify-center gap-6">
              <Badge className="inline-flex h-8 items-center justify-center gap-3 rounded-[90px] bg-bgbg-sub-700 px-4 py-1 text-texttext-light-strong hover:bg-bgbg-sub-700">
                <span className="relative h-[13.39px] w-7">
                  <span className="absolute left-[15px] top-0 h-[13px] w-[13px] rounded-[6.7px] bg-[#f1ebe2]" />
                  <img
                    className="absolute left-px top-0 h-[13px] w-[13px]"
                    alt="Subtract"
                    src="/figmaAssets/subtract.svg"
                  />
                </span>
                <span className="font-desktop-body-s-med-14 font-[number:var(--desktop-body-s-med-14-font-weight)] text-[length:var(--desktop-body-s-med-14-font-size)] leading-[var(--desktop-body-s-med-14-line-height)] tracking-[var(--desktop-body-s-med-14-letter-spacing)] [font-style:var(--desktop-body-s-med-14-font-style)]">
                  Exclusive for Tamara Merchants
                </span>
              </Badge>
              <h2 className="w-full text-center [font-family:'Inter_Tight',Helvetica] text-[40px] font-normal leading-[44px] tracking-[0] text-transparent md:text-[48px] md:leading-[52px] lg:text-[56px] lg:leading-[56px]">
                <span className="font-extrabold text-[#f1ebe2] lg:leading-[58.8px]">
                  Extending&nbsp;&nbsp;Tamara{" "}
                </span>
                <span className="[font-family:'Libre_Caslon_Condensed-Italic',Helvetica] italic text-[#36dd76] lg:leading-[58.8px]">
                  With Pluto
                </span>
                <span className="italic text-[#36dd76] leading-[0.1px]">.</span>
              </h2>
              <p className="w-full max-w-[793px] font-desktop-body-m-med-16 font-[number:var(--desktop-body-m-med-16-font-weight)] text-[length:var(--desktop-body-m-med-16-font-size)] leading-[var(--desktop-body-m-med-16-line-height)] tracking-[var(--desktop-body-m-med-16-letter-spacing)] text-[#f1ebe2] [font-style:var(--desktop-body-m-med-16-font-style)]">
                Get full spend control, real-time visibility, and smart automation
                - all powered by Pluto, at no cost.
              </p>
              <Button
                data-testid="button-get-started-tamara"
                className="h-auto min-h-12 rounded-md bg-primaryprimary-green px-10 py-[15px] font-desktop-btn-l-bold-16 font-[number:var(--desktop-btn-l-bold-16-font-weight)] text-[length:var(--desktop-btn-l-bold-16-font-size)] leading-[var(--desktop-btn-l-bold-16-line-height)] tracking-[var(--desktop-btn-l-bold-16-letter-spacing)] text-texttext-dark hover:bg-primaryprimary-green/90 [font-style:var(--desktop-btn-l-bold-16-font-style)]"
                onClick={() => document.getElementById("signup-form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get started for free
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-[74px]">
            <div className="grid w-full grid-cols-1 gap-x-[26px] gap-y-[38px] lg:grid-cols-2">
              {featureCards.map((card) => (
                <Card
                  key={card.title}
                  className="border-0 rounded-none bg-[#1d4143] shadow-none"
                >
                  <CardContent className="flex h-full flex-col items-start gap-5 px-[21px] py-[25px] sm:px-10 sm:py-[43px]">
                    <div
                      className={`relative flex h-[42px] w-[42px] items-center justify-center ${card.iconBg}`}
                    >
                      <img
                        className="h-[52.38%] w-[52.38%]"
                        alt={card.iconAlt}
                        src={card.iconSrc}
                      />
                    </div>
                    <div className="flex w-full flex-col items-start gap-2">
                      <h3 className="[font-family:'Inter_Tight',Helvetica] text-[24px] font-semibold leading-[28.8px] tracking-[0] text-[#f1ebe2]">
                        {card.title}
                      </h3>
                      <p className="[font-family:'Inter_Tight',Helvetica] text-base font-normal leading-[19.2px] tracking-[0] text-[#f1ebe2]">
                        {card.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex w-full flex-col items-center gap-1 text-center">
              <p className="[font-family:'Inter_Tight',Helvetica] text-[32px] font-bold italic leading-[49.9px] tracking-[0] text-[#4be586]">
                Exclusive for Tamara merchants completely free.
              </p>
              <p className="[font-family:'Inter_Tight',Helvetica] text-[32px] font-medium leading-[49.9px] tracking-[0] text-[#f1ebe2]">
                No extra fees. Just smarter finance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EVERYTHING YOU NEED — OUR PLATFORM ── */}
      <section className="w-full px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1376px]">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#36dd76]">Everything you need.</p>
            <h2 className="mt-2 [font-family:'Libre_Caslon_Condensed',Helvetica] italic text-[40px] font-bold text-[#f1ebe2] lg:text-[52px]">
              Our Platform.
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
            <div className="flex flex-col gap-3 lg:w-[340px] lg:flex-shrink-0">
              {platformFeatures.map((f, i) => (
                <button
                  key={f.tag}
                  data-testid={`button-platform-feature-${i}`}
                  onClick={() => setActiveFeature(i)}
                  className={`w-full rounded-xl p-5 text-left transition-all ${
                    activeFeature === i
                      ? "bg-[#1d4143] border border-[#36dd76]/40"
                      : "bg-[#0a1e1f] border border-[#1d4143] hover:bg-[#0d2b2d]"
                  }`}
                >
                  <span className={`text-xs font-bold uppercase tracking-wider ${activeFeature === i ? "text-[#36dd76]" : "text-[#36dd76]/50"}`}>
                    {f.tag}
                  </span>
                  <p className={`mt-2 text-sm font-semibold leading-snug ${activeFeature === i ? "text-[#f1ebe2]" : "text-[#f1ebe2]/60"}`}>
                    {f.title}
                  </p>
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-hidden rounded-2xl border border-[#1d4143] bg-[#0a1e1f]">
              <PlatformFeatureMockup feature={platformFeatures[activeFeature]} index={activeFeature} />
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY UAE'S LEADING COMPANIES ── */}
      <section className="w-full bg-[#021314] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1376px]">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#36dd76]">Trusted by UAE's Leading Companies</p>
            <h2 className="mt-2 [font-family:'Inter_Tight',Helvetica] text-[32px] font-bold text-[#f1ebe2] lg:text-[40px]">
              See Pluto in action
            </h2>
          </div>
          <div className="mb-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {trustedCompanies.map((company) => (
              <span
                key={company}
                data-testid={`text-company-${company.toLowerCase()}`}
                className="text-base font-semibold text-[#f1ebe2]/40 transition-colors hover:text-[#f1ebe2]/70"
              >
                {company}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                data-testid={`stat-${stat.label.toLowerCase().replace(/ /g, "-")}`}
                className="flex flex-col items-center gap-2 rounded-2xl border border-[#1d4143] bg-[#0a1e1f] py-10"
              >
                <span className="[font-family:'Inter_Tight',Helvetica] text-[44px] font-extrabold text-[#36dd76] lg:text-[52px]">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-[#f1ebe2]/60">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="w-full px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1376px]">
          <div className="overflow-hidden rounded-3xl bg-[#0a1e1f]">
            <div className="flex flex-col lg:flex-row">
              <div className="relative flex h-[280px] w-full items-end bg-gradient-to-br from-[#1d4143] to-[#052f31] lg:h-auto lg:w-[380px] lg:flex-shrink-0">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-full w-full items-end justify-center overflow-hidden">
                    <div className="h-[260px] w-[200px] rounded-t-full bg-gradient-to-b from-[#2d5254] to-[#1d4143]" />
                  </div>
                </div>
                <div className="relative z-10 w-full bg-gradient-to-t from-[#0a1e1f] to-transparent p-6 pt-16">
                  <p className="text-base font-bold text-[#f1ebe2]">Ahmed Al Rashid</p>
                  <p className="text-sm text-[#f1ebe2]/60">CFO, Noon</p>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-6 p-8 lg:p-14">
                <div className="text-[60px] leading-none text-[#36dd76]/30">"</div>
                <blockquote className="[font-family:'Inter_Tight',Helvetica] text-[22px] font-medium leading-[1.5] text-[#f1ebe2] lg:text-[28px]">
                  Pluto completely transformed how we manage company spending. What used to take our finance team weeks now happens in real time. The visibility alone has saved us hundreds of hours every month.
                </blockquote>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="text-[#36dd76]">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GET FREE ACCESS FORM ── */}
      <section id="signup-form" className="w-full bg-[#021314] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[680px]">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#36dd76]">Get Free Access</p>
            <h2 className="mt-3 [font-family:'Inter_Tight',Helvetica] text-[36px] font-bold leading-[1.15] text-[#f1ebe2] lg:text-[44px]">
              Start managing your spend today
            </h2>
            <p className="mt-3 text-base font-medium text-[#f1ebe2]/60">
              Join thousands of UAE businesses already using Pluto — completely free for Tamara Merchants.
            </p>
          </div>
          <SignupForm />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full border-t border-[#1d4143] bg-[#021314] px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-[1376px] flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <div className="flex items-center gap-5">
            <img className="h-[24px] w-auto" alt="Pluto logo" src="/figmaAssets/pluto-logo.png" />
            <div className="h-[20px] w-px bg-[#1d4143]" />
            <img className="h-[24px] w-auto object-cover" alt="Tamara" src="/figmaAssets/wordmark-gradient-1.png" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#f1ebe2]/50">
            <a href="#" className="hover:text-[#f1ebe2]">Privacy Policy</a>
            <a href="#" className="hover:text-[#f1ebe2]">Terms of Service</a>
            <a href="#" className="hover:text-[#f1ebe2]">Contact</a>
          </div>
          <p className="text-sm text-[#f1ebe2]/30">© 2025 Pluto. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
};

/* ─── STYLED MOCKUP COMPONENTS ─── */

function DashboardMockup() {
  return (
    <div className="w-full bg-[#0d2b2d] p-4 pt-6">
      <div className="mb-4 flex items-center gap-2 px-2">
        <div className="h-3 w-3 rounded-full bg-red-500/60" />
        <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
        <div className="h-3 w-3 rounded-full bg-green-500/60" />
        <div className="ml-4 h-6 flex-1 rounded bg-[#1d4143]" />
      </div>
      <div className="grid grid-cols-3 gap-3 px-2 pb-2">
        {[
          { label: "Total Spend", value: "AED 243,800", change: "+12%" },
          { label: "Cards Active", value: "48", change: "+3" },
          { label: "Pending Approvals", value: "7", change: "-2" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg bg-[#1d4143] p-3">
            <p className="text-xs text-[#f1ebe2]/50">{item.label}</p>
            <p className="mt-1 text-lg font-bold text-[#f1ebe2]">{item.value}</p>
            <p className="text-xs text-[#36dd76]">{item.change}</p>
          </div>
        ))}
      </div>
      <div className="mx-2 mb-3 rounded-lg bg-[#1d4143] p-3">
        <p className="mb-3 text-xs font-semibold text-[#f1ebe2]/70">Recent Transactions</p>
        {[
          { name: "AWS Services", amount: "AED 12,400", cat: "Software", time: "2m ago" },
          { name: "Office Supplies", amount: "AED 840", cat: "Operations", time: "1h ago" },
          { name: "Team Lunch", amount: "AED 320", cat: "Food & Bev", time: "3h ago" },
          { name: "Uber Business", amount: "AED 95", cat: "Travel", time: "5h ago" },
          { name: "Google Ads", amount: "AED 6,200", cat: "Marketing", time: "Yesterday" },
        ].map((tx) => (
          <div key={tx.name} className="flex items-center justify-between py-2 border-b border-[#2d5254] last:border-0">
            <div>
              <p className="text-xs font-semibold text-[#f1ebe2]">{tx.name}</p>
              <p className="text-[10px] text-[#f1ebe2]/40">{tx.cat} · {tx.time}</p>
            </div>
            <p className="text-xs font-bold text-[#f1ebe2]">{tx.amount}</p>
          </div>
        ))}
      </div>
      <div className="mx-2 mb-2 rounded-lg bg-[#36dd76]/10 border border-[#36dd76]/20 p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#36dd76]">Cashback earned this month</p>
            <p className="text-xl font-extrabold text-[#36dd76]">AED 2,438</p>
          </div>
          <div className="rounded-full bg-[#36dd76]/20 px-3 py-1 text-xs font-bold text-[#36dd76]">2% FX</div>
        </div>
      </div>
    </div>
  );
}

function AboutProductMockup() {
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl bg-[#0d2b2d] border border-[#1d4143] p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#36dd76]/70">Card Management</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "Marketing Team", limit: "AED 50,000", used: 68, color: "#36dd76" },
            { name: "Operations", limit: "AED 30,000", used: 42, color: "#4be586" },
            { name: "Engineering", limit: "AED 20,000", used: 91, color: "#ffc398" },
            { name: "HR & Admin", limit: "AED 10,000", used: 25, color: "#36dd76" },
          ].map((card) => (
            <div key={card.name} className="rounded-lg bg-[#1d4143] p-3">
              <p className="text-xs font-semibold text-[#f1ebe2]">{card.name}</p>
              <p className="text-[10px] text-[#f1ebe2]/50">Limit: {card.limit}</p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#2d5254]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${card.used}%`, backgroundColor: card.color }}
                />
              </div>
              <p className="mt-1 text-[10px] text-[#f1ebe2]/50">{card.used}% used</p>
            </div>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-[#0d2b2d] border border-[#1d4143] p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#36dd76]/70">Powered by</p>
        <div className="flex items-center gap-6">
          <div className="rounded-lg bg-[#1d4143] px-5 py-3">
            <p className="text-sm font-bold text-[#f1ebe2]">VISA</p>
          </div>
          <div className="rounded-lg bg-[#1d4143] px-5 py-3">
            <p className="text-sm font-bold text-[#f1ebe2]">MASTERCARD</p>
          </div>
          <div className="flex-1 text-xs text-[#f1ebe2]/40 leading-relaxed">
            Issue both Visa and Mastercard — virtual and physical cards for every team member.
          </div>
        </div>
      </div>
    </div>
  );
}

function PricingMockup() {
  return (
    <div className="flex flex-col gap-0 p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-10">
      <div className="flex-1">
        <div className="mb-4 inline-flex rounded-full bg-[#36dd76]/20 px-4 py-2 text-sm font-bold text-[#36dd76]">
          FREE for Tamara Merchants
        </div>
        <p className="text-[48px] font-extrabold text-[#36dd76]">AED 0</p>
        <p className="text-sm font-medium text-[#f1ebe2]/50">per month. Forever.</p>
        <div className="mt-4 flex flex-col gap-2">
          {["Unlimited cards", "Unlimited users", "All integrations", "24/7 support"].map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-[#f1ebe2]/80">
              <span className="text-[#36dd76]">✓</span> {f}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex-1 lg:mt-0">
        <div className="rounded-2xl bg-[#1d4143] p-6">
          <div className="mb-1 text-xs font-semibold text-[#f1ebe2]/50">Available Balance</div>
          <div className="text-3xl font-extrabold text-[#f1ebe2]">AED 9,504.20</div>
          <div className="mt-4 flex gap-2">
            <div className="flex-1 rounded-lg bg-[#2d5254] p-3 text-center">
              <p className="text-xs text-[#f1ebe2]/50">Cards</p>
              <p className="text-lg font-bold text-[#f1ebe2]">12</p>
            </div>
            <div className="flex-1 rounded-lg bg-[#2d5254] p-3 text-center">
              <p className="text-xs text-[#f1ebe2]/50">This Month</p>
              <p className="text-lg font-bold text-[#36dd76]">AED 24K</p>
            </div>
            <div className="flex-1 rounded-lg bg-[#2d5254] p-3 text-center">
              <p className="text-xs text-[#f1ebe2]/50">Cashback</p>
              <p className="text-lg font-bold text-[#36dd76]">AED 480</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChaosBeforeMockup() {
  return (
    <div className="relative flex items-center justify-center gap-4">
      {[
        { app: "WhatsApp", color: "#25D366", items: ["Receipt photo 1", "Receipt photo 2", "Where's my approval?", "Has anyone paid?"] },
        { app: "Email", color: "#EA4335", items: ["RE: Expense claim", "FWD: Invoice", "Approval needed", "Monthly report???"] },
      ].map((phone) => (
        <div
          key={phone.app}
          className="w-[160px] overflow-hidden rounded-3xl border-2 border-[#2d5254] bg-[#0a1e1f] shadow-2xl"
        >
          <div className="flex items-center gap-2 p-3" style={{ backgroundColor: phone.color + "20" }}>
            <div className="h-8 w-8 rounded-full" style={{ backgroundColor: phone.color }} />
            <span className="text-xs font-bold text-[#f1ebe2]">{phone.app}</span>
          </div>
          <div className="flex flex-col gap-1 p-2">
            {phone.items.map((msg) => (
              <div key={msg} className="rounded-lg bg-[#1d4143] px-2 py-1.5">
                <p className="text-[9px] text-[#f1ebe2]/70">{msg}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function PlatformFeatureMockup({ feature, index }: { feature: typeof platformFeatures[0]; index: number }) {
  const colors = ["#36dd76", "#4be586", "#ffc398", "#aff1c8"];
  const color = colors[index];

  const mockScreens = [
    [
      { label: "Card Holder", value: "Sarah Al Mansoori" },
      { label: "Monthly Limit", value: "AED 15,000" },
      { label: "Merchant Lock", value: "AWS, Google, Azure" },
      { label: "Status", value: "Active" },
    ],
    [
      { label: "Requestor", value: "Mohammed Hassan" },
      { label: "Amount", value: "AED 4,200" },
      { label: "Approver 1", value: "✓ Ahmed (CFO)" },
      { label: "Approver 2", value: "⏳ Pending GM" },
    ],
    [
      { label: "Receipt", value: "IMG_3401.jpg" },
      { label: "Amount", value: "AED 1,840" },
      { label: "Category", value: "Software" },
      { label: "AI Status", value: "✓ Auto-processed" },
    ],
    [
      { label: "Transaction", value: "Office Supplies" },
      { label: "Amount", value: "AED 640" },
      { label: "AI Category", value: "Operations" },
      { label: "ERP Sync", value: "✓ SAP updated" },
    ],
  ];

  return (
    <div className="flex h-full min-h-[380px] flex-col justify-between p-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider" style={{ color }}>
          {feature.tag}
        </span>
        <h3 className="mt-3 [font-family:'Inter_Tight',Helvetica] text-[22px] font-bold leading-snug text-[#f1ebe2]">
          {feature.title}
        </h3>
        <p className="mt-3 text-sm font-medium leading-relaxed text-[#f1ebe2]/60">
          {feature.description}
        </p>
      </div>
      <div className="mt-8 overflow-hidden rounded-xl bg-[#1d4143] p-5">
        <div className="flex flex-col gap-3">
          {mockScreens[index].map((row) => (
            <div key={row.label} className="flex items-center justify-between border-b border-[#2d5254] pb-2 last:border-0 last:pb-0">
              <span className="text-xs text-[#f1ebe2]/50">{row.label}</span>
              <span className="text-xs font-semibold text-[#f1ebe2]">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SignupForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#36dd76]/30 bg-[#0a1e1f] p-10 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#36dd76]/20">
          <span className="text-3xl text-[#36dd76]">✓</span>
        </div>
        <h3 className="text-xl font-bold text-[#f1ebe2]">You're on the list!</h3>
        <p className="text-sm font-medium text-[#f1ebe2]/60">
          Our team will reach out within 24 hours to get your account set up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#f1ebe2]/60">
            First Name
          </label>
          <input
            data-testid="input-first-name"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            placeholder="Ahmed"
            className="h-12 rounded-lg border border-[#1d4143] bg-[#0a1e1f] px-4 text-sm font-medium text-[#f1ebe2] placeholder:text-[#f1ebe2]/30 focus:border-[#36dd76]/50 focus:outline-none focus:ring-1 focus:ring-[#36dd76]/30"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#f1ebe2]/60">
            Last Name
          </label>
          <input
            data-testid="input-last-name"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            placeholder="Al Rashid"
            className="h-12 rounded-lg border border-[#1d4143] bg-[#0a1e1f] px-4 text-sm font-medium text-[#f1ebe2] placeholder:text-[#f1ebe2]/30 focus:border-[#36dd76]/50 focus:outline-none focus:ring-1 focus:ring-[#36dd76]/30"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#f1ebe2]/60">
          Company Name
        </label>
        <input
          data-testid="input-company"
          required
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          placeholder="Your company"
          className="h-12 rounded-lg border border-[#1d4143] bg-[#0a1e1f] px-4 text-sm font-medium text-[#f1ebe2] placeholder:text-[#f1ebe2]/30 focus:border-[#36dd76]/50 focus:outline-none focus:ring-1 focus:ring-[#36dd76]/30"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#f1ebe2]/60">
          Business Email
        </label>
        <input
          data-testid="input-email"
          required
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="ahmed@company.com"
          className="h-12 rounded-lg border border-[#1d4143] bg-[#0a1e1f] px-4 text-sm font-medium text-[#f1ebe2] placeholder:text-[#f1ebe2]/30 focus:border-[#36dd76]/50 focus:outline-none focus:ring-1 focus:ring-[#36dd76]/30"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#f1ebe2]/60">
          Phone Number
        </label>
        <input
          data-testid="input-phone"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+971 50 000 0000"
          className="h-12 rounded-lg border border-[#1d4143] bg-[#0a1e1f] px-4 text-sm font-medium text-[#f1ebe2] placeholder:text-[#f1ebe2]/30 focus:border-[#36dd76]/50 focus:outline-none focus:ring-1 focus:ring-[#36dd76]/30"
        />
      </div>
      <Button
        data-testid="button-submit-form"
        type="submit"
        className="mt-2 h-13 rounded-lg bg-[#36dd76] py-4 text-base font-bold text-[#052f31] hover:bg-[#36dd76]/90"
      >
        Get Free Access
      </Button>
      <p className="text-center text-xs text-[#f1ebe2]/30">
        No credit card required. Exclusively available for Tamara Merchants.
      </p>
    </form>
  );
}
