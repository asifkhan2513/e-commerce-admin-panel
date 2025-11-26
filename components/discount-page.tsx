"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Percent, Plus, Trash2, Edit2, Copy, Tag, Search } from "lucide-react"

interface Discount {
  id: string
  name: string
  type: "percentage" | "fixed"
  value: number
  code?: string
  applicableTo: "all" | "specific"
  products?: string[]
  validFrom: string
  validTo: string
  status: "active" | "inactive"
  usageCount: number
}

const discountData: Discount[] = [
  {
    id: "DIS-001",
    name: "New Year Sale",
    type: "percentage",
    value: 20,
    code: "NEWYEAR20",
    applicableTo: "all",
    validFrom: "2024-01-01",
    validTo: "2024-01-31",
    status: "active",
    usageCount: 145,
  },
  {
    id: "DIS-002",
    name: "Winter Special",
    type: "percentage",
    value: 15,
    code: "WINTER15",
    applicableTo: "specific",
    products: ["Cough Syrup", "Flu Medicine"],
    validFrom: "2024-01-15",
    validTo: "2024-02-15",
    status: "active",
    usageCount: 89,
  },
  {
    id: "DIS-003",
    name: "Bulk Purchase Offer",
    type: "fixed",
    value: 500,
    code: "BULK500",
    applicableTo: "all",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    status: "active",
    usageCount: 234,
  },
  {
    id: "DIS-004",
    name: "Loyalty Reward",
    type: "percentage",
    value: 10,
    code: "LOYALTY10",
    applicableTo: "all",
    validFrom: "2024-01-01",
    validTo: "2024-12-31",
    status: "inactive",
    usageCount: 567,
  },
]

export function DiscountPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showCouponForm, setShowCouponForm] = useState(false)
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    type: "percentage",
    value: "",
    code: "",
    applicableTo: "all",
    validFrom: "",
    validTo: "",
  })

  const filteredDiscounts = discountData.filter(
    (discount) =>
      discount.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      discount.code?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddDiscount = () => {
    setFormData({
      name: "",
      type: "percentage",
      value: "",
      code: "",
      applicableTo: "all",
      validFrom: "",
      validTo: "",
    })
    setShowAddModal(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowAddModal(false)
    alert("Discount added successfully!")
  }

  const handleGenerateCoupon = () => {
    const newCode = "PROMO" + Math.random().toString(36).substring(2, 10).toUpperCase()
    setFormData({ ...formData, code: newCode })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Discounts & Coupons</h1>
          <p className="text-muted-foreground">Manage promotional discounts and coupon codes</p>
        </div>
        <Button
          onClick={handleAddDiscount}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap"
        >
          <Plus size={18} />
          Add Discount
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Discounts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">3</p>
            <p className="text-xs text-emerald-600 mt-1">Running campaigns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">1,035</p>
            <p className="text-xs text-muted-foreground mt-1">Across all coupons</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">₨2.5L</p>
            <p className="text-xs text-muted-foreground mt-1">Customer discounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Discounts List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Percent size={24} className="text-emerald-600" />
            All Discounts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-muted-foreground" />
              <Input
                placeholder="Search discounts or coupon codes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Coupon Code</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Value</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Valid Until</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Used</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDiscounts.map((discount) => (
                  <tr key={discount.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="py-3 px-4 text-foreground font-medium">{discount.name}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <code className="bg-muted px-2 py-1 rounded text-xs font-mono text-foreground">
                          {discount.code || "-"}
                        </code>
                        {discount.code && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-emerald-600 hover:bg-emerald-100 p-0 h-auto"
                            title="Copy code"
                          >
                            <Copy size={14} />
                          </Button>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 capitalize">
                        {discount.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-foreground">
                      {discount.type === "percentage" ? `${discount.value}%` : `₨${discount.value}`}
                    </td>
                    <td className="py-3 px-4 text-foreground">{discount.validTo}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          discount.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {discount.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-foreground">{discount.usageCount}</td>
                    <td className="py-3 px-4 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex items-center gap-1 bg-transparent"
                        onClick={() => setSelectedDiscount(discount)}
                      >
                        <Edit2 size={14} />
                        <span className="hidden sm:inline">Edit</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex items-center gap-1 text-destructive hover:bg-red-50 bg-transparent"
                      >
                        <Trash2 size={14} />
                        <span className="hidden sm:inline">Delete</span>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add Discount Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent size={24} className="text-emerald-600" />
                Add New Discount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Discount Name</label>
                    <Input
                      placeholder="e.g., New Year Sale"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (₨)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Value</label>
                    <Input
                      type="number"
                      placeholder={formData.type === "percentage" ? "20" : "500"}
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Coupon Code</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="e.g., NEWYEAR20"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      />
                      <Button
                        type="button"
                        onClick={handleGenerateCoupon}
                        variant="outline"
                        className="whitespace-nowrap bg-transparent"
                      >
                        <Tag size={16} /> Generate
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Valid From</label>
                    <Input
                      type="date"
                      value={formData.validFrom}
                      onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Valid To</label>
                    <Input
                      type="date"
                      value={formData.validTo}
                      onChange={(e) => setFormData({ ...formData, validTo: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Applicable To</label>
                  <select
                    value={formData.applicableTo}
                    onChange={(e) => setFormData({ ...formData, applicableTo: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
                  >
                    <option value="all">All Products</option>
                    <option value="specific">Specific Products</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3">
                  <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
                    Add Discount
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
