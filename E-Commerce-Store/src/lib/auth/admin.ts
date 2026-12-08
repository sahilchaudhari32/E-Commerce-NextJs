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
  // Server-only environment toggle (defaults to authorized in dev demo unless explicitly disabled)
  if (process.env.ADMIN_DEMO_AUTHORIZED === "false") {
    return {
      authorized: false,
      status: 401,
      message: "Unauthorized: admin access is disabled on the server.",
    };
  }

  // Optional server-side cookie check for testing unauthenticated (401) or unauthorized (403) states
  const cookieStore = await cookies();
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
