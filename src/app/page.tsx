import { getHome } from "@/lib/home";
import { getWhatsNew } from "@/lib/whats-new";
import { HomeNarrative } from "@/components/home/HomeNarrative";
import { HomeWhatsNew } from "@/components/home/HomeWhatsNew";

import { selectFeaturedWhatsNew } from "@/lib/select-featured-whats-new";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { narrative: sections, whatsNew } = await getHome("en");
  const featuredStory = whatsNew.enabled
    ? selectFeaturedWhatsNew((await getWhatsNew("en")).items, new Date())
    : null;
  const splitIndex = Math.min(1, sections.length);

  return (
    <main>
      <HomeNarrative sections={sections.slice(0, splitIndex)} locale="en" />

      {featuredStory ? (
        <HomeWhatsNew config={whatsNew} story={featuredStory.item} status={featuredStory.status} />
      ) : null}

      <HomeNarrative
        sections={sections.slice(splitIndex)}
        locale="en"
        startIndex={splitIndex}
      />
    </main>
  );
}
