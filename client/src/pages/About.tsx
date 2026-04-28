import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X, ChevronRight, ArrowRight } from "lucide-react";

const featureCards = [
  {
    title: "Full access to Pluto's product suite",
    description: "Cards, bills, reimbursements, AI, ERP sync — all included. No feature limits.",
    iconSrc: "/figmaAssets/icons-icon-library-1.svg",
    iconBg: "bg-[#fde9ac]",
  },
  {
    title: "Real-time spend tracking & control",
    description: "Know exactly what's been spent, by whom, before month end.",
    iconSrc: "/figmaAssets/icons-icon-library.svg",
    iconBg: "bg-[#aff1c8]",
  },
  {
    title: "Highest cashback on every spend",
    description: "2% uncapped FX + up to 1% domestic. Earn while your team spends.",
    iconSrc: "/figmaAssets/icons-icon-library-3.svg",
    iconBg: "bg-[#ffc398]",
  },
  {
    title: "Dedicated support, end to end",
    description: "A dedicated Pluto Account Manager from day one. Onboarding included.",
    iconSrc: "/figmaAssets/icons-icon-library-2.svg",
    iconBg: "bg-[#aff1c8]",
  },
];

const heroFeatures = [
  {
    iconBg: "bg-[#f87b6e]",
    label: "Programmable Cards",
    sub: "Design & set rules for each card",
  },
  {
    iconBg: "bg-[#f0c354]",
    label: "Spend Controls",
    sub: "Set custom spend limits & budgets",
  },
  {
    iconBg: "bg-[#4be586]",
    label: "Expense Tracking",
    sub: "Track & categorize every expense",
  },
  {
    iconBg: "bg-[#c9b8f0]",
    label: "AI Analytics",
    sub: "Automate your expenses with AI",
  },
  {
    iconBg: "bg-[#f0c354]",
    label: "Cashback Bonus",
    sub: "Earn rewards with every card spend",
  },
];

const aboutTags = [
  "Virtual Cards",
  "Expense Tracking",
  "Spend Limits",
  "Bills",
  "Refunds",
  "Teams",
  "Reimbursements",
  "IRL Card Issuing",
];

const freeFeatures = [
  "Virtual & Physical Cards",
  "Unlimited team members",
  "Real-time spend tracking",
  "Bill payments & management",
  "Expense reimbursements",
  "Accounting integrations (ERP sync)",
  "Dedicated Tamara champion support",
  "Pluto AI spend analytics",
  "Custom approval workflows",
];

const paidFeatures = [
  "Virtual & Physical Cards",
  "Limited team members",
  "Real-time spend tracking",
  "Bill payments & management",
  "Expense reimbursements",
  "Accounting integrations (ERP sync)",
  "Standard support only",
  "Basic analytics",
  { text: "Custom approval workflows", blocked: true },
];

const platformTabs = [
  {
    label: "Cards",
    title: "Programmable cards with real-time spend control",
    features: [
      "Issue unlimited virtual & physical cards",
      "Set spend limits per card or per person",
      "Block specific merchant categories",
      "Real-time notifications on every transaction",
    ],
  },
  {
    label: "Approvals",
    title: "Custom approval workflows, unlimited admins, and more",
    features: [
      "Multi-level approval flows for expenses",
      "Unlimited admin roles & permissions",
      "Mobile & web approvals in real-time",
      "Auto-approve rules for recurring expenses",
    ],
  },
  {
    label: "Accounting",
    title: "Every transaction, coded and synced automatically",
    features: [
      "Automatic GL coding on every transaction",
      "Native sync with SAP, Oracle, Xero & more",
      "Custom chart of accounts mapping",
      "One-click month-end close",
    ],
  },
  {
    label: "AI",
    title: "AI that reads, categorizes, & classifies",
    features: [
      "Receipt scanning & data extraction",
      "Automatic expense categorization",
      "Anomaly detection & fraud alerts",
      "AI-powered spend forecasting",
    ],
  },
  {
    label: "Analytics",
    title: "Deep analytics across every dollar spent",
    features: [
      "Real-time spend dashboards by team, project, or vendor",
      "Budget vs actual comparisons",
      "Custom report builder",
      "Export to CSV, PDF, or BI tools",
    ],
  },
];

