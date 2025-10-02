import { DashboardHeader } from "@/components/dashboard-header"
import { AchievementGrid } from "@/components/achievement-grid"
import { LevelProgress } from "@/components/level-progress"
import { BadgeCollection } from "@/components/badge-collection"
import { LeaderboardPreview } from "@/components/leaderboard-preview"

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-balance">Achievements & Rewards</h1>
          <p className="text-muted-foreground text-pretty">
            Track your progress, earn badges, and level up your certification journey
          </p>
        </div>

        {/* Level Progress */}
        <LevelProgress />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Achievements & Badges */}
          <div className="lg:col-span-2 space-y-8">
            <AchievementGrid />
            <BadgeCollection />
          </div>

          {/* Right Column - Leaderboard */}
          <div>
            <LeaderboardPreview />
          </div>
        </div>
      </main>
    </div>
  )
}
