import { Fragment } from 'react';
import PopUpEventCard from '../../components/gallery/PopUpEventCard';
import LoadErrorMessage from '../../components/ui/LoadErrorMessage';
import { siteConfig } from '../../data/siteConfig';
import { useGalleryImages, usePopUpEvents } from '../../hooks/useCatalog';

const INSTAGRAM_LINK = { href: siteConfig.instagramUrl, target: '_blank', rel: 'noopener noreferrer' };

function InstagramTile() {
  return (
    <a
      {...INSTAGRAM_LINK}
      className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-300 hover:bg-brand-400 transition-colors flex flex-col items-center justify-center text-white p-4 text-center"
    >
      <i className="fa-brands fa-instagram text-2xl mb-1" aria-hidden="true" />
      <span className="text-xs font-semibold [overflow-wrap:anywhere]">
        {/* Allow line breaks after underscores, so a long handle wraps between words. */}
        {siteConfig.instagramHandle.split('_').map((part, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <>
                _<wbr />
              </>
            )}
            {part}
          </Fragment>
        ))}
      </span>
      <span className="text-[10px] text-brand-100 mt-0.5">Follow on Instagram</span>
    </a>
  );
}

export default function GallerySection() {
  const { data: events, status: eventsStatus } = usePopUpEvents();
  const { data: images, status: imagesStatus } = useGalleryImages();

  return (
    <section id="gallery" className="py-20 bg-brand-50">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="eyebrow">Find Us In Person</span>
              <h2 className="font-serif text-3xl font-normal text-brand-900 mt-1">Pop-Up Event Calendar</h2>
            </div>

            <LoadErrorMessage status={eventsStatus}>
              We couldn&apos;t load upcoming pop-ups right now. Please check back soon.
            </LoadErrorMessage>

            <ul className="space-y-4" aria-busy={eventsStatus === 'loading'}>
              {events.map((event) => (
                <PopUpEventCard key={event.id} event={event} />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <span className="eyebrow mb-2">#YokieScentStudio</span>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-6">
              <h2 className="font-serif text-3xl font-normal text-brand-900">Workshop Moments</h2>
              <a
                {...INSTAGRAM_LINK}
                className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900"
              >
                <i className="fa-brands fa-instagram text-base" aria-hidden="true" />
                See more on Instagram
              </a>
            </div>

            <LoadErrorMessage status={imagesStatus}>
              We couldn&apos;t load the gallery right now.
            </LoadErrorMessage>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map((image) => (
                <a
                  key={image.id}
                  {...INSTAGRAM_LINK}
                  href={image.postUrl ?? INSTAGRAM_LINK.href}
                  aria-label={`${image.imageAlt} (${image.postUrl ? 'view the post' : 'more'} on Instagram)`}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-brand-200"
                >
                  <img
                    src={image.imageUrl}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {image.postUrl && (
                    <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-brand-800 flex items-center justify-center shadow-sm">
                      <i className="fa-brands fa-instagram text-sm" aria-hidden="true" />
                    </span>
                  )}
                </a>
              ))}
              <InstagramTile />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
