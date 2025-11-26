"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  Home,
  Package,
  ShoppingCart,
  CreditCard,
  Users,
  Bell,
  Settings,
  ChevronDown,
  FileText,
  MessageSquare,
  TrendingUp,
  BarChart3,
  Percent,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
  currentPage: string
  onPageChange: (page: string) => void
  onLogout: () => void
}

export function DashboardLayout({ children, currentPage, onPageChange, onLogout }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New order #1234 placed", type: "order", time: "2 mins ago" },
    { id: 2, message: "Customer complaint from John Doe", type: "complaint", time: "15 mins ago" },
    { id: 3, message: "Low stock alert: Paracetamol", type: "alert", time: "1 hour ago" },
  ])

  const navItems = [
    { id: "overview", label: "Dashboard", icon: Home },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "customers", label: "Customers", icon: Users },
    { id: "invoices", label: "Invoices", icon: FileText },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "sales-report", label: "Sales Report", icon: TrendingUp },
    { id: "product-report", label: "Product Report", icon: BarChart3 },
    { id: "discount", label: "Discounts", icon: Percent },
  ]

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 overflow-y-auto",
          sidebarOpen ? "w-64" : "w-20",
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border flex-shrink-0">
          {sidebarOpen && <h1 className="font-bold text-lg text-sidebar-foreground">MediAdmin</h1>}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent",
                )}
                title={!sidebarOpen ? item.label : ""}
              >
                <Icon size={20} className="flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-sidebar-border flex-shrink-0">
          <div className="relative w-full" onMouseLeave={() => setUserMenuOpen(false)}>
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className={cn(
                "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
                sidebarOpen && "justify-between",
              )}
            >
              <div className="w-8 h-8 rounded-full bg-sidebar-primary flex-shrink-0" />
              {sidebarOpen && <ChevronDown size={16} />}
            </button>
            {userMenuOpen && sidebarOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground flex items-center gap-2">
                  <span className="w-4 h-4">👤</span> Profile
                </button>
                <button
                  onClick={() => {
                    onPageChange("settings")
                    setUserMenuOpen(false)
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground flex items-center gap-2"
                >
                  <Settings size={16} /> Settings
                </button>
                <button
                  onClick={() => {
                    onLogout()
                    setUserMenuOpen(false)
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-muted flex items-center gap-2"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between flex-shrink-0">
          <h2 className="text-xl font-semibold text-foreground">
            {navItems.find((item) => item.id === currentPage)?.label || "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="text-foreground hover:bg-muted relative"
              >
                <Bell size={20} />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-3 h-3 bg-destructive rounded-full" />
                )}
              </Button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                  <div className="p-4 border-b border-border font-semibold text-foreground">Notifications</div>
                  {notifications.length > 0 ? (
                    <div className="divide-y divide-border">
                      {notifications.map((notif) => (
                        <div key={notif.id} className="p-4 hover:bg-muted cursor-pointer transition-colors">
                          <p className="text-sm text-foreground font-medium">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">No notifications</div>
                  )}
                </div>
              )}
            </div>

            {/* Settings */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onPageChange("settings")}
              className="text-foreground hover:bg-muted"
            >
              <Settings size={20} />
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-background">
          <div className="p-4 sm:p-6">{children}</div>
        </div>
      </main>
    </div>
  )
}
