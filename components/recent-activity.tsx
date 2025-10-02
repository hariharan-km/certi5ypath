import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function RecentActivity() {
  const activities = [
    {
      type: "achievement",
      title: 'Earned "Cloud Expert" badge',
      description: "Completed 5 cloud certifications",
      time: "2 hours ago",
      points: "+50 points",
      icon: "🏆",
    },
    {
      type: "progress",
      title: "AWS Solutions Architect progress",
      description: "Completed Module 7: Security Best Practices",
      time: "1 day ago",
      points: "+25 points",
      icon: "📚",
    },
    {
      type: "milestone",
      title: "Reached Level 7",
      description: "Unlocked Expert tier benefits",
      time: "3 days ago",
      points: "+100 points",
      icon: "⭐",
    },
    {
      type: "completion",
      title: "Microsoft Azure Fundamentals",
      description: "Successfully completed certification",
      time: "1 week ago",
      points: "+200 points",
      icon: "✅",
    },
  ]

  const getActivityColor = (type: string) => {
    switch (type) {
      case "achievement":
        return "bg-warning/10 text-warning"
      case "progress":
        return "bg-primary/10 text-primary"
      case "milestone":
        return "bg-info/10 text-info"
      case "completion":
        return "bg-success/10 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest achievements and progress updates</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-muted/30">
            <div className="w-10 h-10 rounded-full bg-card border flex items-center justify-center text-lg">
              {activity.icon}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-balance">{activity.title}</h4>
                <Badge variant="secondary" className={getActivityColor(activity.type)}>
                  {activity.points}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground text-pretty">{activity.description}</p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
