// Switches for the public site. Change a value here and redeploy.

/**
 * The logo in the header and the browser tab.
 * 'link' is the new mark, with the S tucked into the C.
 * 'original' is the cleaned-up version of the first block logo.
 */
export const LOGO: 'link' | 'original' = 'link'

/**
 * The picture shown when a page is shared, for pages that set their own openGraph.
 * The file is src/app/opengraph-image.png. Its alt text is also in opengraph-image.alt.txt,
 * which Next uses for pages that don't set openGraph, so change both together.
 */
export const SHARE_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Pixel art laptop on a desk beside the words Building things for the web. developedbychels.com',
}

/** Shows or hides the Sanson Technologies tile on the homepage, whether it comes from Sanity or the code. */
export const SHOW_SANSON: boolean = true

/**
 * Case studies that stay in Sanity but don't get a tile on the homepage.
 * Matched by title, ignoring case. Remove a title to bring its tile back.
 */
export const HIDDEN_CASE_STUDIES = ['DialedIn', 'Personal Site']
