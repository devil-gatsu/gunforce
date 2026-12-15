import React, { useMemo, useState } from "react";
import type { AvatarEquipment, AvatarSlotKey } from "../../core/constants/avatarSlots.js";
import { DEFAULT_AVATAR_EQUIPMENT } from "../../core/constants/avatarSlots.js";
import { ProgressionManager } from "../../core/progression/ProgressionManager.js";
import { COSMETIC_CATALOG, InventoryManager } from "../../core/progression/InventoryManager.js";
import { DRAGONBOUND_AVATARS, dragonboundAvatarSrc } from "../../core/constants/dragonboundAvatarCatalog.js";
import { AvatarPreview } from "../components/AvatarPreview.js";

interface ShopScreenProps {
  onBack: () => void;
  onEquipmentChanged: (equipment: AvatarEquipment) => void;
}
type ShopCategory = "all" | "head" | "body" | "eyes" | "flag" | "pet";
const categories: { id: ShopCategory; label: string; icon: string }[] = [
  { id: "all", label: "TODOS", icon: "✦" }, { id: "head", label: "CABEÇA", icon: "♟" },
  { id: "body", label: "CORPO", icon: "▣" }, { id: "eyes", label: "ÓCULOS", icon: "◉" },
  { id: "flag", label: "BANDEIRAS", icon: "⚑" }, { id: "pet", label: "MASCOTES", icon: "♧" },
];
const tintFilter = (id: string) => id.endsWith("_blue") ? "hue-rotate(165deg) saturate(1.35)"
  : id.endsWith("_red") ? "hue-rotate(125deg) saturate(1.6)"
  : id.endsWith("_violet") ? "hue-rotate(245deg) saturate(1.5)"
  : id.endsWith("_gold") ? "hue-rotate(35deg) saturate(1.7)"
  : id.endsWith("_green") ? "hue-rotate(95deg) saturate(1.6)" : "none";
