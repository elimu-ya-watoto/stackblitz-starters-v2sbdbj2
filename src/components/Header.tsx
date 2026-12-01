import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#mision', label: 'Quiénes somos' },
  { href: '#impacto', label: 'Impacto' },
  { href: '#historias', label: 'Historias' },
  { href: '#apoya', label: 'Apóyanos' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-sand-200 shadow-sm"
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <a href="#inicio" className="flex items-center gap-3 group">
            <img
              src="/Elimu-Ya-Watoto-sobreblanco.png"
              alt="Elimu Ya Watoto"
              className="h-14 w-14 object-contain"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-ink-800">
              Elimu Ya Watoto
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-ink-600 hover:text-forest-700 hover:bg-forest-50 transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://forms.gle/e8SARUtUeAGt6zy17"
              target="_blank"
              rel="noreferrer"
              className="ml-3 inline-flex items-center px-5 py-2.5 rounded-full bg-clay-500 text-white text-sm font-semibold shadow-sm hover:bg-clay-600 transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              Hazte socio/a
            </a>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg text-ink-700 hover:bg-sand-100 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 bg-sand-50 border-b border-sand-200 ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-ink-700 font-medium hover:bg-sand-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://forms.gle/e8SARUtUeAGt6zy17"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-clay-500 text-white font-semibold shadow-sm"
          >
            Hazte socio/a
          </a>
        </div>
      </div>
    </header>
  );
}
