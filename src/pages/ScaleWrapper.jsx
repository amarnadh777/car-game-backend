import { useEffect, useRef, useState } from "react";

export default function ScaleWrapper({ children }) {
  const BASE_W = 1920;
  const BASE_H = 1080;
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function updateScale() {
      const scaleX = window.innerWidth / BASE_W;
      const scaleY = window.innerHeight / BASE_H;
      setScale(Math.min(scaleX, scaleY)); // fit inside screen, no crop
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "black", // letterbox color
      overflow: "hidden",
    }}>
      <div style={{
        width: BASE_W,
        height: BASE_H,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        position: "relative",
        overflow: "hidden",
      }}>
        {children}
      </div>
    </div>
  );
}