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

            <div className="reveal mt-10 flex flex-wrap gap-3" data-delay="300">
              {['Educación universal', 'Apoyo a la infancia', 'Rutshuru', 'Derechos de la niñez', 'Acción solidaria'].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-forest-50 text-forest-700 text-sm font-medium border border-forest-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — image collage */}
          <div className="lg:col-span-5 relative">
            <div className="reveal relative" data-delay="200">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1503676262388-6295db687b45?auto=format&fit=crop&w=900&q=80"
                  alt="Niños y niñas en una actividad educativa"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 lg:w-52 lg:h-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-sand-50 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=80"
                  alt="Libros y materiales educativos"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative caption */}
              <div className="absolute -top-6 -right-4 lg:-right-8 bg-clay-500 text-sand-50 rounded-2xl px-5 py-4 shadow-lg max-w-[200px]">
                <p className="font-display text-3xl font-semibold leading-none">100+</p>
                <p className="text-sm mt-1 text-sand-100">niños y niñas apoyados actualmente</p>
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
