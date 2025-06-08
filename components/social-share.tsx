"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Linkedin, Link2, Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SocialShareProps {
  url: string
  title: string
  vertical?: boolean
}

export function SocialShare({ url, title, vertical = false }: SocialShareProps) {
  const { toast } = useToast()

  const shareLinks = [
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      color: "hover:bg-blue-500 hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: "hover:bg-blue-700 hover:text-white",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: "hover:bg-blue-600 hover:text-white",
    },
    {
      name: "Email",
      icon: Mail,
      url: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this article: ${url}`)}`,
      color: "hover:bg-gray-600 hover:text-white",
    },
  ]

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast({
        title: "Link copied!",
        description: "The article link has been copied to your clipboard.",
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the link manually.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className={`flex ${vertical ? "flex-col" : "flex-row"} gap-2`}>
      {shareLinks.map((link) => (
        <Button
          key={link.name}
          variant="outline"
          size="sm"
          onClick={() => window.open(link.url, "_blank", "noopener,noreferrer")}
          className={`transition-colors ${link.color} ${vertical ? "justify-start" : ""}`}
        >
          <link.icon className="w-4 h-4" />
          {vertical && <span className="ml-2">{link.name}</span>}
        </Button>
      ))}
      <Button
        variant="outline"
        size="sm"
        onClick={copyToClipboard}
        className={`transition-colors hover:bg-slate-600 hover:text-white ${vertical ? "justify-start" : ""}`}
      >
        <Link2 className="w-4 h-4" />
        {vertical && <span className="ml-2">Copy Link</span>}
      </Button>
    </div>
  )
}
