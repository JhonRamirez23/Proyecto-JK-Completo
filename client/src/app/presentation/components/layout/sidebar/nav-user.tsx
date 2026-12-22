"use client";

import { LogOut } from "lucide-react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../../ui/sidebar";

export function NavUser({
  onLogout,
  isLoggingOut,
}: {
  onLogout: () => void;
  isLoggingOut: boolean;
}) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={onLogout}
          disabled={isLoggingOut}
          tooltip="Salir"
          className="bg-sidebar-primary p-6 text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:-translate-y-[10px]"
        >
          <LogOut />
          <span className="group-data-[collapsible=icon]:hidden">{isLoggingOut ? "Saliendo..." : "Salir"}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
