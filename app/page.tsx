import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"
import { ProjectIcon } from "@/components/project-icon"
import projectsData from "@/data/projects.json"

export default function HomePage() {
  const { projects } = projectsData

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Image src="/omhackz-icon.svg" alt="OmHackz" width={40} height={40} className="rounded-lg" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">OmHackz</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Projects Hub</p>
            </div>
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              <Settings className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </Button>
          </Link>
        </div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-3 gap-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/project/${project.id}`}>
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 rounded-2xl">
                <CardContent className="p-5 text-center">
                  <div className="mb-3">
                    <ProjectIcon icon={project.icon} size="small" />
                  </div>
                  <h3 className="text-gray-900 dark:text-white font-medium text-xs leading-tight">{project.name}</h3>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{project.category}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-10">
          <p className="text-gray-400 dark:text-gray-500 text-sm">Tap any project to explore</p>
        </div>
      </div>
    </div>
  )
}
