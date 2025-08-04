import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import "./LatestWork.css";
import { image } from "framer-motion/client";

// Animation configurations
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const initialCategories = {
  Wedding: [
    {
      imageUrl: "https://i.postimg.cc/X75hCZdm/RAM-5224.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/t4MxGgmR/0S4A1673.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/g2X0RHNd/0S4A6748.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/CLthFfY2/0S4A6703.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/kXzdK32Y/1J3A3711.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/8PrY8FCw/1-J3-A2754a.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/kXzdK32Y/1J3A3711.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/pdgZJCfH/1-J3-A2673-2.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/Kj5DFydG/1J3A2666.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/YSmN0FJy/1J3A2568.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/y8Dcp9YY/1J3A0381.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/vZC9JBc7/1J3A0308.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/tTj6gMdY/0S4A8690.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/PrPCdHGS/0S4A6846.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/Bvc6mQDn/0S4A6530.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/LsT9zQKq/0S4A6123.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/hjvBVS1w/0S4A4865.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/FzJXnDqV/0S4A2705.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/nVssJZf0/0S4A2680.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/4NVmY5dc/0S4A1593.jpg",
      category: "Wedding",
    },

    {
      imageUrl: "https://i.postimg.cc/2615rdMV/0S4A1027.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/jdHSxSgQ/37A3200.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/GtMzGCzM/270A4768.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/zfm7npS1/270A4774.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/nLtKsrpF/270A5523.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/nzFvkWXN/270A9557.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/TwtnHcm1/270A9706.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/L8dVjnvY/RAM-7624.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/HLH5YN9j/AC5I2032.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/9f8GLpyM/BU9A4556.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/MHyfJbf1/BU9A6791.jpg",
      category: "Wedding",
    },
    {
      imageUrl: "https://i.postimg.cc/3RZHMkJd/DEV-2331.jpg",
      category: "Wedding",
    },
  ],

  Engagement: [
    {
      imageUrl: "https://i.postimg.cc/qvFHcfgZ/1-J3-A7567a.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/FFVkspnB/1J3A7470.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/NfwMTHZr/0S4A3888.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/m200hYn0/1J3A7310.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/9QHCsHcR/0S4A5550.jpg",
      category: "Engagement",
    },

    {
      imageUrl: "https://i.postimg.cc/FFVkspnB/1J3A7470.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/Xqw4Ys87/1J3A7599.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/VksmzBbm/1J3A7655.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/HLBJpkLP/AC5I9214.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/ht08dgjV/AC5I9221.jpg",
      category: "Engagement",
    },
    {
      imageUrl: "https://i.postimg.cc/3xj1FmL4/KAS-2296.jpg",
      category: "Engagement",
    },
  ],

  PreWedding: [
    {
      imageUrl: "https://i.postimg.cc/GmVHS5HH/037A2377.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/Wzc2MBYP/AC5I2285.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/QMR2KpVB/037A2250.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/7ZhdBB2G/037A2740.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/5yfk8pJt/037A2855.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/nrsT4W5p/DEV-8873.jpg",
      category: "PreWedding",
    },
    {
      imageUrl: "https://i.postimg.cc/wMS20V8J/DEV-8973.jpg",
      category: "PreWedding",
    },
  ],

  MaternityAndBabyshoot: [
    {
      imageUrl: "https://i.postimg.cc/zvFgsS44/0S4A8161.jpg",
      category: "Maternity",
    },

    {
      imageUrl: "https://i.postimg.cc/5y9FBQRJ/0S4A8225.jpg",
      category: "Maternity",
    },

    {
      imageUrl: "https://i.postimg.cc/cHhvL44b/0S4A8201.jpg",
      category: "Maternity",
    },
    {
      imageUrl: "https://i.postimg.cc/QMBsv8R3/009A0905.jpg",
      category: "Maternity",
    },
    {
      imageUrl: "https://i.postimg.cc/9FmQfjv6/BU9A8604.jpg",
      category: "Maternity",
    },
    {
      imageUrl: "https://i.postimg.cc/XJKnV2xN/BU9-A9219a.jpg",
      category: "Maternity",
    },
    {
      imageUrl: "https://i.postimg.cc/J7T9bVyV/DEV-8666.jpg",
      category: "Maternity",
    },
  ],
};

const LatestWork = () => {
  const categoryKeys = Object.keys(initialCategories);
  const [activeCategory, setActiveCategory] = useState(categoryKeys[0] || "");
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="latest-work">
      <h2>Our Latest Work</h2>

      <div className="category-buttons">
        {categoryKeys.map((category) => (
          <button
            key={category}
            className={category === activeCategory ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          className="image-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          key={activeCategory}
        >
          {initialCategories[activeCategory] &&
          initialCategories[activeCategory].length > 0 ? (
            initialCategories[activeCategory].map((imageObj, index) => (
              <motion.div
                key={`${activeCategory}-${index}`}
                variants={itemVariants}
                style={{ overflow: "hidden" }}
              >
                <img
                  src={imageObj.imageUrl}
                  alt={`${activeCategory} photo ${index + 1}`}
                  className="gallery-img"
                  onClick={() => setSelectedImage(imageObj.imageUrl)}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              className="empty-images"
              key="empty"
              variants={itemVariants}
            >
              <p className="no-images">No images available in this category.</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="modal"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              alt="Enlarged view"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-image"
            />
            <button
              className="modal-close-btn"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="instagram-icon">
        <a
          href="https://www.instagram.com/pramod.photogrphy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={30} />
        </a>
      </div>
    </div>
  );
};

export default LatestWork;
