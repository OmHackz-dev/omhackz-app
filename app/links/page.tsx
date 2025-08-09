import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github, Globe, Mail } from "lucide-react"

export default function LinksPage() {
  const links = [
    {
      name: "GitHub",
      description: "Source code and repositories",
      url: "https://github.com/omhackz-dev",
      icon: Github,
      color: "bg-gray-900 dark:bg-white text-white dark:text-gray-900",
    },
    {
      name: "YouTube",
      description: "@Omsarkar001",
      url: "https://youtube.com/@Omsarkar001",
      icon: Globe,
      color: "bg-red-600 text-white",
    },
    {
      name: "X (Twitter)",
      description: "@OmHackz_dev",
      url: "https://x.com/OmHackz_dev",
      icon: ExternalLink,
      color: "bg-black dark:bg-white text-white dark:text-black",
    },
    {
      name: "Website",
      description: "Official OmHackz website",
      url: "https://omhackz.vercel.app",
      icon: Globe,
      color: "bg-blue-600 text-white",
    },
    {
      name: "Contact",
      description: "Get in touch with us",
      url: "mailto:contact@omhackz.dev",
      icon: Mail,
      color: "bg-green-600 text-white",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-md">
        {/* Header */}
        <div className="flex items-center justify-center mb-8">
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={32} height={32} className="rounded-lg mr-3" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Links</h1>
        </div>

        {/* Links List */}
        <div className="space-y-3">
          {links.map((link) => (
            <Link key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 rounded-2xl">
                <CardContent className="p-5">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl ${link.color}`}>
                      <link.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white font-semibold text-base">{link.name}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{link.description}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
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
