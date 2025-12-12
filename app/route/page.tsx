"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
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
    code: "RT-001",
    location: "Kuala Lumpur",
    delivery: "Express",
    route: "KL → Selangor → Perak",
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
      <SidebarInset className="flex flex-col">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold">Route Management</h1>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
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
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">No</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Delivery</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((route, index) => (
                  <TableRow key={route.id}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{route.code}</span>
                    </TableCell>
                    <TableCell>{route.location}</TableCell>
                    <TableCell>{getDeliveryBadge(route.delivery)}</TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {route.route}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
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
      </SidebarInset>
    </SidebarProvider>
  )
}
