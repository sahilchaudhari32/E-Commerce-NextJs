import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            Redirect Destination · /login
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Sign In Required
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            You were redirected here from{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              /dashboard
            </code>{" "}
            using Next.js server-side{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              redirect(&quot;/login&quot;)
            </code>{" "}
            because the hardcoded login condition is{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              false
            </code>
            .
          </p>

          <div className="mt-6">
            <Link
              href="/"
              className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
    </div>
  );
}
