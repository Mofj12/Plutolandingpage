import { useState } from "react";

const A = (file: string) => `/figmaAssets/sections/${file}`;

const plutoLogo = A("pluto-logo.png");
const tamaraWordmark = A("tamara-wordmark.png");
const heroComposite = A("hero-right-composite.png");
const featureStripImg = A("features-strip.png");
const aboutPlutoRightImg = A("about-pluto-right.png");
const pricingImg = A("pricing-plans.png");
const chaosPhoneScreen = A("chaos-phone-screen.png");
const chaosAfterCard = A("chaos-after-card.png");
const platformPic = A("platform-pic.png");
const testimonialPerson = A("testimonial-person.jpg");
const videoThumb1 = A("video-thumb-1.png");
const videoThumb2 = A("video-thumb-2.png");
const checkIcon = A("icon-check-small.png");
const iconMoney = A("icon-money.png");
const iconGraph = A("icon-graph.png");
const iconMessage = A("icon-message.png");
const iconBriefcase = A("icon-briefcase.png");
const logoOrientTravel = A("logo-orient-travel.png");
const logoHavas = A("logo-havas.png");
const logoNnc = A("logo-nnc.png");
const logoFinflx = A("logo-finflx.png");
const logoChicking = A("logo-chicking.png");
const logoHuspy = A("logo-huspy.png");
const logo1 = A("logo-1.png");
const logo2 = A("logo-2.png");
const logoCompany = A("logo-company.png");
const logoMain = A("logo-main.png");
const footerPluto = A("footer-pluto.png");
const footerTamara = A("footer-tamara.png");

function Nav() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-[28px] h-[72px]" style={{ backgroundColor: "#052f31" }}>
      <div className="flex items-center gap-[16px]">
        <img src={plutoLogo} alt="Pluto" className="h-[22px] w-auto object-contain" />
        <div className="w-px h-[28px] bg-white/20" />
        <img src={tamaraWordmark} alt="Tamara" className="h-[22px] w-auto object-contain" />
      </div>
      <div className="flex items-center gap-[32px]">
        <span className="text-[#9a9793] text-[13px] tracking-[0.25px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>About</span>
        <span className="text-[#9a9793] text-[13px] tracking-[0.25px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Features</span>
        <span className="text-[#9a9793] text-[13px] tracking-[0.25px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Proof</span>
        <span className="text-[#9a9793] text-[13px] tracking-[0.25px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Pricing</span>
      </div>
      <div className="flex items-center gap-[12px]">
        <button className="border border-[#f1ebe2]/40 text-[#f1ebe2] px-[20px] h-[36px] rounded-[6px] text-[14px] font-bold tracking-[-0.01em]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          Book a Demo
        </button>
        <button className="bg-[#fbd258] text-[#052f31] px-[20px] h-[36px] rounded-[6px] text-[14px] font-bold tracking-[-0.01em]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          Sign up for free
        </button>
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
              <img src={plutoLogo} alt="" className="h-[13px] w-auto object-contain" />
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
          <p className="text-white text-[20px] leading-[1.3] w-[543px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>
            One platform for cards, approvals, automated receipts &amp; ERP sync. Built for UAE finance teams and completely free for Tamara merchants.
          </p>
          <div className="flex items-center gap-[12px]">
            <button className="bg-[#fbd258] text-[#052f31] px-[24px] h-[48px] rounded-[6px] text-[16px] font-bold tracking-[-0.01em]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Sign up for free
            </button>
            <button className="border border-[#f1ebe2] text-[#f1ebe2] px-[24px] h-[48px] rounded-[6px] text-[16px] font-bold tracking-[-0.01em]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Book a Demo
            </button>
          </div>
          <div className="flex items-center gap-[12px]">
            <div className="flex items-center gap-[4px]">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L8.854 5.168L13.5 5.617L10.2 8.555L11.196 13L7 10.5L2.804 13L3.8 8.555L0.5 5.617L5.146 5.168L7 1Z" fill="#FBD258"/>
                </svg>
              ))}
            </div>
            <span className="text-[#f1ebe2] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
              4.8/5 on G2 · 150+ reviews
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
      <img src={featureStripImg} alt="Pluto features" className="w-full object-cover" style={{ maxWidth: "1440px", margin: "0 auto", display: "block" }} />
    </section>
  );
}

