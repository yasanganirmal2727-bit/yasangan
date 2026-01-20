import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fakeReviews = [
  {
    name: "Samantha P.",
    text: "Absolutely loved my necklace! It sparkles beautifully in sunlight.",
    stars: 5,
  },
  {
    name: "Isuru D.",
    text: "The craftsmanship is top-notch. Worth every penny!",
    stars: 4,
  },
  {
    name: "Nethmi R.",
    text: "Fast delivery and gorgeous packaging. Totally recommend!",
    stars: 5,
  },
  {
    name: "Amanda K.",
    text: "Good quality, though I expected it to be a bit heavier.",
    stars: 4,
  },
  {
    name: "Kasun J.",
    text: "My wife loved it! Thank you for the amazing service ❤️",
    stars: 5,
  },
];

export default function FloatingReviews() {
  const [visibleReview, setVisibleReview] = useState(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !closed && visibleReview === null) {
        const randomReview =
          fakeReviews[Math.floor(Math.random() * fakeReviews.length)];
        setVisibleReview(randomReview);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [closed, visibleReview]);

  const handleClose = () => {
    setVisibleReview(null);
    setClosed(true);
  };

  const renderStars = (count) => {
    return Array(count)
      .fill("⭐")
      .join("");
  };

  return (
    <AnimatePresence>
      {visibleReview && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="fixed top-6 right-6 z-50 bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl p-4 w-80"
        >
          <button
            onClick={handleClose}
            className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xl"
          >
            ×
          </button>

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
            {visibleReview.name}
          </h3>
          <div className="text-yellow-500 mb-2 text-sm">
            {renderStars(visibleReview.stars)}
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            "{visibleReview.text}"
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fakeReviews = [
  {
    name: "Nethmi R.",
    text: "Fast delivery and gorgeous packaging. Totally recommend!",
    stars: 5,
  },
  {
    name: "Isuru D.",
    text: "The craftsmanship is top-notch. Worth every penny!",
    stars: 4,
  },
  {
    name: "Kasun J.",
    text: "My wife loved it! Thank you for the amazing service ❤️",
    stars: 5,
  },
  {
    name: "Amanda K.",
    text: "Good quality, though I expected it to be a bit heavier.",
    stars: 4,
  },
  {
    name: "Samantha P.",
    text: "Absolutely loved my necklace! It sparkles beautifully in sunlight.",
    stars: 5,
  },
];

export default function FloatingReviews() {
  const [visibleReview, setVisibleReview] = useState(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !closed && visibleReview === null) {
        const randomReview =
          fakeReviews[Math.floor(Math.random() * fakeReviews.length)];
        setVisibleReview(randomReview);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [closed, visibleReview]);

  const handleClose = () => {
    setVisibleReview(null);
    setClosed(true);
  };

  const renderStars = (count) => {
    return Array(count)
      .fill("⭐")
      .join("");
  };

  return (
    <AnimatePresence>
      {visibleReview && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-52 left-6 z-50 bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl p-4 w-80"
        >
          <button
            onClick={handleClose}
            className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xl"
          >
            ×
          </button>

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
            {visibleReview.name}
          </h3>
          <div className="text-yellow-500 mb-2 text-sm">
            {renderStars(visibleReview.stars)}
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            "{visibleReview.text}"
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}