const slotLabel: Record<AvatarSlotKey,string> = { hairBack:"CABELO", helmet:"CABEÇA", face:"ROSTO", eyes:"OLHOS", body:"CORPO", flag:"BANDEIRA", pet:"MASCOTE" };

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
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState("");
  const filteredItems = useMemo(() => COSMETIC_CATALOG.filter(item => category === "all" || item.category === category), [category]);
  const pageSize = 9;
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const visibleItems = filteredItems.slice(page * pageSize, (page + 1) * pageSize);
  const changeCategory = (next: ShopCategory) => { setCategory(next); setPage(0); };
  const refresh = () => { setGold(ProgressionManager.getProfile().gold); setOwned(InventoryManager.getOwnedItems()); };
  const tryOn = (itemId: string) => {
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId); if (!item) return;
    setPreviewEquipment(current => ({ ...current, [item.slot]: item.id }));
    setPreviewItemId(itemId); setNotice("PRÉVIA ATIVADA • Nenhum Gold foi utilizado.");
  };
  const buy = (itemId: string) => {
    const result = InventoryManager.purchase(itemId);
    if (!result.success) { setNotice(result.reason === "insufficient_gold" ? "GOLD INSUFICIENTE • Jogue partidas para ganhar moedas." : "Este item já está no inventário."); return; }
    refresh(); setNotice("COMPRA CONFIRMADA • Item adicionado ao inventário.");
  };
  const equip = (itemId: string) => {
    const next = InventoryManager.equip(itemId); if (!next) return;
    setEquipment(next); setPreviewEquipment(next); setPreviewItemId(null); onEquipmentChanged(next); setNotice("ITEM EQUIPADO NO AVATAR.");
  };
  const unequip = (slot: AvatarSlotKey) => {
    const next = InventoryManager.unequip(slot); setEquipment(next); setPreviewEquipment(next);
    onEquipmentChanged(next); setNotice("ACESSÓRIO REMOVIDO.");
  };
  const panel: React.CSSProperties = { background:"linear-gradient(180deg,#087da9 0%,#005278 100%)", border:"3px solid #00354d", boxShadow:"inset 0 0 0 2px #42d9ed, 0 4px 0 #002b42", borderRadius:12 };
  const ownedCatalog = COSMETIC_CATALOG.filter(item => owned.includes(item.id));
  return (
    <main onWheel={e=>e.stopPropagation()} onTouchMove={e=>e.stopPropagation()} style={{position:"absolute",inset:0,zIndex:30,pointerEvents:"auto",overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch",overscrollBehaviorY:"contain",touchAction:"pan-y",padding:"clamp(8px,2vw,20px)",background:"radial-gradient(ellipse at 50% 0%,#65d9ed 0%,#0a82b5 48%,#03476e 100%)",color:"#eaffff",fontFamily:"var(--font-game)"}}>
      <div style={{width:"min(1240px,100%)",margin:"0 auto",display:"grid",gridTemplateColumns:"minmax(0,1.85fr) minmax(270px,.9fr)",gap:12,alignItems:"stretch"}}>
        <section style={{...panel,padding:10,minWidth:0,display:"flex",flexDirection:"column",gap:9}}>
          <header style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:10,alignItems:"center",padding:"4px 6px"}}>
            <div><div style={{fontSize:10,color:"#c5f8ff",textShadow:"1px 2px #00415b",letterSpacing:2}}>GUNFORCE • CUSTOMIZAÇÃO</div><h1 style={{margin:"2px 0",fontSize:"clamp(20px,3vw,29px)",color:"#fff",textShadow:"2px 3px #00435e"}}>AVATAR SHOP</h1></div>
            <div style={{background:"#003b55",border:"2px solid #54d9ed",borderRadius:7,padding:"7px 12px",textAlign:"right",boxShadow:"inset 0 0 8px #001e31"}}><div style={{fontSize:9,color:"#a7eefa"}}>SEU SALDO</div><strong style={{fontSize:18,color:"#ffed57",textShadow:"1px 2px #704900"}}>🪙 {gold.toLocaleString("pt-BR")} GOLD</strong></div>
          </header>
          <div style={{display:"flex",gap:5,flexWrap:"wrap",padding:"5px 2px",borderTop:"2px solid #8cf5ff",borderBottom:"2px solid #00435e"}}>
            {categories.map(c=><button key={c.id} onClick={()=>changeCategory(c.id)} style={{flex:"1 1 auto",minWidth:76,padding:"8px 5px",border:category===c.id?"2px solid #fff":"2px solid #005174",borderRadius:7,background:category===c.id?"linear-gradient(#fff,#7deaff 42%,#0783bd 44%,#00527c)":"linear-gradient(#43c9e7,#0878a8)",color:"#fff",fontWeight:900,fontSize:10,textShadow:"1px 2px #00334b",boxShadow:"0 2px 0 #00354d",cursor:"pointer"}}>{c.icon} {c.label}</button>)}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,padding:"0 4px"}}><strong style={{fontSize:14,textShadow:"1px 2px #00415b"}}>ITENS DISPONÍVEIS</strong><span style={{fontSize:10,color:"#c8f7ff"}}>{filteredItems.length} itens • {owned.length} no inventário</span></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8,alignContent:"start"}}>
            {visibleItems.map(item=>{
              const isOwned=owned.includes(item.id),isEquipped=equipment[item.slot]===item.id;
              return <article key={item.id} style={{minWidth:0,display:"flex",flexDirection:"column",gap:5,padding:6,background:"linear-gradient(180deg,#0798c6,#006087)",border:"2px solid #003c58",borderRadius:8,boxShadow:"inset 0 0 0 1px #55dbed,0 2px 0 #00364e"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:3,background:"linear-gradient(90deg,#8cf0fa,#12a8d1)",borderRadius:5,padding:"4px 5px",color:"#00374d",fontSize:10,fontWeight:900}}><span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</span><span style={{flex:"0 0 auto",background:"#075b9b",color:"#fff",borderRadius:4,padding:"2px 4px",fontSize:8}}>GOLD</span></div>
                <div style={{display:"grid",gridTemplateColumns:"minmax(55px,1fr) minmax(42px,.55fr)",gap:4,alignItems:"center",minHeight:82}}>
                  <div style={{height:82,display:"grid",placeItems:"center",background:"#dceef0",border:"2px solid #00516e",borderRadius:3,overflow:"hidden"}}>{(() => { const original = item.id.startsWith("db-avatar-") ? DRAGONBOUND_AVATARS.find(entry => entry.id === Number(item.id.slice(10))) : undefined; return original ? <div role="img" aria-label={item.name} style={{width:original.frame.width,height:original.frame.height,maxWidth:76,maxHeight:76,backgroundImage:"url("+dragonboundAvatarSrc(original)+")",backgroundRepeat:"no-repeat",backgroundPosition:"-"+original.frame.x+"px 0",imageRendering:"pixelated",transform:"scale(1.25)",transformOrigin:"center"}}/> : <img alt={item.name} src={import.meta.env.BASE_URL+"sprites/avatars/default/"+item.baseItemId+".png"} onError={e=>{e.currentTarget.style.display="none"}} style={{width:"100%",height:"100%",objectFit:"contain",imageRendering:"pixelated",filter:tintFilter(item.id)}} />; })()}</div>
                  <div style={{display:"grid",gap:4,fontSize:9,color:"#e2fbff",fontWeight:900}}><span>✦ {item.rarity.toUpperCase()}</span><span>♟ {slotLabel[item.slot]}</span><span>{isEquipped?"✓ EQUIPADO":isOwned?"✓ POSSUI":"＋ DISPONÍVEL"}</span></div>
                </div>
                <div style={{textAlign:"center",fontWeight:900,lineHeight:1.12,color:"#ffef52",textShadow:"1px 2px #704900",fontSize:14}}>{isOwned?"ADQUIRIDO":item.priceGold.toLocaleString("pt-BR")+" GOLD"}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
                  <button onClick={()=>tryOn(item.id)} style={{padding:"7px 2px",border:"2px solid #b7f6ff",borderRadius:5,background:previewItemId===item.id?"#004d6d":"linear-gradient(#d8fbff,#169fc9)",color:previewItemId===item.id?"#fff":"#003c55",fontSize:9,fontWeight:900,cursor:"pointer"}}>{previewItemId===item.id?"PROVANDO":"PROVAR"}</button>
                  {isOwned?<button disabled={isEquipped} onClick={()=>equip(item.id)} style={{padding:"7px 2px",border:"2px solid #b7f6ff",borderRadius:5,background:isEquipped?"#287b62":"linear-gradient(#e8ffdc,#51b878)",color:"#003e36",fontSize:9,fontWeight:900,cursor:isEquipped?"default":"pointer"}}>{isEquipped?"EQUIPADO":"EQUIPAR"}</button>:<button onClick={()=>buy(item.id)} style={{padding:"7px 2px",border:"2px solid #fff0a0",borderRadius:5,background:"linear-gradient(#fff5a7,#dba51a)",color:"#563400",fontSize:9,fontWeight:900,cursor:"pointer"}}>COMPRAR</button>}
                </div>
              </article>;
            })}
          </div>
          <nav aria-label="Paginação dos avatares" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,padding:"8px 4px",background:"#004663",border:"2px solid #42c9e5",borderRadius:7}}>
            <button type="button" onClick={()=>setPage(current=>Math.max(0,current-1))} disabled={page===0} style={{padding:"7px 13px",border:"2px solid #b7f6ff",borderRadius:5,background:page===0?"#456b78":"linear-gradient(#e5fdff,#159bc8)",color:page===0?"#b8cbd0":"#003d57",fontWeight:900,cursor:page===0?"not-allowed":"pointer"}}>◀ ANTERIOR</button>
            <strong aria-live="polite" style={{minWidth:90,textAlign:"center",fontSize:11,color:"#fff"}}>PÁGINA {page+1} / {pageCount}</strong>
            <button type="button" onClick={()=>setPage(current=>Math.min(pageCount-1,current+1))} disabled={page>=pageCount-1} style={{padding:"7px 13px",border:"2px solid #b7f6ff",borderRadius:5,background:page>=pageCount-1?"#456b78":"linear-gradient(#e5fdff,#159bc8)",color:page>=pageCount-1?"#b8cbd0":"#003d57",fontWeight:900,cursor:page>=pageCount-1?"not-allowed":"pointer"}}>PRÓXIMA ▶</button>
          </nav>
          {notice&&<div role="status" style={{padding:9,background:"#003e59",border:"2px solid #83eaff",borderRadius:5,fontSize:11,color:"#eaffff"}}>{notice}</div>}
          <div style={{display:"flex",justifyContent:"space-between",gap:8,marginTop:"auto",paddingTop:8}}><button onClick={onBack} style={{padding:"10px 20px",border:"2px solid #b9f7ff",borderRadius:8,background:"linear-gradient(#e5fdff,#159bc8)",color:"#003d57",fontWeight:900,cursor:"pointer"}}>◀ VOLTAR</button><span style={{fontSize:9,color:"#c7f5ff",alignSelf:"center"}}>GUNFORCE • AVATAR SHOP</span></div>
        </section>
        <aside style={{display:"flex",flexDirection:"column",gap:9,minWidth:0}}>
          <section style={{...panel,padding:9,display:"flex",flexDirection:"column",gap:7}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(90deg,#8df2fa,#0b9ec9)",border:"2px solid #00445f",borderRadius:6,padding:"7px 9px",color:"#00374d"}}><strong style={{fontSize:14,textShadow:"1px 1px #fff"}}>MY AVATAR</strong><strong style={{fontSize:11}}>LV. 01</strong></div>
            <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) 92px",gap:8,alignItems:"center",background:"#003d5a",border:"2px solid #002d43",borderRadius:6,padding:8}}>
              <div style={{fontSize:10,color:"#b9f6ff",lineHeight:1.8}}><div>✦ Ataque <b style={{float:"right",color:"#fff"}}>00</b></div><div>✦ Defesa <b style={{float:"right",color:"#fff"}}>00</b></div><div>✦ Precisão <b style={{float:"right",color:"#fff"}}>00</b></div><div>✦ Energia <b style={{float:"right",color:"#fff"}}>00</b></div></div>
              <div style={{width:92,height:105,position:"relative",display:"grid",placeItems:"center",background:"radial-gradient(circle,#b9f6ff,#167ca6 70%)",border:"2px solid #00334d",borderRadius:5,overflow:"hidden"}}>
                <AvatarPreview gender={localStorage.getItem("gunforce.gender")==="female"?"female":"male"} equipment={previewEquipment} size={96} label="Prévia do avatar na loja"/>
              </div>
            </div>
            <div style={{background:"#005477",border:"2px solid #00364e",borderRadius:5,padding:7}}><strong style={{fontSize:11,color:"#eaffff"}}>EQUIPAMENTOS ATIVOS</strong><div style={{display:"grid",gap:3,marginTop:5}}>{(["hairBack","helmet","face","eyes","body","flag","pet"] as AvatarSlotKey[]).map(slot=>{const item=COSMETIC_CATALOG.find(entry=>entry.id===equipment[slot]);return <div key={slot} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:4,padding:"5px 6px",background:"#087da8",border:"1px solid #36b9d7",borderRadius:3,fontSize:9}}><span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{slotLabel[slot]} • {item?.name||"PADRÃO"}</span>{item&&<button onClick={()=>unequip(slot)} style={{border:0,borderRadius:3,padding:"3px 5px",background:"#034a68",color:"#fff",fontSize:8,cursor:"pointer"}}>×</button>}</div>})}</div></div>
          </section>
          <section style={{...panel,padding:9,flex:1,minHeight:180}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}><strong style={{fontSize:14,textShadow:"1px 2px #00415b"}}>INVENTÁRIO</strong><span style={{fontSize:9,color:"#c8f7ff"}}>{ownedCatalog.length} ITENS</span></div>
            <div style={{display:"grid",gap:4,maxHeight:290,overflowY:"auto",paddingRight:3}}>
              {ownedCatalog.map(item=><div key={item.id} style={{display:"flex",alignItems:"center",gap:7,padding:5,background:"#00658d",border:"1px solid #39b9d8",borderRadius:4}}>
                <div style={{width:30,height:30,flex:"0 0 30px",background:"#dceef0",borderRadius:3,display:"grid",placeItems:"center",overflow:"hidden"}}>{(() => { const original = item.id.startsWith("db-avatar-") ? DRAGONBOUND_AVATARS.find(entry => entry.id === Number(item.id.slice(10))) : undefined; return original ? <div style={{width:original.frame.width,height:original.frame.height,backgroundImage:"url("+dragonboundAvatarSrc(original)+")",backgroundRepeat:"no-repeat",backgroundPosition:"-"+original.frame.x+"px 0",imageRendering:"pixelated",transform:"scale(.38)",transformOrigin:"center"}}/> : <img alt="" src={import.meta.env.BASE_URL+"sprites/avatars/default/"+item.baseItemId+".png"} style={{width:28,height:28,objectFit:"contain",imageRendering:"pixelated",filter:tintFilter(item.id)}}/>; })()}</div>
                <span style={{fontSize:9,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</span><button onClick={()=>equip(item.id)} disabled={equipment[item.slot]===item.id} style={{fontSize:8,padding:"4px 6px",border:0,borderRadius:3,background:equipment[item.slot]===item.id?"#287b62":"#d4f8ff",color:equipment[item.slot]===item.id?"#fff":"#00435c",fontWeight:900,cursor:"pointer"}}>{equipment[item.slot]===item.id?"OK":"USAR"}</button>
              </div>)}
              {!ownedCatalog.length&&<div style={{fontSize:10,color:"#c8f7ff",padding:12,textAlign:"center"}}>Seu inventário está vazio.</div>}
            </div>
          </section>
          <button onClick={onBack} style={{padding:12,border:"3px solid #00435c",borderRadius:9,background:"linear-gradient(#e9ffff,#22a9d1)",color:"#003c55",fontWeight:900,cursor:"pointer",boxShadow:"inset 0 0 0 2px #b9f7ff"}}>SAIR DA LOJA</button>
        </aside>
      </div>
      <style>{`@media(max-width:760px){main>div{grid-template-columns:1fr!important}main>div>section:first-child>div:nth-of-type(3){grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:430px){main>div>section:first-child>div:nth-of-type(3){grid-template-columns:1fr 1fr!important}}`}</style>
    </main>
  );
};
