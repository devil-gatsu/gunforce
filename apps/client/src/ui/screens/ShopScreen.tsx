import React, { useState } from "react";
import type { AvatarEquipment } from "../../core/constants/avatarSlots.js";
import { ProgressionManager } from "../../core/progression/ProgressionManager.js";
import { COSMETIC_CATALOG, InventoryManager } from "../../core/progression/InventoryManager.js";

interface ShopScreenProps {
  onBack: () => void;
  onEquipmentChanged: (equipment: AvatarEquipment) => void;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({ onBack, onEquipmentChanged }) => {
  const [gold, setGold] = useState(() => ProgressionManager.getProfile().gold);
  const [owned, setOwned] = useState(() => InventoryManager.getOwnedItems());
  const [equipment, setEquipment] = useState<AvatarEquipment>(() => {
    try { return JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment; } catch { return {}; }
  });
  const [notice, setNotice] = useState("");
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [previewEquipment, setPreviewEquipment] = useState<AvatarEquipment>(equipment);
  const gender = (() => { try { return localStorage.getItem("gunforce.gender") === "female" ? "female" : "male"; } catch { return "male"; } })();

  const refresh = () => {
    setGold(ProgressionManager.getProfile().gold);
    setOwned(InventoryManager.getOwnedItems());
  };

  const buy = (itemId: string) => {
    const result = InventoryManager.purchase(itemId);
    if (!result.success) {
      setNotice(result.reason === "insufficient_gold" ? "Gold insuficiente. Jogue partidas para ganhar mais moedas." : "Este item já está no seu inventário.");
      return;
    }
    refresh();
    setNotice("Item comprado e adicionado ao inventário!");
  };

  const tryOn = (itemId: string) => {
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId);
    if (!item) return;
    setPreviewItemId(itemId);
    setPreviewEquipment(current => ({ ...current, [item.slot]: item.id }));
    setNotice("Experimentando " + item.name + ". Nenhum Gold foi gasto.");
  };

  const equip = (itemId: string) => {
    const next = InventoryManager.equip(itemId);
    if (!next) return;
    setEquipment(next);
    setPreviewEquipment(next);
    setPreviewItemId(null);
    onEquipmentChanged(next);
    setNotice("Visual equipado! Ele será usado nas próximas partidas.");
  };

  const unequip = (slot: "helmet" | "hairBack") => {
    const next = InventoryManager.unequip(slot);
    setEquipment(next);
    onEquipmentChanged(next);
    setNotice("Acessório removido.");
  };

  const panel: React.CSSProperties = {
    background: "linear-gradient(180deg,rgba(20,36,59,.98),rgba(7,13,25,.98))",
    border: "1px solid rgba(125,211,252,.3)",
    borderRadius: "6px",
    boxShadow: "0 12px 38px rgba(0,0,0,.38)",
  };

