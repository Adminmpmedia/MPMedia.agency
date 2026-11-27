import { redirect } from "next/navigation";
import AdminLoginClient from "@/components/AdminLoginClient";
import { getAdminAuthState } from "@/lib/auth";

export const dynamic = "force-dynamic";

function sanitizeNext(nextParam: string | undefined): string {
  if (!nextParam || !nextParam.startsWith("/") || nextParam.startsWith("//")) {
    return "/admin";
  }
  return nextParam;
}

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeNext(params.next);
  const auth = await getAdminAuthState();

  if (auth.status === "authorized") {
    redirect(nextPath);
  }

  const initialError =
    params.error && params.error !== "forbidden"
      ? "Authentication could not be verified. Please sign in again."
      : null;

  return (
    <AdminLoginClient
      supabaseConfigured={auth.status !== "unconfigured"}
      nextPath={nextPath}
      initialForbiddenEmail={
        auth.status === "forbidden" ? auth.user.email ?? "Unknown user" : null
      }
      initialError={initialError}
    />
  );
}
