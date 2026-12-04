const statsData = [
  {
    value: "10+",
    label: "Production & Client Apps",
  },
  {
    value: "3.83",
    label: "University GPA / 4.0",
  },
  {
    value: "06+",
    label: "Live Web Platforms",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#FFF8E5] w-full py-20 md:py-32 px-4 md:px-[50px] flex justify-center relative overflow-hidden border-b border-[#d6d3cc]/50"
    >
      <div className="w-full max-w-[1350px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Title, Bio Copy, and Metrics */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="block font-[Amiko] font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#F28C38] mb-3">
                Who I Am
              </span>

              <h2 className="font-[Anton] text-[52px] md:text-[82px] leading-[0.95] uppercase text-[#234A5C] mb-8">
                About Me
              </h2>

              <div className="space-y-5 font-[Amiko] text-[14px] md:text-[15px] leading-[1.7] text-[#234A5C]/85 max-w-[560px]">
                <p>
                  I’m a{" "}
                  <strong className="font-bold text-[#234A5C]">
                    Frontend Developer{" "}
                  </strong>
                  who goes beyond surface-level UI - engineering scalable
                  frontend architecture, real-time data flows, and
                  high-performance web applications. I bridge visual design and
                  clean code, turning complex concepts into fast, responsive,
                  and resilient digital products.
                </p>

                <p>
                  Alongside shipping production web platforms with React,
                  Next.js, and TypeScript, I’m currently studying{" "}
                  <strong className="font-bold text-[#3F605D]">
                    AI Engineering{" "}
                  </strong>
                  and diving deep into backend systems (
                  <strong className="font-bold text-[#3F605D]">
                    Node.js &amp; SQL{" "}
                  </strong>
                  ) to build complete end-to-end solutions as a Full-Stack
                  Engineer.
                </p>
              </div>
            </div>

            {/* Bottom Metrics Row (Matches Figma 3-column stat bar) */}
            <div className="grid grid-cols-3 gap-6 sm:gap-10 mt-12 pt-8 border-t border-[#234A5C]/15 max-w-[520px]">
              {statsData.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-[Anton] text-[34px] md:text-[42px] leading-none text-[#234A5C] mb-2">
                    {stat.value}
                  </span>
                  <span className="font-[Amiko] font-bold text-[10px] md:text-[11px] uppercase tracking-[0.08em] text-[#3F605D] leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Rounded Portrait Frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#234A5C]/15 bg-[#3F605D]/10 shadow-sm group">
              <img
                src="/images/about-me.png"
                alt="Lana Shotashvili"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
