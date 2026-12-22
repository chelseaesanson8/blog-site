import Image from "next/image";
import { PortableTextComponents } from "next-sanity";
import { urlFor } from "@/sanity/lib/image";

export const components: PortableTextComponents = {
    block: {
        // The post title is the page's h1, so a body H1 steps down one level
        h1: ({ children }) => <h2>{children}</h2>,
    },
    types: {
        image: (props) =>
            props.value?.asset ? (
                <figure>
                    <Image
                        className="h-auto w-full"
                        src={urlFor(props.value)
                            .width(1200)
                            .quality(100)
                            .auto("format")
                            .url()}
                        alt={props.value.alt || ""}
                        width={props.value.asset.metadata.dimensions.width}
                        height={props.value.asset.metadata.dimensions.height}
                        sizes="(max-width: 768px) 100vw, 660px"
                    />
                    {props.value.alt && <figcaption>{props.value.alt}</figcaption>}
                </figure>
            ) : null,
    },
};
