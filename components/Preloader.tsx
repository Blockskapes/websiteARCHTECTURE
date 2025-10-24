
import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-white dark:bg-slate-900"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Logo className="w-48 h-auto" />
      </motion.div>
    </motion.div>
  );
};

export default Preloader;