import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

const Layout = ({ children, router }) => {
  const pageVariants = {
    initial: {
      opacity: 0,
      x: -200,
    },
    in: {
      opacity: 1,
      x: 0,
    },
    out: {
      opacity: 0,
      x: 200,
    },
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <motion.main
        key={router.route}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
        className="flex-grow container mx-auto p-4"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};

export default Layout;
