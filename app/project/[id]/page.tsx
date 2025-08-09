import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Clock } from "lucide-react"
import { ProjectIcon } from "@/components/project-icon"
import projectsData from "@/data/projects.json"

interface ProjectPageProps {
  params: {
    id: string
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projectsData.projects.find((p) => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="ghost" className="text-gray-700 hover:bg-gray-200 rounded-full px-3">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={32} height={32} className="rounded-lg" />
        </div>

        {/* Project Details */}
        <Card className="bg-white border-0 shadow-sm rounded-3xl">
          <CardHeader className="text-center pb-6 pt-8">
            <div className="mb-4">
              <ProjectIcon icon={project.icon} size="large" />
            </div>
            <CardTitle className="text-2xl text-gray-900 mb-2">{project.name}</CardTitle>
            <CardDescription className="text-gray-500 text-sm font-medium bg-gray-100 px-3 py-1 rounded-full inline-block">
              {project.category}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 px-8 pb-8">
            <div className="text-center">
              <p className="text-gray-600 text-base leading-relaxed">{project.description}</p>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              {project.url === "#" ? (
                <Button
                  disabled
                  className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 py-4 text-base font-medium rounded-2xl shadow-sm cursor-not-allowed"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Coming Soon
                </Button>
              ) : (
                <Button
                  asChild
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 text-base font-medium rounded-2xl shadow-sm"
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit Project
                  </a>
                </Button>
              )}
            </div>

            {/* Project Info */}
            <div className="bg-gray-50 rounded-2xl p-5 mt-6">
              <h4 className="text-gray-900 font-medium mb-2 text-sm">About this project</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Click "Visit Project" to open this project in your browser. Make sure you have an internet connection
                for the best experience.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
