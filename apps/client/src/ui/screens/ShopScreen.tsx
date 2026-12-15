import React, { useMemo, useState } from "react";
import type { AvatarEquipment, AvatarSlotKey } from "../../core/constants/avatarSlots.js";
import { DEFAULT_AVATAR_EQUIPMENT } from "../../core/constants/avatarSlots.js";
import { ProgressionManager } from "../../core/progression/ProgressionManager.js";
import { COSMETIC_CATALOG, InventoryManager } from "../../core/progression/InventoryManager.js";

interface ShopScreenProps {
  onBack: () => void;
  onEquipmentChanged: (equipment: AvatarEquipment) => void;
}

type ShopCategory = "all" | "head" | "body" | "eyes" | "flag" | "pet" | "glasses";
const categories: { id: ShopCategory; label: string }[] = [
  { id: "all", label: "TODOS" },
  { id: "head", label: "CABEÇA" },
  { id: "body", label: "CORPO" },
  { id: "eyes", label: "OLHOS" },
  { id: "flag", label: "BANDEIRAS" },
  { id: "pet", label: "MASCOTES" },
  { id: "glasses", label: "ÓCULOS" },
];

const assetId = (id: string) => id.replace(/_(blue|red|violet|gold|green)$/, "");
const tintFilter = (id: string) => id.endsWith("_blue") ? "hue-rotate(165deg) saturate(1.35)"
  : id.endsWith("_red") ? "hue-rotate(125deg) saturate(1.6)"
  : id.endsWith("_violet") ? "hue-rotate(245deg) saturate(1.5)"
  : id.endsWith("_gold") ? "hue-rotate(35deg) saturate(1.7)"
  : id.endsWith("_green") ? "hue-rotate(95deg) saturate(1.6)" : "none";

