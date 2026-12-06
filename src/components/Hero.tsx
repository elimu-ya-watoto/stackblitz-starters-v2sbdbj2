import { ArrowRight, Instagram, Play } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/elimu_ya_watoto?jplx=aDRucjV6dGttNXI=';
const RUTSHURU_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Rutshuru%2C%20Democratic%20Republic%20of%20the%20Congo';

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image with ken-burns */}
      <div className="absolute inset-0">
        <img
          src="/WhatsApp_Image_2024-02-15_at_17.56.03.jpeg"
          alt="Niños y niñas de Elimu Ya Watoto delante de su escuela en Rutshuru"
          className="w-full h-full object-cover object-[center_38%] animate-ken-burns"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-ink-900/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-10 pb-20 lg:pb-32 pt-32">
        <div className="max-w-3xl">
          <span className="reveal inline-flex flex-col items-start gap-0.5 px-4 py-2 rounded-full bg-sand-50/15 backdrop-blur-sm border border-sand-50/25 text-sand-50 text-sm font-medium" data-delay="100">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
              Asociación registrada · Nº 627240
            </span>
            <span className="pl-4 text-xs text-sand-100/80">En el Registro de Asociaciones del Ministerio del Interior</span>
          </span>

          <h1
            className="reveal mt-6 font-display text-sand-50 text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tightest text-balance"
            data-delay="200"
          >
            La educación es un{' '}
            <span className="italic text-clay-300">derecho</span>, no un privilegio.
          </h1>

          <p
            className="reveal mt-7 text-lg lg:text-xl text-sand-100/90 leading-relaxed max-w-2xl"
            data-delay="350"
          >
            Apoyamos la educación universal para la infancia en Rutshuru (
            <a
              href={RUTSHURU_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sand-50 underline decoration-clay-300 underline-offset-4 transition-colors hover:text-clay-200"
            >
              Google Maps
            </a>
            ), al este de la República Democrática del Congo, donde más de 100 niños y niñas encuentran una oportunidad para aprender.
          </p>

          <div className="reveal flex flex-col sm:flex-row gap-4 mt-10" data-delay="500">
            <a
              href="https://forms.gle/e8SARUtUeAGt6zy17"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-clay-500 text-white font-semibold text-base shadow-lg hover:bg-clay-600 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Hazte socio/a
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://www.teaming.net/educacionparaelcongo?utm_source=grupo-publicado&utm_medium=email&utm_campaign=group1"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-sand-50/10 backdrop-blur-sm border border-sand-50/30 text-sand-50 font-semibold text-base hover:bg-sand-50/20 transition-all"
            >
              <Play size={16} className="fill-current" />
              Dona desde 1 € al mes
            </a>
            <div className="flex flex-col justify-center rounded-2xl bg-white/95 px-5 py-3 text-ink-800 shadow-lg sm:min-w-[270px]">
              <span className="text-xs font-bold uppercase tracking-widest text-clay-600">Donaciones puntuales</span>
              <span className="mt-1 text-xs font-medium">Beneficiario</span>
              <span className="text-sm font-semibold">Elimu Ya Watoto</span>
              <span className="mt-1 text-xs font-medium">IBAN</span>
              <span className="font-mono text-sm font-semibold tracking-wide">ES22 0081 0513 4100 0195 0206</span>
              <span className="mt-2 text-xs leading-snug text-ink-600">
                Con <span className="font-bold text-forest-700">45 €</span> cubres la escolarización anual de un niño o niña en Rutshuru.
              </span>
            </div>
          </div>
          <div className="reveal mt-8 flex flex-col sm:flex-row gap-4" data-delay="600">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 text-sand-50">
              <span className="font-display text-3xl font-semibold text-yellow-300">33</span>
              <span className="text-sm leading-snug text-sand-100">personas ya se han hecho<br />socias de Elimu Ya Watoto</span>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 text-sand-50 hover:bg-white/20 transition-colors"
            >
              <Instagram size={28} strokeWidth={2} />
              <span className="text-sm leading-snug">
                Síguenos en Instagram
                <span className="block font-semibold">@elimu_ya_watoto</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-sand-50/70">
        <span className="text-xs uppercase tracking-widest">Descubre más</span>
        <span className="w-px h-10 bg-sand-50/40 animate-pulse" />
      </div>
    </section>
  );
}
