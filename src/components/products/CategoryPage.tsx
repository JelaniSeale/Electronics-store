import { getProducts } from "@/lib/catalog";
import { categories, type CategorySlug } from "@/lib/types";
import Catalogue from "./Catalogue";

export default async function CategoryPage({ slug }: { slug: CategorySlug }) {
  const category = categories.find((c) => c.slug === slug)!;
  const products = (await getProducts()).filter((p) => p.category === slug);
  return (
    <div className="wrap py-10">
      <h1 className="heading">{category.name}</h1>
      <p className="mt-2 text-neutral-500">{category.blurb}</p>
      {slug === "gaming-pcs" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/images/setup.svg" alt="Illustration of a gaming desk setup" className="mt-6 h-48 w-full rounded-2xl object-cover sm:h-72" />
      )}
      <Catalogue products={products} />
    </div>
  );
}
