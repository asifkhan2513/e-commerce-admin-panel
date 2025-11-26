"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageSquare, Send, AlertCircle, CheckCircle2, Clock, Search } from "lucide-react"

interface Message {
  id: string
  type: "complaint" | "order" | "inquiry"
  customerName: string
  subject: string
  message: string
  date: string
  status: "new" | "responded" | "resolved"
  priority: "high" | "medium" | "low"
}

const messagesData: Message[] = [
  {
    id: "MSG-001",
    type: "complaint",
    customerName: "Ahmed Hassan",
    subject: "Damaged Medicine Received",
    message: "I received a damaged antibiotic bottle. Please send a replacement.",
    date: "2024-01-16",
    status: "new",
    priority: "high",
  },
  {
    id: "MSG-002",
    type: "order",
    customerName: "Fatima Khan",
    subject: "Order Delivery Inquiry",
    message: "When will my order #1002 be delivered?",
    date: "2024-01-16",
    status: "responded",
    priority: "medium",
  },
  {
    id: "MSG-003",
    type: "inquiry",
    customerName: "Mohamed Ali",
    subject: "Product Information Request",
    message: "Do you have vitamins in stock? Which brands do you carry?",
    date: "2024-01-15",
    status: "resolved",
    priority: "low",
  },
  {
    id: "MSG-004",
    type: "complaint",
    customerName: "Layla Ibrahim",
    subject: "Missing Item in Order",
    message: "Order #1004 is missing one prescribed medicine.",
    date: "2024-01-15",
    status: "new",
    priority: "high",
  },
]

export function MessagesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  const filteredMessages = messagesData.filter((msg) => {
    const matchesSearch =
      msg.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || msg.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "new":
        return <AlertCircle size={16} className="text-orange-500" />
      case "responded":
        return <Clock size={16} className="text-blue-500" />
      case "resolved":
        return <CheckCircle2 size={16} className="text-green-500" />
      default:
        return null
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Messages & Complaints</h1>
        <p className="text-muted-foreground">Manage customer messages and complaints</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare size={24} className="text-emerald-600" />
                Messages ({filteredMessages.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search size={20} className="absolute left-3 top-3 text-muted-foreground" />
                    <Input
                      placeholder="Search messages..."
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
                    <option value="new">New</option>
                    <option value="responded">Responded</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>

                {/* Messages List */}
                <div className="space-y-2">
                  {filteredMessages.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => setSelectedMessage(msg)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors ${
                        selectedMessage?.id === msg.id
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {getStatusIcon(msg.status)}
                            <h3 className="font-semibold text-foreground">{msg.customerName}</h3>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(msg.priority)}`}
                            >
                              {msg.priority}
                            </span>
                          </div>
                          <p className="text-sm text-foreground font-medium">{msg.subject}</p>
                          <p className="text-xs text-muted-foreground mt-1">{msg.date}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message Detail */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Message Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMessage ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Customer</p>
                    <p className="text-foreground font-semibold">{selectedMessage.customerName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Subject</p>
                    <p className="text-foreground">{selectedMessage.subject}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Type</p>
                    <p className="text-foreground capitalize">{selectedMessage.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Status</p>
                    <p className="text-foreground capitalize">{selectedMessage.status}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Priority</p>
                    <p className="text-foreground capitalize">{selectedMessage.priority}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Message</p>
                    <p className="text-foreground text-sm bg-muted p-3 rounded-lg mt-1">{selectedMessage.message}</p>
                  </div>
                  <Button className="w-full flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
                    <Send size={16} />
                    Send Reply
                  </Button>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
                  <p>Select a message to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
