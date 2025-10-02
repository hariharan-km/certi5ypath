import { DashboardHeader } from "@/components/dashboard-header"
import { CertificationList } from "@/components/certification-list"
import { AddCertificationDialog } from "@/components/add-certification-dialog"
import { CertificationFilters } from "@/components/certification-filters"
import { StudyPlan } from "@/components/study-plan"

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-balance">Certifications</h1>
            <p className="text-muted-foreground text-pretty">
              Track your certification progress and manage your learning journey
            </p>
          </div>
          <AddCertificationDialog />
        </div>

        {/* Filters */}
        <CertificationFilters />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Certification List */}
          <div className="lg:col-span-2">
            <CertificationList />
          </div>

          {/* Right Column - Study Plan */}
          <div>
            <StudyPlan />
          </div>
        </div>
      </main>
    </div>
  )
}
