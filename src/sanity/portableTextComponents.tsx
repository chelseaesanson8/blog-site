import { PortableTextComponents } from "next-sanity";
import SanityImage from "@/components/SanityImage";
import { croppedSize, urlFor } from "@/sanity/lib/image";

export const components: PortableTextComponents = {
    block: {
        // The post title is the page's h1, so a body H1 steps down one level
        h1: ({ children }) => <h2>{children}</h2>,
    },
    types: {
        image: (props) =>
            props.value?.asset ? (
                <figure>
                    <SanityImage
                        className="h-auto w-full"
                        src={urlFor(props.value).url()}
                        alt={props.value.alt || ""}
                        {...croppedSize(props.value.asset.metadata.dimensions, props.value.crop)}
                        sizes="(max-width: 768px) 100vw, 660px"
                    />
                    {props.value.alt && <figcaption>{props.value.alt}</figcaption>}
                </figure>
            ) : null,
    },
};
