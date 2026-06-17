import { Link } from "react-router-dom";

const COUNSELLOR_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDc09FH0ag5RvUvGcGcEMlgDmClM6w0p4tOjwjQKY08ks9s_YEhI9YeAc8-RVEogToMp78zXXY2IXmnkFkb_-57Cn9zxY0kCFVP6dQEjaul-dCmutw8wRXsDzAXhBb_bMf2a-e0YaLUj2JGmErVeALRSRdtw_5Z3dYSs7QquTNlcYOfRmeqFOA3q9pf72ySRV29zs3hOKDklmJ3iLni5ZV2y-Qu77pOqZZPOIp3A4xAqUULLvzYUW6eS75ZT_cP6QtKmT7WAETq8s0";

export default function LandingHero() {
  return (
    <section
      className="relative overflow-hidden bg-background pb-24 pt-16 md:pb-32 md:pt-24"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 50%, rgba(0, 100, 112, 0.06) 0%, transparent 70%)",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 md:grid-cols-2 md:px-10">
        <div className="space-y-6 text-left">
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-on-surface md:text-[56px]">
            You don&apos;t have to <br />
            <span className="italic text-primary">figure it out alone.</span>
          </h1>
          <p className="max-w-lg font-body text-lg leading-7 text-on-surface-muted">
            Connect with trained peer counsellors at Strathmore University.
            Anonymous, free, and always available to listen.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/signup"
              className="rounded-xl bg-primary px-8 py-4 font-heading text-base font-semibold text-on-primary shadow-lg transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Find a Counsellor
            </Link>
            <button
              type="button"
              className="rounded-xl border-2 border-primary px-8 py-4 font-heading text-base font-semibold text-primary transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-soft-teal"
            >
              Browse Resources
            </button>
          </div>
        </div>

        <div className="relative w-full max-w-md justify-self-center md:justify-self-end">
          <div
            className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-soft-teal blur-3xl"
            aria-hidden="true"
          />
          <article className="relative rounded-[32px] border border-soft-teal bg-surface p-8 shadow-[0_20px_50px_rgba(0,100,112,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,100,112,0.12)]">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-soft-teal font-heading text-2xl font-semibold text-primary">
                <img
                  src={COUNSELLOR_IMAGE}
                  alt="Brian M., peer counsellor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-on-surface">
                  Brian M.
                </h3>
                <div className="flex items-center gap-1.5 text-primary">
                  <span
                    className="h-2 w-2 animate-pulse rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold">Available Now</span>
                </div>
              </div>
            </div>
            <div className="mb-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-soft-teal px-3 py-1 text-xs font-semibold text-primary">
                  Stress Management
                </span>
                <span className="rounded-full bg-soft-teal px-3 py-1 text-xs font-semibold text-primary">
                  Academic Anxiety
                </span>
              </div>
              <p className="font-body text-base italic leading-relaxed text-on-surface-muted">
                &ldquo;I&apos;m here to provide a safe space where you can share
                whatever is on your mind without judgment.&rdquo;
              </p>
            </div>
            <Link
              to="/signup"
              className="block w-full rounded-xl bg-primary py-4 text-center text-sm font-semibold text-on-primary transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Request Session
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
