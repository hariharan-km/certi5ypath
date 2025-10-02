import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ExternalLink } from "lucide-react"

export function CertificationProgress() {
  const certifications = [
    {
      title: "AWS Solutions Architect",
      provider: "Amazon Web Services",
      progress: 85,
      dueDate: "2024-03-15",
      status: "In Progress",
      timeLeft: "12 days",
      difficulty: "Advanced",
    },
    {
      title: "Google Cloud Professional",
      provider: "Google Cloud",
      progress: 45,
      dueDate: "2024-04-20",
      status: "In Progress",
      timeLeft: "48 days",
      difficulty: "Expert",
    },
    {
      title: "Microsoft Azure Fundamentals",
      provider: "Microsoft",
      progress: 100,
      dueDate: "2024-02-10",
      status: "Completed",
      timeLeft: "Completed",
      difficulty: "Beginner",
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-success/10 text-success"
      case "Advanced":
        return "bg-warning/10 text-warning"
      case "Expert":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-success/10 text-success"
      case "In Progress":
        return "bg-primary/10 text-primary"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Certification Progress</CardTitle>
            <CardDescription>Track your ongoing certification journey</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <ExternalLink className="w-4 h-4 mr-2" />
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {certifications.map((cert, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-balance">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.provider}</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className={getDifficultyColor(cert.difficulty)}>
                  {cert.difficulty}
                </Badge>
                <Badge variant="secondary" className={getStatusColor(cert.status)}>
                  {cert.status}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">{cert.progress}%</span>
              </div>
              <Progress value={cert.progress} className="h-2" />
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Due {cert.dueDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{cert.timeLeft}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
