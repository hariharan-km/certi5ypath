import { DashboardHeader } from "@/components/dashboard-header"
import { StatsOverview } from "@/components/stats-overview"
import { CertificationProgress } from "@/components/certification-progress"
import { RecentActivity } from "@/components/recent-activity"
import { QuickActions } from "@/components/quick-actions"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-balance">Welcome back, Alex!</h1>
          <p className="text-muted-foreground text-pretty">
            You're making great progress on your certification journey. Keep it up!
          </p>
        </div>

        {/* Stats Overview */}
        <StatsOverview />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Progress & Activity */}
          <div className="lg:col-span-2 space-y-8">
            <CertificationProgress />
            <RecentActivity />
          </div>

          {/* Right Column - Quick Actions & Achievements */}
          <div className="space-y-8">
            <QuickActions />
          </div>
        </div>
      </main>
    </div>
  )
}
