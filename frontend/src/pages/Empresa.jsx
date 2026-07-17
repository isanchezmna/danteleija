import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  GraduationCap,
  Target,
  Users,
  HeartPulse,
  Building2,
  ShieldCheck,
  BookOpen,
  ArrowUpRight,
  Check,
} from "lucide-react";
import ContactDialog from "@/components/ContactDialog";
import LeadCaptureDialog from "@/components/LeadCaptureDialog";
const CORPORATE_IMAGE =
  "https://images.pexels.com/photos/7794060/pexels-photo-7794060.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const BOOK_IMAGE =
  "https://images.unsplash.com/photo-1637754614390-11539bca3578?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYnVzaW5lc3MlMjBib29rJTIwY292ZXJ8ZW58MHx8fHwxNzc4MzU3ODEyfDA&ixlib=rb-4.1.0&q=85";

const COURSES = [
  "Manejo de conversaciones difíciles",
  "Cómo lograr que las cosas se hagan bien y a la primera",
  "Comunicación clara, efectiva y respetuosa",
  "Liderazgo y manejo de equipos",
  "Alineación y colaboración entre áreas",
];

const SERVICES = [
  {
    icon: GraduationCap,
    label: "Capacitación",
    title: "Cursos accionables, no teoría",
    description:
      "Diseñados como guía accionable en escenarios reales, corrigiendo patrones concretos que ya cuestan errores, fricción o retrabajo.",
    extra: COURSES,
  },
  {
    icon: Target,
    label: "Coaching ejecutivo",
    title: "Acompañamiento individual de alto impacto",
    description:
      "Proceso personalizado para líderes y colaboradores que buscan mejorar su desempeño. Orientado a resultados, confidencial y de apoyo.",
  },
  {
    icon: Users,
    label: "Coaching de equipos",
    title: "Cohesión, comunicación y rendimiento",
    description:
      "Acompañamiento profesional centrado en la dinámica del grupo, las interacciones, los roles y los procesos para alcanzar objetivos comunes.",
  },
  {
    icon: HeartPulse,
    label: "Psicoterapia en empresa",
    title: "Salud mental para tu personal, con visibilidad para RRHH",
    description:
      "Sesiones individuales de terapia psicológica para empleados. Incluye reportes para RRHH sobre tendencias emocionales y recomendaciones preventivas.",
    bullets: [
      "Prevenir el desgaste emocional y conflictos internos",
      "Cuidar la salud mental del personal de manera continua",
      "Disminuir rotación, ausentismo y baja productividad",
      "Fortalecer la cultura del bienestar sin improvisación",
    ],
  },
  {
    icon: Building2,
    label: "Institucionalización",
    title: "Estructuras que hacen funcionar la operación",
    description:
      "Implementamos estructuras, políticas, procedimientos y sistemas que la hacen funcionar de manera eficiente y profesional.",
    bullets: [
      "Alineación de la operación",
      "Diseño de organigramas claros",
      "Identificación de roles y responsabilidades",
      "Documentación de procesos",
      "Implementación de KPIs",
      "Desarrollo de mejores prácticas corporativas",
    ],
  },
  {
    icon: ShieldCheck,
    label: "NOM-035",
    title: "Cumplimiento total y estratégico",
    description:
      "Apoyamos a la organización en el cumplimiento de la NOM-035-STPS-2018 mediante un proceso práctico, guiado y adaptado a la realidad de la empresa.",
    bullets: [
      "Prevención de riesgos psicosociales",
      "Fortalecimiento del clima organizacional",
      "Mejora del bienestar y la productividad",
    ],
  },
];

