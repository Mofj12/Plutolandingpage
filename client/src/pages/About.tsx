import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const featureCards = [
  {
    title: "Full access to Pluto's product suite",
    description:
      "Cards, bills, reimbursements, AI, ERP sync — all included. No feature limits.",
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
    description:
      "2% uncapped FX + up to 1% domestic. Earn while your team spends.",
    iconSrc: "/figmaAssets/icons-icon-library-3.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#ffc398]",
  },
  {
    title: "Dedicated support, end to end",
    description:
      "A dedicated Pluto Account Manager from day one. Onboarding included.",
    iconSrc: "/figmaAssets/icons-icon-library-2.svg",
    iconAlt: "Icons icon library",
    iconBg: "bg-[#aff1c8]",
  },
];

export const About = (): JSX.Element => {
  return (
    <main className="min-h-screen w-full bg-[#052f31] px-8 py-8 md:px-12 md:py-12 lg:px-[33px] lg:py-[31px]">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col items-center gap-[74px]">
        <section className="flex w-full max-w-[929px] flex-col items-center gap-[58px] text-center">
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
            <h1 className="w-full text-center [font-family:'Inter_Tight',Helvetica] text-[40px] font-normal leading-[44px] tracking-[0] text-transparent md:text-[48px] md:leading-[52px] lg:text-[56px] lg:leading-[56px]">
              <span className="font-extrabold text-[#f1ebe2] lg:leading-[58.8px]">
                Extending&nbsp;&nbsp;Tamara{" "}
              </span>
              <span className="[font-family:'Libre_Caslon_Condensed-Italic',Helvetica] italic text-[#36dd76] lg:leading-[58.8px]">
                With Pluto
              </span>
              <span className="italic text-[#36dd76] leading-[0.1px]">.</span>
            </h1>
            <p className="w-full max-w-[793px] font-desktop-body-m-med-16 font-[number:var(--desktop-body-m-med-16-font-weight)] text-[length:var(--desktop-body-m-med-16-font-size)] leading-[var(--desktop-body-m-med-16-line-height)] tracking-[var(--desktop-body-m-med-16-letter-spacing)] text-[#f1ebe2] [font-style:var(--desktop-body-m-med-16-font-style)]">
              Get full spend control, real-time visibility, and smart automation
              - all powered by Pluto, at no cost.
            </p>
            <Button className="h-auto min-h-12 rounded-md bg-primaryprimary-green px-10 py-[15px] font-desktop-btn-l-bold-16 font-[number:var(--desktop-btn-l-bold-16-font-weight)] text-[length:var(--desktop-btn-l-bold-16-font-size)] leading-[var(--desktop-btn-l-bold-16-line-height)] tracking-[var(--desktop-btn-l-bold-16-letter-spacing)] text-texttext-dark hover:bg-primaryprimary-green/90 [font-style:var(--desktop-btn-l-bold-16-font-style)]">
              Get started for free
            </Button>
          </div>
        </section>
        <section className="flex w-full flex-col items-start gap-[74px]">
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
                    <h2 className="[font-family:'Inter_Tight',Helvetica] text-[24px] font-semibold leading-[28.8px] tracking-[0] text-[#f1ebe2]">
                      {card.title}
                    </h2>
                    <p className="[font-family:'Inter_Tight',Helvetica] text-base font-normal leading-[19.2px] tracking-[0] text-[#f1ebe2]">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <footer className="flex w-full flex-col items-center gap-1 text-center">
            <p className="[font-family:'Inter_Tight',Helvetica] text-[32px] font-bold italic leading-[49.9px] tracking-[0] text-[#4be586]">
              Exclusive for Tamara merchants completely free.
            </p>
            <p className="[font-family:'Inter_Tight',Helvetica] text-[32px] font-medium leading-[49.9px] tracking-[0] text-[#f1ebe2]">
              No extra fees. Just smarter finance.
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
};