const companyLogos = [
  "Chalhoub", "Reon", "Newsport", "Hungry", "Hala",
  "Bayzat", "Kitopi", "Property Finder", "Namshi", "Talabat",
  "Floward", "Al Rostamani", "The Luxury Closet", "Autopart",
];

const stats = [
  { value: "10,000+", label: "Active cards" },
  { value: "AED 2B+", label: "Transactions processed" },
  { value: "98%", label: "Customer satisfaction" },
];

export const About = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
  });

  return (
    <div className="min-h-screen w-full bg-[#052f31] font-['Inter_Tight',Helvetica]">
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#052f31] px-6 lg:px-12">
        <div className="flex items-center gap-5">
          <img
            className="h-[28px] w-auto"
            alt="Pluto logo"
            src="/figmaAssets/pluto-logo.png"
          />
          <img
            className="h-[28px] w-[1px]"
            alt="Divider"
            src="/figmaAssets/line-233.svg"
          />
          <img
            className="h-[26px] w-auto object-contain"
            alt="Tamara wordmark"
            src="/figmaAssets/wordmark-gradient-1.png"
          />
        </div>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#about" className="text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2] transition-colors">
            Products
          </a>
          <a href="#platform" className="text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2] transition-colors">
            Features
          </a>
          <a href="#trusted" className="text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2] transition-colors">
            About
          </a>
          <a href="#form" className="text-sm font-medium text-[#f1ebe2]/70 hover:text-[#f1ebe2] transition-colors">
            Contact
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="hidden h-9 px-4 text-sm font-semibold text-[#f1ebe2] hover:bg-white/10 sm:flex"
          >
            Log in
          </Button>
          <Button
            className="h-9 rounded-md bg-[#36dd76] px-4 text-sm font-bold text-[#052f31] hover:bg-[#4be586]"
            onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get Free Access
          </Button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#052f31] px-6 pb-0 pt-20 lg:px-12 lg:pt-24">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-16 lg:flex-row lg:items-start lg:gap-12">
          {/* Left */}
          <div className="flex flex-1 flex-col gap-7 lg:pt-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#c0392b]/20 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#e74c3c]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#f1ebe2]">
                Exclusive for Tamara Merchants
              </span>
            </span>
            <h1 className="text-[48px] font-extrabold leading-[1.1] tracking-tight text-[#f1ebe2] lg:text-[64px]">
              Chaos Out.
              <br />
              <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
                Control In.
              </span>
            </h1>
            <p className="max-w-[480px] text-base font-medium leading-relaxed text-[#f1ebe2]/70 lg:text-lg">
              Use compliant cards, automate expenses, limit team spend, track
              receipts, sync your ERP and everything else — all powered by
              Pluto, free for Tamara merchants.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                className="h-12 rounded-md bg-[#36dd76] px-8 text-base font-bold text-[#052f31] hover:bg-[#4be586]"
                onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Free Access
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-md border-white/20 bg-transparent px-8 text-base font-semibold text-[#f1ebe2] hover:bg-white/10"
              >
                Activate with Pluto
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <img
                className="h-6 w-auto object-contain"
                alt="Tamara"
                src="/figmaAssets/wordmark-gradient-1.png"
              />
              <span className="text-sm text-[#f1ebe2]/50">Official partner programme</span>
            </div>
          </div>
          {/* Right – Dashboard mockup */}
          <div className="relative flex-1 lg:min-h-[480px]">
            <div className="relative ml-auto w-full max-w-[580px]">
              {/* Laptop screen */}
              <div className="relative w-full rounded-xl border border-white/10 bg-[#0d3335] p-4 shadow-2xl">
                {/* Browser chrome */}
                <div className="mb-3 flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
                  <div className="mx-2 h-5 flex-1 rounded-md bg-white/5 text-center text-[10px] leading-5 text-white/30">
                    app.getpluto.co
                  </div>
                </div>
                {/* Dashboard content */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 rounded-lg bg-[#1d4143] p-3">
                    <p className="mb-2 text-xs font-medium text-[#f1ebe2]/50">Total Spend</p>
                    <p className="text-2xl font-bold text-[#f1ebe2]">AED 128,450</p>
                    <div className="mt-3 flex items-end gap-1">
                      {[40, 65, 45, 80, 55, 90, 72, 85, 60, 95, 78, 100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-[#36dd76]/60"
                          style={{ height: `${h * 0.5}px` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex-1 rounded-lg bg-[#1d4143] p-2">
                      <p className="text-[10px] text-[#f1ebe2]/50">Cards</p>
                      <p className="text-lg font-bold text-[#36dd76]">48</p>
                    </div>
                    <div className="flex-1 rounded-lg bg-[#1d4143] p-2">
                      <p className="text-[10px] text-[#f1ebe2]/50">Teams</p>
                      <p className="text-lg font-bold text-[#f1ebe2]">12</p>
                    </div>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {["Marketing", "Operations", "Sales", "Finance"].map((dept) => (
                    <div key={dept} className="flex items-center justify-between rounded-lg bg-[#1d4143] px-3 py-2">
                      <span className="text-xs text-[#f1ebe2]/70">{dept}</span>
                      <span className="text-xs font-semibold text-[#36dd76]">↑ Active</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Phone */}
              <div className="absolute -bottom-8 -right-4 w-28 rounded-[18px] border border-white/20 bg-[#052f31] p-2 shadow-xl lg:w-36">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#f1ebe2]">Pluto</span>
                  <div className="h-1.5 w-1.5 rounded-full bg-[#36dd76]" />
                </div>
                <div className="space-y-1.5">
                  {["Lunch – AED 55", "Travel – AED 340", "Office – AED 120"].map((t) => (
                    <div key={t} className="flex items-center gap-1.5 rounded-md bg-[#1d4143] p-1.5">
                      <div className="h-4 w-4 rounded-full bg-[#36dd76]/30" />
                      <span className="text-[9px] text-[#f1ebe2]/80">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Card chip */}
              <div className="absolute -left-4 bottom-12 w-24 rounded-xl bg-gradient-to-br from-[#1d4143] to-[#052f31] p-3 shadow-xl ring-1 ring-white/10 lg:w-28">
                <div className="mb-3 flex justify-between">
                  <div className="h-4 w-6 rounded-sm bg-yellow-300/80" />
                  <span className="text-[10px] font-bold text-[#f1ebe2]/80">PLUTO</span>
                </div>
                <p className="text-[9px] text-[#f1ebe2]/50">•••• 4821</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Feature strip ── */}
        <div className="mx-auto mt-20 max-w-[1280px]">
          <div className="grid grid-cols-2 gap-6 border-t border-white/10 py-10 sm:grid-cols-5">
            {heroFeatures.map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-3 text-center">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${f.iconBg}`}>
                  <div className="h-5 w-5 rounded bg-white/60" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#f1ebe2]">{f.label}</p>
                  <p className="mt-0.5 text-xs text-[#f1ebe2]/50">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PLUTO ── */}
      <section id="about" className="bg-[#052f31] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-16 lg:flex-row lg:items-center lg:gap-20">
          {/* Left */}
          <div className="flex flex-1 flex-col gap-8">
            <h2 className="text-[40px] font-extrabold leading-tight tracking-tight text-[#f1ebe2] lg:text-[52px]">
              About{" "}
              <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
                Pluto
              </span>
            </h2>
            <p className="max-w-[480px] text-base leading-relaxed text-[#f1ebe2]/70">
              Pluto is the spend management platform built for UAE businesses.
              Offering corporate cards, expense management, approvals, ERP
              integrations, and more — all in one place.
            </p>
            <div className="flex flex-wrap gap-2">
              {aboutTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 px-3 py-1 text-sm font-medium text-[#f1ebe2]/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {/* Right – awards + payment cards */}
          <div className="flex flex-1 flex-col gap-4">
            <div className="rounded-xl border border-white/10 bg-[#1d4143] p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#f1ebe2]/70">Recognised by</span>
              </div>
              <div className="flex gap-4">
                {["Top 50", "Top 100", "Best FinTech"].map((award) => (
                  <div
                    key={award}
                    className="flex flex-1 flex-col items-center gap-2 rounded-lg border border-white/10 p-3 text-center"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-yellow-400/50 bg-yellow-400/10">
                      <span className="text-lg">🏆</span>
                    </div>
                    <span className="text-xs font-semibold text-[#f1ebe2]/70">{award}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#1d4143] p-4">
                <p className="mb-3 text-xs text-[#f1ebe2]/50">Accepted cards</p>
                <div className="flex gap-2">
                  <div className="h-7 w-10 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold text-white/70">AMEX</div>
                  <div className="h-7 w-10 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold text-white/70">VISA</div>
                  <div className="flex h-7 w-10 items-center justify-center rounded bg-white/10">
                    <div className="relative">
                      <div className="h-4 w-4 rounded-full bg-red-400/70" />
                      <div className="absolute -right-1.5 top-0 h-4 w-4 rounded-full bg-orange-400/70" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#1d4143] p-4">
                <p className="mb-1 text-xs text-[#f1ebe2]/50">Card issuance</p>
                <p className="text-sm font-semibold text-[#f1ebe2]">Physical &amp; Virtual</p>
                <p className="text-xs text-[#36dd76]">Instant activation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FREE FOR TAMARA MERCHANTS ── */}
      <section className="bg-[#f1ebe2] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 text-center">
            <p className="font-['Libre_Caslon_Condensed',Helvetica] text-[20px] italic text-[#052f31]/60">
              Free for
            </p>
            <h2 className="text-[48px] font-extrabold leading-tight tracking-tight text-[#052f31] lg:text-[60px]">
              Tamara Merchants.
            </h2>
            <p className="mx-auto mt-4 max-w-[540px] text-base text-[#052f31]/60">
              Tamara merchants get full access to Pluto completely free.
              No hidden fees, no credit card required, no contracts.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Free card */}
            <div className="rounded-2xl bg-[#052f31] p-8 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-[#36dd76] px-4 py-1 text-sm font-bold text-[#052f31]">
                  FREE
                </span>
                <span className="text-sm text-[#f1ebe2]/50">with Pluto × Tamara</span>
              </div>
              <p className="mb-2 text-sm text-[#f1ebe2]/60">Tamara merchants pay</p>
              <p className="mb-8 text-4xl font-extrabold text-[#36dd76]">AED 0 <span className="text-base font-normal text-[#f1ebe2]/40">/month</span></p>
              <ul className="space-y-3">
                {freeFeatures.map((feat) => (
                  <li key={feat} className="flex items-center gap-3">
                    <Check className="h-4 w-4 flex-shrink-0 text-[#36dd76]" />
                    <span className="text-sm text-[#f1ebe2]/80">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 h-12 w-full rounded-md bg-[#36dd76] text-sm font-bold text-[#052f31] hover:bg-[#4be586]"
                onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get started for free
              </Button>
            </div>
            {/* Paid card */}
            <div className="rounded-2xl border-2 border-[#052f31]/10 bg-white/60 p-8 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full border border-[#052f31]/20 px-4 py-1 text-sm font-semibold text-[#052f31]/50">
                  Regular Pricing
                </span>
              </div>
              <p className="mb-2 text-sm text-[#052f31]/50">Others pay</p>
              <p className="mb-8 text-4xl font-extrabold text-[#052f31]">
                AED 3,500<span className="text-base font-normal text-[#052f31]/40">+/month</span>
              </p>
              <ul className="space-y-3">
                {paidFeatures.map((feat, i) => {
                  const isObj = typeof feat === "object";
                  const text = isObj ? feat.text : feat;
                  const blocked = isObj ? feat.blocked : false;
                  return (
                    <li key={i} className="flex items-center gap-3">
                      {blocked ? (
                        <X className="h-4 w-4 flex-shrink-0 text-red-400" />
                      ) : (
                        <Check className="h-4 w-4 flex-shrink-0 text-[#052f31]/30" />
                      )}
                      <span className={`text-sm ${blocked ? "text-[#052f31]/30 line-through" : "text-[#052f31]/60"}`}>
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex h-12 items-center justify-center rounded-md border-2 border-[#052f31]/10 text-sm font-semibold text-[#052f31]/30">
                Contact sales
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE CHAOS BEFORE PLUTO ── */}
      <section className="bg-[#f1ebe2] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="mb-14 text-[40px] font-extrabold leading-tight tracking-tight text-[#052f31] lg:text-[52px]">
            The Chaos before{" "}
            <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
              Pluto
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Before */}
            <div className="rounded-2xl border border-[#052f31]/10 bg-[#fde8e8]/40 p-8">
              <span className="mb-6 inline-block rounded-full bg-[#f87b6e]/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#c0392b]">
                Before
              </span>
              <h3 className="mb-4 font-['Libre_Caslon_Condensed',Helvetica] text-[26px] font-bold italic leading-tight text-[#052f31]">
                OTP sharing, petty cash vouchers, email approvals, overspending…
              </h3>
              {/* Chat mockup */}
              <div className="mt-6 space-y-2.5 rounded-xl bg-white/60 p-4">
                {[
                  { from: "Sarah", msg: "Can you share the card OTP?", time: "9:02 AM" },
                  { from: "Finance", msg: "Approved – keep the receipt!", time: "9:04 AM" },
                  { from: "Ahmed", msg: "I used my personal card again 😔", time: "9:18 AM" },
                  { from: "Manager", msg: "Why did we overspend last month?", time: "11:30 AM" },
                ].map((msg) => (
                  <div key={msg.from + msg.time} className="flex items-start gap-2.5">
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#052f31]/10 text-[10px] font-bold text-[#052f31]">
                      {msg.from[0]}
                    </div>
                    <div className="flex-1 rounded-xl rounded-tl-none bg-[#052f31]/5 px-3 py-2">
                      <p className="text-[11px] font-semibold text-[#052f31]/60">{msg.from}</p>
                      <p className="text-xs text-[#052f31]">{msg.msg}</p>
                    </div>
                    <span className="text-[10px] text-[#052f31]/30">{msg.time}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* After */}
            <div className="rounded-2xl border border-[#052f31]/10 bg-[#e8f8ee]/40 p-8">
              <span className="mb-6 inline-block rounded-full bg-[#36dd76]/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#1a7a3e]">
                After
              </span>
              <h3 className="mb-4 font-['Libre_Caslon_Condensed',Helvetica] text-[26px] font-bold italic leading-tight text-[#052f31]">
                Your expenses, reports, and team spending — all in one centralized system.
              </h3>
              {/* Phone mockup */}
              <div className="mt-6 flex justify-center">
                <div className="w-48 rounded-[28px] border-2 border-[#052f31]/10 bg-[#052f31] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#f1ebe2]">Pluto</span>
                    <div className="h-2 w-2 rounded-full bg-[#36dd76]" />
                  </div>
                  <div className="mb-3 rounded-lg bg-[#1d4143] p-3">
                    <p className="text-[10px] text-[#f1ebe2]/50">This month</p>
                    <p className="text-lg font-bold text-[#36dd76]">AED 24,200</p>
                    <p className="text-[10px] text-[#f1ebe2]/50">12% under budget ✓</p>
                  </div>
                  {[
                    { name: "Marketing", amount: "8,400", pct: 70 },
                    { name: "Operations", amount: "12,100", pct: 50 },
                    { name: "Sales", amount: "3,700", pct: 30 },
                  ].map((item) => (
                    <div key={item.name} className="mb-2">
                      <div className="flex justify-between text-[10px] text-[#f1ebe2]/70">
                        <span>{item.name}</span>
                        <span>AED {item.amount}</span>
                      </div>
                      <div className="mt-1 h-1 w-full rounded-full bg-white/10">
                        <div
                          className="h-1 rounded-full bg-[#36dd76]"
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXTENDING TAMARA WITH PLUTO ── */}
      <section className="bg-[#052f31] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-16">
          <div className="flex w-full max-w-[929px] flex-col items-center gap-[58px] text-center">
            <header className="flex items-center gap-[33.27px]">
              <img className="h-[32.61px] w-[115.98px]" alt="Pluto logo" src="/figmaAssets/pluto-logo.png" />
              <img className="h-[39.92px] w-[1.17px]" alt="Line" src="/figmaAssets/line-233.svg" />
              <img className="h-[36.02px] w-[111.1px] object-cover" alt="Wordmark gradient" src="/figmaAssets/wordmark-gradient-1.png" />
            </header>
            <div className="flex w-full flex-col items-center justify-center gap-6">
              <Badge className="inline-flex h-8 items-center justify-center gap-3 rounded-[90px] bg-[#1d4143] px-4 py-1 text-[#f1ebe2] hover:bg-[#1d4143]">
                <span className="relative h-[13.39px] w-7">
                  <span className="absolute left-[15px] top-0 h-[13px] w-[13px] rounded-[6.7px] bg-[#f1ebe2]" />
                  <img className="absolute left-px top-0 h-[13px] w-[13px]" alt="Subtract" src="/figmaAssets/subtract.svg" />
                </span>
                <span className="text-sm font-medium">Exclusive for Tamara Merchants</span>
              </Badge>
              <h2 className="w-full text-center text-[40px] font-normal leading-[44px] tracking-[0] text-transparent md:text-[48px] md:leading-[52px] lg:text-[56px] lg:leading-[56px]">
                <span className="font-['Inter_Tight',Helvetica] font-extrabold text-[#f1ebe2]">
                  Extending&nbsp;&nbsp;Tamara{" "}
                </span>
                <span className="font-['Libre_Caslon_Condensed',Helvetica] italic text-[#36dd76]">
                  With Pluto
                </span>
                <span className="font-['Libre_Caslon_Condensed',Helvetica] italic text-[#36dd76]">.</span>
              </h2>
              <p className="w-full max-w-[793px] text-base font-medium leading-relaxed text-[#f1ebe2]">
                Get full spend control, real-time visibility, and smart automation
                - all powered by Pluto, at no cost.
              </p>
              <Button
                className="h-auto min-h-12 rounded-md bg-[#36dd76] px-10 py-[15px] text-base font-bold text-[#052f31] hover:bg-[#4be586]"
                onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get started for free
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-16">
            <div className="grid w-full grid-cols-1 gap-x-[26px] gap-y-[38px] lg:grid-cols-2">
              {featureCards.map((card) => (
                <Card key={card.title} className="border-0 rounded-none bg-[#1d4143] shadow-none">
                  <CardContent className="flex h-full flex-col items-start gap-5 px-[21px] py-[25px] sm:px-10 sm:py-[43px]">
                    <div className={`relative flex h-[42px] w-[42px] items-center justify-center ${card.iconBg}`}>
                      <img className="h-[52.38%] w-[52.38%]" alt="Icon" src={card.iconSrc} />
                    </div>
                    <div className="flex w-full flex-col items-start gap-2">
                      <h3 className="font-['Inter_Tight',Helvetica] text-[24px] font-semibold leading-[28.8px] tracking-[0] text-[#f1ebe2]">
                        {card.title}
                      </h3>
                      <p className="font-['Inter_Tight',Helvetica] text-base font-normal leading-[19.2px] tracking-[0] text-[#f1ebe2]">
                        {card.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <footer className="flex w-full flex-col items-center gap-1 text-center">
              <p className="font-['Inter_Tight',Helvetica] text-[32px] font-bold italic leading-[49.9px] tracking-[0] text-[#4be586]">
                Exclusive for Tamara merchants completely free.
              </p>
              <p className="font-['Inter_Tight',Helvetica] text-[32px] font-medium leading-[49.9px] tracking-[0] text-[#f1ebe2]">
                No extra fees. Just smarter finance.
              </p>
            </footer>
          </div>
        </div>
      </section>

      {/* ── EVERYTHING YOU NEED. OUR PLATFORM. ── */}
      <section id="platform" className="bg-[#f1ebe2] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 text-center">
            <h2 className="text-[44px] font-extrabold leading-tight tracking-tight text-[#052f31] lg:text-[56px]">
              Everything you need.
              <br />
              <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
                Our Platform.
              </span>
            </h2>
          </div>
          {/* Tabs */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {platformTabs.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(i)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeTab === i
                    ? "bg-[#052f31] text-[#f1ebe2]"
                    : "bg-[#052f31]/10 text-[#052f31]/60 hover:bg-[#052f31]/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* Tab content */}
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#052f31]/10 bg-white/50 p-8 lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-6">
              <h3 className="text-[28px] font-extrabold leading-tight text-[#052f31] lg:text-[34px]">
                {platformTabs[activeTab].title}
              </h3>
              <ul className="space-y-3">
                {platformTabs[activeTab].features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#36dd76]" />
                    <span className="text-sm leading-relaxed text-[#052f31]/70">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-fit rounded-md bg-[#052f31] px-6 text-sm font-bold text-[#f1ebe2] hover:bg-[#1d4143]"
                onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get started free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            {/* Platform mockup */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-[400px] rounded-xl border border-[#052f31]/10 bg-[#052f31] p-5 shadow-lg">
                <div className="mb-4 flex items-center gap-2 text-[#f1ebe2]/50 text-xs">
                  <div className="h-2 w-2 rounded-full bg-[#36dd76]" />
                  <span>{platformTabs[activeTab].label}</span>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((row) => (
                    <div key={row} className="flex items-center gap-3 rounded-lg bg-[#1d4143] px-3 py-2.5">
                      <div className="h-7 w-7 rounded-full bg-[#36dd76]/20 flex items-center justify-center">
                        <Check className="h-3 w-3 text-[#36dd76]" />
                      </div>
                      <div className="flex-1">
                        <div className={`h-2 rounded bg-white/20 ${row % 2 === 0 ? "w-3/4" : "w-1/2"}`} />
                      </div>
                      <div className="h-2 w-12 rounded bg-[#36dd76]/30" />
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {["Cards", "Spend", "Reports"].map((item) => (
                    <div key={item} className="rounded-lg bg-[#1d4143] p-2.5 text-center">
                      <p className="text-[10px] text-[#f1ebe2]/40">{item}</p>
                      <div className="mt-1.5 h-2 w-full rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY UAE'S LEADING COMPANIES ── */}
      <section id="trusted" className="bg-[#052f31] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 text-center">
            <h2 className="text-[40px] font-extrabold leading-tight tracking-tight text-[#f1ebe2] lg:text-[52px]">
              Trusted by{" "}
              <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
                UAE's Leading Companies
              </span>
            </h2>
            <p className="mt-3 text-base font-medium text-[#f1ebe2]/60">See Pluto in action</p>
          </div>
          {/* Logo rows */}
          <div className="mb-14 space-y-6">
            <div className="grid grid-cols-4 gap-4 sm:grid-cols-7">
              {companyLogos.slice(0, 7).map((name) => (
                <div
                  key={name}
                  className="flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3"
                >
                  <span className="text-xs font-semibold text-[#f1ebe2]/50">{name}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-4 sm:grid-cols-7">
              {companyLogos.slice(7, 14).map((name) => (
                <div
                  key={name}
                  className="flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3"
                >
                  <span className="text-xs font-semibold text-[#f1ebe2]/50">{name}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Stats */}
          <div className="mb-20 grid grid-cols-1 gap-8 border-t border-white/10 pt-14 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center">
                <p className="font-['Libre_Caslon_Condensed',Helvetica] text-[52px] font-bold italic text-[#36dd76]">
                  {stat.value}
                </p>
                <div className="mx-auto mt-2 h-px w-16 bg-white/20" />
                <p className="mt-2 text-sm text-[#f1ebe2]/60">{stat.label}</p>
              </div>
            ))}
          </div>
          {/* Testimonial */}
          <div className="rounded-2xl bg-[#1d4143] p-8 lg:p-12">
            <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-12">
              <div className="relative flex gap-3">
                <div className="h-32 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-[#052f31]">
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1d4143] to-[#052f31]">
                    <div className="h-12 w-12 rounded-full bg-[#36dd76]/30 text-center leading-[48px] text-2xl">
                      👤
                    </div>
                  </div>
                </div>
                <div className="flex h-32 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-[#052f31] opacity-60">
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1d4143] to-[#052f31]">
                    <div className="h-12 w-12 rounded-full bg-white/10 text-2xl text-center leading-[48px]">
                      👤
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <p className="mb-4 text-base italic leading-relaxed text-[#f1ebe2]/80">
                  "Pluto has completely transformed how we manage company spending. Our
                  finance team saves hours every week, and we have full visibility across
                  all departments. The integration with our ERP was seamless."
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#f1ebe2]">Ahmed Al-Rashidi</p>
                    <p className="text-sm text-[#f1ebe2]/50">CFO, Regional Trading Group</p>
                  </div>
                  <Button
                    variant="outline"
                    className="border-white/20 bg-transparent text-sm text-[#f1ebe2] hover:bg-white/10"
                  >
                    Watch story
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GET FREE ACCESS ── */}
      <section id="form" className="bg-[#052f31] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[640px] text-center">
          <h2 className="mb-3 text-[40px] font-extrabold leading-tight tracking-tight text-[#f1ebe2] lg:text-[52px]">
            Get{" "}
            <span className="font-['Libre_Caslon_Condensed',Helvetica] italic font-normal text-[#36dd76]">
              Free Access
            </span>
          </h2>
          <p className="mb-10 text-base text-[#f1ebe2]/60">
            Built exclusively for you as a Tamara merchant. Sign up now.
          </p>
          <div className="rounded-2xl bg-[#1d4143] p-8 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#f1ebe2]/60">First name</label>
                <input
                  type="text"
                  placeholder="First"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="h-11 rounded-lg border border-white/10 bg-[#052f31] px-3 text-sm text-[#f1ebe2] placeholder-[#f1ebe2]/30 outline-none focus:ring-1 focus:ring-[#36dd76]/50"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#f1ebe2]/60">Last name</label>
                <input
                  type="text"
                  placeholder="Last"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="h-11 rounded-lg border border-white/10 bg-[#052f31] px-3 text-sm text-[#f1ebe2] placeholder-[#f1ebe2]/30 outline-none focus:ring-1 focus:ring-[#36dd76]/50"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#f1ebe2]/60">Email</label>
              <input
                type="email"
                placeholder="Work email address"
                className="h-11 rounded-lg border border-white/10 bg-[#052f31] px-3 text-sm text-[#f1ebe2] placeholder-[#f1ebe2]/30 outline-none focus:ring-1 focus:ring-[#36dd76]/50"
              />
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#f1ebe2]/60">Company</label>
              <input
                type="text"
                placeholder="Company name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="h-11 rounded-lg border border-white/10 bg-[#052f31] px-3 text-sm text-[#f1ebe2] placeholder-[#f1ebe2]/30 outline-none focus:ring-1 focus:ring-[#36dd76]/50"
              />
            </div>
            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#f1ebe2]/60">Phone number</label>
              <input
                type="tel"
                placeholder="+971 50 000 0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-11 rounded-lg border border-white/10 bg-[#052f31] px-3 text-sm text-[#f1ebe2] placeholder-[#f1ebe2]/30 outline-none focus:ring-1 focus:ring-[#36dd76]/50"
              />
            </div>
            <Button className="mt-6 h-12 w-full rounded-md bg-[#36dd76] text-sm font-bold text-[#052f31] hover:bg-[#4be586]">
              Claim your free access now
            </Button>
            <p className="mt-3 text-center text-xs text-[#f1ebe2]/30">
              By signing up, you agree to our{" "}
              <a href="#" className="underline hover:text-[#f1ebe2]/60">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="#" className="underline hover:text-[#f1ebe2]/60">
                Terms of Service
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/10 bg-[#052f31] px-6 py-10 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <img className="h-7 w-auto" alt="Pluto logo" src="/figmaAssets/pluto-logo.png" />
              <img className="h-6 w-[1px]" alt="Line" src="/figmaAssets/line-233.svg" />
              <img className="h-6 w-auto object-contain" alt="Tamara" src="/figmaAssets/wordmark-gradient-1.png" />
            </div>
            <nav className="flex flex-wrap gap-6">
              {["About", "Contact", "Blog", "Privacy"].map((link) => (
                <a key={link} href="#" className="text-sm text-[#f1ebe2]/50 hover:text-[#f1ebe2] transition-colors">
                  {link}
                </a>
              ))}
            </nav>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-sm font-semibold text-[#f1ebe2]/60 hover:bg-white/10 hover:text-[#f1ebe2]"
              >
                Log in
              </Button>
              <Button
                size="sm"
                className="rounded-md bg-[#36dd76] text-sm font-bold text-[#052f31] hover:bg-[#4be586]"
                onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Free Access
              </Button>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#f1ebe2]/30 sm:flex-row sm:items-center">
            <p>© 2024 Pluto. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#f1ebe2]/60 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#f1ebe2]/60 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
