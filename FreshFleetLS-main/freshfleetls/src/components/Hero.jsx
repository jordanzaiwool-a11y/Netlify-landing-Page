import { motion } from 'framer-motion';

/**
 * The hero section component for the FreshFleet Laundry Services application.
 *
 * @returns {JSX.Element} The rendered hero section component.
 */
function Hero() {
  return (
    <motion.section
      className="hero text-center py-20 text-white"
      initial={{ x: '-100vw' }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 50 }}
    >
      <div className="bg-black bg-opacity-50 p-10 rounded-lg">
        <h2 className="text-5xl font-bold mb-4">Coming Soon</h2>
        <p className="text-xl">
          We're building the future of laundry services.
          Stay tuned for our official launch!
        </p>
      </div>
    </motion.section>
  );
}

export default Hero;
