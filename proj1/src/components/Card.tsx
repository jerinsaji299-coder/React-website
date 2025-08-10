import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  title: string;
  description: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ 
  title, 
  description, 
  buttonText, 
  onButtonClick, 
  className = '',
  delay = 0 
}) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      className={`card-base p-6 ${className}`}
    >
      <div className="h-full flex flex-col">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 flex-grow mb-4">
          {description}
        </p>
        {buttonText && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onButtonClick}
            className="btn-primary self-start"
          >
            {buttonText}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default Card;