export const ShopScreen: React.FC<ShopScreenProps> = ({ onBack, onEquipmentChanged }) => {
  const [gold, setGold] = useState(() => ProgressionManager.getProfile().gold);
  const [owned, setOwned] = useState(() => InventoryManager.getOwnedItems());
  const [equipment, setEquipment] = useState<AvatarEquipment>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment;
      const gender = localStorage.getItem("gunforce.gender") === "female" ? "female" : "male";
      return { ...DEFAULT_AVATAR_EQUIPMENT[gender], ...saved };
    } catch { return DEFAULT_AVATAR_EQUIPMENT.male; }
  });
  const [previewEquipment, setPreviewEquipment] = useState<AvatarEquipment>(equipment);
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [category, setCategory] = useState<ShopCategory>("all");
  const [notice, setNotice] = useState("");
  const filteredItems = useMemo(
    () => COSMETIC_CATALOG.filter(item => category === "all" || item.category === category),
    [category],
  );

  const refresh = () => {
    setGold(ProgressionManager.getProfile().gold);
    setOwned(InventoryManager.getOwnedItems());
  };
  const buy = (itemId: string) => {
    const result = InventoryManager.purchase(itemId);
    if (!result.success) {
      setNotice(result.reason === "insufficient_gold" ? "Gold insuficiente. Complete partidas para ganhar moedas." : "Este item já está no inventário.");
      return;
    }
    refresh();
    setNotice("Compra concluída! O item está disponível no seu inventário.");
  };
  const tryOn = (itemId: string) => {
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId);
    if (!item) return;
    setPreviewEquipment(current => ({ ...current, [item.slot]: item.id }));
    setPreviewItemId(itemId);
    setNotice("Prévia ativada. Você ainda não gastou Gold.");
  };
  const equip = (itemId: string) => {
    const next = InventoryManager.equip(itemId);
    if (!next) return;
    setEquipment(next);
    setPreviewEquipment(next);
    setPreviewItemId(null);
    onEquipmentChanged(next);
    setNotice("Item equipado no avatar!");
  };
  const unequip = (slot: AvatarSlotKey) => {
    const next = InventoryManager.unequip(slot);
    setEquipment(next);
    setPreviewEquipment(next);
    onEquipmentChanged(next);
    setNotice("Acessório removido.");
  };

  const panel: React.CSSProperties = {
    background: "linear-gradient(180deg,rgba(20,36,59,.98),rgba(7,13,25,.98))",
    border: "1px solid rgba(125,211,252,.3)", borderRadius: "6px",
    boxShadow: "0 12px 38px rgba(0,0,0,.38)",
  };
  const layers = [
    { id: previewEquipment.flag, z: 1, x: 0, y: 0, anchor: 53.125 },
    { id: previewEquipment.hairBack, z: 2, x: 10.5, y: 0, anchor: 53.125 },
    { id: previewEquipment.body, z: 3, x: 0, y: 0, anchor: 53.125 },
    { id: previewEquipment.face, z: 4, x: 10.5, y: -9, anchor: 43.75 },
    { id: previewEquipment.eyes, z: 5, x: 10.5, y: -9, anchor: 43.75 },
    { id: previewEquipment.helmet, z: 6, x: 10.5, y: -9, anchor: 43.75 },
    { id: previewEquipment.pet, z: 7, x: 13.5, y: -13.5, anchor: 53.125 },
  ];

  return (
    <main onWheel={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "auto", boxSizing: "border-box", overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch", overscrollBehaviorY: "contain", touchAction: "pan-y", padding: "clamp(12px,3vw,26px) clamp(12px,3vw,26px) 40px", background: "radial-gradient(ellipse at 50% 0%,rgba(14,116,144,.2),transparent 55%),#050a14", color: "#e2e8f0", fontFamily: "var(--font-game)" }}>
      <div style={{ width: "min(100%,1040px)", margin: "0 auto", display: "grid", gap: "14px", paddingBottom: "24px" }}>
        <header style={{ ...panel, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "3px" }}>GUNFORCE • CUSTOMIZAÇÃO</div><h1 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "clamp(22px,5vw,32px)" }}>LOJA DE AVATARES</h1><div style={{ color: "#94a3b8", fontSize: "11px", marginTop: "5px" }}>Personalize cada parte do piloto usando somente Gold do jogo.</div></div>
          <div style={{ textAlign: "right" }}><div style={{ color: "#facc15", fontSize: "21px", fontWeight: 900 }}>🪙 {gold.toLocaleString("pt-BR")}</div><div style={{ color: "#94a3b8", fontSize: "9px" }}>SEU GOLD</div></div>
        </header>

        <section style={{ ...panel, padding: "14px", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(170px,260px)", gap: "14px", alignItems: "center" }}>
          <div><div style={{ color: "#7dd3fc", fontSize: "10px", letterSpacing: "2px" }}>PROVADOR EM TEMPO REAL</div><h2 style={{ color: "#f8fafc", margin: "4px 0", fontSize: "17px" }}>{previewItemId ? COSMETIC_CATALOG.find(item => item.id === previewItemId)?.name : "Seu piloto"}</h2><p style={{ color: "#94a3b8", fontSize: "11px", lineHeight: 1.5, margin: 0 }}>Experimente qualquer peça antes de comprar. A prévia não altera seu inventário nem consome moedas.</p>
            {previewItemId && <button onClick={() => { setPreviewEquipment(equipment); setPreviewItemId(null); }} style={{ marginTop: "8px", padding: "7px 10px", background: "#1e293b", color: "#fff", border: "1px solid #475569", cursor: "pointer" }}>RESTAURAR VISUAL EQUIPADO</button>}
          </div>
          <div style={{ justifySelf: "center", width: "170px", height: "170px", position: "relative", display: "grid", placeItems: "center", background: "radial-gradient(circle,#1e3a5f,#020617 72%)", border: "1px solid #334155", borderRadius: "6px", overflow: "hidden" }}>
            <div style={{ position: "relative", width: "160px", height: "160px" }}>
              {layers.filter(layer => !!layer.id).map((layer,index) => <img key={String(layer.id)+index} alt="" draggable={false} src={import.meta.env.BASE_URL+"sprites/avatars/default/"+assetId(layer.id!)+".png"} onError={e => { e.currentTarget.style.display = "none"; }} style={{ position: "absolute", width: "160px", height: "160px", objectFit: "fill", left: `calc(50% + ${layer.x}px)`, top: `calc(50% + ${layer.y}px)`, transform: `translate(-50%,-${layer.anchor}%)`, zIndex: layer.z, imageRendering: "pixelated", filter: tintFilter(layer.id!), pointerEvents: "none" }} />)}
            </div>
          </div>
        </section>

        <section style={{ ...panel, padding: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}><h2 style={{ margin: 0, color: "#f8fafc", fontSize: "16px" }}>Catálogo</h2><span style={{ color: "#94a3b8", fontSize: "10px" }}>{owned.length} item(ns) no inventário</span></div>
          <div role="tablist" aria-label="Categorias da loja" style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "9px" }}>
            {categories.map(item => <button key={item.id} role="tab" aria-selected={category === item.id} onClick={() => setCategory(item.id)} style={{ flex: "0 0 auto", padding: "8px 11px", background: category === item.id ? "#075985" : "#0f172a", color: category === item.id ? "#fff" : "#94a3b8", border: category === item.id ? "1px solid #38bdf8" : "1px solid #334155", borderRadius: "4px", cursor: "pointer", fontSize: "10px", fontWeight: 800 }}>{item.label}</button>)}
          </div>
          {category === "glasses" ? (
            <div style={{ padding: "24px 12px", textAlign: "center", background: "#08111f", border: "1px dashed #475569", borderRadius: "5px" }}><div style={{ fontSize: "30px" }}>🕶️</div><strong style={{ color: "#facc15" }}>Óculos em breve</strong><p style={{ color: "#94a3b8", fontSize: "11px", margin: "7px 0 0" }}>O repositório ainda não contém uma arte de óculos. A categoria ficará disponível quando adicionarmos um sprite próprio, sem usar desenhos provisórios.</p></div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "10px" }}>
              {filteredItems.map(item => {
                const isOwned = owned.includes(item.id);
                const isEquipped = equipment[item.slot] === item.id;
                return <article key={item.id} style={{ padding: "12px", background: "#08111f", border: isEquipped ? "1px solid #4ade80" : "1px solid #26364d", borderRadius: "5px", display: "grid", gap: "9px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "66px", height: "66px", display: "grid", placeItems: "center", background: "linear-gradient(145deg,#172554,#020617)", border: "1px solid #334155", borderRadius: "5px", overflow: "hidden" }}><img alt="" src={`${import.meta.env.BASE_URL}sprites/avatars/default/${item.baseItemId}.png`} onError={e => { e.currentTarget.style.display = "none"; }} style={{ width: "60px", height: "60px", objectFit: "contain", imageRendering: "pixelated", filter: tintFilter(item.id) }} /></div>
                    <div style={{ minWidth: 0 }}><strong style={{ color: "#f8fafc", fontSize: "13px" }}>{item.name}</strong><div style={{ color: item.rarity === "epic" ? "#facc15" : item.rarity === "rare" ? "#c084fc" : "#7dd3fc", fontSize: "9px", marginTop: "4px" }}>{item.rarity.toUpperCase()} • {item.category.toUpperCase()}</div></div>
                  </div>
                  <p style={{ margin: 0, color: "#94a3b8", fontSize: "11px", lineHeight: 1.5, minHeight: "32px" }}>{item.description}</p>
                  <button onClick={() => tryOn(item.id)} style={{ padding: "9px", border: "1px solid #0ea5e9", borderRadius: "3px", background: previewItemId === item.id ? "#164e63" : "#0c4a6e", color: "#fff", cursor: "pointer", fontWeight: 800 }}>{previewItemId === item.id ? "✓ EXPERIMENTANDO" : "👁 EXPERIMENTAR"}</button>
                  {isOwned ? <button disabled={isEquipped} onClick={() => equip(item.id)} style={{ padding: "9px", border: "1px solid #0ea5e9", borderRadius: "3px", background: isEquipped ? "#14532d" : "#075985", color: "#fff", cursor: isEquipped ? "default" : "pointer", fontWeight: 800 }}>{isEquipped ? "✓ EQUIPADO" : "EQUIPAR"}</button>
                    : <button onClick={() => buy(item.id)} style={{ padding: "9px", border: "1px solid #a16207", borderRadius: "3px", background: "#713f12", color: "#fff", cursor: "pointer", fontWeight: 800 }}>🪙 COMPRAR • {item.priceGold} GOLD</button>}
                </article>;
              })}
            </div>
          )}
          {notice && <div role="status" style={{ marginTop: "12px", padding: "10px", background: "#0f172a", border: "1px solid #334155", borderRadius: "4px", color: "#bae6fd", fontSize: "11px" }}>{notice}</div>}
        </section>

        <section style={{ ...panel, padding: "14px" }}>
          <h2 style={{ margin: "0 0 10px", fontSize: "15px", color: "#f8fafc" }}>Equipamentos ativos</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: "8px" }}>
            {(["hairBack","helmet","face","eyes","body","flag","pet"] as AvatarSlotKey[]).map(slot => {
              const item = COSMETIC_CATALOG.find(entry => entry.id === equipment[slot]);
              return <div key={slot} style={{ padding: "10px", background: "#08111f", border: "1px solid #26364d", borderRadius: "4px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <div style={{ minWidth: 0 }}><div style={{ color: "#64748b", fontSize: "9px" }}>{slot === "hairBack" ? "CABELO" : slot.toUpperCase()}</div><strong style={{ fontSize: "11px" }}>{item?.name || "Padrão / nenhum"}</strong></div>
                {item && <button onClick={() => unequip(slot)} style={{ padding: "6px 8px", background: "#1e293b", color: "#cbd5e1", border: "1px solid #475569", cursor: "pointer", fontSize: "9px" }}>REMOVER</button>}
              </div>;
            })}
          </div>
        </section>
        <p style={{ margin: 0, color: "#64748b", fontSize: "10px", lineHeight: 1.5 }}>Compras e inventário são locais e usam apenas Gold do jogo. Óculos e novos modelos de acessórios dependem da inclusão de sprites reais.</p>
        <button className="pixel-btn pixel-btn-slate" onClick={onBack} style={{ padding: "11px", color: "#fff", cursor: "pointer" }}>← VOLTAR AO MENU</button>
      </div>
    </main>
  );
};
