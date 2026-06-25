import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getAllSlugs, type Block } from "@/lib/posts";
import { telHref } from "@/lib/site";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2": return <h2 key={i}>{b.text}</h2>;
    case "h3": return <h3 key={i}>{b.text}</h3>;
    case "quote": return <blockquote key={i}>{b.text}</blockquote>;
    case "ul": return <ul key={i}>{b.items.map((it, j) => <li key={j}>{it}</li>)}</ul>;
    case "ol": return <ol key={i}>{b.items.map((it, j) => <li key={j}>{it}</li>)}</ol>;
    default: return <p key={i}>{b.text}</p>;
  }
}

export default async function Article({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const dateStr = new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <>
      <section className="article-hero">
        <div className="wrap">
          <div className="meta">
            <span>{post.category}</span><span className="dot" />
            <span className="mute">{post.readingTime}</span><span className="dot" />
            <span className="mute">{dateStr}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="excerpt">{post.excerpt}</p>
        </div>
      </section>

      <article className="article-body">
        {post.body.map(renderBlock)}
        <p style={{ marginTop: 50, color: "var(--mute)" }}>Written by {post.author}</p>
        <p style={{ marginTop: 40 }}>
          <Link href="/blog" className="backlink">← Back to the Journal</Link>
        </p>
      </article>

      <section className="cta-band">
        <h2>Ready to put these ideas to <em>work?</em></h2>
        <p>Tell us your goal — we&apos;ll build the campaign that gets you there.</p>
        <div className="cta-btns">
          <a href={telHref} className="btn btn-gold">Talk to an Expert →</a>
          <Link href="/what-we-do" className="btn btn-ghost">What We Do →</Link>
        </div>
      </section>
    </>
  );
}
