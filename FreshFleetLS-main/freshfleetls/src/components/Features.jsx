import { motion } from 'framer-motion';

/**
 * The features section component for the FreshFleet Laundry Services application.
 *
 * @returns {JSX.Element} The rendered features section component.
 */
function Features() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
  };

  return (
    <section className="features py-20 bg-gray-100 bg-opacity-75">
      <div className="container mx-auto text-center">
        <h3 className="text-3xl font-bold mb-10">What to Expect</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: '🌿', title: 'Eco-Friendly', text: 'Sustainable practices for a cleaner planet' },
            { icon: '🚚', title: 'Door-to-Door', text: 'Convenient pickup and delivery service' },
            { icon: '⚡', title: 'Fast Service', text: 'Quick turnaround without compromising quality' },
            { icon: '💎', title: 'Premium Quality', text: 'Expert care for all your garments' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="feature-card bg-white p-6 rounded-lg shadow-lg"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <h4 className="text-2xl font-bold mb-2">{`${feature.icon} ${feature.title}`}</h4>
              <p>{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
