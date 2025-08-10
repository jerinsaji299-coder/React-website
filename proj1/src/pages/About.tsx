import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen py-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div variants={textVariants} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About <span className="text-primary-600">MyApp</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're passionate about creating exceptional web experiences that combine cutting-edge technology with beautiful design and seamless user interactions.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div variants={textVariants}>
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              At MyApp, we believe that great software should be both powerful and intuitive. Our mission is to create applications that not only meet user needs but exceed expectations through thoughtful design and robust functionality.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              We leverage modern technologies like React, TypeScript, and Tailwind CSS to build applications that are fast, reliable, and maintainable. Every feature is carefully crafted with the user experience in mind.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              Our commitment to quality extends beyond code to encompass accessibility, performance, and security, ensuring that our applications work beautifully for everyone.
            </p>
          </motion.div>

          <motion.div variants={textVariants}>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-semibold mb-6">Our Values</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Innovation</h4>
                    <p className="text-blue-100">Embracing new technologies to solve complex problems</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Quality</h4>
                    <p className="text-blue-100">Delivering excellence in every line of code we write</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">User-Centric</h4>
                    <p className="text-blue-100">Putting user needs at the center of everything we do</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Technology Stack Section */}
        <motion.div variants={textVariants} className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white text-center mb-12">
            Built with Modern Technologies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              title="React & TypeScript"
              description="Robust component-based architecture with type safety for scalable applications."
              delay={0}
            />
            <Card
              title="Tailwind CSS"
              description="Utility-first CSS framework for rapid UI development and consistent styling."
              delay={0.1}
            />
            <Card
              title="Framer Motion"
              description="Production-ready motion library for React to create smooth animations."
              delay={0.2}
            />
            <Card
              title="Vite Build Tool"
              description="Lightning-fast build tool with hot module replacement for optimal developer experience."
              delay={0.3}
            />
          </div>
        </motion.div>

        {/* Statistics Section */}
        <motion.div 
          variants={textVariants} 
          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 md:p-12"
        >
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white text-center mb-12">
            By the Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">100%</div>
              <p className="text-gray-600 dark:text-gray-300 text-lg">TypeScript Coverage</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-secondary-600 mb-2">98%</div>
              <p className="text-gray-600 dark:text-gray-300 text-lg">Performance Score</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent-600 mb-2">24/7</div>
              <p className="text-gray-600 dark:text-gray-300 text-lg">Uptime Reliability</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;