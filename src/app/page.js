
const features = [
  {
    number: "01",
    title: "Fast by default",
    description:
      "สร้างประสบการณ์ที่รวดเร็วและลื่นไหลด้วยโครงสร้างที่เรียบง่าย",
  },
  {
    number: "02",
    title: "Clean interface",
    description:
      "ออกแบบหน้าตาให้ทันสมัย อ่านง่าย และใช้งานได้บนทุกขนาดหน้าจอ",
  },
  {
    number: "03",
    title: "Ready to build",
    description:
      "โครงสร้างพร้อมให้คุณนำไปต่อยอดเป็นเว็บไซต์หรือโปรเจกต์จริง",
  },
];

const chartData = [35, 48, 42, 67, 55, 76, 65, 92, 82, 100];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0d12] text-white">
      {/* Navbar */}
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold">
            N
          </div>

          <span className="text-lg font-semibold">
            Nova
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a
            href="#features"
            className="transition-colors hover:text-white"
          >
            Features
          </a>

          <a
            href="#about"
            className="transition-colors hover:text-white"
          >
            About
          </a>

          <a
            href="#contact"
            className="transition-colors hover:text-white"
          >
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
        >
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-20 md:grid-cols-2 md:pb-32 md:pt-28">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              New experience is here
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Build something

              <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                remarkable.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">
              เปลี่ยนไอเดียของคุณให้กลายเป็นเว็บไซต์ที่สวย ทันสมัย
              และพร้อมใช้งานจริง ด้วยพื้นฐานที่เรียบง่ายและยืดหยุ่น
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-white px-7 py-3.5 text-center text-sm font-semibold text-black transition hover:scale-105"
              >
                Start building →
              </a>

              <a
                href="#features"
                className="rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-center text-sm font-semibold transition hover:bg-white/10"
              >
                Explore features
              </a>
            </div>
          </div>

          {/* Dashboard */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#11141b] shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              {/* Chart */}
              <div className="p-7">
                <div className="mb-8 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-zinc-500">
                      Total Growth
                    </p>

                    <p className="mt-2 text-4xl font-bold">
                      84.6%
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
                    +24.8%
                  </span>
                </div>

                <div className="flex h-48 items-end gap-2 sm:gap-3">
                  {chartData.map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-violet-600 to-cyan-400 opacity-80 transition hover:opacity-100"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-6 flex justify-between text-xs text-zinc-600">
                  <span>JAN</span>
                  <span>MAR</span>
                  <span>MAY</span>
                  <span>JUL</span>
                  <span>SEP</span>
                  <span>NOV</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-white/10 bg-[#0f1117]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Why Nova
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Everything you need to start.
            </h2>

            <p className="mt-5 leading-7 text-zinc-400">
              ไม่ต้องเริ่มจากหน้า template เดิม ๆ
              แต่เริ่มจากโครงสร้างที่สามารถปรับให้เข้ากับโปรเจกต์ของคุณได้ทันที
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]"
              >
                <span className="text-sm text-violet-400">
                  {feature.number}
                </span>

                <h3 className="mt-16 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-zinc-500">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/20 via-[#151820] to-cyan-500/10 px-8 py-16 text-center md:px-20">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-400">
            Your next project
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Ready to create something different?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-zinc-400">
            เริ่มต้นจากหน้าเว็บนี้ แล้วปรับแต่งให้กลายเป็นเว็บไซต์ในแบบของคุณ
          </p>

          <a
            id="contact"
            href="mailto:hello@example.com"
            className="mt-9 inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:scale-105"
          >
            Create your project
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-zinc-500 md:flex-row">
          <p>
            © 2026 Nova. All rights reserved.
          </p>

          <p>
            Built with Next.js
          </p>
        </div>
      </footer>
    </main>
  );
}