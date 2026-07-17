import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";

const PORTRAIT =
  "https://customer-assets.emergentagent.com/job_bienestar-laboral/artifacts/ds76xo0j_ProyectDL_v2.png";

export default function Home() {
  useEffect(() => {
    document.title = "Dante Leija | Salud emocional";
  }, []);

  return (
    <main data-testid="home-page" className="min-h-screen bg-deep text-cream">
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden grain">
        {/* Decorative shapes */}
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-steel/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-rose/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-16 lg:pt-40 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            <p
              className="text-xs md:text-sm tracking-[0.35em] uppercase text-rose fade-up delay-100"
              data-testid="hero-overline"
            >
              Psicólogo Clínico — Monterrey, N.L.
            </p>
            <h1
              className="mt-6 font-display font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight fade-up delay-200"
              data-testid="hero-name"
            >
              Dante <span className="italic font-extralight text-rose">Leija</span>
            </h1>
            <p
              className="mt-8 text-lg md:text-xl text-cream/80 max-w-2xl leading-relaxed fade-up delay-300"
              data-testid="hero-description"
            >
              Trabajo con personas que están rebasadas por ansiedad, estrés o
              depresión, y con empresas donde la tensión humana ya está
              afectando la operación.
            </p>

            {/* Dual CTA */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 fade-up delay-400">
              <Link
                to="/persona"
                data-testid="cta-persona"
                className="group inline-flex items-center justify-between gap-6 bg-steel hover:bg-cream hover:text-deep text-cream rounded-md px-7 py-5 transition-all duration-300"
              >
                <span className="text-left">
                  <span className="block text-[11px] tracking-[0.25em] uppercase text-rose group-hover:text-steel transition-colors">
                    01
                  </span>
                  <span className="block font-display text-lg mt-1">
                    Soy una persona y busco terapia
                  </span>
                </span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 transition-transform group-hover:rotate-45"
                />
              </Link>

              <Link
                to="/empresa"
                data-testid="cta-empresa"
                className="group inline-flex items-center justify-between gap-6 border border-rose/60 hover:bg-rose hover:text-deep text-cream rounded-md px-7 py-5 transition-all duration-300"
              >
                <span className="text-left">
                  <span className="block text-[11px] tracking-[0.25em] uppercase text-rose group-hover:text-deep transition-colors">
                    02
                  </span>
                  <span className="block font-display text-lg mt-1">
                    Soy empresa y busco apoyo para mi equipo
                  </span>
                </span>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 transition-transform group-hover:rotate-45"
                />
              </Link>
            </div>

            <a
              href="mailto:contacto@ceolearning.mx"
              data-testid="hero-email"
              className="mt-10 inline-flex items-center gap-3 text-cream/70 hover:text-rose text-sm transition-colors fade-up delay-400"
            >
              <Mail size={16} />
              contacto@ceolearning.mx
            </a>
          </div>

          {/* Right portrait */}
          <div className="lg:col-span-5 fade-up delay-300">
            <div className="relative">
              <div className="absolute -inset-3 border border-rose/30 rounded-md pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-32 h-32 bg-rose/80 rounded-md hidden lg:block" />
              <div className="relative overflow-hidden rounded-md aspect-[4/5] bg-graphite">
                <img
                  src={PORTRAIT}
                  alt="Dante Leija - Psicólogo clínico"
                  data-testid="hero-portrait"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/40 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="absolute -left-4 top-8 hidden lg:block">
                <div className="bg-cream text-deep px-4 py-2 rounded-sm shadow-lg text-xs tracking-[0.2em] uppercase">
                  Cédula profesional
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/40 text-[10px] tracking-[0.4em] uppercase">
          Elige tu camino
        </div>
      </section>

      {/* Brief intro strip */}
      <section className="bg-pearl text-ink py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-steel mb-6">
            Dos caminos · Una sola persona detrás
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-deep leading-tight">
            Acompañamiento serio para quien lo necesita,
            <br className="hidden md:block" />
            <span className="text-steel italic font-light"> y para los equipos que cargan demasiado.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Mi trabajo se divide en dos enfoques claros. Elige el que mejor te
            describe y conoce cómo puedo ayudarte.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-6 text-left">
            <Link
              to="/persona"
              className="group bg-white border border-silver/60 rounded-md p-8 hover:border-steel hover:shadow-lg transition-all duration-300"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-steel">Personas</p>
              <h3 className="mt-3 font-display text-2xl text-deep">
                Terapia individual
              </h3>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Para quienes están rebasados por ansiedad, estrés, depresión o
                agotamiento — online o en consultorio.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-steel font-medium group-hover:gap-3 transition-all">
                Conocer más <ArrowUpRight size={16} />
              </span>
            </Link>

            <Link
              to="/empresa"
              className="group bg-white border border-silver/60 rounded-md p-8 hover:border-steel hover:shadow-lg transition-all duration-300"
            >
              <p className="text-xs tracking-[0.25em] uppercase text-steel">
                CEO Learning
              </p>
              <h3 className="mt-3 font-display text-2xl text-deep">
                Capacitación y consultoría
              </h3>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Para empresas que ya sienten cómo la tensión humana está
                afectando la operación, los resultados y la cultura.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-steel font-medium group-hover:gap-3 transition-all">
                Ver servicios <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
