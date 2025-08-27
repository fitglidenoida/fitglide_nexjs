'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Calendar, ArrowLeft, Share2, Clock } from 'lucide-react'

interface BlogPost {
  id: number
  documentId: string
  title: string
  slug: string
  content: Array<{
    type: string
    children: Array<{
      text: string
      type: string
    }>
  }>
  meta_description: string
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export default function BlogPostPage() {
  const params = useParams()
  const [blog, setBlog] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (params.slug) {
      fetchBlogPost(params.slug as string)
    }
  }, [params.slug])

  const fetchBlogPost = async (slug: string) => {
    try {
      const response = await fetch(
        `https://admin.fitglide.in/api/blogs?filters[slug][$eq]=${slug}`
      )
      const data = await response.json()
      
      if (data.data && data.data.length > 0) {
        setBlog(data.data[0])
      } else {
        setError('Blog post not found')
      }
    } catch (error) {
      console.error('Error fetching blog post:', error)
      setError('Failed to load blog post')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const sharePost = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        text: blog?.meta_description,
        url: window.location.href
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blog post...</p>
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-semibold text-gray-700 mb-2">Blog Post Not Found</h1>
          <p className="text-gray-500 mb-6">{error || 'The blog post you\'re looking for doesn\'t exist.'}</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Header */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {blog.title}
            </h1>

            <div className="flex items-center gap-6 text-white/80 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {formatDate(blog.publishedAt)}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {Math.ceil(blog.content.reduce((acc, block) => 
                  acc + block.children.reduce((sum, child) => sum + child.text.split(' ').length, 0), 0
                ) / 200)} min read
              </div>
            </div>

            <p className="text-xl text-white/90 leading-relaxed">
              {blog.meta_description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Content */}
            <div className="p-8">
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-800 leading-relaxed">
                  {blog.content.map((block, index) => (
                    <div key={index} className="mb-4">
                      {block.children.map((child, childIndex) => (
                        <span key={childIndex}>{child.text}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Share Button */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <button
                  onClick={sharePost}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                >
                  <Share2 className="w-4 h-4" />
                  Share this post
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">More from FitGlide</h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-lg font-semibold"
          >
            View All Blog Posts
            <ArrowLeft className="w-5 h-5 rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  )
}
