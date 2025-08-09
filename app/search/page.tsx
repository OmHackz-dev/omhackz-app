"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { SearchIcon } from "lucide-react"
import { ProjectIcon } from "@/components/project-icon"
import projectsData from "@/data/projects.json"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const { projects } = projectsData

  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-center mb-8">
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={32} height={32} className="rounded-lg mr-3" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Search</h1>
        </div>

        {/* Search Input */}
        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 py-4 text-base bg-white dark:bg-gray-800 border-0 shadow-sm rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
          />
        </div>

        {/* Results */}
        <div className="space-y-3">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <Link key={project.id} href={`/project/${project.id}`}>
                <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 rounded-2xl">
                  <CardContent className="p-5">
                    <div className="flex items-center space-x-4">
                      <ProjectIcon icon={project.icon} size="small" />
                      <div className="flex-1">
                        <h3 className="text-gray-900 dark:text-white font-semibold text-base">{project.name}</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{project.description}</p>
                        <span className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full mt-2">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          ) : (
            <div className="text-center py-12">
              <SearchIcon className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-gray-500 dark:text-gray-400 text-lg font-medium mb-2">
                {searchQuery ? "No results found" : "Start searching"}
              </h3>
              <p className="text-gray-400 dark:text-gray-500 text-sm">
                {searchQuery ? "Try different keywords" : "Type to search through projects"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
