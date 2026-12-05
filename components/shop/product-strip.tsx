// import Link from "next/link";
// import { listProducts } from "@/server/modules/products/product.service";
// import { ProductCard } from "./product-card";
//
// export async function ProductStrip() {
//     // Якщо база недоступна під час збірки, головна не падає, а показує порожню стрічку
//     const products = await listProducts().catch(() => []);
//     if (products.length === 0) return null;
//
//     return (
//         <section className="mx-auto max-w-[1600px] px-6 py-12">
//             <div className="flex items-baseline justify-between gap-4">
//                 <h2 className="font-display text-2xl uppercase">New in</h2>
//                 <Link href="/products" className="text-sm underline underline-offset-4 hover:text-accent">
//                     View all
//                 </Link>
//             </div>
//             <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
//                 {products.slice(0, 8).map((p) => (
//                     <li key={p.id} className="w-[220px] shrink-0 snap-start md:w-[260px]">
//                         <ProductCard product={p} />
//                     </li>
//                 ))}
//             </ul>
//         </section>
//     );
// }