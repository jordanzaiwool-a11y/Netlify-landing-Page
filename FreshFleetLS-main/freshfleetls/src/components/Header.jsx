import { motion } from 'framer-motion';

/**
 * The header component for the FreshFleet Laundry Services application.
 *
 * @returns {JSX.Element} The rendered header component.
 */
function Header() {
  return (
    <motion.header
      className="bg-black bg-opacity-50 text-white p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold">FreshFleet Laundry Services</h1>
        <p className="tagline text-lg">Eco-Friendly Laundry, Delivered to Your Door</p>
      </div>
    </motion.header>
  );
}

export default Header;