  return (
    <main onWheel={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} style={{ position: "fixed", top: 0, right: 0, bottom: 0, left: 0, zIndex: 9999, width: "100%", height: "auto", minHeight: 0, boxSizing: "border-box", display: "block", overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch", overscrollBehaviorY: "auto", touchAction: "pan-y", pointerEvents: "auto", padding: "clamp(12px,3vw,26px) clamp(12px,3vw,26px) 40px", background: "radial-gradient(ellipse at 50% 0%,rgba(14,116,144,.2),transparent 55%),#050a14", color: "#e2e8f0", fontFamily: "var(--font-game)" }}>
      <div style={{ width: "min(100%,980px)", minHeight: "100%", height: "auto", margin: "0 auto", display: "grid", alignContent: "start", gap: "14px", paddingBottom: "24px" }}>
        <header style={{ ...panel, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "3px" }}>GUNFORCE • CUSTOMIZAÇÃO</div><h1 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "clamp(22px,5vw,32px)" }}>LOJA E INVENTÁRIO</h1><div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "5px" }}>Itens cosméticos comprados com Gold conquistado jogando.</div></div>
          <div style={{ textAlign: "right" }}><div style={{ color: "#facc15", fontSize: "21px", fontWeight: 900 }}>🪙 {gold}</div><div style={{ color: "#94a3b8", fontSize: "9px" }}>SEU GOLD</div></div>
        </header>

        <section style={{ ...panel, padding: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "112px 1fr", alignItems: "center", gap: "12px", padding: "10px", marginBottom: "12px", background: "#08111f", border: "1px solid #26364d", borderRadius: "4px" }}><div style={{ display: "grid", placeItems: "center", width: "108px", height: "108px", background: "radial-gradient(circle,#1e3a5f,#020617 70%)", overflow: "hidden" }}><div style={{ position: "relative", width: "96px", height: "96px" }}>{[{id:previewEquipment.flag ?? "flag_default",z:1,x:0,y:0,a:53.125},{id:previewEquipment.hairBack ?? "hairback_default",z:2,x:10.5,y:0,a:53.125},{id:previewEquipment.body ?? (gender === "female" ? "body_female" : "body_default"),z:3,x:0,y:0,a:53.125},{id:previewEquipment.face ?? (gender === "female" ? "face_female" : "face_default"),z:4,x:10.5,y:-9,a:43.75},{id:previewEquipment.eyes ?? (gender === "female" ? "eyes_open_female" : "eyes_open"),z:5,x:10.5,y:-9,a:43.75},{id:previewEquipment.helmet,z:6,x:10.5,y:-9,a:43.75},{id:previewEquipment.pet ?? "pet_default",z:7,x:13.5,y:-13.5,a:53.125}].filter(layer=>!!layer.id).map((layer,index)=><img key={String(layer.id)+index} alt="" src={import.meta.env.BASE_URL+"sprites/avatars/default/"+layer.id!.replace(/_(blue|red|violet|gold|green)$/,"")+".png"} onError={e=>{e.currentTarget.style.display="none";}} style={{position:"absolute",width:"96px",height:"96px",objectFit:"fill",left:"calc(50% + "+layer.x+"px)",top:"calc(50% + "+layer.y+"px)",transform:"translate(-50%,-"+layer.a+"%)",zIndex:layer.z,imageRendering:"pixelated",pointerEvents:"none"}} />)}</div></div><div style={{minWidth:0,color:"#e0f2fe",fontSize:"11px"}}><strong style={{color:"#facc15"}}>{previewItemId ? "EXPERIMENTANDO: "+(COSMETIC_CATALOG.find(item=>item.id===previewItemId)?.name || "") : "PRÉVIA DO SEU AVATAR"}</strong><div style={{color:"#bae6fd",marginTop:"5px",lineHeight:1.5}}>Experimente o item no seu piloto antes de comprar. A prévia não gasta Gold nem altera seu inventário.</div>{previewItemId && <button onClick={()=>{setPreviewItemId(null);setPreviewEquipment(equipment);setNotice("Prévia restaurada.");}} style={{marginTop:"7px",padding:"6px 8px",background:"#1e293b",color:"#fff",border:"1px solid #475569",cursor:"pointer"}}>LIMPAR EXPERIMENTAÇÃO</button>}</div></div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
            <h2 style={{ margin: 0, fontSize: "16px", color: "#f8fafc" }}>Catálogo de cosméticos</h2>
            <span style={{ color: "#94a3b8", fontSize: "10px" }}>{owned.length} item(ns) desbloqueado(s)</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "10px" }}>
            {COSMETIC_CATALOG.map(item => {
              const isOwned = owned.includes(item.id);
              const isEquipped = equipment[item.slot] === item.id;
              return (
                <article key={item.id} style={{ padding: "13px", background: "#08111f", border: isEquipped ? "1px solid #4ade80" : "1px solid #26364d", borderRadius: "5px", display: "grid", gap: "9px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "58px", height: "58px", display: "grid", placeItems: "center", background: "linear-gradient(145deg,#172554,#020617)", border: "1px solid #334155", borderRadius: "5px", overflow: "hidden" }}>
                      <img alt="" src={`${import.meta.env.BASE_URL}sprites/avatars/default/${item.baseItemId}.png`} style={{ width: "54px", height: "54px", objectFit: "contain", imageRendering: "pixelated", filter: item.id.includes("red") ? "hue-rotate(125deg) saturate(1.6)" : item.id.includes("violet") ? "hue-rotate(245deg) saturate(1.5)" : item.id.includes("gold") ? "hue-rotate(35deg) saturate(1.7)" : item.id.includes("green") ? "hue-rotate(95deg) saturate(1.6)" : "hue-rotate(165deg) saturate(1.35)" }} />
                    </div>
                    <div style={{ minWidth: 0 }}><strong style={{ color: "#f8fafc", fontSize: "13px" }}>{item.name}</strong><div style={{ color: item.rarity === "rare" ? "#c084fc" : "#7dd3fc", fontSize: "9px", marginTop: "4px" }}>{item.rarity === "rare" ? "RARO" : "COMUM"} • {item.slot === "helmet" ? "CAPACETE" : "CABELO"}</div></div>
                  </div>
                  <p style={{ margin: 0, color: "#94a3b8", fontSize: "11px", lineHeight: 1.5, minHeight: "32px" }}>{item.description}</p>
                  <button onClick={() => tryOn(item.id)} style={{ padding: "9px", border: "1px solid #0ea5e9", borderRadius: "3px", background: previewItemId === item.id ? "#164e63" : "#0c4a6e", color: "#fff", cursor: "pointer", fontWeight: 800 }}>{previewItemId === item.id ? "✓ EXPERIMENTANDO" : "👁 EXPERIMENTAR"}</button>
                  {isOwned ? (
                    <button disabled={isEquipped} onClick={() => equip(item.id)} style={{ padding: "9px", border: "1px solid #0ea5e9", borderRadius: "3px", background: isEquipped ? "#14532d" : "#075985", color: "#fff", cursor: isEquipped ? "default" : "pointer", fontWeight: 800 }}>{isEquipped ? "✓ EQUIPADO" : "EQUIPAR"}</button>
                  ) : (
                    <button onClick={() => buy(item.id)} style={{ padding: "9px", border: "1px solid #a16207", borderRadius: "3px", background: "#713f12", color: "#fff", cursor: "pointer", fontWeight: 800 }}>🪙 COMPRAR • {item.priceGold} GOLD</button>
                  )}
                </article>
              );
            })}
          </div>
          {notice && <div role="status" style={{ marginTop: "12px", padding: "10px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#bae6fd", fontSize: "11px" }}>{notice}</div>}
        </section>

        <section style={{ ...panel, padding: "16px" }}>
          <h2 style={{ margin: "0 0 10px", fontSize: "15px", color: "#f8fafc" }}>Seu inventário equipado</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "8px" }}>
            {(["helmet", "hairBack"] as const).map(slot => {
              const current = COSMETIC_CATALOG.find(item => item.id === equipment[slot]);
              return <div key={slot} style={{ padding: "10px", background: "#08111f", border: "1px solid #26364d", borderRadius: "4px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <div><div style={{ color: "#64748b", fontSize: "9px" }}>{slot === "helmet" ? "CAPACETE" : "CABELO"}</div><strong style={{ fontSize: "11px" }}>{current?.name || "Nenhum equipado"}</strong></div>
                {current && <button onClick={() => unequip(slot)} style={{ padding: "6px 8px", background: "#1e293b", color: "#cbd5e1", border: "1px solid #475569", cursor: "pointer", fontSize: "9px" }}>REMOVER</button>}
              </div>;
            })}
          </div>
        </section>
        <p style={{ margin: 0, color: "#64748b", fontSize: "10px", lineHeight: 1.5 }}>A loja usa apenas Gold do jogo. Compras e inventário ficam salvos neste navegador; não há dinheiro real, anúncios ou serviços pagos.</p>
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "11px", color: "#fff", cursor: "pointer" }}>← VOLTAR AO MENU</button>
      </div>
    </main>
  );
};
