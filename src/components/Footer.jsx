export default function Footer() {
  return (
    <footer className="bg-blue-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white "><i className="fas fa-graduation-cap"></i> EduLearn Platform</h2>
          <p className="mt-3 text-gray-400">
            Learn anytime, anywhere. Empower your future with our courses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-yellow-400 transition">Home</a></li>
            <li><a href="/courses" className="hover:text-yellow-400 transition">Courses</a></li>
            <li><a href="/about" className="hover:text-yellow-400 transition">About us</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-yellow-400"><i className="fab fa-facebook"></i></a>
            <a href="#" className="hover:text-yellow-400"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-yellow-400"><i className="fab fa-linkedin"></i></a>
            <a href="#" className="hover:text-yellow-400"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} EduLearn Platform. All rights reserved.
      </div>
    </footer>
  );
}
