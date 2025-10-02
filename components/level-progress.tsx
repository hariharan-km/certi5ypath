import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Star, Zap, Trophy } from "lucide-react"

export function LevelProgress() {
  const currentLevel = 7
  const currentXP = 2847
  const nextLevelXP = 3500
  const progressPercent = (currentXP / nextLevelXP) * 100

  const levelBenefits = [
    "Access to Expert-level certifications",
    "Priority support",
    "Exclusive community features",
    "Advanced analytics dashboard",
  ]

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-warning/5" />
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-2xl">Level {currentLevel} - Expert</CardTitle>
              <p className="text-muted-foreground">Keep learning to reach Master level</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <Star className="w-4 h-4 mr-1" />
            {currentXP.toLocaleString()} XP
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Progress to Level {currentLevel + 1}</span>
            <span className="font-medium">
              {currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP
            </span>
          </div>
          <Progress value={progressPercent} className="h-3" />
          <p className="text-xs text-muted-foreground">
            {(nextLevelXP - currentXP).toLocaleString()} XP needed for next level
          </p>
        </div>

        {/* Level Benefits */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Current Benefits
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {levelBenefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Next Level Rewards</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-warning rounded-full" />
                Master certification access
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-warning rounded-full" />
                +500 bonus XP multiplier
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-warning rounded-full" />
                Exclusive Master badge
              </li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
