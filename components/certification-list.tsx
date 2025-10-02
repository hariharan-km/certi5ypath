import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, BookOpen, ExternalLink, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function CertificationList() {
  const certifications = [
    {
      id: 1,
      title: "AWS Solutions Architect Associate",
      provider: "Amazon Web Services",
      category: "Cloud Computing",
      progress: 85,
      status: "In Progress",
      difficulty: "Advanced",
      estimatedHours: 120,
      completedHours: 102,
      dueDate: "2024-03-15",
      examDate: "2024-03-10",
      cost: "$150",
      description: "Design and deploy scalable systems on AWS",
      modules: [
        { name: "IAM & Security", completed: true, hours: 15 },
        { name: "EC2 & Storage", completed: true, hours: 20 },
        { name: "Networking", completed: true, hours: 18 },
        { name: "Databases", completed: true, hours: 22 },
        { name: "Monitoring", completed: false, hours: 12 },
        { name: "Practice Exams", completed: false, hours: 8 },
      ],
    },
    {
      id: 2,
      title: "Google Cloud Professional Cloud Architect",
      provider: "Google Cloud",
      category: "Cloud Computing",
      progress: 45,
      status: "In Progress",
      difficulty: "Expert",
      estimatedHours: 150,
      completedHours: 68,
      dueDate: "2024-04-20",
      examDate: null,
      cost: "$200",
      description: "Design and manage Google Cloud solutions",
      modules: [
        { name: "Core Infrastructure", completed: true, hours: 25 },
        { name: "Networking", completed: true, hours: 20 },
        { name: "Security", completed: false, hours: 18 },
        { name: "Data Analytics", completed: false, hours: 22 },
        { name: "Machine Learning", completed: false, hours: 15 },
        { name: "Practice Tests", completed: false, hours: 10 },
      ],
    },
    {
      id: 3,
      title: "Microsoft Azure Fundamentals",
      provider: "Microsoft",
      category: "Cloud Computing",
      progress: 100,
      status: "Completed",
      difficulty: "Beginner",
      estimatedHours: 40,
      completedHours: 40,
      dueDate: "2024-02-10",
      examDate: "2024-02-08",
      cost: "$99",
      description: "Foundational knowledge of Azure services",
      modules: [
        { name: "Cloud Concepts", completed: true, hours: 8 },
        { name: "Core Services", completed: true, hours: 12 },
        { name: "Security & Compliance", completed: true, hours: 10 },
        { name: "Pricing & Support", completed: true, hours: 6 },
        { name: "Practice Exam", completed: true, hours: 4 },
      ],
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-success/10 text-success"
      case "Intermediate":
        return "bg-info/10 text-info"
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
      case "Not Started":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {certifications.map((cert) => (
        <Card key={cert.id} className="relative overflow-hidden">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-xl text-balance">{cert.title}</CardTitle>
                  <Badge variant="secondary" className={getStatusColor(cert.status)}>
                    {cert.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{cert.provider}</span>
                  <span>•</span>
                  <span>{cert.category}</span>
                  <span>•</span>
                  <Badge variant="secondary" className={getDifficultyColor(cert.difficulty)}>
                    {cert.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground text-pretty">{cert.description}</p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <BookOpen className="w-4 h-4 mr-2" />
                    Study Materials
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Exam
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Progress Overview */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Overall Progress</span>
                <span className="font-medium">{cert.progress}%</span>
              </div>
              <Progress value={cert.progress} className="h-2" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {cert.completedHours}h / {cert.estimatedHours}h completed
                </span>
                <span>{cert.estimatedHours - cert.completedHours}h remaining</span>
              </div>
            </div>

            {/* Key Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Due Date</p>
                  <p className="text-muted-foreground">{cert.dueDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Exam Date</p>
                  <p className="text-muted-foreground">{cert.examDate || "Not scheduled"}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">Study Hours</p>
                  <p className="text-muted-foreground">{cert.completedHours}h</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-4 h-4 text-center text-muted-foreground">$</span>
                <div>
                  <p className="font-medium">Cost</p>
                  <p className="text-muted-foreground">{cert.cost}</p>
                </div>
              </div>
            </div>

            {/* Module Progress */}
            <div className="space-y-3">
              <h4 className="font-semibold">Module Progress</h4>
              <div className="grid gap-2">
                {cert.modules.map((module, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${module.completed ? "bg-success" : "bg-muted-foreground"}`}
                      />
                      <span className="text-sm">{module.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{module.hours}h</span>
                      {module.completed && (
                        <Badge variant="secondary" className="bg-success/10 text-success text-xs">
                          Complete
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button className="flex-1">
                <BookOpen className="w-4 h-4 mr-2" />
                Continue Learning
              </Button>
              {cert.status === "In Progress" && !cert.examDate && (
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Exam
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
