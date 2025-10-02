import { DashboardHeader } from "@/components/dashboard-header"
import { ProfileHeader } from "@/components/profile-header"
import { ProfileStats } from "@/components/profile-stats"
import { ProfileSettings } from "@/components/profile-settings"
import { ProfileActivity } from "@/components/profile-activity"
import { ProfilePreferences } from "@/components/profile-preferences"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Profile Header */}
        <ProfileHeader />

        {/* Profile Stats */}
        <ProfileStats />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Settings & Preferences */}
          <div className="lg:col-span-2 space-y-8">
            <ProfileSettings />
            <ProfilePreferences />
          </div>

          {/* Right Column - Activity */}
          <div>
            <ProfileActivity />
          </div>
        </div>
      </main>
    </div>
  )
}
