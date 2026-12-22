import { products } from "@/content/products";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProductCard } from "@/components/sections/ProductCard";

export function MenuGrid() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[var(--color-cream)] section-pad"
    >
      <div className="container-site">
        <SectionTitle
          id="menu-heading"
          title="What's Baking Today?"
          className="mb-10 lg:mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
