"use client"

import { useState } from "react"
import { SidebarNavigation } from "@/components/sidebar-navigation"
import { RealTimeStatus } from "@/components/real-time-status"
import { ActivityFeed } from "@/components/activity-feed"
import { AlertsSafety } from "@/components/alerts-safety"
import { HealthSummary } from "@/components/health-summary"
import { CommunicationTools } from "@/components/communication-tools"
import { RemindersScheduling } from "@/components/reminders-scheduling"
import { InsightsTrends } from "@/components/insights-trends"

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <RealTimeStatus />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Row */}
              <div className="space-y-6">
                <AlertsSafety />
                <ActivityFeed />
              </div>
              <div className="space-y-6">
                <HealthSummary />
                <CommunicationTools />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RemindersScheduling />
              <InsightsTrends />
            </div>
          </div>
        )
      case "activity":
        return <ActivityFeed />
      case "health":
        return <HealthSummary />
      case "alerts":
        return <AlertsSafety />
      case "communication":
        return <CommunicationTools />
      case "reminders":
        return <RemindersScheduling />
      case "reports":
        return <InsightsTrends />
      default:
        return <div>Section not found</div>
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <main className="flex-1 p-6 overflow-auto">
        <div className="max-w-7xl mx-auto">{renderMainContent()}</div>
      </main>

      <SidebarNavigation activeSection={activeSection} onSectionChange={setActiveSection} />
    </div>
  )
}
