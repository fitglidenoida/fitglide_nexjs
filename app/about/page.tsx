import { Metadata } from 'next'
import Link from 'next/link'
import { 
  Heart, 
  Target, 
  Users, 
  Award, 
  Globe, 
  Zap,
  TrendingUp,
  Shield,
  Star
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - FitGlide',
  description: 'Learn about FitGlide\'s mission to revolutionize fitness in India. Discover our story, values, and commitment to making fitness accessible to everyone.',
}

export default function AboutPage() {
  const stats = [
    { number: "50,000+", label: "Active Users", icon: <Users className="w-6 h-6" /> },
    { number: "1M+", label: "Workouts Tracked", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "100+", label: "Cities Covered", icon: <Globe className="w-6 h-6" /> },
    { number: "4.8★", label: "App Rating", icon: <Star className="w-6 h-6" /> }
  ]

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Wellness First",
      description: "We believe in holistic wellness that combines physical fitness with mental well-being, following traditional Indian wisdom."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Accessibility",
      description: "Making fitness accessible to everyone, regardless of their location, background, or fitness level."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Building a supportive community where users can motivate each other and share their fitness journey."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Privacy & Security",
      description: "Protecting user data and ensuring privacy while providing personalized fitness experiences."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-yellow-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="text-yellow-300">FitGlide</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Revolutionizing fitness in India by combining traditional wellness wisdom with modern technology
            </p>
            <div className="flex justify-center">
              <Link 
                href="/" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Join Our Mission
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="text-blue-600">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                At FitGlide, we're on a mission to make fitness accessible, enjoyable, and sustainable for every Indian. We believe that fitness should be a way of life, not just a temporary goal.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                By combining the wisdom of traditional Indian wellness practices with cutting-edge technology, we're creating a fitness experience that's uniquely suited to Indian lifestyles and preferences.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our goal is to build a community of 10 million+ Indians who are committed to their health and wellness journey, supporting each other every step of the way.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Holistic Wellness</h3>
                    <p className="text-gray-600">
                      We focus on complete wellness - physical, mental, and spiritual - following traditional Indian principles.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
                    <p className="text-gray-600">
                      Leveraging the latest technology to create personalized, engaging fitness experiences.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
                    <p className="text-gray-600">
                      Building a supportive network where users motivate and inspire each other.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at FitGlide
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-yellow-500 rounded-full flex items-center justify-center text-white">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-yellow-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join the Fitness Revolution
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Be part of India's biggest fitness movement. Download FitGlide today and start your wellness journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://play.google.com/store/apps/details?id=com.trailblazewellness.fitglide"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Download for Android
            </a>
            <Link
              href="/support"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Back to Home */}
      <div className="py-8 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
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
