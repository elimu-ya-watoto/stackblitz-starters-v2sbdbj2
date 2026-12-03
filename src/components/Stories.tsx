const GALLERY_ITEMS = [
  {
    image: '/WhatsApp_Image_2026-09-17_at_13.57.13_(1)_(1).jpeg',
    alt: 'Entrega de material escolar a un alumno',
    title: 'Entrega de material escolar',
  },
  {
    image: '/WhatsApp_Image_2026-09-17_at_13.57.42_(1).jpeg',
    alt: 'Cuadernos y material escolar preparados para la entrega',
    title: 'Material preparado para el alumnado',
  },
  {
    image: '/WhatsApp_Image_2026-09-17_at_13.57.34_(1).jpeg',
    alt: 'Entrega de cuadernos y material escolar en la escuela',
    title: 'Apoyo para seguir aprendiendo',
  },
  {
    image: '/WhatsApp_Image_2026-09-17_at_13.57.26_(1).jpeg',
    alt: 'Niños y niñas reciben calzado y material escolar',
    title: 'Calzado y material para el curso',
  },
  {
    image: '/WhatsApp_Image_2026-09-17_at_13.57.11_(1).jpeg',
    alt: 'Alumnado de la escuela con sus materiales',
    title: 'Una comunidad preparada para el curso',
  },
];

export function Stories() {
  return (
    <section id="historias" className="bg-sand-100 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <span className="reveal text-sm font-semibold uppercase tracking-widest text-clay-600">
            Galería
          </span>
          <h2
            className="reveal mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-800 text-balance lg:text-5xl"
            data-delay="100"
          >
            Curso escolar 2026/2027
          </h2>
          <p className="reveal mt-6 text-lg leading-relaxed text-ink-600" data-delay="200">
            Imágenes de la entrega de material escolar y del acompañamiento a los niños y niñas de Rutshuru.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {GALLERY_ITEMS.map((item, index) => (
            <figure
              key={item.image}
              className={`reveal group relative overflow-hidden rounded-3xl bg-ink-100 shadow-lg ${
                index === 0 ? 'md:col-span-2 lg:col-span-3' : index === 1 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
              data-delay={index * 80}
            >
              <div className={index === 0 ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/5 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-lg font-semibold leading-tight text-white sm:p-7">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
