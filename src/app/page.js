import ChatDemo from "../components/ChatDemo";

const BrainIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <path d="M8 5a3 3 0 0 1 6 0v1a3 3 0 0 1 1 5.83V14a3 3 0 0 1-3 3h-1" />
    <path d="M8 17H7a3 3 0 0 1-3-3v-2.17A3 3 0 0 1 5 6V5a3 3 0 0 1 6 0" />
    <path d="M9 9h.01M15 9h.01M10 13h4" />
  </svg>
);

const ZapIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
  </svg>
);

const ShieldIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const MessageIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <path d="M21 11.5c0 4.1-4 7.5-9 7.5-1.2 0-2.4-.2-3.5-.6L3 20l1.5-4.2A7.2 7.2 0 0 1 3 11.5C3 7.4 7 4 12 4s9 3.4 9 7.5z" />
  </svg>
);

const CodeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <path d="M16 18l6-6-6-6" />
    <path d="M8 6l-6 6 6 6" />
  </svg>
);

const GlobeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a15 15 0 0 1 0 18" />
    <path d="M12 3a15 15 0 0 0 0 18" />
  </svg>
);

const features = [
  {
    icon: BrainIcon,
    title: "Advanced Intelligence",
    description: "Powered by cutting-edge neural networks that understand context and nuance.",
  },
  {
    icon: ZapIcon,
    title: "Lightning Fast",
    description: "Get instant responses with our optimized inference engine.",
  },
  {
    icon: ShieldIcon,
    title: "Enterprise Security",
    description: "Your data is protected with end-to-end encryption.",
  },
  {
    icon: MessageIcon,
    title: "Natural Conversations",
    description: "Engage in human-like dialogues that feel natural.",
  },
  {
    icon: CodeIcon,
    title: "Developer Friendly",
    description: "Robust APIs and SDKs for seamless integration.",
  },
  {
    icon: GlobeIcon,
    title: "Multilingual Support",
    description: "Communicate in 100+ languages with accuracy.",
  },
];

const stats = [
  { value: "10M+", label: "Active Users" },
  { value: "1B+", label: "Messages Processed" },
  { value: "99.9%", label: "Uptime" },
  { value: "150+", label: "Countries" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[hsl(222_47%_5%)] text-white">
      <div className="pointer-events-none absolute inset-0 tech-viewport">
        <div className="tech-grid" />
        <div className="tech-orb tech-orb-a" />
        <div className="tech-orb tech-orb-b" />
        <div className="tech-orb tech-orb-c" />
        <div className="tech-sparkles">
          <span className="sparkle s1" />
          <span className="sparkle s2" />
          <span className="sparkle s3" />
          <span className="sparkle s4" />
          <span className="sparkle s5" />
          <span className="sparkle s6" />
          <span className="sparkle s7" />
          <span className="sparkle s8" />
          <span className="sparkle s9" />
          <span className="sparkle s10" />
          <span className="sparkle s11" />
          <span className="sparkle s12" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[100vh]">
        <video
          className="h-full w-full object-cover opacity-40"
          src="/Video_Background_Blue_light_Full_HD_1080p.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[rgba(2,6,23,0.85)]" />
      </div>

      <header className="relative z-20 px-6 pt-6">
        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-white/20 bg-white/0 px-6 py-3 backdrop-blur-md">
          <div className="text-lg font-semibold tracking-wide">
            Agentixx <span className="text-gradient">AI</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a className="transition hover:text-white" href="#features">
              Features
            </a>
            <a className="transition hover:text-white" href="#demo">
              Demo
            </a>
          </nav>
          <button className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:border-cyan-400 hover:text-cyan-200">
            Request Access
          </button>
        </div>
      </header>

      <main className="relative z-10">
        <section className="relative px-6 pt-24 pb-16 overflow-hidden">
          <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
            <div>
              <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                <span className="text-sm font-medium text-cyan-300">Now with GPT-4 Turbo</span>
              </div>

              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
                The Future of
                <br />
                <span className="text-gradient">Artificial Intelligence</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 md:text-xl">
                Experience the next generation of AI-powered conversations. Smart, fast, and designed for the way you work.
              </p>
            </div>

            <div id="demo" className="mx-auto mt-12 max-w-4xl">
              <ChatDemo />
            </div>

            <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-gradient md:text-4xl">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="px-6 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Why Choose <span className="text-gradient">Agentixx AI</span>?
              </h2>
              <p className="mt-4 text-gray-400">
                Built for innovators, creators, and visionaries who demand the best in AI technology.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="glass-card group rounded-2xl border border-cyan-500/10 p-6 transition duration-300 hover:border-cyan-500/30"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 transition-colors group-hover:bg-cyan-500/20">
                      <Icon className="h-6 w-6 text-cyan-300" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
          <div>
            Agentixx <span className="text-gradient">AI</span> © 2026
          </div>
          <div className="flex items-center gap-6">
            <a className="transition hover:text-white" href="#">
              Privacy
            </a>
            <a className="transition hover:text-white" href="#">
              Terms
            </a>
            <a className="transition hover:text-white" href="#">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
