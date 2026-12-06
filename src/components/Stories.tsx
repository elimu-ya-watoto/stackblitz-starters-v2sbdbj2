import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type GalleryItem = {
  image: string;
  alt: string;
  title: string;
};

type PhotoCarouselProps = {
  eyebrow: string;
  heading: string;
  description?: string;
  items: GalleryItem[];
};

const SCHOOL_GALLERY: GalleryItem[] = [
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

const SCHOOL_2023_GALLERY: GalleryItem[] = [
  {
    image: '/WhatsApp_Image_2024-02-15_at_17.56.03 copy.jpeg',
    alt: 'Grupo de alumnos y alumnas de Rutshuru delante de su escuela',
    title: 'Alumnado de Rutshuru',
  },
  {
    image: '/WhatsApp_Image_2024-02-15_at_19.27.30 copy.jpeg',
    alt: 'Cartel de Elimu Ya Watoto sobre el curso escolar 2023/2024',
    title: 'Proyecto educativo 2023/2024',
  },
  {
    image: '/WhatsApp_Image_2024-02-15_at_17.56.04_(2).jpeg',
    alt: 'Niños y niñas reciben calzado escolar',
    title: 'Calzado escolar para la infancia',
  },
  {
    image: '/WhatsApp_Image_2024-02-15_at_17.56.05_(1)_(1).jpeg',
    alt: 'Alumnado de Rutshuru con material escolar',
    title: 'Material escolar para aprender',
  },
];

const MARATHON_GALLERY: GalleryItem[] = [
  {
    image: '/20240428_092925.jpg',
    alt: 'Equipo de Elimu Ya Watoto en el Maratón de Madrid 2024',
    title: 'Marathon Madrid 2024',
  },
  {
    image: '/20230423_085540.jpg',
    alt: 'Corredores de Elimu Ya Watoto en el Maratón de Madrid 2023',
    title: 'Marathon Madrid 2023',
  },
  {
    image: '/20230423_092625.jpg',
    alt: 'Equipo de Elimu Ya Watoto durante el Maratón de Madrid 2023',
    title: 'Marathon Madrid 2023',
  },
  {
    image: '/IMG_20220424_090641.jpg',
    alt: 'Equipo de Elimu Ya Watoto en el Maratón de Madrid 2022',
    title: 'Marathon Madrid 2022',
  },
  {
    image: '/IMG_20220424_091312.jpg',
    alt: 'Corredores de Elimu Ya Watoto durante el Maratón de Madrid 2022',
    title: 'Marathon Madrid 2022',
  },
];

function PhotoCarousel({ eyebrow, heading, description, items }: PhotoCarouselProps) {
  const [active, setActive] = useState(0);
  const item = items[active];

  const goToPrevious = () => {
    setActive((current) => (current - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setActive((current) => (current + 1) % items.length);
  };

  return (
    <div>
      <div className="mb-14 max-w-2xl">
        <span className="reveal text-sm font-semibold uppercase tracking-widest text-clay-600">
          {eyebrow}
        </span>
        <h2
          className="reveal mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-800 text-balance lg:text-5xl"
          data-delay="100"
        >
          {heading}
        </h2>
        {description && (
          <p className="reveal mt-6 text-lg leading-relaxed text-ink-600" data-delay="200">
            {description}
          </p>
        )}
      </div>

      <div className="reveal" data-delay="300">
        <div className="group relative overflow-hidden rounded-[2rem] bg-ink-900 shadow-2xl">
          <div className="aspect-[4/3] lg:aspect-[16/9]">
            <img
              key={active}
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] animate-fade-in"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sand-200">
              Imagen {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
            <h3 className="mt-2 max-w-xl font-display text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl">
              {item.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2" aria-label={`Seleccionar fotografía de ${heading}`}>
            {items.map((galleryItem, index) => (
              <button
                key={`${galleryItem.image}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Ver ${galleryItem.title}`}
                aria-current={index === active}
                className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500 focus-visible:ring-offset-2 ${
                  index === active ? 'w-10 bg-clay-500' : 'w-2 bg-ink-300 hover:bg-ink-500'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Fotografía anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-all hover:border-ink-800 hover:bg-ink-800 hover:text-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500 focus-visible:ring-offset-2"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Siguiente fotografía"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-all hover:border-ink-800 hover:bg-ink-800 hover:text-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500 focus-visible:ring-offset-2"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Stories() {
  return (
    <section id="historias" className="bg-sand-100 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <PhotoCarousel
          eyebrow="Galería"
          heading="Curso escolar 2026/2027"
          description="Imágenes de la entrega de material escolar y del acompañamiento a los niños y niñas de Rutshuru."
          items={SCHOOL_GALLERY}
        />

        <div className="mt-24 border-t border-sand-200 pt-24 lg:mt-32 lg:pt-32">
          <PhotoCarousel
            eyebrow="Galería"
            heading="Curso escolar 2023/2024"
            items={SCHOOL_2023_GALLERY}
          />
        </div>

        <div className="mt-24 border-t border-sand-200 pt-24 lg:mt-32 lg:pt-32">
          <PhotoCarousel
            eyebrow="Iniciativa"
            heading="Kilómetros por la educación"
            items={MARATHON_GALLERY}
          />
        </div>
      </div>
    </section>
  );
}
