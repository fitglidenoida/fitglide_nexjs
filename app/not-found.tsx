'use client'

import Link from 'next/link'
import { Home, ArrowLeft, Search, HelpCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-yellow-500 rounded-full mx-auto flex items-center justify-center">
            <span className="text-4xl font-bold text-white">404</span>
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Home className="w-5 h-5" />
            Go to Homepage
          </Link>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/support"
              className="inline-flex items-center gap-2 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
            >
              <HelpCircle className="w-5 h-5" />
              Get Help
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </div>

        {/* Popular Pages */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/about"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              About Us
            </Link>
            <Link
              href="/support"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Support
            </Link>
            <Link
              href="/privacy"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

        {/* Search Suggestion */}
        <div className="mt-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-600">
            <Search className="w-4 h-4" />
            <span className="text-sm">
              Can't find what you're looking for? Try searching or contact our support team.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
