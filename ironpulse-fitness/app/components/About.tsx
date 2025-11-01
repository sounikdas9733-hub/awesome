"use client"

export default function About() {
  return (
    <section className="py-20 px-4 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-red-600">IronPulse Fitness</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975" 
              alt="Gym Interior" 
              className="rounded-lg shadow-2xl"
            />
          </div>
          <div className="text-gray-300 space-y-6">
            <p className="text-lg leading-relaxed">
              At IronPulse Fitness, we believe that fitness is not just about physical transformation—it's about building mental strength, discipline, and confidence that carries into every aspect of your life.
            </p>
            <p className="text-lg leading-relaxed">
              Our team of experienced trainers brings over 50 years of combined expertise in strength training, conditioning, and nutrition. We're committed to delivering results-driven programs tailored to your unique goals.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">500+</div>
                <div className="text-sm text-gray-400">Active Members</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">15+</div>
                <div className="text-sm text-gray-400">Expert Trainers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">10K+</div>
                <div className="text-sm text-gray-400">Success Stories</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
