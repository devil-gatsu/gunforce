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
  selectedMobileId: number;
  onBack: () => void;
  onStartMatch: (botCount: number, difficulty: "easy" | "normal" | "hard") => void;
}

const initialRooms: OfflineRoom[] = [
  { id: "training-1", name: "Treinamento Metamine", mode: "Solo vs Bots", maxPlayers: 4, bots: 1, difficulty: "easy", status: "Treino" },
  { id: "training-2", name: "Desafio 1 contra 3", mode: "Solo vs Bots", maxPlayers: 4, bots: 3, difficulty: "hard", status: "Treino" },
];

const botMobiles = [1, 4, 15];
const difficultyLabel = (value: OfflineRoom["difficulty"]) => value === "easy" ? "FÁCIL" : value === "hard" ? "DIFÍCIL" : "NORMAL";

export const OfflineLobbyScreen: React.FC<OfflineLobbyScreenProps> = ({ nickname, selectedMobileId, onBack, onStartMatch }) => {
  const [rooms, setRooms] = useState<OfflineRoom[]>(initialRooms);
  const [activeRoom, setActiveRoom] = useState<OfflineRoom | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [roomName, setRoomName] = useState("Minha sala");
  const [botCount, setBotCount] = useState(1);
  const [difficulty, setDifficulty] = useState<OfflineRoom["difficulty"]>("normal");
  const [filter, setFilter] = useState<"Todas" | "Treino">("Todas");
  const visibleRooms = useMemo(() => rooms.filter(room => filter === "Todas" || room.status === filter), [rooms, filter]);
  const mobileName = MOBILES_DATA[selectedMobileId]?.name || "Armor";

  const createRoom = () => {
    const room: OfflineRoom = {
      id: `local-${Date.now()}`, name: roomName.trim().slice(0, 28) || "Minha sala",
      mode: "Solo vs Bots", maxPlayers: 4, bots: botCount, difficulty, status: "Treino",
    };
    setRooms(current => [room, ...current]);
    setActiveRoom(room);
    setShowCreate(false);
  };

  const panel: React.CSSProperties = {
    background: "linear-gradient(180deg,rgba(20,36,59,.98),rgba(7,13,25,.98))",
    border: "1px solid rgba(125,211,252,.3)", borderRadius: "6px",
    boxShadow: "0 12px 38px rgba(0,0,0,.38)",
  };
  const buttonStyle: React.CSSProperties = { padding: "8px 12px", border: "1px solid #334155", borderRadius: "3px", background: "#0f172a", color: "#e2e8f0", cursor: "pointer", fontWeight: 800, fontSize: "10px" };

  return (
    <main onWheel={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch", overscrollBehaviorY: "contain", touchAction: "pan-y", padding: "clamp(12px,3vw,28px)", background: "radial-gradient(ellipse at 50% 0%,rgba(14,116,144,.24),transparent 50%),#050a14", color: "#e2e8f0", fontFamily: "var(--font-game)" }}>
      <div style={{ width: "min(1120px,100%)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "28px" }}>
        <header style={{ ...panel, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "3px" }}>GUNFORCE • CHANNEL 01</div><h1 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "clamp(22px,5vw,32px)" }}>LOBBY CLÁSSICO</h1></div>
          <div style={{ textAlign: "right", fontSize: "11px", color: "#cbd5e1" }}>PILOTO: <strong style={{ color: "#facc15" }}>{nickname}</strong><div style={{ color: "#4ade80", marginTop: "4px" }}>● CANAL LOCAL • TREINAMENTO</div></div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(220px,280px)", gap: "14px", alignItems: "start" }}>
          <section style={{ ...panel, padding: "14px", minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "12px" }}>
              <div><div style={{ color: "#7dd3fc", fontSize: "9px", letterSpacing: "2px" }}>CHANNEL 01 / SALAS</div><h2 style={{ margin: "4px 0 0", fontSize: "17px", color: "#f8fafc" }}>Lista de salas</h2></div>
              <button className="pixel-btn pixel-btn-primary" onClick={() => setShowCreate(true)} style={{ padding: "8px 12px", color: "#fff", cursor: "pointer" }}>＋ CRIAR SALA</button>
            </div>
            <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
              {(["Todas","Treino"] as const).map(item => <button key={item} onClick={() => setFilter(item)} style={{ ...buttonStyle, background: filter === item ? "#075985" : "#0f172a", borderColor: filter === item ? "#38bdf8" : "#334155" }}>{item.toUpperCase()}</button>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 76px 80px", gap: "8px", padding: "7px 10px", color: "#64748b", fontSize: "9px", letterSpacing: "1px", borderBottom: "1px solid #26364d" }}><span>SALA / MAPA / MODO</span><span>VAGAS</span><span>ENTRAR</span></div>
            <div style={{ display: "grid", gap: "7px", marginTop: "7px" }}>
              {visibleRooms.map(room => <div key={room.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 76px 80px", alignItems: "center", gap: "8px", padding: "10px", background: "linear-gradient(90deg,rgba(8,47,73,.35),rgba(2,6,23,.72))", border: "1px solid #26364d", borderRadius: "4px" }}>
                <div style={{ minWidth: 0 }}><strong style={{ display: "block", color: "#f8fafc", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis" }}>{room.name}</strong><span style={{ color: "#94a3b8", fontSize: "10px" }}>{room.mode} • Metamine • {room.bots} bot(s)</span></div>
                <span style={{ color: "#cbd5e1", fontSize: "11px", textAlign: "center" }}>1 / {room.maxPlayers}</span>
                <button className="pixel-btn pixel-btn-slate" onClick={() => setActiveRoom(room)} style={{ padding: "8px 9px", color: "#fff", cursor: "pointer", fontSize: "10px" }}>ENTRAR</button>
              </div>)}
              {visibleRooms.length === 0 && <div style={{ padding: "22px", textAlign: "center", color: "#94a3b8" }}>Nenhuma sala nesta categoria.</div>}
            </div>
            <p style={{ color: "#64748b", fontSize: "10px", lineHeight: 1.5, margin: "12px 0 0" }}>Salas locais para treinamento solo. O lobby online com outros jogadores será ativado quando o servidor multiplayer estiver disponível.</p>
          </section>

          <aside style={{ ...panel, padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ color: "#7dd3fc", fontSize: "9px", letterSpacing: "2px" }}>SEU PILOTO</div>
            <div style={{ display: "grid", placeItems: "center", padding: "8px", background: "radial-gradient(ellipse,rgba(14,116,144,.28),#020617 72%)", border: "1px solid #26364d", borderRadius: "4px" }}><MobileSpritePreview mobileId={selectedMobileId} size={112} label={mobileName} /></div>
            <div><strong style={{ color: "#f8fafc" }}>{nickname}</strong><div style={{ color: "#38bdf8", fontSize: "10px", marginTop: "3px" }}>MOBILE: {mobileName.toUpperCase()}</div></div>
            <div style={{ color: "#94a3b8", fontSize: "11px", lineHeight: 1.6 }}>Seu mobile selecionado na garagem será levado para a partida.</div>
            <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ marginTop: "8px", padding: "10px", color: "#fff", cursor: "pointer" }}>← VOLTAR AO MENU</button>
          </aside>
        </div>

        {activeRoom && <section style={{ ...panel, padding: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <div><div style={{ color: "#7dd3fc", fontSize: "9px", letterSpacing: "2px" }}>SALA LOCAL • METAMINE</div><h2 style={{ margin: "4px 0", color: "#f8fafc" }}>{activeRoom.name}</h2></div>
            <button onClick={() => setActiveRoom(null)} style={buttonStyle}>FECHAR SALA</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: "8px", margin: "14px 0" }}>
            <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "9px" }}>MODO</div><strong>Solo vs Bots</strong></div>
            <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "9px" }}>MAPA</div><strong>Metamine</strong></div>
            <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "9px" }}>JOGADORES</div><strong>{1 + activeRoom.bots} / 4</strong></div>
            <div style={{ background: "#08111f", padding: "10px", borderRadius: "4px" }}><div style={{ color: "#94a3b8", fontSize: "9px" }}>DIFICULDADE</div><strong>{difficultyLabel(activeRoom.difficulty)}</strong></div>
          </div>
          <div style={{ color: "#7dd3fc", fontSize: "9px", letterSpacing: "2px", marginBottom: "8px" }}>JOGADORES E MOBILES</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(125px,1fr))", gap: "8px", marginBottom: "14px" }}>
            <div style={{ background: "rgba(8,47,73,.55)", border: "1px solid #0ea5e9", borderRadius: "4px", padding: "10px", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center" }}><MobileSpritePreview mobileId={selectedMobileId} size={78} label={mobileName} /></div><strong style={{ display: "block", color: "#f8fafc", fontSize: "12px", overflowWrap: "anywhere" }}>{nickname}</strong><span style={{ color: "#38bdf8", fontSize: "9px" }}>HOST • VOCÊ</span>
            </div>
            {Array.from({ length: 3 }, (_, index) => {
              const botId = botMobiles[index];
              return <div key={index} style={{ background: index < activeRoom.bots ? "rgba(30,41,59,.9)" : "rgba(2,6,23,.55)", border: "1px solid #334155", borderRadius: "4px", padding: "10px", textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center" }}>{index < activeRoom.bots ? <MobileSpritePreview mobileId={botId} size={78} label={MOBILES_DATA[botId]?.name || "Bot"} /> : <span style={{ fontSize: "26px", padding: "25px" }}>＋</span>}</div>
                <strong style={{ display: "block", color: index < activeRoom.bots ? "#e2e8f0" : "#64748b", fontSize: "11px" }}>{index < activeRoom.bots ? `Bot ${index + 1} • ${MOBILES_DATA[botId]?.name}` : "Vaga livre"}</strong>
                <span style={{ color: "#94a3b8", fontSize: "9px" }}>{index < activeRoom.bots ? "OPONENTE CPU" : "LIVRE"}</span>
              </div>;
            })}
          </div>
          <button className="pixel-btn pixel-btn-primary" onClick={() => onStartMatch(activeRoom.bots, activeRoom.difficulty)} style={{ width: "100%", maxWidth: "340px", padding: "12px", color: "#fff", cursor: "pointer" }}>⚔️ INICIAR PARTIDA</button>
        </section>}

        {showCreate && <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "grid", placeItems: "center", padding: "16px", background: "rgba(0,0,0,.72)" }}>
          <section style={{ ...panel, width: "min(420px,100%)", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h2 style={{ margin: 0, color: "#facc15" }}>Criar sala local</h2>
            <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Nome da sala<input value={roomName} maxLength={28} onChange={e => setRoomName(e.target.value)} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }} /></label>
            <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Quantidade de bots<select value={botCount} onChange={e => setBotCount(Number(e.target.value))} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }}><option value={1}>1 bot</option><option value={2}>2 bots</option><option value={3}>3 bots</option></select></label>
            <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "#cbd5e1" }}>Dificuldade dos bots<select value={difficulty} onChange={e => setDifficulty(e.target.value as OfflineRoom["difficulty"])} style={{ padding: "10px", background: "#020617", border: "1px solid #334155", color: "#fff" }}><option value="easy">Fácil</option><option value="normal">Normal</option><option value="hard">Difícil</option></select></label>
            <div style={{ display: "flex", gap: "8px" }}><button className="pixel-btn pixel-btn-primary" onClick={createRoom} style={{ flex: 1, padding: "10px", color: "#fff", cursor: "pointer" }}>CRIAR</button><button onClick={() => setShowCreate(false)} style={{ padding: "10px", background: "#1e293b", color: "#fff", border: "1px solid #475569", cursor: "pointer" }}>CANCELAR</button></div>
          </section>
        </div>}
      </div>
    </main>
  );
};
