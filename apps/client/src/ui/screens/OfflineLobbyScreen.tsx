import React, { useMemo, useState } from "react";
import { MobileSpritePreview } from "../components/MobileSpritePreview.js";
import { MOBILES_DATA } from "../../core/constants/mobiles.js";

interface OfflineRoom {
  id: string; name: string; mode: string; maxPlayers: number; bots: number;
  difficulty: "easy" | "normal" | "hard"; status: "Aguardando" | "Treino";
}
interface OfflineLobbyScreenProps {
  nickname: string; selectedMobileId: number; onSelectMobile: (id:number)=>void;
  onBack: () => void; onStartMatch: (botCount: number, difficulty: "easy" | "normal" | "hard") => void;
}
const initialRooms: OfflineRoom[] = [
  {id:"training-1",name:"Treinamento Metamine",mode:"SOLO",maxPlayers:4,bots:1,difficulty:"easy",status:"Treino"},
  {id:"training-2",name:"Desafio 1 contra 3",mode:"SOLO",maxPlayers:4,bots:3,difficulty:"hard",status:"Treino"},
];
const difficultyLabel=(v:OfflineRoom["difficulty"])=>v==="easy"?"FÁCIL":v==="hard"?"DIFÍCIL":"NORMAL";
const frame:React.CSSProperties={border:"3px solid #06435d",borderRadius:10,background:"linear-gradient(180deg,#0794bf,#00618e)",boxShadow:"inset 0 0 0 2px #54d9e9,0 4px 0 #00364f"};
const button:React.CSSProperties={border:"2px solid #c8f7ff",borderRadius:7,background:"linear-gradient(#eaffff,#53cce8 48%,#087da9 51%,#00618b)",color:"#fff",fontWeight:900,textShadow:"1px 2px #00425c",padding:"8px 12px",cursor:"pointer",boxShadow:"0 2px 0 #00364f"};
export const OfflineLobbyScreen:React.FC<OfflineLobbyScreenProps>=({nickname,selectedMobileId,onSelectMobile,onBack,onStartMatch})=>{
  const [rooms,setRooms]=useState<OfflineRoom[]>(initialRooms);
  const [activeRoom,setActiveRoom]=useState<OfflineRoom|null>(null);
  const [showCreate,setShowCreate]=useState(false);
  const [roomName,setRoomName]=useState("Minha sala");
  const [botCount,setBotCount]=useState(1);
  const [difficulty,setDifficulty]=useState<OfflineRoom["difficulty"]>("normal");
  const [filter,setFilter]=useState<"Todas"|"Treino">("Todas");
  const [notice,setNotice]=useState("");
  const [showBuddy,setShowBuddy]=useState(false);
  const visibleRooms=useMemo(()=>rooms.filter(room=>filter==="Todas"||room.status===filter),[rooms,filter]);
  const mobile=MOBILES_DATA[selectedMobileId]||MOBILES_DATA[0];
  const mobiles=Object.values(MOBILES_DATA).filter(m=>m.id!==7).slice(0,12);
  const createRoom=()=>{
    const room:OfflineRoom={id:`local-${Date.now()}`,name:roomName.trim().slice(0,28)||"Minha sala",mode:"SOLO",maxPlayers:4,bots:botCount,difficulty,status:"Treino"};
    setRooms(current=>[room,...current]);setActiveRoom(room);setShowCreate(false);setNotice("");
  };
  const selectRoom=(room:OfflineRoom)=>{setActiveRoom(room);setNotice("");};
  const topBar=<header style={{...frame,padding:"7px 12px",display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",alignItems:"center",gap:8,background:"linear-gradient(90deg,#11c7ce,#0787ae)"}}>
    <div style={{display:"flex",alignItems:"center",gap:8,minWidth:0}}><span style={{background:"#00445e",border:"2px solid #8ef7ff",padding:"5px 12px",borderRadius:4,fontWeight:900}}>G</span><span style={{fontSize:12,fontWeight:900,color:"#00384e",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nickname} • GUNFORCE CLASSIC</span></div>
    <div style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:"#003e57",fontWeight:900}}><span>●</span> {activeRoom?"SALA DE ESPERA":"CHANNEL 01 • LOCAL"}</div>
  </header>;
  return <main onWheel={e=>e.stopPropagation()} onTouchMove={e=>e.stopPropagation()} style={{position:"absolute",inset:0,zIndex:30,pointerEvents:"auto",overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch",overscrollBehaviorY:"contain",touchAction:"pan-y",padding:"clamp(7px,1.7vw,18px)",background:"radial-gradient(ellipse at 50% 0%,#b2f1ee 0%,#4aa9c0 44%,#164f76 100%)",color:"#eaffff",fontFamily:"var(--font-game)"}}>
    <div style={{width:"min(1180px,100%)",margin:"0 auto",display:"grid",gap:9}}>
      {topBar}
      {!activeRoom?<>
        <section style={{...frame,padding:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:10}}><div><div style={{fontSize:9,color:"#c8f7ff",letterSpacing:2}}>GUNFORCE • CHANNEL 01</div><h1 style={{margin:"3px 0",fontSize:"clamp(20px,3vw,28px)",textShadow:"2px 2px #00425c"}}>LOBBY DE SALAS</h1></div><div style={{display:"flex",gap:6,alignItems:"center"}}><span style={{fontSize:10,color:"#d8fbff"}}>SERVIDOR</span><select value="local" onChange={()=>setNotice("O modo online será ativado quando o servidor multiplayer estiver publicado.")} style={{background:"#004764",color:"#fff",border:"2px solid #76e9f5",borderRadius:5,padding:7,fontWeight:800}}><option value="local">TREINAMENTO LOCAL</option></select></div></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
            {visibleRooms.map(room=><button key={room.id} onClick={()=>selectRoom(room)} style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",alignItems:"center",gap:8,textAlign:"left",padding:10,border:"2px solid #06425e",borderRadius:6,background:"linear-gradient(90deg,#087eaa,#005579)",color:"#fff",cursor:"pointer",boxShadow:"inset 0 0 0 1px #49c9df"}}>
              <span style={{minWidth:0}}><strong style={{display:"block",fontSize:12,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{room.name}</strong><small style={{display:"block",fontSize:9,color:"#c9f7ff",marginTop:4}}>METAMINE • {room.mode} • {difficultyLabel(room.difficulty)}</small></span>
              <span style={{textAlign:"center",background:"#003d58",padding:"7px 9px",borderRadius:5,fontSize:10}}><b>{room.bots+1}/{room.maxPlayers}</b><small style={{display:"block",color:"#a9eff7"}}>JOG.</small></span>
            </button>)}
            {!visibleRooms.length&&<div style={{padding:18,textAlign:"center",fontSize:11}}>Nenhuma sala encontrada.</div>}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap",marginTop:10}}><div style={{display:"flex",gap:5}}>{(["Todas","Treino"] as const).map(f=><button key={f} onClick={()=>setFilter(f)} style={{...button,padding:"6px 12px",background:filter===f?"linear-gradient(#fff,#62d8eb 50%,#087da9 52%)":"#075777"}}>{f.toUpperCase()}</button>)}</div><button onClick={()=>setShowCreate(true)} style={button}>＋ CRIAR SALA</button></div>
        </section>
        <section style={{...frame,padding:10,display:"grid",gridTemplateColumns:"minmax(0,1fr) 150px",gap:10,alignItems:"center"}}>
          <div><div style={{fontSize:9,color:"#bff6ff",letterSpacing:2}}>SEU PILOTO</div><strong style={{fontSize:16}}>{nickname}</strong><p style={{margin:"4px 0",fontSize:10,color:"#c8f7ff"}}>Mobile selecionado: {mobile.name}. Entre em uma sala ou crie um treinamento para começar.</p></div>
          <div style={{background:"#004663",border:"2px solid #7deafa",borderRadius:6,display:"grid",placeItems:"center"}}><MobileSpritePreview mobileId={selectedMobileId} size={100} label={mobile.name}/></div>
        </section>
      </>:<>
        <section style={{...frame,padding:10,display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"}}><div><small style={{color:"#bdf5ff",letterSpacing:2}}>SALA DE ESPERA • METAMINE</small><h1 style={{margin:"3px 0",fontSize:20,textShadow:"2px 2px #00425c"}}>{activeRoom.name}</h1></div><div style={{display:"flex",gap:6}}><span style={{padding:"8px 10px",background:"#00435e",borderRadius:5,fontSize:10}}>SOLO VS BOTS</span><button onClick={()=>setActiveRoom(null)} style={button}>SAIR DA SALA</button></div></section>
        <section style={{...frame,padding:10,display:"grid",gridTemplateColumns:"minmax(0,1fr) 210px minmax(0,1fr)",gap:8,minHeight:220}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:7,alignContent:"start"}}>{Array.from({length:4},(_,i)=><div key={i} style={{minHeight:75,background:i===0?"linear-gradient(145deg,#168fc0,#004768)":"rgba(0,65,94,.55)",border:"2px solid #08759d",borderRadius:5,padding:5,display:"grid",placeItems:"center",textAlign:"center"}}>{i===0?<><MobileSpritePreview mobileId={selectedMobileId} size={50}/><b style={{fontSize:10}}>{nickname}</b><small style={{fontSize:8,color:"#aef4ff"}}>JOGADOR • A</small></>:<><span style={{fontSize:20,color:"#58b9d3"}}>＋</span><small style={{fontSize:9,color:"#b8eaf2"}}>VAGA LIVRE</small></>}</div>)}</div>
          <div style={{background:"linear-gradient(180deg,#ffb54a,#d87920)",border:"3px solid #784018",borderRadius:8,padding:8,display:"flex",flexDirection:"column",gap:6,color:"#4b260c",textAlign:"center",justifyContent:"center"}}>
            <strong style={{fontSize:13}}>CONFIGURAÇÃO</strong><div style={{height:78,background:"#70401c",border:"2px solid #ffe29b",borderRadius:4,display:"grid",placeItems:"center",overflow:"hidden"}}><div style={{fontSize:10,color:"#fff"}}>MAPA<br/><b style={{fontSize:18}}>METAMINE</b></div></div>
            <label style={{fontSize:9,fontWeight:900}}>MODO<select value="solo" disabled style={{width:"100%",marginTop:3,padding:5,background:"#ffe0a4",border:"1px solid #8e4a19",color:"#4b260c",fontWeight:900}}><option value="solo">SOLO VS BOTS</option></select></label>
            <label style={{fontSize:9,fontWeight:900}}>BOTS<select value={activeRoom.bots} onChange={e=>{const n=Number(e.target.value);setActiveRoom({...activeRoom,bots:n});}} style={{width:"100%",marginTop:3,padding:5,background:"#ffe0a4",border:"1px solid #8e4a19",color:"#4b260c",fontWeight:900}}><option value={1}>1 BOT</option><option value={2}>2 BOTS</option><option value={3}>3 BOTS</option></select></label>
            <label style={{fontSize:9,fontWeight:900}}>DIFICULDADE<select value={activeRoom.difficulty} onChange={e=>setActiveRoom({...activeRoom,difficulty:e.target.value as OfflineRoom["difficulty"]})} style={{width:"100%",marginTop:3,padding:5,background:"#ffe0a4",border:"1px solid #8e4a19",color:"#4b260c",fontWeight:900}}><option value="easy">FÁCIL</option><option value="normal">NORMAL</option><option value="hard">DIFÍCIL</option></select></label>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:7,alignContent:"start"}}>{Array.from({length:4},(_,i)=><div key={i} style={{minHeight:75,background:i<activeRoom.bots?"linear-gradient(145deg,#9b5c20,#63330f)":"rgba(0,65,94,.55)",border:"2px solid #08759d",borderRadius:5,padding:5,display:"grid",placeItems:"center",textAlign:"center"}}>{i<activeRoom.bots?<><MobileSpritePreview mobileId={[1,4,15][i%3]} size={50}/><b style={{fontSize:10}}>BOT {i+1}</b><small style={{fontSize:8,color:"#ffe0aa"}}>{difficultyLabel(activeRoom.difficulty)}</small></>:<><span style={{fontSize:20,color:"#58b9d3"}}>＋</span><small style={{fontSize:9,color:"#b8eaf2"}}>VAGA LIVRE</small></>}</div>)}</div>
        </section>
      </>}
      <section style={{...frame,padding:9,display:"grid",gridTemplateColumns:"minmax(0,1.5fr) minmax(180px,.75fr)",gap:9}}>
        <div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:6}}><strong style={{fontSize:12,textShadow:"1px 2px #00425c"}}>SELECIONE SEU MOBILE</strong><span style={{fontSize:9,color:"#c5f5ff"}}>{mobile.name}</span></div><div style={{display:"grid",gridTemplateColumns:"repeat(6,minmax(0,1fr))",gap:5}}>{mobiles.map(m=><button key={m.id} onClick={()=>{onSelectMobile(m.id);setNotice("")}} title={m.name} style={{minWidth:0,aspectRatio:"1.15",display:"grid",placeItems:"center",background:selectedMobileId===m.id?"linear-gradient(#eaffff,#5de0ed 50%,#087da9 52%)":"linear-gradient(#087eaa,#004d73)",border:selectedMobileId===m.id?"2px solid #fff":"2px solid #06415d",borderRadius:5,cursor:"pointer",padding:1,boxShadow:selectedMobileId===m.id?"0 0 0 2px #ffec67": "none"}}><MobileSpritePreview mobileId={m.id} size={48} label={m.name}/><small style={{fontSize:8,color:selectedMobileId===m.id?"#003b55":"#e5fbff",fontWeight:900,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"}}>{m.name}</small></button>)}</div></div>
        <div style={{background:"#00435f",border:"2px solid #06364e",borderRadius:6,padding:8,display:"flex",flexDirection:"column",gap:6,justifyContent:"space-between"}}><div><strong style={{fontSize:11}}>MOBILE ATUAL</strong><div style={{display:"grid",placeItems:"center",background:"#006a91",borderRadius:5,marginTop:5}}><MobileSpritePreview mobileId={selectedMobileId} size={95}/></div><b style={{display:"block",textAlign:"center",fontSize:12,marginTop:4}}>{mobile.name}</b><small style={{fontSize:9,color:"#bceefa",display:"block",textAlign:"center"}}>Ângulo {mobile.minAngle}°–{mobile.maxAngle}°</small></div><button onClick={()=>setShowBuddy(true)} style={{...button,fontSize:9}}>♟ BUDDY / AMIGOS</button></div>
      </section>
      <div style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><button onClick={onBack} style={button}>◀ SAIR</button>{activeRoom&&<button onClick={()=>onStartMatch(activeRoom.bots,activeRoom.difficulty)} style={{...button,padding:"11px 28px",background:"linear-gradient(#f8ffcf,#b7e65a 48%,#4d9b30 51%,#28712b)",borderColor:"#e6ffb5"}}>▶ INICIAR PARTIDA</button>}</div>
      {notice&&<div role="status" style={{...frame,padding:9,fontSize:10}}>{notice}</div>}
      {showCreate&&<div style={{position:"fixed",inset:0,zIndex:60,display:"grid",placeItems:"center",padding:14,background:"rgba(0,24,42,.78)"}}><form onSubmit={e=>{e.preventDefault();createRoom()}} style={{...frame,width:"min(430px,100%)",padding:16,display:"grid",gap:10}}><h2 style={{margin:0,fontSize:19}}>CRIAR SALA DE TREINO</h2><label style={{display:"grid",gap:5,fontSize:11}}>NOME DA SALA<input value={roomName} maxLength={28} onChange={e=>setRoomName(e.target.value)} style={{padding:10,border:"2px solid #70dff0",borderRadius:4,background:"#00415e",color:"#fff"}}/></label><label style={{display:"grid",gap:5,fontSize:11}}>QUANTIDADE DE BOTS<select value={botCount} onChange={e=>setBotCount(Number(e.target.value))} style={{padding:10,background:"#00415e",color:"#fff",border:"2px solid #70dff0"}}><option value={1}>1 BOT</option><option value={2}>2 BOTS</option><option value={3}>3 BOTS</option></select></label><label style={{display:"grid",gap:5,fontSize:11}}>DIFICULDADE<select value={difficulty} onChange={e=>setDifficulty(e.target.value as OfflineRoom["difficulty"])} style={{padding:10,background:"#00415e",color:"#fff",border:"2px solid #70dff0"}}><option value="easy">FÁCIL</option><option value="normal">NORMAL</option><option value="hard">DIFÍCIL</option></select></label><div style={{display:"flex",gap:8}}><button type="submit" style={{...button,flex:1}}>CRIAR</button><button type="button" onClick={()=>setShowCreate(false)} style={{...button,background:"#164b66"}}>CANCELAR</button></div></form></div>}
      {showBuddy&&<div style={{position:"fixed",inset:0,zIndex:60,display:"grid",placeItems:"center",padding:14,background:"rgba(0,24,42,.78)"}}><section style={{...frame,width:"min(360px,100%)",padding:16,display:"grid",gap:10}}><h2 style={{margin:0}}>BUDDY / AMIGOS</h2><p style={{fontSize:11,margin:0,color:"#c8f7ff"}}>A lista de amigos e convites depende do serviço multiplayer. No treinamento local, esse recurso fica indisponível.</p><button onClick={()=>setShowBuddy(false)} style={button}>FECHAR</button></section></div>}
      <style>{`@media(max-width:760px){main>div>section:nth-of-type(2){grid-template-columns:1fr!important}main>div>section:nth-of-type(2)>div:nth-child(2){order:-1}main>div>section:nth-of-type(3){grid-template-columns:1fr!important}main>div>section:nth-of-type(3)>div:first-child>div:last-child{grid-template-columns:repeat(4,minmax(0,1fr))!important}}@media(max-width:480px){main>div>section:first-of-type>div:nth-child(2){grid-template-columns:1fr!important}main>div>section:nth-of-type(2)>div:first-child,main>div>section:nth-of-type(2)>div:last-child{grid-template-columns:repeat(2,minmax(0,1fr))!important}}`}</style>
    </div>
  </main>;
};
