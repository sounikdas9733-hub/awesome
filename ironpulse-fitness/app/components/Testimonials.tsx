"use client"

const testimonials = [
  {
    name: "John Martinez",
    role: "Lost 45 lbs in 6 months",
    content: "IronPulse Fitness completely transformed my life. The trainers are incredibly supportive and the programs are challenging yet achievable. I've never felt stronger!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974"
  },
  {
    name: "Lisa Chen",
    role: "Gained 15 lbs of muscle",
    content: "The personal coaching program exceeded all my expectations. My trainer helped me build muscle and confidence. The results speak for themselves!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070"
  },
  {
    name: "Mike Thompson",
    role: "Completed first marathon",
    content: "Thanks to the cardio burn program, I went from couch to completing my first marathon. The structured training and motivation from the team made all the difference.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974"
  },
  {
    name: "Rachel Adams",
    role: "Improved flexibility & strength",
    content: "The yoga and strength training combination has been perfect for me. I feel more balanced, flexible, and stronger than ever before. Highly recommend!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976"
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Success <span className="text-red-600">Stories</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real transformations from real people. See what our members have achieved
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-zinc-900 rounded-lg p-8 shadow-xl hover:shadow-red-600/20 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-red-600 text-sm font-semibold">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
