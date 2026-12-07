import { getImageProps } from "next/image";

const ALT =
  "Sample JobPilot dashboard preview with example job, match-rate, company research, and weekly activity stats";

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
      <div className="relative rounded-2xl overflow-hidden bg-surface border border-border shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
        <span className="absolute right-3 top-3 z-10 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium leading-4 text-text-secondary shadow-sm">
          Sample data
        </span>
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
