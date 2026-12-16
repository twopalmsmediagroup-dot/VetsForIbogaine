/** "In the News" items with a source link and no text of our own link straight out to the source; everything else has a page at /news/[slug]. */
export function isExternalArticle(a: { article_type?: unknown; source_url?: unknown; body?: unknown }) {
  return a.article_type === "media_coverage" && !!a.source_url && !a.body;
}

export function articleHref(a: { article_type?: unknown; source_url?: unknown; body?: unknown; slug?: unknown }) {
  return isExternalArticle(a) ? String(a.source_url) : `/news/${a.slug}`;
}

/** Card-grid columns that avoid a lone card on the last row for small lists. */
export function cardGridCols(n: number) {
  return n === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
}

/** Label shown above an article: the outlet's name for "In the News" items, otherwise the article type. */
export function articleLabel(a: { article_type: string; source_name?: string | null }, typeLabels: Record<string, string>) {
  return a.article_type === "media_coverage" && a.source_name ? a.source_name : typeLabels[a.article_type];
}
