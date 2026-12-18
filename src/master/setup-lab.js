// ICA PRIME — research-only setup qualification. A pass count is not a probability.
export const FOCUS_SYMBOLS=Object.freeze(['SPY','SPX','XSP','QQQ','MU']);
export const SETUP_RULES=Object.freeze({minRewardRisk:2,maxExtensionAtr:1.5,minRelativeVolume:1.2,maxSpreadPct:8,minVolume:100,minOI:250,minDelta:.30,maxDelta:.75,maxQuoteAgeMs:60_000});
const finite=Number.isFinite;
const fresh=(t,now,limit)=>finite(t)&&t<=now+5000&&now-t<=limit;
const check=(id,label,status,detail)=>({id,label,status,detail});
const decision=(bool)=>bool?'PASS':'HOLD';
const price=(n)=>finite(n)?n.toFixed(2):'Unknown';
export function assessSetup(alert,{now=Date.now(),historical=false,connected=true,stale=false,marketOpen=true,maxPremium,maxSpreadCents}={}){
 const c=alert?.contract||{},q=alert?.qualification||{},p=q.priceAction||{},t=q.technical||{},m=q.marketData||{},conf=q.confluence||{};
 const direction=c.side;
 const directional=['CALL','PUT'].includes(direction)&&t.direction===direction&&p.direction===direction;
 const sign=direction==='CALL'?1:-1;
 const risk=sign*(p.entryPrice-p.invalidation),reward=sign*(p.target-p.entryPrice);
 const rr=[p.entryPrice,p.target,p.invalidation,p.rewardRisk].every(finite)&&risk>0&&reward>0?reward/risk:null;
 const reference=historical?alert?.created:now;
 const historicalQuoteReference=finite(reference)?reference:NaN;
 const feed=m.provider==='SCHWAB'&&m.realtime===true&&fresh(m.underlyingQuoteTime,historicalQuoteReference,SETUP_RULES.maxQuoteAgeMs)&&fresh(m.optionQuoteTime,historicalQuoteReference,SETUP_RULES.maxQuoteAgeMs)&&fresh(c.quoteTime,historicalQuoteReference,SETUP_RULES.maxQuoteAgeMs);
 const usable=finite(c.ask)&&finite(c.bid)&&c.ask>0&&c.bid>0&&c.bid<=c.ask;
 const spread=usable?(c.ask-c.bid)*100:null;
 const spreadPct=usable?(c.ask-c.bid)/c.ask*100:null;
 const budgetOK=historical||!finite(maxPremium)||((c.ask+.01)*100+.65<=maxPremium);
 const spreadLimitOK=historical||!finite(maxSpreadCents)||spread<=maxSpreadCents+1e-6;
 const volume=p.evidence?.initialVolumeMultiple;
 const extension=p.extensionAtr;
 const checks=[
  check('feed','Fresh verified Schwab quotes',decision(feed),'Underlying and exact contract must both be current.'),
  check('structure','Confirmed breakout and direction',decision(t.confirmed===true&&p.confirmed===true&&p.hold!==true&&directional&&finite(p.breakoutBarTime)&&finite(p.confirmationBarTime)&&p.breakoutBarTime<p.confirmationBarTime&&p.confirmationBarTime+60000<=reference&&reference-p.confirmationBarTime<=360000),'Two distinct completed candles; matching option direction.'),
  check('trend','Multi-timeframe trend + momentum',decision(conf.confirmed===true&&['macd','obv','fiveMinute','fifteenMinute'].every(k=>conf[k]===true)),'MACD, OBV, 5m and 15m must all agree.'),
  check('volume','Volume confirmation',decision(finite(volume)&&volume>=SETUP_RULES.minRelativeVolume),finite(volume)?volume.toFixed(2)+'× relative volume':'Relative volume unavailable.'),
  check('location','Entry extension',decision(finite(extension)&&extension>=0&&extension<=SETUP_RULES.maxExtensionAtr),finite(extension)?extension.toFixed(2)+' ATR from breakout':'Extension unavailable.'),
  check('room','Underlying reward / risk',decision(p.targetStatus==='CONFIRMED_5_5_SWING'&&rr!==null&&rr>=SETUP_RULES.minRewardRisk&&p.rewardRisk>=SETUP_RULES.minRewardRisk),rr===null?'No confirmed price target.':rr.toFixed(2)+':1 to '+price(p.target)+'; not option-premium R:R.'),
  check('liquidity','Option liquidity and spread',decision(usable&&spreadPct<=SETUP_RULES.maxSpreadPct&&spreadLimitOK&&c.nonStandard===false&&finite(c.delta)&&Math.abs(c.delta)>=SETUP_RULES.minDelta&&Math.abs(c.delta)<=SETUP_RULES.maxDelta&&finite(c.volume)&&c.volume>=SETUP_RULES.minVolume&&finite(c.openInterest)&&c.openInterest>=SETUP_RULES.minOI&&budgetOK),usable?spread.toFixed(1)+'¢ spread · volume '+(c.volume??'—')+' · OI '+(c.openInterest??'—'):'Incomplete option market.')
 ];
 const passed=checks.filter(x=>x.status==='PASS').length;
 const all=passed===checks.length;
 const current=connected&&!stale&&marketOpen&&alert?.status==='PENDING'&&finite(alert?.expires)&&alert.expires>now&&finite(alert?.created)&&alert.created<=now&&now-alert.created<=120000&&feed;
 return {id:alert?.id,symbol:c.underlying||'Unknown',direction,passed,total:checks.length,checks,qualified:all&&(historical||current),status:historical?(all?'STRICT_MATCH':'BASELINE_ONLY'):!current?'NO TRADE':all?'TECHNICAL REVIEW':'WAIT',current,flow:'NOT_CONNECTED',rewardRisk:rr,entry:p.entryPrice,invalidation:p.invalidation,target:p.target};
}
export function rankCurrentSetups(alerts,opts={}){
 return (Array.isArray(alerts)?alerts:[]).filter(a=>a?.status==='PENDING'&&finite(a.expires)&&a.expires>(opts.now??Date.now()))
 .map(alert=>({alert,assessment:assessSetup(alert,opts)}))
 .sort((a,b)=>Number(b.assessment.qualified)-Number(a.assessment.qualified)||Number(b.assessment.current)-Number(a.assessment.current)||b.assessment.passed-a.assessment.passed||(b.alert.created??0)-(a.alert.created??0));
}
const summarize=rows=>{
 const count=rows.length,wins=rows.filter(t=>t.pnl>0).length,losses=rows.filter(t=>t.pnl<0).length;
 return {count,wins,losses,flat:count-wins-losses,net:Math.round(rows.reduce((s,t)=>s+t.pnl,0)*100)/100,winRate:count?100*wins/count:null};
};
export function compareClosedPaperTrades(trades,alerts){
 const map=new Map((Array.isArray(alerts)?alerts:[]).filter(a=>a?.id).map(a=>[a.id,a]));
 const matched=[],strict=[],other=[];let unmatched=0;
 for(const t of Array.isArray(trades)?trades:[]){
  if(!finite(t?.pnl)||!finite(t.exitTime))continue;
  const a=map.get(t.alertId||t.id);
  if(!a||!finite(a.created)||!a.qualification||!finite(t.time)||t.time<a.created||t.exitTime<t.time||a.contract?.symbol!==t.symbol){unmatched++;continue}
  matched.push(t);
  if(assessSetup(a,{historical:true,now:a.created}).qualified)strict.push(t);else other.push(t);
 }
 return {matched:summarize(matched),strict:summarize(strict),other:summarize(other),unmatched};
}
