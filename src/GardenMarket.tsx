import {useMemo,useState} from 'react';
const stock=[{name:'rice',sign:'米',icon:'🍚',first:'m',last:'ǐ',sample:'mi',tone:3,ends:['ī','í','ǐ']},{name:'milk',sign:'奶',icon:'🥛',first:'n',last:'ǎi',sample:'nai',tone:3,ends:['āi','ǎi','ài']},{name:'tea',sign:'茶',icon:'🍵',first:'ch',last:'á',sample:'cha',tone:2,ends:['ā','á','à']}];
function mix<T,>(values:T[]){const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
type Stage='welcome'|'initial'|'final'|'shelf'|'bag'|'checkout'|'review'|'done';
type Props={play:(s:string,t:number)=>Promise<boolean>;stop:()=>void;home:()=>void};
export default function GardenMarket({play,stop,home}:Props){
 const [stage,setStage]=useState<Stage>('welcome'),[order,setOrder]=useState(stock),[index,setIndex]=useState(0),[heard,setHeard]=useState(false),[hint,setHint]=useState(false),[retry,setRetry]=useState(false),[score,setScore]=useState(0);
 const w=order[index],pinyin=w.first+w.last,choices=useMemo(()=>mix(stage==='initial'?stock.map(x=>x.first):stage==='final'?w.ends:stock.map(x=>x.sign)),[stage,w]);
 function move(s:Stage){stop();setStage(s);setHeard(false);setHint(false);setRetry(false)}
 function startReview(){setIndex(0);setOrder(mix(stock));setScore(0);move('review')}
 function choose(x:string){const correct=stage==='initial'?w.first:stage==='final'?w.last:w.sign;if(x!==correct){setRetry(true);return}if(stage==='review'){if(!hint&&!retry)setScore(n=>n+1);if(index===order.length-1)move('done');else{setIndex(index+1);move('review')}}else if(stage==='initial')move('final');else if(stage==='final'){move('shelf');void play(w.sample,w.tone)}else move('bag')}
 return <section className="lesson-view"><button className="text-button" onClick={home}>Back to the garden</button><div className="section-intro"><span className="eyebrow">PANDA’S LITTLE SHOP · 花园小铺</span><h1>Garden Market</h1></div><div className="lesson-card">
 {stage==='welcome'?<><span className="lesson-emoji">🐼</span><h2>帮奶奶买米</h2><p>Grandma needs rice, milk and tea. Listen with Panda, build each word, then read the shelf signs.</p><button className="primary" onClick={()=>move('initial')}>Help Panda shop</button><p>Already played? Try the shopping list without pictures or pinyin.</p><button className="secondary" onClick={startReview}>Start list check</button></>:stage==='checkout'?<><h2>🧺 Your basket is full!</h2><p>Now the signs have moved. Can you read Grandma’s list?</p><button className="primary" onClick={startReview}>Start list check</button></>:stage==='done'?<><h2>买齐啦！ All packed.</h2><p role="status">{score} of 3 signs recognised on the first try without hints.</p><p>Hints help us learn. This visit doesn’t change your flowers or listening totals.</p><button className="secondary" onClick={startReview}>Try the list again</button></>:<><span className="eyebrow">{stage==='review'?'GRANDMA’S LIST':'MARKET STALL'} · {index+1} / 3</span>
 {stage!=='review'&&<div style={{fontSize:'2.7rem'}}>{w.icon} <span lang="zh-Hans">{w.sign}</span></div>}
 <h2 data-testid="request">{stage==='bag'?`${w.name} is in the basket!`:stage==='review'||stage==='shelf'?`Find the sign for ${w.name}.`:`Panda needs ${w.name}.`}</h2>
 {stage==='initial'&&<><p>Hear the word. Tap its first sound.</p><button className="primary" onClick={async()=>{if(await play(w.sample,w.tone))setHeard(true)}}>Listen to the word</button></>}
 {stage==='final'&&<p><strong>{w.first} + ___</strong> · Choose the ending with its tone.</p>}
 {stage==='shelf'&&<p>{w.first} + {w.last} → <strong>{pinyin}</strong></p>}
 {stage==='review'&&<><button className="text-button" onClick={()=>setHint(true)}>Show a hint</button>{hint&&<p>{w.icon} {pinyin}</p>}</>}
 {stage==='bag'?<button className="primary" onClick={()=>{if(index===stock.length-1)move('checkout');else{setIndex(index+1);move('initial')}}}>Continue</button>:<div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap',marginTop:16}}>{choices.map(x=><button className="secondary" key={x} style={{fontSize:'1.5rem',minWidth:54}} disabled={stage==='initial'&&!heard} onClick={()=>choose(x)}>{x}</button>)}</div>}
 {retry&&<p role="status">Good try. Take another look — there’s no rush.</p>}</>}
 </div></section>
}
