import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/app/presentation/components/layout/sidebar/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/app/presentation/components/ui/breadcrumb"
import { TooltipProvider } from "@/app/presentation/components/ui/tooltip"
import { useAuth } from "@/app/presentation/hooks/useAuth"
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/app/presentation/components/ui/sidebar"

export function DashboardLayout() {
  const { session, logout, isLoggingOut } = useAuth()

  return (
    <TooltipProvider>
      <SidebarProvider className="flex-col">
        <header className="relative z-20 flex h-28 shrink-0 items-center justify-between gap-4 bg-[#4d1658] px-4 text-white shadow-md md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger className="-ml-1 text-white hover:bg-white/10 hover:text-white" />
            <img
              src="/img/1x/logo-tb.png"
              alt="JK Publicitarios"
              className="object-contain"
              style={{ width: 70, height: 40, objectFit: "contain" }}
            />
            <span className="hidden text-[1.5rem] font-medium sm:inline">
              JK Publicitarios
            </span>
          </div>
          <Breadcrumb>
            <BreadcrumbList className="flex-nowrap text-[1.2rem] text-white/75">
              <BreadcrumbItem>
                <BreadcrumbLink href="#" className="text-white hover:text-white">
                  / Admin
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-white/70" />
              <BreadcrumbItem>
                <BreadcrumbPage className="whitespace-nowrap font-semibold text-white">
                  Gerencia
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex min-h-0 flex-1">
          <AppSidebar
            className="top-28 h-[calc(100svh-7rem)]"
            userDocument={session?.user?.documento}
            onLogout={() => void logout()}
            isLoggingOut={isLoggingOut}
          />
          <SidebarInset className="min-h-0">
            <Outlet />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  )
}
