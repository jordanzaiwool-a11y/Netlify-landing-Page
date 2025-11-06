import { motion } from 'framer-motion';

/**
 * The footer component for the FreshFleet Laundry Services application.
 *
 * @returns {JSX.Element} The rendered footer component.
 */
function Footer() {
  return (
    <motion.footer
      className="bg-black bg-opacity-50 text-white p-4 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1 }}
    >
      <p>© 2025 FreshFleet Laundry Services. All rights reserved.</p>
    </motion.footer>
  );
}

export default Footer;
