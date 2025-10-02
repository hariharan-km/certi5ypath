import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Award, TrendingUp, Star, Zap } from "lucide-react"

export function ProfileStats() {
  const stats = [
    {
      title: "Total Certifications",
      value: "12",
      subtitle: "9 completed, 3 in progress",
      icon: Award,
      color: "text-primary",
      bgColor: "bg-primary/10",
      progress: 75,
    },
    {
      title: "Experience Points",
      value: "2,847",
      subtitle: "653 XP to next level",
      icon: Zap,
      color: "text-warning",
      bgColor: "bg-warning/10",
      progress: 81,
    },
    {
      title: "Study Streak",
      value: "5 days",
      subtitle: "Personal best: 12 days",
      icon: TrendingUp,
      color: "text-success",
      bgColor: "bg-success/10",
      progress: 42,
    },
    {
      title: "Badges Earned",
      value: "12",
      subtitle: "3 rare, 2 epic badges",
      icon: Star,
      color: "text-info",
      bgColor: "bg-info/10",
      progress: 60,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
              <Progress value={stat.progress} className="mt-3 h-1" />
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
