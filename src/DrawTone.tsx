import {useRef,useState,type PointerEvent} from 'react';

type Props={play:(sample:string,tone:number)=>Promise<boolean>;home:()=>void};
type Point={x:number;y:number};
const labels={ma:{2:'má',4:'mà'},li:{2:'lí',4:'lì'}};

export default function DrawTone({play,home}:Props){
 const [round,setRound]=useState(0);
 const [transfer]=useState<2|4>(()=>Math.random()<.5?2:4);
 const sample=round<2?'ma':'li', tone=round===0?2:round===1?4:transfer;
 const [ready,setReady]=useState(false),[solved,setSolved]=useState(false);
 const [message,setMessage]=useState(''),[points,setPoints]=useState<Point[]>([]);
 const stroke=useRef<{id:number;start:Point}|null>(null);
 const playback=useRef(0);
 async function listen(){const id=++playback.current;setReady(false);const ok=await play(sample,tone);if(id===playback.current)setReady(ok);}
 function check(rising:boolean){if(!ready||solved)return;
  if(rising===(tone===2)){setSolved(true);setMessage(`Yes! ${labels[sample][tone]} finishes ${rising?'higher':'lower'} than it starts.`);}
  else{setMessage('Does the voice finish higher or lower than it starts? Listen and draw again.');void listen();}
 }
 function point(e:PointerEvent<SVGSVGElement>){const b=e.currentTarget.getBoundingClientRect();return {x:(e.clientX-b.left)/b.width*100,y:(e.clientY-b.top)/b.height*100};}
 function cancel(e:PointerEvent<SVGSVGElement>){if(stroke.current?.id===e.pointerId){stroke.current=null;setPoints([]);}}
 function end(e:PointerEvent<SVGSVGElement>){if(stroke.current?.id!==e.pointerId)return;
  const from=stroke.current.start,to=point(e);stroke.current=null;setPoints(p=>[...p,to]);
  if(to.x-from.x<8){setMessage('Start on the left and draw towards the right.');return;}
  if(Math.abs(to.y-from.y)<5){setMessage('Try again with the end a little higher or lower.');return;}
  check(to.y<from.y);
 }
 return <section className="parents-section"><div className="section-intro"><span className="eyebrow">LISTEN AND DRAW</span><h1>Draw what you hear</h1></div>
 {round===3?<div><h2>Drawing complete!</h2><p>You tried the same listening trick on a new sound.</p></div>:<article>
 <p>Sound {round+1} of 3 · {round===2?'New syllable':'Practice'}</p><h2>{sample}</h2>
 <p>Listen. Start on the left and draw where the voice goes. A wobbly line is fine.</p>
 {!solved&&<button className="secondary" onClick={()=>void listen()}>Listen</button>}
 <svg role="img" aria-label="Pitch drawing area" data-ready={ready&&!solved} viewBox="0 0 100 100" preserveAspectRatio="none" style={{display:'block',width:'100%',maxWidth:520,height:185,border:'2px dashed currentColor',borderRadius:16,margin:'1rem 0',touchAction:ready&&!solved?'none':'auto'}}
 onPointerDown={e=>{if(!ready||solved||stroke.current||e.button!==0)return;const start=point(e);stroke.current={id:e.pointerId,start};e.currentTarget.setPointerCapture(e.pointerId);setPoints([start]);setMessage('');}}
 onPointerMove={e=>{if(stroke.current?.id===e.pointerId){const p=point(e);setPoints(prev=>[...prev,p]);}}} onPointerUp={end}
 onPointerCancel={cancel} onLostPointerCapture={cancel}>
 <polyline points={points.map(p=>`${p.x},${p.y}`).join(' ')} vectorEffect="non-scaling-stroke" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
 {!solved&&<div><p>Or tap where the voice finishes:</p><div style={{display:"flex",gap:12,flexWrap:"wrap"}}>{[true,false].map(up=><button className="secondary" key={String(up)} disabled={!ready||solved} onClick={()=>check(up)}>{up?'Higher':'Lower'}</button>)}</div></div>}
 <p role="status">{message}</p>{solved&&<button className="secondary" onClick={()=>{setRound(round+1);setPoints([]);setSolved(false);setReady(false);setMessage('');}}>{round===2?'Finish':'Next sound'}</button>}
 </article>}<button className="secondary" onClick={home}>Back to garden</button></section>;
}