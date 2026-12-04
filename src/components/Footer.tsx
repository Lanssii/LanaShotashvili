import React from "react";

interface SocialLink {
  label: string;
  href: string;
}

const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lana-shotashvili-834aa9384/",
  },
  {
    label: "GitHub",
    href: "https://github.com/Lanssii",
  },
  {
    label: "Telegram",
    href: "https://t.me/LanaShotashvili",
  },
];

export default function Footer() {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="bg-[#3F605D] w-full py-16 md:py-24 px-4 md:px-[50px] flex justify-center text-[#FFF8E5]">
      <div className="w-full max-w-[1350px] flex flex-col">
        {/* Eyebrow + Big Display Headline */}
        <span className="font-[Amiko] text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-[#F28C38] mb-3">
          Available For Opportunities
        </span>

        <h2 className="font-[Anton] text-[40px] sm:text-[56px] md:text-[74px] leading-[0.98] uppercase text-white tracking-tight mb-12 md:mb-16">
          Let’s Create Something Memorable.
        </h2>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-white/15 mb-10" />

        {/* Bottom Metadata Columns */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-14 w-full md:w-auto">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <span className="font-[Amiko] text-[10px] font-bold uppercase tracking-[0.14em] text-[#F28C38]">
                Email
              </span>
              <a
                href="mailto:shotashvililana@gmail.com"
                className="font-[Amiko] text-[14px] text-white/85 hover:text-[#F28C38] transition-colors duration-300"
              >
                shotashvililana@gmail.com
              </a>
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-1.5">
              <span className="font-[Amiko] text-[10px] font-bold uppercase tracking-[0.14em] text-[#F28C38]">
                Socials
              </span>
              <div className="flex items-center gap-3 font-[Amiko] text-[16px] text-white/85">
                {socialLinks.map((social, index) => (
                  <React.Fragment key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F28C38] transition-colors duration-300"
                    >
                      {social.label}
                    </a>
                    {index < socialLinks.length - 1 && (
                      <span className="text-white/30">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1.5">
              <span className="font-[Amiko] text-[12px] font-bold uppercase tracking-[0.14em] text-[#F28C38]">
                Location
              </span>
              <span className="font-[Amiko] text-[14px] text-white/85">
                Tbilisi, Georgia
              </span>
            </div>
          </div>

          {/* Copyright */}
          <p className="font-[Amiko] text-[11px] uppercase tracking-[0.1em] text-white/50">
            © {currentYear} Lana Shotashvili. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
