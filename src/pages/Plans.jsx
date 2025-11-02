import PlanCard from '../components/PlanCard'

const Plans = () => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      rateLimit: '100 req/min',
      quota: 'Unlimited daily',
      expiration: 'Forever',
      price: 0,
      features: [
        'Basic API key management',
        'Usage tracking',
        'Community support',
      ],
    },
    {
      id: 'basic',
      name: 'Basic',
      rateLimit: '500 req/min',
      quota: '10,000/day',
      expiration: '1 month',
      price: 9.99,
      features: [
        'Advanced analytics',
        'Priority support',
        'Email notifications',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      rateLimit: '1,500 req/min',
      quota: '100,000/day',
      expiration: '3 months',
      price: 29.99,
      features: [
        'Premium analytics',
        '24/7 support',
        'Custom integrations',
        'API webhooks',
      ],
    },
    {
      id: 'business',
      name: 'Business',
      rateLimit: '5,000 req/min',
      quota: 'Unlimited daily',
      expiration: '1 month',
      price: 99.99,
      features: [
        'Enterprise features',
        'Dedicated support',
        'SLA guarantee',
        'Custom rate limits',
        'Advanced security',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Select the perfect plan for your needs. All plans include secure API key management and
            real-time usage tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} featured={index === 2} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            All plans include secure key storage and basic analytics. Need a custom plan?{' '}
            <a
              href="https://t.me/tomaMA212"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Plans
