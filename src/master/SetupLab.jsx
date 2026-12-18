import React,{useEffect,useState} from 'react';
import {request} from './SchwabConnection';
import {assessMarketRegime} from './market-regime.js';
import {FOCUS_SYMBOLS,rankCurrentSetups,compareClosedPaperTrades,SETUP_RULES} from './setup-lab.js';
import './SetupLab.css';
const dollars=n=>Number.isFinite(n)?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n):'—';
const timestamp=n=>Number.isFinite(n)?new Date(n).toLocaleTimeString('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',second:'2-digit'}):'—';
export default function SetupLab({snapshot,now,connected,stale,marketOpen,onReview}){
 const [scope,setScope]=useState('ALL');
 const [strictOnly,setStrictOnly]=useState(false);
 const all=rankCurrentSetups(snapshot?.alerts,{now,connected,stale,marketOpen,maxPremium:snapshot?.maxPremium,maxSpreadCents:snapshot?.maxOptionSpreadCents});
 const symbols=[...new Set(all.filter(row=>row.assessment.qualified).map(row=>row.assessment.symbol))].filter(s=>/^[A-Z][A-Z0-9.-]{0,9}$/.test(s)).slice(0,5).join(',');
 const [history,setHistory]=useState({});
 useEffect(()=>{
  let active=true,timer;setHistory({});
  if(!symbols||!connected||stale||!marketOpen)return;
  async function refresh(){
   if(document.visibilityState==='visible'){
    const results=await Promise.allSettled(symbols.split(',').map(async symbol=>[symbol,await request('history?symbol='+encodeURIComponent(symbol)+'&frequency=1')]));
    if(active)setHistory(Object.fromEntries(results.filter(r=>r.status==='fulfilled'&&r.value[1]?.symbol===r.value[0]).map(r=>[r.value[0],r.value[1].candles])));
   }
   if(active)timer=setTimeout(refresh,30000);
  }
  void refresh();return()=>{active=false;clearTimeout(timer)};
 },[symbols,connected,stale,marketOpen]);
 const evaluated=all.map(row=>{
  const regime=assessMarketRegime(history[row.assessment.symbol],{now});
  const agrees=regime.state==='DIRECTIONAL'&&((regime.direction==='UP'&&row.assessment.direction==='CALL')||(regime.direction==='DOWN'&&row.assessment.direction==='PUT'));
  return {...row,regime,agrees,ready:row.assessment.qualified&&agrees};
 }).sort((a,b)=>Number(b.ready)-Number(a.ready));
 const scoped=evaluated.filter(row=>scope==='ALL'||FOCUS_SYMBOLS.includes(row.assessment.symbol));
 const rows=strictOnly?scoped.filter(row=>row.ready):scoped;
 const count=scoped.filter(row=>row.ready).length;
 const stats=compareClosedPaperTrades(snapshot?.paper?.trades,snapshot?.alerts);
 const canReview=!!snapshot&&connected&&!stale&&marketOpen;
 const isActive=canReview&&snapshot.enabled;
 return <section className="ica-setup-lab" aria-label="High probability setup lab">
  <header className="sl-header"><div><div className="sl-eyebrow">ICA PRIME / PAPER RESEARCH</div><h3>High-probability setup lab</h3><p>Think. Plan. Execute with discipline.</p></div><span className={'sl-status '+(count&&canReview?'sl-good':'')}>{!canReview?'NO TRADE':count?count+' TECHNICAL REVIEW':isActive?'WAIT · NO STRICT SETUP':'SCANNER PAUSED'}</span></header>
  <div className="sl-overview"><div><small>STRICT TECHNICAL SETUPS</small><strong>{count}</strong><span>{scoped.length} current paper scanner alerts</span></div><div><small>ORDER FLOW</small><strong>Not connected</strong><span>Licensed feed required · no fabricated flow</span></div><div><small>GAMMA / DARK POOLS</small><strong>Unavailable</strong><span>Not included in the technical rank</span></div></div>
  <div className="sl-filters"><div role="group" aria-label="Setup watchlist"><button type="button" aria-pressed={scope==='ALL'} onClick={()=>setScope('ALL')}>All scanned tickers</button><button type="button" aria-pressed={scope==='FOCUS'} onClick={()=>setScope('FOCUS')}>SPY · SPX · XSP · QQQ · MU</button></div><label><input type="checkbox" checked={strictOnly} onChange={e=>setStrictOnly(e.target.checked)}/> Strict matches only</label></div>
  {scope==='FOCUS'&&<p className="sl-note">Focus is a display filter, not a change to your scanner universe. Add supported symbols through existing watchlist/scanner settings. Index data and options coverage depend on your Schwab entitlement.</p>}
  {!rows.length?<div className="sl-empty"><strong>{!canReview?'No trade — fresh market data required':strictOnly?'No strict technical match':'Waiting for a qualified scanner alert'}</strong><p>{!snapshot?'Waiting for your private paper session.':!connected?'Reconnect Schwab in Connections.':stale?'Server heartbeat is stale.':!marketOpen?'Outside the regular paper trading session.':!snapshot.enabled?'Start the existing paper scanner when ready.':'No setup meets the current filter. The lab never forces a trade.'}</p></div>:<div className="sl-candidates">{rows.map(({alert,assessment:a,regime,agrees,ready})=><article className={'sl-candidate '+(ready?'sl-qualified':'')} key={alert.id}><div className="sl-candidate-head"><div><strong>{a.symbol} · {a.direction||'OPTION'}</strong><small>{alert.contract?.symbol||'Unknown contract'}</small></div><div className="sl-score"><strong>{a.passed+Number(agrees)}/{a.total+1}</strong><span>checks passed</span></div></div><div className="sl-candidate-state">{ready?'TECHNICAL REVIEW':!a.current?'NO TRADE':regime.state==='CHOP'?'STAY OUT — CHOP':'WAIT'} · checked {timestamp(alert.created)} ET</div><div className="sl-checks"><div><span className={agrees?'sl-pass':'sl-hold'}>{agrees?'✓':'—'}</span><div><strong>Market regime · {regime.state}</strong><small>{regime.reason} {regime.rows.map(t=>t.minutes+'m '+t.state).join(' · ')}</small></div></div>{a.checks.map(c=><div key={c.id}><span className={c.status==='PASS'?'sl-pass':'sl-hold'}>{c.status==='PASS'?'✓':'—'}</span><div><strong>{c.label}</strong><small>{c.detail}</small></div></div>)}</div><div className="sl-levels"><span>Underlying entry <b>{dollars(a.entry)}</b></span><span>Invalidation <b>{dollars(a.invalidation)}</b></span><span>Target <b>{dollars(a.target)}</b></span></div><p className="sl-note">Order flow not linked. This is technical evidence only, not a buy/sell instruction.</p><button type="button" disabled={!ready||!canReview} onClick={()=>onReview(alert.id)}>Review paper ticket</button></article>)}</div>}
  <details className="sl-comparison"><summary>Compare strict setups with existing closed paper trades</summary><p>Retrospective seven-check matches only; historical timeframe regime data is not saved. Same historical account; the stricter strategy was not traded in parallel. Not a backtest or proven probability.</p><div className="sl-table-wrap"><table><thead><tr><th>Matched group</th><th>Closed</th><th>Wins</th><th>Net paper P/L</th><th>Win rate</th></tr></thead><tbody>{[['All matched',stats.matched],['Strict subset',stats.strict],['Baseline only',stats.other]].map(([label,s])=><tr key={label}><th scope="row">{label}</th><td>{s.count}</td><td>{s.wins}</td><td>{dollars(s.net)}</td><td>{s.winRate===null?'—':s.winRate.toFixed(1)+'%'}</td></tr>)}</tbody></table></div><p>{stats.unmatched} closed trades excluded because original alert evidence could not be matched. Small samples and selection bias limit any conclusion.</p></details>
  <p className="sl-note">New research layer · {SETUP_RULES.minRewardRisk}:1 minimum underlying reward/risk · {SETUP_RULES.maxExtensionAtr} ATR maximum extension · existing paper entry, stop, exit and brokerage locks unchanged. Pass count is not win probability.</p>
 </section>;
}
