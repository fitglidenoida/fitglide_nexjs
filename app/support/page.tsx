import { Metadata } from 'next'
import Link from 'next/link'
import { HelpCircle, Mail, MessageCircle, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Support & FAQ - FitGlide',
  description: 'Get help with FitGlide. Find answers to common questions and contact our support team.',
}

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Support & FAQ</h1>
          </div>
          <p className="text-gray-600">
            Get help with FitGlide. Find answers to common questions and contact our support team.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Contact Methods */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Support</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Email Support</h3>
                  <p className="text-sm text-gray-600">Get help via email</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">support@fitglide.in</p>
                <p className="text-sm text-gray-600">Within 24 hours</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">In-App Chat</h3>
                  <p className="text-sm text-gray-600">Real-time support</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">Available in app</p>
                <p className="text-sm text-gray-600">Instant response</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Phone Support</h3>
                  <p className="text-sm text-gray-600">Call us directly</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">+91-XXXXXXXXXX</p>
                <p className="text-sm text-gray-600">Mon-Fri, 9AM-6PM IST</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-2">How do I get started with FitGlide?</h3>
              <p className="text-gray-700">Download the app from Google Play Store, create an account, and set up your profile with your fitness goals. The app will guide you through the initial setup process.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-2">Is FitGlide available on iOS?</h3>
              <p className="text-gray-700">FitGlide iOS app is launching on August 16th, 2025! You can pre-register to be notified when it's available on the App Store.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-2">How does the Live Cheer system work?</h3>
              <p className="text-gray-700">Live Cheer allows you to share your workouts with friends and family. They can send you real-time cheers and motivation during your fitness sessions.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-2">Can I connect my Strava account?</h3>
              <p className="text-gray-700">Yes! FitGlide integrates seamlessly with Strava. Click the 'Connect with Strava' button to link your accounts and sync your workout data.</p>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Additional Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link 
              href="/privacy" 
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 text-blue-600">🔒</div>
                <h3 className="font-semibold text-gray-900">Privacy Policy</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Learn how we protect your data and privacy
              </p>
            </Link>
            
            <Link 
              href="/terms" 
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 text-blue-600">📄</div>
                <h3 className="font-semibold text-gray-900">Terms & Conditions</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Read our terms of service and user agreement
              </p>
            </Link>
            
            <Link 
              href="/about" 
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 text-blue-600">ℹ️</div>
                <h3 className="font-semibold text-gray-900">About Us</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Learn more about FitGlide and our mission
              </p>
            </Link>
          </div>
        </section>

        {/* Back to Home */}
        <div className="pt-8 border-t mt-12">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
