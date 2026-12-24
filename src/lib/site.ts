// Switches for the public site. Change a value here and redeploy.

/**
 * The logo in the header and the browser tab.
 * 'link' is the new mark, with the S tucked into the C.
 * 'original' is the cleaned-up version of the first block logo.
 */
export const LOGO: 'link' | 'original' = 'link'

/** Shows or hides the Sanson Technologies tile on the homepage, whether it comes from Sanity or the code. */
export const SHOW_SANSON: boolean = true

/**
 * Case studies that stay in Sanity but don't get a tile on the homepage.
 * Matched by title, ignoring case. Remove a title to bring its tile back.
 */
export const HIDDEN_CASE_STUDIES = ['DialedIn', 'Personal Site']
