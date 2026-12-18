import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { optimizeImageForDevice, OptimizedImageResult } from "../utils/imageOptimizer";

export type DeviceType = "mobile" | "tablet" | "desktop";
export type OrientationType = "portrait" | "landscape";

interface DeviceContextType {
  deviceType: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouch: boolean;
  orientation: OrientationType;
  isReducedMotion: boolean;
  shouldOptimizeMedia: boolean;
  maxRecommendedResolution: number;
  optimizeImage: (fileOrDataUrl: File | string) => Promise<OptimizedImageResult>;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export const DeviceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [deviceType, setDeviceType] = useState<DeviceType>("desktop");
  const [orientation, setOrientation] = useState<OrientationType>("landscape");
  const [isTouch, setIsTouch] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    // Touch detection
    const hasTouch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    setIsTouch(hasTouch);

    // Reduced motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    motionQuery.addEventListener?.("change", handleMotionChange);

    // Device size & orientation calculation
    const updateDeviceMetrics = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const currentOrientation: OrientationType = width < height ? "portrait" : "landscape";
      setOrientation(currentOrientation);

      // User agent helper check for iPad / mobile tablets
      const ua = navigator.userAgent.toLowerCase();
      const isIpadOrTablet =
        /ipad|tablet|(android(?!.*mobile))/i.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      if (width < 768 && !isIpadOrTablet) {
        setDeviceType("mobile");
      } else if (width < 1024 || (isIpadOrTablet && width <= 1280)) {
        setDeviceType("tablet");
      } else {
        setDeviceType("desktop");
      }
    };

    updateDeviceMetrics();

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateDeviceMetrics, 100);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      motionQuery.removeEventListener?.("change", handleMotionChange);
      clearTimeout(resizeTimer);
    };
  }, []);

  const isMobile = deviceType === "mobile";
  const isTablet = deviceType === "tablet";
  const isDesktop = deviceType === "desktop";
  const shouldOptimizeMedia = isMobile || isTablet;

  // Max dimension tailored to device memory & GPU profile
  const maxRecommendedResolution = isMobile ? 1280 : isTablet ? 1600 : 2048;

  const optimizeImage = useCallback(
    async (fileOrDataUrl: File | string): Promise<OptimizedImageResult> => {
      return optimizeImageForDevice(fileOrDataUrl, {
        maxDimension: maxRecommendedResolution,
        quality: isMobile ? 0.85 : 0.9,
        preferredMimeType: "image/jpeg",
      });
    },
    [isMobile, maxRecommendedResolution]
  );

  return (
    <DeviceContext.Provider
      value={{
        deviceType,
        isMobile,
        isTablet,
        isDesktop,
        isTouch,
        orientation,
        isReducedMotion,
        shouldOptimizeMedia,
        maxRecommendedResolution,
        optimizeImage,
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};

export const useDevice = (): DeviceContextType => {
  const context = useContext(DeviceContext);
  if (!context) {
    throw new Error("useDevice must be used within a DeviceProvider");
  }
  return context;
};
