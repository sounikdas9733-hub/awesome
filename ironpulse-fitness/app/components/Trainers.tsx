"use client"

const trainers = [
  {
    name: "Marcus Steel",
    specialty: "Strength & Conditioning",
    bio: "Former Olympic weightlifter with 12+ years of coaching experience. Specializes in powerlifting and functional strength training.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974",
    certifications: "CSCS, USAW Level 2"
  },
  {
    name: "Sarah Phoenix",
    specialty: "CrossFit & HIIT",
    bio: "CrossFit Level 3 trainer and nutrition coach. Passionate about helping clients push their limits and achieve peak performance.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974",
    certifications: "CF-L3, Precision Nutrition"
  },
  {
    name: "David Titan",
    specialty: "Bodybuilding & Physique",
    bio: "Professional bodybuilder and physique coach. Expert in muscle hypertrophy and competition preparation.",
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=2070",
    certifications: "IFBB Pro, NASM-CPT"
  },
  {
    name: "Emma Zen",
    specialty: "Yoga & Mobility",
    bio: "Certified yoga instructor with expertise in flexibility training, injury prevention, and mind-body wellness.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070",
    certifications: "RYT-500, FRC"
  }
]

export default function Trainers() {
  return (
    <section className="py-20 px-4 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet Our <span className="text-red-600">Expert Trainers</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our certified professionals are dedicated to helping you reach your fitness goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div 
              key={index}
              className="bg-black rounded-lg overflow-hidden shadow-xl hover:shadow-red-600/30 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                <p className="text-red-600 font-semibold mb-3">{trainer.specialty}</p>
                <p className="text-gray-400 text-sm mb-4">{trainer.bio}</p>
                <div className="pt-4 border-t border-gray-800">
                  <p className="text-xs text-gray-500">{trainer.certifications}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
