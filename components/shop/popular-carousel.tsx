import { listPopularProducts } from "@/server/modules/products/product.service";
import { getDict } from "@/i18n/server";
import { ProductCarousel } from "./product-carousel";

export async function PopularCarousel() {
    const { dict } = await getDict();
    const products = await listPopularProducts(8).catch(() => []);
    if (products.length === 0) return null;

    return (
        <section aria-label={dict.popular.aria} className="relative z-10 mx-auto max-w-[1600px] md:-mt-28">
            <ProductCarousel products={products} />
        </section>
    );
}