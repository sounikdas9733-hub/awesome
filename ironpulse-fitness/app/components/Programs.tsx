"use client"

const programs = [
  {
    title: "Weight Training",
    description: "Build strength and muscle mass with our comprehensive weight training programs designed for all levels.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070"
  },
  {
    title: "Cardio Burn",
    description: "High-intensity cardio sessions to boost endurance, burn fat, and improve cardiovascular health.",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=2074"
  },
  {
    title: "CrossFit",
    description: "Functional fitness combining weightlifting, gymnastics, and metabolic conditioning for total body transformation.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070"
  },
  {
    title: "Yoga",
    description: "Improve flexibility, balance, and mental clarity with our yoga classes suitable for all experience levels.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020"
  },
  {
    title: "Personal Coaching",
    description: "One-on-one training sessions tailored to your specific goals with dedicated expert guidance.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070"
  }
]

export default function Programs() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Training <span className="text-red-600">Programs</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose from our diverse range of training programs designed to help you achieve your fitness goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-red-600/30 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{program.description}</p>
                <button className="text-red-600 font-semibold hover:text-red-500 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
