import React, { useState } from "react";
import type { AvatarEquipment } from "../../core/constants/avatarSlots.js";
import { ProgressionManager } from "../../core/progression/ProgressionManager.js";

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
  const [helmet, setHelmet] = useState<string | null>(() => {
    try { return JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}").helmet || null; } catch { return null; }
  });
  const [hairBack, setHairBack] = useState<string | null>(() => {
    try { const saved = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}"); return saved.hairBack ?? "hairback_default"; } catch { return "hairback_default"; }
  });
  const [flag, setFlag] = useState<string | null>(() => {
    try { const saved = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}"); return saved.flag === undefined ? "flag_default" : saved.flag; } catch { return "flag_default"; }
  });
  const [pet, setPet] = useState<string | null>(() => {
    try { const saved = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}"); return saved.pet === undefined ? "pet_default" : saved.pet; } catch { return "pet_default"; }
  });
  const [saved, setSaved] = useState(false);
  const [progress, setProgress] = useState(() => ProgressionManager.getProfile());
  const [missions, setMissions] = useState(() => ProgressionManager.getDailyMissions());

  const refreshProgress = () => {
    setProgress(ProgressionManager.getProfile());
    setMissions(ProgressionManager.getDailyMissions());
  };

  const save = () => {
    const clean = nickname.trim().slice(0, 16) || "Piloto";
    const equipment: AvatarEquipment = {
      helmet,
      hairBack,
      flag,
      pet,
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
        <section style={{ display: "grid", gap: "10px", padding: "13px", background: "linear-gradient(135deg,#172554,#0f172a)", border: "1px solid #2563eb", borderRadius: "4px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <strong style={{ color: "#93c5fd", fontSize: "13px" }}>⭐ NÍVEL {progress.level}</strong>
            <strong style={{ color: "#facc15", fontSize: "13px" }}>🪙 {progress.gold} GOLD</strong>
          </div>
          <div style={{ height: "9px", overflow: "hidden", background: "#020617", border: "1px solid #334155", borderRadius: "8px" }}>
            <div style={{ width: `${Math.min(100, progress.xp / ProgressionManager.getNextLevelXp(progress.level) * 100)}%`, height: "100%", background: "linear-gradient(90deg,#2563eb,#38bdf8)" }} />
          </div>
          <div style={{ color: "#cbd5e1", fontSize: "10px" }}>{progress.xp} / {ProgressionManager.getNextLevelXp(progress.level)} XP para o próximo nível</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "6px" }}>
            <div style={{ background: "#020617", padding: "8px 4px", textAlign: "center", borderRadius: "3px" }}><strong style={{ display: "block", color: "#4ade80" }}>{progress.wins}</strong><span style={{ color: "#94a3b8", fontSize: "9px" }}>VITÓRIAS</span></div>
            <div style={{ background: "#020617", padding: "8px 4px", textAlign: "center", borderRadius: "3px" }}><strong style={{ display: "block", color: "#38bdf8" }}>{progress.matches}</strong><span style={{ color: "#94a3b8", fontSize: "9px" }}>PARTIDAS</span></div>
            <div style={{ background: "#020617", padding: "8px 4px", textAlign: "center", borderRadius: "3px" }}><strong style={{ display: "block", color: "#facc15" }}>{progress.totalDamage}</strong><span style={{ color: "#94a3b8", fontSize: "9px" }}>DANO TOTAL</span></div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ color: "#facc15", fontSize: "11px" }}>MISSÕES DIÁRIAS</strong>
            <button type="button" onClick={refreshProgress} style={{ color: "#93c5fd", background: "transparent", border: "1px solid #334155", padding: "3px 6px", fontSize: "9px", cursor: "pointer" }}>ATUALIZAR</button>
          </div>
          {missions.map(mission => (
            <div key={mission.id} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "5px", color: "#cbd5e1", fontSize: "10px" }}>
              <span>{mission.completed ? "✓" : "○"} {mission.title}</span>
              <strong style={{ color: mission.completed ? "#4ade80" : "#facc15" }}>{mission.progress}/{mission.goal}</strong>
              <div style={{ gridColumn: "1 / -1", height: "4px", background: "#020617", borderRadius: "4px", overflow: "hidden" }}><div style={{ width: `${mission.progress / mission.goal * 100}%`, height: "100%", background: mission.completed ? "#22c55e" : "#0ea5e9" }} /></div>
              <span style={{ gridColumn: "1 / -1", color: "#64748b", fontSize: "9px" }}>Recompensa: {mission.reward}</span>
            </div>
          ))}
          <span style={{ color: "#64748b", fontSize: "9px" }}>Progressão salva localmente neste navegador.</span>
        </section>
        <div style={{ display: "grid", gap: "10px" }}>
          <div style={{ color: "#facc15", fontSize: "13px", fontWeight: 800 }}>ACESSÓRIOS DISPONÍVEIS</div>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={!!hairBack} onChange={e => { setHairBack(e.target.checked ? (hairBack || "hairback_default") : null); setSaved(false); }} />
            Cabelo traseiro padrão
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={!!helmet} onChange={e => { setHelmet(e.target.checked ? (helmet || "helmet_default") : null); setSaved(false); }} />
            Capacete padrão
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={!!flag} onChange={e => { setFlag(e.target.checked ? "flag_default" : null); setSaved(false); }} />
            Bandeira padrão
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#e2e8f0", fontSize: "13px" }}>
            <input type="checkbox" checked={!!pet} onChange={e => { setPet(e.target.checked ? "pet_default" : null); setSaved(false); }} />
            Mascote padrão
          </label>
        </div>
        <p style={{ margin: 0, color: "#94a3b8", fontSize: "11px", lineHeight: 1.5 }}>As opções usam peças independentes já presentes no repositório: corpo, rosto, olhos, cabelo, capacete, bandeira e mascote. Óculos e outros acessórios poderão ser adicionados quando houver sprites correspondentes.</p>
        <button className="pixel-btn pixel-btn-success" onClick={save} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>SALVAR PERFIL E AVATAR</button>
        {saved && <span style={{ color: "#4ade80", fontSize: "12px" }}>Perfil e aparência salvos neste dispositivo.</span>}
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
      </section>
    </main>
  );
};
