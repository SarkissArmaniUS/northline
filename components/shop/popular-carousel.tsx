import { listPopularProducts } from "@/server/modules/products/product.service";
import { ProductCarousel } from "./product-carousel";

export async function PopularCarousel() {
    // Якщо база недоступна під час збірки, головна не падає, а просто без каруселі
    const products = await listPopularProducts(8).catch(() => []);
    if (products.length === 0) return null;

    return (
        <section aria-label="Popular shoes" className="relative z-10 mx-auto max-w-[1600px] md:-mt-28">
            <ProductCarousel products={products} />
        </section>
    );
}