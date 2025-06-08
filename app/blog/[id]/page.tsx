import { BlogPost } from "@/components/blog-post"
import { Navigation } from "@/components/navigation"

interface BlogPostPageProps {
  params: {
    id: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <>
      <Navigation />
      <BlogPost id={params.id} />
    </>
  )
}
