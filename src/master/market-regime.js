// Research-only market condition classifier from actual completed regular-session candles.
// These initial thresholds are hypotheses for paper testing, not calibrated win probabilities.
const ny=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const session=t=>{const z=Object.fromEntries(ny.formatToParts(new Date(t)).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));return {day:z.year+'-'+z.month+'-'+z.day,minute:Number(z.hour)*60+Number(z.minute),weekday:z.weekday}};
const num=Number.isFinite;
const valid=b=>b&&[b.time,b.open,b.high,b.low,b.close].every(num)&&b.time>0&&b.low>0&&b.high>=Math.max(b.open,b.close)&&b.low<=Math.min(b.open,b.close);
export function classifyCandle(previous,current){
 if(!valid(previous)||!valid(current)||current.time<=previous.time)return null;
 const up=current.high>previous.high,down=current.low<previous.low;
 return up&&down?'OUTSIDE':up?'UP':down?'DOWN':'INSIDE';
}
export function completedSessionBars(input,now=Date.now()){
 const current=session(now);
 if(['Sat','Sun'].includes(current.weekday)||current.minute<570||current.minute>=960||!Array.isArray(input))return [];
 const distinct=new Map();
 for(const b of input){if(!valid(b)||b.time%60000!==0||b.time+60000>now||now-b.time>8*60*60000)continue;const s=session(b.time);if(s.day===current.day&&s.minute>=570&&s.minute<960)distinct.set(b.time,b)}
 return [...distinct.values()].sort((a,b)=>a.time-b.time);
}
function aggregate(bars,minutes,now){
 const size=minutes*60000,groups=new Map();
 // Align buckets to the US equity regular session, not UTC hour boundaries.
 for(const b of bars){
  const t=b.time-((session(b.time).minute-570)%minutes)*60000;
  if(t+size>now)continue;
  const group=groups.get(t)||[];group.push(b);groups.set(t,group);
 }
 return [...groups.entries()].filter(([t,g])=>g.length===minutes&&g.every((b,i)=>b.time===t+i*60000)).map(([t,g])=>({time:t,open:g[0].open,close:g.at(-1).close,high:Math.max(...g.map(b=>b.high)),low:Math.min(...g.map(b=>b.low))}));
}
function evaluate(bars,minutes,now){
 const size=minutes*60000,needed=minutes===1?12:6,tail=bars.slice(-needed);
 const blank={minutes,state:'WAIT',efficiency:null,overlap:null,reason:'Need '+needed+' consecutive complete '+minutes+'m candles.'};
 if(tail.length<needed||tail.some((b,i)=>i>0&&b.time-tail[i-1].time!==size)||now-(tail.at(-1).time+size)>size+90000)return blank;
 const steps=tail.slice(1).map((b,i)=>b.close-tail[i].close),net=tail.at(-1).close-tail[0].close,path=steps.reduce((s,x)=>s+Math.abs(x),0);
 const efficiency=path>0?Math.abs(net)/path:0;
 const overlap=tail.slice(1).reduce((s,b,i)=>{const p=tail[i],union=Math.max(b.high,p.high)-Math.min(b.low,p.low);return s+(union>0?Math.max(0,Math.min(b.high,p.high)-Math.max(b.low,p.low))/union:1)},0)/(needed-1);
 const meaningful=steps.filter(x=>x!==0);
 const flips=meaningful.slice(1).filter((x,i)=>Math.sign(x)!==Math.sign(meaningful[i])).length;
 const reversal=meaningful.length>1?flips/(meaningful.length-1):0;
 const range=tail.reduce((s,b)=>s+b.high-b.low,0)/tail.length;
 const state=efficiency<=.30||(overlap>=.55&&reversal>=.5)?'CHOP':efficiency>=.60&&Math.abs(net)>=range&&net!==0?(net>0?'UP':'DOWN'):'WAIT';
 return {minutes,state,efficiency,overlap,reason:state==='CHOP'?'Overlapping ranges or inefficient price movement.':state==='WAIT'?'Direction not strong enough.':'Efficient directional movement.'};
}
export function assessMarketRegime(input,{now=Date.now()}={}){
 const bars=completedSessionBars(input,now),last=bars.at(-1);
 const rows=[1,5,15].map(m=>evaluate(aggregate(bars,m,now),m,now));
 if(!last||now-last.time-60000>90000)return {state:'NO_DATA',direction:null,rows,reason:'Fresh completed regular-session market bars required.',asOf:last?.time??null};
 if(rows.some(r=>r.state==='CHOP'))return {state:'CHOP',direction:null,rows,reason:'At least one timeframe shows choppy price action. Stay out under this profile.',asOf:last.time};
 if(rows.every(r=>r.state==='UP')||rows.every(r=>r.state==='DOWN'))return {state:'DIRECTIONAL',direction:rows[0].state,rows,reason:'1m, 5m and 15m directional conditions agree. Other setup checks still required.',asOf:last.time};
 return {state:'WAIT',direction:null,rows,reason:'Timeframes are mixed or still collecting completed candles.',asOf:last.time};
}
