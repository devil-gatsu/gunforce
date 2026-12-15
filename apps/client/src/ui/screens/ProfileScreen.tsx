import React, { useState } from "react";

interface ProfileScreenProps { onBack: () => void; }
export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onBack }) => {
  const [nickname, setNickname] = useState(() => {
    try { return localStorage.getItem("gunforce.nickname") || "Piloto"; } catch { return "Piloto"; }
  });
  const [saved, setSaved] = useState(false);
  const save = () => {
    const clean = nickname.trim().slice(0, 16) || "Piloto";
    setNickname(clean);
    try { localStorage.setItem("gunforce.nickname", clean); } catch {}
    setSaved(true);
  };
  return (
    <main style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px", background: "rgba(3,7,18,.96)", color: "#f8fafc" }}>
      <section className="pixel-box" style={{ width: "min(100%, 420px)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 style={{ margin: 0, color: "#38bdf8", fontSize: "22px" }}>👤 PERFIL DO JOGADOR</h2>
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#cbd5e1", fontSize: "13px" }}>
          Apelido
          <input value={nickname} maxLength={16} onChange={e => { setNickname(e.target.value); setSaved(false); }} style={{ width: "100%", padding: "11px", background: "#020617", border: "1px solid #334155", color: "#fff", borderRadius: "3px" }} />
        </label>
        <p style={{ margin: 0, color: "#94a3b8", fontSize: "12px", lineHeight: 1.5 }}>Por enquanto, o perfil é salvo somente neste navegador. Conta online e sincronização entre dispositivos serão etapas futuras.</p>
        <button className="pixel-btn pixel-btn-success" onClick={save} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>SALVAR PERFIL</button>
        {saved && <span style={{ color: "#4ade80", fontSize: "12px" }}>Perfil salvo neste dispositivo.</span>}
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
      </section>
    </main>
  );
};
