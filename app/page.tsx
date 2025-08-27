'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Play, 
  Apple, 
  Smartphone, 
  Heart, 
  Activity, 
  Users, 
  Trophy, 
  Star,
  ArrowRight,
  CheckCircle,
  Zap
} from 'lucide-react'

export default function HomePage() {



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background with Fallback */}
        <div className="absolute inset-0 z-0">
          {/* Video Background */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            onError={(e) => {
              console.error('Video error:', e);
              const target = e.target as HTMLVideoElement;
              target.style.display = 'none';
            }}
            onLoadStart={() => {
              console.log('Video loading started');
            }}
            onCanPlay={() => {
              console.log('Video can play');
            }}
            onLoadedData={() => {
              console.log('Video data loaded');
            }}
          >
            <source src="/videos/janmashtami-bg.mp4" type="video/mp4" />
            {/* Fallback content will show if video fails to load */}
          </video>
          
          {/* Fallback Gradient Overlay - Shows if video doesn't load */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-900 z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-800/40 via-purple-700/20 to-indigo-800/40 z-20" />
          
          {/* Janmashtami decorative elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-30 animate-pulse z-30"></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-blue-400 rounded-full opacity-30 animate-pulse delay-1000 z-30"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-purple-400 rounded-full opacity-40 animate-pulse delay-2000 z-30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center text-white px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 text-shadow-2xl leading-tight">
              <span className="text-white">FitGlide</span>
              <br />
              <span className="bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Now Live on iOS & Android!
              </span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl mb-4 text-white font-bold tracking-wide">
              India's First Social Fitness App - Available on Both Platforms!
            </p>
            
            <p className="text-base md:text-lg lg:text-xl mb-8 text-white/95 leading-relaxed max-w-4xl mx-auto">
              India's first comprehensive fitness app with workout tracking, period tracking, Indian meal planning, and live cheer system!
            </p>

            {/* Apps Live Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-6 mb-8 border border-green-400/30"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">🎉 Apps Now Live!</h3>
              <p className="text-lg opacity-90 text-white">Download now on iOS App Store & Google Play</p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="text-yellow-400">⭐</span>
                <span className="text-white">Join thousands of users already transforming their fitness journey!</span>
                <span className="text-yellow-400">⭐</span>
              </div>
            </motion.div>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <motion.a
                href="https://play.google.com/store/apps/details?id=com.trailblazewellness.fitglide"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Smartphone className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </motion.a>

              <motion.a
                href="https://apple.co/45lWuIj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </motion.a>
            </div>



            <p className="text-sm opacity-75 mt-4">
              Join the fitness revolution! Download now and start your journey!
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="animate-bounce">
            <ArrowRight className="w-6 h-6 text-white rotate-90" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Transform Your Life with <span className="bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">FitGlide</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              India's comprehensive fitness app - track workouts, periods, Indian meals, and cheer friends live
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* iOS App Showcase */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Now Live on <span className="bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">iOS</span> & <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Android</span>!
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience FitGlide on your iPhone, Android, and Apple Watch with enhanced features and seamless integration
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-6">iOS Exclusive Features</h3>
              <div className="space-y-4">
                {iosFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative">
                <div className="w-64 h-96 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl mx-auto shadow-2xl flex items-center justify-center">
                  <Apple className="w-32 h-32 text-white" />
                </div>
                <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                  Now Live!
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your <span className="text-yellow-300">Fitness Journey</span>?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of Indians tracking workouts, periods, and Indian meals with FitGlide on iOS & Android
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://play.google.com/store/apps/details?id=com.trailblazewellness.fitglide"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Smartphone className="w-5 h-5" />
                Download for Android
              </motion.a>
              
              <motion.a
                href="https://apple.co/45lWuIj"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Apple className="w-5 h-5" />
                Download for iOS
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">FitGlide</h3>
              <p className="text-gray-300 mb-6">
                India's own fitness revolution — track workouts, sleep, and meals the Desi way! 
                Join thousands of Indians transforming their fitness journey on iOS & Android.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/profile.php?id=61554173601251" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://x.com/fit_glide" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/fitglideindia/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-gray-300 hover:text-white transition-colors">
                    Support & FAQ
                  </Link>
                </li>
                <li>
                  <a href="https://play.google.com/store/apps/details?id=com.trailblazewellness.fitglide" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-gray-300 hover:text-white transition-colors">
                    Download Android App
                  </a>
                </li>
                <li>
                  <a href="https://apple.co/45lWuIj" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-gray-300 hover:text-white transition-colors">
                    Download iOS App
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                    Data Protection
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 FitGlide. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Made with ❤️ for India's Fitness Revolution
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    icon: <Activity className="w-8 h-8 text-white" />,
    title: "Smart Workout Plans",
    description: "Create and track personalized workout plans. Get AI-powered recommendations and detailed analytics for your fitness journey."
  },
  {
    icon: <Heart className="w-8 h-8 text-white" />,
    title: "Period Tracking",
    description: "Track your menstrual cycle with Indian women's health insights. Get personalized wellness recommendations and cycle-based fitness tips."
  },
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Live Cheer System",
    description: "Invite friends and cheer them during live workouts. Real-time motivation and social fitness challenges to keep you engaged."
  },
  {
    icon: <Trophy className="w-8 h-8 text-white" />,
    title: "Indian Meal Planning",
    description: "Set up and track Indian meals with nutritional insights. Get personalized meal recommendations based on your fitness goals."
  },
  {
    icon: <Star className="w-8 h-8 text-white" />,
    title: "Social Challenges",
    description: "Create and join fitness challenges with friends. Compete, motivate each other, and celebrate achievements together."
  },
  {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "Advanced Analytics",
    description: "Get detailed insights into your fitness progress, nutrition, and wellness patterns with comprehensive analytics and reports."
  }
]

const iosFeatures = [
  {
    title: "Advanced Workout Tracking",
    description: "Track detailed workouts with Apple Watch integration. Monitor heart rate, calories, and performance metrics in real-time."
  },
  {
    title: "Indian Diet & Meal Planning",
    description: "Plan and track Indian meals with nutritional insights. Get personalized recommendations for traditional Indian foods."
  },
  {
    title: "Period Tracking & Wellness",
    description: "Track menstrual cycles with health insights. Get personalized fitness recommendations based on your cycle phases."
  },
  {
    title: "Live Cheer & Social Features",
    description: "Cheer friends during live workouts and share achievements. Build a supportive fitness community."
  },
  {
    title: "Strava Integration",
    description: "Seamlessly sync with Strava to import your existing workout data and share your fitness journey."
  },
  {
    title: "Comprehensive Analytics",
    description: "Get detailed insights into your fitness progress, nutrition patterns, and wellness trends with beautiful charts."
  }
]
