import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import AddToCartButton from "@/components/products/AddToCartButton";
import InteractiveWrapper from "@/components/products/InteractiveWrapper";
import ProductExtraInfo from "@/components/products/ProductExtraInfo";
import QuantitySelector from "@/components/products/QuantitySelector";
import VariantSelector from "@/components/products/VariantSelector";
import { getProductById, getProducts } from "@/lib/services/product.service";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const result = await getProducts({ limit: 5 });

    return result.data.map((product) => ({
      id: String(product.id),
    }));
  } catch {
    return [];
  }
}

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const imageSrc = product.image || product.images?.[0] || "/images/logo.png";

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
        Dynamic Product Route · Server Component
      </p>

      {/* Server-rendered product details composed inside a Client Component via children */}
      <InteractiveWrapper>
        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          <div className="relative h-60 w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 240px"
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-teal-700">
              <span>{product.brand}</span>
              <span>·</span>
              <span>{product.category}</span>
              <span>·</span>
              <span>ID: {product.id}</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <p className="text-2xl font-bold text-slate-900">
                {formatPrice(product.price)}
              </p>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                Rating: {Number(product.rating).toFixed(1)} / 5
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                In Stock: {product.stock}
              </span>
            </div>
          </div>
        </div>
      </InteractiveWrapper>

      {/* Suspense-based asynchronous section */}
      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading additional product information...
          </div>
        }
      >
        <ProductExtraInfo product={product} />
      </Suspense>

      {/* Interactive Client Components receiving serializable props from Server */}
      <div className="space-y-6 border-t border-slate-200 pt-8">
        {product.variants && product.variants.length > 0 && (
          <VariantSelector variants={product.variants} />
        )}

        <QuantitySelector />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <AddToCartButton
            productId={String(product.id)}
            productName={product.name}
          />
          <BackButton label="Back to Previous Page" />
          <Link
            href="/products"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            All Products
          </Link>
        </div>
      </div>
    </div>
  );
}
