import React from "react";
import Marquee from "react-fast-marquee";
import "./MarqueeImages.css";

const MarqueeImages = () => {
  const categories = {
    "Right Images": [
      {
        imageUrl: "https://i.postimg.cc/L8dVjnvY/RAM-7624.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/9fDyD9qq/IMG-2214.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/zvFgsS44/0S4A8161.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/CLthFfY2/0S4A6703.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/G2qR64qq/1J3A8882.jpg",
      },

      {
        imageUrl: "https://i.postimg.cc/Z5kG7PJJ/0S4A6859.jpg",
      },
    ],
    "Left Images": [
      {
        imageUrl: "https://i.postimg.cc/X75hCZdm/RAM-5224.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/t4MxGgmR/0S4A1673.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/FFVkspnB/1J3A7470.jpg",
      },
      {
        imageUrl: "https://i.postimg.cc/GmVHS5HH/037A2377.jpg",
      },

      {
        imageUrl: "https://i.postimg.cc/g2X0RHNd/0S4A6748.jpg",
      },
    ],
  };

  const rightImages = categories["Right Images"];
  const leftImages = categories["Left Images"];

  // Generate empty placeholders if no images present
  const generateEmptyImages = (count = 5) =>
    Array.from({ length: count }, (_, i) => (
      <div key={`empty-${i}`} className="empty-img" />
    ));

  // Render images with lazy loading & descriptive alt text
  const renderImages = (imagesArray, direction) => {
    if (!imagesArray || imagesArray.length === 0) return generateEmptyImages();

    return imagesArray.map((imgObj, idx) => (
      <img
        key={`${direction}-${idx}`}
        className="marquee-img"
        src={imgObj.imageUrl}
        alt={`${direction === "right" ? "Right" : "Left"} Slide Image ${
          idx + 1
        }`}
        loading="lazy"
        draggable={false}
      />
    ));
  };

  return (
    <>
      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="right"
        >
          {renderImages(rightImages, "right")}
        </Marquee>
      </div>

      <div className="marquee-container">
        <Marquee
          speed={50}
          gradient={false}
          pauseOnHover={false}
          direction="left"
        >
          {renderImages(leftImages, "left")}
        </Marquee>
      </div>
    </>
  );
};

export default MarqueeImages;
