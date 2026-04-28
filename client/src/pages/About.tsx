import { useState } from "react";

const A = (file: string) => `/figmaAssets/sections/${file}`;

const plutoLogo = A("pluto-logo.svg");
const tamaraWordmark = A("tamara-wordmark.png");
const heroComposite = A("hero-right-composite.png");
const featureStripImg = A("features-strip.png");
const aboutPlutoRightImg = A("about-pluto-right.png");
const chaosPhoneBezel = A("phone-bezel-v2.png");
const chaosAvatarMohammed = A("chaos-avatar-mohammed.jpg");
const chaosAvatarSama = A("chaos-avatar-sama.jpg");
const chaosAvatarSamaPhoto = A("chaos-avatar-sama-photo.jpg");
const chaosPlutoiqAvatar = A("plutoiq-logo-avatar.svg");
const chaosPlutoiqChatIcon = A("plutoiq-chat-icon.svg");
const chaosMarkAvatar = A("mark-avatar.jpg");
const platformPic = A("platform-pic.png");
const testimonialPerson = A("testimonial-person.jpg");
const trustedLogosImg = A("trusted-logos.png");

const iconMoney = A("icon-money.svg");
const iconGraph = A("icon-graph.svg");
const iconMessage = A("icon-message.svg");
const iconBriefcase = A("icon-briefcase.svg");
const footerPluto = A("footer-pluto.svg");
const footerTamara = A("footer-tamara.png");

function CheckIcon({ color = "#36dd76" }: { color?: string }) {
  return (
    <div className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: color }}>
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
        <path d="M1 4L3.5 6.5L9 1" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

function CrossIcon() {
  return (
    <div className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#ff8887" }}>
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path d="M1 1L7 7M7 1L1 7" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Proof", href: "#proof" },
  { label: "Pricing", href: "#pricing" },
];

function Nav() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-[28px] h-[72px]" style={{ backgroundColor: "#052f31" }}>
      <div className="flex items-center gap-[16px]">
        <img src={plutoLogo} alt="Pluto" className="h-[22px] w-auto object-contain" />
        <div className="w-px h-[28px] bg-white/20" />
        <img src={tamaraWordmark} alt="Tamara" className="h-[22px] w-auto object-contain" />
      </div>
      <div className="flex items-center gap-[32px]">
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-[#9a9793] text-[13px] hover:text-[#f1ebe2] transition-colors no-underline"
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
          >
            {label}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-[12px]">
        <a href="#pricing" className="border border-[#f1ebe2]/40 text-[#f1ebe2] px-[20px] h-[36px] rounded-[6px] text-[14px] font-bold inline-flex items-center no-underline" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          Book a demo
        </a>
        <a href="#pricing" className="text-[#052f31] px-[20px] h-[36px] rounded-[6px] text-[14px] font-bold inline-flex items-center no-underline" style={{ backgroundColor: "#36dd76", fontFamily: "'Inter Tight', sans-serif" }}>
          Sign up for free
        </a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-[72px] min-h-[753px] overflow-hidden" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px] pt-[72px] flex items-start gap-0 relative">
        <div className="flex flex-col gap-[32px] w-[543px] shrink-0 relative z-10 mt-[32px]">
          <div className="flex flex-col gap-[24px]">
            <div className="inline-flex items-center gap-[8px] bg-[#1d4143] rounded-full px-[16px] h-[32px] w-fit">
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path d="M5.5 6C5.5 8.48528 3.48528 10.5 1 10.5" stroke="#36dd76" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="10" cy="6" r="5" fill="#36dd76" fillOpacity="0.2" stroke="#36dd76" strokeWidth="1"/>
                <circle cx="10" cy="6" r="2" fill="#36dd76"/>
              </svg>
              <span className="text-[#f1ebe2] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
                Exclusive for Tamara Merchants
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#f1ebe2] text-[72px] leading-[1.05] tracking-[-1px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>
                Chaos Out.
              </span>
              <span className="text-[#36dd76] text-[72px] leading-[1.05] tracking-[-1px]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>
                Control In.
              </span>
            </div>
          </div>
          <p className="text-white text-[20px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>
            One platform for cards, approvals, automated receipts &amp; ERP sync. Built for UAE finance teams and completely free for Tamara merchants.
          </p>
          <div className="flex items-center gap-[12px]">
            <button className="text-[#052f31] px-[24px] h-[48px] rounded-[8px] text-[16px] font-bold" style={{ backgroundColor: "#36dd76", fontFamily: "'Inter Tight', sans-serif" }}>
              Get free access
            </button>
            <button className="border border-[#f1ebe2]/40 text-[#f1ebe2] px-[24px] h-[48px] rounded-[8px] text-[16px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              See the platform
            </button>
          </div>
          <div className="flex items-center gap-[10px] bg-[#1d4143] rounded-full px-[16px] h-[44px] w-fit">
            <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-white font-bold text-[12px]" style={{ backgroundColor: "#ff4d00" }}>G2</div>
            <div className="flex items-center gap-[4px]">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FBD258">
                  <path d="M6 1L7.545 4.09L11 4.618L8.5 7.051L9.09 10.5L6 8.875L2.91 10.5L3.5 7.051L1 4.618L4.455 4.09L6 1Z"/>
                </svg>
              ))}
            </div>
            <span className="text-[#f1ebe2] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              4.6 Stars from 450+ Reviews
            </span>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-[668px] h-[509px] mt-[31px]">
          <img src={heroComposite} alt="Pluto dashboard" className="w-full h-full object-contain" />
        </div>
      </div>
    </section>
  );
}

