export const BLOG_PATH = "/it/blog/";
export const DARK_SLUG = "bambino-paura-del-buio-cosa-dire-fare-sera";
export const BEDTIME_SLUG = "routine-buonanotte-bambini-3-7-anni";

export function articlePath(slug: string) {
  return `${BLOG_PATH}${slug}/`;
}
