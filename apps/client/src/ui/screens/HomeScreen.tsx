import React from "react";

interface HomeScreenProps {
  onStartSolo: () => void;
  onOpenGarage: () => void;
  onOpenProfile: () => void;
  onOpenMultiplayer: () => void;
  onOpenLobby: () => void;
  onOpenShop: () => void;
}

const actionStyle: React.CSSProperties = {
  width: "min(100%, 360px)",
  minHeight: "52px",
  padding: "12px 18px",
  borderRadius: "4px",
  fontSize: "17px",
  fontWeight: 800,
  cursor: "pointer",
  color: "#fff",
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartSolo, onOpenGarage, onOpenProfile, onOpenMultiplayer, onOpenLobby, onOpenShop,
}) => (
  <main style={{
    position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflowY: "auto", padding: "24px 16px",
    background: "radial-gradient(ellipse at 50% 25%, rgba(14,116,144,.48), transparent 48%), linear-gradient(160deg,#101b35 0%,#070b16 72%,#02040a 100%)",
    color: "#f8fafc", fontFamily: "var(--font-game)",
  }}>
    <section style={{ width: "min(100%, 560px)", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center" }}>
      <div style={{ color: "#38bdf8", fontSize: "13px", letterSpacing: "5px", textShadow: "0 0 16px rgba(56,189,248,.7)" }}>ARCADE • TURN-BASED BATTLE</div>
      <h1 style={{ margin: 0, fontSize: "clamp(48px, 12vw, 82px)", lineHeight: 1, fontWeight: 900, letterSpacing: "3px", color: "#facc15", textShadow: "4px 4px 0 #713f12, 0 0 28px rgba(250,204,21,.24)" }}>GUNFORCE</h1>
      <p style={{ color: "#cbd5e1", fontSize: "15px", margin: "0 0 12px" }}>Escolha seu modo de jogo e prepare-se para a batalha.</p>
      <button className="pixel-btn pixel-btn-primary" style={{ ...actionStyle, background: "linear-gradient(180deg,#0284c7,#075985)" }} onClick={onStartSolo}>⚔️ JOGAR SOLO</button>
      <button className="pixel-btn pixel-btn-slate" style={actionStyle} onClick={onOpenGarage}>🚀 GARAGEM — ESCOLHER MÓVEL</button>
      <button className="pixel-btn pixel-btn-slate" style={actionStyle} onClick={onOpenProfile}>👤 PERFIL E AVATAR</button>
      <button className="pixel-btn pixel-btn-slate" style={actionStyle} onClick={onOpenShop}>🛒 LOJA E INVENTÁRIO</button>
      <button className="pixel-btn pixel-btn-slate" style={actionStyle} onClick={onOpenLobby}>🏛️ LOBBY — SALAS LOCAIS</button>
      <button className="pixel-btn pixel-btn-slate" style={actionStyle} onClick={onOpenMultiplayer}>🌐 LOGIN / MULTIPLAYER</button>
      <div style={{ marginTop: "12px", color: "#64748b", fontSize: "11px", lineHeight: 1.6 }}>
        MODO SOLO DISPONÍVEL NO NAVEGADOR • PROGRESSO LOCAL NESTE DISPOSITIVO
      </div>
    </section>
  </main>
);
