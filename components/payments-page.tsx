"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Download, DollarSign, CheckCircle, Clock, Search, Filter } from "lucide-react"

const revenueData = [
  { date: "Jan 1", revenue: 2400 },
  { date: "Jan 5", revenue: 1398 },
  { date: "Jan 10", revenue: 9800 },
  { date: "Jan 15", revenue: 3908 },
  { date: "Jan 20", revenue: 4800 },
  { date: "Jan 25", revenue: 3800 },
  { date: "Jan 30", revenue: 4300 },
]

const transactions = [
  {
    id: "TXN-001",
    customer: "John Doe",
    amount: "$1,250.00",
    method: "Credit Card",
    date: "2024-01-15",
    status: "Completed",
  },
  {
    id: "TXN-002",
    customer: "Jane Smith",
    amount: "$850.50",
    method: "Debit Card",
    date: "2024-01-14",
    status: "Completed",
  },
  {
    id: "TXN-003",
    customer: "Mike Johnson",
    amount: "$2,100.00",
    method: "Bank Transfer",
    date: "2024-01-13",
    status: "Pending",
  },
  {
    id: "TXN-004",
    customer: "Sarah Williams",
    amount: "$450.00",
    method: "Credit Card",
    date: "2024-01-12",
    status: "Completed",
  },
  {
    id: "TXN-005",
    customer: "Tom Brown",
    amount: "$1,900.00",
    method: "Bank Transfer",
    date: "2024-01-11",
    status: "Completed",
  },
]

const paymentMethods = ["All Methods", "Credit Card", "Debit Card", "Bank Transfer"]

export function PaymentsPage() {
  const [search, setSearch] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("All Status")
  const [selectedMethod, setSelectedMethod] = useState("All Methods")

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(search.toLowerCase()) || txn.customer.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = selectedStatus === "All Status" || txn.status === selectedStatus
    const matchesMethod = selectedMethod === "All Methods" || txn.method === selectedMethod
    return matchesSearch && matchesStatus && matchesMethod
  })

  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Completed",
      value: "$42,500",
      icon: CheckCircle,
      color: "text-blue-500",
    },
    {
      title: "Pending",
      value: "$2,731.89",
      icon: Clock,
      color: "text-orange-500",
    },
  ]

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

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-foreground)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-1)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <CardTitle>Recent Transactions</CardTitle>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
            <Download size={16} className="mr-2" />
            Export Report
          </Button>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by ID or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Status">All Status</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedMethod} onValueChange={setSelectedMethod}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paymentMethods.map((method) => (
                  <SelectItem key={method} value={method}>
                    {method}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((txn) => (
                  <TableRow key={txn.id}>
                    <TableCell className="font-medium">{txn.id}</TableCell>
                    <TableCell>{txn.customer}</TableCell>
                    <TableCell>{txn.amount}</TableCell>
                    <TableCell>{txn.method}</TableCell>
                    <TableCell>{txn.date}</TableCell>
                    <TableCell>
                      <Badge variant={txn.status === "Completed" ? "default" : "secondary"}>{txn.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
