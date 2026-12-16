"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth/client";
import { ArrowRight01Icon as ArrowRight } from "hugeicons-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { SidebarTrigger } from "../ui/sidebar";

export default function AppHeader() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Upvera user";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex h-[136px] shrink-0 items-center justify-between bg-white px-5 sm:px-8">
      <SidebarTrigger className="text-[#222222] md:hidden" />
      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <Link href="/dashboard/status" className="hidden h-11 items-center rounded-full bg-[#F0F7FF] px-5 text-sm font-semibold text-[#222222] transition hover:bg-[#E0EFFF] sm:inline-flex">
          View status
        </Link>
        <Link href="/dashboard/profile" className="flex items-center gap-3 rounded-full p-1.5 pr-2 text-[#0E0F0C] transition hover:bg-[#f7f7f7] sm:pr-3">
          <Avatar className="h-11 w-11 border-0">
            <AvatarImage src={session?.user?.image ?? undefined} alt={name} className="object-cover" />
            <AvatarFallback className="bg-[#F0F2F0] text-sm font-semibold text-[#222222]">{initials}</AvatarFallback>
          </Avatar>
          <span className="hidden max-w-[180px] truncate text-sm font-semibold sm:block">{name}</span>
          <ArrowRight className="hidden h-4 w-4 text-[#222222] sm:block" />
        </Link>
      </div>
    </header>
  );
}
