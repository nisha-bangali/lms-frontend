import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Users, Laptop } from "lucide-react";

const About = () => {
  return (
    <div className="w-full bg-gray-50 text-gray-900 mt-15">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-20 px-6 text-center relative overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold mb-6"
        >
          About <span className="text-yellow-400">Our Learning Platform</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-3xl mx-auto text-lg text-gray-100 leading-relaxed"
        >
          We believe learning should be accessible, engaging, and tailored to
          every student’s needs. Our platform combines technology with expert
          teaching to deliver the best e-learning experience.
        </motion.p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-bold text-blue-900">🎯 Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To empower learners worldwide by providing high-quality, affordable,
            and flexible education. We strive to bridge the gap between
            traditional learning and the modern digital era.
          </p>
        </motion.div>
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-bold text-blue-900">🌟 Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To be the most trusted global learning platform where students,
            professionals, and organizations can unlock their full potential
            through personalized learning experiences.
          </p>
        </motion.div>
      </section>

      {/* Key Features */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold text-blue-900 mb-12"
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
            >
              <BookOpen className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-600 mb-2">
                Wide Range of Courses
              </h3>
              <p className="text-gray-600">
                From programming to design, our curated courses help you learn
                skills that matter.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
            >
              <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-600 mb-2">
                Expert Instructors
              </h3>
              <p className="text-gray-600">
                Learn from industry professionals who bring real-world
                experience into the classroom.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
            >
              <Laptop className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-600 mb-2">
                Flexible Learning
              </h3>
              <p className="text-gray-600">
                Study at your own pace with interactive lessons, quizzes, and
                practical projects.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
