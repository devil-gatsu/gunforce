import React from "react";
import { MobileSelector } from "../components/MobileSelector.js";

interface GarageScreenProps {
  selectedMobileId: number;
  onSelectMobile: (id: number) => void;
  onBack: () => void;
}

export const GarageScreen: React.FC<GarageScreenProps> = ({ selectedMobileId, onSelectMobile, onBack }) => (
  <main style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", display: "flex", alignItems: "center", justifyContent: "center", overflowY: "auto", padding: "20px 12px", background: "rgba(3,7,18,.96)" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", width: "100%" }}>
      <MobileSelector selectedMobileId={selectedMobileId} onSelectMobile={onSelectMobile} title="GARAGEM — SEUS MÓVEIS" />
      <p style={{ color: "#94a3b8", fontSize: "12px", textAlign: "center", maxWidth: "520px" }}>Sua escolha fica salva neste navegador e será usada na próxima partida solo.</p>
      <button className="pixel-btn pixel-btn-primary" onClick={onBack} style={{ padding: "10px 24px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
    </div>
  </main>
);
