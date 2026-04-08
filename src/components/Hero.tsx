import heroPortrait from "@/assets/hero-portrait.png";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-ivory px-4 py-20">
      {/* Oval frame with portrait */}
      <div className="relative mb-12">
        <div className="relative h-[420px] w-[320px] overflow-hidden rounded-[50%] border border-night md:h-[520px] md:w-[400px]">
          <img
            src={heroPortrait}
            alt="ChannelFinder"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Site name */}
      <h1 className="font-display text-center text-6xl font-bold italic leading-none tracking-[-0.02em] text-auburn md:text-8xl lg:text-9xl">
        ChannelFinder
      </h1>

      {/* Tagline */}
      <p className="mt-6 max-w-lg text-center font-heading text-lg tracking-[-0.02em] text-night md:text-xl">
        Trouve les créateurs YouTube qui ont besoin de toi.
      </p>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2 text-night/40">
        <span className="font-sans text-xs uppercase tracking-widest">
          Défiler
        </span>
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          className="animate-bounce"
        >
          <path
            d="M8 4v12m0 0l-4-4m4 4l4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
