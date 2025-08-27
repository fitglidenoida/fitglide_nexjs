import { Metadata } from 'next'
import Link from 'next/link'
import { Shield, Lock, Eye, Database, Users, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy - FitGlide',
  description: 'Learn how FitGlide protects your privacy and handles your personal data. Our comprehensive privacy policy ensures your data security.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
          </div>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              FitGlide ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and related services.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              By using FitGlide, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our service.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-6 h-6 text-blue-600" />
              Information We Collect
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Personal Information</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Name, email address, and phone number</li>
                  <li>Profile information (age, gender, fitness goals)</li>
                  <li>Account credentials and authentication data</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Health and Fitness Data</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Workout data and exercise history</li>
                  <li>Health metrics (steps, calories, heart rate)</li>
                  <li>Sleep patterns and wellness data</li>
                  <li>Integration data from third-party services (Strava, Apple Health, Google Fit)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Usage Information</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>App usage patterns and preferences</li>
                  <li>Device information and identifiers</li>
                  <li>Log data and analytics</li>
                  <li>Communication preferences</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Eye className="w-6 h-6 text-blue-600" />
              How We Use Your Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-medium text-gray-900">Service Provision</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Provide personalized fitness recommendations</li>
                  <li>Track your progress and achievements</li>
                  <li>Enable social features and challenges</li>
                  <li>Process payments and subscriptions</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-medium text-gray-900">Improvement & Analytics</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Improve our app and services</li>
                  <li>Analyze usage patterns and trends</li>
                  <li>Develop new features and functionality</li>
                  <li>Provide customer support</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-blue-600" />
              Data Security
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Security Measures</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Secure authentication and authorization</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and monitoring</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Your Responsibilities</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Keep your account credentials secure</li>
                  <li>Log out when using shared devices</li>
                  <li>Report suspicious activity immediately</li>
                  <li>Update your app regularly</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Access and Control</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Access your personal information</li>
                  <li>Update or correct your data</li>
                  <li>Delete your account and data</li>
                  <li>Export your data</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Communication Preferences</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Opt-out of marketing communications</li>
                  <li>Manage notification settings</li>
                  <li>Control data sharing preferences</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-blue-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            
            <div className="space-y-2 text-gray-700">
              <p><strong>Email:</strong> privacy@fitglide.in</p>
              <p><strong>Address:</strong> FitGlide Team, India</p>
              <p><strong>Website:</strong> <Link href="/" className="text-blue-600 hover:underline">https://fitglide.in</Link></p>
            </div>
          </section>

          {/* Back to Home */}
          <div className="pt-8 border-t">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
