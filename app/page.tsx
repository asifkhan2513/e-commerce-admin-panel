"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardOverview } from "@/components/dashboard-overview"
import { ProductsPage } from "@/components/products-page"
import { OrdersPage } from "@/components/orders-page"
import { PaymentsPage } from "@/components/payments-page"
import { CustomersPage } from "@/components/customers-page"
import { InvoicesPage } from "@/components/invoices-page"
import { MessagesPage } from "@/components/messages-page"
import { SalesReportPage } from "@/components/sales-report-page"
import { ProductReportPage } from "@/components/product-report-page"
import { DiscountPage } from "@/components/discount-page"
import { SettingsPage } from "@/components/settings-page"
import { useState } from "react"

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState("overview")
  const [isLoggedOut, setIsLoggedOut] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case "products":
        return <ProductsPage />
      case "orders":
        return <OrdersPage />
      case "payments":
        return <PaymentsPage />
      case "customers":
        return <CustomersPage />
      case "invoices":
        return <InvoicesPage />
      case "messages":
        return <MessagesPage />
      case "sales-report":
        return <SalesReportPage />
      case "product-report":
        return <ProductReportPage />
      case "discount":
        return <DiscountPage />
      case "settings":
        return <SettingsPage />
      default:
        return <DashboardOverview />
    }
  }

  if (isLoggedOut) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-foreground">You have been logged out</h1>
          <button
            onClick={() => {
              setIsLoggedOut(false)
              setCurrentPage("overview")
            }}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Login Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout currentPage={currentPage} onPageChange={setCurrentPage} onLogout={() => setIsLoggedOut(true)}>
      {renderPage()}
    </DashboardLayout>
  )
}
