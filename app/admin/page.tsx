import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";

export default async function AdminPage() {
  const { user, isAdmin } = await getAdminUser();

  if (!user) redirect("/");

  if (!isAdmin) {
    return (
      <main className="wrap">
        <h1>Admin access required</h1>
        <p>Your account is not assigned the admin role.</p>
        <Link href="/">Return home</Link>
      </main>
    );
  }

  return (
    <main className="wrap">
      <header>
        <b>MY CONFERENCE / ADMIN</b>
        <Link href="/">Home</Link>
      </header>
      <section className="panel">
        <h1>Admin dashboard</h1>
        <p>Signed in as {user.email}</p>
        <p>Admin role verified by Supabase profile data.</p>
        <p>
          Manage users, meeting reports and invitation revocation
          can be added to this dashboard after the first administrator
          has been securely assigned.
        </p>
      </section>
    </main>
  );
}
