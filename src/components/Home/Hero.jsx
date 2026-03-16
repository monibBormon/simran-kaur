import { Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 text-center bg-gradient-to-br from-indigo-50 via-white to-stone-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.24),_transparent_55%)]" />
      <div className="max-w-3xl mx-auto">
        <Sparkles className="mx-auto mb-6 text-indigo-400" size={32} />
        <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight text-stone-900">
          Align Your Energy, Transform Your Life
        </h2>
        <p className="text-lg text-stone-600 mb-10">
          Spiritual healing and sacred fire ceremonies to help you find clarity
          in relationships, career, and purpose.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full bg-indigo-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-800"
          >
            Explore Services
          </a>
          <a
            href="#fire"
            className="inline-flex items-center justify-center rounded-full border border-indigo-900 bg-white/80 px-8 py-4 text-sm font-semibold text-indigo-900 shadow-sm transition hover:bg-indigo-50"
          >
            Join Fire Ceremony
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
