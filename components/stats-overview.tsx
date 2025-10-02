import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Award, Target, Zap } from "lucide-react"

export function StatsOverview() {
  const stats = [
    {
      title: "Active Certifications",
      value: "12",
      change: "+2 this month",
      icon: Award,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Completion Rate",
      value: "78%",
      change: "+12% from last month",
      icon: Target,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Total Points",
      value: "2,847",
      change: "+156 this week",
      icon: Zap,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Current Level",
      value: "Expert",
      change: "Level 7",
      icon: TrendingUp,
      color: "text-info",
      bgColor: "bg-info/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              {stat.title === "Completion Rate" && <Progress value={78} className="mt-3" />}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
