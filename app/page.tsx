"use client"

import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Page() {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col w-full max-w-full overflow-hidden transition-all duration-500 ease-in-out">
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background transition-all duration-300">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 transition-all duration-300 page-content">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50 transition-all duration-500 hover:bg-muted/70 hover:scale-105 hover:shadow-lg" />
            <div className="aspect-video rounded-xl bg-muted/50 transition-all duration-500 hover:bg-muted/70 hover:scale-105 hover:shadow-lg" />
            <div className="aspect-video rounded-xl bg-muted/50 transition-all duration-500 hover:bg-muted/70 hover:scale-105 hover:shadow-lg" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min transition-all duration-500 hover:bg-muted/60" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
