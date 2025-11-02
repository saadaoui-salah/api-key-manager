import { Link } from 'react-router-dom'
import { Key, BarChart3, Shield, Zap } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Key,
      title: 'Secure API Key Management',
      description: 'Generate, manage, and rotate your API keys with ease. Full control over your access credentials.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Usage Tracking',
      description: 'Monitor your API usage in real-time with detailed analytics and insights.',
    },
    {
      icon: Shield,
      title: 'Multiple Subscription Plans',
      description: 'Choose from flexible plans that suit your needs, from free tier to enterprise solutions.',
    },
    {
      icon: Zap,
      title: 'Simple Dashboard',
      description: 'Intuitive dashboard to manage your keys, view statistics, and control your subscription.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              API Key Management Platform
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Secure, scalable, and easy-to-use API key management with real-time tracking and
              flexible subscription plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                Get Started
              </Link>
              <Link
                to="/plans"
                className="px-8 py-3 bg-secondary text-gray-900 dark:text-white rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Everything you need to manage your API keys efficiently and securely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-all"
                >
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who trust our platform for their API key management needs.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Create Your Account
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
