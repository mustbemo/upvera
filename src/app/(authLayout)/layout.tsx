import React from "react";
import { redirect } from "next/navigation";
import { getAppSession } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getAppSession();

  if (session) {
    redirect("/dashboard");
  }

  return <div className="min-h-screen bg-white text-[#163300]">{children}</div>;
}
