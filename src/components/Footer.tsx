import { Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contacto" className="bg-ink-900 text-sand-200/70 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="pb-14 border-b border-ink-700">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <img src="/Elimu-Ya-Watoto-sobreblanco.png" alt="Elimu Ya Watoto" className="h-16 w-16 object-contain" />
              <div>
                <p className="font-display text-xl font-semibold text-sand-50">Elimu Ya Watoto</p>
                <p className="text-xs uppercase tracking-widest text-sand-300/60">Educación para los niños</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed">
              Asociación sin ánimo de lucro que apoya la educación universal para la infancia,
              especialmente en la zona de Rutshuru, al este de la República Democrática del Congo.
            </p>
            <a href="mailto:elimuyawatoto@gmail.com" className="mt-5 flex items-center gap-3 text-sm hover:text-sand-50 transition-colors">
              <Mail size={16} className="text-yellow-400" /> elimuyawatoto@gmail.com
            </a>

            <a
              href="https://www.instagram.com/elimu_ya_watoto?jplx=aDRucjV6dGttNXI="
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-700 text-sand-100 transition-colors hover:bg-yellow-400 hover:text-ink-900"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between gap-4 text-sm text-sand-300/50">
          <p>© 2026 Elimu Ya Watoto · Asociación sin ánimo de lucro</p>
          <p>Registro Nacional de Asociaciones · Sección 1ª · Nº 627240</p>
        </div>
      </div>
    </footer>
  );
}
