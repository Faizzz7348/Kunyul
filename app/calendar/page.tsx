"use client"

import dynamic from 'next/dynamic'
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

// Import FullCalendar dynamically untuk elak SSR issues
const CalendarComponent = dynamic(() => import('@/components/calendar-component'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full">Loading calendar...</div>
})

export default function CalendarPage() {
  
  const events = [
    {
      id: 1,
      title: "Team Meeting",
      date: "2024-12-13",
      time: "10:00 AM",
      location: "Conference Room A",
      attendees: 8,
      type: "meeting",
      color: "blue"
    },
    {
      id: 2,
      title: "Project Deadline",
      date: "2024-12-15",
      time: "5:00 PM",
      location: "Online",
      attendees: 5,
      type: "deadline",
      color: "red"
    },
    {
      id: 3,
      title: "Client Presentation",
      date: "2024-12-14",
      time: "2:00 PM",
      location: "Meeting Room B",
      attendees: 12,
      type: "presentation",
      color: "green"
    },
    {
      id: 4,
      title: "Training Session",
      date: "2024-12-16",
      time: "9:00 AM",
      location: "Training Hall",
      attendees: 20,
      type: "training",
      color: "purple"
    },
  ]

  const getEventBadge = (type: string) => {
    const badges: Record<string, { label: string; className: string }> = {
      meeting: { label: "Meeting", className: "bg-blue-500 hover:bg-blue-600" },
      deadline: { label: "Deadline", className: "bg-red-500 hover:bg-red-600" },
      presentation: { label: "Presentation", className: "bg-green-500 hover:bg-green-600" },
      training: { label: "Training", className: "bg-purple-500 hover:bg-purple-600" },
    }
    const badge = badges[type] || badges.meeting
    return <Badge className={badge.className}>{badge.label}</Badge>
  }
  
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Calendar</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-4">
            <div className="calendar-wrapper">
              <CalendarComponent />
            </div>
            
            {/* Event List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className={`h-12 w-1 rounded-full bg-${event.color}-500`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{event.title}</h3>
                          {getEventBadge(event.type)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                          <Users className="h-3 w-3" />
                          <span>{event.attendees} attendees</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

