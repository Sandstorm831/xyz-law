"use client";
import { useWindowWidth } from "@/hooks/useWindowWidth";

export default function BlackWhiteLinePattern() {
  const windowWidth = useWindowWidth();
  const stripWidth = 50;
  const numberOfStrips: number =
    windowWidth === null
      ? 0
      : Math.floor(windowWidth / stripWidth) >= stripWidth
      ? stripWidth
      : Math.floor(windowWidth / stripWidth);
  const stripWhiteDimensions = [];
  for (let i = 1; i <= numberOfStrips - 1; i++) {
    stripWhiteDimensions.push(Math.floor((i / numberOfStrips) * stripWidth));
  }
  return (
    <div className="w-full h-full flex absolute">
      <div className="h-full flex flex-row">
        {stripWhiteDimensions.map((whiteWidth, ind) => {
          const blackWidth = stripWidth - whiteWidth;
          return (
            <div
              key={ind}
              className="h-full flex flex-row"
              style={{ width: `${stripWidth}px` }}
            >
              <div
                className="h-full bg-[#0B3754]"
                style={{ width: `${blackWidth}px` }}
              ></div>
              <div
                className="h-full bg-[#FDC384]"
                style={{ width: `${whiteWidth}px` }}
              ></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