function AboutPluto() {
  const tags = [
    "Corporate Cards", "Expense Automation", "Approval Workflows", "Bill Payments",
    "ERP Sync", "Pluto AI", "Reimbursements", "Petty Cash Tracking"
  ];
  const row1 = tags.slice(0, 4);
  const row2 = tags.slice(4);

  return (
    <section className="relative min-h-[562px] overflow-hidden" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px] py-[80px] flex items-center gap-[144px]">
        <div className="flex flex-col gap-[32px] w-[584px] shrink-0">
          <div className="flex flex-col gap-[24px]">
            <div className="text-[56px] leading-[1.05] tracking-[-0.5px]">
              <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>About </span>
              <span className="text-[#36dd76]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Pluto</span>
            </div>
            <p className="text-[#f1ebe2] text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
              Pluto powers how UAE businesses manage spend. From programmable cards to automated reconciliation, we give finance teams the control and clarity they need to operate at scale.
            </p>
          </div>
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-wrap gap-[12px]">
              {row1.map(tag => (
                <span key={tag} className="border border-[#f1ebe2] rounded-full px-[12px] py-[6px] text-[#f1ebe2] text-[14px] font-bold tracking-[-0.01em] whitespace-nowrap" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-[12px]">
              {row2.map(tag => (
                <span key={tag} className="border border-[#f1ebe2] rounded-full px-[12px] py-[6px] text-[#f1ebe2] text-[14px] font-bold tracking-[-0.01em] whitespace-nowrap" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1">
          <img src={aboutPlutoRightImg} alt="Pluto reviews and awards" className="w-full h-auto object-contain" />
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const enterpriseFeatures = [
    { text: "Up to 50 users", included: true },
    { text: "Unlimited virtual cards", included: true },
    { text: "50 physical cards", included: true },
    { text: "Cards · Bills · Reimbursements", included: true },
    { text: "Approval workflows", included: true },
    { text: "Pluto AI & receipt automation", included: true },
    { text: "Automated ERP & accounting sync", included: true },
    { text: "Dedicated Pluto Account Manager", included: true },
    { text: "ISO 27001 & PCI DSS Level 1", included: true },
  ];
  const standardFeatures = [
    { text: "Up to 50 users", included: true },
    { text: "Unlimited virtual cards", included: false },
    { text: "Up to 5 physical cards", included: true },
    { text: "Cards · Bills · Reimbursements", included: true },
    { text: "Approval workflows", included: true },
    { text: "AI receipt processing", included: true },
    { text: "Automated ERP sync", included: true },
    { text: "Dedicated Account Manager", included: true },
    { text: "ISO 27001 & PCI DSS Level 1", included: false },
  ];

  return (
    <section className="py-[106px]" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1148px] mx-auto px-[8px]">
        <div className="flex flex-col gap-[16px] items-center mb-[74px]">
          <div className="text-[56px] leading-[1.05] text-center" style={{ color: "#052f31" }}>
            <div style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Free for</div>
            <div style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Tamara Merchants.</div>
          </div>
          <p className="text-[#052f31] text-[16px] leading-[1.3] text-center max-w-[677px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
            Choose the plan that fits where your business is today. Both include free onboarding, free priority support, and a dedicated account manager worth $420 alone.
          </p>
        </div>

        <div className="flex gap-[24px] items-start" style={{ backgroundColor: "#f1ebe2", padding: "40px 32px 40px" }}>
          <div className="flex-1 min-h-[806px] overflow-hidden relative p-[32px] flex flex-col" style={{ backgroundColor: "#052f31" }}>
            <div className="flex items-start justify-between mb-[40px]">
              <div className="flex flex-col gap-[4px]">
                <span className="text-[#9a9793] text-[14px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>Enterprise Plan</span>
                <div className="flex items-end gap-[4px]">
                  <span className="text-[#f1ebe2] text-[36px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>FREE</span>
                </div>
              </div>
              <div className="bg-[#fbd258] rounded-full px-[16px] h-[32px] flex items-center">
                <span className="text-[#052f31] text-[14px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>For Tamara Merchants</span>
              </div>
            </div>
            <div className="mb-[32px]">
              <span className="text-[#9a9793] text-[14px] font-bold tracking-[0.1em] uppercase" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Includes</span>
            </div>
            <div className="flex flex-col gap-[20px]">
              {enterpriseFeatures.map((f) => (
                <div key={f.text} className="flex items-center gap-[12px]">
                  <div className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#36dd76" }}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-[#f1ebe2] text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>{f.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-[40px]">
              <button className="w-full bg-[#fbd258] text-[#052f31] h-[48px] rounded-[6px] text-[16px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Sign up for free
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-[806px] overflow-hidden relative p-[32px] flex flex-col" style={{ backgroundColor: "#e8e2d8" }}>
            <div className="flex items-start justify-between mb-[40px]">
              <div className="flex flex-col gap-[4px]">
                <span className="text-[#9a9793] text-[14px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>Standard Market Price</span>
                <div className="flex items-end gap-[8px]">
                  <span className="text-[#052f31] text-[36px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>AED 3,500+</span>
                  <span className="text-[#9a9793] text-[16px] mb-[4px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>/month</span>
                </div>
              </div>
            </div>
            <div className="mb-[32px]">
              <span className="text-[#9a9793] text-[14px] font-bold tracking-[0.1em] uppercase" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Includes</span>
            </div>
            <div className="flex flex-col gap-[20px]">
              {standardFeatures.map((f) => (
                <div key={f.text} className="flex items-center gap-[12px]">
                  {f.included ? (
                    <div className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#36dd76" }}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  ) : (
                    <div className="w-[20px] h-[20px] rounded-full bg-[#ff8887] flex items-center justify-center shrink-0">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 1L7 7M7 1L1 7" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  )}
                  <span className={`text-[16px] leading-[1.3] ${f.included ? "text-[#052f31]" : "text-[#9a9793] line-through"}`} style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>{f.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-[40px]">
              <button className="w-full border-2 border-[#052f31]/20 text-[#052f31] h-[48px] rounded-[6px] text-[16px] font-bold" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChaosSection() {
  return (
    <section className="py-[72px] px-[60px]" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1320px] mx-auto">
        <h2 className="text-[56px] leading-[1.05] mb-[48px]" style={{ color: "#052f31", fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>
          The Chaos before{" "}
          <span style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Pluto</span>
        </h2>
        <div className="flex gap-[24px]">
          <div className="flex-1 overflow-hidden relative" style={{ backgroundColor: "#f1ebe2", minHeight: "670px" }}>
            <div className="absolute top-[24px] left-[24px]">
              <span className="bg-[#ff8887] text-[#052f31] text-[14px] font-bold px-[12px] py-[6px] rounded-full" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                The Old Way
              </span>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[307px]">
              <img src={chaosPhoneScreen} alt="Before Pluto" className="w-full object-cover" style={{ maxHeight: "629px" }} />
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative" style={{ backgroundColor: "#052f31", minHeight: "670px" }}>
            <div className="absolute top-[24px] left-[24px]">
              <span className="bg-[#36dd76] text-[#052f31] text-[14px] font-bold px-[15px] py-[6px] rounded-full" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Now with Pluto
              </span>
            </div>
            <img src={chaosAfterCard} alt="Now with Pluto" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ExtendingSection() {
  const features = [
    {
      icon: iconMoney,
      title: "Full access to Pluto's product suite",
      description: "Cards, bills, reimbursements, AI, ERP sync — all included. No feature limits.",
      iconBg: "#fde9ac",
    },
    {
      icon: iconGraph,
      title: "Real-time spend tracking & control",
      description: "Know exactly what's been spent, by whom, before month end.",
      iconBg: "#aff1c8",
    },
    {
      icon: iconMessage,
      title: "Highest cashback on every spend",
      description: "2% uncapped FX + up to 1% domestic. Earn while your team spends.",
      iconBg: "#ffc398",
    },
    {
      icon: iconBriefcase,
      title: "Dedicated support, end to end",
      description: "A dedicated Pluto Account Manager from day one. Onboarding included.",
      iconBg: "#aff1c8",
    },
  ];

  return (
    <section className="py-[114px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1322px] mx-auto px-[60px] flex flex-col gap-[74px] items-center">
        <div className="flex flex-col gap-[58px] items-center w-[929px]">
          <div className="flex items-center gap-[24px]">
            <img src={plutoLogo} alt="Pluto" className="h-[28px] w-auto object-contain" />
            <div className="w-px h-[32px] bg-white/20" />
            <img src={tamaraWordmark} alt="Tamara" className="h-[28px] w-auto object-contain" />
          </div>
          <div className="flex flex-col gap-[24px] items-center text-center">
            <div className="inline-flex items-center gap-[8px] bg-[#1d4143] rounded-full px-[16px] h-[32px]">
              <img src={plutoLogo} alt="" className="h-[13px] w-auto object-contain" />
              <span className="text-[#f1ebe2] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
                Exclusive for Tamara Merchants
              </span>
            </div>
            <div className="text-[56px] leading-[1.05] text-center">
              <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>Extending  Tamara </span>
              <span className="text-[#36dd76]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>with Pluto</span>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-[40px]">
          <div className="grid grid-cols-2 gap-[24px]">
            {features.map((f) => (
              <div key={f.title} className="p-[40px] flex flex-col gap-[20px]" style={{ backgroundColor: "#1d4143" }}>
                <div className="w-[42px] h-[42px] rounded-[10px] flex items-center justify-center" style={{ backgroundColor: f.iconBg }}>
                  <img src={f.icon} alt="" className="w-[24px] h-[24px] object-contain" />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <h3 className="text-[#f1ebe2] text-[24px] leading-[1.2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600 }}>
                    {f.title}
                  </h3>
                  <p className="text-[#f1ebe2]/80 text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 400 }}>
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-[#4ce586] text-[32px] leading-[1.56]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, fontStyle: "italic" }}>
              Exclusive for Tamara merchants completely free.
            </p>
            <p className="text-[#f1ebe2] text-[32px] leading-[1.56]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
              No extra fees. Just smarter finance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformSection() {
  const features = [
    "Issue unlimited virtual and physical cards instantly",
    "Set merchant-level blocks, spend limits, and approval workflows",
    "Real-time visibility into every transaction — no waiting for EOD",
    "Freeze, unfreeze, or cancel cards in seconds from anywhere",
  ];

  return (
    <section className="py-[80px]" style={{ backgroundColor: "#f8f6f1" }}>
      <div className="max-w-[1313px] mx-auto px-[65px]">
        <div className="text-[56px] leading-[1.3] text-center mb-[80px]" style={{ color: "#052f31" }}>
          <div style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Everything you need.  </div>
          <div style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>One platform.</div>
        </div>

        <div className="flex items-start gap-[70px]">
          <div className="flex flex-col gap-[48px] pt-[276px] w-[600px] shrink-0">
            <span className="border border-[#052f31]/30 text-[#052f31] text-[14px] font-bold tracking-[-0.01em] px-[12px] py-[6px] rounded-full w-fit" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Zero out-of-policy spend
            </span>
            <div className="flex flex-col gap-[12px]">
              <h3 className="text-[#052f31] text-[36px] leading-[1.05]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>
                Programmable cards with real-time limits &amp; controls
              </h3>
              <div className="flex flex-col gap-[16px] mt-[8px]">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-[12px]">
                    <div className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0 mt-[1px]" style={{ backgroundColor: "#36dd76" }}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#052f31" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-[#052f31] text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1">
            <img src={platformPic} alt="Pluto platform" className="w-full h-auto object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedSection() {
  const logos = [
    { src: logoOrientTravel, alt: "Orient Travel", h: "49px" },
    { src: logoHavas, alt: "Havas", h: "40px" },
    { src: logoNnc, alt: "NNC", h: "36px" },
    { src: logoFinflx, alt: "Finflx", h: "32px" },
    { src: logoChicking, alt: "Chicking", h: "40px" },
    { src: logoHuspy, alt: "Huspy", h: "36px" },
    { src: logo1, alt: "Company", h: "36px" },
    { src: logo2, alt: "Company", h: "40px" },
    { src: logoCompany, alt: "Company", h: "36px" },
    { src: logoMain, alt: "Company", h: "40px" },
  ];

  const stats = [
    { figure: "10,000+", label: "Daily active users" },
    { figure: "AED 2B+", label: "Spend managed annually" },
    { figure: "98%", label: "Receipt capture rate" },
  ];

  return (
    <section className="py-[80px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[1320px] mx-auto px-[60px]">
        <div className="flex items-center justify-between mb-[60px]">
          <h2 className="text-[56px] leading-[1.05]" style={{ color: "#f1ebe2", fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>
            Trusted by <span style={{ fontFamily: "'Libre Caslon Condensed', serif" }}>UAE's leading companies</span>
          </h2>
          <button className="flex items-center gap-[8px] text-[#f1ebe2] text-[16px] font-bold border border-[#f1ebe2] rounded-[6px] px-[24px] h-[48px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            See Pluto in action
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-[40px] mb-[80px]">
          {logos.map((l) => (
            <img key={l.alt + l.src} src={l.src} alt={l.alt} className="object-contain opacity-80 hover:opacity-100 transition-opacity" style={{ height: l.h, filter: "brightness(0) invert(1)" }} />
          ))}
        </div>

        <div className="flex gap-[24px] mb-[60px]">
          {stats.map((s) => (
            <div key={s.label} className="flex-1 border border-[#f1ebe2]/10 p-[32px]" style={{ backgroundColor: "#1d4143" }}>
              <div className="text-[#f1ebe2] text-[56px] leading-[1.05] mb-[16px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>
                {s.figure}
              </div>
              <div className="text-[#9a9793] text-[14px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-[24px] p-[48px]" style={{ backgroundColor: "#1d4143" }}>
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-[#f1ebe2] text-[22px] leading-[1.2] mb-[24px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
              "Pluto definitely helps the business manage their operational spending in a most efficient manner and provide visibility of how the forecast would look like."
            </p>
            <span className="text-[#9a9793] text-[16px]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800 }}>
              Jarna Gaglaani, Head of Financial Services
            </span>
          </div>
          <div className="w-[300px] shrink-0">
            <img src={testimonialPerson} alt="Jarna Gaglaani" className="w-full h-full object-cover rounded-[4px]" style={{ maxHeight: "280px" }} />
          </div>
          <div className="w-[260px] shrink-0 flex flex-col gap-[12px]">
            <img src={videoThumb1} alt="Video" className="w-full h-auto object-cover rounded-[4px]" style={{ height: "130px" }} />
            <img src={videoThumb2} alt="Video" className="w-full h-auto object-cover rounded-[4px]" style={{ height: "130px" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FormSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    companySize: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const inputClass = "w-full h-[48px] px-[16px] text-[#f1ebe2] text-[16px] border border-[rgba(255,255,255,0.15)] rounded-[4px] outline-none focus:border-[#36dd76] transition-colors";
  const inputStyle = { backgroundColor: "#052f31", fontFamily: "'Inter Tight', sans-serif" };
  const labelClass = "block text-[#f1ebe2] text-[13px] font-bold mb-[8px] tracking-[-0.01em]";

  return (
    <section className="py-[80px]" style={{ backgroundColor: "#052f31" }}>
      <div className="max-w-[672px] mx-auto px-[60px]">
        <div className="text-center mb-[40px]">
          <div className="text-[56px] leading-[1.05] mb-[16px]">
            <span className="text-[#f1ebe2]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 800, fontStyle: "italic" }}>Get </span>
            <span className="text-[#4ce586]" style={{ fontFamily: "'Libre Caslon Condensed', serif", fontStyle: "italic" }}>Free Access</span>
          </div>
          <p className="text-[#f1ebe2] text-[16px] leading-[1.3]" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500 }}>
            Join 250+ UAE companies managing spend with Pluto. Setup takes less than 5 minutes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-[57px] flex flex-col gap-[16px]" style={{ backgroundColor: "#1e4446" }}>
          <div className="grid grid-cols-2 gap-[16px]">
            <div>
              <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>First Name</label>
              <input
                data-testid="input-first-name"
                type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                className={inputClass} style={inputStyle} placeholder="John"
              />
            </div>
            <div>
              <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Last Name</label>
              <input
                data-testid="input-last-name"
                type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                className={inputClass} style={inputStyle} placeholder="Smith"
              />
            </div>
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Company</label>
            <input
              data-testid="input-company"
              type="text" name="company" value={formData.company} onChange={handleChange}
              className={inputClass} style={inputStyle} placeholder="Acme Corp"
            />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Business Email</label>
            <input
              data-testid="input-email"
              type="email" name="email" value={formData.email} onChange={handleChange}
              className={inputClass} style={inputStyle} placeholder="john@company.com"
            />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Phone Number</label>
            <input
              data-testid="input-phone"
              type="tel" name="phone" value={formData.phone} onChange={handleChange}
              className={inputClass} style={inputStyle} placeholder="+971 50 000 0000"
            />
          </div>
          <div>
            <label className={labelClass} style={{ fontFamily: "'Inter Tight', sans-serif" }}>Company Size</label>
            <select
              data-testid="select-company-size"
              name="companySize" value={formData.companySize} onChange={handleChange}
              className={inputClass} style={{ ...inputStyle, cursor: "pointer" }}
            >
              <option value="">Select company size</option>
              <option value="1-10">1–10 employees</option>
              <option value="11-50">11–50 employees</option>
              <option value="51-200">51–200 employees</option>
              <option value="201-500">201–500 employees</option>
              <option value="500+">500+ employees</option>
            </select>
          </div>
          <button
            data-testid="button-submit"
            type="submit"
            className="w-full h-[52px] rounded-[6px] text-[#052f31] text-[16px] font-bold mt-[8px]"
            style={{ backgroundColor: "#fbd258", fontFamily: "'Inter Tight', sans-serif" }}
          >
            Get Free Access →
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t pt-[45px] pb-[24px] px-[28px]" style={{ backgroundColor: "#052f31", borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="flex items-center justify-between pb-[28px] border-b" style={{ borderColor: "rgba(255,255,255,0.1)", maxWidth: "1351px" }}>
        <div className="flex items-center gap-[16px]">
          <img src={footerPluto} alt="Pluto" className="h-[22px] w-auto object-contain" />
          <div className="w-px h-[26px] bg-white/20" />
          <img src={footerTamara} alt="Tamara" className="h-[22px] w-auto object-contain" />
        </div>
        <div className="flex items-center gap-[24px]">
          {["About", "Features", "Proof", "Pricing"].map((link) => (
            <span key={link} className="text-[#9a9793] text-[13px] tracking-[0.25px] cursor-pointer hover:text-[#f1ebe2] transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              {link}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-[8px]">
          {["ISO 27001", "PCI DSS", "SOC 2"].map((badge) => (
            <div key={badge} className="flex items-center gap-[6px] border rounded-full px-[12px] py-[4px]" style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}>
              <div className="w-[6px] h-[6px] rounded-full shrink-0" style={{ backgroundColor: "#36dd76" }} />
              <span className="text-[#9a9793] text-[11px] font-semibold tracking-[0.3px] whitespace-nowrap" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between pt-[12px]" style={{ maxWidth: "1352px" }}>
        <span className="text-[#9a9793] text-[12px] tracking-[0.3px]" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          © 2025 Pluto. All rights reserved.
        </span>
        <div className="flex items-center gap-[16px]">
          <span className="text-[#9a9793] text-[12px] tracking-[0.3px] cursor-pointer hover:text-[#f1ebe2] transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Privacy Policy
          </span>
          <span className="text-[#9a9793] text-[12px] tracking-[0.3px] cursor-pointer hover:text-[#f1ebe2] transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Terms of Service
          </span>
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
      <Pricing />
      <ChaosSection />
      <ExtendingSection />
      <PlatformSection />
      <TrustedSection />
      <FormSection />
      <Footer />
    </div>
  );
}

export default About;
