"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Mail, Trash2, Users, ShoppingCart, DollarSign, Download, BarChart3 } from "lucide-react"

const customerData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    orders: 12,
    spent: "$1,250.00",
    joined: "2023-06-15",
    status: "Active",
    segment: "Premium",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    orders: 8,
    spent: "$890.50",
    joined: "2023-08-20",
    status: "Active",
    segment: "Standard",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    orders: 15,
    spent: "$2,150.75",
    joined: "2023-05-10",
    status: "Active",
    segment: "Premium",
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah@example.com",
    orders: 5,
    spent: "$450.00",
    joined: "2024-01-01",
    status: "Inactive",
    segment: "Standard",
  },
  {
    id: 5,
    name: "Tom Brown",
    email: "tom@example.com",
    orders: 20,
    spent: "$3,200.00",
    joined: "2023-03-15",
    status: "Active",
    segment: "VIP",
  },
]

const segments = ["All Segments", "VIP", "Premium", "Standard"]

export function CustomersPage() {
  const [search, setSearch] = useState("")
  const [selectedSegment, setSelectedSegment] = useState("All Segments")
  const [selectedStatus, setSelectedStatus] = useState("All Status")
  const [selectedRows, setSelectedRows] = useState<number[]>([])
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<(typeof customerData)[0] | null>(null)

  const filteredCustomers = customerData.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
    const matchesSegment = selectedSegment === "All Segments" || c.segment === selectedSegment
    const matchesStatus = selectedStatus === "All Status" || c.status === selectedStatus
    return matchesSearch && matchesSegment && matchesStatus
  })

  const handleSelectAll = () => {
    if (selectedRows.length === filteredCustomers.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredCustomers.map((c) => c.id))
    }
  }

  const handleSelectRow = (id: number) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id]))
  }

  const handleViewDetails = (customer: (typeof customerData)[0]) => {
    setSelectedCustomer(customer)
    setIsDetailOpen(true)
  }

  const stats = [
    {
      title: "Total Customers",
      value: "2,543",
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Active Customers",
      value: "2,120",
      icon: ShoppingCart,
      color: "text-green-500",
    },
    {
      title: "Total Spent",
      value: "$156,350",
      icon: DollarSign,
      color: "text-purple-500",
    },
  ]

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case "VIP":
        return "destructive"
      case "Premium":
        return "secondary"
      case "Standard":
        return "outline"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <Icon className={`${stat.color} w-8 h-8`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 flex flex-col sm:flex-row gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedSegment} onValueChange={setSelectedSegment}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {segments.map((seg) => (
                <SelectItem key={seg} value={seg}>
                  {seg}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
          <Download size={16} className="mr-2" />
          Export
        </Button>
      </div>

      {/* Bulk Actions */}
      {selectedRows.length > 0 && (
        <Card className="border-blue-500/50 bg-blue-500/5">
          <CardContent className="pt-4 flex items-center justify-between gap-4">
            <p className="text-sm font-medium">{selectedRows.length} customer(s) selected</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Mail size={16} className="mr-2" />
                Send Email
              </Button>
              <Button variant="destructive" size="sm">
                <Trash2 size={16} className="mr-2" />
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRows.length === filteredCustomers.length && filteredCustomers.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Segment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.includes(customer.id)}
                        onCheckedChange={() => handleSelectRow(customer.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{customer.name}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.orders}</TableCell>
                    <TableCell>{customer.spent}</TableCell>
                    <TableCell>
                      <Badge variant={getSegmentColor(customer.segment)}>{customer.segment}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={customer.status === "Active" ? "default" : "secondary"}>{customer.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleViewDetails(customer)}
                        >
                          <BarChart3 size={16} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail size={16} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 size={16} />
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

      {/* Customer Details Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Customer Details</DialogTitle>
            <DialogDescription>View detailed customer information and metrics</DialogDescription>
          </DialogHeader>
          {selectedCustomer && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-semibold">{selectedCustomer.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-sm">{selectedCustomer.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Orders</p>
                  <p className="font-semibold text-lg">{selectedCustomer.orders}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="font-semibold text-lg">{selectedCustomer.spent}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Joined</p>
                  <p className="font-semibold">{selectedCustomer.joined}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Segment</p>
                  <Badge variant={getSegmentColor(selectedCustomer.segment)}>{selectedCustomer.segment}</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <Badge variant={selectedCustomer.status === "Active" ? "default" : "secondary"}>
                  {selectedCustomer.status}
                </Badge>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
