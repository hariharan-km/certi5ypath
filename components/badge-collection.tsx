import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function BadgeCollection() {
  const badges = [
    {
      id: 1,
      name: "Cloud Expert",
      description: "Mastered cloud technologies",
      icon: "☁️",
      rarity: "Epic",
      dateEarned: "2024-02-15",
      unlocked: true,
    },
    {
      id: 2,
      name: "Security Specialist",
      description: "Expert in cybersecurity",
      icon: "🛡️",
      rarity: "Rare",
      dateEarned: "2024-01-20",
      unlocked: true,
    },
    {
      id: 3,
      name: "Data Wizard",
      description: "Master of data analytics",
      icon: "📊",
      rarity: "Epic",
      dateEarned: "2024-01-10",
      unlocked: true,
    },
    {
      id: 4,
      name: "DevOps Champion",
      description: "Excellence in DevOps practices",
      icon: "⚙️",
      rarity: "Rare",
      dateEarned: "2023-12-05",
      unlocked: true,
    },
    {
      id: 5,
      name: "AI Pioneer",
      description: "Leading in AI/ML certifications",
      icon: "🤖",
      rarity: "Legendary",
      dateEarned: null,
      unlocked: false,
    },
    {
      id: 6,
      name: "Full Stack Master",
      description: "Complete full-stack expertise",
      icon: "💻",
      rarity: "Epic",
      dateEarned: null,
      unlocked: false,
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "bg-muted text-muted-foreground"
      case "Rare":
        return "bg-info/10 text-info"
      case "Epic":
        return "bg-primary/10 text-primary"
      case "Legendary":
        return "bg-warning/10 text-warning"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Badge Collection</CardTitle>
        <p className="text-sm text-muted-foreground">Showcase your expertise with earned badges</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-lg border text-center transition-all ${
                badge.unlocked
                  ? "bg-card border-primary/20 shadow-sm hover:shadow-md"
                  : "bg-muted/30 border-muted opacity-50"
              }`}
            >
              <div className="space-y-2">
                <div className="text-3xl mx-auto">{badge.icon}</div>
                <div>
                  <h4 className="font-semibold text-sm text-balance">{badge.name}</h4>
                  <p className="text-xs text-muted-foreground text-pretty">{badge.description}</p>
                </div>
                <Badge variant="secondary" className={getRarityColor(badge.rarity)}>
                  {badge.rarity}
                </Badge>
                {badge.unlocked && badge.dateEarned && (
                  <p className="text-xs text-muted-foreground">
                    Earned {new Date(badge.dateEarned).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
