"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { FileText, Download, Eye, Search } from "lucide-react"

interface Invoice {
  id: string
  orderNumber: string
  customerName: string
  amount: number
  date: string
  status: "paid" | "pending" | "overdue"
  items: number
}

const invoiceData: Invoice[] = [
  {
    id: "INV-001",
    orderNumber: "ORD-1001",
    customerName: "Ahmed Hassan",
    amount: 2500,
    date: "2024-01-15",
    status: "paid",
    items: 3,
  },
  {
    id: "INV-002",
    orderNumber: "ORD-1002",
    customerName: "Fatima Khan",
    amount: 1800,
    date: "2024-01-16",
    status: "pending",
    items: 2,
  },
  {
    id: "INV-003",
    orderNumber: "ORD-1003",
    customerName: "Mohamed Ali",
    amount: 3200,
    date: "2024-01-14",
    status: "overdue",
    items: 5,
  },
  {
    id: "INV-004",
    orderNumber: "ORD-1004",
    customerName: "Layla Ibrahim",
    amount: 1200,
    date: "2024-01-13",
    status: "paid",
    items: 2,
  },
  {
    id: "INV-005",
    orderNumber: "ORD-1005",
    customerName: "Samir Ahmed",
    amount: 4500,
    date: "2024-01-12",
    status: "paid",
    items: 7,
  },
]

export function InvoicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")

  const filteredInvoices = invoiceData.filter((invoice) => {
    const matchesSearch =
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || invoice.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Invoices</h1>
        <p className="text-muted-foreground">Manage and track all customer invoices</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText size={24} className="text-emerald-600" />
            Invoice Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-3 text-muted-foreground" />
                <Input
                  placeholder="Search by invoice ID, customer name, or order number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 rounded-lg border border-input bg-background text-foreground"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>

            {/* Invoices Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Invoice ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Order #</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-border hover:bg-muted transition-colors">
                      <td className="py-3 px-4 text-foreground font-medium">{invoice.id}</td>
                      <td className="py-3 px-4 text-foreground">{invoice.customerName}</td>
                      <td className="py-3 px-4 text-foreground">{invoice.orderNumber}</td>
                      <td className="py-3 px-4 text-foreground font-semibold">₨{invoice.amount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-muted-foreground">{invoice.date}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(invoice.status)}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 flex gap-2">
                        <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                          <Eye size={16} />
                          <span className="hidden sm:inline">View</span>
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                          <Download size={16} />
                          <span className="hidden sm:inline">PDF</span>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
