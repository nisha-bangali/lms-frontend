import React from 'react'

const Service = () => {
  return (
   <div className="w-full bg-gray-50 text-gray-900">
  {/* Hero Section */}
  <section className="bg-blue-500 text-white py-16 px-6 text-center">
    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
      Our <span className="text-yellow-400">Services</span>
    </h1>
    <p className="max-w-3xl mx-auto text-lg text-gray-200">
      We provide a wide range of services to make learning simple, flexible, 
      and effective for students, professionals, and organizations.
    </p>
  </section>

  {/* Services Grid */}
  <section className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
    {/* Service Card 1 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-blue-500 text-5xl mb-4">📚</div>
      <h3 className="text-xl font-semibold mb-2">Online Courses</h3>
      <p className="text-gray-600">
        Access hundreds of structured courses across various fields including technology, design, and business.
      </p>
    </div>

    {/* Service Card 2 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-yellow-400 text-5xl mb-4">👩‍🏫</div>
      <h3 className="text-xl font-semibold mb-2">Expert Mentorship</h3>
      <p className="text-gray-600">
        Learn directly from industry experts with personalized mentoring and guidance.
      </p>
    </div>

    {/* Service Card 3 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-blue-500 text-5xl mb-4">📝</div>
      <h3 className="text-xl font-semibold mb-2">Interactive Quizzes</h3>
      <p className="text-gray-600">
        Test your knowledge with real-time quizzes and assignments to track progress.
      </p>
    </div>

    {/* Service Card 4 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-yellow-400 text-5xl mb-4">🎓</div>
      <h3 className="text-xl font-semibold mb-2">Certifications</h3>
      <p className="text-gray-600">
        Earn accredited certificates upon successful completion of courses and skill programs.
      </p>
    </div>

    {/* Service Card 5 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-blue-500 text-5xl mb-4">💻</div>
      <h3 className="text-xl font-semibold mb-2">Live Classes</h3>
      <p className="text-gray-600">
        Join live sessions, webinars, and workshops to stay updated with the latest trends.
      </p>
    </div>

    {/* Service Card 6 */}
    <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center">
      <div className="text-yellow-400 text-5xl mb-4">🌍</div>
      <h3 className="text-xl font-semibold mb-2">Global Community</h3>
      <p className="text-gray-600">
        Connect, collaborate, and learn with students and professionals from around the world.
      </p>
    </div>
  </section>

  {/* Call to Action */}
  <section className="bg-blue-900 text-center text-white py-16 px-6 mx-12 rounded-2xl">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Learning Journey Today!</h2>
    <p className="mb-6 text-gray-200">
      Join thousands of learners who are upgrading their skills with our platform.
    </p>
    <button className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-500 transition">
      Get Started
    </button>
  </section>
</div>

  )
}

export default Service
