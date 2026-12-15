import React from "react";
import { MOBILES_DATA } from "../../core/constants/mobiles.js";
import { AudioManager } from "../../core/audio/AudioManager.js";
import { MobileSpritePreview } from "./MobileSpritePreview.js";

interface MobileSelectorProps {
  selectedMobileId: number;
  onSelectMobile: (id: number) => void;
  title?: string;
  onClose?: () => void;
}

export const MobileSelector: React.FC<MobileSelectorProps> = ({
  selectedMobileId,
  onSelectMobile,
  title = "SELECCIONAR MÓVIL",
  onClose,
}) => {
  const mobiles = Object.values(MOBILES_DATA);
  const selectedMobile = MOBILES_DATA[selectedMobileId] ?? MOBILES_DATA[0];

  const handleSelect = (id: number) => {
    AudioManager.play("click", 0.7);
    onSelectMobile(id);
    if (onClose) onClose();
  };

  const getMobileBadgeColor = (id: number) => {
    switch (id) {
      case 0: return "#38bdf8";
      case 1: return "#67e8f9";
      case 2: return "#818cf8";
      case 3: return "#c084fc";
      case 4: return "#fb923c";
      case 5: return "#a3e635";
      case 6: return "#60a5fa";
      case 8: return "#facc15";
      case 9: return "#f87171";
      case 10: return "#f97316";
      case 11: return "#f472b6";
      case 12: return "#4ade80";
      case 13: return "#06b6d4";
      case 14: return "#2dd4bf";
      case 15: return "#eab308";
      case 17: return "#84cc16";
      case 19: return "#fb7185";
      case 21: return "#10b981";
      case 22: return "#3b82f6";
      case 23: return "#d946ef";
      case 24: return "#ef4444";
      default: return "#94a3b8";
    }
  };


  return (
    <div className="pixel-box" style={{
      borderRadius: "6px",
      padding: "clamp(10px, 2vw, 18px)",
      color: "var(--color-slate-100)",
      fontFamily: "var(--font-game)",
      maxWidth: "900px",
      width: "min(94vw, 900px)",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      boxSizing: "border-box",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "8px",
        borderBottom: "var(--border-pixel-black)",
        paddingBottom: "8px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "20px" }}>🚀</span>
          <h2 style={{ margin: 0, fontSize: "clamp(14px, 2.5vw, 18px)", letterSpacing: "0.5px", color: "var(--color-primary)", fontWeight: 700 }}>
            {title}
          </h2>
          <span style={{ fontSize: "11px", background: "rgba(56, 189, 248, 0.2)", color: "var(--color-primary)", border: "var(--border-pixel-thin)", padding: "2px 6px", borderRadius: "3px", fontWeight: 700 }}>
            <span className="num-font">{mobiles.length}</span> disponíveis
          </span>
        </div>
        {onClose && (
          <button className="pixel-btn pixel-btn-danger" onClick={onClose} style={{ borderRadius: "3px", cursor: "pointer", padding: "4px 8px", fontSize: "13px", fontWeight: 700, lineHeight: 1 }}>✕</button>
        )}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
        gap: "7px",
        maxHeight: "min(48vh, 430px)",
        overflowY: "auto",
        overflowX: "hidden",
        padding: "2px 3px 5px 2px",
      }}>
        {mobiles.map((m) => {
          const isSelected = m.id === selectedMobileId;
          const color = getMobileBadgeColor(m.id);
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(m.id)}
              style={{
                minWidth: 0,
                minHeight: "142px",
                background: isSelected ? "linear-gradient(180deg, #075985 0%, #0369a1 100%)" : "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
                border: isSelected ? "2px solid #7dd3fc" : "2px solid #020617",
                borderRadius: "4px",
                padding: "8px 5px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                textAlign: "center",
                boxShadow: isSelected ? "0 0 10px rgba(56,189,248,.55), inset 1px 1px 0 #fff" : "inset 1px 1px 0 rgba(255,255,255,.16), 0 2px 0 #000",
              }}
            >
              <div style={{ width: "100%", height: "72px", display: "grid", placeItems: "center", background: "radial-gradient(ellipse,rgba(56,189,248,.16),rgba(2,6,23,.35) 70%)", borderRadius: "3px" }}><MobileSpritePreview mobileId={m.id} size={68} label={m.name} /></div>
              <span style={{ background: `${color}25`, border: `1px solid ${color}80`, color, borderRadius: "3px", fontSize: "10px", fontWeight: 800, padding: "2px 6px", letterSpacing: ".5px" }}>
                {m.name.slice(0, 3).toUpperCase()}
              </span>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: "11px", lineHeight: 1.2, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</span>
              <span className="num-font" style={{ color: isSelected ? "#e0f2fe" : "#94a3b8", fontSize: "10px" }}>{m.minAngle}°–{m.maxAngle}°</span>
              {isSelected && <span style={{ color: "#bae6fd", fontSize: "9px", fontWeight: 900 }}>SELECIONADO</span>}
            </button>
          );
        })}
      </div>

      <section style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        border: "1px solid rgba(56,189,248,.45)",
        borderRadius: "4px",
        background: "linear-gradient(110deg, rgba(8,47,73,.85), rgba(15,23,42,.95))",
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "2px", marginBottom: "3px" }}>MOBILE SELECIONADO</div>
          <h3 style={{ color: "#f8fafc", margin: "0 0 5px", fontSize: "18px" }}>{selectedMobile.name}</h3>
          <p style={{ color: "#cbd5e1", fontSize: "11px", lineHeight: 1.5, margin: 0 }}>{selectedMobile.description}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(54px, 1fr))", gap: "6px", minWidth: "118px" }}>
          <div style={{ background: "#020617", border: "1px solid #334155", borderRadius: "3px", padding: "7px 5px", textAlign: "center" }}>
            <div style={{ color: "#94a3b8", fontSize: "9px" }}>ÂNGULO</div>
            <strong className="num-font" style={{ color: "#e0f2fe", fontSize: "12px" }}>{selectedMobile.minAngle}°–{selectedMobile.maxAngle}°</strong>
          </div>
          <div style={{ background: "#020617", border: "1px solid #334155", borderRadius: "3px", padding: "7px 5px", textAlign: "center" }}>
            <div style={{ color: "#94a3b8", fontSize: "9px" }}>DANO BASE</div>
            <strong className="num-font" style={{ color: "#facc15", fontSize: "12px" }}>{selectedMobile.baseDamage.shot1}</strong>
          </div>
        </div>
      </section>
    </div>
  );
};
