"use client"

const plans = [
  {
    name: "Basic",
    price: "49",
    period: "month",
    features: [
      "Access to gym facilities",
      "Group fitness classes",
      "Locker room access",
      "Free fitness assessment",
      "Mobile app access"
    ],
    popular: false
  },
  {
    name: "Pro",
    price: "89",
    period: "month",
    features: [
      "Everything in Basic",
      "2 personal training sessions/month",
      "Nutrition consultation",
      "Priority class booking",
      "Guest passes (2/month)",
      "Sauna & steam room access"
    ],
    popular: true
  },
  {
    name: "Elite",
    price: "149",
    period: "month",
    features: [
      "Everything in Pro",
      "Unlimited personal training",
      "Custom meal planning",
      "Recovery & massage therapy",
      "Unlimited guest passes",
      "VIP locker with laundry service",
      "24/7 gym access"
    ],
    popular: false
  }
]

export default function Pricing() {
  return (
    <section className="py-20 px-4 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Membership <span className="text-red-600">Plans</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey. All plans include access to our world-class facilities
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-lg overflow-hidden shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular 
                  ? 'bg-red-600 scale-105' 
                  : 'bg-black hover:shadow-red-600/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-white text-red-600 text-xs font-bold px-4 py-1 rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-8">
                <h3 className={`text-3xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-red-600'}`}>
                    ${plan.price}
                  </span>
                  <span className={`text-lg ${plan.popular ? 'text-red-100' : 'text-gray-400'}`}>
                    /{plan.period}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg 
                        className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                          plan.popular ? 'text-white' : 'text-red-600'
                        }`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className={plan.popular ? 'text-white' : 'text-gray-300'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 rounded-lg font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-white text-red-600 hover:bg-gray-100'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  Join Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-12">
          All plans come with a 7-day money-back guarantee. No long-term contracts required.
        </p>
      </div>
    </section>
  )
}
