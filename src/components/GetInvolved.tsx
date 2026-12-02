import { ArrowRight, GraduationCap, Instagram, Mail, UserPlus } from 'lucide-react';

const TEAMING_URL = 'https://www.teaming.net/educacionparaelcongo?utm_source=grupo-publicado&utm_medium=email&utm_campaign=group1';
const MEMBERSHIP_URL = 'https://forms.gle/e8SARUtUeAGt6zy17';
const INSTAGRAM_URL = 'https://www.instagram.com/elimu_ya_watoto?jplx=aDRucjV6dGttNXI=';

export function GetInvolved() {
  return (
    <section id="apoya" className="py-24 lg:py-32 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <span className="reveal text-clay-600 font-semibold uppercase tracking-widest text-sm">
            Apóyanos
          </span>
          <h2 className="reveal mt-4 font-display text-4xl lg:text-5xl font-semibold text-ink-800 leading-[1.1] tracking-tight text-balance" data-delay="100">
            Tu apoyo abre una puerta al futuro.
          </h2>
          <p className="reveal mt-6 text-lg text-ink-600 leading-relaxed" data-delay="200">
            Hay distintas formas de acompañar a Elimu Ya Watoto y hacer posible que los niños y niñas de Rutshuru puedan ejercer su derecho a la educación.
          </p>
        </div>

        <div className="reveal mb-6 rounded-3xl bg-forest-700 p-8 lg:p-10 text-sand-50 shadow-lg relative overflow-hidden" data-delay="240">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-forest-600/40 blur-3xl" />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="w-16 h-16 shrink-0 rounded-2xl bg-forest-600 text-sand-50 flex items-center justify-center">
              <GraduationCap size={32} strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-forest-200">Un gesto, todo un curso</p>
              <p className="mt-2 text-lg leading-relaxed text-sand-100">
                Con <span className="font-display text-2xl font-semibold text-yellow-300">45 €</span> cubres la escolarización anual de un niño o niña en Rutshuru.
              </p>
            </div>
          </div>
        </div>

        <div id="donar" className="reveal mb-6 rounded-3xl bg-yellow-400 p-8 lg:p-10 text-ink-900 shadow-lg" data-delay="300">
          <p className="text-sm font-bold uppercase tracking-widest text-ink-700">Donación desde 1 € al mes</p>
          <h3 className="mt-3 font-display text-3xl font-semibold">Educación para el Congo · Grupo Teaming</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-700">También puedes colaborar mediante nuestro grupo de Teaming.</p>
          <a
            href={TEAMING_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
          >
            Unirme al grupo de Teaming
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="reveal mb-10 rounded-3xl border border-sand-200 bg-white p-8 lg:p-10 shadow-sm" data-delay="360">
          <p className="text-sm font-bold uppercase tracking-widest text-clay-600">Donaciones puntuales</p>
          <div className="mt-4 flex items-start gap-4 rounded-2xl bg-forest-700/5 p-4 sm:p-5">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-forest-700 text-sand-50 flex items-center justify-center">
              <GraduationCap size={20} strokeWidth={2} />
            </div>
            <p className="text-base leading-relaxed text-ink-700">
              Con <span className="font-display text-xl font-semibold text-forest-700">45 €</span> cubres la escolarización anual de un niño o niña en Rutshuru.
            </p>
          </div>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 sm:items-end">
            <div>
              <p className="text-sm font-semibold text-ink-500">Beneficiario</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink-800">Elimu Ya Watoto</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-500">Nº Cuenta (IBAN)</p>
              <p className="mt-1 font-mono text-base font-semibold tracking-wide text-ink-800">ES22 0081 0513 4100 0195 0206</p>
            </div>
          </div>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="reveal mb-10 group flex items-center justify-between gap-6 rounded-3xl border border-sand-200 bg-white p-8 lg:p-10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
          data-delay="380"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-sand-100 text-ink-700 flex items-center justify-center group-hover:bg-ink-800 group-hover:text-white transition-colors">
              <Instagram size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-clay-600">Síguenos en Instagram</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink-800">@elimu_ya_watoto</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-ink-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-ink-700">
            Ver perfil
            <ArrowRight size={16} />
          </span>
        </a>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <div className="reveal group rounded-3xl bg-white border border-sand-200 p-8 hover:shadow-xl hover:-translate-y-1 transition-all" data-delay="420">
            <div className="w-14 h-14 rounded-2xl bg-clay-50 text-clay-700 flex items-center justify-center group-hover:bg-clay-500 group-hover:text-white transition-colors">
              <UserPlus size={24} strokeWidth={2} />
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink-800">Hazte socio/a</h3>
            <p className="mt-3 text-ink-600 leading-relaxed">Únete a las 33 personas que ya apoyan de forma activa la educación para la infancia.</p>
            <a
              href={MEMBERSHIP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-clay-600"
            >
              Quiero hacerme socio/a
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="reveal group rounded-3xl bg-white border border-sand-200 p-8 hover:shadow-xl hover:-translate-y-1 transition-all" data-delay="540">
            <div className="w-14 h-14 rounded-2xl bg-sand-100 text-ink-700 flex items-center justify-center group-hover:bg-ink-800 group-hover:text-white transition-colors">
              <Instagram size={24} strokeWidth={2} />
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink-800">Síguenos en Instagram</h3>
            <p className="mt-3 text-ink-600 leading-relaxed">Conoce nuestras novedades y acompaña de cerca el trabajo de Elimu Ya Watoto.</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
            >
              @elimu_ya_watoto
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="reveal group rounded-3xl bg-white border border-sand-200 p-8 hover:shadow-xl hover:-translate-y-1 transition-all" data-delay="660">
            <div className="w-14 h-14 rounded-2xl bg-ocean-50 text-ocean-700 flex items-center justify-center group-hover:bg-ocean-600 group-hover:text-white transition-colors">
              <Mail size={24} strokeWidth={2} />
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink-800">Contacta con nosotros</h3>
            <p className="mt-3 text-ink-600 leading-relaxed">¿Tienes alguna pregunta o quieres colaborar de otra manera? Escríbenos.</p>
            <a
              href="mailto:elimuyawatoto@gmail.com"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ocean-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ocean-700"
            >
              Enviar un email
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
