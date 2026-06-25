import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getAllPosts, getFeaturedPost } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Ideas on advertising, brand strategy, performance marketing and creative from the EL team.",
};

export default async function Blog() {
  const featured = await getFeaturedPost();
  const all = await getAllPosts();
  const rest = all.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">The Journal</span>
          <h1>Ideas worth <em>advertising.</em></h1>
          <p>Notes on brand strategy, performance marketing, creative and the craft of getting chosen — straight from the EL team.</p>
        </div>
      </section>

      <section className="sec-pad">
        <div className="wrap">
          <Reveal as={Link as never} href={`/blog/${featured.slug}`} className="featured">
            <div className="ph"><span className="mark">El</span></div>
            <div className="body">
              <div className="meta">
                <span>Featured</span><span className="dot" />
                <span className="mute">{featured.category}</span><span className="dot" />
                <span className="mute">{featured.readingTime}</span>
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="readmore">Read the article →</span>
            </div>
          </Reveal>

          <div className="grid">
            {rest.map((p, i) => (
              <Reveal as={Link as never} href={`/blog/${p.slug}`} className="post" key={p.slug}>
                <div className="ph"><span className="mark">{String(i + 1).padStart(2, "0")}</span></div>
                <div className="pbody">
                  <span className="cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="readmore">Read →</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
