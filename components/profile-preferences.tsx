"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

export function ProfilePreferences() {
  const [preferences, setPreferences] = useState({
    studyReminders: true,
    dailyGoal: 2,
    preferredStudyTime: "morning",
    difficultyPreference: "advanced",
    autoSchedule: false,
    weekendStudy: true,
    focusAreas: ["cloud", "security", "devops"],
  })

  const focusAreaOptions = [
    { id: "cloud", label: "Cloud Computing" },
    { id: "security", label: "Cybersecurity" },
    { id: "devops", label: "DevOps" },
    { id: "data", label: "Data Analytics" },
    { id: "ai", label: "AI/ML" },
    { id: "networking", label: "Networking" },
    { id: "project", label: "Project Management" },
    { id: "development", label: "Software Development" },
  ]

  const toggleFocusArea = (areaId: string) => {
    setPreferences((prev) => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(areaId)
        ? prev.focusAreas.filter((id) => id !== areaId)
        : [...prev.focusAreas, areaId],
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Learning Preferences</CardTitle>
        <CardDescription>Customize your learning experience and study habits</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Study Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Study Settings</h3>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Study Reminders</Label>
              <p className="text-sm text-muted-foreground">Get daily reminders to study</p>
            </div>
            <Switch
              checked={preferences.studyReminders}
              onCheckedChange={(checked) => setPreferences({ ...preferences, studyReminders: checked })}
            />
          </div>

          <div className="space-y-3">
            <Label>Daily Study Goal: {preferences.dailyGoal} hours</Label>
            <Slider
              value={[preferences.dailyGoal]}
              onValueChange={(value) => setPreferences({ ...preferences, dailyGoal: value[0] })}
              max={8}
              min={0.5}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>30 min</span>
              <span>8 hours</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Preferred Study Time</Label>
              <Select
                value={preferences.preferredStudyTime}
                onValueChange={(value) => setPreferences({ ...preferences, preferredStudyTime: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (6-12 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12-6 PM)</SelectItem>
                  <SelectItem value="evening">Evening (6-10 PM)</SelectItem>
                  <SelectItem value="night">Night (10 PM-12 AM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Difficulty Preference</Label>
              <Select
                value={preferences.difficultyPreference}
                onValueChange={(value) => setPreferences({ ...preferences, difficultyPreference: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-schedule Study Sessions</Label>
              <p className="text-sm text-muted-foreground">Automatically create study sessions based on your goals</p>
            </div>
            <Switch
              checked={preferences.autoSchedule}
              onCheckedChange={(checked) => setPreferences({ ...preferences, autoSchedule: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekend Study</Label>
              <p className="text-sm text-muted-foreground">Include weekends in your study schedule</p>
            </div>
            <Switch
              checked={preferences.weekendStudy}
              onCheckedChange={(checked) => setPreferences({ ...preferences, weekendStudy: checked })}
            />
          </div>
        </div>

        {/* Focus Areas */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Focus Areas</h3>
          <p className="text-sm text-muted-foreground">
            Select the areas you want to focus on for personalized recommendations
          </p>

          <div className="flex flex-wrap gap-2">
            {focusAreaOptions.map((area) => (
              <Badge
                key={area.id}
                variant={preferences.focusAreas.includes(area.id) ? "default" : "secondary"}
                className={`cursor-pointer transition-colors ${
                  preferences.focusAreas.includes(area.id)
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted-foreground/20"
                }`}
                onClick={() => toggleFocusArea(area.id)}
              >
                {area.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button>Save Preferences</Button>
        </div>
      </CardContent>
    </Card>
  )
}
