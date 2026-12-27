import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdminRequest } from "@/lib/admin-auth";
import { listSubmissions } from "@/lib/submissions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Submission review",
  robots: { index: false, follow: false },
};

export default async function AdminSubmissionsPage() {
  const allowed = await isAdminRequest();
  if (!allowed) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-black text-white">Submission review</h1>
        <p className="max-w-2xl text-slate-300">
          This view is protected. Enter the admin access token to review shop
          submissions. Tokens are never stored in the page.
        </p>
        <AdminLoginForm />
      </div>
    );
  }

  const submissions = await listSubmissions();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black text-white">Shop submissions</h1>
      <p className="text-slate-300">{submissions.length} recent submissions.</p>
      <div className="space-y-3">
        {submissions.length === 0 ? (
          <p className="rounded-lg bg-slate p-4 text-slate-300">No submissions yet.</p>
        ) : (
          submissions.map((item) => (
            <article key={item.id} className="rounded-xl border border-slate-600 bg-slate p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-amber">
                {item.listingTier} · {item.status}
              </p>
              <h2 className="text-xl font-black text-white">{item.shopName}</h2>
              <p className="mt-1 text-sm text-slate-300">
                {item.contactName} · {item.phone} · {item.email}
              </p>
              <p className="mt-2 text-sm text-slate-200">{item.coverage}</p>
              <p className="mt-2 text-sm text-slate-300">{item.services.join(", ")}</p>
              {item.notes && <p className="mt-2 text-sm text-slate-300">{item.notes}</p>}
              <p className="mt-2 text-xs text-slate-400">{item.createdAt}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
