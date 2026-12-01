import {useState} from 'react';
import './fishing.css';
const pond=[
 {word:'牛奶',target:'奶',familiar:'milk',reading:'niúnǎi',meaning:'milk',clip:'word-niunai'},
 {word:'米饭',target:'米',familiar:'rice',reading:'mǐfàn',meaning:'cooked rice',clip:'word-mifan'},
 {word:'红茶',target:'茶',familiar:'tea',reading:'hóngchá',meaning:'black tea',clip:'word-hongcha'},
];
type Props={play:(sample:string)=>Promise<boolean>;stop:()=>void;home:()=>void};
export default function Fishing({play,stop,home}:Props){
 const [index,setIndex]=useState(0),[caught,setCaught]=useState(false),[help,setHelp]=useState(false),[retry,setRetry]=useState(false);
 const w=pond[index];
 function next(i:number){stop();setIndex(i);setCaught(false);setHelp(false);setRetry(false)}
 function choose(c:string){if(c!==w.target){setRetry(true);return}setCaught(true);setRetry(false);void play(w.clip)}
 return <section className="lesson-view"><button className="text-button" onClick={home}>Back to the garden</button><div className="section-intro"><span className="eyebrow">THE LOTUS POND · 字字钓鱼</span><h1>Character Fishing</h1></div><div className="lesson-card pond-card"><div className="pond-water" aria-hidden="true"><span>🪷</span><span className="pond-fish">{caught?'🐠':'🐟'}</span><span>🌿</span></div>
 {w?<><span className="eyebrow">CATCH & RELEASE · {index+1} / {pond.length}</span>{caught?<><h2><span lang="zh-CN">{w.word}</span> · {w.reading}</h2><p>You caught <b lang="zh-CN">{w.target}</b> inside the word for {w.meaning}!</p><button className="secondary" onClick={()=>void play(w.clip)}>Hear the whole word</button> <button className="primary" onClick={()=>next(index+1)}>Release the fish</button></>:<><h2>Find the character for {w.familiar}.</h2><p>One part of this word was on Grandma’s shopping list. Tap that character.</p><div className="pond-word" lang="zh-CN">{Array.from(w.word).map(c=><button className="secondary" key={c} onClick={()=>choose(c)}>{c}</button>)}</div><button className="text-button" onClick={()=>setHelp(true)}>Peek at the market label</button>{help&&<p>Market label: <b lang="zh-CN">{w.target}</b> · {w.familiar}</p>}<p role="status">{retry?'Take another look. The fish will wait.':' '}</p></>}</>:<><h2>Three fish, back in the pond!</h2><p>You found 奶, 米 and 茶 in longer words. No timer, no lost lives.</p><button className="primary" onClick={()=>next(0)}>Fish again</button></>}
 <small>Whole-word recordings: Yue Tan · audio-cmn / Shtooka · CC BY-SA.</small></div></section>
}
