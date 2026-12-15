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
    setPreviewItemId(itemId);
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId);
    setNotice(item ? "Experimentando " + item.name + ". Nenhum Gold foi gasto." : "Prévia do item.");
  };

  const equip = (itemId: string) => {
    const next = InventoryManager.equip(itemId);
    if (!next) return;
    setEquipment(next);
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
    <main style={{ position: "fixed", inset: 0, zIndex: 200, width: "100vw", height: "100dvh", boxSizing: "border-box", overflowY: "scroll", overflowX: "hidden", WebkitOverflowScrolling: "touch", overscrollBehaviorY: "contain", touchAction: "pan-y", padding: "clamp(12px,3vw,26px) clamp(12px,3vw,26px) 40px", background: "radial-gradient(ellipse at 50% 0%,rgba(14,116,144,.2),transparent 55%),#050a14", color: "#e2e8f0", fontFamily: "var(--font-game)" }}>
      <div style={{ width: "min(100%,980px)", minHeight: "min-content", margin: "0 auto", display: "grid", gap: "14px", paddingBottom: "24px" }}>
        <header style={{ ...panel, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "3px" }}>GUNFORCE • CUSTOMIZAÇÃO</div><h1 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "clamp(22px,5vw,32px)" }}>LOJA E INVENTÁRIO</h1><div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "5px" }}>Itens cosméticos comprados com Gold conquistado jogando.</div></div>
          <div style={{ textAlign: "right" }}><div style={{ color: "#facc15", fontSize: "21px", fontWeight: 900 }}>🪙 {gold}</div><div style={{ color: "#94a3b8", fontSize: "9px" }}>SEU GOLD</div></div>
        </header>

        <section style={{ ...panel, padding: "16px" }}>
          {previewItemId && <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px", marginBottom: "12px", background: "#082f49", border: "1px solid #0ea5e9", borderRadius: "4px" }}><img alt="" src={import.meta.env.BASE_URL + "sprites/avatars/default/" + (COSMETIC_CATALOG.find(item => item.id === previewItemId)?.baseItemId || "helmet_default") + ".png"} style={{ width: "64px", height: "64px", objectFit: "contain", imageRendering: "pixelated" }} /><div style={{ flex: 1, color: "#e0f2fe", fontSize: "11px" }}><strong>PRÉVIA: {COSMETIC_CATALOG.find(item => item.id === previewItemId)?.name}</strong><div style={{ color: "#bae6fd", marginTop: "4px" }}>Você está experimentando este visual. A prévia não compra nem equipa o item.</div></div><button onClick={() => setPreviewItemId(null)} style={{ padding: "7px", background: "#1e293b", color: "#fff", border: "1px solid #475569", cursor: "pointer" }}>✕</button></div>}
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
