import React, { useState } from "react";

interface ProfileScreenProps { onBack: () => void; onSaved?: (nickname: string, gender: "male" | "female") => void; }
export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onBack, onSaved }) => {
  const [nickname, setNickname] = useState(() => {
    try { return localStorage.getItem("gunforce.nickname") || "Piloto"; } catch { return "Piloto"; }
  });
  const [gender, setGender] = useState<"male" | "female">(() => {
    try { return localStorage.getItem("gunforce.gender") === "female" ? "female" : "male"; } catch { return "male"; }
  });
  const [saved, setSaved] = useState(false);
  const save = () => {
    const clean = nickname.trim().slice(0, 16) || "Piloto";
    setNickname(clean);
    try {
      localStorage.setItem("gunforce.nickname", clean);
      localStorage.setItem("gunforce.gender", gender);
    } catch {}
    onSaved?.(clean, gender);
    setSaved(true);
  };
  return (
    <main style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px", background: "rgba(3,7,18,.96)", color: "#f8fafc" }}>
      <section className="pixel-box" style={{ width: "min(100%, 420px)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 style={{ margin: 0, color: "#38bdf8", fontSize: "22px" }}>👤 PERFIL E AVATAR</h2>
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#cbd5e1", fontSize: "13px" }}>
          Apelido
          <input value={nickname} maxLength={16} onChange={e => { setNickname(e.target.value); setSaved(false); }} style={{ width: "100%", padding: "11px", background: "#020617", border: "1px solid #334155", color: "#fff", borderRadius: "3px" }} />
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#cbd5e1", fontSize: "13px" }}>
          Aparência do piloto
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" onClick={() => { setGender("male"); setSaved(false); }} style={{ flex: 1, padding: "12px", border: gender === "male" ? "2px solid #38bdf8" : "1px solid #334155", background: "#0f172a", color: "#fff", borderRadius: "4px", cursor: "pointer" }}>👨 Masculino</button>
            <button type="button" onClick={() => { setGender("female"); setSaved(false); }} style={{ flex: 1, padding: "12px", border: gender === "female" ? "2px solid #38bdf8" : "1px solid #334155", background: "#0f172a", color: "#fff", borderRadius: "4px", cursor: "pointer" }}>👩 Feminino</button>
          </div>
        </div>
        <p style={{ margin: 0, color: "#94a3b8", fontSize: "12px", lineHeight: 1.5 }}>O apelido e o modelo do piloto são salvos neste navegador e usados na batalha. Mais roupas, capacetes, bandeiras e mascotes serão adicionados à personalização.</p>
        <button className="pixel-btn pixel-btn-success" onClick={save} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>SALVAR PERFIL</button>
        {saved && <span style={{ color: "#4ade80", fontSize: "12px" }}>Perfil salvo neste dispositivo.</span>}
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
      </section>
    </main>
  );
};
