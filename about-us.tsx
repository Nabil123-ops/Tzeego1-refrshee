import { Users, Heart, Globe, Award } from "lucide-react"

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">About Tzeego</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Your trusted travel companion, making the world more accessible one flight at a time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                Founded in 2025, Tzeego was born from a simple idea: travel should be accessible to everyone. Our team
                of travel enthusiasts and tech experts came together to create a platform that makes finding affordable
                flights effortless.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We believe that exploring the world shouldn't break the bank. That's why we've built sophisticated
                technology to scan hundreds of airlines and travel sites, ensuring you always get the best deals
                available.
              </p>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="Team working together"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
              <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">50,000+</h3>
              <p className="text-gray-600 dark:text-gray-300">Happy Travelers</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
              <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">200+</h3>
              <p className="text-gray-600 dark:text-gray-300">Countries Covered</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
              <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">$50M+</h3>
              <p className="text-gray-600 dark:text-gray-300">Saved for Travelers</p>
            </div>
          </div>

          <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-12 rounded-2xl">
            <Heart className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-xl leading-relaxed max-w-2xl mx-auto">
              To democratize travel by making it affordable and accessible for everyone, connecting people with
              experiences that enrich their lives and broaden their perspectives.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
