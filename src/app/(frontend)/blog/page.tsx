import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import BlogArchive from "@/components/BlogArchive";
import { monthYear, year } from "@/lib/dates";
import type { Metadata } from "next"

const options = { next: { revalidate: 60 } };

export const metadata: Metadata = {
  title: "Blog | developed by chels",
  description: "Thoughts and notes on frontend development, dev tooling, and the occasional opinionated take on my setup.",
  openGraph: {
    title: "Blog | developed by chels",
    description: "Thoughts and notes on frontend development, dev tooling, and the occasional opinionated take on my setup.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Developed by Chels",
    description: "Thoughts and notes on frontend development, dev tooling, and the occasional opinionated take on my setup.",
  },
}

export default async function Page() {
  const posts = await client.fetch(POSTS_QUERY, {}, options);

  return (
    <BlogArchive
      posts={posts.map((post) => ({
        id: post._id,
        href: `/blog/${post.slug?.current}`,
        title: post.title,
        thumbnail: post.mainImage?.asset
          ? urlFor(post.mainImage).width(288).height(162).auto("format").url()
          : null,
        year: year(post.publishedAt),
        date: monthYear(post.publishedAt),
        category: post.category?.title ?? null,
        readTime: post.readTime,
      }))}
    />
  );
}
