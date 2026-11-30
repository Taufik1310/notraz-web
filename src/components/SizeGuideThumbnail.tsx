"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Maps a product category slug to its size-chart image path.
 * Place size guide images in /public/size-guides/
 *
 * Example files:
 *   /public/size-guides/t-shirt.jpg
 *   /public/size-guides/hoodie.jpg
 *   /public/size-guides/pants.jpg
 *
 * Products whose category slug is NOT in this map will not show a size guide.
 */
const SIZE_GUIDE_MAP: Record<string, string> = {
  "t-shirt": "/size-guides/t-shirt.jpg",
  "tshirt": "/size-guides/t-shirt.jpg",
  "tees": "/size-guides/t-shirt.jpg",
  "hoodie": "/size-guides/hoodie.jpg",
  "hoodies": "/size-guides/hoodie.jpg",
  "pants": "/size-guides/pants.jpg",
  "trousers": "/size-guides/pants.jpg",
  "jacket": "/size-guides/jacket.jpg",
  "jackets": "/size-guides/jacket.jpg",
};

function FindMySizeModal({ guideImage, onClose }: { guideImage: string; onClose: () => void }) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Size Guide"
      className="fixed inset-0 z-90 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden bg-white"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h3 className="text-sm font-bold uppercase tracking-wider">Size Guide</h3>
          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-8 w-8 items-center justify-center text-xl transition hover:bg-black/5"
          >
            ✕
          </button>
        </div>

        {/* Size chart image */}
        <div className="overflow-y-auto p-4">
          <div className="relative w-full">
            <Image
              src={guideImage}
              alt="Size guide chart"
              width={800}
              height={600}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          <p className="mt-4 text-center text-xs text-steel/60">
            Measurements in centimeters (cm). If between sizes, size up.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface SizeGuideThumbnailProps {
  /** Product category slug, e.g. "t-shirt", "hoodie" */
  categorySlug?: string | null;
}

export default function SizeGuideThumbnail({ categorySlug }: SizeGuideThumbnailProps) {
  const [open, setOpen] = useState(false);

  if (!categorySlug) return null;

  const guideImage = SIZE_GUIDE_MAP[categorySlug.toLowerCase()];
  if (!guideImage) return null;

  return (
    <>
      {/* Thumbnail trigger */}
      <button
        onClick={() => setOpen(true)}
        className="group flex items-center gap-3 border border-steel/20 p-2 transition hover:border-ink"
        aria-label="Open size guide"
      >
        {/* Mini preview of the size chart */}
        <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-steel/10">
          <Image
            src={guideImage}
            alt="Size guide preview"
            fill
            sizes="56px"
            className="object-cover opacity-80 transition group-hover:opacity-100"
          />
        </div>

        <div className="text-left">
          <p className="text-[10px] uppercase tracking-[0.25em] text-steel/50">Size Chart</p>
          <p className="mt-0.5 text-xs font-bold uppercase tracking-wide">Find My Size →</p>
        </div>
      </button>

      {/* Full-screen modal */}
      <AnimatePresence>
        {open && (
          <FindMySizeModal guideImage={guideImage} onClose={() => setOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
