import React, { useEffect, useMemo, useState } from "react";
import type { AvatarEquipment } from "../../core/constants/avatarSlots.js";
import { DEFAULT_AVATAR_EQUIPMENT } from "../../core/constants/avatarSlots.js";
import { DRAGONBOUND_AVATARS, dragonboundAvatarSrc } from "../../core/constants/dragonboundAvatarCatalog.js";
import animationData from "../../core/constants/dragonboundAvatarAnimations.json";

interface AvatarFrame { x:number; y:number; width:number; height:number; offsetX:number; offsetY:number; }
const ANIMATION_FRAMES = animationData as Record<string, AvatarFrame[]>;
interface AvatarPreviewProps {
  gender?: "male" | "female";
  equipment?: AvatarEquipment;
  size?: number;
  label?: string;
}
const BASE = import.meta.env.BASE_URL;
const tint = (id: string | null | undefined) => id?.endsWith("_blue") ? "hue-rotate(165deg) saturate(1.35)"
  : id?.endsWith("_red") ? "hue-rotate(125deg) saturate(1.6)"
  : id?.endsWith("_violet") ? "hue-rotate(245deg) saturate(1.5)"
  : id?.endsWith("_gold") ? "hue-rotate(35deg) saturate(1.7)"
  : id?.endsWith("_green") ? "hue-rotate(95deg) saturate(1.6)" : "none";

export const AvatarPreview: React.FC<AvatarPreviewProps> = ({ gender = "male", equipment = {}, size = 160, label = "Prévia do avatar" }) => {
  const merged: AvatarEquipment = { ...DEFAULT_AVATAR_EQUIPMENT[gender], ...equipment };
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setTick(value => value + 1), 100);
    return () => window.clearInterval(timer);
  }, []);
  const originalFor = (id?: string | null) => id?.startsWith("db-avatar-")
    ? DRAGONBOUND_AVATARS.find(item => item.id === Number(id.slice(10)))
    : undefined;
  const dbFlag = originalFor(merged.flag);
  const dbBody = originalFor(merged.body);
  const dbHead = originalFor(merged.helmet);
  const dbGlasses = originalFor(merged.eyes);
  const baseLayers = [
    { id: dbFlag ? null : merged.flag, z: 1 },
    { id: merged.hairBack, z: 2 },
    { id: dbBody ? null : merged.body, z: 3 },
    { id: merged.face, z: 4 },
    { id: dbGlasses ? null : merged.eyes, z: 5 },
    { id: dbHead ? null : merged.helmet, z: 6 },
    { id: merged.pet, z: 7 },
  ];
  const originalLayers = [
    { item: dbFlag, z: 1, motion: "reverse" },
    { item: dbBody, z: 3, motion: "reverse" },
    { item: dbGlasses, z: 5, motion: "reverse" },
    { item: dbHead, z: 6, motion: "head" },
  ].filter(layer => !!layer.item);
  const scale = size / 64;
  return <div role="img" aria-label={label} style={{ position: "relative", width: size, height: size, flex: "0 0 auto", imageRendering: "pixelated", overflow: "hidden" }}>
    {baseLayers.filter(layer => !!layer.id).map((layer, index) => {
      const id = layer.id!;
      const baseId = id.replace(/_(blue|red|violet|gold|green)$/, "");
      return <img key={id + "-" + index} alt="" draggable={false} src={BASE + "sprites/avatars/default/" + baseId + ".png"} onError={e => { e.currentTarget.style.display = "none"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "fill", zIndex: layer.z, imageRendering: "pixelated", filter: tint(id), pointerEvents: "none" }} />;
    })}
    {originalLayers.map(({ item, z, motion }) => {
      if (!item) return null;
      const frames = ANIMATION_FRAMES[String(item.id)] || [item.frame];
      const count = frames.length;
      let frameIndex = 0;
      if (count > 1) {
        const elapsed = Math.floor(tick / (motion === "head" ? 2 : 3));
        if (motion === "head" && count >= 4) {
          const half = Math.floor(count / 2);
          const faceTurn = Math.floor(tick / 80) % 2;
          const span = Math.max(2, half - 2);
          const step = elapsed % (span * 2);
          frameIndex = faceTurn * half + (step < span ? step : span * 2 - step - 1);
        } else {
          const span = count * 2 - 2;
          const step = elapsed % span;
          frameIndex = step < count ? step : span - step;
        }
      }
      const frame = frames[frameIndex] || item.frame;
      return <div key={item.id} aria-hidden="true" style={{
        position: "absolute", left: `calc(50% - ${frame.offsetX * scale}px)`, top: `calc(65% - ${frame.offsetY * scale}px)`,
        width: frame.width, height: frame.height, zIndex: z, transform: `scale(${scale})`, transformOrigin: "top left",
        backgroundImage: `url("${dragonboundAvatarSrc(item)}")`, backgroundRepeat: "no-repeat",
        backgroundPosition: `-${frame.x}px -${frame.y}px`,
        backgroundSize: "auto", imageRendering: "pixelated", pointerEvents: "none",
      }} />;
    })}
  </div>;
};
