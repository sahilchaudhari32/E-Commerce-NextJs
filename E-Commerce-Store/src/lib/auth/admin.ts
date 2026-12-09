import { cookies } from "next/headers";

export interface AdminAuthResult {
  authorized: boolean;
  status?: 401 | 403;
  message?: string;
}

/**
 * Server-only placeholder authorization check for admin mutations.
 *
 * Limitations:
 * - This is a development-only placeholder because full authentication
 *   and user sessions are outside the scope of this assignment.
 * - Never trust client-submitted flags (e.g. `isAdmin` in FormData/JSON).
 * - In production, replace this with verified session/JWT and RBAC checks.
 */
export async function requireAdmin(): Promise<AdminAuthResult> {
  const cookieStore = await cookies();

  // If ADMIN_SECRET is configured, require a matching server-side admin_session cookie
  const adminSecret = process.env.ADMIN_SECRET?.trim();
  if (adminSecret) {
    const sessionCookie = cookieStore.get("admin_session")?.value;
    if (sessionCookie !== adminSecret) {
      return {
        authorized: false,
        status: 401,
        message: "Unauthorized: valid admin session is required.",
      };
    }
    return { authorized: true };
  }

  // Explicitly disabled via environment toggle
  if (process.env.ADMIN_DEMO_AUTHORIZED === "false") {
    return {
      authorized: false,
      status: 401,
      message: "Unauthorized: admin access is disabled on the server.",
    };
  }

  // Fail closed in production unless explicitly opted into demo mode
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ADMIN_DEMO_AUTHORIZED !== "true"
  ) {
    return {
      authorized: false,
      status: 401,
      message: "Unauthorized: admin access is disabled in production.",
    };
  }

  // Optional server-side cookie check for testing unauthenticated (401) or unauthorized (403) states
  const roleCookie = cookieStore.get("admin_demo_role")?.value;

  if (roleCookie === "unauthenticated") {
    return {
      authorized: false,
      status: 401,
      message: "Authentication required.",
    };
  }

  if (roleCookie === "guest") {
    return {
      authorized: false,
      status: 403,
      message: "Forbidden: admin privileges are required for this action.",
    };
  }

  return { authorized: true };
}
