import { getImageProps } from "next/image";

const ALT =
  "JobPilot dashboard preview showing 284 jobs found, an 82% average match rate, 35 companies researched, and 28 jobs this week";

export function DashboardPreview() {
  const {
    props: { srcSet: desktopSrcSet, sizes: desktopSizes },
  } = getImageProps({
    alt: ALT,
    src: "/images/dashboard-demo.png",
    width: 4788,
    height: 2416,
    sizes: "(min-width: 1440px) 1376px, calc(100vw - 64px)",
  });

  const {
    props: {
      srcSet: mobileSrcSet,
      sizes: mobileSizes,
      src: mobileSrc,
    },
  } = getImageProps({
    alt: ALT,
    src: "/images/dashboard-stats-mobile.png",
    width: 768,
    height: 1416,
    sizes: "calc(100vw - 64px)",
  });

  return (
    <section className="mx-auto max-w-[1440px] px-8">
      <div className="rounded-2xl overflow-hidden bg-surface border border-border shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
        <div className="relative aspect-[768/1416] md:aspect-[4788/2416]">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={desktopSrcSet}
              sizes={desktopSizes}
            />
            <img
              src={mobileSrc}
              srcSet={mobileSrcSet}
              sizes={mobileSizes}
              alt={ALT}
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
