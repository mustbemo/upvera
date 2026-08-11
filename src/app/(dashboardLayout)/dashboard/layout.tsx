import AppHeader from "@/components/dashboardLayout/AppHeader";
import { AppSidebar } from "@/components/dashboardLayout/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import React, { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="flex flex-1 flex-col bg-white">
          <AppHeader />
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
