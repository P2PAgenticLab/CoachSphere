import type { Metadata } from "next";
import { AdminScreen } from "@/components/admin-screen";

export const metadata: Metadata = { title: "Learners" };

export default function AdminPage() {
  return <AdminScreen />;
}
