"use client";

import * as React from "react";
import {
  ChartNoAxesCombined,
  Images,
  House,
  RefreshCw,
  UserPlus,
  UserRoundX,
} from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "../../ui/sidebar";
import { ProfileHeader } from "./profile-header";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";

const navMain = [
  {
    title: "Gestión",
    url: "/session",
    icon: House,
    isActive: true,
    items: [
      { title: "Inicio", url: "/session", icon: House },
      { title: "Imágenes", url: "/update-images", icon: Images },
      { title: "Agregar", url: "/add", icon: UserPlus },
      { title: "Eliminar", url: "/erase", icon: UserRoundX },
      { title: "Actualizar", url: "/updates", icon: RefreshCw },
      { title: "Ventas", url: "/sales", icon: ChartNoAxesCombined },
    ],
  },
];

export function AppSidebar({
  userDocument,
  onLogout,
  isLoggingOut,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  userDocument?: string;
  onLogout: () => void;
  isLoggingOut: boolean;
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <ProfileHeader userDocument={userDocument} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          onLogout={onLogout}
          isLoggingOut={isLoggingOut}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
