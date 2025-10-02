"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Zap, Trophy, Gift } from "lucide-react"
import { useState } from "react"

export function GamificationPanel() {
  const [showRewards, setShowRewards] = useState(false)

  const userStats = {
    level: 7,
    currentXP: 2847,
    nextLevelXP: 3500,
    totalPoints: 2847,
    streak: 5,
    badges: 12,
    rank: 3,
  }

  const recentRewards = [
    { type: "XP", amount: 50, reason: "Completed AWS module" },
    { type: "Badge", name: "Cloud Expert", reason: "Earned new badge" },
    { type: "XP", amount: 25, reason: "Daily study streak" },
  ]

  const progressPercent = (userStats.currentXP / userStats.nextLevelXP) * 100

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-warning/5" />
      <CardHeader className="relative">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Your Progress
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={() => setShowRewards(!showRewards)}>
            <Gift className="w-4 h-4 mr-2" />
            Rewards
          </Button>
        </div>
      </CardHeader>
      <CardContent className="relative space-y-6">
        {/* Level Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Level {userStats.level}
              </Badge>
              <span className="text-sm text-muted-foreground">Expert</span>
            </div>
            <div className="text-sm font-medium">
              {userStats.currentXP.toLocaleString()} / {userStats.nextLevelXP.toLocaleString()} XP
            </div>
          </div>
          <Progress value={progressPercent} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {(userStats.nextLevelXP - userStats.currentXP).toLocaleString()} XP to next level
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 rounded-lg bg-card/50 border">
            <div className="flex items-center justify-center gap-1 text-warning mb-1">
              <Star className="w-4 h-4" />
              <span className="font-bold">{userStats.badges}</span>
            </div>
            <p className="text-xs text-muted-foreground">Badges Earned</p>
          </div>

          <div className="text-center p-3 rounded-lg bg-card/50 border">
            <div className="flex items-center justify-center gap-1 text-success mb-1">
              <Zap className="w-4 h-4" />
              <span className="font-bold">{userStats.streak}</span>
            </div>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
        </div>

        {/* Recent Rewards */}
        {showRewards && (
          <div className="space-y-3 p-3 rounded-lg bg-muted/30 border">
            <h4 className="font-semibold text-sm">Recent Rewards</h4>
            <div className="space-y-2">
              {recentRewards.map((reward, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{reward.reason}</span>
                  <Badge variant="secondary" className="bg-success/10 text-success">
                    {reward.type === "XP" ? `+${reward.amount} XP` : reward.name}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leaderboard Position */}
        <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-center gap-2 text-primary mb-1">
            <Trophy className="w-4 h-4" />
            <span className="font-bold">#{userStats.rank}</span>
          </div>
          <p className="text-xs text-muted-foreground">Global Ranking</p>
        </div>
      </CardContent>
    </Card>
  )
}
