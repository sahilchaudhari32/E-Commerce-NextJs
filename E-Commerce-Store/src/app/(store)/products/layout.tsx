import ProductSidebar from "@/components/products/ProductSidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-start">
        <ProductSidebar />
        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  );
}
