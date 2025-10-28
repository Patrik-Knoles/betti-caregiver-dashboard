"use client";

import { useState } from "react";
import { SidebarNavigation } from "@/components/sidebar-navigation";
import { RealTimeStatus } from "@/components/real-time-status";
import { ActivityFeed } from "@/components/activity-feed";
import { AlertsSafety } from "@/components/alerts-safety";
import { HealthSummary } from "@/components/health-summary";
import { CommunicationTools } from "@/components/communication-tools";
import { RemindersScheduling } from "@/components/reminders-scheduling";
import { InsightsTrends } from "@/components/insights-trends";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MentalHealthCard } from "@/components/mental-health-card";
import { OccupancyCard } from "@/components/occupancy-card";
import SecurityPage from "./security/page";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <RealTimeStatus />
            <MentalHealthCard />

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
              {/* Top Row */}
              <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 animate-in fade-in slide-in-from-top-4 duration-500 delay-300">
                <AlertsSafety />
                <ActivityFeed />
              </div>
              <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 animate-in fade-in slide-in-from-top-4 duration-500 delay-300">
                <HealthSummary />
                <CommunicationTools />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 animate-in fade-in slide-in-from-top-4 duration-500 delay-300">
              <RemindersScheduling />
              <InsightsTrends />
            </div>
          </div>
        );
      case "activity":
        return <ActivityFeed />;
      case "health":
        return <HealthSummary />;
      case "alerts":
        return <AlertsSafety />;
      case "communication":
        return <CommunicationTools />;
      case "reminders":
        return <RemindersScheduling />;
      case "reports":
        return <InsightsTrends />;
      case "location":
        return <OccupancyCard />;
      case "security":
        return <SecurityPage />;
      default:
        return <div>Section not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar for large screens */}
      <div className="hidden lg:block">
        <SidebarNavigation
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>

      {/* Mobile sidebar (toggleable) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-900 p-4">
            <SidebarNavigation
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Mobile header with menu button */}
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <div className="max-w-7xl mx-auto">{renderMainContent()}</div>
      </main>
    </div>
  );
}
