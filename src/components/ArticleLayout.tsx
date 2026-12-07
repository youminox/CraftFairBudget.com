import Link from "next/link";
import type { ArticleData, ArticleIndexEntry } from "@/lib/articles";
import { CLUSTER_GEAR_DEFAULTS } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";
import AdSenseSlot from "@/components/AdSenseSlot";

export default function ArticleLayout({
  article,
  relatedArticles,
  targetTransactional,
}: {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
  targetTransactional?: ArticleIndexEntry | null;
}) {
  const clusterDef = getClusterById(article.cluster);
  const defaultGear = CLUSTER_GEAR_DEFAULTS[article.cluster] || CLUSTER_GEAR_DEFAULTS["fair-profit-math"];
  const isTransactional = article.type === "transactional";
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterDef?.name || article.cluster,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: SITE_DOMAIN, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_DOMAIN, url: SITE_URL },
    ...(isTransactional && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      {itemListLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#52595f]">
        <Link href="/" className="hover:text-[#173a2c]">Home</Link>
        <span>/</span>
        <Link href={`/category/${article.cluster}/`} className="hover:text-[#173a2c]">
          {clusterDef?.shortName || article.cluster}
        </Link>
        <span>/</span>
        <span className="truncate text-[#171a1c] font-medium">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-[#173a2c] px-3 py-1 text-white">
            {isTransactional ? "Booth Gear Comparison" : "Vendor Profit Guide"}
          </span>
          <span className="rounded-full bg-[#f2eee6] px-3 py-1 text-[#52595f]">
            {clusterDef?.shortName || article.cluster}
          </span>
          <span className="text-[#6a7279]">{article.readTime} · {article.wordCount.toLocaleString("en-US")} words</span>
        </div>

        <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[#171a1c] sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#52595f]">
          {article.metaDescription}
        </p>

        {/* Direct Answer / Featured Snippet Box */}
        <div className="mt-6 rounded-2xl border border-[#173a2c]/20 bg-[#f6f9f7] p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
            Quick Answer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#171a1c] sm:text-base">
            {article.directAnswer}
          </p>
        </div>
      </header>

      {/* Transactional ONLY: Hero WebP (< 100 KB) + Above-the-fold comparison table */}
      {isTransactional && article.image && (
        <figure className="my-7 overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm">
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 1200}
            height={article.imageHeight || 800}
            className="h-auto w-full object-cover"
          />
          {article.imageAlt && (
            <figcaption className="border-t border-[#f0ebe1] px-4 py-2.5 text-xs text-[#52595f]">
              {article.imageAlt}
            </figcaption>
          )}
        </figure>
      )}

      {/* Comparison / Data Table */}
      {article.comparisonTable && (
        <section className="my-8 overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm">
          {article.comparisonTable.caption && (
            <div className="border-b border-[#e5dfd3] bg-[#f2eee6] px-5 py-3">
              <h2 className="font-display text-lg font-bold text-[#171a1c]">
                {article.comparisonTable.caption}
              </h2>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5dfd3] bg-[#faf8f4]">
                  {article.comparisonTable.headers.map((h, i) => (
                    <th key={i} className="px-4 py-3 font-semibold text-[#171a1c]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-[#f0ebe1] last:border-0 hover:bg-[#faf8f4]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#171a1c]" : "text-[#52595f]"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <AdSenseSlot />

      {/* Transactional Product Reviews */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="my-8 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Detailed Product Breakdown &amp; Craft Fair Performance
          </h2>
          {article.products.map((prod, idx) => (
            <div key={idx} className="rounded-2xl border border-[#e5dfd3] bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#f2eee6] px-3 py-1 text-xs font-semibold text-[#173a2c]">
                  #{idx + 1} · {prod.badge || "Top Pick"}
                </span>
                {prod.priceRange && (
                  <span className="text-xs font-semibold text-[#52595f]">
                    Est. Price: {prod.priceRange}
                  </span>
                )}
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-[#171a1c]">{prod.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#c85a2b]">Best For: {prod.bestFor}</p>

              <p className="mt-3 text-sm leading-relaxed text-[#171a1c] sm:text-base">{prod.analysis}</p>

              <div className="mt-4 grid gap-4 rounded-xl bg-[#faf8f4] p-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#171a1c]">Key Specs</p>
                  <ul className="mt-2 space-y-1 text-xs text-[#52595f]">
                    {prod.keySpecs.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">Pros</p>
                  <ul className="mt-2 space-y-1 text-xs text-[#171a1c]">
                    {prod.pros.map((p, i) => (
                      <li key={i}>+ {p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">Cons</p>
                  <ul className="mt-2 space-y-1 text-xs text-[#52595f]">
                    {prod.cons.map((c, i) => (
                      <li key={i}>− {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4">
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  asinUS={prod.asinUS}
                  asinES={prod.asinES}
                  label={`Check ${prod.name.split(" ").slice(0, 3).join(" ")} on Amazon`}
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Editorial Sections */}
      <div className="prose prose-stone max-w-none rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-8">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="mb-8 last:mb-0">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">{sec.heading}</h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="mt-3 leading-relaxed text-[#2b3035]">
                {p}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#2b3035]">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {article.buyersGuide && (
          <section className="mt-8 border-t border-[#e5dfd3] pt-6">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              {article.buyersGuide.heading}
            </h2>
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx} className="mt-3 leading-relaxed text-[#2b3035]">
                {p}
              </p>
            ))}
          </section>
        )}
      </div>

      {/* Contextual Amazon Product Card (Present on ALL pages, both informational & transactional) */}
      <AmazonProductCard product={defaultGear} />

      {/* Calculator Callout */}
      <div className="my-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#173a2c] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9ad3b7]">
            Before You Pay the Booth Fee
          </p>
          <p className="font-display mt-1 text-xl font-bold">
            Run Your Exact Break-Even Units in Our Free Calculator
          </p>
        </div>
        <Link
          href="/calculator/"
          className="shrink-0 rounded-full bg-[#c85a2b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b04b20] transition-colors"
        >
          Open Calculator →
        </Link>
      </div>

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="my-8 rounded-3xl border border-[#e5dfd3] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-[#efe9dd]">
            {article.faqs.map((f, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-base font-bold text-[#171a1c]">{f.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52595f]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Silo Interlinking */}
      {(targetTransactional || relatedArticles.length > 0) && (
        <section className="my-8 rounded-3xl border border-[#e5dfd3] bg-[#f2eee6] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#171a1c]">
            Related Booth Gear &amp; Profit Guides
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {targetTransactional && targetTransactional.slug !== article.slug && (
              <Link
                href={`/${targetTransactional.slug}/`}
                className="rounded-xl border border-[#173a2c]/30 bg-white p-4 hover:border-[#173a2c] transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c85a2b]">
                  Recommended Gear Comparison
                </span>
                <p className="mt-1 text-sm font-bold text-[#171a1c]">{targetTransactional.title}</p>
              </Link>
            )}
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-xl border border-[#e5dfd3] bg-white p-4 hover:border-[#173a2c] transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#52595f]">
                  {rel.type === "transactional" ? "Gear Review" : "Vendor Guide"}
                </span>
                <p className="mt-1 text-sm font-bold text-[#171a1c]">{rel.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
