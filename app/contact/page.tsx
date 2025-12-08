"use client"

import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ContactPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="transition-all duration-500 ease-in-out">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 transition-all duration-300">
          <SidebarTrigger className="-ml-1 transition-transform duration-300 hover:scale-110" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Contact</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 transition-all duration-300 page-content">
          <div className="grid auto-rows-min gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-muted/50 p-6 transition-all duration-500 hover:bg-muted/70">
              <h2 className="text-xl font-bold mb-4">Get in Touch</h2>
              <p className="text-muted-foreground mb-4">
                Have questions? We'd love to hear from you.
              </p>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">nasrulfaiz1997@icloud.com</p>
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-muted-foreground">+60 12-345 6789</p>
                </div>
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-muted-foreground">
                    Kuala Lumpur, Malaysia
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-muted/50 p-6 transition-all duration-500 hover:bg-muted/70">
              <h2 className="text-xl font-bold mb-4">Contact Form</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-3 py-2 rounded-md bg-background border border-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    className="w-full px-3 py-2 rounded-md bg-background border border-input resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
