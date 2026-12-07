import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: `${def.name} — Craft Fair Guides & Gear`,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(cluster, 150);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="mb-4 text-xs text-[#52595f]">
        <Link href="/" className="hover:text-[#173a2c]">Home</Link> /{" "}
        <span className="font-semibold text-[#171a1c]">{def.name}</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">{def.name}</h1>
      <p className="mt-3 max-w-3xl text-base text-[#52595f]">{def.description}</p>

      {informational.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">Vendor Strategy Guides</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="rounded-2xl border border-[#e5dfd3] bg-white p-5 hover:border-[#173a2c]"
              >
                <h3 className="font-display text-base font-bold text-[#171a1c]">{a.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#52595f]">{a.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">Equipment Reviews &amp; Comparisons</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white hover:border-[#173a2c] transition-colors flex flex-col"
              >
                {a.image && (
                  <div className="overflow-hidden bg-[#f2eee6]">
                    <img
                      src={a.image}
                      alt={a.title}
                      width={960}
                      height={640}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-[#171a1c]">{a.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#52595f]">{a.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
