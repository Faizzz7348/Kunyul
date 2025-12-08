"use client"

import dynamic from 'next/dynamic'
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { useMemo } from 'react'

// Import FullCalendar dynamically untuk elak SSR issues
const CalendarComponent = dynamic(() => import('@/components/calendar-component'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full">Loading calendar...</div>
})

export default function CalendarPage() {
  const calendarContent = useMemo(() => <CalendarComponent />, [])
  
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="transition-all duration-300 ease-out" style={{ willChange: 'width, margin' }}>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background" style={{ transition: 'none' }}>
          <SidebarTrigger className="-ml-1 transition-transform duration-300 hover:scale-110" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Calendar</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 p-4 overflow-hidden page-content" style={{ willChange: 'width' }}>
          {calendarContent}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

