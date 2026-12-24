import { sanityFetch } from "@/sanity/lib/live";
import { client } from "@/sanity/lib/client";
import { POST_QUERY, POSTS_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { PortableText } from "next-sanity";
import { components } from "@/sanity/portableTextComponents";
import Arrow from "@/components/Arrow";
import AuthorBox from "@/components/AuthorBox";
import { monthYear } from "@/lib/dates";
import { SHARE_IMAGE } from "@/lib/site";
import type { Metadata } from "next";

const options = { next: { revalidate: 60 } };

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  const { data: post } = await sanityFetch({
    query: POST_QUERY,
    params: { slug },
  })

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: post.seoTitle ?? post.title ?? undefined,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    openGraph: {
      title: post.seoTitle ?? post.title ?? undefined,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      images: post.mainImage
        ? [urlFor(post.mainImage).width(1200).height(630).url()]
        : [SHARE_IMAGE],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title ?? undefined,
      description: post.seoDescription ?? post.excerpt ?? undefined,
    },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const [{ data: post }, posts] = await Promise.all([
    sanityFetch({ query: POST_QUERY, params: { slug } }),
    client.fetch(POSTS_QUERY, {}, options),
  ]);

  if (!post) {
    notFound();
  }

  // The next older post, or back to the newest from the oldest
  const position = posts.findIndex((other) => other.slug?.current === slug);
  const nextPost = posts.length > 1 ? posts[(position + 1) % posts.length] : null;

  return (
    <div className="board">
      {/* Fills the row beside the article, so the sticky title stops where the article ends */}
      <div className="col-span-12 lg:col-span-5">
        <header className="tile tile-ink flex flex-col justify-between gap-12 lg:sticky lg:top-[70px] lg:min-h-[min(460px,calc(100vh-90px))]">
          <Link href="/blog" className="group inline-flex min-h-11 items-center gap-3.5 self-start font-semibold">
            <span className="box" aria-hidden="true">
              <Arrow direction="back" />
            </span>
            All posts
          </Link>
          <div>
            <h1 className="text-balance text-[clamp(27px,7.6vw,46px)] font-semibold leading-[1.04] tracking-[-0.035em] [overflow-wrap:anywhere] lg:text-[clamp(31px,2.95vw,43px)]">
              {post.title}
            </h1>
            <p className="meta mt-[18px] flex flex-wrap gap-x-[18px] gap-y-0.5">
              <span>{monthYear(post.publishedAt)}</span>
              {post.category?.title && <span>{post.category.title}</span>}
              {post.readTime && <span>{post.readTime} min read</span>}
            </p>
          </div>
        </header>
      </div>

      <article className="tile p-0 lg:col-span-7">
        {post.mainImage && (
          <Image
            className="aspect-video w-full object-cover"
            src={urlFor(post.mainImage).width(1600).auto("format").url()}
            alt={post.mainImage.alt || ""}
            width={1600}
            height={900}
            priority
            sizes="(max-width: 1023px) 100vw, 740px"
          />
        )}
        {post.body && (
          <div className="prose mx-auto max-w-[724px] px-[clamp(20px,2.4vw,32px)] py-[clamp(24px,4vw,52px)] md:prose-lg">
            <PortableText value={post.body} components={components} />
          </div>
        )}
      </article>

      {nextPost && (
        <Link
          href={`/blog/${nextPost.slug?.current}`}
          className="tile group grid grid-cols-[1fr_auto] gap-x-5 gap-y-2 bg-brand text-on-brand lg:col-span-7"
        >
          <span className="col-span-full font-mono text-[13px]">Next post</span>
          <strong className="text-balance text-[clamp(22px,2.3vw,32px)] font-semibold leading-[1.1] tracking-[-0.03em] [overflow-wrap:anywhere]">
            {nextPost.title}
          </strong>
          <span className="box self-end group-hover:border-on-brand group-hover:bg-on-brand group-hover:text-white" aria-hidden="true">
            <Arrow />
          </span>
        </Link>
      )}
      <AuthorBox author={post.author} className={nextPost ? "tile lg:col-span-5" : "tile"} />
    </div>
  );
}
