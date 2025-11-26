"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Save, Moon, Sun, Bell, Lock, User, Store } from "lucide-react"

export function SettingsPage() {
  const [settings, setSettings] = useState({
    storeName: "MediAdmin Pharmacy",
    storeEmail: "info@mediadmin.com",
    storePhone: "+92-300-1234567",
    storeAddress: "123 Medical Street, Karachi, Pakistan",
    darkMode: false,
    emailNotifications: true,
    smsNotifications: false,
    orderAlerts: true,
    inventoryAlerts: true,
    language: "english",
    currency: "PKR",
  })

  const [savedMessage, setSavedMessage] = useState(false)

  const handleChange = (key: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleSave = () => {
    setSavedMessage(true)
    setTimeout(() => setSavedMessage(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your store settings and preferences</p>
      </div>

      {/* Store Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Store size={24} className="text-emerald-600" />
            Store Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Store Name</label>
              <Input
                value={settings.storeName}
                onChange={(e) => handleChange("storeName", e.target.value)}
                placeholder="Your store name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <Input
                value={settings.storeEmail}
                onChange={(e) => handleChange("storeEmail", e.target.value)}
                type="email"
                placeholder="Store email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <Input
                value={settings.storePhone}
                onChange={(e) => handleChange("storePhone", e.target.value)}
                placeholder="Store phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Address</label>
              <Input
                value={settings.storeAddress}
                onChange={(e) => handleChange("storeAddress", e.target.value)}
                placeholder="Store address"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun size={24} className="text-emerald-600" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div className="flex items-center gap-3">
              {settings.darkMode ? (
                <Moon size={20} className="text-blue-600" />
              ) : (
                <Sun size={20} className="text-yellow-600" />
              )}
              <div>
                <p className="font-medium text-foreground">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Toggle dark mode theme</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) => handleChange("darkMode", e.target.checked)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Language</label>
              <select
                value={settings.language}
                onChange={(e) => handleChange("language", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
              >
                <option value="english">English</option>
                <option value="urdu">Urdu</option>
                <option value="arabic">Arabic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => handleChange("currency", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground"
              >
                <option value="PKR">Pakistani Rupee (₨)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={24} className="text-emerald-600" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive notifications via email</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleChange("emailNotifications", e.target.checked)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <p className="font-medium text-foreground">SMS Notifications</p>
              <p className="text-sm text-muted-foreground">Receive SMS alerts for urgent events</p>
            </div>
            <input
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={(e) => handleChange("smsNotifications", e.target.checked)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <p className="font-medium text-foreground">Order Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified for new orders</p>
            </div>
            <input
              type="checkbox"
              checked={settings.orderAlerts}
              onChange={(e) => handleChange("orderAlerts", e.target.checked)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div>
              <p className="font-medium text-foreground">Inventory Alerts</p>
              <p className="text-sm text-muted-foreground">Alert when stock runs low</p>
            </div>
            <input
              type="checkbox"
              checked={settings.inventoryAlerts}
              onChange={(e) => handleChange("inventoryAlerts", e.target.checked)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock size={24} className="text-emerald-600" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full justify-start flex items-center gap-2 bg-transparent">
            <Lock size={18} />
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start flex items-center gap-2 bg-transparent">
            <User size={18} />
            Two-Factor Authentication
          </Button>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        {savedMessage && <p className="text-emerald-600 font-medium">Settings saved successfully!</p>}
        <Button onClick={handleSave} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
          <Save size={18} />
          Save Settings
        </Button>
      </div>
    </div>
  )
}
