import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES, getGuide } from "@/lib/guides";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.title, description: guide.description },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(guide.faqs)} />

      <header>
        <p className="text-sm font-black uppercase tracking-widest text-amber">Roadside guide</p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{guide.title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-200">{guide.description}</p>
        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Updated {guide.updated} · {guide.readMinutes} min read
        </p>
      </header>

      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl font-black text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-7 text-slate-200">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section>
        <h2 className="text-2xl font-black text-white">FAQs</h2>
        <dl className="mt-3 space-y-3">
          {guide.faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg bg-slate p-4">
              <dt className="font-bold text-white">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Link href="/guides" className="inline-flex min-h-12 items-center font-bold text-amber">
        Back to all guides
      </Link>
    </article>
  );
}
