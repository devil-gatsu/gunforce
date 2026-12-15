import React, { useMemo, useState } from "react";
import { MobileSpritePreview } from "../components/MobileSpritePreview.js";
import { MOBILES_DATA } from "../../core/constants/mobiles.js";

interface OfflineRoom {
  id: string;
  name: string;
  mode: string;
  maxPlayers: number;
  bots: number;
  difficulty: "easy" | "normal" | "hard";
  status: "Aguardando" | "Treino";
}

interface OfflineLobbyScreenProps {
  nickname: string;
  onBack: () => void;
  onStartMatch: (botCount: number, difficulty: "easy" | "normal" | "hard") => void;
}

const initialRooms: OfflineRoom[] = [
  { id: "training-1", name: "Treinamento Metamine", mode: "Solo vs Bots", maxPlayers: 4, bots: 1, difficulty: "easy", status: "Treino" },
  { id: "training-2", name: "Desafio 1 contra 3", mode: "Solo vs Bots", maxPlayers: 4, bots: 3, difficulty: "hard", status: "Treino" },
];

export const OfflineLobbyScreen: React.FC<OfflineLobbyScreenProps> = ({ nickname, selectedMobileId, onBack, onStartMatch }) => {
  const [rooms, setRooms] = useState<OfflineRoom[]>(initialRooms);
  const [activeRoom, setActiveRoom] = useState<OfflineRoom | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [roomName, setRoomName] = useState("Minha sala");
  const [botCount, setBotCount] = useState(1);
  const [difficulty, setDifficulty] = useState<"easy" | "normal" | "hard">("normal");
  const [filter, setFilter] = useState<"Todas" | "Treino">("Todas");

  const visibleRooms = useMemo(() => rooms.filter(room => filter === "Todas" || room.status === filter), [rooms, filter]);

  const createRoom = () => {
    const room: OfflineRoom = {
      id: `local-${Date.now()}`,
      name: roomName.trim().slice(0, 28) || "Minha sala",
      mode: "Solo vs Bots",
      maxPlayers: 4,
      bots: botCount,
      difficulty,
      status: "Treino",
    };
    setRooms(current => [room, ...current]);
    setActiveRoom(room);
    setShowCreate(false);
  };

  const panel: React.CSSProperties = {
    background: "linear-gradient(180deg,rgba(20,36,59,.98),rgba(7,13,25,.98))",
    border: "1px solid rgba(125,211,252,.35)",
    boxShadow: "0 12px 38px rgba(0,0,0,.42), inset 0 1px rgba(255,255,255,.06)",
    borderRadius: "6px",
  };

  return (
    <main style={{ position: "absolute", inset: 0, zIndex: 30, overflowY: "auto", padding: "clamp(12px,3vw,28px)", background: "radial-gradient(ellipse at 50% 0%,rgba(14,116,144,.24),transparent 50%),#050a14", color: "#e2e8f0", fontFamily: "var(--font-game)" }}>
      <div style={{ width: "min(1100px,100%)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "14px" }}>
        <header style={{ ...panel, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "11px", letterSpacing: "3px" }}>GUNFORCE • CHANNEL 01</div><h1 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "clamp(22px,5vw,32px)" }}>LOBBY CLÁSSICO</h1></div>
          <div style={{ textAlign: "right", fontSize: "12px", color: "#cbd5e1" }}>👤 {nickname}<div style={{ color: "#4ade80", marginTop: "4px" }}>● CANAL LOCAL • TREINAMENTO</div></div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "14px" }}>
          <section style={{ ...panel, padding: "14px", minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "12px" }}>
              <h2 style={{ margin: 0, fontSize: "17px", color: "#f8fafc" }}>Lista de salas</h2>
              <button className="pixel-btn pixel-btn-primary" onClick={() => setShowCreate(true)} style={{ padding: "8px 12px", color: "#fff", cursor: "pointer" }}>＋ Criar sala</button>
            </div>
            <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
              {(["Todas","Treino"] as const).map(item => <button key={item} onClick={() => setFilter(item)} style={{ padding: "6px 12px", borderRadius: "3px", border: filter === item ? "1px solid #38bdf8" : "1px solid #334155", background: filter === item ? "#0c4a6e" : "#0f172a", color: "#e2e8f0", cursor: "pointer" }}>{item}</button>)}
            </div>
            <div style={{ display: "grid", gap: "8px" }}>
              {visibleRooms.map(room => (
                <div key={room.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto auto", alignItems: "center", gap: "10px", padding: "10px 12px", background: "linear-gradient(90deg,rgba(8,47,73,.35),rgba(2,6,23,.72))", border: "1px solid #26364d", borderRadius: "4px" }}>
                  <div style={{ minWidth: 0 }}><div style={{ color: "#f8fafc", fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis" }}>{room.name}</div><div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "5px" }}>{room.mode} • Metamine • {room.bots} bot(s) • {room.difficulty === "easy" ? "Fácil" : room.difficulty === "hard" ? "Difícil" : "Normal"}</div></div>
                  <button className="pixel-btn pixel-btn-slate" onClick={() => setActiveRoom(room)} style={{ padding: "8px 12px", color: "#fff", cursor: "pointer" }}>Entrar</button>
                </div>
              ))}
              {visibleRooms.length === 0 && <div style={{ padding: "22px", textAlign: "center", color: "#94a3b8" }}>Nenhuma sala nesta categoria.</div>}
            </div>
            <p style={{ color: "#64748b", fontSize: "10px", lineHeight: 1.5, margin: "12px 0 0" }}>Estas salas são locais e servem para organizar partidas solo. Outros jogadores só poderão entrar quando o multiplayer online estiver conectado a um servidor.</p>
          </section>

          <aside style={{ ...panel, padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: 0, fontSize: "16px", color: "#facc15" }}>Jogador</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "#08111f", border: "1px solid #26364d", borderRadius: "4px" }}>
              <div style={{ width: "76px", height: "76px", display: "grid", placeItems: "center", background: "linear-gradient(145deg,#164e63,#0f172a)", border: "1px solid #38bdf8", borderRadius: "4px" }}><MobileSpritePreview mobileId={selectedMobileId} size={68} label={MOBILES_DATA[selectedMobileId]?.name || "Mobile selecionado"} /></div>
              <div><div style={{ fontWeight: 800 }}>{nickname}</div><div style={{ color: "#4ade80", fontSize: "10px", marginTop: "4px" }}>PILOTO LOCAL</div><div style={{ color: "#7dd3fc", fontSize: "10px", marginTop: "3px" }}>{MOBILES_DATA[selectedMobileId]?.name || "Armor"}</div></div>
            </div>
            <div style={{ color: "#94a3b8", fontSize: "12px", lineHeight: 1.6 }}>Seu piloto e o mobile escolhido na garagem serão usados na partida.</div>
            <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ marginTop: "auto", padding: "10px", color: "#fff", cursor: "pointer" }}>← Voltar ao menu</button>
          </aside>
        </div>

        {activeRoom && (
          <section style={{ ...panel, padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "2px" }}>SALA LOCAL • METAMINE</div><h2 style={{ margin: "4px 0", color: "#f8fafc" }}>{activeRoom.name}</h2></div>
              <button onClick={() => setActiveRoom(null)} style={{ background: "transparent", border: "1px solid #475569", color: "#cbd5e1", padding: "7px 10px", cursor: "pointer" }}>Fechar sala</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "8px", margin: "14px 0" }}>
              <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "10px" }}>MODO</div><strong>Solo vs Bots</strong></div>
              <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "10px" }}>MAPA</div><strong>Metamine</strong></div>
              <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "10px" }}>JOGADORES</div><strong>1 / 4</strong></div>
              <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "10px" }}>DIFICULDADE</div><strong>{activeRoom.difficulty === "easy" ? "Fácil" : activeRoom.difficulty === "hard" ? "Difícil" : "Normal"}</strong></div>
            </div>
            <div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "2px", marginBottom: "8px" }}>VAGAS DA SALA</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(125px,1fr))", gap: "8px", marginBottom: "14px" }}>
              <div style={{ background: "rgba(8,47,73,.55)", border: "1px solid #0ea5e9", borderRadius: "4px", padding: "12px", minHeight: "76px" }}>
                <div style={{ display: "flex", justifyContent: "center", height: "64px" }}><MobileSpritePreview mobileId={selectedMobileId} size={62} label={MOBILES_DATA[selectedMobileId]?.name || "Mobile do jogador"} /></div><strong style={{ display: "block", color: "#f8fafc", fontSize: "12px", overflowWrap: "anywhere" }}>{nickname}</strong><span style={{ color: "#38bdf8", fontSize: "9px" }}>HOST • {MOBILES_DATA[selectedMobileId]?.name || "ARMOR"}</span>
              </div>
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} style={{ background: index < activeRoom.bots ? "rgba(30,41,59,.9)" : "rgba(2,6,23,.55)", border: "1px solid #334155", borderRadius: "4px", padding: "12px", minHeight: "76px" }}>
                  <div style={{ display: "flex", justifyContent: "center", height: "64px" }}>{index < activeRoom.bots ? <MobileSpritePreview mobileId={[1,4,15][index]} size={62} label={MOBILES_DATA[[1,4,15][index]]?.name || "Bot mobile"} /> : <span style={{ fontSize: "22px" }}>＋</span>}</div>
                  <strong style={{ display: "block", color: index < activeRoom.bots ? "#e2e8f0" : "#64748b", fontSize: "12px" }}>{index < activeRoom.bots ? `Bot ${index + 1} • ${MOBILES_DATA[[1,4,15][index]]?.name || "CPU"}` : "Vaga livre"}</strong>
                  <span style={{ color: "#94a3b8", fontSize: "9px" }}>{index < activeRoom.bots ? "OPONENTE CPU" : "NÃO UTILIZADA"}</span>
                </div>
              ))}
            </div>
            <button className="pixel-btn pixel-btn-primary" onClick={() => onStartMatch(activeRoom.bots, activeRoom.difficulty)} style={{ width: "100%", maxWidth: "340px", padding: "12px", color: "#fff", cursor: "pointer" }}>⚔️ Iniciar partida</button>
          </section>
        )}

        {showCreate && (
          <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "grid", placeItems: "center", padding: "16px", background: "rgba(0,0,0,.72)" }}>
            <section style={{ ...panel, width: "min(420px,100%)", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ margin: 0, color: "#facc15" }}>Criar sala local</h2>
              <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Nome da sala<input value={roomName} maxLength={28} onChange={e => setRoomName(e.target.value)} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }} /></label>
              <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Quantidade de bots<select value={botCount} onChange={e => setBotCount(Number(e.target.value))} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }}><option value={1}>1 bot</option><option value={2}>2 bots</option><option value={3}>3 bots</option></select></label>
              <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Dificuldade dos bots<select value={difficulty} onChange={e => setDifficulty(e.target.value as "easy" | "normal" | "hard")} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }}><option value="easy">Fácil</option><option value="normal">Normal</option><option value="hard">Difícil</option></select></label>
              <div style={{ display: "flex", gap: "8px" }}><button className="pixel-btn pixel-btn-primary" onClick={createRoom} style={{ flex: 1, padding: "10px", color: "#fff", cursor: "pointer" }}>Criar</button><button onClick={() => setShowCreate(false)} style={{ padding: "10px", background: "#1e293b", color: "#fff", border: "1px solid #475569", cursor: "pointer" }}>Cancelar</button></div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
};
