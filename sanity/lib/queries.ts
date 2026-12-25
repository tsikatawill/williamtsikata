import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings" && _type == "siteSettings"][0]{
    name,
    badge,
    intro,
    navigation,
    footer{
      creditText,
      creditLinkText,
      creditUrl,
      copyright,
      "links": links[]->{ _id, platform, label, url }
    },
    seo,
    xHandle
  }
`);

export const PROJECTS_PAGE_QUERY = defineQuery(`{
  "page": *[_id == "projectsPage" && _type == "projectsPage"][0]{ emptyState },
  "projects": *[_type == "project"]
    | order(coalesce(order, 1000000) asc, _createdAt desc){
      _id, title, description, image, previewUrl, githubUrl
    }
}`);

export const BLOG_PAGE_QUERY = defineQuery(`{
  "page": *[_id == "blogPage" && _type == "blogPage"][0]{ emptyState, seo },
  "posts": *[_type == "post" && defined(slug.current)]
    | order(publishedAt desc, _createdAt desc){
      _id,
      title,
      "slug": slug.current,
      description,
      publishedAt,
      "characters": length(pt::text(body))
    }
}`);

export const POST_QUERY = defineQuery(`{
  "backLinkText": *[_id == "blogPage" && _type == "blogPage"][0].backLinkText,
  "post": *[_type == "post" && slug.current == $slug][0]{
    title,
    description,
    publishedAt,
    "characters": length(pt::text(body)),
    body[]{
      ...,
      _type == "image" => {
        "dimensions": asset->metadata.dimensions{ width, height }
      }
    }
  }
}`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
`);

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_id == "contactPage" && _type == "contactPage"][0]{
    intro,
    "links": links[]->{ _id, platform, label, url },
    seo
  }
`);

export const NOT_FOUND_PAGE_QUERY = defineQuery(`
  *[_id == "notFoundPage" && _type == "notFoundPage"][0]{
    heading, message, linkText
  }
`);
