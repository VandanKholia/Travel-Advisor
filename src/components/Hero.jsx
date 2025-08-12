import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  const quotes = [
    "“Adventure is worthwhile in itself.” – Amelia Earhart",
    "“To travel is to live.” – Hans Christian Andersen",
    "“The world is a book, and those who do not travel read only one page.” – Saint Augustine",
    "“Not all those who wander are lost.” – J.R.R. Tolkien",
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 4000); // Change quote every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="d-flex flex-column align-items-center text-center vh-100 justify-content-center bg-dark text-light">
      {/* Heading */}
      <motion.h1 
        className="text-info fw-bold mb-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Discover Your Next Adventure with AI!
      </motion.h1>

      {/* Quote Section */}
      <motion.p
        key={quoteIndex}
        className="fs-5 fst-italic text-warning"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {quotes[quoteIndex]}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Link to="/create-Trip">
          <button type="button" className="btn btn-lg btn-outline-info fw-bold px-4 py-2">
            Start Your Journey 🚀
          </button>
        </Link>
      </motion.div>
    </div>
  );
}

export default Hero;
