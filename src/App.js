import React from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-6"
      >
        Welcome to <span className="text-indigo-400">itsme</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg text-gray-300 mb-8"
      >
        A creative React + Tailwind project with animations 🚀
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 bg-indigo-600 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
      >
        Explore
      </motion.button>
    </div>
  );
}

export default App;
