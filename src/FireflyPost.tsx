import {useEffect,useRef,useState} from 'react';
import scene from './firefly-scene.svg?inline';
import './firefly.css';
const rounds=[{key:'li2',other:'li4',spots:[[25,44],[46,81]]},{key:'ma4',other:'ma2',spots:[[18,72],[82,45]]},{key:'li4',other:'li2',spots:[[46,81],[82,45]]}];
const marks:Record<string,string>={li2:'lí',li4:'lì',ma2:'má',ma4:'mà'};
const tiles=['月','亮','门'];
export default function FireflyPost({home}:{home:()=>void}){
 const [step,setStep]=useState(0),[heard,setHeard]=useState(false),[busy,setBusy]=useState(false),[hint,setHint]=useState(false),[delivered,setDelivered]=useState(false),[msg,say]=useState('Tap Listen to get your first clue.'),[swap,flip]=useState(()=>Math.random()<.5);
 const active=useRef<HTMLAudioElement|null>(null),alive=useRef(true);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;active.current?.pause()}},[]);
 const round=rounds[step];
 // Wait for the whole recording, not merely play(), before the contrast cue.
 function sound(k:string){return new Promise<boolean>(resolve=>{const a=new Audio(window.__PINYIN_AUDIO__?.[k+'.mp3']??`${import.meta.env.BASE_URL}audio/${k}.mp3`);active.current=a;a.onended=()=>resolve(true);a.onpause=()=>{if(!a.ended)resolve(false)};a.onerror=()=>resolve(false);a.play().catch(()=>resolve(false))})}
 async function listen(wrong?:string){setBusy(true);setHeard(false);say(wrong?'Listen again: your sign first, then the secret whisper.':'Listen closely…');let ok=!wrong||await sound(wrong);if(ok&&alive.current)ok=await sound(round.key);if(!alive.current)return;setHeard(ok);setBusy(false);say(ok?'Which hidden sign matches the whisper?':'The recording could not play. Tap Listen to retry.')}
 function resetRound(){setHint(false);setHeard(false);flip(Math.random()<.5)}
 function pick(k:string){if(!heard||busy)return;if(k!==round.key){void listen(k);return}resetRound();setStep(step+1);say(step===2?'Message decoded: 月亮门 · yuèliangmén · moon gate. Tap the gate to deliver.':`You uncovered ${tiles[step]}! Listen for your next clue.`)}
 return <section className="ff-post"><button className="secondary" onClick={home}>Back to garden</button><p className="eyebrow">FIELD GAMES / FILE 01</p><h2>The Firefly Post · 萤火密信</h2><p>Agent Firefly, your partner is waiting. Crow can see the signs, but only you hear the secret whisper.</p><div className={'ff-scene'+(hint?' ff-hint':'')} style={{backgroundImage:`url("${scene}")`}}>{round?(swap?[round.other,round.key]:[round.key,round.other]).map((k,i)=><button className="ff-sign" key={k} disabled={!heard||busy} style={{left:`${round.spots[i][0]}%`,top:`${round.spots[i][1]}%`}} onClick={()=>pick(k)}>{marks[k]}</button>):!delivered&&<button className="ff-gate" onClick={()=>{setDelivered(true);say('Delivered! Your partner unfolds the note. Crow is still waiting for cake.')}}>Deliver at the moon gate</button>}</div><p role="status">{msg}</p>{round&&<div className="ff-actions"><button className="primary" disabled={busy} onClick={()=>void listen()}>Listen to the whisper</button><button className="secondary" onClick={()=>setHint(true)}>Lantern hint</button></div>}<p><b>Agent notebook:</b> {tiles.map((c,i)=>i<step?c:'◇').join(' ')}</p>{delivered&&<button className="primary" onClick={()=>{setDelivered(false);setStep(0);resetRound();say('Tap Listen to begin a new delivery.')}}>Play again</button>}</section>
}
