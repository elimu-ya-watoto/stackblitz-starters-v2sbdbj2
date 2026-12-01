import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const STORIES = [
  {
    name: 'La infancia de Rutshuru',
    role: 'Más de 100 niños y niñas apoyados por Elimu Ya Watoto',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=600&q=80',
    quote:
      'La educación es un derecho universal. Elimu Ya Watoto trabaja para que los niños y niñas de Rutshuru puedan ejercerlo, incluso en un contexto marcado por el conflicto.',
  },
  {
    name: 'Una oportunidad para aprender',
    role: 'Educación universal para la infancia',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80',
    quote:
      'Apoyar la educación es abrir una puerta al futuro. Cada niño y cada niña merece contar con esa oportunidad, independientemente de las circunstancias en las que haya nacido.',
  },
  {
    name: 'Rutshuru, Kivu Norte',
    role: 'Este de la República Democrática del Congo',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
    quote:
      'La mayoría de los niños y niñas a los que apoyamos son huérfanos y víctimas del conflicto que asola esta zona desde hace más de 30 años. La educación puede cambiar su horizonte.',
  },
];

export function Stories() {
  const [active, setActive] = useState(0);
  const story = STORIES[active];

  const go = (dir: number) => {
    setActive((prev) => (prev + dir + STORIES.length) % STORIES.length);
  };

  return (
    <section id="historias" className="py-24 lg:py-32 bg-sand-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <span className="reveal text-clay-600 font-semibold uppercase tracking-widest text-sm">
            Historias
          </span>
          <h2 className="reveal mt-4 font-display text-4xl lg:text-5xl font-semibold text-ink-800 leading-[1.1] tracking-tight text-balance" data-delay="100">
            La educación puede cambiar un futuro.
          </h2>
        </div>

        <div className="reveal grid lg:grid-cols-12 gap-8 lg:gap-12 items-center" data-delay="200">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
              <img
                key={active}
                src={story.image}
                alt={story.name}
                className="w-full h-full object-cover animate-fade-in"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 to-transparent" />
            </div>
          </div>

          {/* Quote */}
          <div className="lg:col-span-7">
            <Quote size={48} className="text-clay-300" />
            <blockquote className="mt-5 font-display text-2xl lg:text-3xl text-ink-800 leading-[1.3] tracking-tight text-balance">
              «{story.quote}»
            </blockquote>
            <div className="mt-8">
              <p className="font-semibold text-ink-800 text-lg">{story.name}</p>
              <p className="text-ink-500 mt-0.5">{story.role}</p>
            </div>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                className="w-11 h-11 rounded-full border border-ink-200 text-ink-600 flex items-center justify-center hover:bg-ink-800 hover:text-sand-50 hover:border-ink-800 transition-all"
                aria-label="Historia anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-11 h-11 rounded-full border border-ink-200 text-ink-600 flex items-center justify-center hover:bg-ink-800 hover:text-sand-50 hover:border-ink-800 transition-all"
                aria-label="Historia siguiente"
              >
                <ChevronRight size={20} />
              </button>
              <div className="flex gap-2 ml-2">
                {STORIES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === active ? 'w-8 bg-clay-500' : 'w-2 bg-ink-300'
                    }`}
                    aria-label={`Ir a la historia ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
