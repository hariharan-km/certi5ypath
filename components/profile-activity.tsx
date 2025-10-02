import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, BookOpen, Trophy, Target } from "lucide-react"

export function ProfileActivity() {
  const recentActivity = [
    {
      type: "achievement",
      title: "Earned Cloud Expert Badge",
      description: "Completed 5 cloud certifications",
      timestamp: "2 hours ago",
      icon: Trophy,
      color: "text-warning",
    },
    {
      type: "study",
      title: "Completed AWS Module",
      description: "Finished Security Best Practices",
      timestamp: "1 day ago",
      icon: BookOpen,
      color: "text-primary",
    },
    {
      type: "milestone",
      title: "Reached Level 7",
      description: "Unlocked Expert tier benefits",
      timestamp: "3 days ago",
      icon: Target,
      color: "text-success",
    },
    {
      type: "exam",
      title: "Scheduled GCP Exam",
      description: "Professional Cloud Architect",
      timestamp: "5 days ago",
      icon: Calendar,
      color: "text-info",
    },
    {
      type: "study",
      title: "Study Session",
      description: "2 hours of focused learning",
      timestamp: "1 week ago",
      icon: Clock,
      color: "text-muted-foreground",
    },
  ]

  const upcomingEvents = [
    {
      title: "AWS Solutions Architect Exam",
      date: "March 10, 2024",
      time: "2:00 PM",
      type: "Exam",
    },
    {
      title: "Study Session: GCP Networking",
      date: "March 5, 2024",
      time: "7:00 PM",
      type: "Study",
    },
    {
      title: "Certification Review Meeting",
      date: "March 8, 2024",
      time: "10:00 AM",
      type: "Meeting",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentActivity.map((activity, index) => {
            const Icon = activity.icon
            return (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className={`w-8 h-8 rounded-full bg-card border flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="font-medium text-sm text-balance">{activity.title}</h4>
                  <p className="text-xs text-muted-foreground text-pretty">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
              <div className="space-y-1">
                <h4 className="font-medium text-sm text-balance">{event.title}</h4>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{event.date}</span>
                  <Clock className="w-3 h-3" />
                  <span>{event.time}</span>
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                {event.type}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle>This Month</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="text-xl font-bold text-primary">24h</div>
              <p className="text-xs text-muted-foreground">Study Time</p>
            </div>
            <div className="p-3 rounded-lg bg-success/5 border border-success/20">
              <div className="text-xl font-bold text-success">2</div>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </div>

          <div className="text-center p-3 rounded-lg bg-warning/5 border border-warning/20">
            <div className="text-xl font-bold text-warning">85%</div>
            <p className="text-xs text-muted-foreground">Goal Achievement</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
