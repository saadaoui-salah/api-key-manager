import { Link } from 'react-router-dom'
import { Send, Book, HelpCircle } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Us</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Your trusted partner for API key management
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What We Do
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Our API Key Management Platform provides a secure, scalable solution for managing your
              API keys and tracking usage. Whether you're a solo developer or part of a large
              enterprise, we have the tools and infrastructure to help you manage your API access
              effectively.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              We understand that API security is crucial for modern applications. That's why we've
              built a platform that makes it easy to generate, manage, and monitor your API keys
              while providing detailed analytics and flexible subscription options.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <ol className="list-decimal list-inside space-y-4 text-gray-700 dark:text-gray-300">
              <li>
                <strong>Sign Up:</strong> Create your account and choose a subscription plan that
                fits your needs.
              </li>
              <li>
                <strong>Generate Keys:</strong> Create API keys directly from your dashboard with
                custom names for easy identification.
              </li>
              <li>
                <strong>Track Usage:</strong> Monitor your API usage in real-time with detailed
                charts and statistics.
              </li>
              <li>
                <strong>Manage & Renew:</strong> Update your subscription, renew your plan, or
                upgrade whenever you need more resources.
              </li>
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Features</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Secure API key generation and storage</li>
              <li>Real-time usage tracking and analytics</li>
              <li>Multiple subscription tiers</li>
              <li>Easy-to-use dashboard</li>
              <li>Flexible rate limiting and quotas</li>
              <li>24/7 support via Telegram</li>
            </ul>
          </section>

          <section className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Need Help?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Our support team is here to help you with any questions or issues you might have.
              Reach out to us on Telegram for quick assistance.
            </p>
            <a
              href="https://t.me/tomaMA212"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-all"
            >
              <Send className="h-5 w-5" />
              <span>Contact Support on Telegram</span>
            </a>
          </section>

          <section className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Start?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Get started today and experience the best API key management solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                Sign Up Now
              </Link>
              <Link
                to="/plans"
                className="px-6 py-3 bg-secondary text-gray-900 dark:text-white rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                View Plans
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About
