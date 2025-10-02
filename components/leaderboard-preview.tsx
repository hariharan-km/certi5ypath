import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Medal, Award, ExternalLink } from "lucide-react"

export function LeaderboardPreview() {
  const leaderboard = [
    {
      rank: 1,
      name: "Sarah Chen",
      avatar: "/placeholder.svg?key=sarah",
      initials: "SC",
      points: 4250,
      level: 9,
      certifications: 15,
      badge: "Master",
    },
    {
      rank: 2,
      name: "Mike Rodriguez",
      avatar: "/placeholder.svg?key=mike",
      initials: "MR",
      points: 3890,
      level: 8,
      certifications: 12,
      badge: "Expert",
    },
    {
      rank: 3,
      name: "Alex Johnson",
      avatar: "/placeholder.svg?key=alex",
      initials: "AJ",
      points: 2847,
      level: 7,
      certifications: 9,
      badge: "Expert",
    },
    {
      rank: 4,
      name: "Emma Wilson",
      avatar: "/placeholder.svg?key=emma",
      initials: "EW",
      points: 2650,
      level: 7,
      certifications: 8,
      badge: "Expert",
    },
    {
      rank: 5,
      name: "David Kim",
      avatar: "/placeholder.svg?key=david",
      initials: "DK",
      points: 2340,
      level: 6,
      certifications: 7,
      badge: "Advanced",
    },
  ]

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-warning" />
      case 2:
        return <Medal className="w-5 h-5 text-muted-foreground" />
      case 3:
        return <Award className="w-5 h-5 text-warning/60" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Master":
        return "bg-warning/10 text-warning"
      case "Expert":
        return "bg-primary/10 text-primary"
      case "Advanced":
        return "bg-info/10 text-info"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Leaderboard</CardTitle>
            <p className="text-sm text-muted-foreground">Top performers this month</p>
          </div>
          <Button variant="outline" size="sm">
            <ExternalLink className="w-4 h-4 mr-2" />
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {leaderboard.map((user) => (
          <div
            key={user.rank}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              user.name === "Alex Johnson" ? "bg-primary/5 border border-primary/20" : "hover:bg-muted/50"
            }`}
          >
            <div className="flex items-center justify-center w-8">{getRankIcon(user.rank)}</div>

            <Avatar className="w-10 h-10">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-sm truncate">{user.name}</h4>
                <Badge variant="secondary" className={getBadgeColor(user.badge)}>
                  {user.badge}
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{user.points.toLocaleString()} XP</span>
                <span>•</span>
                <span>Level {user.level}</span>
                <span>•</span>
                <span>{user.certifications} certs</span>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-2 border-t">
          <p className="text-xs text-center text-muted-foreground">You're currently ranked #3 out of 247 users</p>
        </div>
      </CardContent>
    </Card>
  )
}
