"use client"

import dynamic from 'next/dynamic'
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

// Import FullCalendar dynamically untuk elak SSR issues
const CalendarComponent = dynamic(() => import('@/components/calendar-component'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full">Loading calendar...</div>
})

export default function CalendarPage() {
  
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col overflow-hidden w-full">
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Calendar</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 w-full">
          <div className="w-full max-w-full">
            <CalendarComponent />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

