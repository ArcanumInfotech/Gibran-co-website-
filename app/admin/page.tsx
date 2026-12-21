import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  // Admin route is hidden for now; restore AdminDashboard when needed.
  notFound();
}