export default function Empresa() {
  useEffect(() => {
    document.title = "Recursos Humanos | CEO Learning";
  }, []);

  return (
    <main data-testid="empresa-page" className="bg-pearl">
      {/* Header */}
      <section className="bg-deep text-cream pt-32 pb-20 relative overflow-hidden grain">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-steel/30 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 lg:px-10 relative grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-rose/80 hover:text-rose text-sm tracking-wide mb-6 transition-colors"
              data-testid="back-home-empresa"
            >
              <ArrowLeft size={16} /> Volver al inicio
            </Link>
            <p className="text-xs tracking-[0.3em] uppercase text-rose">
              CEO Learning · Para empresas
            </p>
            <h1 className="mt-4 font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Cuando la <span className="italic text-rose">tensión humana</span> ya
              está afectando la operación.
            </h1>
            <p className="mt-6 text-lg text-cream/80 max-w-2xl leading-relaxed">
              CEO Learning es una empresa dirigida por Dante Leija, enfocada en
              capacitación y consultoría empresarial para aliviar la tensión en
              la operación y devolverle claridad al negocio.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-md overflow-hidden aspect-[4/3] bg-graphite">
              <img
                src={CORPORATE_IMAGE}
                alt="Equipo corporativo"
                data-testid="empresa-image"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Services bento */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-steel">Servicios</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl text-deep leading-tight max-w-3xl">
                Seis frentes de trabajo para empresas que ya no quieren
                improvisar el lado humano.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
            {SERVICES.map((s, idx) => {
              const Icon = s.icon;
              // Bento sizing — first card spans 4 cols on lg, others 2/3
              const span =
                idx === 0
                  ? "lg:col-span-4 lg:row-span-2"
                  : idx === 3
                  ? "lg:col-span-3"
                  : idx === 4
                  ? "lg:col-span-3"
                  : "lg:col-span-2";

              return (
                <article
                  key={s.label}
                  data-testid={`service-${s.label.toLowerCase().replace(/\s|-/g, "")}`}
                  className={`group bg-white border border-silver/60 rounded-md p-7 lg:p-8 hover:border-steel hover:shadow-xl transition-all duration-300 flex flex-col ${span}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-md bg-rose/40 text-deep flex items-center justify-center group-hover:bg-steel group-hover:text-cream transition-colors">
                      <Icon size={18} />
                    </span>
                    <span className="text-[11px] tracking-[0.25em] uppercase text-steel">
                      {s.label}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl lg:text-2xl text-deep leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-ink/70 leading-relaxed text-sm md:text-base">
                    {s.description}
                  </p>

                  {s.extra && (
                    <ul className="mt-5 space-y-2 text-sm text-ink/75">
                      {s.extra.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.bullets && (
                    <ul className="mt-5 space-y-2 text-sm text-ink/75">
                      {s.bullets.map((c) => (
                        <li key={c} className="flex gap-2">
                          <Check size={14} className="text-steel mt-0.5 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schedule CTA */}
      <section className="py-24 bg-graphite text-cream relative overflow-hidden grain">
        <div className="absolute -top-32 -left-20 w-[400px] h-[400px] rounded-full bg-steel/30 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center relative">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.3em] uppercase text-rose">
              Conversación inicial
            </p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight">
              Hablemos de lo que está pasando dentro de tu empresa.
            </h2>
            <p className="mt-5 text-cream/80 leading-relaxed max-w-xl">
              Una sola llamada para entender el contexto y proponer un camino.
              Sin presentaciones genéricas.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <ContactDialog
              audience="empresa"
              title="Agenda una conversación con CEO Learning"
              description="Cuéntame brevemente qué está pasando en tu empresa. Te respondo personalmente."
              trigger={
                <button
                  data-testid="empresa-cta-schedule"
                  className="inline-flex items-center gap-3 bg-rose text-deep hover:bg-cream rounded-md px-8 py-4 text-base font-medium transition-colors"
                >
                  Agendar conversación
                  <ArrowUpRight size={18} />
                </button>
              }
            />
          </div>
        </div>
      </section>

      {/* Gift / Lead capture */}
      <section className="py-24 bg-pearl">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-rose/40 rounded-md -rotate-2" />
              <img
                src={BOOK_IMAGE}
                alt="Libro de juntas efectivas"
                data-testid="book-image"
                className="relative rounded-md shadow-2xl aspect-[4/5] object-cover w-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.3em] uppercase text-steel inline-flex items-center gap-2">
              <BookOpen size={14} /> Regalo profesional
            </p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl text-deep leading-tight">
	      Libro: <span className="italic">Los Pecados de un Jefe.</span>
            </h2>
            <p className="mt-5 text-ink/75 text-lg leading-relaxed max-w-xl">
	      Muchos problemas de clima laboral, rotación y bajo desempeño tienen su
	      origen en prácticas de liderazgo que suelen pasar desapercibidas. Este
	      libro reúne los errores más comunes que cometen los líderes y ofrece
	      recomendaciones claras para corregirlos antes de que afecten a las
	      personas y a la organización.
            </p>
            <ul className="mt-6 space-y-2 text-ink/75">
              <li className="flex gap-2"><Check size={16} className="text-steel mt-1 shrink-0" /> Identifica conductas que deterioran el liderazgo</li>
              <li className="flex gap-2"><Check size={16} className="text-steel mt-1 shrink-0" /> Mejora la comunicación y el compromiso del equipo</li>
              <li className="flex gap-2"><Check size={16} className="text-steel mt-1 shrink-0" /> Recomendaciones aplicables en cualquier organización</li>
            </ul>

            <div className="mt-10">
              <LeadCaptureDialog
                trigger={
                  <button
                    data-testid="lead-cta-pdf"
                    className="inline-flex items-center gap-3 bg-deep text-cream hover:bg-steel rounded-md px-8 py-4 text-base font-medium transition-colors"
                  >
                    Recibir el PDF gratis
                    <ArrowUpRight size={18} />
                  </button>
                }
              />
              <p className="mt-3 text-xs text-ink/50">
                Te lo envío al correo. Sin spam.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
