"use client";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { logout } from "@/redux/features/auth/authSlice";
import Cookies from "js-cookie";
import { Logout01Icon as LogOut } from "hugeicons-react";
import { signOut } from "@/lib/auth/client";
import Link from "next/link";
import * as React from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import Swal from "sweetalert2";

export function TeamSwitcher({
  teams,
}: {
  teams: { name: string; logo: React.ElementType }[];
  user?: {
    name?: string;
    email?: string;
    avatar?: string;
    roleLabel?: string;
  };
}) {
  const [activeTeam] = React.useState(teams[0]);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    Cookies.remove("token");
    toast.success("Logged out successfully!");
    signOut({ callbackUrl: "/login" });
  };

  const handleLogoutClick = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to log out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Log Out",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#222222",
      cancelButtonColor: "#6B7280",
      background: "#FFFFFF",
      color: "#222222",
    });

    if (result.isConfirmed) {
      handleLogout();
    }
  };

  if (!activeTeam) {
    return null;
  }

  return (
    <div className="space-y-7">
      {/* Sidebar top logo */}
      <SidebarMenu>
        <SidebarMenuItem>
          <Link href={"/"} className="flex h-[112px] items-center gap-2 px-4">
            <span aria-hidden="true" className="text-[28px] font-bold leading-none text-[#222222]">↗</span>
            <span className="text-[24px] font-bold tracking-[-0.045em] text-[#222222]">Upvera</span>
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>

      {/* Footer user and logout */}
      <div className="absolute bottom-4 left-4 right-4">
        {/* <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/70 p-2">
          <Avatar className="h-9 w-9">
            <AvatarImage src={displayAvatar} alt={displayName} />
            <AvatarFallback>{displayFallback}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#222222]">
              {displayName}
            </p>
            <p className="truncate text-[11px] text-[#8A8D91]">
              {displayEmail}
            </p>
          </div>
        </div> */}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogoutClick}
              className="h-11 justify-start gap-3 rounded-full bg-transparent px-4 text-sm font-medium text-[#5D5F5D] hover:bg-[#f7f7f7] hover:text-[#222222]"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>
    </div>
  );
}
