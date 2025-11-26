"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { BarChart3, TrendingDown, AlertCircle, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const productPerformanceData = [
  { name: "Paracetamol", quantity: 2450, revenue: 45000, rating: 4.8 },
  { name: "Amoxicillin", quantity: 1820, revenue: 42000, rating: 4.6 },
  { name: "Cough Syrup", quantity: 1230, revenue: 28000, rating: 4.4 },
  { name: "Vitamin C", quantity: 980, revenue: 25000, rating: 4.7 },
  { name: "Antihistamine", quantity: 750, revenue: 18000, rating: 4.3 },
  { name: "Aspirin", quantity: 620, revenue: 12000, rating: 4.5 },
]

const stockStatusData = [
  { product: "Paracetamol", stock: 500, minLevel: 100, status: "good" },
  { product: "Amoxicillin", stock: 85, minLevel: 100, status: "low" },
  { product: "Cough Syrup", stock: 45, minLevel: 50, status: "critical" },
  { product: "Vitamin C", stock: 200, minLevel: 100, status: "good" },
  { product: "Antihistamine", stock: 30, minLevel: 50, status: "critical" },
  { product: "Aspirin", stock: 120, minLevel: 100, status: "good" },
]

export function ProductReportPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProducts = productPerformanceData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredStockStatus = stockStatusData.filter((item) =>
    item.product.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800"
      case "low":
        return "bg-yellow-100 text-yellow-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const bestSeller = productPerformanceData.reduce((prev, current) => (prev.revenue > current.revenue ? prev : current))

  const worstPerformer = productPerformanceData.reduce((prev, current) =>
    prev.revenue < current.revenue ? prev : current,
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Product Report</h1>
        <p className="text-muted-foreground">Analyze product performance and inventory status</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Zap size={16} className="text-emerald-600" />
              Best Seller
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-foreground">{bestSeller.name}</p>
            <p className="text-xs text-emerald-600 mt-1">₨{bestSeller.revenue.toLocaleString()} revenue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingDown size={16} className="text-red-600" />
              Worst Performer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-foreground">{worstPerformer.name}</p>
            <p className="text-xs text-red-600 mt-1">₨{worstPerformer.revenue.toLocaleString()} revenue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{productPerformanceData.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Active products</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle size={16} className="text-orange-600" />
              Low Stock Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">2</p>
            <p className="text-xs text-orange-600 mt-1">Needs reordering</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 size={24} className="text-emerald-600" />
              Product Performance by Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filteredProducts} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip formatter={(value) => `₨${value}`} />
                <Bar dataKey="revenue" fill="#10b981" name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 size={24} className="text-blue-600" />
              Product Ratings & Quantity Sold
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filteredProducts} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="rating" stroke="#06b6d4" name="Rating" yAxisId="left" />
                <Line type="monotone" dataKey="quantity" stroke="#f59e0b" name="Quantity Sold" yAxisId="right" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Stock Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle size={24} className="text-orange-600" />
            Inventory Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Current Stock</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Min Level</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStockStatus.map((item) => (
                  <tr key={item.product} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="py-3 px-4 text-foreground font-medium">{item.product}</td>
                    <td className="py-3 px-4 text-foreground">{item.stock} units</td>
                    <td className="py-3 px-4 text-foreground">{item.minLevel} units</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStockStatusColor(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="outline">
                        Reorder
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
