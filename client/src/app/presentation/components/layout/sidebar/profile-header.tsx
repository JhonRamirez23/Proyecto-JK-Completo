import { Avatar, AvatarFallback, AvatarImage } from "radix-ui/avatar"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar"

export function ProfileHeader({ userDocument }: { userDocument?: string }) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="h-auto cursor-default justify-center py-4 hover:bg-transparent group-data-[collapsible=icon]:hidden"
        >
          <div className="flex flex-col items-center gap-2">
            <Avatar className="size-48 rounded-full border-4 border-white/70 shadow-md overflow-hidden">
              <AvatarImage className="size-full object-cover" src="/img/pic2.jpg" alt="Perfil de la cuenta" />
              <AvatarFallback className="rounded-full bg-[#4d1658] text-white">
                JK
              </AvatarFallback>
            </Avatar>
            <span className="max-w-full truncate text-[1.5rem] font-medium">
              {userDocument ? `Cuenta ${userDocument}` : "Cuenta activa"}
            </span>
          </div>
        </SidebarMenuButton>
        <div className="hidden h-[40px] w-full translate-y-0 items-center justify-center group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:translate-y-[10px]">
          <Avatar className="size-[40px] shrink-0 overflow-hidden rounded-full">
            <AvatarImage className="size-full object-cover" src="/img/pic2.jpg" alt="Perfil de la cuenta" />
            <AvatarFallback className="rounded-full bg-[#4d1658] text-white">
              JK
            </AvatarFallback>
          </Avatar>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
