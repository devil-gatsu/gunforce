import React from "react";
import { useStore } from "../store.js";
import { MobileSelector } from "../components/MobileSelector.js";
import { MobileSpritePreview } from "../components/MobileSpritePreview.js";
import { AvatarPreview } from "../components/AvatarPreview.js";
import type { AvatarEquipment } from "../../core/constants/avatarSlots.js";
import { ChatBox } from "../components/ChatBox.js";
import { Opcode } from "@gumbound/shared";
import { MOBILES_DATA } from "../../core/constants/mobiles.js";

const panel:React.CSSProperties={background:"linear-gradient(180deg,#087da9,#004d73)",border:"3px solid #06415c",borderRadius:9,boxShadow:"inset 0 0 0 2px #55d9e8,0 3px 0 #00364e"};
const button:React.CSSProperties={padding:"10px 15px",background:"linear-gradient(#eaffff,#65d8eb 48%,#0b8bb6 51%,#00618d)",border:"2px solid #c6f8ff",borderRadius:7,color:"#fff",fontWeight:900,textShadow:"1px 2px #00425c",cursor:"pointer"};
export const RoomScreen:React.FC=()=>{
 const {currentRoom,user,connection,setScreen}=useStore();
 if(!currentRoom)return null;
 const players=Object.values(currentRoom.players||{});
 const teamA=players.filter(p=>p.team==="A"),teamB=players.filter(p=>p.team==="B");
 const myPlayer=players.find(p=>p.id===user?.id)||players[0];
 const isHost=currentRoom.host_id===user?.id;
 const localGender=localStorage.getItem("gunforce.gender")==="female"?"female":"male";
 let localEquipment:AvatarEquipment={};
 try { localEquipment=JSON.parse(localStorage.getItem("gunforce.avatarEquipment")||"{}") as AvatarEquipment; } catch {}
 const handleToggleReady=()=>connection.send(Opcode.TOGGLE_READY,{});
 const handleLeave=()=>{connection.send(Opcode.ROOM_LEAVE,{});setScreen("lobby");};
 const handleStartGame=()=>connection.send(Opcode.MATCH_START,{room_id:currentRoom.id});
 const handleSelectMobile=(id:number)=>connection.send(Opcode.SELECT_MOBILE,{mobile_id:id});
 const renderTeam=(team:typeof teamA,label:string)=>{
  const max=4;
  return <section style={{...panel,padding:9,minWidth:0,display:"flex",flexDirection:"column",gap:7}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"2px solid rgba(255,255,255,.25)",padding:"3px 4px 8px",color:"#fff"}}><strong style={{fontSize:13,textShadow:"1px 2px #00425c"}}>{label}</strong><b style={{fontSize:11,color:"#d9fbff"}}>{team.length}/{max}</b></div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:6}}>
    {Array.from({length:max},(_,i)=>{const p=team[i];const mobileId=p?.mobile??0;return <div key={p?.id||i} style={{minHeight:112,display:"grid",placeItems:"center",alignContent:"center",gap:3,padding:5,background:p?"linear-gradient(145deg,#087eaa,#004767)":"rgba(0,52,77,.45)",border:p?.ready?"2px solid #76ed91":"2px solid #08749a",borderRadius:5,textAlign:"center"}}>
      {p?<><div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:5}}><AvatarPreview gender={p.gender==="female"?"female":p.gender==="male"?"male":p.id===user?.id?localGender:"male"} equipment={(p.avatar_equipment as AvatarEquipment | undefined) ?? (p.id===user?.id?localEquipment:undefined)} size={48} label={"Avatar de "+p.nickname}/><MobileSpritePreview mobileId={mobileId} size={48}/></div><strong style={{fontSize:10,overflow:"hidden",textOverflow:"ellipsis",maxWidth:"100%"}}>{p.nickname}</strong><small style={{fontSize:8,color:"#c9f7ff"}}>{MOBILES_DATA[mobileId]?.name||"Mobile"} • {p.ready?"PRONTO":"AGUARDANDO"}</small></>:<><span style={{fontSize:24,color:"#58c9df"}}>＋</span><small style={{fontSize:9,color:"#b8eaf2"}}>VAGA LIVRE</small></>}
    </div>})}
   </div>
  </section>;
 };
 return <main onWheel={e=>e.stopPropagation()} onTouchMove={e=>e.stopPropagation()} style={{position:"absolute",inset:0,zIndex:30,pointerEvents:"auto",overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch",overscrollBehaviorY:"contain",touchAction:"pan-y",padding:"clamp(8px,1.7vw,18px)",background:"radial-gradient(ellipse at 50% 0%,#b5f1ec,#4aa9c0 48%,#164f76)",color:"#eaffff",fontFamily:"var(--font-game)"}}>
  <div style={{width:"min(1180px,100%)",margin:"0 auto",display:"grid",gap:9}}>
   <header style={{...panel,padding:"9px 13px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap",background:"linear-gradient(90deg,#11c7ce,#0787ae)"}}>
    <div><small style={{fontSize:9,color:"#00435b",letterSpacing:2}}>GUNFORCE • SALA MULTIPLAYER</small><h1 style={{fontSize:"clamp(17px,2.5vw,24px)",margin:"3px 0",textShadow:"2px 2px #00425c"}}>{currentRoom.name}</h1><small style={{fontSize:9,color:"#d8fbff"}}>MAPA: {currentRoom.map_id.toUpperCase()} • ID {currentRoom.id.slice(0,8)}</small></div>
    <button onClick={handleLeave} style={button}>◀ SAIR DA SALA</button>
   </header>
   <section style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) 190px minmax(0,1fr)",gap:8,alignItems:"stretch"}}>
    {renderTeam(teamA,"TIME AZUL")}
    <section style={{...panel,padding:9,background:"linear-gradient(180deg,#ffb34d,#d87821)",borderColor:"#79421c",boxShadow:"inset 0 0 0 2px #ffe3a1,0 3px 0 #66330f",color:"#542d12",display:"flex",flexDirection:"column",gap:8,justifyContent:"center",textAlign:"center"}}>
      <strong style={{fontSize:13}}>CONFIGURAÇÃO</strong><div style={{height:84,display:"grid",placeItems:"center",background:"#77421d",border:"2px solid #ffe7aa",borderRadius:5,color:"#fff"}}><span style={{fontSize:10}}>MAPA ATUAL<br/><b style={{fontSize:18}}>{currentRoom.map_id.toUpperCase()}</b></span></div>
      <div style={{fontSize:10,fontWeight:900}}>MODO DE JOGO<br/><b style={{fontSize:12}}>CLASSIC BATTLE</b></div>
      <div style={{fontSize:10,fontWeight:900}}>JOGADORES<br/><b style={{fontSize:17}}>{players.length}</b></div>
      <div style={{fontSize:9}}>HOST: {isHost?"VOCÊ":currentRoom.host_id}</div>
    </section>
    {renderTeam(teamB,"TIME VERMELHO")}
   </section>
   <section style={{display:"grid",gridTemplateColumns:"minmax(0,1.45fr) minmax(240px,.8fr)",gap:9,minHeight:220}}>
    <div style={{...panel,padding:10,minWidth:0}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8}}><strong style={{fontSize:12}}>ESCOLHA SEU MOBILE</strong><span style={{fontSize:9,color:"#c9f7ff"}}>{MOBILES_DATA[myPlayer?.mobile??0]?.name||"Armor"}</span></div><MobileSelector selectedMobileId={myPlayer?.mobile??0} onSelectMobile={handleSelectMobile}/><div style={{fontSize:9,color:"#bceefa",marginTop:8}}>Selecione seu mobile antes de marcar presença. O líder da sala poderá iniciar a batalha quando todos estiverem prontos.</div></div>
    <div style={{...panel,padding:8,minHeight:220,overflow:"hidden"}}><ChatBox/></div>
   </section>
   <footer style={{...panel,padding:10,display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"}}>
    <div style={{fontSize:10,color:"#c8f7ff"}}>STATUS: <b style={{color:myPlayer?.ready?"#9affad":"#fff2a6"}}>{myPlayer?.ready?"PRONTO":"AGUARDANDO"}</b></div>
    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}><button onClick={handleToggleReady} style={{...button,background:myPlayer?.ready?"linear-gradient(#fff0c2,#d89a31)":"linear-gradient(#eaffdd,#6ccf76 48%,#258b4a 51%,#14652f)"}}>{myPlayer?.ready?"CANCELAR":"ESTOU PRONTO"}</button>{isHost&&<button onClick={handleStartGame} style={{...button,padding:"11px 26px",background:"linear-gradient(#f8ffcf,#b7e65a 48%,#4d9b30 51%,#28712b)"}}>▶ INICIAR JOGO</button>}</div>
   </footer>
  </div>
  <style>{`@media(max-width:760px){main>div>section:first-of-type{grid-template-columns:1fr!important}main>div>section:first-of-type>section:nth-child(2){order:-1;min-height:120px}main>div>section:nth-of-type(2){grid-template-columns:1fr!important}}`}</style>
 </main>;
};
