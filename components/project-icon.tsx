import Image from "next/image"

interface ProjectIconProps {
  icon: {
    type: "emoji" | "image"
    value: string
  }
  size?: "small" | "large"
  className?: string
}

export function ProjectIcon({ icon, size = "small", className = "" }: ProjectIconProps) {
  if (icon.type === "emoji") {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <span className={size === "large" ? "text-5xl" : "text-2xl"}>
          {icon.value}
        </span>
      </div>
    )
  }

  if (icon.type === "image") {
    const dimensions = size === "large" ? 80 : 48
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Image
          src={icon.value || "/placeholder.svg"}
          alt="Project icon"
          width={dimensions}
          height={dimensions}
          className="rounded-xl object-cover shadow-sm"
          crossOrigin="anonymous"
        />
      </div>
    )
  }

  return null
}
