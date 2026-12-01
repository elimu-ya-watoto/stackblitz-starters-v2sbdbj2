import { Mail, Facebook, Instagram, Youtube } from 'lucide-react';

const LINKS = {
  Asociación: ['Quiénes somos', 'Nuestro trabajo', 'Transparencia', 'Registro legal'],
  Participa: ['Hazte socio/a', 'Colabora', 'Voluntariado', 'Contacto'],
  Información: ['Educación universal', 'Rutshuru', 'Derechos de la infancia', 'Noticias'],
};

export function Footer() {
  return (
    <footer id="contacto" className="bg-ink-900 text-sand-200/70 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-ink-700">
          <div className="lg:col-span-5">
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

            <div className="flex gap-3 mt-6">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/elimu_ya_watoto?jplx=aDRucjV6dGttNXI=', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="w-9 h-9 rounded-full bg-ink-700 hover:bg-yellow-400 text-sand-100 hover:text-ink-900 flex items-center justify-center transition-colors"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            {Object.entries(LINKS).map(([heading, items]) => (
              <div key={heading}>
                <h4 className="text-sand-50 font-semibold text-sm uppercase tracking-widest mb-4">{heading}</h4>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm hover:text-sand-50 transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
