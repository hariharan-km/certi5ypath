"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, MapPin, Calendar, Mail, Globe } from "lucide-react"
import { useState } from "react"

export function ProfileHeader() {
  const [isEditing, setIsEditing] = useState(false)

  const userProfile = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    title: "Senior Cloud Engineer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    joinDate: "January 2023",
    website: "alexjohnson.dev",
    bio: "Passionate cloud engineer with 5+ years of experience in AWS, Azure, and GCP. Love learning new technologies and sharing knowledge with the community.",
    level: 7,
    rank: 3,
    totalCertifications: 12,
    completedCertifications: 9,
  }

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/5" />
      <CardContent className="relative p-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar Section */}
          <div className="relative">
            <Avatar className="w-32 h-32">
              <AvatarImage src="/placeholder.svg?key=alex-profile" alt={userProfile.name} />
              <AvatarFallback className="text-2xl">AJ</AvatarFallback>
            </Avatar>
            <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full w-8 h-8">
              <Camera className="w-4 h-4" />
            </Button>
          </div>

          {/* Profile Info */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-balance">{userProfile.name}</h1>
                <p className="text-lg text-muted-foreground">{userProfile.title}</p>
                <p className="text-sm text-muted-foreground">{userProfile.company}</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Level {userProfile.level} Expert
                </Badge>
                <Badge variant="secondary" className="bg-warning/10 text-warning">
                  Rank #{userProfile.rank}
                </Badge>
              </div>
            </div>

            <p className="text-muted-foreground text-pretty leading-relaxed">{userProfile.bio}</p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <span>{userProfile.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{userProfile.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {userProfile.joinDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                <a href={`https://${userProfile.website}`} className="hover:text-primary transition-colors">
                  {userProfile.website}
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={() => setIsEditing(!isEditing)}>{isEditing ? "Save Changes" : "Edit Profile"}</Button>
              <Button variant="outline">Share Profile</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
