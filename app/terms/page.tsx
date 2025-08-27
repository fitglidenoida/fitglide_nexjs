import { Metadata } from 'next'
import Link from 'next/link'
import { FileText, AlertTriangle, Shield, Users, CreditCard, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms & Conditions - FitGlide',
  description: 'Read FitGlide\'s terms and conditions. Understand your rights and responsibilities when using our fitness app and services.',
}

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Terms & Conditions</h1>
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
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms and Conditions ("Terms") govern your use of the FitGlide mobile application and related services ("Service") operated by FitGlide ("we," "our," or "us").
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.
            </p>
          </section>

          {/* Service Description */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Service Description</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              FitGlide is a comprehensive fitness and wellness application that provides:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Personalized workout tracking and planning</li>
              <li>Health metrics monitoring and analysis</li>
              <li>Social fitness features and challenges</li>
              <li>Integration with third-party fitness platforms</li>
              <li>Wellness recommendations and guidance</li>
              <li>Community features and support</li>
            </ul>
          </section>

          {/* User Accounts */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              User Accounts
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Account Creation</h3>
                <p className="text-gray-700 leading-relaxed">
                  To use certain features of the Service, you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Account Responsibilities</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Provide accurate and complete information</li>
                  <li>Keep your account credentials secure</li>
                  <li>Notify us immediately of any unauthorized use</li>
                  <li>You must be at least 13 years old to create an account</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Account Termination</h3>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to terminate or suspend your account at any time for violations of these Terms or for any other reason at our sole discretion.
                </p>
              </div>
            </div>
          </section>

          {/* Acceptable Use */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              Acceptable Use
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">You agree not to:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Upload or transmit harmful, offensive, or inappropriate content</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with or disrupt the Service</li>
                  <li>Use automated systems to access the Service</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Health and Safety</h3>
                <p className="text-gray-700 leading-relaxed">
                  The Service is not a substitute for professional medical advice. Always consult with healthcare professionals before starting any fitness program, especially if you have health conditions.
                </p>
              </div>
            </div>
          </section>

          {/* Subscription and Payments */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-blue-600" />
              Subscription and Payments
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Premium Features</h3>
                <p className="text-gray-700 leading-relaxed">
                  Some features of the Service may require a paid subscription. Subscription fees are billed in advance on a recurring basis.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Payment Terms</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>All fees are non-refundable except as required by law</li>
                  <li>Prices may change with 30 days notice</li>
                  <li>Failed payments may result in service suspension</li>
                  <li>Subscriptions auto-renew unless cancelled</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Cancellation</h3>
                <p className="text-gray-700 leading-relaxed">
                  You may cancel your subscription at any time through your account settings or by contacting customer support. Cancellation will take effect at the end of the current billing period.
                </p>
              </div>
            </div>
          </section>

          {/* Privacy and Data */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Privacy and Data</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Your privacy is important to us. Please review our <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>, which also governs your use of the Service.
            </p>
            <p className="text-gray-700 leading-relaxed">
              By using the Service, you consent to the collection and use of your information as described in our Privacy Policy.
            </p>
          </section>

          {/* Disclaimers */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
              Disclaimers
            </h2>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Medical Disclaimer</h3>
                <p className="text-gray-700 text-sm">
                  The Service is not intended to provide medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals before making health-related decisions.
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Service Availability</h3>
                <p className="text-gray-700 text-sm">
                  We strive to provide reliable service but cannot guarantee uninterrupted availability. The Service is provided "as is" without warranties of any kind.
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Fitness Results</h3>
                <p className="text-gray-700 text-sm">
                  Individual results may vary. We do not guarantee specific fitness outcomes. Success depends on various factors including effort, consistency, and individual circumstances.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-blue-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            
            <div className="space-y-2 text-gray-700">
              <p><strong>Email:</strong> legal@fitglide.in</p>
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
