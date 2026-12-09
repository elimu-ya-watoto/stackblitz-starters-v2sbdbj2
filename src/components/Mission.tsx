import { BookOpen, Heart, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Educación universal',
    text: 'Defendemos el acceso a la educación como un derecho fundamental para todos los niños y niñas.'
  },
  {
    icon: Heart,
    title: 'Cuidado y oportunidades',
    text: 'Apoyamos especialmente a niños y niñas huérfanos, víctimas del conflicto que afecta a la zona desde hace más de 30 años.'
  },
  {
    icon: ShieldCheck,
    title: 'Compromiso duradero',
    text: 'Trabajamos para que cada niño y niña pueda crecer, aprender y construir su propio futuro con dignidad.'
  },
];

export function Mission() {
  return (
    <section id="mision" className="relative py-24 lg:py-32 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left — narrative */}
          <div className="lg:col-span-7">
            <span className="reveal text-clay-600 font-semibold uppercase tracking-widest text-sm">
              Quiénes somos
            </span>
            <h2 className="reveal mt-4 font-display text-4xl lg:text-5xl font-semibold text-ink-800 leading-[1.1] tracking-tight text-balance" data-delay="100">
              ELIMU YA WATOTO – Educación para los niños y niñas
            </h2>
            <div className="reveal mt-8 space-y-5 text-lg text-ink-600 leading-relaxed" data-delay="200">
              <p>
                <strong className="font-semibold text-ink-800">Elimu Ya Watoto</strong>, que significa «Educación para los niños» en swahili, es una asociación sin ánimo de lucro comprometida con el derecho a una educación universal y con ofrecer oportunidades de futuro a niños y niñas en situación de vulnerabilidad.
              </p>
              <p>
                La iniciativa nació en 2018, a raíz de un conflicto que dejó a varios niños huérfanos y sin posibilidad de continuar sus estudios, al no poder sus familias asumir los gastos escolares. Ante esta realidad, decidimos poner en marcha un proyecto para garantizar que estos niños pudieran seguir aprendiendo y construyendo su futuro.
              </p>
              <p>
                Desde entonces, cada año hemos incorporado nuevos niños y niñas al programa, cubriendo los gastos necesarios para su escolarización, incluidos las matrículas, la ropa y el material escolar.
              </p>
              <p>
                Actualmente, Elimu Ya Watoto apoya a más de 100 niños y niñas en la región de Rutshuru, al este de la República Democrática del Congo. La mayoría son huérfanos y víctimas de un conflicto que lleva más de 30 años asolando esta región.
              </p>
              <p>
                Creemos que la educación es una herramienta fundamental para romper el ciclo de la pobreza, recuperar la esperanza y construir un futuro mejor. Por eso, trabajamos para que ningún niño o niña vea limitado su futuro por no poder acceder a la escuela.
              </p>
            </div>

            <div className="reveal mt-12" data-delay="300">
              <span className="text-clay-600 font-semibold uppercase tracking-widest text-sm">
                Equipo Humano
              </span>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <article className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
                  <div className="aspect-[4/5] overflow-hidden rounded-t-2xl bg-sand-100">
                    <img
                      src="/Fede.png"
                      alt="Federico Navarro"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-ink-800">Federico Navarro</h3>
                    <p className="mt-1 text-sm font-medium text-clay-600">Secretario</p>
                  </div>
                </article>

                <article className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
                  <div className="aspect-[4/5] overflow-hidden rounded-t-2xl bg-sand-100">
                    <img
                      src="/descargar.jpg"
                      alt="David Sáez y Papias Segihobe"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-ink-800">David Sáez</h3>
                    <p className="mt-1 text-sm font-medium text-clay-600">Presidente</p>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink-800">Papias Segihobe</h3>
                    <p className="mt-1 text-sm font-medium text-clay-600">Representante en Rutshuru</p>
                  </div>
                </article>

                <article className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
                  <div className="aspect-[4/5] overflow-hidden rounded-t-2xl bg-sand-100">
                    <img
                      src="/Javi.png"
                      alt="Javier Blázquez"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-ink-800">Javier Blázquez</h3>
                    <p className="mt-1 text-sm font-medium text-clay-600">Tesorero</p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Right — featured story image */}
          <div className="lg:col-span-5 relative lg:pt-6">
            <div className="reveal relative" data-delay="200">
              <div className="relative aspect-square overflow-hidden rounded-3xl border-8 border-white bg-ink-100 shadow-2xl">
                <img
                  src="/WhatsApp_Image_2026-09-17_at_13.57.13_(1).jpeg"
                  alt="Entrega de material para el curso escolar 2026/2027"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="max-w-xs font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    Entrega de material
                  </p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-sand-100">
                    Curso escolar 2026/2027
                  </p>
                </div>
              </div>
            </div>

            <div className="reveal relative mt-10" data-delay="300">
              <div className="relative aspect-square overflow-hidden rounded-3xl border-8 border-white bg-ink-100 shadow-2xl">
                <img
                  src="/WhatsApp_Image_2024-02-15_at_19.27.30.jpeg"
                  alt="Cartel local informativo de Elimu Ya Watoto para el curso 2023/2024"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="max-w-sm font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    Cartel local informativo de la organización
                  </p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-sand-100">
                    Curso escolar 2023/2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-24">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="reveal rounded-2xl bg-white p-8 border border-sand-200 hover:border-forest-200 hover:shadow-lg transition-all group"
              data-delay={i * 120}
            >
              <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center group-hover:bg-forest-600 group-hover:text-sand-50 transition-colors">
                <p.icon size={22} strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink-800">{p.title}</h3>
              <p className="mt-3 text-ink-600 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
