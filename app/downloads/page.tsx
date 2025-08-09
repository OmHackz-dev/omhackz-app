import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink, Clock } from "lucide-react"

export default function DownloadsPage() {
  const downloads = [
    {
      name: "OmHackz App",
      description: "The official OmHackz mobile app",
      platform: "Android",
      status: "available",
      icon: "/omhackz-icon.svg",
      downloadUrl: "/get",
    },
    {
      name: "OmHackz Desktop",
      description: "Desktop version of OmHackz",
      platform: "Windows",
      status: "coming-soon",
      icon: "/omhackz-icon.svg",
      downloadUrl: "#",
    },
    {
      name: "Project Files",
      description: "Source code and project files",
      platform: "GitHub",
      status: "available",
      icon: "🗂️",
      downloadUrl: "https://github.com/omhackz-dev",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-center mb-8">
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={32} height={32} className="rounded-lg mr-3" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Downloads</h1>
        </div>

        {/* Downloads List */}
        <div className="space-y-4">
          {downloads.map((item) => (
            <Card key={item.name} className="bg-white dark:bg-gray-800 border-0 shadow-sm rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center">
                    {item.icon.startsWith("/") ? (
                      <Image
                        src={item.icon || "/placeholder.svg"}
                        alt={item.name}
                        width={48}
                        height={48}
                        className="rounded-xl"
                      />
                    ) : (
                      <span className="text-2xl">{item.icon}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 dark:text-white font-semibold text-base">{item.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{item.description}</p>
                    <div className="flex items-center mt-2">
                      <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                        {item.platform}
                      </span>
                      {item.status === "coming-soon" && (
                        <span className="text-xs text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded-full ml-2 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    {item.status === "available" ? (
                      <Link href={item.downloadUrl}>
                        <Button
                          size="sm"
                          className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-xl"
                        >
                          {item.downloadUrl.startsWith("http") ? (
                            <ExternalLink className="w-4 h-4" />
                          ) : (
                            <Download className="w-4 h-4" />
                          )}
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" disabled className="rounded-xl">
                        <Clock className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
