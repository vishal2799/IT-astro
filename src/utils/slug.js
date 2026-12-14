// One place that turns a title into a page address, so links, pages and
// redirects always agree. "CMS & eCommerce Development" -> "cms-ecommerce-development"
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
