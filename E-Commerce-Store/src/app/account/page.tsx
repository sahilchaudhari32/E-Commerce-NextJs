import { cookies } from "next/headers";
import Link from "next/link";

export default async function AccountPage() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value ?? "default";
  const renderedAt = new Date().toISOString();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
          Dynamic Rendering · /account
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          My Account
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          This Server Component reads request cookies using{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
            cookies()
          </code>{" "}
          from{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
            next/headers
          </code>
          , so Next.js renders it dynamically on every incoming request.
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Rendering Mode
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              Dynamic Rendering
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Theme Cookie Value
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
              {theme}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Rendered At
            </dt>
            <dd className="mt-1 font-mono text-xs font-semibold text-slate-900">
              {renderedAt}
            </dd>
          </div>
        </dl>

        <div className="mt-8">
          <Link
            href="/products"
            className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
