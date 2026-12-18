/**
 * High-performance client-side image compression & optimization.
 * Automatically downscales ultra-large mobile camera photos (e.g. 12MP/48MP)
 * to an optimal forensic resolution (1280-1600px) with balanced JPEG compression,
 * preventing memory crashes, mobile battery drain, and network timeout errors.
 */

export interface OptimizedImageResult {
  dataUrl: string;
  mimeType: string;
  originalSize: number;
  optimizedSize: number;
  width: number;
  height: number;
  compressionRatio: number;
}

export async function optimizeImageForDevice(
  fileOrDataUrl: File | string,
  options: {
    maxDimension?: number;
    quality?: number;
    preferredMimeType?: string;
  } = {}
): Promise<OptimizedImageResult> {
  const maxDim = options.maxDimension || 1600;
  const quality = options.quality ?? 0.88;
  const targetMime = options.preferredMimeType || "image/jpeg";

  return new Promise((resolve, reject) => {
    let originalSize = 0;
    let initialSrc = "";

    if (typeof fileOrDataUrl === "string") {
      initialSrc = fileOrDataUrl;
      originalSize = Math.round((fileOrDataUrl.length * 3) / 4);
    } else {
      originalSize = fileOrDataUrl.size;
      initialSrc = URL.createObjectURL(fileOrDataUrl);
    }

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (typeof fileOrDataUrl !== "string") {
        URL.revokeObjectURL(initialSrc);
      }

      let { width, height } = img;

      // Calculate proportional scale down if exceeding maxDimension
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      // Create off-screen canvas for high-quality downsampling
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        // Fallback to original
        resolve({
          dataUrl: typeof fileOrDataUrl === "string" ? fileOrDataUrl : initialSrc,
          mimeType: targetMime,
          originalSize,
          optimizedSize: originalSize,
          width: img.width,
          height: img.height,
          compressionRatio: 1,
        });
        return;
      }

      // High quality smoothing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Draw white background in case of transparent PNG converted to JPEG
      if (targetMime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.drawImage(img, 0, 0, width, height);

      // Export as data URL
      const dataUrl = canvas.toDataURL(targetMime, quality);
      const optimizedSize = Math.round((dataUrl.length * 3) / 4);
      const ratio = originalSize > 0 ? Math.round((1 - optimizedSize / originalSize) * 100) : 0;

      resolve({
        dataUrl,
        mimeType: targetMime,
        originalSize,
        optimizedSize,
        width,
        height,
        compressionRatio: Math.max(0, ratio),
      });
    };

    img.onerror = (err) => {
      if (typeof fileOrDataUrl !== "string") {
        URL.revokeObjectURL(initialSrc);
      }
      reject(err);
    };

    img.src = initialSrc;
  });
}
