import { Suspense } from "react";
import { connection } from "next/server";
import { AdminConsole } from "@/components/AdminConsole";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";

async function AdminAuthGate() {
  await connection();
  const authenticated = await isRequestAdminAuthenticated();
  return <AdminConsole initialAuthenticated={authenticated} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#F6F1E6] text-sm font-semibold text-[#13352D]">
          Loading Admin Console...
        </div>
      }
    >
      <AdminAuthGate />
    </Suspense>
  );
}
