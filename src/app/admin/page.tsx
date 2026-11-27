import { redirect } from "next/navigation";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import { getAdminAuthState } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const auth = await getAdminAuthState();

  if (auth.status === "forbidden") {
    redirect("/admin/login?error=forbidden");
  }

  if (auth.status !== "authorized") {
    redirect("/admin/login");
  }

  return <AdminDashboardClient adminEmail={auth.user.email ?? "Admin"} />;
}
