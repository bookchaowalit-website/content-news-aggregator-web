import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/components/news-frame";
import { socialCard } from "../../../lib/social-card";
import { StoryView } from "@/components/story-view";
import { SEED } from "@/lib/news";

// No searchParams: the edition cut a note was opened from rides in the URL fragment and is read in the browser.
type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;

const find = async ({ params }: Props) => {
  const { id } = await params;
  return SEED.find((story) => story.id === id);
};

export function generateStaticParams() {
  return SEED.map((story) => ({ id: story.id }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const story = await find(props);
  if (!story) return {};
  // Each note shares as itself (layout.tsx sets the edition's Open Graph data).
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `/stories/${story.id}` },
    openGraph: { type: "article", url: `${SITE}/stories/${story.id}`, title: story.title, description: story.summary, siteName: "News Desk", ...socialCard(SITE).openGraph },
    twitter: { ...socialCard(SITE).twitter, title: story.title, description: story.summary },
  };
}

export default async function StoryPage(props: Props) {
  const story = await find(props);
  if (!story) notFound();
  return <StoryView id={story.id} />;
}
