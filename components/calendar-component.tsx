"use client"

import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import multiMonthPlugin from '@fullcalendar/multimonth'
import type { EventClickArg, DateSelectArg, EventInput } from '@fullcalendar/core'
import { useTheme } from 'next-themes'

const CalendarComponent = React.memo(function CalendarComponent() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const calendarRef = useRef<FullCalendar>(null)
  const eventsRef = useRef<EventInput[]>([])
  const [events, setEvents] = useState<EventInput[]>([
    {
      id: '1',
      title: 'Meeting with Team',
      start: new Date().toISOString().split('T')[0] + 'T10:00:00',
      end: new Date().toISOString().split('T')[0] + 'T11:00:00',
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
    },
    {
      id: '2',
      title: 'Lunch Break',
      start: new Date().toISOString().split('T')[0] + 'T12:00:00',
      end: new Date().toISOString().split('T')[0] + 'T13:00:00',
      backgroundColor: '#10b981',
      borderColor: '#10b981',
    },
    {
      id: '3',
      title: 'Project Review',
      start: new Date().toISOString().split('T')[0] + 'T14:00:00',
      end: new Date().toISOString().split('T')[0] + 'T15:30:00',
      backgroundColor: '#8b5cf6',
      borderColor: '#8b5cf6',
    },
  ])

  const handleDateSelect = useCallback((selectInfo: DateSelectArg) => {
    const title = prompt('Masukkan tajuk event:')
    const calendarApi = selectInfo.view.calendar

    calendarApi.unselect()

    if (title) {
      const newEvent: EventInput = {
        id: String(Date.now()),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
        backgroundColor: '#f59e0b',
        borderColor: '#f59e0b',
      }
      setEvents(prev => [...prev, newEvent])
    }
  }, [])

  const handleEventClick = useCallback((clickInfo: EventClickArg) => {
    if (confirm(`Nak delete event '${clickInfo.event.title}'?`)) {
      setEvents(prev => prev.filter(event => event.id !== clickInfo.event.id))
    }
  }, [])

  const plugins = useMemo(() => [dayGridPlugin, timeGridPlugin, interactionPlugin, multiMonthPlugin], [])
  
  const headerToolbar = useMemo(() => ({
    left: 'prev,next today',
    center: 'title',
    right: 'multiMonthYear,dayGridMonth,timeGridWeek'
  }), [])

  // Responsive header toolbar for mobile
  const headerToolbarMobile = useMemo(() => ({
    left: 'prev,next',
    center: 'title',
    right: 'today'
  }), [])

  // Wait for theme to be mounted
  useEffect(() => {
    setMounted(true)
  }, [])

  // Update ref whenever events change
  useEffect(() => {
    eventsRef.current = events
  }, [events])

  // Get current theme
  const currentTheme = resolvedTheme || theme
  const isDark = currentTheme === 'dark'

  // Detect mobile screen
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Trigger calendar resize bila parent container berubah size
  useEffect(() => {
    const handleResize = () => {
      // Force immediate resize tanpa debounce
      if (calendarRef.current) {
        const calendarApi = calendarRef.current.getApi()
        // Paksa relayout dengan requestAnimationFrame
        requestAnimationFrame(() => {
          calendarApi.updateSize()
        })
      }
    }

    // Multiple observers untuk detect semua perubahan
    const calendarWrapper = document.querySelector('.calendar-wrapper')
    const pageContent = document.querySelector('.page-content')
    const sidebarInset = document.querySelector('[class*="sidebar"]')?.parentElement
    
    let resizeObserver: ResizeObserver | null = null
    const observedElements: Element[] = []
    
    // Observe semua parent elements yang mungkin berubah
    if (calendarWrapper || pageContent || sidebarInset) {
      resizeObserver = new ResizeObserver(() => {
        handleResize()
      })
      
      if (calendarWrapper) {
        resizeObserver.observe(calendarWrapper)
        observedElements.push(calendarWrapper)
      }
      if (pageContent && pageContent !== calendarWrapper) {
        resizeObserver.observe(pageContent)
        observedElements.push(pageContent)
      }
      if (sidebarInset && sidebarInset !== calendarWrapper && sidebarInset !== pageContent) {
        resizeObserver.observe(sidebarInset)
        observedElements.push(sidebarInset)
      }
    }

    // Window resize event
    window.addEventListener('resize', handleResize)
    
    // MutationObserver untuk detect class changes (sidebar toggle)
    const mutationObserver = new MutationObserver(() => {
      handleResize()
    })
    
    if (sidebarInset) {
      mutationObserver.observe(sidebarInset, {
        attributes: true,
        attributeFilter: ['class', 'style']
      })
    }
    
    // Immediate resize on mount
    handleResize()
    setTimeout(() => handleResize(), 0)
    setTimeout(() => handleResize(), 100)
    
    // Add edit/delete buttons to popover events
    const addButtonsToPopover = () => {
      setTimeout(() => {
        const popoverEvents = document.querySelectorAll('.fc-popover .fc-event')
        popoverEvents.forEach((eventEl: Element) => {
          const htmlEl = eventEl as HTMLElement
          if (htmlEl.querySelector('.fc-event-actions')) return
          
          // Get event ID from the closest fc-event element
          const fcEvent = htmlEl.closest('.fc-event') as HTMLElement
          const eventId = fcEvent?.getAttribute('data-event-id') || 
                         htmlEl.querySelector('.fc-event-title')?.textContent
          
          const actionsDiv = document.createElement('div')
          actionsDiv.className = 'fc-event-actions'
          actionsDiv.style.cssText = 'display: flex; gap: 4px; flex-shrink: 0;'
          
          const editBtn = document.createElement('button')
          editBtn.innerHTML = '✏️'
          editBtn.style.cssText = 'background: hsl(var(--primary)); color: white; border: none; padding: 2px 6px; border-radius: 4px; cursor: pointer; font-size: 10px;'
          editBtn.title = 'Edit event'
          editBtn.onclick = (e) => {
            e.stopPropagation()
            // Find the actual event by matching the title
            const eventTitle = htmlEl.querySelector('.fc-event-title')?.textContent?.trim()
            const event = eventsRef.current.find(ev => ev.title === eventTitle)
            
            if (event) {
              const newTitle = prompt('Edit event title:', event.title as string)
              if (newTitle && newTitle.trim() && newTitle !== event.title) {
                setEvents(prev => prev.map(ev => 
                  ev.id === event.id ? {...ev, title: newTitle.trim()} : ev
                ))
              }
            }
          }
          
          const deleteBtn = document.createElement('button')
          deleteBtn.innerHTML = '🗑️'
          deleteBtn.style.cssText = 'background: hsl(var(--destructive)); color: white; border: none; padding: 2px 6px; border-radius: 4px; cursor: pointer; font-size: 10px;'
          deleteBtn.title = 'Delete event'
          deleteBtn.onclick = (e) => {
            e.stopPropagation()
            const eventTitle = htmlEl.querySelector('.fc-event-title')?.textContent?.trim()
            const event = eventsRef.current.find(ev => ev.title === eventTitle)
            
            if (event && confirm(`Delete "${event.title}"?`)) {
              setEvents(prev => prev.filter(ev => ev.id !== event.id))
            }
          }
          
          actionsDiv.appendChild(editBtn)
          actionsDiv.appendChild(deleteBtn)
          htmlEl.appendChild(actionsDiv)
        })
      }, 100)
    }
    
    const observer = new MutationObserver(addButtonsToPopover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('resize', handleResize)
      if (resizeObserver) resizeObserver.disconnect()
      if (mutationObserver) mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [setEvents])

  // Inject styles dynamically
  useEffect(() => {
    const styleId = 'calendar-custom-styles'
    if (document.getElementById(styleId)) return

    const style = document.createElement('style')
    style.id = styleId
    const isDark = currentTheme === 'dark'
    
    style.textContent = `
      .calendar-wrapper .fc {
        --fc-border-color: hsl(var(--border));
        --fc-button-bg-color: ${isDark ? '#001f3f' : 'hsl(var(--primary))'};
        --fc-button-border-color: ${isDark ? '#001f3f' : 'hsl(var(--primary))'};
        --fc-button-hover-bg-color: ${isDark ? '#003366' : 'hsl(var(--primary) / 0.9)'};
        --fc-button-hover-border-color: ${isDark ? '#003366' : 'hsl(var(--primary) / 0.9)'};
        --fc-button-active-bg-color: ${isDark ? '#002952' : 'hsl(var(--primary) / 0.8)'};
        --fc-button-active-border-color: ${isDark ? '#002952' : 'hsl(var(--primary) / 0.8)'};
        --fc-today-bg-color: hsl(var(--accent));
        width: 100% !important;
        height: 100% !important;
        max-width: 100% !important;
        overflow-x: hidden !important;
      }

      .calendar-wrapper {
        width: 100% !important;
        max-width: 100% !important;
        display: block;
        overflow-x: hidden !important;
        overflow-y: visible !important;
      }

      .calendar-wrapper::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }

      .calendar-wrapper::-webkit-scrollbar-track {
        background: ${isDark ? '#1a1a1a' : '#f1f1f1'};
        border-radius: 4px;
      }

      .calendar-wrapper::-webkit-scrollbar-thumb {
        background: ${isDark ? '#404040' : '#888'};
        border-radius: 4px;
      }

      .calendar-wrapper::-webkit-scrollbar-thumb:hover {
        background: ${isDark ? '#555' : '#555'};
      }
      
      .calendar-wrapper .fc-view-harness {
        width: 100% !important;
        max-width: 100% !important;
        position: relative;
        height: auto !important;
        overflow-x: hidden !important;
      }
      
      .calendar-wrapper .fc-view {
        width: 100% !important;
        height: auto !important;
        overflow-x: hidden !important;
      }

      .calendar-wrapper .fc-multimonth {
        height: auto !important;
      }

      .calendar-wrapper .fc-multimonth-month {
        min-height: 300px !important;
      }
      
      .calendar-wrapper .fc .fc-scrollgrid,
      .calendar-wrapper .fc .fc-scrollgrid-section,
      .calendar-wrapper .fc table {
        width: 100% !important;
        max-width: 100% !important;
        table-layout: fixed;
        overflow-x: hidden !important;
      }
      
      .calendar-wrapper .fc-scroller {
        overflow-x: hidden !important;
        overflow-y: auto !important;
      }
      
      .calendar-wrapper .fc-col-header-cell,
      .calendar-wrapper .fc-daygrid-day {
        width: auto !important;
      }

      @keyframes fadeInView {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Smooth view transitions */
      .fc-view-harness-active > .fc-view {
        animation: fadeInView 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .calendar-wrapper .fc .fc-button {
        text-transform: capitalize;
        font-weight: 500;
        font-size: 10px;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
        transform: translateZ(0);
        backface-visibility: hidden;
        will-change: transform, box-shadow;
        color: ${isDark ? '#E5E4E2' : 'hsl(var(--primary-foreground))'} !important;
      }

      .calendar-wrapper .fc .fc-button:hover {
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
      }

      .calendar-wrapper .fc .fc-button:active {
        transform: translateY(0) scale(1.02);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        transition: all 0.1s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc .fc-button:active {
        transform: translateY(0) scale(0.95);
        transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc .fc-button:focus {
        box-shadow: 0 0 0 3px hsl(var(--ring) / 0.5);
        outline: none;
      }

      .calendar-wrapper .fc-theme-standard td,
      .calendar-wrapper .fc-theme-standard th {
        border-color: hsl(var(--border));
      }

      .calendar-wrapper .fc-theme-standard .fc-scrollgrid {
        border-color: hsl(var(--border));
      }

      .calendar-wrapper .fc .fc-col-header-cell {
        background-color: hsl(var(--muted));
        color: hsl(var(--foreground));
        font-weight: 600;
        font-size: 10px;
        padding: 0.75rem 0;
        transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc .fc-daygrid-day-number {
        color: hsl(var(--foreground));
        padding: 0.5rem;
        font-weight: 500;
        font-size: 11px;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
        border-radius: 0.25rem;
      }
      
      .calendar-wrapper .fc .fc-daygrid-day-number:hover {
        background: hsl(var(--accent) / 0.5);
        transform: scale(1.1);
      }

      .calendar-wrapper .fc .fc-daygrid-day {
        transition: background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
        position: relative;
      }
      
      .calendar-wrapper .fc .fc-daygrid-day::before {
        content: '';
        position: absolute;
        inset: 0;
        background: hsl(var(--accent) / 0);
        transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in-out;
        pointer-events: none;
        border-radius: 2px;
      }

      .calendar-wrapper .fc .fc-daygrid-day:hover::before {
        background: ${isDark ? 'hsl(var(--accent) / 0.6)' : 'hsl(var(--accent) / 0.8)'};
        opacity: 1;
      }

      .calendar-wrapper .fc .fc-daygrid-day.fc-day-today {
        background-color: ${isDark ? 'hsl(var(--accent) / 0.35)' : 'hsl(var(--accent))'} !important;
        animation: pulse-today 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        box-shadow: inset 0 0 0 2px hsl(var(--primary) / 0.4);
      }

      @keyframes pulse-today {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.9;
          transform: scale(0.998);
        }
      }

      .calendar-wrapper .fc .fc-daygrid-day-top {
        flex-direction: row;
      }

      .calendar-wrapper .fc-event {
        border-radius: 0.375rem;
        padding: 3px 6px;
        font-size: 10px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
        transform: translateZ(0);
        backface-visibility: hidden;
        will-change: transform, filter, box-shadow;
        position: relative;
        overflow: hidden;
      }
      
      .calendar-wrapper .fc-event::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%);
        opacity: 0;
        transition: opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .calendar-wrapper .fc-event:hover {
        transform: scale(1.1) translateY(-4px);
        filter: brightness(1.25) saturate(1.15);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
        z-index: 10;
      }
      
      .calendar-wrapper .fc-event:hover::before {
        opacity: 1;
      }

      .calendar-wrapper .fc-event:active {
        transform: scale(0.98);
        transition: all 0.12s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc-daygrid-event {
        white-space: normal;
        align-items: flex-start;
        animation: fadeInEvent 0.45s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @keyframes fadeInEvent {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.94);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .calendar-wrapper .fc .fc-toolbar-title {
        color: hsl(var(--foreground));
        font-size: 14px;
        font-weight: 600;
        transition: opacity 0.3s ease-in-out;
      }

      /* Smooth toolbar transitions */
      .fc-toolbar.fc-header-toolbar {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .calendar-wrapper .fc-direction-ltr .fc-toolbar > * > :not(:first-child) {
        margin-left: 0.5rem;
      }

      .calendar-wrapper .fc-timegrid-slot {
        height: 3em;
      }

      .calendar-wrapper .fc .fc-timegrid-slot-label {
        color: hsl(var(--muted-foreground));
        font-size: 9px;
      }

      .calendar-wrapper .fc .fc-timegrid-axis {
        color: hsl(var(--muted-foreground));
      }

      .calendar-wrapper .fc .fc-highlight {
        background-color: ${isDark ? 'hsl(var(--accent) / 0.5)' : 'hsl(var(--accent) / 0.7)'} !important;
        animation: fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .calendar-wrapper .fc-theme-standard td,
      .calendar-wrapper .fc-theme-standard th {
        transition: border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc-view {
        animation: fadeInView 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @keyframes fadeInView {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      ${isDark ? `
        .calendar-wrapper .fc-theme-standard .fc-list {
          border-color: hsl(var(--border));
        }
        
        .calendar-wrapper .fc-list-day-cushion {
          background-color: hsl(var(--muted));
        }
      ` : ''}

      /* Popover customization */
      .fc-popover {
        min-width: 320px !important;
        max-width: 400px !important;
        width: auto !important;
        animation: none !important;
        transition: none !important;
      }

      .fc-popover .fc-popover-header {
        text-align: center;
        font-size: 12px;
        background: ${isDark ? 'hsl(var(--muted))' : 'hsl(var(--muted))'};
        color: hsl(var(--foreground));
        padding: 8px;
      }

      .fc-popover .fc-popover-body {
        background: ${isDark ? 'hsl(var(--card))' : 'hsl(var(--card))'};
        color: hsl(var(--card-foreground));
        min-height: 60px;
      }

      .fc-popover .fc-event {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        padding: 4px 8px;
        margin-bottom: 2px;
      }

      .fc-popover .fc-event-main {
        flex: 1;
        text-align: left;
      }

      /* More link styling */
      .fc-daygrid-more-link {
        font-size: 10px !important;
        font-weight: 700 !important;
      }

      /* Popover fixed width and smooth appearance */
      .fc-popover {
        min-width: 280px !important;
        max-width: 320px !important;
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
      }

      .fc-popover .fc-popover-body {
        padding: 8px !important;
      }

      /* Prevent calendar resize flicker */
      .fc {
        transition: none !important;
      }

      .fc-view-harness {
        transition: none !important;
      }

      .fc-daygrid-body {
        transition: none !important;
      }
      
      /* Prevent all horizontal scrolling */
      .calendar-wrapper,
      .calendar-wrapper *,
      .fc,
      .fc *,
      .fc-view-harness,
      .fc-scroller-liquid,
      .fc-scroller-liquid-absolute {
        overflow-x: hidden !important;
      }
      
      /* Mobile responsive */
      @media (max-width: 768px) {
        .calendar-wrapper .fc .fc-toolbar-title {
          font-size: 12px !important;
        }
        
        .calendar-wrapper .fc .fc-button {
          font-size: 9px !important;
          padding: 0.4rem 0.6rem !important;
        }
        
        .calendar-wrapper .fc .fc-col-header-cell {
          font-size: 9px !important;
          padding: 0.5rem 0 !important;
        }
        
        .calendar-wrapper .fc-daygrid-day-number {
          font-size: 10px !important;
        }
      }
    `
    document.head.appendChild(style)

    return () => {
      const existingStyle = document.getElementById(styleId)
      if (existingStyle) {
        existingStyle.remove()
      }
    }
  }, [currentTheme])

  // Don't render until mounted to prevent theme flash
  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div 
      className="w-full max-w-full calendar-wrapper overflow-x-hidden" 
      style={{ 
        opacity: mounted ? 1 : 0, 
        transition: 'opacity 0.3s ease-in-out'
      }}
    >
      <FullCalendar
        ref={calendarRef}
        plugins={plugins}
        headerToolbar={isMobile ? headerToolbarMobile : headerToolbar}
        initialView={isMobile ? "dayGridMonth" : "dayGridMonth"}
        editable={true}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={isMobile ? 2 : 0}
        weekends={true}
        events={events}
        select={handleDateSelect}
        eventClick={handleEventClick}
        height="auto"
        contentHeight="auto"
        moreLinkContent={(args) => `+${args.num} Events`}
        moreLinkClassNames="text-[10px] font-bold"
        windowResize={(arg) => {
          arg.view.calendar.updateSize()
        }}
        stickyHeaderDates={false}
        dayMaxEventRows={isMobile ? 3 : 4}
        eventMaxStack={isMobile ? 2 : 3}
        multiMonthMaxColumns={1}
        multiMonthMinWidth={300}
        views={{
          multiMonthYear: {
            type: 'multiMonth',
            duration: { months: 12 }
          }
        }}
      />
    </div>
  )
})

export default CalendarComponent
