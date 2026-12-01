import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: 100, suffix: '+', label: 'Niños y niñas apoyados', sub: 'en la zona de Rutshuru' },
  { value: 1, suffix: '', label: 'Derecho que defendemos', sub: 'la educación para todos' },
  { value: 30, suffix: '+', label: 'Años de conflicto', sub: 'que afecta a la región' },
  { value: 627240, suffix: '', label: 'Número de registro', sub: 'Registro Nacional de Asociaciones' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const start = performance.now();
          const duration = 1600;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(eased * value));
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString('es')}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section id="impacto" className="py-24 lg:py-32 bg-forest-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-[0.05]" />
      {/* Decorative shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-forest-600/40 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-forest-800/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="reveal text-forest-200 font-semibold uppercase tracking-widest text-sm">
            Nuestro impacto
          </span>
          <h2 className="reveal mt-4 font-display text-4xl lg:text-5xl font-semibold text-sand-50 leading-[1.1] tracking-tight text-balance" data-delay="100">
            Cada cifra representa una infancia que merece aprender.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-14">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="reveal border-l-2 border-forest-400/40 pl-5"
              data-delay={i * 120}
            >
              <p className="font-display text-5xl lg:text-6xl font-semibold text-sand-50 tracking-tight">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-sand-100 font-medium leading-snug">{s.label}</p>
              <p className="mt-1 text-sm text-forest-200/80">{s.sub}</p>
            </div>
          ))}
        </div>

        <p className="reveal mt-14 text-forest-200/80 max-w-3xl leading-relaxed italic" data-delay="300">
          «La educación como derecho» es nuestro compromiso con la infancia de Rutshuru.
        </p>
      </div>
    </section>
  );
}
