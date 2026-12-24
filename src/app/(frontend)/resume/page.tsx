import { client } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Resume — Chelsea Sanson",
};

const options = { next: { revalidate: 60 } };

export default async function ResumePage() {
    const siteSettings = await client.fetch(SITE_SETTINGS_QUERY, {}, options);

    if (!siteSettings?.resumeUrl) {
        notFound();
    }

    return (
        <div className="board">
            <div className="tile tile-ink flex flex-wrap items-center justify-between gap-5">
                <h1 className="tile-title">Resume</h1>
                <a
                    href={`${siteSettings.resumeUrl}?dl=`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Download
                </a>
            </div>
            <div className="tile p-0">
                <iframe
                    src={siteSettings.resumeUrl}
                    className="block h-[85vh] w-full"
                    title="Chelsea Sanson Resume"
                />
            </div>
        </div>
    );
}