function FeaturesStrip() {
  return (
    <section className="w-full overflow-hidden" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1440px] mx-auto">
        <img src={featureStripImg} alt="Pluto features" className="w-full h-auto block" />
      </div>
    </section>
  );
}

function AboutPluto() {
  const tags = ["Corporate Cards", "Expense Automation", "Approval Workflows", "Bill Payments", "ERP Sync", "Pluto AI", "Reimbursements", "Petty Cash Tracking"];
  return (
    <section id="about" className="relative min-h-[562px] overflow-hidden" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px] py-[80px] flex items-center gap-[80px]">
        <div className="flex flex-col gap-[32px] w-[540px] shrink-0">
          <div className="flex flex-col gap-[24px]">
            <div className="text-[56px] leading-[1.05]">
              <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>About </span>
              <span className="text-[#36dd76]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Pluto</span>
            </div>
            <p className="text-[#f1ebe2] text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
              Pluto powers how UAE businesses manage spend. From programmable cards to automated reconciliation, we give finance teams the control and clarity they need to operate at scale.
            </p>
          </div>
          <div className="flex flex-wrap gap-[10px]">
            {tags.map(tag => (
              <span key={tag} className="border border-[#f1ebe2]/40 rounded-full px-[14px] py-[7px] text-[#f1ebe2] text-[14px] font-bold whitespace-nowrap" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <img src={aboutPlutoRightImg} alt="Pluto G2 awards" className="w-full h-auto object-contain" />
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const enterpriseFeatures = [
    "Up to 50 users",
    "Unlimited virtual cards",
    "50 physical cards",
    "Cards · Bills · Reimbursements",
    "Approval workflows",
    "Pluto AI & receipt automation",
    "Automated ERP & accounting sync",
    "Dedicated Pluto Account Manager",
    "ISO 27001 & PCI DSS Level 1",
  ];
  const standardFeatures = [
    { text: "Up to 50 users", ok: true },
    { text: "50 physical cards", ok: true },
    { text: "Up to 5 physical cards", ok: true },
    { text: "Cards · Bills · Reimbursements", ok: true },
    { text: "Approval workflows", ok: true },
    { text: "AI receipt processing", ok: true },
    { text: "Automated ERP sync", ok: true },
    { text: "Dedicated Account Manager", ok: false },
  ];

  return (
    <section id="pricing" className="py-[106px]" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1148px] mx-auto px-[8px]">
        <div className="flex flex-col gap-[16px] items-center mb-[64px]">
          <div className="text-center">
            <div className="text-[64px] leading-[1.05]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic", color: "#052f31" }}>Free For</div>
            <div className="text-[64px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic", color: "#052f31" }}>Tamara Merchants.</div>
          </div>
          <p className="text-[#052f31] text-[16px] leading-[1.3] text-center max-w-[677px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
            Choose the plan that fits where your business is today. Both include free onboarding, free priority support, and a dedicated account manager worth $420 alone.
          </p>
        </div>

        <div className="flex gap-[16px]" style={{ backgroundColor: "#f1ebe2", padding: "32px 24px" }}>
          {/* Enterprise Plan - FREE */}
          <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: "#052f31" }}>
            <div className="p-[32px] pb-0">
              <div className="flex items-start justify-between mb-[8px]">
                <span className="text-[#9a9793] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>Enterprise Plan</span>
                <div className="inline-flex items-center gap-[6px] rounded-full px-[12px] h-[28px]" style={{ backgroundColor: "#fbd258" }}>
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M4 5C4 6.65685 2.65685 8 1 8" stroke="#052f31" strokeWidth="1.2" strokeLinecap="round"/>
                    <circle cx="8" cy="5" r="3.5" fill="#052f31" fillOpacity="0.2" stroke="#052f31" strokeWidth="0.8"/>
                    <circle cx="8" cy="5" r="1.5" fill="#052f31"/>
                  </svg>
                  <span className="text-[#052f31] text-[12px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Tamara Merchant Exclusive</span>
                </div>
              </div>
              <div className="flex items-baseline gap-[8px] mb-[24px]">
                <span className="text-[#f1ebe2] text-[48px] leading-[1]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>FREE</span>
                <span className="text-[#9a9793] text-[16px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>forever</span>
              </div>
            </div>

            {/* Cashback strip */}
            <div className="mx-[24px] mb-[24px] px-[20px] py-[14px]" style={{ backgroundColor: "#1d4143" }}>
              <div className="text-[#9a9793] text-[12px] text-center mb-[4px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Highest cashback in the GCC market</div>
              <div className="text-[#f1ebe2] text-[16px] font-bold text-center" style={{ fontFamily: "'Inter Tight', sans-serif" }}>2% Uncapped FX + Up to 1% Domestic Cashback</div>
            </div>

            <div className="px-[32px] pb-[32px] flex flex-col flex-1">
              <div className="text-[#9a9793] text-[12px] font-bold tracking-[0.12em] uppercase mb-[20px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Features:</div>
              <div className="flex flex-col gap-[16px] flex-1">
                {enterpriseFeatures.map((f) => (
                  <div key={f} className="flex items-center gap-[12px]">
                    <CheckIcon />
                    <span className="text-[#f1ebe2] text-[15px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full h-[52px] rounded-[8px] text-[#052f31] text-[16px] font-bold mt-[32px]" style={{ backgroundColor: "#36dd76", fontFamily: "'Inter Tight', sans-serif" }}>
                Get free access
              </button>
            </div>
          </div>

          {/* Standard Plan */}
          <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
            <div className="p-[32px] pb-0">
              <span className="text-[#9a9793] text-[14px] block mb-[8px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>Standard Market Price</span>
              <div className="flex items-baseline gap-[8px] mb-[8px]">
                <span className="text-[#052f31] text-[48px] leading-[1]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>AED 3,500+</span>
                <span className="text-[#9a9793] text-[16px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>monthly</span>
              </div>
              <div className="py-[14px] px-[20px] mb-[24px]" style={{ backgroundColor: "#f1ebe2" }}>
                <div className="text-[#9a9793] text-[12px] text-center mb-[4px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Typical monthly cost for these features.</div>
                <div className="text-[#052f31] text-[14px] font-bold text-center" style={{ fontFamily: "'Inter Tight', sans-serif" }}>What others pay for the same feature</div>
              </div>
            </div>
            <div className="px-[32px] pb-[32px] flex flex-col flex-1">
              <div className="text-[#052f31]/60 text-[12px] font-bold tracking-[0.12em] uppercase mb-[20px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Features:</div>
              <div className="flex flex-col gap-[16px] flex-1">
                {standardFeatures.map((f) => (
                  <div key={f.text} className="flex items-center gap-[12px]">
                    {f.ok ? <CheckIcon /> : <CrossIcon />}
                    <span className="text-[#052f31] text-[15px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>{f.text}</span>
                  </div>
                ))}
              </div>
              <button className="w-full h-[52px] rounded-[8px] text-[#052f31] text-[16px] font-bold mt-[32px] border-2 border-[#052f31]/20" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Claim your free access
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InboxRow({
  avatar, name, message, time, dimmed = false,
}: {
  avatar: React.ReactNode; name: string; message: string; time: string; dimmed?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-[14px] px-[16px] py-[14px]"
      style={{ borderBottom: "1px solid rgba(5,47,49,0.07)", opacity: dimmed ? 0.45 : 1 }}
    >
      <div className="shrink-0">{avatar}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-[8px]">
          <span className="text-[#1d4143] text-[13px] font-bold truncate" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{name}</span>
          <span className="text-[#052f31] text-[11px] shrink-0 opacity-35" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{time}</span>
        </div>
        <p className="text-[#052f31] text-[12px] leading-[1.3] mt-[3px] truncate opacity-70" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{message}</p>
      </div>
    </div>
  );
}

function ChaosSection() {
  return (
    <section className="py-[80px] px-[60px]" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1440px] mx-auto">
        {/* Heading */}
        <h2 className="text-[56px] leading-[1.05] mb-[48px]">
          <span className="text-[#052f31]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>The Chaos before </span>
          <span className="text-[#052f31]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Pluto</span>
        </h2>

        <div className="grid grid-cols-2 gap-[24px] items-stretch">
          {/* ── LEFT CARD — The Old Way ── */}
          <div className="rounded-[0px] overflow-hidden flex flex-col" style={{ backgroundColor: "#f1ebe2" }}>
            <div className="p-[48px] pb-[32px]">
              {/* Badge */}
              <div className="inline-flex items-center px-[14px] h-[32px] rounded-[90px] mb-[28px]" style={{ backgroundColor: "#ff8887" }}>
                <span className="text-[#052f31] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>The Old Way</span>
              </div>
              {/* Title */}
              <p className="text-[#052f31] text-[36px] leading-[1.05] font-semibold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                OTP sharing, petty cash vouchers, email approvals, overspending...
              </p>
            </div>

            {/* Inbox mock UI */}
            <div className="mx-[28px] mb-[0px] rounded-t-[12px] overflow-hidden flex-1" style={{ backgroundColor: "#f8f6f1" }}>
              {/* Search bar */}
              <div className="px-[14px] py-[10px]" style={{ borderBottom: "1px solid rgba(5,47,49,0.08)" }}>
                <div className="rounded-[8px] h-[32px] flex items-center px-[10px] gap-[8px]" style={{ backgroundColor: "rgba(5,47,49,0.06)" }}>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="6" cy="6" r="5" stroke="#9a9793" strokeWidth="1.5"/><path d="M10 10l4 4" stroke="#9a9793" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <span className="text-[#9a9793] text-[12px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Search</span>
                </div>
              </div>

              {/* Row 1 — Sama Asfar (Sales) */}
              <InboxRow
                avatar={<div className="w-[44px] h-[44px] rounded-full overflow-hidden shrink-0"><img src={chaosAvatarSamaPhoto} alt="" className="w-full h-full object-cover" /></div>}
                name="Sama Asfar (Sales)"
                message="Any updates on approving my travel expenses?"
                time="1m ago"
              />

              {/* Row 2 — Noura (Marketing) — Gmail icon */}
              <InboxRow
                avatar={
                  <div className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center shrink-0" style={{ border: "1px solid #e8e8e8" }}>
                    <svg width="22" height="18" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 0h42c1.66 0 3 1.34 3 3v30c0 1.66-1.34 3-3 3H3c-1.66 0-3-1.34-3-3V3C0 1.34 1.34 0 3 0z" fill="white"/>
                      <path d="M3 3l21 13.5L45 3" stroke="#EA4335" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M0 3l24 15L48 3" fill="none"/>
                      <path fill="#EA4335" d="M0 4.5V33l13.5-14.25z"/>
                      <path fill="#34A853" d="M48 4.5V33L34.5 18.75z"/>
                      <path fill="#FBBC05" d="M34.5 18.75L48 33H0L13.5 18.75 24 25.5z"/>
                      <path fill="#4285F4" d="M0 33h48l-13.5-14.25L24 25.5l-10.5-6.75z"/>
                    </svg>
                  </div>
                }
                name="Noura (Marketing)"
                message="Hi Mark, I need the OTP you received on the company credit card for our Facebook Ads. I got ..."
                time="3m ago"
              />

              {/* Row 3 — Ahmad Ansari (CFO) — WhatsApp missed call */}
              <InboxRow
                avatar={
                  <div className="w-[44px] h-[44px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#25D366" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C9.39 21 3 14.61 3 6.5c0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                }
                name="Ahmad Ansari (CFO)"
                message="6 Missed Call"
                time="5m ago"
              />

              {/* Row 4 — Mohammed (Auditor) */}
              <InboxRow
                avatar={<div className="w-[44px] h-[44px] rounded-full overflow-hidden shrink-0"><img src={chaosAvatarMohammed} alt="" className="w-full h-full object-cover" /></div>}
                name="Mohammed (Auditor)"
                message="Hi Mark! There are 187 transactions without any receipts. What happened?"
                time="7m ago"
              />

              {/* Row 5 — Sama Asfar (dimmed, partially visible) */}
              <InboxRow
                avatar={<div className="w-[44px] h-[44px] rounded-full overflow-hidden shrink-0"><img src={chaosAvatarSama} alt="" className="w-full h-full object-cover" /></div>}
                name="Sama Asfar"
                message="Please reply ASAP, the ads need to be published by 12:20 pm."
                time="15m ago"
                dimmed={true}
              />
            </div>
          </div>

          {/* ── RIGHT CARD — Now with Pluto ── */}
          <div className="rounded-[0px] overflow-hidden flex flex-col" style={{ backgroundColor: "#f1ebe2" }}>
            <div className="p-[48px] pb-[32px]">
              {/* Badge */}
              <div className="inline-flex items-center px-[16px] h-[32px] rounded-[128px] mb-[28px]" style={{ backgroundColor: "#36dd76" }}>
                <span className="text-[#052f31] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Now with Pluto</span>
              </div>
              {/* Title */}
              <p className="text-[#052f31] text-[36px] leading-[1.05] font-semibold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Your expenses, reports, and team spending — all in one centralized system.
              </p>
            </div>

            {/* Phone mockup */}
            <div className="flex-1 flex items-end justify-center pb-0 overflow-hidden" style={{ paddingLeft: 40, paddingRight: 40 }}>
              <div className="relative shrink-0" style={{ width: 264, height: 540 }}>
                {/* Screen content — cream bg with PlutoIQ chat UI */}
                <div className="absolute overflow-hidden" style={{ inset: 0, borderRadius: 40, backgroundColor: '#ffffff' }}>
                  {/* Hamburger menu */}
                  <div className="absolute" style={{ top: 52, left: 18 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {[0,1,2].map(i => <div key={i} style={{ width: 18, height: 2, backgroundColor: '#052f31', borderRadius: 1 }} />)}
                    </div>
                  </div>

                  {/* Overlapping avatars */}
                  <div className="absolute" style={{ top: 80, left: '50%', transform: 'translateX(-52px)', display: 'flex' }}>
                    <div style={{ width: 50, height: 50, borderRadius: '50%', backgroundColor: '#052f31', border: '2.5px solid #fff', overflow: 'hidden', zIndex: 1 }}>
                      <img src={chaosPlutoiqAvatar} alt="PlutoIQ" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ width: 50, height: 50, borderRadius: '50%', border: '2.5px solid #fff', overflow: 'hidden', marginLeft: -14, zIndex: 2 }}>
                      <img src={chaosMarkAvatar} alt="Mark" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>

                  {/* "Hi, Mark! How can I help you?" */}
                  <div className="absolute text-center" style={{ top: 142, left: 18, right: 18 }}>
                    <p style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontSize: 17, color: '#052f31', lineHeight: 1.2 }}>
                      Hi, Mark! How<br />can I help you?
                    </p>
                  </div>

                  {/* PlutoIQ bubble */}
                  <div className="absolute" style={{ top: 208, left: 10, right: 52, backgroundColor: '#f8f6f1', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                      <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: '#052f31', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={chaosPlutoiqChatIcon} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontSize: 11, color: '#052f31' }}>PlutoIQ</span>
                    </div>
                    <p style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: 11, color: '#052f31', lineHeight: 1.3, margin: 0 }}>Hi Mark! How Can I help you today?</p>
                  </div>

                  {/* Mark Hannigan dark bubble */}
                  <div className="absolute" style={{ top: 298, left: 48, right: 10, backgroundColor: '#052f31', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                      <div style={{ width: 14, height: 14, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, backgroundColor: '#f1ebe2' }}>
                        <img src={chaosMarkAvatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontSize: 11, color: '#ffffff' }}>Mark Hannigan</span>
                    </div>
                    <p style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.85)', lineHeight: 1.3, margin: 0 }}>Please process the expenses below & categorize as per my General Ledger.</p>
                  </div>
                </div>

                {/* Phone bezel frame overlay */}
                <img
                  src={chaosPhoneBezel}
                  alt=""
                  className="absolute pointer-events-none"
                  style={{ inset: 0, width: '100%', height: '100%', objectFit: 'fill' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExtendingSection() {
  const features = [
    { icon: iconBriefcase, title: "Full access to Pluto's product suite", description: "Cards, bills, reimbursements, AI, ERP sync — all included. No feature limits.", iconBg: "#fde9ac" },
    { icon: iconGraph, title: "Real-time spend tracking & control", description: "Know exactly what's been spent, by whom, before month end.", iconBg: "#aff1c8" },
    { icon: iconMoney, title: "Highest cashback on every spend", description: "2% uncapped FX + up to 1% domestic. Earn while your team spends.", iconBg: "#ffc398" },
    { icon: iconMessage, title: "Dedicated support, end to end", description: "A dedicated Pluto Account Manager from day one. Onboarding included.", iconBg: "#aff1c8" },
  ];

  return (
    <section className="py-[80px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1060px] mx-auto px-[60px] flex flex-col gap-[56px] items-center">
        <div className="flex flex-col gap-[24px] items-center text-center">
          <div className="flex items-center gap-[24px]">
            <img src={plutoLogo} alt="Pluto" className="h-[26px] w-auto object-contain" />
            <div className="w-px h-[30px] bg-white/20" />
            <img src={tamaraWordmark} alt="Tamara" className="h-[26px] w-auto object-contain" />
          </div>
          <div className="inline-flex items-center gap-[8px] bg-[#1d4143] rounded-full px-[16px] h-[32px]">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M5.5 6C5.5 8.48528 3.48528 10.5 1 10.5" stroke="#36dd76" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="10" cy="6" r="5" fill="#36dd76" fillOpacity="0.2" stroke="#36dd76" strokeWidth="1"/>
              <circle cx="10" cy="6" r="2" fill="#36dd76"/>
            </svg>
            <span className="text-[#f1ebe2] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>Exclusive for Tamara Merchants</span>
          </div>
          <div className="text-[56px] leading-[1.05]">
            <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>Extending Tamara </span>
            <span className="text-[#36dd76]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>With Pluto.</span>
          </div>
          <p className="text-[#f1ebe2]/70 text-[18px] leading-[1.4] max-w-[680px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>
            Get full spend control, real-time visibility, and smart automation - all powered by Pluto, at no cost.
          </p>
          <button className="text-[#052f31] px-[28px] h-[48px] rounded-[8px] text-[16px] font-bold" style={{ backgroundColor: "#36dd76", fontFamily: "'Inter Tight', sans-serif" }}>
            Get started for free
          </button>
        </div>

        <div className="w-full grid grid-cols-2 gap-[16px]">
          {features.map((f) => (
            <div key={f.title} className="p-[32px] flex flex-col gap-[16px]" style={{ backgroundColor: "#1d4143" }}>
              <div className="w-[40px] h-[40px] rounded-[8px] flex items-center justify-center" style={{ backgroundColor: f.iconBg }}>
                <img src={f.icon} alt="" className="w-[22px] h-[22px] object-contain" />
              </div>
              <div>
                <h3 className="text-[#f1ebe2] text-[20px] leading-[1.2] mb-[8px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600 }}>{f.title}</h3>
                <p className="text-[#f1ebe2]/70 text-[15px] leading-[1.4]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>{f.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-[28px] leading-[1.5] italic font-bold" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#4ce586" }}>
            Exclusive for Tamara merchants completely free.
          </p>
          <p className="text-[#f1ebe2] text-[28px] leading-[1.5]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
            No extra fees. Just smarter finance.
          </p>
        </div>
      </div>
    </section>
  );
}

const TAB_DATA = [
  {
    label: "Pluto Cards",
    badge: "Zero out-of-policy spend",
    title: "Programmable cards with real-time limits & controls",
    features: [
      "Issue unlimited virtual and physical cards instantly",
      "Set merchant-level blocks, spend limits, and approval workflows",
      "Real-time visibility into every transaction — no waiting for EOD",
      "Freeze, unfreeze, or cancel cards in seconds from anywhere",
    ],
    image: "/figmaAssets/sections/platform-pic.png",
    imageBg: "#ede9e2",
    imageClass: "w-full h-auto object-contain",
  },
  {
    label: "WhatsApp Sync",
    badge: "100% receipt capture",
    title: "Submit receipts instantly via WhatsApp — zero manual uploads",
    features: [
      "Get a WhatsApp prompt within seconds of every transaction",
      "Snap a photo of your receipt and send it to capture",
      "Pluto auto-matches receipts to the right expense",
      "Works for every card in your company wallet",
    ],
    image: "/figmaAssets/sections/tab-scan-1_1307.png",
    imageBg: "#1d4143",
    imageClass: "w-[80%] mx-auto h-auto object-contain block",
  },
  {
    label: "Approvals",
    badge: "Zero unauthorized spend",
    title: "Multi-level approvals that move at the speed of your team",
    features: [
      "Custom approval chains by merchant, amount, or category",
      "Approve or reject in 1 tap from WhatsApp or mobile",
      "Real-time notifications for every pending request",
      "Full audit trail and policy enforcement on every transaction",
    ],
    image: "/figmaAssets/sections/pfind-1_1297.png",
    imageBg: "#f8f6f1",
    imageClass: "w-full h-auto object-contain rounded-[8px] shadow-sm",
  },
  {
    label: "ERP Sync",
    badge: "Automated ERP Sync",
    title: "Every transaction, coded and synced automatically",
    features: [
      "Integrates with Oracle, SAP, QuickBooks, Xero, Zoho",
      "Auto GL coding with AI-suggested mappings",
      "VAT-ready for UAE & KSA",
      "Month-end close in hours, not days",
      "20 hrs/week saved on manual data entry",
    ],
    image: "/figmaAssets/sections/pfind-1_1295.png",
    imageBg: "#052f31",
    imageClass: "w-full h-auto object-contain",
  },
  {
    label: "Pluto AI",
    badge: "Save 100+ hrs/month",
    title: "Your AI finance assistant that does the admin work for you",
    features: [
      "Auto-categorize and code expenses with AI",
      "Ask PlutoIQ anything about your company spending",
      "Smart anomaly detection and instant alerts",
      "Generate reports in seconds using natural language",
    ],
    image: "/figmaAssets/sections/chaos-left-card.png",
    imageBg: "#f8f6f1",
    imageClass: "w-[75%] mx-auto h-auto object-contain block",
  },
];

function PlatformSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = TAB_DATA[activeTab];

  return (
    <section id="features" className="pt-[80px] pb-0" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1313px] mx-auto px-[65px]">
        <div className="text-[56px] leading-[1.2] text-center mb-[56px]">
          <div className="text-[#052f31]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Everything you need.</div>
          <div className="text-[#052f31]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>One Platform.</div>
        </div>

        {/* Tab navigation */}
        <div className="flex items-center border-b border-[#052f31]/10 mb-[56px]">
          {TAB_DATA.map((t, i) => (
            <button
              key={t.label}
              data-testid={`tab-${t.label.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveTab(i)}
              className="flex items-center gap-[8px] px-[20px] pb-[14px] text-[15px] transition-colors relative"
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: i === activeTab ? 700 : 500,
                color: i === activeTab ? "#052f31" : "#9a9793",
                borderBottom: i === activeTab ? "2px solid #052f31" : "2px solid transparent",
                marginBottom: "-1px",
              }}
            >
              <div className="w-[16px] h-[16px] rounded-[3px] shrink-0" style={{ backgroundColor: i === activeTab ? "#052f31" : "#9a9793", opacity: 0.6 }} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-start gap-[60px] min-h-[440px]">
          <div className="flex flex-col gap-[32px] w-[420px] shrink-0 pt-[16px]">
            <span
              className="border border-[#052f31]/30 text-[#052f31] text-[13px] font-bold px-[14px] py-[6px] rounded-full w-fit"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              {tab.badge}
            </span>
            <div>
              <h3
                className="text-[#052f31] text-[32px] leading-[1.15] mb-[24px]"
                style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}
              >
                {tab.title}
              </h3>
              <div className="flex flex-col gap-[16px]">
                {tab.features.map((f) => (
                  <div key={f} className="flex items-start gap-[12px]">
                    <CheckIcon color="#36dd76" />
                    <span
                      className="text-[#052f31] text-[15px] leading-[1.4]"
                      style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className="flex-1 flex items-center justify-center min-h-[400px] overflow-hidden"
            style={{ backgroundColor: tab.imageBg }}
          >
            <img src={tab.image} alt={tab.label} className={tab.imageClass} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedSection() {
  const stats = [
    { figure: "10,000+", label: "Daily active users" },
    { figure: "AED 2B+", label: "Spend managed annually" },
    { figure: "98%", label: "Receipt capture rate" },
  ];

  return (
    <section id="proof" className="pt-[80px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px]">
        {/* Heading */}
        <div className="text-center mb-[56px]">
          <div className="text-[52px] leading-[1.1]">
            <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Trusted by </span>
            <span className="text-[#36dd76]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>UAE's Leading Companies</span>
          </div>
          <div className="text-[#f1ebe2] text-[52px] leading-[1.1]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>
            See Pluto in action
          </div>
        </div>

        {/* Company logos row as image */}
        <div className="mb-[56px]">
          <img src={trustedLogosImg} alt="Trusted companies" className="w-full h-auto block" />
        </div>

        {/* Stats */}
        <div className="flex items-start mb-[56px]">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex-1 ${i < stats.length - 1 ? "border-r border-[#f1ebe2]/10" : ""} px-[16px] first:pl-0`}>
              <div className="text-[52px] leading-[1.1] italic font-bold" style={{ fontFamily: "'Inter Tight', sans-serif", color: "#36dd76" }}>
                {s.figure}
              </div>
              <div className="h-px my-[12px]" style={{ backgroundColor: "#36dd76", opacity: 0.3 }} />
              <div className="text-[#9a9793] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial video cards */}
        <div className="flex gap-0 overflow-hidden">
          {/* Left panel — same person, heavily darkened */}
          <div className="w-[140px] shrink-0 overflow-hidden relative">
            <img src={testimonialPerson} alt="" className="w-full h-[340px] object-cover object-center" style={{ filter: "brightness(0.25) saturate(0)" }} />
          </div>
          {/* Center panel — Huspy testimonial */}
          <div className="flex-1 relative overflow-hidden">
            <img src={testimonialPerson} alt="Jarna Gaglaani - Huspy" className="w-full h-[340px] object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute top-[16px] left-[20px] flex items-center gap-[6px]">
              <span className="text-[#f1ebe2] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Huspy™</span>
            </div>
            <div className="absolute top-[50%] right-[20px] translate-y-[-50%]">
              <div className="w-[36px] h-[36px] rounded-full flex items-center justify-center" style={{ backgroundColor: "#36dd76" }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M5 3.5L11 7L5 10.5V3.5Z" fill="#052f31"/>
                </svg>
              </div>
            </div>
          </div>
          {/* Right panel — Keyper */}
          <div className="w-[280px] shrink-0 overflow-hidden relative" style={{ backgroundColor: "#1d4143" }}>
            <img src={testimonialPerson} alt="" className="w-full h-[340px] object-cover object-center" style={{ filter: "brightness(0.2) saturate(0)", mixBlendMode: "luminosity" }} />
            <div className="absolute inset-0 flex flex-col justify-start p-[20px]">
              <div className="flex items-center gap-[8px]">
                <span className="text-[#f1ebe2] text-[16px]">✳</span>
                <span className="text-[#f1ebe2] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Keyper</span>
              </div>
            </div>
          </div>
        </div>
        <div className="py-[32px] border-t border-[#f1ebe2]/10">
          <p className="text-[#f1ebe2] text-[18px] leading-[1.4] mb-[12px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
            " Pluto definitely helps the business manage their operational spending in a most efficient manner and provide visibility of how the forecast would look like."
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[#9a9793] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Jarna Gaglaani, Head of Financial Services</span>
            <button className="border border-[#f1ebe2]/30 text-[#f1ebe2] text-[14px] font-bold px-[20px] h-[36px] rounded-[6px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Read story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px] pb-[80px]">
        <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
          <div
            className="absolute inset-0 flex items-center justify-center rounded-[12px] overflow-hidden"
            style={{ backgroundColor: "#1d4143" }}
          >
            <div className="text-center">
              <div className="w-[64px] h-[64px] rounded-full flex items-center justify-center mx-auto mb-[16px]" style={{ backgroundColor: "#36dd76" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5L19 12L8 19V5Z" fill="#052f31"/>
                </svg>
              </div>
              <p className="text-[#f1ebe2] text-[16px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Video coming soon
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FormSection() {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", phone: "", company: "", monthlySpend: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e: React.FormEvent) => e.preventDefault();

  const inputClass = "w-full h-[52px] px-[16px] text-[#f1ebe2] text-[15px] border border-[rgba(255,255,255,0.15)] rounded-[8px] outline-none focus:border-[#36dd76] transition-colors";
  const inputStyle = { backgroundColor: "#052f31", fontFamily: "'Inter Tight', sans-serif" };
  const labelClass = "block text-[#f1ebe2] text-[11px] font-bold mb-[8px] tracking-[0.1em] uppercase";

  return (
    <section className="py-[80px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[600px] mx-auto px-[24px]">
        <div className="text-center mb-[40px]">
          <div className="text-[56px] leading-[1.05] mb-[16px]">
            <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Get </span>
            <span className="text-[#4ce586]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Free Access</span>
          </div>
          <p className="text-[#f1ebe2]/70 text-[16px] leading-[1.4]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>
            Join 250+ UAE companies managing spend with Pluto. Setup takes less than 5 minutes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-[48px] flex flex-col gap-[20px]" style={{ backgroundColor: "#1e4446" }}>
          <div className="grid grid-cols-2 gap-[16px]">
            <div>
              <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>First Name</label>
              <input data-testid="input-first-name" type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="John" />
            </div>
            <div>
              <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Last Name</label>
              <input data-testid="input-last-name" type="text" name="lastName" value={formData.lastName} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Email</label>
            <input data-testid="input-email" type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="john@company.com" />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Phone</label>
            <input data-testid="input-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="+971 50 123 4567" />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Company Name</label>
            <input data-testid="input-company" type="text" name="company" value={formData.company} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Your Company" />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Monthly Spend (AED)</label>
            <input data-testid="input-monthly-spend" type="text" name="monthlySpend" value={formData.monthlySpend} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="" />
          </div>
          <button
            data-testid="button-submit"
            type="submit"
            className="w-full h-[52px] rounded-[8px] text-[#052f31] text-[16px] font-bold mt-[4px]"
            style={{ backgroundColor: "#36dd76", fontFamily: "'Inter Tight', sans-serif" }}
          >
            Get free access
          </button>
          <p className="text-[#9a9793] text-[12px] text-center leading-[1.5]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            By submitting, you agree to our Terms of Service and Privacy Policy. We'll reach out within 24 hours.
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t pt-[40px] pb-[20px] px-[28px]" style={{ backgroundColor: "#052f31", borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="max-w-[1352px] flex items-center justify-between pb-[24px] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-[16px]">
          <img src={footerPluto} alt="Pluto" className="h-[22px] w-auto object-contain" />
          <div className="w-px h-[26px] bg-white/20" />
          <img src={footerTamara} alt="Tamara" className="h-[22px] w-auto object-contain" />
        </div>
        <div className="flex items-center gap-[24px]">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className="text-[#9a9793] text-[13px] hover:text-[#f1ebe2] transition-colors no-underline" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-[8px]">
          {["ISO 27001", "PCI DSS", "SOC 2"].map(badge => (
            <div key={badge} className="flex items-center gap-[6px] border rounded-full px-[12px] py-[4px]" style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}>
              <div className="w-[6px] h-[6px] rounded-full shrink-0" style={{ backgroundColor: "#36dd76" }} />
              <span className="text-[#9a9793] text-[11px] font-semibold tracking-[0.3px] whitespace-nowrap" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{badge}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-[1352px] flex items-center justify-between pt-[12px]">
        <span className="text-[#9a9793] text-[12px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>© 2025 Pluto. All rights reserved.</span>
        <div className="flex items-center gap-[16px]">
          {["Privacy Policy", "Terms of Service"].map(link => (
            <span key={link} className="text-[#9a9793] text-[12px] cursor-pointer hover:text-[#f1ebe2] transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{link}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function About() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#052f31" }}>
      <Nav />
      <HeroSection />
      <FeaturesStrip />
      <AboutPluto />
      <ChaosSection />
      <ExtendingSection />
      <PlatformSection />
      <TrustedSection />
      <VideoSection />
      <Pricing />
      <FormSection />
      <Footer />
    </div>
  );
}

export default About;
