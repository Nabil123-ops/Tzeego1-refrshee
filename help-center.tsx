import { Search, Book, CreditCard, Plane, Phone, Mail } from "lucide-react"

export default function HelpCenter() {
  const categories = [
    {
      icon: Book,
      title: "Booking & Reservations",
      description: "Learn how to book flights and manage your reservations",
      articles: 12,
    },
    {
      icon: CreditCard,
      title: "Payment & Billing",
      description: "Payment methods, billing issues, and refunds",
      articles: 8,
    },
    {
      icon: Plane,
      title: "Flight Information",
      description: "Flight schedules, changes, and cancellations",
      articles: 15,
    },
    {
      icon: Phone,
      title: "Customer Support",
      description: "Contact information and support hours",
      articles: 5,
    },
  ]

  const popularArticles = [
    "How to book a flight on Tzeego",
    "Understanding our price guarantee",
    "How to cancel or change your booking",
    "Payment methods we accept",
    "How to contact customer support",
    "Baggage policies and restrictions",
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">Help Center</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Find answers to your questions and get the help you need
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for help articles..."
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{category.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">{category.description}</p>
                  <span className="text-purple-600 dark:text-purple-400 text-sm font-medium">
                    {category.articles} articles
                  </span>
                </div>
              )
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Popular Articles</h2>
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow duration-300 hover:text-purple-600 dark:hover:text-purple-400"
                  >
                    <span className="text-gray-900 dark:text-white font-medium">{article}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Still Need Help?</h2>
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <Mail className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Email Support</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Get help via email. We typically respond within 24 hours.
                  </p>
                  <button className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors duration-200">
                    Send Email
                  </button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <Phone className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Phone Support</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Call us for immediate assistance. Available 24/7.
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">+961 3 444 171</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
