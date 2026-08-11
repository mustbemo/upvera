"use client";

import { UserCircle02Icon as CircleUser, GlobeIcon as Globe, Home01Icon as Home, ComputerSettingsIcon as MonitorCog, File01Icon as ReceiptText, Shield01Icon as ShieldAlert, AccountSetting01Icon as UserCog, UserMultiple02Icon as Users } from "hugeicons-react";
type LucideIcon = React.ElementType;
import type * as React from "react";

import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { Sidebar, SidebarContent, SidebarRail } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { TeamSwitcher } from "./TeamSwitch";
import { NavMain } from "./NavMain";

type NavigationItem = {
  title: string;
  path: string;
  icon: LucideIcon;
};

type NavigationData = {
  main: NavigationItem[];
  other?: NavigationItem[];
};

const defaultUserData: NavigationData = {
  main: [
    {
      title: "Dashboard",
      path: "",
      icon: Home,
    },
    // {
    //   title: "Monitors",
    //   path: "",
    //   icon: MonitorCog,
    // },
    {
      title: "Incidents",
      path: "/incidents",
      icon: ShieldAlert,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: CircleUser,
    },
  ],
  other: [
    {
      title: "Status Page",
      path: "/status",
      icon: Globe,
    },
  ],
};

const adminUserData: NavigationData = {
  main: [
    {
      title: "Dashboard",
      path: "",
      icon: Home,
    },
    {
      title: "Monitors",
      path: "/monitors",
      icon: MonitorCog,
    },
    {
      title: "Incidents",
      path: "/incidents",
      icon: ShieldAlert,
    },
    {
      title: "Users",
      path: "/users",
      icon: Users,
    },
  ],
  other: [
    {
      title: "Billing",
      path: "/billing",
      icon: ReceiptText,
    },
    {
      title: "Settings",
      path: "/settings",
      icon: UserCog,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const currentUser = useSelector(selectCurrentUser) as {
    name?: string;
    email?: string;
    avatar?: string;
  } | null;
  const isAdminPath = pathname.startsWith("/dashboard/admin");
  const basePath = isAdminPath ? "/dashboard/admin" : "/dashboard";
  const navigationData = isAdminPath ? adminUserData : defaultUserData;

  const buildUrl = (path: string) => (path ? `${basePath}${path}` : basePath);

  return (
    <Sidebar
      collapsible="offcanvas"
      className="border-none [--sidebar-primary:#163300] [--sidebar-primary-foreground:#FFFFFF]"
      {...props}
    >
      <SidebarContent className="bg-white px-6 pt-0">
        <TeamSwitcher
          teams={[
            { name: isAdminPath ? "Admin" : "Default", logo: () => null },
          ]}
          user={{
            name:
              currentUser?.name ??
              (isAdminPath ? "Admin User" : "Default User"),
            email: currentUser?.email ?? (isAdminPath ? "admin@upvera.dev" : "user@upvera.dev"),
            avatar: currentUser?.avatar,
            roleLabel: isAdminPath ? "Admin" : "User",
          }}
        />
        <NavMain
          items={navigationData.main.map((item) => ({
            title: item.title,
            url: buildUrl(item.path),
            icon: item.icon,
          }))}
        />
        {navigationData.other && navigationData.other.length > 0 && (
          <NavMain
            items={navigationData.other.map((item) => ({
              title: item.title,
              url: buildUrl(item.path),
              icon: item.icon,
            }))}
          />
        )}
      </SidebarContent>

      <SidebarRail className="hidden" />
    </Sidebar>
  );
}
