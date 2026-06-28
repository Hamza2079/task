import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({
  images,
  productName,
}: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Reset to first image when the image set changes (e.g. color change)
  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  if (images.length === 0) {
    return (
      <div className="aspect-square rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        <p className="text-text-secondary">No images available</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[selectedIndex]}
            src={images[selectedIndex]}
            alt={`${productName} - Image ${selectedIndex + 1}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, index) => (
          <button
            key={`${img}-${index}`}
            onClick={() => setSelectedIndex(index)}
            className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden transition-all duration-200 cursor-pointer ${
              index === selectedIndex
                ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-card-dark"
                : "opacity-60 hover:opacity-100"
            }`}
            type="button"
            aria-label={`View image ${index + 1} of ${images.length}`}
          >
            <img
              src={img}
              alt={`${productName} thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
