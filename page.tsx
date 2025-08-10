export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Find Amazing Flight Deals
            <span className="block text-yellow-300">Save Big on Travel ✈️</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Compare prices from hundreds of airlines and travel sites to discover the best deals for your next adventure
          </p>

          {/* Search Widget Placeholder */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-gray-800 bg-white rounded-xl p-6">
              <p className="text-lg font-semibold mb-4">Flight Search</p>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="From"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="To"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <button className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
                  Search Flights
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Tzeego?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We make travel planning easy and affordable with powerful tools and exclusive deals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">💰</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Best Prices</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Compare hundreds of sites to find the lowest prices available
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🔔</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Price Alerts</h3>
              <p className="text-gray-600 dark:text-gray-300">Get notified when prices drop on your favorite routes</p>
            </div>

            <div className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Easy Booking</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Simple, fast booking process with secure payment options
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
