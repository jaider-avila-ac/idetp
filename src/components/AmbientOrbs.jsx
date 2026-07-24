import React from 'react';
import { motion } from 'framer-motion';

const colorClasses = {
  green: 'bg-colegio-green/10',
  yellow: 'bg-colegio-yellow/10',
};

export default function AmbientOrbs({ primary = 'green', secondary = 'yellow' }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className={`absolute w-72 h-72 blur-3xl -top-16 -left-16 ${colorClasses[primary]}`}
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`absolute w-64 h-64 blur-3xl -bottom-14 -right-10 ${colorClasses[secondary]}`}
        animate={{ y: [0, -25, 0], x: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </div>
  );
}
