"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  title,
  items,
}: {
  title?: string;
  items: {
    title: string;
    url: string;
    icon?: React.ElementType;
    isActive?: boolean;
    onClick?: () => void;
  }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="p-0">
      {title && (
        <p className="sr-only">
          {title}
        </p>
      )}
      <SidebarMenu className="space-y-1.5">
        {items.map((item) => {
          const active =
            item.isActive ||
            pathname === item.url ||
            (pathname.startsWith(`${item.url}/`) &&
              item.url !== "/dashboard" &&
              item.url !== "/dashboard/admin");

          return (
            <SidebarMenuItem key={item.title}>
              <Link href={item.url}>
                <SidebarMenuButton
                  tooltip={item.title}
                  onClick={item.onClick}
                  className={`flex h-12 w-full cursor-pointer items-center gap-4 rounded-full px-4 text-left transition-colors ${
                    active
                      ? "bg-[#222222]/[0.08] font-semibold text-[#222222] hover:bg-[#222222]/[0.11]"
                      : "text-[#5D5F5D] hover:bg-[#f7f7f7] hover:text-[#222222]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span className="text-[15px]">{item.title}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
