import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Video, MapPin, ArrowLeft, Check } from "lucide-react";
import ContactDialog from "@/components/ContactDialog";

const THERAPY_IMAGE =
  "https://images.unsplash.com/photo-1637245048732-adf1a547835e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwxfHx0aGVyYXB5JTIwc2Vzc2lvbnxlbnwwfHx8fDE3NzgzNTc4MTF8MA&ixlib=rb-4.1.0&q=85";

const FOR_WHOM = [
  "Ansiedad persistente o crisis",
  "Estrés que ya no cede",
  "Depresión, vacío o falta de sentido",
  "Agotamiento (burnout) personal o laboral",
  "Momentos de quiebre o decisión vital",
];

const STEPS = [
  {
    n: "01",
    t: "Escribes",
    d: "Me dejas tus datos por el formulario o por correo. Te respondo personalmente.",
  },
  {
    n: "02",
    t: "Conversación inicial",
    d: "Una primera llamada breve para entender qué buscas y ver si tiene sentido trabajar juntos.",
  },
  {
    n: "03",
    t: "Empezamos",
    d: "Definimos modalidad — online o presencial — y agendamos las primeras sesiones.",
  },
];

export default function Persona() {
  useEffect(() => {
    document.title = "Salud emocional | Dante Leija";
  }, []);

  return (
    <main data-testid="persona-page" className="bg-pearl">
      {/* Header strip */}
      <section className="bg-deep text-cream pt-32 pb-20 relative overflow-hidden grain">
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-rose/10 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 lg:px-10 relative">
          <Link
            to="/"
            data-testid="back-home"
            className="inline-flex items-center gap-2 text-rose/80 hover:text-rose text-sm tracking-wide mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
          <p className="text-xs tracking-[0.3em] uppercase text-rose">Para personas</p>
          <h1 className="mt-4 font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Terapia para quien <span className="italic text-rose">ya cargó</span> demasiado tiempo solo.
          </h1>
          <p className="mt-6 text-lg text-cream/80 max-w-2xl leading-relaxed">
            Un espacio confidencial, profesional y sin prisa para entender qué
            te está pasando y, sobre todo, para encontrar una salida real.
          </p>
        </div>
      </section>

      {/* For whom */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 border border-rose rounded-md pointer-events-none" />
              <img
                src={THERAPY_IMAGE}
                alt="Espacio de terapia"
                data-testid="persona-image"
                className="relative rounded-md aspect-[4/5] object-cover w-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.3em] uppercase text-steel">¿Para quién es?</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-deep leading-tight">
              Personas con ansiedad, estrés, depresión, crisis o agotamiento.
            </h2>
            <ul className="mt-8 space-y-4">
              {FOR_WHOM.map((item) => (
                <li key={item} className="flex items-start gap-4 text-ink/85">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-rose shrink-0" />
                  <span className="text-base md:text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modalidades */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-[0.3em] uppercase text-steel">Modalidades</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-deep leading-tight max-w-3xl">
            En línea o presencial. Tú eliges según lo que tu vida permita hoy.
          </h2>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <article
              data-testid="modality-online"
              className="bg-white border border-silver/60 rounded-md p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-steel/10 text-steel flex items-center justify-center">
                  <Video size={18} />
                </span>
                <span className="text-xs tracking-[0.25em] uppercase text-steel">Modalidad 01</span>
              </div>
              <h3 className="mt-5 font-display text-2xl text-deep">En línea</h3>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Por videollamada. Ideal si viajas, tienes una agenda compleja
                o vives fuera de la ciudad.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink/70">
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Conexión segura y privada</li>
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Horarios flexibles</li>
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Para México y desde el extranjero</li>
              </ul>
            </article>

            <article
              data-testid="modality-presencial"
              className="bg-white border border-silver/60 rounded-md p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-rose/40 text-deep flex items-center justify-center">
                  <MapPin size={18} />
                </span>
                <span className="text-xs tracking-[0.25em] uppercase text-steel">Modalidad 02</span>
              </div>
              <h3 className="mt-5 font-display text-2xl text-deep">Presencial</h3>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Consultorio en Monterrey, N.L. Un espacio neutro, tranquilo,
                solo para ti.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink/70">
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Ambiente cuidado y confidencial</li>
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Ubicación accesible en Monterrey</li>
                <li className="flex gap-2"><Check size={16} className="text-steel shrink-0 mt-0.5" /> Continuidad personalizada</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Cómo iniciar */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <p className="text-xs tracking-[0.3em] uppercase text-steel">Cómo iniciar</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-deep leading-tight max-w-3xl">
            Tres pasos sencillos para que des el primero.
          </h2>

          <ol className="mt-12 grid md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="bg-white border border-silver/60 rounded-md p-8 relative"
              >
                <span className="font-display text-5xl text-rose">{s.n}</span>
                <h3 className="mt-4 font-display text-xl text-deep">{s.t}</h3>
                <p className="mt-3 text-ink/70 leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-deep text-cream relative grain overflow-hidden">
        <div className="absolute -bottom-40 -right-20 w-[420px] h-[420px] rounded-full bg-rose/15 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center relative">
          <h2 className="font-display text-3xl md:text-5xl leading-tight">
            Si llegaste hasta aquí, probablemente ya es momento.
          </h2>
          <p className="mt-6 text-cream/75 text-lg max-w-xl mx-auto">
            Empezamos con una conversación inicial sin compromiso. Tú decides
            si seguimos o no.
          </p>
          <div className="mt-10">
            <ContactDialog
              audience="persona"
              showModality
              title="Agenda una conversación inicial"
              description="Cuéntame brevemente qué te trae aquí. Te responderé personalmente en menos de 48 horas."
              trigger={
                <button
                  data-testid="persona-cta-schedule"
                  className="inline-flex items-center gap-3 bg-rose text-deep hover:bg-cream rounded-md px-8 py-4 text-base font-medium transition-colors"
                >
                  Agendar una conversación
                </button>
              }
            />
          </div>
        </div>
      </section>
    </main>
  );
}
