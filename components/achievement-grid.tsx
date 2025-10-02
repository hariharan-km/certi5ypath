import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function AchievementGrid() {
  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first certification",
      icon: "🎯",
      progress: 100,
      maxProgress: 1,
      xpReward: 100,
      unlocked: true,
      category: "Milestone",
    },
    {
      id: 2,
      title: "Cloud Explorer",
      description: "Complete 3 cloud certifications",
      icon: "☁️",
      progress: 3,
      maxProgress: 3,
      xpReward: 250,
      unlocked: true,
      category: "Specialty",
    },
    {
      id: 3,
      title: "Speed Learner",
      description: "Complete a certification in under 30 days",
      icon: "⚡",
      progress: 1,
      maxProgress: 1,
      xpReward: 200,
      unlocked: true,
      category: "Performance",
    },
    {
      id: 4,
      title: "Dedication",
      description: "Study for 7 consecutive days",
      icon: "🔥",
      progress: 5,
      maxProgress: 7,
      xpReward: 150,
      unlocked: false,
      category: "Consistency",
    },
    {
      id: 5,
      title: "Knowledge Seeker",
      description: "Complete 10 certifications",
      icon: "📚",
      progress: 6,
      maxProgress: 10,
      xpReward: 500,
      unlocked: false,
      category: "Milestone",
    },
    {
      id: 6,
      title: "Perfect Score",
      description: "Get 100% on any certification exam",
      icon: "💯",
      progress: 0,
      maxProgress: 1,
      xpReward: 300,
      unlocked: false,
      category: "Performance",
    },
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Milestone":
        return "bg-primary/10 text-primary"
      case "Specialty":
        return "bg-info/10 text-info"
      case "Performance":
        return "bg-warning/10 text-warning"
      case "Consistency":
        return "bg-success/10 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
        <p className="text-sm text-muted-foreground">
          Unlock achievements by completing certifications and reaching milestones
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg border transition-all ${
                achievement.unlocked ? "bg-card border-primary/20 shadow-sm" : "bg-muted/30 border-muted opacity-60"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <h4 className="font-semibold text-balance">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground text-pretty">{achievement.description}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={getCategoryColor(achievement.category)}>
                  {achievement.category}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progress</span>
                  <span className="font-medium">
                    {achievement.progress}/{achievement.maxProgress}
                  </span>
                </div>
                <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>+{achievement.xpReward} XP</span>
                  {achievement.unlocked && (
                    <Badge variant="secondary" className="bg-success/10 text-success text-xs">
                      Unlocked
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
