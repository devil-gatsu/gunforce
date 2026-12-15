import React, { useEffect, useRef } from "react";
import { MobileSpriteManager } from "../../core/animation/MobileSpriteManager.js";

interface MobileSpritePreviewProps {
  mobileId: number;
  size?: number;
  label?: string;
}

/** Draws the first authentic frame from the original mobile sprite sheet. */
export const MobileSpritePreview: React.FC<MobileSpritePreviewProps> = ({ mobileId, size = 72, label }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    canvas.width = size * 2;
    canvas.height = size * 2;
    context.clearRect(0, 0, canvas.width, canvas.height);

    const preview = MobileSpriteManager.getPreviewFrame(mobileId);
    if (!preview) return;

    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min((canvas.width - 8) / preview.width, (canvas.height - 8) / preview.height);
      const drawWidth = preview.width * scale;
      const drawHeight = preview.height * scale;
      context.imageSmoothingEnabled = false;
      context.drawImage(
        image,
        preview.x, preview.y, preview.width, preview.height,
        (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2,
        drawWidth, drawHeight,
      );
    };
    image.onerror = () => {
      if (!cancelled) context.clearRect(0, 0, canvas.width, canvas.height);
    };
    image.src = preview.src;

    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [mobileId, size]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label || "Arte do mobile"}
      style={{ width: size, height: size, objectFit: "contain", imageRendering: "pixelated", display: "block" }}
    />
  );
};
