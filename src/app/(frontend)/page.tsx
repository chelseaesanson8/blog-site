import { client } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import Board from "@/components/Board";
import Hero from "@/components/Hero";
import ProjectTiles from "@/components/ProjectTiles";
import BlogFeed from "@/components/BlogFeed";
import Experience from "@/components/Experience";
import ContactSection from "@/components/ContactSection";
import { Metadata } from "next";

const options = { next: { revalidate: 60 } };

export const metadata: Metadata = {
  title: "Chelsea Sanson | Frontend Developer",
  description: "Frontend developer based in Northeast Ohio. I build things for the web, write about it, and share my work through case studies and a blog.",
  openGraph: {
    title: "Chelsea Sanson | Frontend Developer",
    description: "Frontend developer based in Northeast Ohio. I build things for the web, write about it, and share my work through case studies and a blog.",
    type: "website",
    images: ["/opengraph-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chelsea Sanson | Frontend Developer",
    description: "Frontend developer based in Northeast Ohio. I build things for the web, write about it, and share my work through case studies and a blog.",
    images: ["/opengraph-image.jpg"],
  },
}

export default async function Page() {
    const posts = await client.fetch(POSTS_QUERY, {}, options);

    return (
        <Board>
            <Hero />
            <ProjectTiles />
            <BlogFeed posts={posts} limit={4} className="lg:col-span-7" />
            <Experience />
            <ContactSection />
        </Board>
    );
}
