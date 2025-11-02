import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { cn } from '../utils/cn'

const PlanCard = ({ plan, featured = false }) => {
  const {
    name,
    rateLimit,
    quota,
    expiration,
    price = null,
    features = [],
  } = plan

  return (
    <div
      className={cn(
        'relative bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 transition-all hover:shadow-xl',
        featured ? 'border-primary scale-105' : 'border-gray-200 dark:border-gray-700'
      )}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
            Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{name}</h3>
        {price !== null && (
          <div className="text-4xl font-bold text-primary mb-2">
            ${price}
            <span className="text-lg text-gray-600 dark:text-gray-400">/month</span>
          </div>
        )}
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Rate Limit:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{rateLimit}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Daily Quota:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{quota}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">Duration:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{expiration}</span>
        </div>
      </div>

      {features.length > 0 && (
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-2">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
            </li>
          ))}
        </ul>
      )}

      <Link
        to="/signup"
        state={{ planId: plan.id }}
        className={cn(
          'block w-full text-center py-3 rounded-lg font-semibold transition-all',
          featured
            ? 'bg-primary text-white hover:bg-opacity-90'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
        )}
      >
        Subscribe
      </Link>
    </div>
  )
}

export default PlanCard
