import { defineQuery } from 'next-sanity'

// Newest first. Without the defined() part, posts with no date would sort above the newest one.
export const POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] | order(defined(publishedAt) desc, publishedAt desc){
  _id, title, slug, mainImage, author->{name, image, bio}, publishedAt, excerpt, readTime, category->{title, slug}
}`)

export const POST_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
  title, slug, 
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{
        ...,
        metadata
      }
    }
  }, 
  mainImage, author->{name, image, bio}, publishedAt, excerpt, readTime, category->{title, slug}, seoTitle, seoDescription
}`)

export const EXPERIENCES_QUERY = defineQuery(`*[_type == "experience"]{
  _id, jobTitle, company, startDate, endDate, "isCurrent": endDate.isCurrent, description, skills
}`)

export const EXPERIENCE_QUERY = defineQuery(`*[_type == "experience" && _id == $id][0]{
  _id, jobTitle, company, startDate, endDate, "isCurrent": endDate.isCurrent, description, skills
}`)

export const CASE_STUDIES_QUERY = defineQuery(`*[_type == "caseStudy"] | order(order asc){
  _id, title, year, description, stack, liveUrl, sourceUrl,
  "relatedPostSlug": relatedPost->slug.current,
  logo{
    alt,
    onDark{asset, "size": asset->metadata.dimensions{width, height}},
    onLight{asset, "size": asset->metadata.dimensions{width, height}}
  }
}`)

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  "resumeUrl": resume.asset->url,
  resumeFileName
}`)

export const SITEMAP_POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)]{
  "slug": slug.current, _updatedAt, publishedAt
}`)

export const LLMS_POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  title, "slug": slug.current, excerpt
}`)