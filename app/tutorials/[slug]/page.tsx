import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_IFMS_TUTORIALS, getTutorialBySlug } from '@/data/ifmsTutorials';
import TutorialDetailClient from '@/components/tutorials/TutorialDetailClient';

export function generateStaticParams() {
  return ALL_IFMS_TUTORIALS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);
  if (!tutorial) {
    return { title: 'Tutorial Not Found' };
  }
  return {
    title: `${tutorial.number}. ${tutorial.title.en} (${tutorial.formCode})`,
    description: `${tutorial.summary.en} Interactive bilingual EN/TE presentation — 100% free & anonymous.`,
    alternates: {
      canonical: `/tutorials/${slug}`,
    },
  };
}

async function TutorialContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = ALL_IFMS_TUTORIALS.findIndex((t) => t.slug === slug);
  if (index === -1) notFound();

  const tutorial = ALL_IFMS_TUTORIALS[index];
  const prevTutorial =
    index > 0
      ? {
          slug: ALL_IFMS_TUTORIALS[index - 1].slug,
          number: ALL_IFMS_TUTORIALS[index - 1].number,
          title: ALL_IFMS_TUTORIALS[index - 1].title,
        }
      : null;
  const nextTutorial =
    index < ALL_IFMS_TUTORIALS.length - 1
      ? {
          slug: ALL_IFMS_TUTORIALS[index + 1].slug,
          number: ALL_IFMS_TUTORIALS[index + 1].number,
          title: ALL_IFMS_TUTORIALS[index + 1].title,
        }
      : null;

  return (
    <TutorialDetailClient
      tutorial={tutorial}
      totalDecks={ALL_IFMS_TUTORIALS.length}
      prevTutorial={prevTutorial}
      nextTutorial={nextTutorial}
    />
  );
}

export default function TutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="h-96 rounded-2xl border border-slate-200 bg-white animate-pulse" />
        </div>
      }
    >
      <TutorialContent params={params} />
    </Suspense>
  );
}
