"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye, Plus } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

// Sample data for the route table
const routeData = [
  {
    id: 1,
    code: "43",
    location: "KPJ Damansara",
    delivery: "Daily",
    route: "KL 7",
  },
  {
    id: 2,
    code: "RT-002",
    location: "Johor Bahru",
    delivery: "Standard",
    route: "JB → Melaka → Negeri Sembilan",
  },
  {
    id: 3,
    code: "RT-003",
    location: "Penang",
    delivery: "Express",
    route: "Penang → Kedah → Perlis",
  },
  {
    id: 4,
    code: "RT-004",
    location: "Kota Kinabalu",
    delivery: "Standard",
    route: "KK → Sandakan → Tawau",
  },
  {
    id: 5,
    code: "RT-005",
    location: "Kuching",
    delivery: "Express",
    route: "Kuching → Sibu → Miri",
  },
  {
    id: 6,
    code: "RT-006",
    location: "Shah Alam",
    delivery: "Standard",
    route: "Shah Alam → Klang → Petaling Jaya",
  },
  {
    id: 7,
    code: "RT-007",
    location: "Ipoh",
    delivery: "Express",
    route: "Ipoh → Taiping → Kuala Kangsar",
  },
  {
    id: 8,
    code: "RT-008",
    location: "Kota Bharu",
    delivery: "Standard",
    route: "KB → Pasir Mas → Tumpat",
  },
]

export default function RoutePage() {
  const [routes, setRoutes] = useState(routeData)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000)
  }, [])

  const handleView = (id: number) => {
    console.log("View route:", id)
    // Add view logic here
  }

  const handleEdit = (id: number) => {
    console.log("Edit route:", id)
    // Add edit logic here
  }

  const handleDelete = (id: number) => {
    console.log("Delete route:", id)
    // Add delete logic here
    setRoutes(routes.filter((route) => route.id !== id))
  }

  const getDeliveryBadge = (delivery: string) => {
    if (delivery === "Express") {
      return <Badge className="bg-green-500 hover:bg-green-600">Express</Badge>
    }
    return <Badge variant="secondary">Standard</Badge>
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col overflow-hidden w-full max-w-full">
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Route Management</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 overflow-auto p-4">
          {isLoading ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <Skeleton className="h-6 w-48 mb-2" />
                      <Skeleton className="h-4 w-64" />
                    </div>
                    <Skeleton className="h-10 w-32" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 border-b pb-2">
                      {[1, 2, 3, 4, 5, 6].map((h) => (
                        <Skeleton key={h} className="h-4 w-20" />
                      ))}
                    </div>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-4 py-2">
                        <Skeleton className="h-4 w-8" />
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-6 w-16 rounded-full" />
                        <Skeleton className="h-4 w-48" />
                        <div className="flex gap-2 ml-auto">
                          <Skeleton className="h-8 w-8" />
                          <Skeleton className="h-8 w-8" />
                          <Skeleton className="h-8 w-8" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <div className="grid gap-4 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-4 w-24" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-8 w-12" />
                      <Skeleton className="h-3 w-32 mt-2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Route Management</CardTitle>
              <CardDescription>
                Manage delivery routes and locations
              </CardDescription>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add New Route
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px] whitespace-nowrap text-center">No</TableHead>
                  <TableHead className="whitespace-nowrap text-center">Code</TableHead>
                  <TableHead className="whitespace-nowrap text-center">Location</TableHead>
                  <TableHead className="whitespace-nowrap text-center">Delivery</TableHead>
                  <TableHead className="whitespace-nowrap text-center">Route</TableHead>
                  <TableHead className="whitespace-nowrap text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((route, index) => (
                  <TableRow key={route.id}>
                    <TableCell className="font-medium whitespace-nowrap text-center">{index + 1}</TableCell>
                    <TableCell className="whitespace-nowrap text-center">
                      <span className="font-mono text-sm">{route.code}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-center">{route.location}</TableCell>
                    <TableCell className="whitespace-nowrap text-center">{getDeliveryBadge(route.delivery)}</TableCell>
                    <TableCell className="whitespace-nowrap text-center">
                      <span className="text-sm text-muted-foreground">
                        {route.route}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-center">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleView(route.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(route.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(route.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{routes.length}</div>
            <p className="text-xs text-muted-foreground">
              Active delivery routes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Express Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {routes.filter((r) => r.delivery === "Express").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Fast delivery service
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Standard Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {routes.filter((r) => r.delivery === "Standard").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Regular delivery service
            </p>
          </CardContent>
        </Card>
      </div>
      </div>
      )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
