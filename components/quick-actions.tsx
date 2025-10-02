import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, BookOpen, Trophy, Users, Target } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Add Certification",
      description: "Start tracking a new certification",
      icon: Plus,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Study Session",
      description: "Continue your learning",
      icon: BookOpen,
      color: "text-info",
      bgColor: "bg-info/10",
    },
    {
      title: "View Achievements",
      description: "See your badges and rewards",
      icon: Trophy,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Join Community",
      description: "Connect with other learners",
      icon: Users,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks to keep you moving forward</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button key={index} variant="ghost" className="w-full justify-start h-auto p-4">
                <div className={`w-10 h-10 rounded-lg ${action.bgColor} flex items-center justify-center mr-3`}>
                  <Icon className={`w-5 h-5 ${action.color}`} />
                </div>
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-sm text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            )
          })}
        </CardContent>
      </Card>

      {/* Current Goal */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Current Goal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="text-sm font-medium">Complete AWS Solutions Architect</div>
            <div className="text-xs text-muted-foreground">Target: March 15, 2024</div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
            </div>
            <div className="text-xs text-muted-foreground">85% complete • 12 days remaining</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
