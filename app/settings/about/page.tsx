import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Smartphone, Code, Heart } from "lucide-react"

export default function AboutPage() {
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

        {/* App Info */}
        <div className="text-center mb-8">
          <Image src="/omhackz-icon.svg" alt="OmHackz" width={80} height={80} className="rounded-2xl mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">OmHackz</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-1">Projects Hub</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">Version 1.0.0</p>
        </div>

        {/* Info Cards */}
        <div className="space-y-4">
          <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-xl">
                  <Smartphone className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold">Platform</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Progressive Web App</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl">
                  <Code className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold">Built with</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Next.js & React</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-0 shadow-sm rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-red-100 dark:bg-red-900 p-3 rounded-xl">
                  <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold">Made with</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Love by OmHackz</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Description */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            OmHackz is your personal projects hub, designed to showcase and organize all your creative work in one
            beautiful, accessible place.
          </p>
        </div>
      </div>
    </div>
  )
}
