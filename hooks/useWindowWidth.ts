"use client";

import { useState, useEffect } from "react";

/**
 * A React hook to get the current width of the browser window.
 *
 * @returns {number | null} The current window width in pixels, or null if not available (e.g., during server-side rendering).
 */
export function useWindowWidth(): number | null {
  const [windowWidth, setWindowWidth] = useState<number | null>(null);

  useEffect(() => {
    // This function will only run on the client side
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    // Set the initial width on the client
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts
    return () => window.removeEventListener("resize", handleResize);
  }, []); // The empty dependency array ensures this effect runs only once on mount

  return windowWidth;
}
