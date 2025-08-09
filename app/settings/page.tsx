import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Palette, Info, Github } from "lucide-react"

export default function SettingsPage() {
  const settingsOptions = [
    {
      icon: Palette,
      title: "Appearance",
      description: "Customize the app theme",
      href: "/settings/appearance",
    },
    {
      icon: Github,
      title: "GitHub",
      description: "Visit our GitHub repository",
      href: "https://github.com/omhackz-dev",
      external: true,
    },
    {
      icon: Info,
      title: "About",
      description: "App version and information",
      href: "/settings/about",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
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

        {/* Settings Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400">Customize your OmHackz experience</p>
        </div>

        {/* Settings Options */}
        <div className="space-y-4">
          {settingsOptions.map((option) => (
            <Link
              key={option.title}
              href={option.href}
              {...(option.external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-xl">
                      <option.icon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white font-semibold text-base">{option.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{option.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
