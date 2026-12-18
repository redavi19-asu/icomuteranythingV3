import React from 'react';
import {assessMarketRegime} from './market-regime.js';
import './SetupLab.css';
export default function MarketCondition({bars,now,enabled,error}){
 const r=assessMarketRegime(enabled&&!error?bars:[],{now});
 const headline=r.state==='CHOP'?'STAY OUT — CHOP':r.state==='DIRECTIONAL'?'DIRECTIONAL — '+r.direction+' / REVIEW':r.state==='NO_DATA'?'NO TRADE — DATA REQUIRED':'WAIT — MIXED CONDITIONS';
 return <section className="sl-market-condition" aria-label="Market condition indicator"><header><div><small>MARKET CONDITION · COMPLETED SCHWAB CANDLES</small><strong className={'sl-regime-'+r.state.toLowerCase()}>{headline}</strong></div><span>Research only</span></header><div className="sl-tf-grid">{r.rows.map(t=><div key={t.minutes}><span>{t.minutes} min</span><b className={'sl-regime-'+t.state.toLowerCase()}>{t.state}</b><small>{t.efficiency===null?'Collecting bars':'Efficiency '+Math.round(t.efficiency*100)+'%'}</small></div>)}</div><p>{error?'Market data unavailable. '+error:r.reason}</p><p>Directional movement is not an entry signal. Wait for the setup, contract and risk checks. Uses initial, unvalidated thresholds.</p></section>
}
