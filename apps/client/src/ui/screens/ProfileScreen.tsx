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
        <section style={{ display: "grid", gap: "12px", padding: "14px", background: "linear-gradient(145deg,#111f35,#080f1d)", border: "1px solid #2563eb", borderRadius: "5px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <strong style={{ color: "#facc15", fontSize: "13px" }}>EDITOR DE AVATAR</strong>
            <span style={{ color: "#64748b", fontSize: "9px" }}>PRÉ-VISUALIZAÇÃO</span>
          </div>
          <div style={{ display: "grid", placeItems: "center", minHeight: "170px", background: "radial-gradient(circle,#1e3a5f 0%,#08111f 68%)", border: "1px solid #263f60", borderRadius: "4px" }}>
            <div aria-label="Prévia do avatar equipado" style={{ position: "relative", width: "128px", height: "128px", imageRendering: "pixelated" }}>
              {[
                { id: flag, z: 1, left: "50%", top: "50%" },
                { id: hairBack, z: 2, left: "50%", top: "50%" },
                { id: gender === "female" ? "body_female" : "body_default", z: 3, left: "50%", top: "50%" },
                { id: gender === "female" ? "face_female" : "face_default", z: 4, left: "61%", top: "41%" },
                { id: gender === "female" ? "eyes_open_female" : "eyes_open", z: 5, left: "61%", top: "41%" },
                { id: helmet, z: 6, left: "61%", top: "41%" },
                { id: pet, z: 7, left: "64%", top: "62%" },
              ].filter(layer => !!layer.id).map((layer, index) => (
                <img key={`${layer.id}-${index}`} alt="" src={`${import.meta.env.BASE_URL}sprites/avatars/default/${layer.id?.replace(/_(blue|red|violet|gold|green)$/, "")}.png`} style={{ position: "absolute", width: "128px", height: "128px", objectFit: "contain", left: layer.left, top: layer.top, transform: "translate(-50%,-50%)", zIndex: layer.z, imageRendering: "pixelated", filter: layer.id?.endsWith("_blue") ? "hue-rotate(165deg) saturate(1.35)" : layer.id?.endsWith("_red") ? "hue-rotate(125deg) saturate(1.6)" : layer.id?.endsWith("_violet") ? "hue-rotate(245deg) saturate(1.5)" : layer.id?.endsWith("_gold") ? "hue-rotate(35deg) saturate(1.7)" : layer.id?.endsWith("_green") ? "hue-rotate(95deg) saturate(1.6)" : "none" }} />
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,150px),1fr))", gap: "9px" }}>
            {([
              { label: "Cabelo traseiro", value: hairBack, set: setHairBack, options: [{ value: "hairback_default", label: "Cabelo padrão" }] },
              { label: "Capacete", value: helmet, set: setHelmet, options: [{ value: "helmet_default", label: "Capacete padrão" }] },
              { label: "Bandeira", value: flag, set: setFlag, options: [{ value: "flag_default", label: "Bandeira padrão" }] },
              { label: "Mascote", value: pet, set: setPet, options: [{ value: "pet_default", label: "Pollito Guardião" }] },
            ] as const).map(slot => (
              <label key={slot.label} style={{ display: "grid", gap: "5px", color: "#cbd5e1", fontSize: "11px" }}>
                {slot.label}
                <select value={slot.value || ""} onChange={e => { slot.set(e.target.value || null); setSaved(false); }} style={{ width: "100%", boxSizing: "border-box", padding: "9px", background: "#020617", border: "1px solid #334155", color: "#fff", borderRadius: "3px" }}>
                  <option value="">Nenhum</option>
                  {slot.options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div style={{ color: "#94a3b8", fontSize: "10px", lineHeight: 1.5 }}>Corpo, rosto e olhos acompanham o modelo masculino/feminino. Cada peça acima pode ser ativada ou removida separadamente. Mais opções aparecerão conforme novos sprites forem adicionados.</div>
        </section>
        <button className="pixel-btn pixel-btn-success" onClick={save} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>SALVAR PERFIL E AVATAR</button>
        {saved && <span style={{ color: "#4ade80", fontSize: "12px" }}>Perfil e aparência salvos neste dispositivo.</span>}
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "10px", cursor: "pointer", color: "#fff" }}>← VOLTAR AO MENU</button>
      </section>
    </main>
  );
};
