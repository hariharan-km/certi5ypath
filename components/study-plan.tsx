import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, BookOpen, Target } from "lucide-react"

export function StudyPlan() {
  const todaysTasks = [
    {
      certification: "AWS Solutions Architect",
      task: "Complete Monitoring Module",
      estimatedTime: "2 hours",
      priority: "High",
      type: "Study",
    },
    {
      certification: "Google Cloud Architect",
      task: "Review Security Best Practices",
      estimatedTime: "1 hour",
      priority: "Medium",
      type: "Review",
    },
    {
      certification: "AWS Solutions Architect",
      task: "Practice Exam Questions",
      estimatedTime: "30 minutes",
      priority: "High",
      type: "Practice",
    },
  ]

  const weeklyGoals = [
    {
      goal: "Complete AWS Monitoring Module",
      progress: 75,
      dueDate: "This Friday",
    },
    {
      goal: "Schedule Google Cloud Exam",
      progress: 0,
      dueDate: "Next Week",
    },
    {
      goal: "Review 100 Practice Questions",
      progress: 45,
      dueDate: "This Sunday",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-destructive/10 text-destructive"
      case "Medium":
        return "bg-warning/10 text-warning"
      case "Low":
        return "bg-success/10 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Study":
        return <BookOpen className="w-4 h-4" />
      case "Review":
        return <Target className="w-4 h-4" />
      case "Practice":
        return <Clock className="w-4 h-4" />
      default:
        return <BookOpen className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Today's Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Today's Study Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {todaysTasks.map((task, index) => (
            <div key={index} className="p-3 rounded-lg border bg-card/50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getTypeIcon(task.type)}
                  <h4 className="font-medium text-sm text-balance">{task.task}</h4>
                </div>
                <Badge variant="secondary" className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{task.certification}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {task.estimatedTime}
                </span>
                <Button size="sm" variant="outline">
                  Start
                </Button>
              </div>
            </div>
          ))}

          <Button className="w-full bg-transparent" variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            View Full Schedule
          </Button>
        </CardContent>
      </Card>

      {/* Weekly Goals */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Goals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {weeklyGoals.map((goal, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm text-balance">{goal.goal}</h4>
                <span className="text-xs text-muted-foreground">{goal.dueDate}</span>
              </div>
              <Progress value={goal.progress} className="h-2" />
              <p className="text-xs text-muted-foreground">{goal.progress}% complete</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Study Stats */}
      <Card>
        <CardHeader>
          <CardTitle>This Week's Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="text-2xl font-bold text-primary">12h</div>
              <p className="text-xs text-muted-foreground">Study Time</p>
            </div>
            <div className="p-3 rounded-lg bg-success/5 border border-success/20">
              <div className="text-2xl font-bold text-success">3</div>
              <p className="text-xs text-muted-foreground">Modules Done</p>
            </div>
          </div>

          <div className="text-center p-3 rounded-lg bg-muted/30">
            <p className="text-sm font-medium">Daily Streak</p>
            <div className="text-2xl font-bold text-warning">5 days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
