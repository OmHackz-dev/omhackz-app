import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Smartphone, Monitor, Clock, CheckCircle } from "lucide-react"

export default function GetAppPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-pink-500">
      <div className="container mx-auto px-6 py-12 max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <Image
            src="/omhackz-icon.svg"
            alt="OmHackz"
            width={100}
            height={100}
            className="rounded-3xl mx-auto mb-6 shadow-2xl"
          />
          <h1 className="text-4xl font-bold text-white mb-4">Get OmHackz</h1>
          <p className="text-white/80 text-lg">Download the official OmHackz app</p>
        </div>

        {/* Download Options */}
        <div className="space-y-6">
          {/* Android */}
          <Card className="bg-white/10 backdrop-blur-lg border-0 shadow-xl rounded-3xl">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-green-500 p-4 rounded-2xl">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Android</h3>
                  <p className="text-white/70">Mobile App</p>
                </div>
                <div className="ml-auto">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-white/80 text-sm">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  Full project access
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  Offline support
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                  Regular updates
                </div>
              </div>

              <Button className="w-full mt-6 bg-white text-gray-900 hover:bg-gray-100 py-4 text-lg font-semibold rounded-2xl">
                <Download className="w-5 h-5 mr-2" />
                Download APK
              </Button>
            </CardContent>
          </Card>

          {/* Windows */}
          <Card className="bg-white/10 backdrop-blur-lg border-0 shadow-xl rounded-3xl">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-500 p-4 rounded-2xl">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Windows</h3>
                  <p className="text-white/70">Desktop App</p>
                </div>
                <div className="ml-auto">
                  <Clock className="w-6 h-6 text-orange-400" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-white/80 text-sm">
                  <Clock className="w-4 h-4 mr-2 text-orange-400" />
                  Enhanced desktop experience
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <Clock className="w-4 h-4 mr-2 text-orange-400" />
                  Multi-window support
                </div>
                <div className="flex items-center text-white/80 text-sm">
                  <Clock className="w-4 h-4 mr-2 text-orange-400" />
                  Keyboard shortcuts
                </div>
              </div>

              <Button
                disabled
                className="w-full mt-6 bg-white/20 text-white/50 py-4 text-lg font-semibold rounded-2xl cursor-not-allowed"
              >
                <Clock className="w-5 h-5 mr-2" />
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-white/60 text-sm">Version 1.0.0 • Made with ❤️ by OmHackz</p>
        </div>
      </div>
    </div>
  )
}
