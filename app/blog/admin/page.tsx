'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Eye, 
  Calendar,
  ArrowLeft,
  Upload,
  Image as ImageIcon
} from 'lucide-react'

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

interface BlogForm {
  title: string
  content: string
  meta_description: string
  thumbnail: File | null
}

interface BlogContentBlock {
  type: string
  children: Array<{
    text: string
    type: string
  }>
}

export default function BlogAdminPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<BlogForm>({
    title: '',
    content: '',
    meta_description: '',
    thumbnail: null
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const response = await fetch(`https://admin.fitglide.in/api/blogs?sort=publishedAt:desc`)
      const data = await response.json()
      setBlogs(data.data || [])
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: keyof BlogForm, value: string | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      // Convert plain text content to blocks format
      const contentBlocks: BlogContentBlock[] = formData.content.split('\n\n').map(paragraph => ({
        type: 'paragraph',
        children: [{
          text: paragraph.trim(),
          type: 'text'
        }]
      })).filter(block => block.children[0].text.length > 0)

      const blogData = {
        title: formData.title,
        content: contentBlocks,
        meta_description: formData.meta_description
      }

      const url = editingBlog 
        ? `https://admin.fitglide.in/api/blogs/${editingBlog.id}`
        : `https://admin.fitglide.in/api/blogs`

      const response = await fetch(url, {
        method: editingBlog ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(blogData)
      })

      if (response.ok) {
        setFormData({
          title: '',
          content: '',
          meta_description: '',
          thumbnail: null
        })
        setEditingBlog(null)
        setShowForm(false)
        fetchBlogs()
      } else {
        throw new Error('Failed to save blog')
      }
    } catch (error) {
      console.error('Error saving blog:', error)
      alert('Failed to save blog. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (blog: BlogPost) => {
    setEditingBlog(blog)
    // Convert blocks content back to plain text
    const plainTextContent = blog.content
      .map(block => block.children.map(child => child.text).join(' '))
      .join('\n\n')
    
    setFormData({
      title: blog.title,
      content: plainTextContent,
      meta_description: blog.meta_description,
      thumbnail: null
    })
    setShowForm(true)
  }

  const handleDelete = async (blogId: number) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      const response = await fetch(
        `https://admin.fitglide.in/api/blogs/${blogId}`,
        { method: 'DELETE' }
      )

      if (response.ok) {
        fetchBlogs()
      } else {
        throw new Error('Failed to delete blog')
      }
    } catch (error) {
      console.error('Error deleting blog:', error)
      alert('Failed to delete blog. Please try again.')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blogs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Header */}
      <section className="py-12 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600">
        <div className="max-w-6xl mx-auto">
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

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Blog <span className="bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Admin</span>
            </h1>
            <p className="text-xl text-white/90">
              Manage your blog posts and create new content
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Blog Posts</h2>
          <button
            onClick={() => {
              setEditingBlog(null)
              setFormData({
                title: '',
                content: '',
                meta_description: '',
                thumbnail: null
              })
              setShowForm(true)
            }}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            <Plus className="w-5 h-5" />
            New Blog Post
          </button>
        </div>

        {/* Blog Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800">
                {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter blog title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Description *
                </label>
                <textarea
                  required
                  value={formData.meta_description}
                  onChange={(e) => handleInputChange('meta_description', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter a brief description..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content *
                </label>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => handleInputChange('content', e.target.value)}
                  rows={12}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  placeholder="Enter blog content (HTML supported)..."
                />
                <p className="text-sm text-gray-500 mt-1">
                  You can use HTML tags for formatting (e.g., &lt;p&gt;, &lt;h2&gt;, &lt;strong&gt;)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thumbnail Image
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleInputChange('thumbnail', e.target.files?.[0] || null)}
                    className="hidden"
                    id="thumbnail-upload"
                  />
                  <label
                    htmlFor="thumbnail-upload"
                    className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors duration-300 cursor-pointer"
                  >
                    <Upload className="w-5 h-5" />
                    Choose Image
                  </label>
                  {formData.thumbnail && (
                    <span className="text-sm text-gray-600">
                      {formData.thumbnail.name}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50"
                >
                  <Save className="w-5 h-5" />
                  {saving ? 'Saving...' : (editingBlog ? 'Update Post' : 'Create Post')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Blog List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {blogs.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No blog posts yet</h3>
              <p className="text-gray-500 mb-6">Create your first blog post to get started!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Published</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {blogs.map((blog) => (
                    <tr key={blog.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                                                   <h4 className="text-sm font-medium text-gray-900">{blog.title}</h4>
                         <p className="text-sm text-gray-500 mt-1">
                           {blog.meta_description.substring(0, 60)}...
                         </p>
                        </div>
                      </td>
                                             <td className="px-6 py-4 text-sm text-gray-500">
                         <div className="flex items-center gap-1">
                           <Calendar className="w-4 h-4" />
                           {formatDate(blog.publishedAt)}
                         </div>
                       </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                                                     <Link
                             href={`/blog/${blog.slug}`}
                             target="_blank"
                             className="text-blue-600 hover:text-blue-700"
                             title="View"
                           >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleEdit(blog)}
                            className="text-green-600 hover:text-green-700"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(blog.id)}
                            className="text-red-600 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
