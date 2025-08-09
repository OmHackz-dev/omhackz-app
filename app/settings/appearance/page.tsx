"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Sun, Moon } from "lucide-react"
import { useTheme } from "@/contexts/theme-context"

export default function AppearancePage() {
  const { theme, toggleTheme } = useTheme()

  const themeOptions = [
    {
      id: "light",
      name: "Light",
      description: "Clean and bright interface",
      icon: Sun,
      active: theme === "light",
    },
    {
      id: "dark",
      name: "Dark",
      description: "Easy on the eyes in low light",
      icon: Moon,
      active: theme === "dark",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/settings">
            <Button
              variant="ghost"
              className="text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full px-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={32} height={32} className="rounded-lg" />
        </div>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Appearance</h1>
          <p className="text-gray-500 dark:text-gray-400">Choose your preferred theme</p>
        </div>

        {/* Theme Options */}
        <div className="space-y-4">
          {themeOptions.map((option) => (
            <Card
              key={option.id}
              className={`bg-white dark:bg-gray-800 border-2 transition-all duration-200 active:scale-95 rounded-2xl cursor-pointer ${
                option.active
                  ? "border-gray-900 dark:border-white shadow-md"
                  : "border-transparent shadow-sm hover:shadow-md"
              }`}
              onClick={toggleTheme}
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-xl ${
                      option.active ? "bg-gray-900 dark:bg-white" : "bg-gray-100 dark:bg-gray-700"
                    }`}
                  >
                    <option.icon
                      className={`w-6 h-6 ${
                        option.active ? "text-white dark:text-gray-900" : "text-gray-600 dark:text-gray-300"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 dark:text-white font-semibold text-base">{option.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{option.description}</p>
                  </div>
                  {option.active && (
                    <div className="w-5 h-5 bg-gray-900 dark:bg-white rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white dark:bg-gray-900 rounded-full"></div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
