import Image from "next/image";
import Link from "next/link";
import type { HomeWhatsNew } from "@/types/home";
import type { WhatsNewItem } from "@/types/whats-new";

type HomeWhatsNewProps = {
  config: HomeWhatsNew;
  story: WhatsNewItem;
  status: string;
};

export function HomeWhatsNew({ config, story, status }: HomeWhatsNewProps) {
  const cover = story.homeImage?.image ?? story.image;
  const storyHref = story.externalUrl ?? `/whats-new/${story.slug}`;
  const externalLinkProps = story.externalUrl
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section id="whats-new" className="relative top-8 scroll-mt-20 bg-black sm:top-12 lg:top-20 px-4 text-neutral-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[78rem] border-y border-amber-400/75 py-9 sm:py-10 lg:py-12">
        <div className="grid items-center gap-7 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[130px_300px_minmax(0,1fr)_auto] lg:gap-10">
          <p className="self-start text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-400/90 sm:col-span-2 lg:col-span-1 lg:pt-1">
            {config.eyebrow}
          </p>

          {cover && <Link
            href={storyHref} {...externalLinkProps}
            aria-label={story.title}
            className="group relative block aspect-[3/2] w-full overflow-hidden bg-neutral-900 sm:aspect-[3/2]"
          >
            <Image
              src={cover}
              alt={story.homeImage?.alt ?? story.imageAlt ?? ""}
              fill
              sizes="(max-width: 639px) calc(100vw - 32px), (min-width: 1024px) 300px, 240px"
              className="object-contain transition-opacity duration-300 group-hover:opacity-85"
            />
          </Link>}

          <div className={cover ? "min-w-0" : "min-w-0 sm:col-span-2"}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400 sm:text-[11px]">
              <span className="text-amber-400/90">{status}</span> <span aria-hidden="true">&middot;</span> {story.date} <span aria-hidden="true">&middot;</span> {story.category}
              {story.source ? <> <span aria-hidden="true">&middot;</span> {story.source}</> : null}
            </p>
            <h2 className="mt-3 text-[22px] font-semibold leading-tight tracking-tight sm:text-[26px] xl:text-[28px]">
              <Link href={storyHref} {...externalLinkProps} className="transition-colors hover:text-amber-200">
                {story.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
              {story.summary}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:col-start-2 lg:col-start-4">
          <Link
            href={storyHref} {...externalLinkProps}
            className="group inline-flex w-fit items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-400/90 transition-opacity hover:opacity-80 sm:col-start-2 lg:col-start-4"
          >
            {config.ctaLabel}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
              &rarr;
            </span>
          </Link>
          <Link href="/whats-new" className="text-[11px] uppercase tracking-widest text-neutral-400 hover:text-amber-200">View all news</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
