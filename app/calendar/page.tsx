"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CalendarIcon, Clock, Pill, User, Dumbbell } from "lucide-react"
import Link from "next/link"
import { format, isSameDay } from "date-fns"

interface Reminder {
  id: number
  type: "medication" | "appointment" | "exercise" | "hydration" | "meal" | "checkup" | "other"
  title: string
  description: string
  date: Date
  time: string
  status: "upcoming" | "completed" | "confirmed" | "recurring"
  priority: "high" | "medium" | "low"
}

const allReminders: Reminder[] = [
  {
    id: 1,
    type: "medication",
    title: "Evening Medication",
    description: "Blood pressure medication",
    date: new Date(),
    time: "6:00 PM",
    status: "upcoming",
    priority: "high",
  },
  {
    id: 2,
    type: "appointment",
    title: "Doctor Visit - Dr. Smith",
    description: "Regular checkup",
    date: new Date(Date.now() + 86400000),
    time: "10:00 AM",
    status: "confirmed",
    priority: "high",
  },
  {
    id: 3,
    type: "exercise",
    title: "Light Walking Exercise",
    description: "15 minutes around the house",
    date: new Date(),
    time: "4:00 PM",
    status: "upcoming",
    priority: "medium",
  },
  {
    id: 4,
    type: "medication",
    title: "Morning Medication",
    description: "Daily vitamins",
    date: new Date(Date.now() + 86400000),
    time: "8:00 AM",
    status: "upcoming",
    priority: "high",
  },
  {
    id: 5,
    type: "appointment",
    title: "Physical Therapy",
    description: "Weekly session",
    date: new Date(Date.now() + 172800000),
    time: "2:00 PM",
    status: "confirmed",
    priority: "medium",
  },
]

const getIconForType = (type: string) => {
  switch (type) {
    case "medication":
      return Pill
    case "appointment":
    case "checkup":
      return User
    case "exercise":
      return Dumbbell
    default:
      return Clock
  }
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [reminders] = useState<Reminder[]>(allReminders)

  const selectedDateReminders = reminders.filter((reminder) => selectedDate && isSameDay(reminder.date, selectedDate))

  const datesWithReminders = reminders.map((r) => r.date)

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Full Calendar</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-accent" />
                Calendar View
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
                modifiers={{
                  hasReminder: datesWithReminders,
                }}
                modifiersStyles={{
                  hasReminder: {
                    fontWeight: "bold",
                    textDecoration: "underline",
                  },
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "Select a date"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedDateReminders.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateReminders.map((reminder) => {
                    const Icon = getIconForType(reminder.type)
                    return (
                      <div
                        key={reminder.id}
                        className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/30"
                      >
                        <Icon className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-foreground">{reminder.title}</h4>
                            {reminder.priority === "high" && (
                              <Badge variant="destructive" className="text-xs">
                                High Priority
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mb-1">{reminder.description}</p>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs font-medium text-secondary">{reminder.time}</span>
                            <Badge variant="secondary" className="text-xs ml-auto">
                              {reminder.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No reminders scheduled for this date</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Upcoming Reminders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reminders
                .sort((a, b) => a.date.getTime() - b.date.getTime())
                .map((reminder) => {
                  const Icon = getIconForType(reminder.type)
                  return (
                    <div
                      key={reminder.id}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border bg-muted/30"
                    >
                      <Icon className="h-5 w-5 text-secondary flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-foreground">{reminder.title}</h4>
                        <p className="text-xs text-muted-foreground">{reminder.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <CalendarIcon className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{format(reminder.date, "MMM d, yyyy")}</span>
                          <Clock className="h-3 w-3 text-muted-foreground ml-2" />
                          <span className="text-xs font-medium text-secondary">{reminder.time}</span>
                        </div>
                      </div>
                      <Badge variant={reminder.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                        {reminder.status}
                      </Badge>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
