import React, { useState } from "react";
import type { AvatarEquipment } from "../../core/constants/avatarSlots.js";

interface ProfileScreenProps {
  onBack: () => void;
  onSaved?: (nickname: string, gender: "male" | "female", equipment: AvatarEquipment) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onBack, onSaved }) => {
  const [nickname, setNickname] = useState(() => {
    try { return localStorage.getItem("gunforce.nickname") || "Piloto"; } catch { return "Piloto"; }
  });
  const [gender, setGender] = useState<"male" | "female">(() => {
    try { return localStorage.getItem("gunforce.gender") === "female" ? "female" : "male"; } catch { return "male"; }
  });
  const [helmet, setHelmet] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}").helmet === "helmet_default"; } catch { return false; }
  });
  const [hairBack, setHairBack] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}").hairBack === "hairback_default"; } catch { return false; }
  });
  const [saved, setSaved] = useState(false);

  const save = () => {
    const clean = nickname.trim().slice(0, 16) || "Piloto";
    const equipment: AvatarEquipment = {
      helmet: helmet ? "helmet_default" : null,
      hairBack: hairBack ? "hairback_default" : null,
      flag: null,
      pet: null,
    };
    setNickname(clean);
    try {
      localStorage.setItem("gunforce.nickname", clean);
      localStorage.setItem("gunforce.gender", gender);
      localStorage.setItem("gunforce.avatarEquipment", JSON.stringify(equipment));
    } catch {}
    onSaved?.(clean, gender, equipment);
    setSaved(true);
  };

  const optionStyle = (active: boolean): React.CSSProperties => ({
    flex: 1, padding: "12px", border: active ? "2px solid #38bdf8" : "1px solid #334155",
    background: active ? "#164e63" : "#0f172a", color: "#fff", borderRadius: "4px", cursor: "pointer",
  });

  return (
    <main style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", display: "flex", alignItems: "center", justifyContent: "center", overflowY: "auto", padding: "18px", background: "rgba(3,7,18,.96)", color: "#f8fafc" }}>
      <section className="pixel-box" style={{ width: "min(100%, 460px)", maxHeight: "100%", overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 style={{ margin: 0, color: "#38bdf8", fontSize: "22px" }}>👤 PERFIL E AVATAR</h2>
        <label style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#cbd5e1", fontSize: "13px" }}>
          Apelido
          <input value={nickname} maxLength={16} onChange={e => { setNickname(e.target.value); setSaved(false); }} style={{ width: "100%", boxSizing: "border-box", padding: "11px", background: "#020617", border: "1px solid #334155", color: "#fff", borderRadius: "3px" }} />
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", color: "#cbd5e1", fontSize: "13px" }}>
          Modelo do piloto
          <div style={{ display: "flex", gap: "10px" }}>
            <button type="button" onClick={() => { setGender("male"); setSaved(false); }} style={optionStyle(gender === "male")}>👨 Masculino</button>
            <button type="button" onClick={() => { setGender("female"); setSaved(false); }} style={optionStyle(gender === "female")}>👩 Feminino</button>
          </div>
        </div>
        <div style={{ display: "grid", gap: "10px" }}>
          <div style={{ color: "#facc15", fontSize: "13px", fontWeight: 800 }}>ACESSÓRIOS DISPONÍVEIS</div>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={hairBack} onChange={e => { setHairBack(e.target.checked); setSaved(false); }} />
            Cabelo traseiro padrão
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={helmet} onChange={e => { setHelmet(e.target.checked); setSaved(false); }} />
            Capacete padrão
          </label>
        </div>
        <p style={{ margin: 0, color: "#94a3b8", fontSize: "11px", lineHeight: 1.5 }}>As opções usam os sprites já existentes no jogo. Bandeiras e mascotes continuam desativados; novos visuais poderão ser adicionados quando houver artes próprias.</p>
        <button className="pixel-btn pixel-btn-success" onClick={save} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>SALVAR PERFIL E AVATAR</button>
        {saved && <span style={{ color: "#4ade80", fontSize: "12px" }}>Perfil e aparência salvos neste dispositivo.</span>}
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
      </section>
    </main>
  );
};
