/* MYCROSOC สนามสอบจำลอง: ทำต่อ ชุดถัดไป ตัวกรอง กราฟพัฒนาการ คะแนนรายวิชา เป้าหมาย นับถอยหลัง แผงสถานะข้อ เตือนเวลา บันทึกอัตโนมัติ */
/* ===== v978 เลือกเครื่องบิน: เก็บระบบเครื่องเดิมไว้ก่อนชุดแก้ของเครื่องลำใหม่จะทำงาน ===== */
(function(){var SN=window.__txAcSnap||(window.__txAcSnap={});
 var NAMES=['flyAct','fwL2Stn','fwL2StnPaint','fwR8TeamPick','fwL2Team','flyLobby','flyNpc'];
 function take(){try{if(typeof window.crewRoster!=='undefined')return false;if(typeof window.flyAct!=='function'||typeof window.fwL2Stn!=='function')return true}catch(e){return true}
  var f={};NAMES.forEach(function(n){try{if(typeof window[n]==='function')f[n]=window[n]}catch(e){}});SN.fn=f;
  try{var st={};Object.keys(FW_ST).forEach(function(k){var S=FW_ST[k];if(S&&typeof S==='object')st[k]={door:S.door,xdoor:S.xdoor,cls:S.cls,gal:S.gal,rows:S.rows}});SN.st=st}catch(e){}
  try{var zn={};Object.keys(FW_ZN).forEach(function(k){var Z=FW_ZN[k];if(!Z||typeof Z!=='object')return;var o={};['t','f','pic'].forEach(function(p){o[p]=[p in Z,Z[p]]});zn[k]=o});SN.zn=zn}catch(e){}
  SN.ok=1;return true}
 try{var mo=new MutationObserver(function(){if(take()===false)mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',function(){try{mo.disconnect()}catch(e){}})}catch(e){}
})();
(function(){
'use strict';
var CSS=`
.tx-wrap{display:flex;flex-direction:column;gap:14px}
.tx-card{position:relative;border-radius:22px;background:#fff;border:1.5px solid #F6D6D6;box-shadow:0 14px 26px -18px rgba(227,20,20,.45);padding:16px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.tx-hd{display:flex;align-items:center;gap:10px}
.tx-hd .tx-ic{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#FFEDED;color:#E31414}
.tx-hd .tx-ic svg{width:20px;height:20px}
.tx-hd b{display:block;font-family:var(--f-display);font-size:1.02rem;color:#2B1A1F;line-height:1.25}
.tx-hd small{display:block;font-size:.74rem;color:var(--muted);font-weight:600;line-height:1.4}
.tx-hd .tx-sp{flex:1;min-width:0}
.tx-link{border:0;background:#FFEDED;color:#E31414;font:inherit;font-weight:700;font-size:.74rem;padding:6px 11px;border-radius:999px;cursor:pointer;flex:none}
.tx-resume{background:linear-gradient(140deg,#FF7A7A 0%,#F24A4A 52%,#E31414 100%);border:0;color:#fff;box-shadow:0 14px 28px -14px rgba(227,20,20,.6)}
.tx-resume .tx-hd .tx-ic{background:rgba(255,255,255,.22);color:#fff}
.tx-resume .tx-hd b,.tx-resume .tx-hd small{color:#fff}
.tx-resume .tx-hd small{opacity:.9}
.tx-kick{display:inline-flex;align-items:center;gap:6px;font-size:.66rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.tx-kick i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 4px rgba(255,255,255,.25)}
.tx-meter{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tx-meter span{display:flex;flex-direction:column;align-items:center;gap:1px;border-radius:12px;padding:8px 2px;background:rgba(255,255,255,.16)}
.tx-meter small{font-size:.6rem;font-weight:700;opacity:.9}
.tx-meter b{font-family:var(--f-display);font-size:1rem}
.tx-bar{height:7px;border-radius:99px;background:rgba(255,255,255,.28);overflow:hidden}
.tx-bar i{display:block;height:100%;border-radius:inherit;background:#fff}
.tx-btns{display:flex;gap:8px}
.tx-btns button{flex:1;border:0;border-radius:14px;padding:11px 10px;font:inherit;font-weight:800;font-size:.86rem;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px}
.tx-btns button small{font-weight:600;font-size:.66rem;opacity:.85}
.tx-btns .p{background:#fff;color:#E31414}
.tx-btns .g{background:rgba(255,255,255,.18);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
.tx-sheet .tx-btns .p,.tx-card:not(.tx-resume) .tx-btns .p{background:linear-gradient(140deg,#F24A4A,#E31414);color:#fff}
.tx-sheet .tx-btns .g,.tx-card:not(.tx-resume) .tx-btns .g{background:#FFF5F5;color:#E31414;box-shadow:inset 0 0 0 1.5px #F6D6D6}
.tx-next .tx-tk{display:flex;align-items:stretch;border-radius:16px;overflow:hidden;border:1.5px dashed #F6C4C4;background:#FFFAFA}
.tx-next .tx-stub{flex:none;width:74px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#FF7A7A,#E31414);color:#fff;padding:8px 4px}
.tx-next .tx-stub small{font-size:.58rem;font-weight:800;letter-spacing:.1em}
.tx-next .tx-stub b{font-family:var(--f-display);font-size:1.5rem;line-height:1.05}
.tx-next .tx-tm{flex:1;min-width:0;padding:10px 12px;display:flex;flex-direction:column;gap:3px}
.tx-next .tx-tm b{font-size:.92rem;color:#2B1A1F;line-height:1.35}
.tx-next .tx-tm small{font-size:.72rem;color:var(--muted);font-weight:600}
.tx-tags{display:flex;flex-wrap:wrap;gap:5px}
.tx-tags span{font-size:.64rem;font-weight:800;color:#E31414;background:#FFEDED;border-radius:99px;padding:3px 8px}
.tx-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tx-stat{border-radius:16px;background:#FFF7F7;border:1.5px solid #F8DEDE;padding:12px;display:flex;flex-direction:column;gap:4px;min-width:0}
.tx-stat small{font-size:.66rem;color:var(--muted);font-weight:700}
.tx-stat b{font-family:var(--f-display);font-size:1.5rem;color:#E31414;line-height:1.1}
.tx-stat b span{font-size:.8rem;color:#2B1A1F;margin-left:3px}
.tx-stat p{margin:0;font-size:.7rem;color:#5B4A4E;font-weight:600;line-height:1.45}
.tx-stat.empty b{color:#C9A5A5;font-size:1.1rem}
.tx-edit{display:none;flex-direction:column;gap:10px;border-radius:16px;background:#FFF7F7;border:1.5px solid #F8DEDE;padding:12px}
.tx-edit.on{display:flex}
.tx-edit label{display:flex;flex-direction:column;gap:5px;font-size:.74rem;font-weight:800;color:#2B1A1F}
.tx-edit label small{font-weight:600;color:var(--muted);font-size:.66rem}
.tx-edit input{font:inherit;font-size:1rem;border:1.5px solid #F1C9C9;border-radius:12px;padding:10px 12px;background:#fff;color:#2B1A1F;width:100%;box-sizing:border-box}
.tx-edit input:focus{outline:none;border-color:#E31414;box-shadow:0 0 0 3px rgba(227,20,20,.12)}
.tx-presets{display:flex;flex-wrap:wrap;gap:6px}
.tx-presets button{border:1.5px solid #F1C9C9;background:#fff;color:#E31414;font:inherit;font-weight:800;font-size:.74rem;border-radius:99px;padding:5px 11px;cursor:pointer}
.tx-chart{position:relative}
.tx-chart svg{display:block;width:100%;height:auto}
.tx-chart .ax{stroke:#F4DCDC;stroke-width:1}
.tx-chart .axt{fill:#B08B8F;font-size:9px;font-weight:700}
.tx-chart .gl{stroke:#E31414;stroke-width:1.2;stroke-dasharray:4 4;opacity:.7}
.tx-chart .glt{fill:#E31414;font-size:9px;font-weight:800}
.tx-chart .ar{fill:url(#txg)}
.tx-chart .ln{fill:none;stroke:#E31414;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
.tx-chart .av{fill:none;stroke:#FF7A7A;stroke-width:1.6;stroke-dasharray:2 3}
.tx-chart .pt{fill:#fff;stroke:#E31414;stroke-width:2}
.tx-chart .pt.hi{fill:#E31414}
.tx-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:.66rem;color:#5B4A4E;font-weight:700}
.tx-leg span{display:inline-flex;align-items:center;gap:5px}
.tx-leg i{width:14px;height:3px;border-radius:2px;background:#E31414;display:inline-block}
.tx-leg i.d{background:repeating-linear-gradient(90deg,#FF7A7A 0 3px,transparent 3px 5px)}
.tx-leg i.g{background:repeating-linear-gradient(90deg,#E31414 0 4px,transparent 4px 7px);opacity:.7}
.tx-trend{display:block;border-radius:14px;background:#FFF7F7;padding:10px 12px;font-size:.76rem;font-weight:700;color:#2B1A1F;line-height:1.45}
.tx-trend b{color:#E31414}
.tx-empty{border-radius:16px;background:#FFF7F7;border:1.5px dashed #F1C9C9;padding:16px;text-align:center;font-size:.78rem;color:#5B4A4E;font-weight:600;line-height:1.55}
.tx-subj{display:flex;flex-direction:column;gap:9px}
.tx-sj{display:grid;grid-template-columns:112px 1fr 46px;align-items:center;gap:10px}
.tx-sj>span{font-size:.78rem;font-weight:800;color:#2B1A1F;line-height:1.25}
.tx-sj>span small{display:block;font-size:.6rem;color:var(--muted);font-weight:700}
.tx-sj .tx-track{position:relative;height:12px;border-radius:99px;background:#FBEAEA;overflow:visible}
.tx-sj .tx-track i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#FF7A7A,#E31414)}
.tx-sj .tx-track u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#2B1A1F;border-radius:2px;opacity:.55}
.tx-sj>b{font-family:var(--f-display);font-size:.95rem;color:#E31414;text-align:right}
.tx-sj.weak>span{color:#E31414}
.tx-sj.weak .tx-track{box-shadow:0 0 0 2px #FFD0D0}
.tx-sj.none>b{color:#C9A5A5;font-size:.78rem}
.tx-wk{display:flex;gap:10px;align-items:flex-start;border-radius:14px;background:#FFF1F1;border:1.5px solid #F8D2D2;padding:11px 12px;font-size:.76rem;font-weight:600;color:#2B1A1F;line-height:1.5}
.tx-wk b{color:#E31414}
.tx-wk button{margin-left:auto}
.tx-tkx{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.tx-tkx span{font-size:.64rem;font-weight:800;border-radius:99px;padding:3px 9px;background:#FFF1F1;color:#E31414}
.tx-tkx span.ok{background:#E31414;color:#fff}
.tx-flt{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tx-flt::-webkit-scrollbar{display:none}
.tx-flt button{border:1.5px solid #F1C9C9;background:#fff;color:#5B4A4E;font:inherit;font-weight:800;font-size:.72rem;border-radius:14px;padding:7px 2px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;white-space:nowrap}
.tx-flt button small{font-size:.66rem;background:#FFEDED;color:#E31414;border-radius:99px;padding:1px 7px}
.tx-flt button[aria-pressed="true"]{background:linear-gradient(140deg,#F24A4A,#E31414);border-color:#E31414;color:#fff}
.tx-flt button[aria-pressed="true"] small{background:rgba(255,255,255,.25);color:#fff}
.tx-flt button:disabled{opacity:.45}
.tx-flab{display:flex;justify-content:space-between;align-items:center;font-size:.72rem;font-weight:800;color:#5B4A4E}
.tx-gap{display:flex;align-items:center;justify-content:space-between;gap:8px;border-radius:12px;padding:8px 12px;margin:0 14px;font-size:.74rem;font-weight:800}
.tx-gap.lo{background:#FFF1F1;color:#E31414}
.tx-gap.hi{background:linear-gradient(140deg,#F24A4A,#E31414);color:#fff}
.tx-gap.no{background:#FBF4F3;color:#8A6E73}
.tx-gap small{font-weight:700;opacity:.85}
.tx-cres{margin:0 14px;border-radius:12px;padding:9px 12px;background:#FFF7E9;border:1.5px dashed #F1B9B9;font-size:.74rem;font-weight:800;color:#E31414;display:flex;justify-content:space-between;align-items:center;gap:8px}
.tx-cres button{border:0;background:#E31414;color:#fff;font:inherit;font-weight:800;font-size:.72rem;border-radius:99px;padding:5px 11px;cursor:pointer}
.tx-hidden{display:none!important}
.tx-nores{border-radius:16px;background:#FFF7F7;border:1.5px dashed #F1C9C9;padding:18px;text-align:center;font-size:.8rem;font-weight:700;color:#5B4A4E}
/* ระหว่างสอบ */
.tx-qflag{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tx-fb{border:1.5px solid #F1C9C9;background:#fff;color:#E31414;font:inherit;font-weight:800;font-size:.74rem;border-radius:99px;padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;flex:none}
.tx-fb svg{width:14px;height:14px}
.tx-fb[aria-pressed="true"]{background:#E31414;border-color:#E31414;color:#fff}
.tx-pan{border-radius:20px;background:#fff;border:1.5px solid #F6D6D6;padding:12px;display:flex;flex-direction:column;gap:10px}
.tx-pan-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tx-pan-hd b{font-family:var(--f-display);font-size:.92rem;color:#2B1A1F}
.tx-cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tx-cnt button{border:1.5px solid #F4DCDC;background:#FFF9F9;border-radius:12px;padding:6px 2px;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;color:#2B1A1F}
.tx-cnt button b{font-family:var(--f-display);font-size:1rem}
.tx-cnt button small{font-size:.6rem;font-weight:800;color:var(--muted)}
.tx-cnt button[aria-pressed="true"]{border-color:#E31414;background:#FFEDED}
.tx-cnt button[aria-pressed="true"] small{color:#E31414}
.tx-pan .grid-n{gap:6px}
.tx-pan .grid-n button{position:relative;border-radius:9px;border:1.5px solid #F1D8D8;background:#fff;color:#8A6E73;font-weight:800}
.tx-pan .grid-n button.done{background:#FFE3E3;border-color:#F8B4B4;color:#C41212}
.tx-pan .grid-n button.cur{outline:2px solid #E31414;outline-offset:1px}
.tx-pan .grid-n button.flag::after{content:"";position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:#E31414;box-shadow:0 0 0 2px #fff}
.tx-pan .grid-n button.dim{opacity:.22}
.tx-key{display:flex;flex-wrap:wrap;gap:12px;font-size:.64rem;font-weight:700;color:#5B4A4E}
.tx-key span{display:inline-flex;align-items:center;gap:5px}
.tx-key i{width:12px;height:12px;border-radius:4px;border:1.5px solid #F1D8D8;background:#fff;display:inline-block}
.tx-key i.d{background:#FFE3E3;border-color:#F8B4B4}
.tx-key i.f{border-radius:50%;background:#E31414;border-color:#E31414;width:9px;height:9px}
.tx-saved,.tx-saved *{font-style:normal}.tx-saved{font-size:.64rem;font-weight:700;color:var(--muted);display:inline-flex;align-items:center;gap:5px}
.tx-saved i{width:6px;height:6px;border-radius:50%;background:#E31414;opacity:.7}
.tx-warn{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-140%);z-index:2100;width:min(420px,calc(100% - 28px));border-radius:18px;background:#fff;border:1.5px solid #F6C4C4;box-shadow:0 18px 40px -16px rgba(227,20,20,.55);padding:12px 14px;display:flex;align-items:center;gap:12px;transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}
.tx-warn.on{transform:translate(-50%,0)}
.tx-warn .tx-wi{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(140deg,#FF7A7A,#E31414);color:#fff;font-family:var(--f-display);font-size:1.05rem}
.tx-warn b{display:block;font-family:var(--f-display);font-size:.95rem;color:#2B1A1F}
.tx-warn small{display:block;font-size:.72rem;font-weight:600;color:#5B4A4E;line-height:1.4}
.timer.tx-urg{animation:txPulse 1s ease-in-out infinite}
@keyframes txPulse{50%{transform:scale(1.06)}}
.tx-ov{position:fixed;inset:0;z-index:2200;background:rgba(43,26,31,.38);display:flex;align-items:flex-end;justify-content:center;padding:14px;padding-bottom:calc(14px + env(safe-area-inset-bottom))}
.tx-sheet{width:min(460px,100%);border-radius:24px;background:#fff;padding:18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 -10px 40px -10px rgba(227,20,20,.35);animation:txUp .28s ease-out}
@keyframes txUp{from{transform:translateY(30px);opacity:0}}
.tx-sheet h3{margin:0;font-family:var(--f-display);font-size:1.15rem;color:#2B1A1F}
.tx-sheet p{margin:0;font-size:.8rem;color:#5B4A4E;font-weight:600;line-height:1.55}
.tx-sheet .tx-cnt span{display:flex;flex-direction:column;align-items:center;border-radius:12px;padding:8px 2px;background:#FFF7F7;border:1.5px solid #F8DEDE}
.tx-sheet .tx-cnt span b{font-family:var(--f-display);font-size:1.15rem;color:#E31414}
.tx-sheet .tx-cnt span small{font-size:.62rem;font-weight:800;color:var(--muted)}
.tx-sheet .tx-btns button{padding:12px}
@media (prefers-reduced-motion:reduce){.timer.tx-urg,.tx-sheet{animation:none}.tx-warn{transition:none}}
`;
var IC={
 play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z" fill="currentColor"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h12M13 6l6 6-6 6"/></svg>',
 target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M5 15l4-4 3 3 7-7"/><path d="M15 7h4v4"/></svg>',
 bars:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h16M4 18h7"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
 flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>'
};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var LEX={S:function(){return S},V:function(){return V},Q:function(){return Q},timer:function(){return timer},MOCK_YEARS:function(){return MOCK_YEARS},PJ_SUBJ:function(){return PJ_SUBJ},MOCK_FREE:function(){return MOCK_FREE},fmt:function(){return fmt},EXAM_SETS:function(){return EXAM_SETS},qById:function(){return qById},okP:function(){return okP},topic:function(){return topic}};
var G=function(n){try{if(LEX[n])return LEX[n]();return window[n]}catch(e){return window[n]}};
function setQ(v){Q=v}function setTimer(v){timer=v}
function St(){var s=G('S');if(!s)return null;s.mkx=s.mkx||{};return s}
function X(){var s=St();return s?s.mkx:{}}
function persist(){try{var f=G('save');if(typeof f==='function')f()}catch(e){}}
function toastT(t){try{var f=G('toast');if(typeof f==='function')f(t)}catch(e){}}
function years(){return G('MOCK_YEARS')||[]}
function sets(){return G('EXAM_SETS')||[]}
function qs(id){try{return G('setQs')(id)}catch(e){return []}}
function mockSets(){var Y=years();return sets().filter(function(s){return s.yr!=null&&Y.indexOf(s.yr)>=0})}
function hist(id){var s=St();return ((s&&s.sets)||{})[id]||[]}
function subjK(s){try{return G('mkSubjK')(s)}catch(e){return 'sw'}}
function subjL(){return G('PJ_SUBJ')||[['sw','สังคมสงเคราะห์'],['ss','สังคมศึกษา'],['th','ภาษาไทย'],['en','ภาษาอังกฤษ'],['tg','สมรรถนะทั่วไป']]}
function subjName(k){var f=subjL().filter(function(x){return x[0]===k})[0];return f?f[1]:k}
function setNo(s){try{return G('mkNo')(s)||''}catch(e){return ''}}
function setName(s){return String(s.title||'').replace('แนวข้อสอบ','').replace('สนามสอบจำลอง','').replace(/⁠/g,'').trim()}
function canDo(s){try{if(s.real)return true;var f=G('MOCK_FREE');if(f&&f.indexOf(s.id)>=0)return true;var p=G('isPearl');if(typeof p==='function')return !!p();return true}catch(e){return true}}
function goal(){var g=X().goal;return g==null||g===''?null:+g}
function fmtT(s){s=Math.max(0,Math.round(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+' ชม. '+m+' นาที':m+' นาที'}
function thDate(d){try{return new Date(d+'T00:00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}}
function today(){var d=new Date();d.setHours(0,0,0,0);return d}

/* ---------- ข้อมูลสรุป ---------- */
function attempts(yr){var L=[];mockSets().filter(function(s){return yr==null||s.yr===yr}).forEach(function(s){hist(s.id).forEach(function(r,k){L.push({id:s.id,s:s,d:r.d||'',t:r.t||0,k:k,score:+r.score||0})})});
 var s=St();if(yr==null)((s&&s.mocks)||[]).forEach(function(r,k){L.push({id:'full',s:null,d:r.d||'',t:r.t||0,k:k,score:+r.score||0})});
 L.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:(a.t||0)-(b.t||0)||(a.id===b.id?a.k-b.k:0)});return L}
function subjStats(yr){var o={};subjL().forEach(function(x){o[x[0]]={k:x[0],n:x[1],sets:0,sum:0,best:null,tot:0}});
 mockSets().filter(function(s){return yr==null||s.yr===yr}).forEach(function(s){var k=subjK(s);if(!o[k])o[k]={k:k,n:subjName(k),sets:0,sum:0,best:null,tot:0};o[k].tot++;var R=hist(s.id);if(!R.length)return;var last=+R[R.length-1].score;o[k].sets++;o[k].sum+=last;var b=Math.max.apply(null,R.map(function(r){return +r.score}));o[k].best=o[k].best==null?b:Math.max(o[k].best,b)});
 return Object.keys(o).map(function(k){var z=o[k];z.avg=z.sets?Math.round(z.sum/z.sets):null;return z}).filter(function(z){return z.tot})}
function ordered(){var Y=years().slice().reverse(),S2=subjL().map(function(x){return x[0]}),L=[];
 Y.forEach(function(y){var A=sets().filter(function(s){return s.yr===y});A.sort(function(a,b){return S2.indexOf(subjK(a))-S2.indexOf(subjK(b))||(setNo(a)||0)-(setNo(b)||0)});L=L.concat(A)});return L}
function nextSet(yr){var L=ordered().filter(function(s){return (yr==null||s.yr===yr)&&!hist(s.id).length&&qs(s.id).length});var ok=L.filter(canDo);return ok[0]||null}
function remAll(){return mockSets().filter(function(s){return !hist(s.id).length&&qs(s.id).length}).length}
function remaining(){return mockSets().filter(function(s){return !hist(s.id).length&&qs(s.id).length&&canDo(s)}).length}

/* ---------- บันทึกอัตโนมัติ ---------- */
var lastSig='',warnShown={};
function curQ(){var q=G('Q');return q&&q.mode==='mock'?q:null}
function snap(){var q=curQ();if(!q||!q.ids||!q.ids.length)return null;var o={};for(var k in q){var v=q[k];if(typeof v!=='function')o[k]=v}o.flags=q.flags||[];o.at=Date.now();return o}
function saveRun(force){var q=curQ(),s=St();if(!q||!s)return;var o=snap();if(!o)return;var sig=JSON.stringify([o.picks,o.i,o.part,o.flags,Math.floor((o.left||0)/30)]);if(!force&&sig===lastSig)return;lastSig=sig;s.mkx.run=JSON.parse(JSON.stringify(o));persist();markSaved()}
function clearRun(){var s=St();if(s&&s.mkx.run){s.mkx.run=null;lastSig=''}}
function runInfo(){var r=X().run;if(!r||!r.ids||!r.ids.length)return null;var s=r.set?sets().filter(function(x){return x.id===r.set})[0]:null;if(r.set&&!s)return null;var ans=Object.keys(r.picks||{}).length;return {r:r,s:s,ans:ans,n:r.ids.length,left:r.left,limit:r.limit,flags:(r.flags||[]).length}}
window.__txR=null;
function prepResume(){var I=runInfo();if(!I)return;window.__txR=JSON.parse(JSON.stringify(I.r));delete window.__txR.at;window.__txR.flags=window.__txR.flags||[];window.__txR._w=window.__txR._w||{};resume2()}
function resume2(){try{var tm=G('timer');if(tm)clearInterval(tm)}catch(e){}
 setQ(window.__txR);setTimer(null);try{G('touch')()}catch(e){}G('go')('quiz');
 var Q0=window.__txR;
 window.__txT=setInterval(function(){var Q=G('Q');if(!Q||Q!==Q0||Q.mode!=='mock'){clearInterval(window.__txT);return}Q.left--;var el=document.getElementById('timer');if(el){el.textContent=G('fmt')(Q.left);el.classList.toggle('low',Q.left<300)}if(Q.left<=0){clearInterval(window.__txT);G('finishMock')()}},1000);
 setTimer(window.__txT);window.scrollTo(0,0);
 toastT('ทำต่อจากข้อที่ '+((Q0.i||0)+1)+' เวลาที่เหลือ '+fmtT(Q0.left))}
var savedTick=0;function markSaved(){savedTick=Date.now();var el=document.querySelector('.tx-saved .tx-st');if(el)el.textContent='บันทึกแล้ว '+new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'})}

/* ---------- เตือนเวลา ---------- */
function warn(min){var Q=curQ();var el=document.getElementById('tx-warn');if(!el){el=document.createElement('div');el.id='tx-warn';el.className='tx-warn';el.setAttribute('role','alert');document.body.appendChild(el)}
 var un=Q?Q.ids.filter(function(id){return Q.picks[id]==null}).length:0,fl=Q?(Q.flags||[]).length:0;
 el.innerHTML='<span class="tx-wi">'+min+'′</span><span><b>เหลือเวลาอีก '+min+' นาที</b><small>'+(un?'ยังไม่ได้ตอบ '+un+' ข้อ':'ตอบครบทุกข้อแล้ว')+(fl?' และปักธงไว้ '+fl+' ข้อ':'')+(min<=10?' ระบบจะส่งให้อัตโนมัติเมื่อหมดเวลา':'')+'</small></span>';
 requestAnimationFrame(function(){el.classList.add('on')});clearTimeout(warn._t);warn._t=setTimeout(function(){el.classList.remove('on')},6500);
 try{if(navigator.vibrate)navigator.vibrate([120,80,120])}catch(e){}}
setInterval(function(){var Q=curQ();var V=G('V');if(!Q||!V||V.view!=='quiz')return;Q._w=Q._w||{};
 [30,10,5].forEach(function(m){var sec=m*60;if(Q.limit>sec+60&&Q.left<=sec&&Q.left>sec-90&&!Q._w[m]){Q._w[m]=1;warn(m);saveRun(true)}});
 var t=document.getElementById('timer');if(t)t.classList.toggle('tx-urg',Q.left<=60&&Q.left>0);
 if(Q.left%20===0)saveRun(false)},1000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveRun(true)});
window.addEventListener('pagehide',function(){saveRun(true)});

/* ---------- ส่วนหน้าสนามสอบ ---------- */
function resumeCard(yr){var I=runInfo();if(!I)return '';if(yr!=null&&I.s&&I.s.yr!==yr)return '';
 var nm=I.s?setName(I.s):(I.r.label||'ข้อสอบจับเวลา');var pc=Math.round(I.ans/I.n*100);var ago=I.r.at?Math.max(0,Math.round((Date.now()-I.r.at)/60000)):null;
 var agoT=ago==null?'':ago<1?'เมื่อสักครู่':ago<60?ago+' นาทีที่แล้ว':ago<1440?Math.round(ago/60)+' ชั่วโมงที่แล้ว':Math.round(ago/1440)+' วันที่แล้ว';
 return '<section class="tx-card tx-resume"><div class="tx-hd"><span class="tx-ic">'+IC.play+'</span><span class="tx-sp"><span class="tx-kick"><i></i>ทำค้างไว้'+(agoT?' '+agoT:'')+'</span><b>'+esc(nm)+'</b><small>'+(I.s?'สนามสอบจำลอง TCAS'+I.s.yr+' วิชา'+subjName(subjK(I.s)):'')+'</small></span></div>'
 +'<div class="tx-meter"><span><small>ตอบแล้ว</small><b>'+I.ans+'/'+I.n+'</b></span><span><small>เวลาที่เหลือ</small><b>'+G('fmt')(Math.max(0,I.left))+'</b></span><span><small>ปักธงไว้</small><b>'+I.flags+' ข้อ</b></span></div>'
 +'<span class="tx-bar"><i style="width:'+pc+'%"></i></span>'
 +'<div class="tx-btns"><button class="p" data-tx="resume"><b>ทำต่อ</b><small>เวลาเดินต่อจาก '+G('fmt')(Math.max(0,I.left))+'</small></button>'+(I.s?'<button class="g" data-tx="restart" data-v="'+I.s.id+'"><b>เริ่มชุดนี้ใหม่</b><small>ล้างคำตอบเดิม</small></button>':'<button class="g" data-tx="drop"><b>ทิ้งชุดนี้</b><small>ล้างคำตอบเดิม</small></button>')+'</div></section>'}
function nextCard(yr){var s=nextSet(yr);var I=runInfo();
 if(!s){var all=mockSets().filter(function(x){return (yr==null||x.yr===yr)&&qs(x.id).length});var done=all.filter(function(x){return hist(x.id).length}).length;
  if(!all.length||done<all.length)return '';
  var g=goal();var lo=g!=null?all.filter(function(x){var R=hist(x.id);return R.length&&+R[R.length-1].score<g}):[];
  var lastOf=function(x){var R=hist(x.id);return +R[R.length-1].score};var low=all.slice().sort(function(a,b){return lastOf(a)-lastOf(b)})[0];var wr=0;all.forEach(function(x){qs(x.id).forEach(function(q){var A=(St().ans||{})[q.id];if(A&&!A.ok)wr++})});
  return '<section class="tx-card tx-next"><div class="tx-hd"><span class="tx-ic">'+IC.target+'</span><span class="tx-sp"><b>ทำครบทุกชุด'+(yr!=null?'ของ TCAS'+yr:'')+'แล้ว</b><small>'+(lo.length?'ยังมี '+lo.length+' ชุดที่คะแนนล่าสุดต่ำกว่าเป้า ลองทำซ้ำเพื่อเก็บคะแนน':'ทบทวนข้อที่ผิด หรือทำซ้ำชุดที่ได้คะแนนน้อยที่สุด')+'</small></span></div>'
  +'<div class="tx-tk"><span class="tx-stub"><small>ต่ำสุด</small><b>'+lastOf(low)+'%</b><small>TCAS'+low.yr+'</small></span><span class="tx-tm"><b>'+esc(setName(low))+'</b><small>คะแนนล่าสุดต่ำที่สุดในกลุ่มนี้ ทำซ้ำเพื่อเก็บคะแนน</small><span class="tx-tags"><span>'+subjName(subjK(low))+'</span>'+(g!=null?'<span>'+(lastOf(low)>=g?'ผ่านเป้าแล้ว':'ห่างเป้า '+(g-lastOf(low))+'%')+'</span>':'')+'</span></span></div>'
  +'<div class="tx-btns"><button class="p" data-act="start-set" data-v="'+low.id+'" data-m="exam"><b>ทำชุดนี้ซ้ำ</b><small>สอบจับเวลา '+low.mins+' นาที</small></button>'+(g==null?'<button class="g" data-tx="edit"><b>ตั้งเป้าคะแนน</b><small>ดูว่าชุดไหนต่ำกว่าเป้า</small></button>':yr!=null&&lo.length?'<button class="g" data-tx="flt" data-v="low"><b>ดูชุดที่ต่ำกว่าเป้า</b><small>'+lo.length+' ชุด</small></button>':'<button class="g" data-act="start-set" data-v="'+low.id+'" data-m="wrong"><b>ทำข้อที่ผิด</b><small>ของชุดนี้</small></button>')+'</div>'
  +(wr?'<div class="tx-trend">มีข้อที่เคยตอบผิดรวม <b>'+wr+' ข้อ</b> ในกลุ่มนี้ กดปุ่ม "ทำข้อที่ผิด" ที่การ์ดของแต่ละชุดเพื่อทบทวนได้</div>':'')+'</section>'}
 if(I&&I.s&&I.s.id===s.id)return '';
 var n=qs(s.id).length;var rem=mockSets().filter(function(x){return (yr==null||x.yr===yr)&&!hist(x.id).length&&qs(x.id).length}).length;
 return '<section class="tx-card tx-next"><div class="tx-hd"><span class="tx-ic">'+IC.next+'</span><span class="tx-sp"><b>ชุดถัดไปที่แนะนำ</b><small>ยังไม่เคยทำอีก '+rem+' ชุด'+(yr==null?' ระบบเลือกจากสนามล่าสุดก่อน':' ในปีนี้')+'</small></span>'+(yr==null?'<button class="tx-link" data-act="mock-year" data-v="'+s.yr+'">ดูทั้งปี</button>':'')+'</div>'
 +'<div class="tx-tk"><span class="tx-stub"><small>TCAS</small><b>'+s.yr+'</b><small>'+(setNo(s)?'ชุดที่ '+setNo(s):'')+'</small></span><span class="tx-tm"><b>'+esc(setName(s))+'</b><small>'+n+' ข้อ เวลา '+s.mins+' นาที</small><span class="tx-tags"><span>'+subjName(subjK(s))+'</span><span>ยังไม่เคยทำ</span></span></span></div>'
 +'<div class="tx-btns"><button class="p" data-act="start-set" data-v="'+s.id+'" data-m="exam"><b>เริ่มสอบจับเวลา</b><small>'+s.mins+' นาที ส่งแล้วดูคะแนน</small></button><button class="g" data-act="start-set" data-v="'+s.id+'" data-m="learn"><b>ฝึกดูเฉลย</b><small>เฉลยทีละข้อ</small></button></div></section>'}
function planCard(){var g=goal(),d=X().date;var A=attempts(),last5=A.slice(-5);var avg=last5.length?Math.round(last5.reduce(function(a,x){return a+x.score},0)/last5.length):null;
 var days=null;if(d){days=Math.round((new Date(d+'T00:00:00')-today())/86400000)}
 var rem=remaining();var per=days&&days>0?Math.ceil(rem/days):null;
 var gT=g==null?'<div class="tx-stat empty"><small>คะแนนเป้าหมาย</small><b>ยังไม่ตั้ง</b><p>ตั้งเป้าเพื่อให้ทุกชุดบอกว่าห่างอีกกี่คะแนน</p></div>'
  :'<div class="tx-stat"><small>คะแนนเป้าหมาย</small><b>'+g+'<span>%</span></b><p>'+(avg==null?'ยังไม่มีคะแนนให้เทียบ':avg>=g?'เฉลี่ย 5 ครั้งล่าสุด '+avg+'% ผ่านเป้าแล้ว':'เฉลี่ย 5 ครั้งล่าสุด '+avg+'% ห่างเป้าอีก '+(g-avg)+'%')+'</p></div>';
 var dT=!d?'<div class="tx-stat empty"><small>นับถอยหลังวันสอบ</small><b>ยังไม่ตั้ง</b><p>ใส่วันสอบจริง ระบบจะแนะนำว่าควรทำวันละกี่ชุด</p></div>'
  :days<0?'<div class="tx-stat"><small>วันสอบ '+thDate(d)+'</small><b>ผ่านไปแล้ว</b><p>ตั้งวันสอบรอบถัดไปได้เลย</p></div>'
  :days===0?'<div class="tx-stat"><small>วันสอบ '+thDate(d)+'</small><b>วันนี้</b><p>พักผ่อนให้พอ อ่านสรุปสั้น ๆ และเชื่อมั่นในตัวเอง</p></div>'
  :'<div class="tx-stat"><small>วันสอบ '+thDate(d)+'</small><b>'+days+'<span>วัน</span></b><p>'+(rem?'เหลือ '+rem+' ชุดที่ยังไม่ทำ ควรทำวันละ '+per+' ชุด':remAll()?'ทำชุดที่เปิดให้ทำครบแล้ว ทบทวนข้อที่ผิดวันละ 1 ชุด':'ทำครบทุกชุดแล้ว ทบทวนข้อที่ผิดวันละ 1 ชุด')+'</p></div>';
 return '<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.cal+'</span><span class="tx-sp"><b>แผนก่อนสอบ</b><small>ตั้งเป้าคะแนนและวันสอบของคุณ</small></span><button class="tx-link" data-tx="edit">'+(g==null&&!d?'ตั้งค่า':'แก้ไข')+'</button></div>'
 +'<div class="tx-two">'+gT+dT+'</div>'
 +'<div class="tx-edit" id="tx-edit"><label>คะแนนเป้าหมาย (ร้อยละ)<small>คะแนนที่อยากได้ในแต่ละชุด เช่น 70 หรือ 80</small><input id="tx-g" type="number" inputmode="numeric" min="1" max="100" step="1" value="'+(g==null?'':g)+'" placeholder="เช่น 75"></label><div class="tx-presets">'+[60,70,75,80,90].map(function(v){return '<button data-tx="gp" data-v="'+v+'">'+v+'%</button>'}).join('')+'</div>'
 +'<label>วันสอบจริง<small>วันสอบวิชาแรกของคุณ</small><input id="tx-d" type="date" value="'+(d||'')+'"></label>'
 +'<div class="tx-btns"><button class="p" data-tx="save"><b>บันทึก</b></button><button class="g" data-tx="clear"><b>ล้างค่า</b></button></div></div></section>'}
function chartCard(yr){var A=attempts(yr);var g=goal();
 var head='<div class="tx-hd"><span class="tx-ic">'+IC.chart+'</span><span class="tx-sp"><b>กราฟพัฒนาการ</b><small>'+(yr!=null?'คะแนนทุกครั้งใน TCAS'+yr+' เรียงตามเวลา':'คะแนนทุกครั้งที่สอบจับเวลา เรียงตามเวลา')+'</small></span></div>';
 if(A.length<2)return '<section class="tx-card">'+head+'<div class="tx-empty">'+(A.length?'สอบไปแล้ว 1 ครั้ง ได้ '+A[0].score+'% สอบอีกอย่างน้อย 1 ครั้งเพื่อดูกราฟ':'ยังไม่มีคะแนน เริ่มสอบจับเวลาชุดแรกแล้วกราฟจะขึ้นที่นี่')+'</div></section>';
 var L=A.slice(-30),n=L.length,W=320,H=150,pl=26,pr=8,pt=12,pb=20;var x=function(i){return pl+(n===1?0:i*(W-pl-pr)/(n-1))},y=function(v){return pt+(100-v)*(H-pt-pb)/100};
 var pts=L.map(function(a,i){return [x(i),y(a.score)]});var line=pts.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('');
 var area=line+'L'+x(n-1).toFixed(1)+' '+y(0)+'L'+x(0).toFixed(1)+' '+y(0)+'Z';
 var ma=L.map(function(a,i){var s=L.slice(Math.max(0,i-4),i+1);return [x(i),y(s.reduce(function(t,z){return t+z.score},0)/s.length)]});var mal=ma.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('');
 var mx=Math.max.apply(null,L.map(function(a){return a.score}));
 var grid=[0,25,50,75,100].map(function(v){return '<line class="ax" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="axt" x="'+(pl-5)+'" y="'+(y(v)+3)+'" text-anchor="end">'+v+'</text>'}).join('');
 var gl=g!=null?'<line class="gl" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(g)+'" y2="'+y(g)+'"/><text class="glt" x="'+(pl+4)+'" y="'+(y(g)+(g>85?11:-4))+'">เป้า '+g+'%</text>':'';
 var dots=pts.map(function(p,i){return '<circle class="pt'+(L[i].score===mx?' hi':'')+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(n>20?2.4:3.2)+'"><title>'+(L[i].s?esc(setName(L[i].s))+' TCAS'+L[i].s.yr:'สนามสอบจำลองเต็มรูปแบบ')+' '+L[i].score+'%</title></circle>'}).join('');
 var xl='<text class="axt" x="'+pl+'" y="'+(H-5)+'">ครั้งที่ '+(A.length-n+1)+'</text><text class="axt" x="'+(W-pr)+'" y="'+(H-5)+'" text-anchor="end">ครั้งที่ '+A.length+'</text>';
 var a5=A.slice(-5),b5=A.slice(-10,-5);var av=function(z){return Math.round(z.reduce(function(t,q){return t+q.score},0)/z.length)};
 var tr=b5.length?(av(a5)>av(b5)?'5 ครั้งล่าสุดเฉลี่ย <b>'+av(a5)+'%</b> เพิ่มขึ้น <b>'+(av(a5)-av(b5))+'%</b> จาก 5 ครั้งก่อนหน้า':av(a5)<av(b5)?'5 ครั้งล่าสุดเฉลี่ย <b>'+av(a5)+'%</b> ลดลง '+(av(b5)-av(a5))+'% จาก 5 ครั้งก่อนหน้า ลองกลับไปทบทวนหมวดที่อ่อน':'5 ครั้งล่าสุดเฉลี่ย <b>'+av(a5)+'%</b> เท่ากับ 5 ครั้งก่อนหน้า'):'เฉลี่ยทั้งหมด <b>'+av(A)+'%</b> จาก '+A.length+' ครั้ง สอบครบ 10 ครั้งเพื่อดูแนวโน้ม';
 return '<section class="tx-card">'+head+'<div class="tx-chart"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="กราฟคะแนนสนามสอบจำลอง '+n+' ครั้งล่าสุด"><defs><linearGradient id="txg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A7A" stop-opacity=".35"/><stop offset="1" stop-color="#FF7A7A" stop-opacity="0"/></linearGradient></defs>'+grid+'<path class="ar" d="'+area+'"/>'+gl+'<path class="av" d="'+mal+'"/><path class="ln" d="'+line+'"/>'+dots+xl+'</svg></div>'
 +'<div class="tx-leg"><span><i></i>คะแนนแต่ละครั้ง</span><span><i class="d"></i>ค่าเฉลี่ย 5 ครั้ง</span>'+(g!=null?'<span><i class="g"></i>เป้าหมาย</span>':'')+'</div><div class="tx-trend">'+tr+'</div></section>'}
function subjCard(yr){var Z=subjStats(yr);var g=goal();var has=Z.filter(function(z){return z.avg!=null});
 var head='<div class="tx-hd"><span class="tx-ic">'+IC.bars+'</span><span class="tx-sp"><b>คะแนนรายวิชา</b><small>'+(yr!=null?'เฉลี่ยจากคะแนนล่าสุดของทุกชุดใน TCAS'+yr:'เฉลี่ยจากคะแนนล่าสุดของทุกชุดที่ทำ ทุกสนาม')+'</small></span></div>';
 if(!has.length)return '<section class="tx-card">'+head+'<div class="tx-empty">ยังไม่มีคะแนนรายวิชา สอบจับเวลาอย่างน้อย 1 ชุดแล้วคะแนนจะแยกตามวิชาที่นี่</div></section>';
 var weak=has.length>1?has.slice().sort(function(a,b){return a.avg-b.avg})[0]:null;
 var rows=Z.map(function(z){if(z.avg==null)return '<div class="tx-sj none"><span>'+z.n+'<small>ยังไม่ได้ทำ ('+z.tot+' ชุด)</small></span><span class="tx-track">'+(g!=null?'<u style="left:'+g+'%"></u>':'')+'</span><b>ยังไม่มี</b></div>';
  return '<div class="tx-sj'+(weak&&weak.k===z.k?' weak':'')+'"><span>'+z.n+'<small>ทำ '+z.sets+'/'+z.tot+' ชุด สูงสุด '+z.best+'%</small></span><span class="tx-track"><i style="width:'+z.avg+'%"></i>'+(g!=null?'<u style="left:'+g+'%"></u>':'')+'</span><b>'+z.avg+'%</b></div>'}).join('');
 var wk=weak?'<div class="tx-wk"><span>วิชาที่อ่อนที่สุดตอนนี้คือ <b>'+weak.n+'</b> เฉลี่ย '+weak.avg+'%'+(g!=null&&weak.avg<g?' ห่างเป้าอีก '+(g-weak.avg)+'%':'')+' ลองทำชุดของวิชานี้เพิ่ม หรือฝึกข้อที่ผิด</span>'+(nextSetSubj(weak.k,yr)?'<button class="tx-link" data-act="start-set" data-v="'+nextSetSubj(weak.k,yr).id+'" data-m="exam">ทำชุดวิชานี้</button>':'')+'</div>':'';
 return '<section class="tx-card">'+head+'<div class="tx-subj">'+rows+'</div>'+wk+'</section>'}
function nextSetSubj(k,yr){var L=ordered().filter(function(s){return (yr==null||s.yr===yr)&&subjK(s)===k&&qs(s.id).length&&canDo(s)});var nd=L.filter(function(s){return !hist(s.id).length});if(nd.length)return nd[0];
 L.sort(function(a,b){var A=hist(a.id),B=hist(b.id);return A[A.length-1].score-B[B.length-1].score});return L[0]||null}

function enhanceMain(root){var hero=root.querySelector('.mk-hero');if(!hero||root.querySelector('.tx-wrap'))return;
 var w=document.createElement('div');w.className='tx-wrap';w.innerHTML=resumeCard(null)+nextCard(null)+planCard()+chartCard()+subjCard();hero.insertAdjacentElement('afterend',w);
 root.querySelectorAll('.mk-tk[data-act="mock-year"]').forEach(function(b){var y=+b.dataset.v;var L=sets().filter(function(s){return s.yr===y});var R=L.map(function(s){var h=hist(s.id);return h.length?+h[h.length-1].score:null}).filter(function(v){return v!=null});
  var body=b.querySelector('.tk-body');if(!body||!R.length)return;var av=Math.round(R.reduce(function(a,v){return a+v},0)/R.length);var g=goal();var lo=g!=null?R.filter(function(v){return v<g}).length:null;
  var lastA=attempts().filter(function(a){return a.s&&a.s.yr===y}).slice(-1)[0];
  var d=document.createElement('span');d.className='tx-tkx';d.innerHTML='<span>เฉลี่ย '+av+'%</span>'+(lastA?'<span>ล่าสุด '+lastA.score+'%</span>':'')+(g!=null?(lo?'<span>ต่ำกว่าเป้า '+lo+' ชุด</span>':'<span class="ok">ผ่านเป้าทุกชุด</span>'):'');body.appendChild(d)})}
function enhanceYear(root,yr){var list=root.querySelector('.mq-list');var V=G('V');var sum=root.querySelector('.mq-sum');var anchor=sum||root.querySelector('.pj-wrap');if(!anchor||root.querySelector('.tx-wrap'))return;
 var g=goal(),F=V.txf||'all';var cards=list?[].slice.call(list.querySelectorAll('article.mq-card')):[];
 var info=cards.map(function(a){var b=a.querySelector('[data-act="start-set"]');var id=b?b.dataset.v:null;var R=id?hist(id):[];var last=R.length?+R[R.length-1].score:null;return {a:a,id:id,last:last,cat:last==null?'todo':g==null?'done':last>=g?'pass':'low'}});
 var c={all:info.length,todo:0,low:0,pass:0};info.forEach(function(x){if(x.cat==='todo')c.todo++;else if(x.cat==='low')c.low++;else if(x.cat==='pass')c.pass++});
 var I=runInfo();
 info.forEach(function(x){var show=F==='all'||x.cat===F;x.a.classList.toggle('tx-hidden',!show);if(x.a.querySelector('.tx-gap,.tx-cres'))return;var st=x.a.querySelector('.mq-st');if(!st)return;var el=document.createElement('div');
  if(x.last==null)el.className='tx-gap no',el.innerHTML='<span>ยังไม่เคยสอบจับเวลา</span>'+(g!=null?'<small>เป้า '+g+'%</small>':'');
  else if(g==null)el.className='tx-gap no',el.innerHTML='<span>ล่าสุด '+x.last+'%</span><small>ตั้งเป้าเพื่อดูว่าห่างอีกเท่าไร</small>';
  else if(x.last>=g)el.className='tx-gap hi',el.innerHTML='<span>ผ่านเป้า '+g+'% แล้ว</span><small>เกินมา '+(x.last-g)+'%</small>';
  else el.className='tx-gap lo',el.innerHTML='<span>ห่างเป้าอีก '+(g-x.last)+'%</span><small>ล่าสุด '+x.last+'% เป้า '+g+'%</small>';
  st.insertAdjacentElement('afterend',el);
  if(I&&I.s&&I.s.id===x.id){var r=document.createElement('div');r.className='tx-cres';r.innerHTML='<span>ทำค้างไว้ '+I.ans+'/'+I.n+' ข้อ เหลือเวลา '+G('fmt')(Math.max(0,I.left))+'</span><button data-tx="resume">ทำต่อ</button>';el.insertAdjacentElement('afterend',r)}});
 var w=document.createElement('div');w.className='tx-wrap';
 var dis=function(k){return k==='low'||k==='pass'?g==null:false};
 w.innerHTML=resumeCard(yr)+nextCard(yr)+planCard()+chartCard(yr)+subjCard(yr)+'<div class="tx-flab" id="tx-flab"><span>สถานะของชุด</span>'+(g==null?'<button class="tx-link" data-tx="edit">ตั้งเป้าคะแนน</button>':'<span>เป้า '+g+'%</span>')+'</div><div class="tx-flt" role="tablist" aria-label="กรองตามสถานะ">'+[['all','ทั้งหมด'],['todo','ยังไม่ทำ'],['low','ต่ำกว่าเป้า'],['pass','ผ่านเป้า']].map(function(f){return '<button role="tab" data-tx="flt" data-v="'+f[0]+'" aria-pressed="'+(F===f[0])+'"'+(dis(f[0])?' disabled':'')+'>'+f[1]+'<small>'+(dis(f[0])?'0':c[f[0]])+'</small></button>'}).join('')+'</div>';
 anchor.insertAdjacentElement('afterend',w);
 if(list&&F!=='all'&&!info.some(function(x){return x.cat===F})){var n=document.createElement('div');n.className='tx-nores';n.textContent=F==='todo'?'ทำครบทุกชุดในหมวดนี้แล้ว':F==='low'?'ไม่มีชุดที่ต่ำกว่าเป้า เยี่ยมมาก':'ยังไม่มีชุดที่ผ่านเป้า';list.insertAdjacentElement('beforebegin',n)}}

/* ---------- ระหว่างทำข้อสอบ ---------- */
function enhanceQuiz(root){var Q=curQ();if(!Q||Q.part===2)return;Q.flags=Q.flags||[];var grid=root.querySelector('.grid-n');if(!grid||grid.closest('.tx-pan'))return;var id=Q.ids[Q.i];var on=Q.flags.indexOf(id)>=0;
 var ey=root.querySelector('section.panel > .eyebrow');if(ey&&!root.querySelector('.tx-fb')){var h=document.createElement('div');h.className='tx-qflag';ey.parentNode.insertBefore(h,ey);h.appendChild(ey);h.insertAdjacentHTML('beforeend','<button class="tx-fb" data-tx="flag" aria-pressed="'+on+'">'+IC.flag+(on?'ปักธงแล้ว':'ปักธงข้อนี้')+'</button>')}
 var F=Q._pf||'all';var un=Q.ids.filter(function(x){return Q.picks[x]==null}).length,an=Q.ids.length-un,fl=Q.flags.length;
 [].forEach.call(grid.querySelectorAll('button[data-k]'),function(b){var k=+b.dataset.k,x=Q.ids[k];var f=Q.flags.indexOf(x)>=0,d=Q.picks[x]!=null;b.classList.toggle('flag',f);if(f)b.setAttribute('aria-label','ไปข้อ '+(k+1)+' ปักธงไว้');b.classList.toggle('dim',F==='un'?d:F==='fl'?!f:F==='an'?!d:false)});
 var p=document.createElement('section');p.className='tx-pan';p.innerHTML='<div class="tx-pan-hd"><b>แผงสถานะข้อ</b><span class="tx-saved"><i></i><span class="tx-st">'+(savedTick?'บันทึกแล้ว '+new Date(savedTick).toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'}):'บันทึกอัตโนมัติ')+'</span></span></div>'
 +'<div class="tx-cnt"><button data-tx="pf" data-v="an" aria-pressed="'+(F==='an')+'"><b>'+an+'</b><small>ตอบแล้ว</small></button><button data-tx="pf" data-v="un" aria-pressed="'+(F==='un')+'"><b>'+un+'</b><small>ยังไม่ตอบ</small></button><button data-tx="pf" data-v="fl" aria-pressed="'+(F==='fl')+'"><b>'+fl+'</b><small>ปักธงไว้</small></button></div>';
 grid.parentNode.insertBefore(p,grid);p.appendChild(grid);
 p.insertAdjacentHTML('beforeend','<div class="tx-key"><span><i class="d"></i>ตอบแล้ว</span><span><i></i>ยังไม่ตอบ</span><span><i class="f"></i>ปักธง</span>'+(un?'<span style="margin-left:auto"><button class="tx-link" data-tx="gonext" data-v="un">ไปข้อที่ยังไม่ตอบ</button></span>':fl?'<span style="margin-left:auto"><button class="tx-link" data-tx="gonext" data-v="fl">ไปข้อที่ปักธง</button></span>':'')+'</div>')}
function sheet(){var Q=curQ();if(!Q)return;var un=Q.ids.filter(function(x){return Q.picks[x]==null}).length,fl=(Q.flags||[]).length;
 var o=document.createElement('div');o.className='tx-ov';o.id='tx-ov';o.innerHTML='<div class="tx-sheet" role="dialog" aria-modal="true" aria-labelledby="tx-sh"><h3 id="tx-sh">ยืนยันส่งข้อสอบ</h3><p>'+(un?'ยังมี '+un+' ข้อที่ยังไม่ได้ตอบ ':'')+(fl?'มี '+fl+' ข้อที่ปักธงไว้ ':'')+'ตรวจทานก่อนส่งได้ เวลายังเหลือ '+fmtT(Q.left)+'</p>'
 +'<div class="tx-cnt"><span><b>'+(Q.ids.length-un)+'</b><small>ตอบแล้ว</small></span><span><b>'+un+'</b><small>ยังไม่ตอบ</small></span><span><b>'+fl+'</b><small>ปักธงไว้</small></span></div>'
 +'<div class="tx-btns"><button class="g" data-tx="back" data-v="'+(un?'un':'fl')+'"><b>กลับไปตรวจ</b><small>'+(un?'ไปข้อที่ยังไม่ตอบ':'ไปข้อที่ปักธง')+'</small></button><button class="p" data-tx="submit"><b>ส่งเลย</b><small>ดูคะแนนทันที</small></button></div></div>';
 o.addEventListener('click',function(e){if(e.target===o)o.remove()});document.body.appendChild(o);var b=o.querySelector('[data-tx="submit"]');if(b)b.focus()}
function jumpTo(kind){var Q=curQ();if(!Q)return;var n=Q.ids.length;for(var s=1;s<=n;s++){var k=(Q.i+s)%n,x=Q.ids[k];if(kind==='un'?Q.picks[x]==null:(Q.flags||[]).indexOf(x)>=0){Q.i=k;G('render')();window.scrollTo(0,0);return}}}

/* ---------- คลิก ---------- */
window.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-tx],[data-act="finish"],[data-act="quit-mock"]');if(!t)return;var a=t.dataset.tx,v=t.dataset.v;
 if(!a){var Q=curQ();if(!Q)return;
  if(t.dataset.act==='finish'){if(window.__txOK){window.__txOK=0;return}var un=Q.ids.filter(function(x){return Q.picks[x]==null}).length;if(un||(Q.flags||[]).length){e.preventDefault();e.stopImmediatePropagation();sheet()}return}
  if(t.dataset.act==='quit-mock'){saveRun(true);toastT('บันทึกคำตอบไว้แล้ว กลับมาทำต่อได้จากหน้าสนามสอบจำลอง');return}
  return}
 e.preventDefault();e.stopImmediatePropagation();var V=G('V'),s=St();
 if(a==='resume')prepResume();
 else if(a==='restart'){clearRun();persist();G('startSet')(v,'exam')}
 else if(a==='drop'){clearRun();persist();G('render')()}
 else if(a==='edit'){var el=document.getElementById('tx-edit');if(el){el.classList.toggle('on');if(el.classList.contains('on'))el.closest('.tx-card').scrollIntoView({behavior:'smooth',block:'start'});if(el.classList.contains('on')){var i=document.getElementById('tx-g');if(i)i.focus()}}}
 else if(a==='gp'){var i2=document.getElementById('tx-g');if(i2)i2.value=v}
 else if(a==='save'){var gv=document.getElementById('tx-g').value,dv=document.getElementById('tx-d').value;var n=Math.round(+gv);s.mkx.goal=gv===''?null:Math.max(1,Math.min(100,n||0));s.mkx.date=dv||null;persist();G('render')();toastT('บันทึกแผนก่อนสอบแล้ว')}
 else if(a==='clear'){s.mkx.goal=null;s.mkx.date=null;persist();G('render')()}
 else if(a==='flt'){if(V.view==='mock'&&V.yr){V.txf=v;G('render')()}else{V.txf=v}}
 else if(a==='flag'){var Q=curQ();if(!Q)return;Q.flags=Q.flags||[];var id=Q.ids[Q.i],k=Q.flags.indexOf(id);if(k<0)Q.flags.push(id);else Q.flags.splice(k,1);saveRun(true);G('render')()}
 else if(a==='pf'){var Q2=curQ();if(!Q2)return;Q2._pf=Q2._pf===v?'all':v;G('render')()}
 else if(a==='gonext')jumpTo(v);
 else if(a==='back'){var o=document.getElementById('tx-ov');if(o)o.remove();jumpTo(v)}
 else if(a==='submit'){var o2=document.getElementById('tx-ov');if(o2)o2.remove();window.__txOK=0;G('finishMock')()}
 else if(!ext3(a,v,t))ext(a,v,t);
},true);
window.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.getElementById('tx-ov');if(o)o.remove()}});

/* ---------- หน้าทำข้อสอบ ชุดที่ 2: แถบล่าง ขีดฆ่า ไปข้อถัดไปอัตโนมัติ ปัด จังหวะเวลา เวลาต่อข้อ ขนาดตัวอักษร โน้ต ---------- */
var CSS2=`
body.tx-exam .nav{display:none!important}
body.tx-exam main{padding-bottom:calc(150px + env(safe-area-inset-bottom))!important}
body.tx-exam #app-toast{top:calc(72px + env(safe-area-inset-top))!important}
.tx-hide{display:none!important}
.tx-bar2{position:fixed;left:0;right:0;bottom:0;z-index:1500;padding:8px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1.5px solid #F6D6D6;box-shadow:0 -12px 28px -18px rgba(227,20,20,.45)}
.tx-bar2 .in{max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:7px}
.tx-b-top{display:flex;align-items:center;gap:8px}
.tx-b-time{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:76px;height:44px;border-radius:14px;background:linear-gradient(140deg,#FF7A7A,#E31414);color:#fff}
.tx-b-time b{font-family:var(--f-mono);font-size:1.02rem;line-height:1.1;letter-spacing:.02em}
.tx-b-time small{font-size:.54rem;font-weight:800;opacity:.9}
.tx-b-time.low{animation:txPulse 1s ease-in-out infinite}
.tx-b-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.tx-b-mid .l1,.tx-b-mid .l1 span{background:none!important;box-shadow:none!important;padding:0!important;border-radius:0!important}.tx-b-mid .l1{display:flex;justify-content:space-between;align-items:baseline;gap:6px;font-size:.72rem;font-weight:800;color:#2B1A1F}
.tx-b-mid .l1 span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-b-mid .l1 .pc{color:#E31414;font-family:var(--f-display)}
.tx-b-trk{position:relative;height:7px;border-radius:99px;background:#FBE4E4;overflow:visible}
.tx-b-trk i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#FF7A7A,#E31414)}
.tx-b-trk u{position:absolute;top:-3px;width:3px;height:13px;border-radius:2px;background:#2B1A1F;opacity:.6}
.tx-b-pace{font-size:.62rem;font-weight:700;color:#8A6E73;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-b-pace b{color:#E31414}
.tx-b-pace b.ok{color:#2B1A1F}
.tx-b-ic{flex:none;width:44px;height:44px;border-radius:14px;border:1.5px solid #F1C9C9;background:#fff;color:#E31414;display:grid;place-items:center;cursor:pointer;position:relative;font:inherit;font-weight:800}
.tx-b-ic svg{width:20px;height:20px}
.tx-b-ic em{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:99px;background:#E31414;color:#fff;font-size:.6rem;font-style:normal;display:grid;place-items:center;padding:0 4px;box-shadow:0 0 0 2px #fff}
.tx-b-nav{display:grid;grid-template-columns:1fr 1.4fr;gap:8px}
.tx-b-nav button{border:0;border-radius:14px;height:44px;padding:0 10px;font:inherit;font-weight:800;font-size:.86rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;line-height:1.1}
.tx-b-nav button svg{width:18px;height:18px;flex:none}
.tx-b-nav .nx small{display:block}
.tx-b-nav .nx:has(small){flex-direction:column;gap:1px}
.tx-b-nav .pv{background:#FFF1F1;color:#E31414;box-shadow:inset 0 0 0 1.5px #F6D6D6}
.tx-b-nav .nx{background:linear-gradient(140deg,#F24A4A,#E31414);color:#fff;box-shadow:0 8px 16px -10px rgba(227,20,20,.8)}
.tx-b-nav button:disabled{opacity:.4}
.tx-b-nav small{font-weight:700;font-size:.66rem;opacity:.85}
.tx-pan.tx-sh{position:fixed;left:0;right:0;bottom:0;z-index:2150;margin:0 auto;max-width:720px;border-radius:24px 24px 0 0;padding:14px 14px calc(16px + env(safe-area-inset-bottom));max-height:78vh;overflow:auto;box-shadow:0 -20px 40px -16px rgba(227,20,20,.45);animation:txUp .25s ease-out}
.tx-pan .tx-grab{display:none;width:42px;height:5px;border-radius:99px;background:#F1C9C9;margin:-4px auto 2px}
.tx-pan.tx-sh .tx-grab{display:block}
.tx-shov{position:fixed;inset:0;z-index:2140;background:rgba(43,26,31,.32)}
.tx-pan .tx-close{display:none}
.tx-pan.tx-sh .tx-close{display:inline-flex}
.tx-pan .grid-n button.note::before{content:"";position:absolute;left:3px;bottom:3px;width:6px;height:6px;border-radius:2px;background:#FF7A7A}
.tx-key i.n{width:9px;height:9px;border-radius:3px;background:#FF7A7A;border-color:#FF7A7A}
.tx-qtools{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.tx-qbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.choice{position:relative}
.choice .tx-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#C9A5A5;background:transparent;cursor:pointer;z-index:2}
.choice .tx-x svg{width:16px;height:16px}
.choice .tx-x:hover{background:#FFF1F1;color:#E31414}
body.tx-exam .choice{padding-right:42px}
.choice.tx-st{opacity:.42}
.choice.tx-st>span:not(.l):not(.tx-x){text-decoration:line-through;text-decoration-color:#E31414;text-decoration-thickness:2px}
.choice.tx-st .l{background:#F4E5E5!important;color:#B08B8F!important}
.choice.tx-st .tx-x{color:#E31414;background:#FFEDED}
.tx-hint{font-size:.66rem;font-weight:700;color:#8A6E73;display:flex;align-items:center;gap:6px}
.tx-hint svg{width:13px;height:13px;color:#E31414}
.tx-note{display:flex;flex-direction:column;gap:6px;border-radius:14px;background:#FFF7F7;border:1.5px solid #F8DEDE;padding:10px}
.tx-note label{font-size:.7rem;font-weight:800;color:#E31414;display:flex;justify-content:space-between}
.tx-note label small{color:var(--muted);font-weight:700}
.tx-note textarea{font:inherit;font-size:.88rem;line-height:1.55;border:1.5px solid #F1C9C9;border-radius:10px;padding:8px 10px;min-height:64px;resize:vertical;background:#fff;color:#2B1A1F;width:100%;box-sizing:border-box}
.tx-note textarea:focus{outline:none;border-color:#E31414;box-shadow:0 0 0 3px rgba(227,20,20,.12)}
.tx-set{position:fixed;left:0;right:0;bottom:0;z-index:2150;margin:0 auto;max-width:720px;background:#fff;border-radius:24px 24px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px;box-shadow:0 -20px 40px -16px rgba(227,20,20,.45);animation:txUp .25s ease-out}
.tx-set h3{margin:0;font-family:var(--f-display);font-size:1.05rem;color:#2B1A1F;display:flex;justify-content:space-between;align-items:center}
.tx-set .row2{display:flex;flex-direction:column;gap:7px}
.tx-set .row2>b{font-size:.78rem;color:#2B1A1F}
.tx-set .row2>small{font-size:.68rem;color:var(--muted);font-weight:600;line-height:1.45}
.tx-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#FBF0F0;border-radius:14px;padding:4px}
.tx-seg button{border:0;background:transparent;border-radius:11px;padding:8px 4px;font:inherit;font-weight:800;color:#8A6E73;cursor:pointer}
.tx-seg button[aria-pressed="true"]{background:#fff;color:#E31414;box-shadow:0 4px 10px -6px rgba(227,20,20,.6)}
.tx-seg button span{display:block;line-height:1}
.tx-sw{display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:14px;background:#FFF7F7;border:1.5px solid #F8DEDE;padding:10px 12px;cursor:pointer}
.tx-sw>span{text-align:left;flex:1}.tx-sw span b{display:block;font-size:.8rem;color:#2B1A1F}
.tx-sw span small{display:block;font-size:.66rem;color:var(--muted);font-weight:600;line-height:1.45}
.tx-sw i{flex:none;width:44px;height:26px;border-radius:99px;background:#F1D8D8;position:relative;transition:background .2s}
.tx-sw i::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.15);transition:transform .2s}
.tx-sw[aria-pressed="true"] i{background:#E31414}
.tx-sw[aria-pressed="true"] i::after{transform:translateX(18px)}
body.tx-fs-s.tx-exam .qtext{font-size:.96rem}
body.tx-fs-s.tx-exam .choice{font-size:.88rem}
body.tx-fs-l.tx-exam .qtext{font-size:1.28rem;line-height:1.65}
body.tx-fs-l.tx-exam .choice{font-size:1.1rem;line-height:1.6}
body.tx-fs-x.tx-exam .qtext{font-size:1.45rem;line-height:1.7}
body.tx-fs-x.tx-exam .choice{font-size:1.24rem;line-height:1.6}
.tx-swipe{transition:transform .18s ease,opacity .18s ease}
.tx-swl{transform:translateX(-18px);opacity:.4}
.tx-swr{transform:translateX(18px);opacity:.4}
.tx-adv{position:fixed;left:50%;bottom:calc(132px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:1600;background:#2B1A1F;color:#fff;font-size:.74rem;font-weight:800;border-radius:99px;padding:7px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 20px -10px rgba(0,0,0,.5)}
.tx-adv button{border:0;background:rgba(255,255,255,.18);color:#fff;font:inherit;font-weight:800;font-size:.7rem;border-radius:99px;padding:3px 10px;cursor:pointer}
/* ผลสอบ: เวลาต่อข้อ */
.tx-tq{display:flex;flex-direction:column;gap:8px}
.tx-tq-row{display:grid;grid-template-columns:46px 1fr 84px;gap:10px;align-items:center;font-size:.76rem;font-weight:700;color:#2B1A1F}
.tx-tq-row .no{display:grid;place-items:center;height:30px;border-radius:10px;background:#FFF1F1;color:#E31414;font-family:var(--f-display);border:0;cursor:pointer;font-size:.8rem}
.tx-tq-row .no.ok{background:#FFF7F7;color:#2B1A1F}
.tx-tq-row .no.bad{background:#E31414;color:#fff}
.tx-tq-row .bar{position:relative;height:10px;border-radius:99px;background:#FBEAEA}
.tx-tq-row .bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#FF7A7A,#E31414)}
.tx-tq-row b{text-align:right;font-family:var(--f-display);font-size:.8rem;white-space:nowrap}
.tx-tq-row small{display:block;font-size:.62rem;color:var(--muted);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-tq-hist{display:flex;align-items:flex-end;gap:2px;height:64px;padding:0 2px}
.tx-tq-hist i{flex:1;border-radius:3px 3px 0 0;background:#FFC9C9;min-height:2px}
.tx-tq-hist i.bad{background:#E31414}
.tx-tq-hist i.skip{background:#EAD9D9}
`;
var IC2={
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
 aa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l5-13 5 13M4.8 14.5h6.4"/><path d="M14.5 19l3.3-8 3.2 8M15.6 16.4h4.4"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 3h6"/></svg>'
};
function isExam(){var Q=curQ(),V=G('V');return !!(Q&&V&&V.view==='quiz'&&Q.part!==2)}
function fsz(){return X().fs||'m'}
function bodyCls(){var on=isExam();document.body.classList.toggle('tx-exam',on);['s','l','x'].forEach(function(k){document.body.classList.toggle('tx-fs-'+k,fsz()===k)});if(!on){var b=document.getElementById('tx-bar2');if(b)b.remove();closeSheets()}}
function closeSheets(){var p=document.querySelector('.tx-pan.tx-sh');if(p)p.classList.remove('tx-sh');['tx-shov','tx-set'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove()})}
function pace(Q){var n=Q.ids.length,used=Math.max(0,Q.limit-Q.left),ans=Q.ids.filter(function(x){return Q.picks[x]!=null}).length;var exp=Q.limit?Math.min(n,Math.round(used/Q.limit*n)):0;var d=ans-exp;
 return {n:n,ans:ans,exp:exp,d:d,txt:used<30?'เริ่มสอบแล้ว ควรใช้เวลาเฉลี่ยข้อละ '+(function(z){return z<60?z+' วินาที':Math.floor(z/60)+' นาที'+(z%60?' '+(z%60)+' วินาที':'')})(Math.round(Q.limit/n)):d>=2?'เร็วกว่ากำหนด <b class="ok">'+d+' ข้อ</b> ตามเวลาควรตอบราว '+exp+' ข้อ':d<=-2?'ช้ากว่ากำหนด <b>'+(-d)+' ข้อ</b> ตามเวลาควรตอบราว '+exp+' ข้อ':'ตรงตามจังหวะ ตามเวลาควรตอบราว '+exp+' ข้อ'}}
function barHTML(){var Q=curQ();var P=pace(Q);var fl=(Q.flags||[]).length,nt=Object.keys(Q.notes||{}).filter(function(k){return (Q.notes[k]||'').trim()}).length;var last=Q.i>=Q.ids.length-1;
 return '<div class="in"><div class="tx-b-top"><span class="tx-b-time'+(Q.left<300?' low':'')+'"><b id="tx-btime">'+G('fmt')(Math.max(0,Q.left))+'</b><small>เวลาที่เหลือ</small></span>'
 +'<span class="tx-b-mid"><span class="l1"><span>ข้อ '+(Q.i+1)+' จาก '+P.n+'</span><span class="pc">ตอบแล้ว '+P.ans+'/'+P.n+'</span></span><span class="tx-b-trk"><i style="width:'+(P.ans/P.n*100)+'%"></i><u style="left:calc('+(P.exp/P.n*100)+'% - 1px)"></u></span><span class="tx-b-pace" id="tx-bpace">'+P.txt+'</span></span>'
 +'<button class="tx-b-ic" data-tx="open-pan" aria-label="แผงสถานะข้อ">'+IC2.grid+(fl?'<em>'+fl+'</em>':'')+'</button><button class="tx-b-ic" data-tx="open-set" aria-label="ตั้งค่าการแสดงผล">'+IC2.aa+'</button></div>'
 +'<div class="tx-b-nav"><button class="pv" data-act="prev" '+(Q.i===0?'disabled':'')+'>'+IC2.l+'ก่อนหน้า</button>'+(last?(Q.essay?'<button class="nx" data-act="part" data-v="2">ไปตอนที่ 2 ข้อเขียน'+IC2.r+'</button>':'<button class="nx" data-act="finish">ส่งคำตอบ<small>'+(P.n-P.ans?'ยังไม่ตอบ '+(P.n-P.ans)+' ข้อ':'ครบทุกข้อ')+'</small></button>'):'<button class="nx" data-act="next">ถัดไป'+IC2.r+'</button>')+'</div></div>'}
function enhanceQuiz2(root){var Q=curQ();if(!isExam())return;if(window.__txLastI!==Q.i){window.__txNoteOpen=0;window.__txLastI=Q.i}if(window.__txPanOpen&&window.__txPanI!==undefined&&window.__txPanI!==Q.i){window.__txPanOpen=0;closeSheets()}window.__txPanI=Q.i;Q.strk=Q.strk||{};Q.notes=Q.notes||{};Q.tq=Q.tq||{};var id=Q.ids[Q.i];
 // แถบล่าง
 var b=document.getElementById('tx-bar2');if(!b){b=document.createElement('div');b.id='tx-bar2';b.className='tx-bar2';document.body.appendChild(b)}b.innerHTML=barHTML();
 // ซ่อนปุ่มเดิมที่ซ้ำกับแถบล่าง
 var pv=root.querySelector('main [data-act="prev"]:not(.pv)')||[].filter.call(root.querySelectorAll('[data-act="prev"]'),function(x){return !x.closest('#tx-bar2')})[0];if(pv&&pv.parentNode)pv.parentNode.classList.add('tx-hide');
 [].forEach.call(root.querySelectorAll('p.note'),function(p){if(/^ตอบแล้ว/.test(p.textContent.trim()))p.classList.add('tx-hide')});
 // แถบความคืบหน้าด้านบน = จำนวนที่ตอบ
 var pg=root.querySelector('.prog i');if(pg){var a=Q.ids.filter(function(x){return Q.picks[x]!=null}).length;pg.style.width=(a/Q.ids.length*100)+'%'}
 // แผงสถานะ: ย้ายไปเป็นแผ่นเลื่อนขึ้น
 var pan=root.querySelector('.tx-pan');if(pan&&!pan.querySelector('.tx-grab')){pan.insertAdjacentHTML('afterbegin','<span class="tx-grab"></span>');var hd=pan.querySelector('.tx-pan-hd');if(hd)hd.insertAdjacentHTML('beforeend','<button class="tx-link tx-close" data-tx="close-pan">ปิด</button>');
  [].forEach.call(pan.querySelectorAll('.grid-n button[data-k]'),function(x){var qid=Q.ids[+x.dataset.k];if((Q.notes[qid]||'').trim())x.classList.add('note')});
  var key=pan.querySelector('.tx-key');if(key&&Object.keys(Q.notes).some(function(k){return (Q.notes[k]||'').trim()}))key.insertAdjacentHTML('afterbegin','')&&0;if(key){var sp=document.createElement('span');sp.innerHTML='<i class="n"></i>มีโน้ต';key.insertBefore(sp,key.children[3]||null)}}
 if(window.__txPanOpen&&pan){pan.classList.add('tx-sh');if(!document.getElementById('tx-shov')){var ov=document.createElement('div');ov.id='tx-shov';ov.className='tx-shov';ov.setAttribute('data-tx','close-pan');document.body.appendChild(ov)}}
 // ขีดฆ่าตัวเลือก
 var S2=Q.strk[id]||[];var MQ=false;try{MQ=Array.isArray(G('qById')(id).a)}catch(e){}
 [].forEach.call(root.querySelectorAll('.choice[data-k]'),function(c){var k=+c.dataset.k;if(c.querySelector('.tx-x'))return;var on=S2.indexOf(k)>=0;c.classList.toggle('tx-st',on);c.insertAdjacentHTML('beforeend','<span class="tx-x" role="button" tabindex="0" data-tx="strike" data-v="'+k+'" aria-label="'+(on?'ยกเลิกขีดฆ่า':'ขีดฆ่า')+'ตัวเลือก '+(k+1)+'">'+IC2.x+'</span>')});
 // แถบเครื่องมือของข้อ: ปักธง + โน้ต
 var fb=root.querySelector('.tx-fb');if(fb&&!root.querySelector('[data-tx="note"]')){var nt=(Q.notes[id]||'').trim();var wrap=document.createElement('span');wrap.className='tx-qtools';fb.parentNode.insertBefore(wrap,fb);wrap.appendChild(fb);wrap.insertAdjacentHTML('afterbegin','<button class="tx-fb" data-tx="note" aria-pressed="'+(!!nt||!!window.__txNoteOpen)+'">'+IC2.note+(nt?'มีโน้ต':'โน้ต')+'</button>')}
 var ch=root.querySelector('.choices');
 if(ch&&!root.querySelector('.tx-hint')&&!X().hintSeen){ch.insertAdjacentHTML('beforebegin','<span class="tx-hint">'+IC2.x+'แตะเครื่องหมายกากบาทที่ตัวเลือก เพื่อขีดฆ่าตัวเลือกที่มั่นใจว่าผิด</span>')}
 if(ch&&(window.__txNoteOpen||(Q.notes[id]||'').trim())&&!root.querySelector('.tx-note')){ch.insertAdjacentHTML('afterend','<div class="tx-note"><label for="tx-nt">โน้ตข้อนี้<small>บันทึกอัตโนมัติ เห็นเฉพาะคุณ</small></label><textarea id="tx-nt" data-q="'+esc(id)+'" rows="2" maxlength="400" placeholder="เช่น ลังเลระหว่างข้อ 2 กับ 4 เพราะ...">'+esc(Q.notes[id]||'')+'</textarea></div>');if(window.__txNoteOpen){var ta=root.querySelector('#tx-nt');if(ta)setTimeout(function(){ta.focus()},30)}}
 var sec=root.querySelector('section.panel');if(sec)sec.classList.add('tx-swipe')}
function openSet(){closeSheets();var a=!!X().auto,f=fsz();var ov=document.createElement('div');ov.id='tx-shov';ov.className='tx-shov';ov.setAttribute('data-tx','close-pan');document.body.appendChild(ov);
 var s=document.createElement('div');s.id='tx-set';s.className='tx-set';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');
 s.innerHTML='<h3>ตั้งค่าการทำข้อสอบ<button class="tx-link" data-tx="close-pan">เสร็จ</button></h3>'
 +'<div class="row2"><b>ขนาดตัวอักษร</b><div class="tx-seg">'+[['s','เล็ก','.8rem'],['m','ปกติ','.95rem'],['l','ใหญ่','1.1rem']].map(function(z){return '<button data-tx="fs" data-v="'+z[0]+'" aria-pressed="'+(f===z[0])+'"><span style="font-size:'+z[2]+'">ก</span>'+z[1]+'</button>'}).join('')+'</div><div class="tx-seg" style="grid-template-columns:1fr"><button data-tx="fs" data-v="x" aria-pressed="'+(f==='x')+'"><span style="font-size:1.2rem">ก</span>ใหญ่พิเศษ</button></div></div>'
 +'<button class="tx-sw" data-tx="auto" aria-pressed="'+a+'"><span><b>ไปข้อถัดไปอัตโนมัติ</b><small>เลือกคำตอบแล้วเลื่อนไปข้อต่อไปให้เอง ข้อที่เลือกได้หลายคำตอบจะไม่เลื่อน</small></span><i></i></button>'
 +'<div class="row2"><small>ปัดหน้าจอไปทางซ้ายเพื่อไปข้อถัดไป ปัดไปทางขวาเพื่อกลับข้อก่อนหน้า แตะกากบาทที่ตัวเลือกเพื่อขีดฆ่า ทุกอย่างบันทึกอัตโนมัติ</small></div>';
 document.body.appendChild(s)}
function ext(a,v,t){var Q=curQ(),s=St();
 if(a==='strike'){if(!Q)return;var id=Q.ids[Q.i];Q.strk=Q.strk||{};var L=Q.strk[id]=Q.strk[id]||[];var k=+v,i=L.indexOf(k);if(i<0){L.push(k);var p=Q.picks[id];if(p===k){delete Q.picks[id]}else if(Array.isArray(p)&&p.indexOf(k)>=0){p.splice(p.indexOf(k),1);if(!p.length)delete Q.picks[id]}}else L.splice(i,1);if(!L.length)delete Q.strk[id];if(!s.mkx.hintSeen){s.mkx.hintSeen=1}saveRun(true);G('render')();return}
 if(a==='note'){window.__txNoteOpen=!window.__txNoteOpen;G('render')();return}
 if(a==='open-pan'){window.__txPanOpen=1;G('render')();return}
 if(a==='close-pan'){window.__txPanOpen=0;closeSheets();return}
 if(a==='open-set'){openSet();return}
 if(a==='fs'){s.mkx.fs=v;persist();bodyCls();openSet();return}
 if(a==='auto'){s.mkx.auto=!s.mkx.auto;persist();t.setAttribute('aria-pressed',!!s.mkx.auto);if(s.mkx.auto)toastT('เปิดไปข้อถัดไปอัตโนมัติแล้ว');return}
 if(a==='adv-undo'){if(Q&&Q.i>0){Q.i--;G('render')()}var e=document.getElementById('tx-adv');if(e)e.remove();return}
 if(a==='tqj'){return}}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.id==='tx-nt'){var Q=curQ();if(!Q)return;Q.notes=Q.notes||{};var v=t.value;if(v.trim())Q.notes[t.dataset.q]=v;else delete Q.notes[t.dataset.q];clearTimeout(ext._n);ext._n=setTimeout(function(){saveRun(true)},600)}});
/* เลือกคำตอบ: ไปข้อถัดไปอัตโนมัติ */
window.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-act="pick"]');if(!t||!isExam())return;var Q=curQ();var id=Q.ids[Q.i];var MQ=false;try{MQ=Array.isArray(G('qById')(id).a)}catch(x){}var k=+t.dataset.k;
 if(Q.strk&&Q.strk[id]){var L=Q.strk[id],i=L.indexOf(k);if(i>=0){L.splice(i,1);if(!L.length)delete Q.strk[id]}}
 if(!X().auto||MQ)return;var i0=Q.i;setTimeout(function(){var Q2=curQ();if(!Q2||Q2!==Q||Q2.i!==i0||Q2.picks[id]==null||i0>=Q2.ids.length-1||!isExam())return;Q2.i++;G('render')();window.scrollTo(0,0);
  var el=document.getElementById('tx-adv');if(el)el.remove();el=document.createElement('div');el.id='tx-adv';el.className='tx-adv';el.innerHTML='<span>ไปข้อ '+(Q2.i+1)+' แล้ว</span><button data-tx="adv-undo">ย้อนกลับ</button>';document.body.appendChild(el);clearTimeout(ext._a);ext._a=setTimeout(function(){var z=document.getElementById('tx-adv');if(z)z.remove()},2200)},380)},true);
/* ปัดเปลี่ยนข้อ */
var sw=null;
document.addEventListener('touchstart',function(e){if(!isExam()||e.touches.length!==1)return;var t=e.target;if(t.closest('textarea,input,.tx-pan.tx-sh,.tx-set,#tx-bar2,.tx-ov'))return;sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',function(e){if(!sw||!isExam())return;var c=e.changedTouches[0],dx=c.clientX-sw.x,dy=c.clientY-sw.y,dt=Date.now()-sw.t;sw=null;if(dt>700||Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.6)return;var Q=curQ();
 var sec=document.querySelector('section.panel.tx-swipe');
 if(dx<0&&Q.i<Q.ids.length-1){if(sec)sec.classList.add('tx-swl');setTimeout(function(){Q.i++;G('render')();window.scrollTo(0,0)},150)}
 else if(dx>0&&Q.i>0){if(sec)sec.classList.add('tx-swr');setTimeout(function(){Q.i--;G('render')();window.scrollTo(0,0)},150)}},{passive:true});
/* ตัวจับเวลาในแถบล่าง จังหวะ และเวลาต่อข้อ */
setInterval(function(){if(!isExam())return;var Q=curQ();var el=document.getElementById('tx-btime');if(el){el.textContent=G('fmt')(Math.max(0,Q.left));el.parentNode.classList.toggle('low',Q.left<300)}
 var pc=document.getElementById('tx-bpace');if(pc&&Q.left%5===0)pc.innerHTML=pace(Q).txt;
 if(document.visibilityState==='visible'){Q.tq=Q.tq||{};var id=Q.ids[Q.i];Q.tq[id]=(Q.tq[id]||0)+1}},1000);
document.addEventListener('keydown',function(e){if(!isExam())return;var t=e.target;if(t&&/^(TEXTAREA|INPUT)$/.test(t.tagName))return;var Q=curQ();
 if(e.key==='ArrowRight'&&Q.i<Q.ids.length-1){Q.i++;G('render')()}else if(e.key==='ArrowLeft'&&Q.i>0){Q.i--;G('render')()}
 else if(/^[1-5]$/.test(e.key)){var b=document.querySelectorAll('.choice[data-k]')[+e.key-1];if(b)b.click()}else if(e.key==='f'||e.key==='F'){var f=document.querySelector('[data-tx="flag"]');if(f)f.click()}});
/* หน้าผลสอบ: เวลาต่อข้อ */
var lastTQ=null;
function enhanceResult(root){var Q=G('Q');if(!Q||!Q.tq||root.querySelector('.tx-tqc'))return;var hero=root.querySelector('.mr-hero');if(!hero)return;var qB=G('qById'),ok=G('okP');
 var L=Q.ids.map(function(id,k){var q=null;try{q=qB(id)}catch(e){}var p=Q.picks[id];var st=p==null?'skip':(function(){try{return ok(q,p)?'ok':'bad'}catch(e){return 'skip'}})();return {k:k,id:id,q:q,t:Q.tq[id]||0,st:st}});
 var tot=L.reduce(function(a,x){return a+x.t},0);if(!tot)return;var n=L.length,avg=Math.round(tot/n),mx=Math.max.apply(null,L.map(function(x){return x.t}))||1;var tgt=Math.round((Q.limit||n*60)/n);
 var slow=L.slice().sort(function(a,b){return b.t-a.t}).slice(0,5);var over=L.filter(function(x){return x.t>tgt*2}).length;
 var by={};L.forEach(function(x){var tp='';try{tp=G('topic')(x.q.t).short||''}catch(e){}if(!tp)return;by[tp]=by[tp]||{n:0,t:0,b:0};by[tp].n++;by[tp].t+=x.t;if(x.st!=='ok')by[tp].b++});
 var tps=Object.keys(by).map(function(k){return {k:k,a:Math.round(by[k].t/by[k].n),n:by[k].n}}).sort(function(a,b){return b.a-a.a}).slice(0,3);
 var badSlow=L.filter(function(x){return x.st==='bad'&&x.t>tgt}).length;
 var fm=function(s){return s<60?s+' วิ':Math.floor(s/60)+' น. '+(s%60)+' วิ'};
 var c=document.createElement('section');c.className='tx-card tx-tqc';
 c.innerHTML='<div class="tx-hd"><span class="tx-ic">'+IC2.clock+'</span><span class="tx-sp"><b>เวลาที่ใช้ต่อข้อ</b><small>เฉลี่ยข้อละ '+fm(avg)+' จากเวลาที่ควรใช้ราว '+fm(tgt)+'</small></span></div>'
 +'<div class="tx-tq-hist" aria-label="เวลาที่ใช้แต่ละข้อ">'+L.map(function(x){return '<i class="'+(x.st!=='ok'?x.st:'')+'" style="height:'+Math.max(3,x.t/mx*100)+'%" title="ข้อ '+(x.k+1)+' '+fm(x.t)+'"></i>'}).join('')+'</div>'
 +'<div class="tx-leg"><span><i style="background:#FFC9C9"></i>ตอบถูก</span><span><i style="background:#E31414"></i>ตอบผิด</span><span><i style="background:#EAD9D9"></i>ไม่ได้ตอบ</span></div>'
 +'<div class="tx-two"><div class="tx-stat"><small>ใช้เวลานานกว่า 2 เท่า</small><b>'+over+'<span>ข้อ</span></b><p>เกิน '+fm(tgt*2)+' ต่อข้อ</p></div><div class="tx-stat"><small>ใช้เวลานานแต่ยังผิด</small><b>'+badSlow+'<span>ข้อ</span></b><p>ควรกลับไปทบทวนเนื้อหาของข้อเหล่านี้</p></div></div>'
 +'<div class="tx-flab"><span>5 ข้อที่ใช้เวลานานที่สุด</span></div><div class="tx-tq">'+slow.map(function(x){var tp='';try{tp=G('topic')(x.q.t).short}catch(e){}return '<div class="tx-tq-row"><span class="no '+x.st+'">'+(x.k+1)+'</span><span><span class="bar"><i style="width:'+(x.t/mx*100)+'%"></i></span><small>'+(tp?esc(tp)+' ':'')+(x.st==='ok'?'ตอบถูก':x.st==='bad'?'ตอบผิด':'ไม่ได้ตอบ')+'</small></span><b>'+fm(x.t)+'</b></div>'}).join('')+'</div>'
 +(tps.length>1?'<div class="tx-trend">หมวดที่ใช้เวลาเฉลี่ยมากที่สุดคือ <b>'+esc(tps[0].k)+'</b> ข้อละ '+fm(tps[0].a)+' ลองฝึกหมวดนี้เพิ่มเพื่อทำได้เร็วขึ้น</div>':'');
 hero.insertAdjacentElement('afterend',c)}

/* ---------- หน้าฝึกสอบ: ทำต่อ ภารกิจวันนี้ คลังข้อผิด จุดอ่อน สร้างชุดเอง ข้อที่บันทึก สถิติ ปฏิทิน ค้นหา ---------- */
var CSS3=`
.tx-hub{display:flex;flex-direction:column;gap:14px}
.tx-ms{display:flex;flex-direction:column;gap:8px}
.tx-m{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;border-radius:16px;background:#FFF9F9;border:1.5px solid #F8E0E0;padding:10px 12px}
.tx-m .ck{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:2px solid #F1C9C9;color:transparent;background:#fff}
.tx-m .ck svg{width:16px;height:16px}
.tx-m.done{background:#FFF1F1;border-color:#F6C4C4}
.tx-m.done .ck{background:#E31414;border-color:#E31414;color:#fff}
.tx-m .tt b{display:block;font-size:.84rem;color:#2B1A1F;line-height:1.35}
.tx-m.done .tt b{text-decoration:line-through;text-decoration-color:#E31414}
.tx-m .tt small{display:block;font-size:.66rem;color:var(--muted);font-weight:700;line-height:1.4}
.tx-m .tt .tx-mini{margin-top:5px;height:5px;border-radius:99px;background:#FBE4E4;overflow:hidden}
.tx-m .tt .tx-mini i{display:block;height:100%;background:linear-gradient(90deg,#FF7A7A,#E31414)}
.tx-m .go{border:0;border-radius:12px;padding:8px 12px;font:inherit;font-weight:800;font-size:.74rem;cursor:pointer;background:linear-gradient(140deg,#F24A4A,#E31414);color:#fff;white-space:nowrap}
.tx-m.done .go{background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F6C4C4}
.tx-m .go:disabled{opacity:.4}
.tx-reward{display:flex;align-items:center;gap:10px;border-radius:14px;padding:10px 12px;font-size:.76rem;font-weight:800;color:#E31414;background:repeating-linear-gradient(135deg,#FFF5F5 0 10px,#FFEDED 10px 20px);border:1.5px dashed #F1B9B9}
.tx-reward.got{background:linear-gradient(140deg,#FF7A7A,#E31414);color:#fff;border:0}
.tx-ring{flex:none;width:46px;height:46px;position:relative}
.tx-ring svg{width:46px;height:46px;transform:rotate(-90deg)}
.tx-ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--f-display);font-size:.8rem;color:#E31414}
.tx-quick{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tx-q{position:relative;text-align:left;border:1.5px solid #F6D6D6;border-radius:20px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:6px;cursor:pointer;font:inherit;box-shadow:0 12px 22px -18px rgba(227,20,20,.5);overflow:hidden;min-height:128px}
.tx-q .ic{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:#FFEDED;color:#E31414}
.tx-q .ic svg{width:19px;height:19px}
.tx-quick .tx-q{display:flex!important;flex-direction:column!important;align-items:stretch!important;grid-template-columns:none!important}
.tx-quick .tx-q b{display:block;width:100%;box-sizing:border-box;padding-right:46px;font-family:var(--f-display);font-size:.95rem!important;color:#2B1A1F;line-height:1.25;letter-spacing:0}
.tx-quick .tx-q>small{font-size:.68rem!important}
.tx-q small{font-size:.68rem;color:#5B4A4E;font-weight:600;line-height:1.4}
.tx-q .n{position:absolute;top:12px;right:12px;font-family:var(--f-display);font-size:1.25rem;color:#E31414;line-height:1}
.tx-q .n small{display:block;font-size:.56rem;color:var(--muted);text-align:right}
.tx-q.txhot{background:linear-gradient(140deg,#FF7A7A 0%,#F24A4A 52%,#E31414 100%);border:0;color:#fff}
.tx-q.txhot .ic{background:rgba(255,255,255,.22);color:#fff}
.tx-quick .tx-q.txhot b,.tx-q.txhot small,.tx-q.txhot .n,.tx-q.txhot .n small{color:#fff}
.tx-q:disabled{opacity:.55;cursor:default}
.tx-srch{display:flex;align-items:center;gap:8px;border-radius:16px;background:#fff;border:1.5px solid #F1C9C9;padding:0 12px;height:46px;cursor:text}
.tx-srch svg{width:18px;height:18px;color:#E31414;flex:none}
.tx-srch span{font-size:.84rem;color:#B08B8F;font-weight:600}
.tx-heat{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:3px}
.tx-heat i{aspect-ratio:1;border-radius:3px;background:#F8ECEC}
.tx-heat i.l1{background:#FFD3D3}.tx-heat i.l2{background:#FF9E9E}.tx-heat i.l3{background:#F24A4A}.tx-heat i.l4{background:#B80F0F}
.tx-heat i.t{outline:2px solid #2B1A1F;outline-offset:1px}
.tx-heat i.f{background:transparent}
.tx-hleg{display:flex;justify-content:space-between;align-items:center;font-size:.62rem;font-weight:700;color:#8A6E73}
.tx-hleg span{display:inline-flex;align-items:center;gap:3px}
.tx-hleg span i{width:10px;height:10px;border-radius:2px;display:inline-block}
.ex-box>div.tx-clk{cursor:pointer;position:relative}
.tx-7d{display:block;font-size:.6rem!important;font-weight:800;color:#E31414!important;margin-top:2px}
/* หน้าต่างเต็มจอ */
.tx-full{position:fixed;inset:0;z-index:2300;background:#FBF6F5;overflow:auto;-webkit-overflow-scrolling:touch;animation:txUp .22s ease-out}
.tx-full .hd{position:sticky;top:0;z-index:2;background:rgba(251,246,245,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);padding:calc(12px + env(safe-area-inset-top)) 16px 10px;display:flex;align-items:center;gap:10px;border-bottom:1.5px solid #F6D6D6}
.tx-full .hd b{flex:1;font-family:var(--f-display);font-size:1.12rem;color:#2B1A1F}
.tx-full .hd .x{border:0;width:38px;height:38px;border-radius:12px;background:#FFEDED;color:#E31414;display:grid;place-items:center;cursor:pointer}
.tx-full .hd .x svg{width:18px;height:18px}
.tx-full .bd{max-width:720px;margin:0 auto;padding:14px 16px calc(40px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px}
.tx-full .sinp{display:flex;align-items:center;gap:8px;border-radius:16px;background:#fff;border:1.5px solid #E31414;padding:0 12px;height:48px;box-shadow:0 0 0 4px rgba(227,20,20,.1)}
.tx-full .sinp svg{width:18px;height:18px;color:#E31414;flex:none}
.tx-full .sinp input{flex:1;border:0;outline:0;font:inherit;font-size:1rem;background:transparent;color:#2B1A1F;min-width:0}
.tx-chips{display:flex;flex-wrap:wrap;gap:6px}
.tx-chips button{border:1.5px solid #F1C9C9;background:#fff;color:#5B4A4E;font:inherit;font-weight:800;font-size:.74rem;border-radius:99px;padding:6px 12px;cursor:pointer}
.tx-chips button[aria-pressed="true"]{background:linear-gradient(140deg,#F24A4A,#E31414);border-color:#E31414;color:#fff}
.tx-chips button small{font-weight:700;opacity:.8;margin-left:4px}
.tx-res{display:flex;flex-direction:column;gap:8px}
.tx-r{border-radius:16px;background:#fff;border:1.5px solid #F6D6D6;padding:12px 14px;display:flex;flex-direction:column;gap:6px;text-align:left;font:inherit;cursor:pointer;color:#2B1A1F}
.tx-r .tx-rmt{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
.tx-r .tx-rmt span{font-size:.62rem;font-weight:800;border-radius:99px;padding:2px 8px;background:#FFEDED;color:#E31414}
.tx-r .tx-rmt span.ok{background:#E31414;color:#fff}
.tx-r .tx-rmt span.g{background:#F5EEEE;color:#8A6E73}
.tx-r p{margin:0;font-size:.84rem;line-height:1.55;font-weight:500}
.tx-r p mark{background:#FFD3D3;color:#2B1A1F;border-radius:3px;padding:0 1px}
.tx-r .ans{font-size:.76rem;font-weight:700;color:#5B4A4E;border-top:1.5px dashed #F6D6D6;padding-top:6px}
.tx-r .ans b{color:#E31414}
.tx-r .nt{font-size:.76rem;font-weight:600;color:#2B1A1F;background:#FFF7F7;border-radius:10px;padding:7px 9px;border:1.5px solid #F8DEDE}
.tx-r .nt b{color:#E31414}
.tx-r .acts{display:flex;gap:6px;justify-content:flex-end}
.tx-sec{display:flex;flex-direction:column;gap:8px}
.tx-sec>b{font-size:.8rem;color:#2B1A1F}
.tx-sec>small{font-size:.68rem;color:var(--muted);font-weight:600}
.tx-tp{display:flex;flex-direction:column;gap:6px;max-height:280px;overflow:auto;padding:2px}
.tx-tp label{display:flex;align-items:center;gap:10px;border-radius:12px;background:#fff;border:1.5px solid #F4DCDC;padding:9px 11px;font-size:.8rem;font-weight:700;color:#2B1A1F;cursor:pointer}
.tx-tp label small{margin-left:auto;font-size:.66rem;color:var(--muted);font-weight:700;white-space:nowrap}
.tx-tp input{accent-color:#E31414;width:18px;height:18px;flex:none}
.tx-sum{display:flex;justify-content:space-between;align-items:center;border-radius:16px;background:#fff;border:1.5px solid #F6D6D6;padding:12px 14px;font-size:.8rem;font-weight:800;color:#2B1A1F;position:sticky;bottom:calc(10px + env(safe-area-inset-bottom));box-shadow:0 14px 26px -16px rgba(227,20,20,.5)}
.tx-sum b{color:#E31414;font-family:var(--f-display);font-size:1.1rem}
.tx-sum button{border:0;border-radius:12px;padding:11px 16px;font:inherit;font-weight:800;background:linear-gradient(140deg,#F24A4A,#E31414);color:#fff;cursor:pointer}
.tx-sum button:disabled{opacity:.45}
.tx-bars14{display:flex;align-items:flex-end;gap:4px;height:120px}
.tx-bars14 span{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end}
.tx-bars14 i{width:100%;border-radius:5px 5px 2px 2px;background:#FFD3D3;position:relative;min-height:2px}
.tx-bars14 i u{position:absolute;left:0;right:0;bottom:0;border-radius:inherit;background:linear-gradient(180deg,#F24A4A,#E31414)}
.tx-bars14 small{font-size:.54rem;color:var(--muted);font-weight:700}
.tx-bm{border:1.5px solid #F1C9C9;background:#fff;color:#E31414;font:inherit;font-weight:800;font-size:.72rem;border-radius:99px;padding:5px 11px;cursor:pointer;display:inline-flex;gap:5px;align-items:center}
.tx-bm svg{width:13px;height:13px}
.tx-bm[aria-pressed="true"]{background:#E31414;color:#fff;border-color:#E31414}
`;
var IC3={
 chk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
 build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M4 12h16M4 17h7"/><circle cx="17" cy="7" r="2.4"/><circle cx="14" cy="17" r="2.4"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h11a1 1 0 0 1 1 1v17l-6.5-4L5 21V4a1 1 0 0 1 1-1z"/></svg>',
 srch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
LEX.QUESTIONS=function(){return QUESTIONS};LEX.TOPICS=function(){return TOPICS};LEX.subjOf=function(){return subjOf};LEX.isoD=function(){return isoD};LEX.unlocked=function(){return unlocked};
function tdy(){try{return G('isoD')(new Date())}catch(e){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}}
function allQ(){return (G('QUESTIONS')||[]).concat(G('EXAM_SETS')?(G('EXAMQ')||window.EXAMQ||[]):[])}
LEX.EXAMQ=function(){return EXAMQ};
var setBy={};function setOf(q){if(!q||!q.x)return null;if(!setBy._n||setBy._n!==sets().length){setBy={_n:sets().length};sets().forEach(function(s){setBy[s.id]=s})}return setBy[q.x]||null}
LEX.isStaff=function(){return isStaff};
function staff(){try{var f=G('isStaff');return typeof f==='function'&&!!f()}catch(e){return false}}
/* v1026 การค้นหาข้อสอบแสดงเฉพาะข้อที่บัตรนั้นเปิดทำได้จริง ตามเงื่อนไขเดียวกับปุ่มเริ่มทำ */
function accTier(){try{return +G('myTier')()||0}catch(e){return 0}}
function accPearl(){try{return !!G('isPearl')()}catch(e){return false}}
function acc(q){if(staff())return true;if(!q)return false;var tr=accTier();if(q.x){var s=setOf(q);if(!s)return false;if(s.real)return true;var X=null;try{X=rsxX()}catch(e){}if(X&&(X.m||[]).indexOf(s.id)>=0)return true;var f=G('MOCK_FREE')||[];if(f.indexOf(s.id)>=0)return tr>=1;return accPearl()}var ss=false;try{ss=!!G('isSS')(q.t)}catch(e){}if(ss?!accPearl():tr<1)return false;try{return typeof window.topicOK!=='function'||window.topicOK(q.t)}catch(e){return true}}
function accKey(){var u='';try{u=String(G('META').current||'')}catch(e){}var x='';try{x=JSON.stringify(rsxX()||'')}catch(e){}return u+'|'+accTier()+'|'+accPearl()+'|'+staff()+'|'+x}
function srcOf(q){var s=setOf(q);if(!s)return 'ข้อสอบรายหมวด';if(s.mcq)return 'ข้อกา';if(s.real)return 'ข้อสอบจริง';if(s.yr)return 'สนามสอบ TCAS'+s.yr;return 'แนวข้อสอบ'}
function srcK(q){var s=setOf(q);return !s?'topic':s.mcq?'mcq':s.real?'real':s.yr?'mock':'other'}
function tpName(t){try{var o=G('topic')(t);return (o&&(o.short||o.name))||''}catch(e){return ''}}
function sjOf(q){var s=setOf(q);if(s&&s.yr!=null)return subjK(s);try{return (G('subjOf')(q.t)||['sw'])[0]}catch(e){return 'sw'}}
function plain(h){return String(h||'').replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function qBy(id){try{return G('qById')(id)}catch(e){return null}}
/* คลังข้อที่เคยผิด: ถูก 2 ครั้งติดกันจึงออก */
function wb(){var s=St();if(!s)return {};var x=s.mkx;if(!x.wb)x.wb={};if(!x.wbInit){var A=s.ans||{};Object.keys(A).forEach(function(id){if(A[id]&&A[id].ok===false&&!x.wb[id])x.wb[id]={s:0,d:''}});x.wbInit=1}return x.wb}
function wbList(){var W=wb();return Object.keys(W).map(function(id){return {id:id,q:qBy(id),w:W[id]}}).filter(function(o){return o.q&&acc(o.q)})}
function day(){var x=X();var d=tdy();if(!x.day||x.day.d!==d)x.day={d:d,rev:0,weak:0,got:0};return x.day}
function mockToday(){var d=tdy(),n=0;var s=St();Object.keys((s&&s.sets)||{}).forEach(function(id){(s.sets[id]||[]).forEach(function(r){if(r.d===d)n++})});((s&&s.mocks)||[]).forEach(function(r){if(r.d===d)n++});return n}
function plan(){var g=goal(),d=X().date;var per=1;if(d){var days=Math.round((new Date(d+'T00:00:00')-today())/86400000);var rem=remaining();if(days>0&&rem)per=Math.max(1,Math.min(3,Math.ceil(rem/days)))}var wl=wbList().length;return {mock:per,rev:Math.max(0,Math.min(15,wl+day().rev)),weak:10}}
/* จุดอ่อน */
function topicStats(){var A=(St()||{}).ans||{},T={};allQ().forEach(function(q){if(!q.t||!acc(q))return;var o=T[q.t]=T[q.t]||{t:q.t,n:0,a:0,ok:0,sj:sjOf(q)};o.n++;var r=A[q.id];if(r){o.a++;if(r.ok)o.ok++}});return Object.keys(T).map(function(k){var o=T[k];o.pc=o.a?Math.round(o.ok/o.a*100):null;o.name=tpName(k);return o}).filter(function(o){return o.name})}
function weakTopics(){return topicStats().filter(function(o){return o.a>=5}).sort(function(a,b){return a.pc-b.pc||b.a-a.a}).slice(0,3)}
function weakIds(n){var W=weakTopics();if(!W.length)return [];var A=(St()||{}).ans||{};var out=[];W.forEach(function(w,k){var pool=allQ().filter(function(q){return q.t===w.t&&acc(q)});var bad=shuf(pool.filter(function(q){return A[q.id]&&!A[q.id].ok})),fresh=shuf(pool.filter(function(q){return !A[q.id]})),rest=shuf(pool.filter(function(q){return A[q.id]&&A[q.id].ok}));var want=Math.ceil(n*[0.5,0.3,0.2][k]);out=out.concat(bad.concat(fresh,rest).slice(0,want))});
 var seen={};out=out.filter(function(q){if(seen[q.id])return false;seen[q.id]=1;return true}).slice(0,n);return shuf(out).map(function(q){return q.id})}
/* บันทึกข้อ */
function saved(){var x=X();if(!x.saved)x.saved={};return x.saved}
function keepFromRun(Q){if(!Q)return;var S2=saved(),d=tdy();(Q.flags||[]).forEach(function(id){S2[id]=S2[id]||{d:d};S2[id].f=1});Object.keys(Q.notes||{}).forEach(function(id){var t=(Q.notes[id]||'').trim();if(!t)return;S2[id]=S2[id]||{d:d};S2[id].n=t})}
/* สถิติ */
function tlog(){return (St()||{}).tlog||{}}
function dayCount(d){var L=tlog()[d];var n=0,ok=0;if(L)Object.keys(L).forEach(function(k){n+=L[k][0];ok+=L[k][1]});var g=((St()||{}).log||{})[d];if(g&&g.n>n){n=g.n;ok=g.ok}return {n:n,ok:ok}}
function lastDays(k){var out=[];for(var i=k-1;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');var c=dayCount(key);out.push({d:key,dt:d,n:c.n,ok:c.ok})}return out}
function acc7(){var L=lastDays(7),n=0,ok=0;L.forEach(function(x){n+=x.n;ok+=x.ok});return n?{pc:Math.round(ok/n*100),n:n}:null}

/* ---- การ์ดในหน้าฝึกสอบ ---- */
function missionCard(){var P=plan(),D=day(),mt=mockToday(),wl=wbList().length,W=weakTopics();
 var items=[
  {k:'mock',t:'สอบจับเวลา '+P.mock+' ชุด',s:mt>=P.mock?'ทำแล้ว '+mt+' ชุดวันนี้':'ทำแล้ว '+mt+'/'+P.mock+' ชุด'+(X().date?' ตามแผนก่อนสอบ':''),v:Math.min(mt,P.mock),m:P.mock,btn:'<button class="go" data-tx="h-mock">'+(mt>=P.mock?'ทำเพิ่ม':'เริ่ม')+'</button>'},
  {k:'rev',t:'ทบทวนข้อที่เคยผิด '+(P.rev||15)+' ข้อ',s:P.rev?'ตอบไปแล้ว '+Math.min(D.rev,P.rev)+'/'+P.rev+' ข้อ':'ยังไม่มีข้อที่เคยผิด ข้ามได้เลย',v:P.rev?Math.min(D.rev,P.rev):1,m:P.rev||1,btn:'<button class="go" data-tx="h-rev"'+(wl?'':' disabled')+'>'+(wl?'เริ่ม':'ไม่มี')+'</button>'},
  {k:'weak',t:'ฝึกหมวดที่อ่อน 10 ข้อ',s:W.length?'หมวด '+W[0].name+' ถูก '+W[0].pc+'% ตอบแล้ว '+Math.min(D.weak,10)+'/10':'ทำข้อสอบอย่างน้อยหมวดละ 5 ข้อ ระบบจะหาจุดอ่อนให้',v:W.length?Math.min(D.weak,10):0,m:10,btn:'<button class="go" data-tx="h-weak"'+(W.length?'':' disabled')+'>เริ่ม</button>'}];
 var doneN=items.filter(function(i){return i.v>=i.m}).length;var all=doneN===3;
 var C=2*Math.PI*19;
 return '<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.target+'</span><span class="tx-sp"><b>ภารกิจวันนี้</b><small>'+new Date().toLocaleDateString('th-TH',{weekday:'long',day:'numeric',month:'long'})+'</small></span><span class="tx-ring"><svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" fill="none" stroke="#FBE4E4" stroke-width="5"/><circle cx="23" cy="23" r="19" fill="none" stroke="#E31414" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(C*doneN/3).toFixed(1)+' '+C.toFixed(1)+'"/></svg><b>'+doneN+'/3</b></span></div>'
 +'<div class="tx-ms">'+items.map(function(i){var ok=i.v>=i.m;return '<div class="tx-m'+(ok?' done':'')+'"><span class="ck">'+IC3.chk+'</span><span class="tt"><b>'+i.t+'</b><small>'+esc(i.s)+'</small><span class="tx-mini"><i style="width:'+Math.round(i.v/i.m*100)+'%"></i></span></span>'+i.btn+'</div>'}).join('')+'</div>'
 +'<div class="tx-reward'+(D.got?' got':'')+'">'+(D.got?IC3.chk.replace('<svg','<svg width="18" height="18"')+' ทำภารกิจครบแล้ว รับ 30 เหรียญเรียบร้อย กลับมาใหม่พรุ่งนี้':'ทำครบ 3 ภารกิจ รับ 30 เหรียญ เหลืออีก '+(3-doneN)+' ภารกิจ')+'</div></section>'}
function quickCard(){var wl=wbList();var W=weakTopics();var sv=Object.keys(saved()).filter(function(id){var q=qBy(id);return q&&acc(q)}).length;var by={};wl.forEach(function(o){var k=srcK(o.q);by[k]=(by[k]||0)+1});
 return '<div class="tx-quick">'
 +'<button class="tx-q txhot" data-tx="h-rev"'+(wl.length?'':' disabled')+'><span class="ic">'+IC3.redo+'</span><span class="n">'+wl.length+'<small>ข้อ</small></span><b>คลังข้อที่เคยผิด</b><small>'+(wl.length?'รวมทุกคลัง ตอบถูก 2 ครั้งติดกันจึงออกจากคลัง':'ยังไม่มี ข้อที่ตอบผิดจะมารวมที่นี่')+'</small></button>'
 +'<button class="tx-q" data-tx="h-weak"'+(W.length?'':' disabled')+'><span class="ic">'+IC3.bolt+'</span><span class="n">'+(W.length?W[0].pc+'%':'')+'</span><b>ฝึกจุดอ่อน</b><small>'+(W.length?'หมวด '+esc(W[0].name)+(W[1]?' และ '+esc(W[1].name):''):'ทำข้อสอบเพิ่มเพื่อหาจุดอ่อน')+'</small></button>'
 +'<button class="tx-q" data-tx="h-build"><span class="ic">'+IC3.build+'</span><b>สร้างชุดฝึกเอง</b><small>เลือกวิชา หมวด จำนวนข้อ และโหมด</small></button>'
 +'<button class="tx-q" data-tx="h-saved"><span class="ic">'+IC3.book+'</span><span class="n">'+sv+'<small>ข้อ</small></span><b>ข้อที่บันทึกไว้</b><small>ข้อที่ปักธง จดโน้ต หรือกดบันทึก</small></button></div>'
 +(wl.length?'<div class="tx-chips" aria-label="ที่มาของข้อที่เคยผิด">'+[['topic','รายหมวด'],['mock','สนามสอบ'],['mcq','ข้อกา'],['real','ข้อสอบจริง']].filter(function(z){return by[z[0]]}).map(function(z){return '<button data-tx="h-rev" data-v="'+z[0]+'">'+z[1]+'<small>'+by[z[0]]+'</small></button>'}).join('')+'</div>':'')
 +'<button class="tx-srch" data-tx="h-search">'+IC3.srch+'<span>ค้นหาข้อสอบ เช่น ประกันสังคม นิวรณ์ 5</span></button>'}
function heatCard(){var L=lastDays(70);var first=L[0].dt.getDay();var pad='';for(var i=0;i<first;i++)pad+='<i class="f"></i>';var mx=Math.max.apply(null,L.map(function(x){return x.n}))||1;var act=L.filter(function(x){return x.n}).length;var st=0;for(var j=L.length-1;j>=0;j--){if(L[j].n)st++;else if(j<L.length-1)break}
 var lv=function(n){return !n?'':n<mx*.25?'l1':n<mx*.5?'l2':n<mx*.8?'l3':'l4'};
 return '<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.cal+'</span><span class="tx-sp"><b>ปฏิทินการฝึก</b><small>10 สัปดาห์ล่าสุด ฝึก '+act+' วัน'+(st?' ต่อเนื่อง '+st+' วัน':'')+'</small></span><button class="tx-link" data-tx="h-stats">สถิติ</button></div>'
 +'<div class="tx-heat">'+pad+L.map(function(x,k){return '<i class="'+lv(x.n)+(k===L.length-1?' t':'')+'" title="'+x.d+' '+x.n+' ข้อ"></i>'}).join('')+'</div>'
 +'<div class="tx-hleg"><span>ทำมากสุด '+mx+' ข้อต่อวัน</span><span>น้อย <i style="background:#F8ECEC"></i><i style="background:#FFD3D3"></i><i style="background:#FF9E9E"></i><i style="background:#F24A4A"></i><i style="background:#B80F0F"></i> มาก</span></div></section>'}
function enhancePractice(root){var ex=root.querySelector('section.ex');if(!ex||root.querySelector('.tx-hub'))return;
 // ป้ายและตัวเลข
 var hero=document.createElement('div');hero.className='tx-hero';hero.innerHTML=heroHTML(ex);ex.classList.add('tx-ex');ex.insertAdjacentElement('beforebegin',hero);
 var w=document.createElement('div');w.className='tx-hub';w.innerHTML=resumeCard(null)+missionCard()+quickCard()+heatCard();ex.insertAdjacentElement('afterend',w);
 checkReward()}
LEX.FULL_N=function(){return FULL_N};
function checkReward(){var D=day(),P=plan();if(D.got)return;var ok=mockToday()>=P.mock&&(P.rev?D.rev>=P.rev:true)&&weakTopics().length&&D.weak>=10;if(!ok)return;D.got=1;try{if(typeof window.earn==='function')window.earn(30,'txday','txday-'+D.d)}catch(e){}persist();toastT('ทำภารกิจวันนี้ครบแล้ว รับ 30 เหรียญ')}

/* ---- เริ่มชุดฝึก ---- */
function launch(mode,ids,label,task){if(!ids.length){toastT('ไม่มีข้อให้ฝึกในตอนนี้');return}closeFull();try{window.startQuiz(mode,ids,label)}catch(e){return}var Q=curQ()||G('Q');if(Q)Q.txTask=task||null}
function startRev(src){var L=wbList();if(src)L=L.filter(function(o){return srcK(o.q)===src});L.sort(function(a,b){return (a.w.s-b.w.s)||((a.w.d||'')<(b.w.d||'')?-1:1)});var ids=L.slice(0,20).map(function(o){return o.id});launch('topic',shuf(ids),'คลังข้อที่เคยผิด'+(src?' '+{topic:'รายหมวด',mock:'สนามสอบ',mcq:'ข้อกา',real:'ข้อสอบจริง'}[src]:''),'rev')}
function startWeak(n){var W=weakTopics();launch('topic',weakIds(n||10),'ฝึกจุดอ่อน '+(W[0]?W[0].name:''),'weak')}
function startMockNext(){var s=nextSet(null);if(!s){var L=mockSets().filter(function(x){return hist(x.id).length&&canDo(x)});L.sort(function(a,b){var A=hist(a.id),B=hist(b.id);return A[A.length-1].score-B[B.length-1].score});s=L[0]}if(s)window.startSet(s.id,'exam');else G('go')('mock')}
/* ---- หน้าต่างเต็มจอ ---- */
function full(title,body,id){closeFull();var f=document.createElement('div');f.className='tx-full';f.id='tx-full';f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.innerHTML='<div class="hd"><b>'+title+'</b><button class="x" data-tx="f-close" aria-label="ปิด">'+IC3.x+'</button></div><div class="bd" id="tx-fbd">'+body+'</div>';document.body.appendChild(f);document.body.style.overflow='hidden';return f}
function closeFull(){var f=document.getElementById('tx-full');if(f)f.remove();document.body.style.overflow=''}
function qCard(q,opt){opt=opt||{};var A=((St()||{}).ans||{})[q.id];var L=function(k){try{return G('optL')(q,k)}catch(e){return 'กขคงจ'[k]}};var cor=[].concat(q.a).map(function(k){return L(k)+' '+plain(q.c[k])}).join(' และ ');var txt=plain(q.q);if(opt.hl){var re=new RegExp('('+opt.hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');txt=esc(txt).replace(re,'<mark>$1</mark>')}else txt=esc(txt);
 var sv=saved()[q.id];
 return '<div class="tx-r"><span class="tx-rmt"><span>'+esc(srcOf(q))+'</span>'+(tpName(q.t)?'<span class="g">'+esc(tpName(q.t))+'</span>':'')+(A?'<span class="'+(A.ok?'ok':'')+'">'+(A.ok?'เคยตอบถูก':'เคยตอบผิด')+'</span>':'<span class="g">ยังไม่เคยทำ</span>')+(sv&&sv.f?'<span>ปักธงไว้</span>':'')+'</span><p>'+txt+'</p>'
 +(opt.ans?'<span class="ans">เฉลย <b>'+esc(cor)+'</b></span>':'')+(sv&&sv.n?'<span class="nt"><b>โน้ต</b> '+esc(sv.n)+'</span>':'')
 +'<span class="acts">'+(opt.rm?'<button class="tx-bm" aria-pressed="true" data-tx="f-unsave" data-v="'+esc(q.id)+'">'+IC3.book+'เอาออก</button>':'<button class="tx-bm" aria-pressed="'+(!!sv)+'" data-tx="f-save" data-v="'+esc(q.id)+'">'+IC3.book+(sv?'บันทึกแล้ว':'บันทึก')+'</button>')+'<button class="tx-link" data-tx="f-one" data-v="'+esc(q.id)+'">ทำข้อนี้</button></span></div>'}
function openSearch(qv){var f=full('ค้นหาข้อสอบ','<label class="sinp">'+IC3.srch+'<input id="tx-sq" type="text" enterkeyhint="search" placeholder="พิมพ์คำที่ต้องการ อย่างน้อย 2 ตัวอักษร" autocomplete="off" value="'+esc(qv||'')+'"></label><div class="tx-chips" id="tx-sf">'+(function(){var H={};try{idx().L.forEach(function(o){H[srcK(o.q)]=1})}catch(e){}window.__txSF='all';return [['all','ทุกคลัง'],['topic','รายหมวด'],['mock','สนามสอบ'],['mcq','ข้อกา'],['real','ข้อสอบจริง']].filter(function(z){return z[0]==='all'||H[z[0]]})})().map(function(z,i){return '<button data-tx="sf" data-v="'+z[0]+'" aria-pressed="'+(i===0)+'">'+z[1]+'</button>'}).join('')+'</div><div id="tx-sr" class="tx-res"><div class="tx-empty">ค้นได้จากโจทย์ ตัวเลือก และคำอธิบายเฉลย ในทุกคลังที่คุณเปิดใช้ได้</div></div>');window.__txSF='all';var i=f.querySelector('#tx-sq');i.focus();i.addEventListener('input',function(){clearTimeout(openSearch._t);openSearch._t=setTimeout(runSearch,180)});if(qv)runSearch()}
var sIdx=null;function idx(){var K=accKey();if(sIdx&&sIdx.n===allQ().length&&sIdx.k===K)return sIdx;var L=allQ().filter(acc).map(function(q){return {q:q,t:(plain(q.q)+' '+(q.c||[]).map(plain).join(' ')+' '+plain(q.e)).toLowerCase()}});sIdx={n:allQ().length,k:K,L:L};return sIdx}
function runSearch(){var i=document.getElementById('tx-sq'),out=document.getElementById('tx-sr');if(!i||!out)return;var v=i.value.trim().toLowerCase();if(v.length<2){out.innerHTML='<div class="tx-empty">ค้นได้จากโจทย์ ตัวเลือก และคำอธิบายเฉลย ในทุกคลังที่คุณเปิดใช้ได้</div>';return}
 var terms=v.split(/\s+/).filter(Boolean);var F=window.__txSF||'all';var R=idx().L.filter(function(o){return (F==='all'||srcK(o.q)===F)&&terms.every(function(t){return o.t.indexOf(t)>=0})});var inQ=R.filter(function(o){return plain(o.q.q).toLowerCase().indexOf(terms[0])>=0});R=inQ.concat(R.filter(function(o){return inQ.indexOf(o)<0}));
 window.__txSR=R.map(function(o){return o.q.id});
 out.innerHTML=R.length?'<div class="tx-flab"><span>พบ '+R.length+' ข้อ'+(R.length>40?' แสดง 40 ข้อแรก':'')+'</span><button class="tx-link" data-tx="f-all">ฝึกทุกข้อที่พบ</button></div>'+R.slice(0,40).map(function(o){return qCard(o.q,{hl:terms[0]})}).join(''):'<div class="tx-empty">ไม่พบข้อสอบที่มีคำว่า "'+esc(v)+'" ลองใช้คำที่สั้นลง หรือเปลี่ยนคลัง</div>'}
function openSaved(){var S2=saved();var L=Object.keys(S2).map(function(id){return {id:id,q:qBy(id),v:S2[id]}}).filter(function(o){return o.q&&acc(o.q)}).sort(function(a,b){return (b.v.d||'')<(a.v.d||'')?-1:1});
 full('ข้อที่บันทึกไว้',L.length?'<div class="tx-flab"><span>'+L.length+' ข้อ ข้อที่ปักธงหรือจดโน้ตระหว่างสอบจะมารวมที่นี่</span><button class="tx-link" data-tx="f-savedgo">ฝึกทั้งหมด</button></div><div class="tx-res">'+L.map(function(o){return qCard(o.q,{ans:true,rm:true})}).join('')+'</div>':'<div class="tx-empty">ยังไม่มีข้อที่บันทึกไว้<br>ระหว่างสอบ ข้อที่ปักธงหรือจดโน้ตไว้จะถูกเก็บมาที่นี่อัตโนมัติหลังส่งข้อสอบ<br>ระหว่างฝึกดูเฉลย กดปุ่ม "บันทึกข้อนี้" ได้</div>')}
function openStats(){var L=lastDays(14),mx=Math.max.apply(null,L.map(function(x){return x.n}))||1;var A=(St()||{}).ans||{};var bySj={};allQ().forEach(function(q){var r=A[q.id];if(!r)return;var k=sjOf(q);var o=bySj[k]=bySj[k]||{n:0,ok:0};o.n++;if(r.ok)o.ok++});
 var T7={};lastDays(7).forEach(function(x){var lg=tlog()[x.d];if(!lg)return;Object.keys(lg).forEach(function(t){var q0=null;var k='sw';try{k=(G('subjOf')(t)||['sw'])[0]}catch(e){}var o=T7[k]=T7[k]||{n:0,ok:0};o.n+=lg[t][0];o.ok+=lg[t][1]})});
 var a7=acc7();var tot=Object.keys(A).length,okT=Object.keys(A).filter(function(k){return A[k].ok}).length;
 var body='<div class="tx-two"><div class="tx-stat"><small>ความแม่นยำรวม</small><b>'+(tot?Math.round(okT/tot*100):0)+'<span>%</span></b><p>จาก '+tot+' ข้อที่เคยทำ</p></div><div class="tx-stat"><small>7 วันล่าสุด</small><b>'+(a7?a7.pc:0)+'<span>%</span></b><p>'+(a7?'จาก '+a7.n+' ครั้งที่ตอบ':'ยังไม่ได้ฝึกในสัปดาห์นี้')+'</p></div></div>'
 +'<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.chart+'</span><span class="tx-sp"><b>14 วันล่าสุด</b><small>จำนวนข้อที่ทำต่อวัน สีเข้มคือข้อที่ตอบถูก</small></span></div><div class="tx-bars14">'+L.map(function(x){return '<span><i style="height:'+Math.max(2,x.n/mx*100)+'%"><u style="height:'+(x.n?x.ok/x.n*100:0)+'%"></u></i><small>'+x.dt.getDate()+'</small></span>'}).join('')+'</div></section>'
 +'<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.bars+'</span><span class="tx-sp"><b>ความแม่นยำรายวิชา</b><small>แท่งคือค่ารวม ตัวเลขด้านขวาคือ 7 วันล่าสุด</small></span></div><div class="tx-subj">'+subjL().map(function(z){var o=bySj[z[0]];var s7=T7[z[0]];if(!o)return '<div class="tx-sj none"><span>'+z[1]+'<small>ยังไม่ได้ทำ</small></span><span class="tx-track"></span><b>ยังไม่มี</b></div>';var pc=Math.round(o.ok/o.n*100);return '<div class="tx-sj"><span>'+z[1]+'<small>ทำ '+o.n+' ข้อ รวม '+pc+'%</small></span><span class="tx-track"><i style="width:'+pc+'%"></i></span><b>'+(s7&&s7.n?Math.round(s7.ok/s7.n*100)+'%':'—')+'</b></div>'}).join('')+'</div></section>'
 +(function(){var T=topicStats().filter(function(o){return o.a>=5}).sort(function(a,b){return a.pc-b.pc}).slice(0,6);return T.length?'<section class="tx-card"><div class="tx-hd"><span class="tx-ic">'+IC.target+'</span><span class="tx-sp"><b>หมวดที่ควรเก็บเพิ่ม</b><small>หมวดที่ตอบถูกน้อยที่สุด นับเฉพาะหมวดที่ทำอย่างน้อย 5 ข้อ</small></span></div><div class="tx-subj">'+T.map(function(o){return '<div class="tx-sj"><span>'+esc(o.name)+'<small>ทำ '+o.a+'/'+o.n+' ข้อ</small></span><span class="tx-track"><i style="width:'+o.pc+'%"></i></span><b>'+o.pc+'%</b></div>'}).join('')+'</div><div class="tx-btns"><button class="p" data-tx="h-weak"><b>ฝึกจุดอ่อน 10 ข้อ</b></button><button class="g" data-tx="h-weak" data-v="20"><b>20 ข้อ</b></button></div></section>':''})();
 full('สถิติการฝึก',body)}
var B={sj:'all',tp:{},n:20,src:'all',mode:'learn'};
function poolB(){var A=(St()||{}).ans||{};var tps=Object.keys(B.tp).filter(function(k){return B.tp[k]});return allQ().filter(function(q){if(!acc(q)||!q.t)return false;if(B.sj!=='all'&&sjOf(q)!==B.sj)return false;if(tps.length&&tps.indexOf(q.t)<0)return false;if(B.src==='new'&&A[q.id])return false;if(B.src==='bad'&&!(A[q.id]&&!A[q.id].ok))return false;return true})}
function openBuild(){var SJ=[['all','ทุกวิชา']].concat(subjL());var A=(St()||{}).ans||{};var tps={};allQ().forEach(function(q){if(!acc(q)||!q.t)return;if(B.sj!=='all'&&sjOf(q)!==B.sj)return;var o=tps[q.t]=tps[q.t]||{n:0,a:0};o.n++;if(A[q.id])o.a++});var TL=Object.keys(tps).map(function(k){return {k:k,name:tpName(k),n:tps[k].n,a:tps[k].a}}).filter(function(o){return o.name}).sort(function(a,b){return a.name<b.name?-1:1});
 var P=poolB().length;var n=Math.min(B.n,P);
 var body='<div class="tx-sec"><b>วิชา</b><div class="tx-chips">'+SJ.map(function(z){return '<button data-tx="b-sj" data-v="'+z[0]+'" aria-pressed="'+(B.sj===z[0])+'">'+z[1]+'</button>'}).join('')+'</div></div>'
 +'<div class="tx-sec"><b>หมวด</b><small>ไม่เลือกเลยหมายถึงทุกหมวด</small><div class="tx-tp">'+TL.map(function(o){return '<label><input type="checkbox" data-tp="'+esc(o.k)+'"'+(B.tp[o.k]?' checked':'')+'>'+esc(o.name)+'<small>ทำแล้ว '+o.a+'/'+o.n+'</small></label>'}).join('')+'</div></div>'
 +'<div class="tx-sec"><b>เลือกข้อจาก</b><div class="tx-chips">'+[['all','ทุกข้อ'],['new','ยังไม่เคยทำ'],['bad','เคยตอบผิด']].map(function(z){return '<button data-tx="b-src" data-v="'+z[0]+'" aria-pressed="'+(B.src===z[0])+'">'+z[1]+'</button>'}).join('')+'</div></div>'
 +'<div class="tx-sec"><b>จำนวนข้อ</b><div class="tx-chips">'+[10,20,30,50].map(function(v){return '<button data-tx="b-n" data-v="'+v+'" aria-pressed="'+(B.n===v)+'">'+v+' ข้อ</button>'}).join('')+'</div></div>'
 +'<div class="tx-sec"><b>โหมด</b><div class="tx-chips"><button data-tx="b-mode" data-v="learn" aria-pressed="'+(B.mode==='learn')+'">ดูเฉลยทีละข้อ</button><button data-tx="b-mode" data-v="mock" aria-pressed="'+(B.mode==='mock')+'">จับเวลา ข้อละ 1 นาที</button></div></div>'
 +'<div class="tx-sum"><span>มีข้อให้เลือก <b>'+P+'</b> ข้อ<br><small style="color:var(--muted);font-weight:700">จะสุ่มมา '+n+' ข้อ'+(B.mode==='mock'?' เวลา '+n+' นาที':'')+'</small></span><button data-tx="b-go"'+(n?'':' disabled')+'>เริ่มฝึก</button></div>';
 var f=document.getElementById('tx-full');if(f&&f.dataset.k==='build'){var bd=document.getElementById('tx-fbd'),y=f.scrollTop;bd.innerHTML=body;f.scrollTop=y}else{f=full('สร้างชุดฝึกเอง',body);f.dataset.k='build'}}
document.addEventListener('change',function(e){var t=e.target;if(t&&t.dataset&&t.dataset.tp!=null){B.tp[t.dataset.tp]=t.checked;openBuild()}});
function ext3(a,v,t){
 if(a==='h-mock'){startMockNext();return true}
 if(a==='h-rev'){startRev(v||null);return true}
 if(a==='h-weak'){startWeak(+v||10);return true}
 if(a==='h-build'){openBuild();return true}
 if(a==='h-saved'){openSaved();return true}
 if(a==='h-search'){openSearch();return true}
 if(a==='h-stats'){openStats();return true}
 if(a==='h-dg'){var x=X();x.dg=+v||40;persist();G('render')();toastT('ตั้งเป้าวันละ '+x.dg+' ข้อแล้ว');return true}
 if(a==='h-sj'){B.sj=v||'all';B.tp={};B.src='all';openBuild();return true}
 if(a==='f-close'){closeFull();G('render')();return true}
 if(a==='sf'){window.__txSF=v;[].forEach.call(document.querySelectorAll('#tx-sf button'),function(b){b.setAttribute('aria-pressed',b.dataset.v===v)});runSearch();return true}
 if(a==='f-all'){launch('topic',(window.__txSR||[]).slice(0,50),'ข้อที่ค้นพบ','');return true}
 if(a==='f-one'){launch('topic',[v],srcOf(qBy(v)),'');return true}
 if(a==='f-save'||a==='f-unsave'||a==='q-save'){var S2=saved();if(S2[v]&&a!=='f-save'||S2[v]&&a==='f-save'){delete S2[v];toastT('เอาออกจากข้อที่บันทึกไว้แล้ว')}else{S2[v]={d:tdy(),b:1};toastT('บันทึกข้อนี้แล้ว ดูได้ที่หน้าฝึกสอบ')}persist();if(a==='q-save'){G('render')()}else if(a==='f-unsave'){openSaved()}else{t.setAttribute('aria-pressed',!!S2[v]);t.innerHTML=IC3.book+(S2[v]?'บันทึกแล้ว':'บันทึก')}return true}
 if(a==='f-savedgo'){launch('topic',shuf(Object.keys(saved()).filter(function(id){var q=qBy(id);return q&&acc(q)})).slice(0,50),'ข้อที่บันทึกไว้','');return true}
 if(a==='b-sj'){B.sj=v;B.tp={};openBuild();return true}
 if(a==='b-src'){B.src=v;openBuild();return true}
 if(a==='b-n'){B.n=+v;openBuild();return true}
 if(a==='b-mode'){B.mode=v;openBuild();return true}
 if(a==='b-go'){var L=shuf(poolB().map(function(q){return q.id})).slice(0,B.n);var nm=B.sj==='all'?'ทุกวิชา':subjName(B.sj);launch(B.mode==='mock'?'mock':'topic',L,'ชุดฝึกของฉัน '+nm+' '+L.length+' ข้อ','');return true}
 return false}
/* ปุ่มบันทึกข้อในโหมดดูเฉลย */
function enhanceLearn(root){var Q=G('Q');if(!Q||Q.mode==='mock'||root.querySelector('[data-tx="q-save"]'))return;var id=Q.ids[Q.i];var ey=root.querySelector('section.panel > .eyebrow');if(!ey)return;var sv=!!saved()[id];var h=document.createElement('div');h.className='tx-qflag';ey.parentNode.insertBefore(h,ey);h.appendChild(ey);h.insertAdjacentHTML('beforeend','<button class="tx-bm" data-tx="q-save" data-v="'+esc(id)+'" aria-pressed="'+sv+'">'+IC3.book+(sv?'บันทึกแล้ว':'บันทึกข้อนี้')+'</button>')}
/* นับภารกิจและคลังข้อผิดจากทุกคำตอบ */
function onAnswer(id,ok){var s=St();if(!s)return;var W=wb();var d=tdy();if(!ok){W[id]={s:0,d:d}}else if(W[id]){W[id].s=(W[id].s||0)+1;W[id].d=d;if(W[id].s>=2)delete W[id]}
 var Q=G('Q');if(Q&&Q.txTask){var D=day();if(Q.txTask==='rev')D.rev++;else if(Q.txTask==='weak')D.weak++}}

var CSS5=`
.ex-box.tx-exb{align-items:stretch}
.ex-box.tx-exb>div{position:relative;gap:2px;padding:9px 10px 10px;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease;background:#FFFCFB linear-gradient(135deg,transparent 0 calc(100% - 14px),#F6D3D0 calc(100% - 14px) calc(100% - 13px),#FFE9E7 calc(100% - 13px))}
.ex-box.tx-exb>div:active{transform:scale(.97)}
.ex-box.tx-exb>div::after{content:"";position:absolute;right:-1.5px;bottom:-1.5px;width:14px;height:14px;border-radius:0 0 12px 0;background:linear-gradient(135deg,#F9DAD7 0 50%,transparent 50%)}
.ex-box.tx-exb>div>small{display:flex;align-items:center;gap:5px;font-weight:700;color:#7A6064}
.tx-dot{width:9px;height:9px;border-radius:50%;border:1.5px solid #E31414;display:inline-block;flex:none;background:radial-gradient(circle,#E31414 0 2px,transparent 2.5px)}
.tx-xd{display:flex;flex-direction:column;gap:4px;margin-top:auto;padding-top:6px;border-top:1.5px dotted #EBC4BF}
.tx-xt{height:5px;border-radius:99px;background:#F7E1DF;overflow:hidden}
.tx-xt i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#FF7A7A,#E31414)}
.tx-xr{display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;font-size:.58rem;font-weight:800;color:#7A6064;line-height:1.3}
.tx-xp{color:#E31414}
.tx-xb{display:grid;grid-template-columns:repeat(10,1fr);gap:2px}
.tx-xb i{aspect-ratio:1;border-radius:50%;border:1.2px solid #EBC4BF;background:#fff}
.tx-xb i.on{background:#E31414;border-color:#E31414}
.tx-xs{color:#E31414;border:1.4px solid #E31414;border-radius:5px;padding:0 4px;transform:rotate(-4deg);background:#fff;white-space:nowrap}
.tx-xl>span{display:flex;justify-content:space-between;gap:4px;font-size:.58rem;font-weight:700;color:#7A6064;line-height:1.35}
.tx-xl>span b{font-family:var(--f-display);font-size:.72rem!important;color:#2B1A1F!important;line-height:1.35!important}
`;
/* ---------- หัวหน้าฝึกสอบ: สมุดกระดาษคำตอบ บัตรเข้าสอบ แฟ้มข้อสอบจริง ---------- */
var CSS6=`
.tx-hero{display:flex;flex-direction:column;gap:16px}
.tx-ex.ex{display:none!important}
/* สมุดกระดาษคำตอบ */
.tx-ab{position:relative;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 18px 34px -22px rgba(150,40,40,.55),0 0 0 1.5px #F1DAD6}
.tx-ab-band{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 16px 10px;color:#fff;background:linear-gradient(155deg,#FF7A7A 0%,#F24A4A 50%,#E31414 100%);font-size:.66rem;font-weight:800;letter-spacing:.14em}
.tx-ab-band span:last-child{letter-spacing:.04em;font-weight:700;opacity:.95}
.tx-ab-tm{height:9px;margin:0 14px;background:repeating-linear-gradient(90deg,#E31414 0 10px,transparent 10px 22px);opacity:.8;-webkit-mask:linear-gradient(180deg,#000 0 5px,transparent 5px);mask:linear-gradient(180deg,#000 0 5px,transparent 5px)}
.tx-ab-in{position:relative;padding:6px 22px 16px 24px;display:flex;flex-direction:column;gap:14px;background:repeating-linear-gradient(180deg,transparent 0 27px,#F6ECE9 27px 28px)}
.tx-ab-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding-top:6px}
.tx-ab-hd small{display:block;font-size:.74rem;font-weight:800;color:#E31414}
.tx-ab-hd h1{margin:0;font-family:var(--f-display);font-size:2.45rem;line-height:1;color:#2B1A1F;letter-spacing:-.01em}
.tx-ab-hd p{margin:6px 0 0;font-size:.8rem;color:#6E5458;font-weight:600;line-height:1.5}
.tx-ab-ty{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;border:1.5px solid #EBC4BF;border-radius:12px;padding:6px 8px;background:#fff}
.tx-ab-ty small{font-size:.54rem!important;color:#7A6064!important;letter-spacing:.08em}
.tx-ab-ty span{display:flex;gap:4px}
.tx-ab-ty i{width:22px;height:22px;border-radius:50%;border:1.5px solid #E9B9B4;display:grid;place-items:center;font-style:normal;font-size:.62rem;font-weight:800;color:#B07C80}
.tx-ab-ty i.on{background:radial-gradient(circle at 40% 35%,#FF7A7A,#E31414);border-color:#E31414;color:#fff;box-shadow:0 4px 8px -3px rgba(227,20,20,.7)}
.tx-ab-id{display:grid;grid-template-columns:1.25fr 1fr;border:1.5px solid #E9C4C0;border-radius:12px;overflow:hidden;background:#fff}
.tx-ab-id>div{padding:7px 10px;display:flex;flex-direction:column;gap:4px;min-width:0}
.tx-ab-id>div+div{border-left:1.5px solid #E9C4C0}
.tx-ab-id>div.w{grid-column:1/-1;border-left:0;border-top:1.5px solid #E9C4C0;flex-direction:row;align-items:center;justify-content:space-between}
.tx-ab-id small{font-size:.56rem;font-weight:800;color:#7A6064;letter-spacing:.04em}
.tx-ab-id b{font-family:var(--f-display);font-size:.98rem;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-dg{display:flex;gap:2px}
.tx-dg i{width:15px;height:20px;border:1.3px solid #E3B7B2;border-radius:3px;display:grid;place-items:center;font-style:normal;font-family:var(--f-mono);font-size:.7rem;font-weight:800;color:#2B1A1F;background:#FFFCFB}
.tx-dg em{font-style:normal;color:#C9A5A5;font-weight:800;padding:0 1px;align-self:center}
.tx-ab-sec{display:flex;align-items:center;gap:8px;font-size:.66rem;font-weight:800;letter-spacing:.06em;color:#2B1A1F}
.tx-ab-sec::after{content:"";flex:1;border-top:1.5px dashed #EBC4BF}
.tx-sc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tx-sc>button{position:relative;display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;cursor:pointer;padding:0;border:1.5px solid #E9C4C0;border-radius:14px;background:#fff;overflow:hidden;transition:transform .15s ease,box-shadow .15s ease}
.tx-sc>button:active{transform:scale(.97)}
.tx-sc .h{display:flex;justify-content:space-between;align-items:center;gap:4px;padding:5px 8px;background:#FFF1F0;border-bottom:1.5px solid #E9C4C0;font-size:.6rem;font-weight:800;color:#7A6064}
.tx-sc .h em{font-style:normal;font-family:var(--f-mono);color:#E31414;font-size:.58rem}
.tx-sc .v{padding:9px 8px 4px;display:flex;align-items:flex-end;gap:3px}
.tx-sc .v .tx-dg i{width:auto;min-width:19px;height:30px;padding:0 1px;font-family:var(--f-display);font-size:1.25rem;color:#E31414;border-color:#EBC4BF;background:#fff;box-shadow:inset 0 -3px 0 #FDECEA}
.tx-sc .v small{font-size:.7rem;font-weight:800;color:#E31414;padding-bottom:3px}
.tx-sc .f{margin-top:auto;padding:6px 8px 14px;display:flex;flex-direction:column;gap:4px}
.tx-sc::after{content:none}
.tx-sc>button::after{content:"";position:absolute;right:0;bottom:0;width:13px;height:13px;background:linear-gradient(135deg,#F7D2CE 0 50%,#FBF6F5 50%);box-shadow:-1px -1px 0 #EBC4BF}
.tx-ab-ft{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding-top:4px}
.tx-bcd{display:flex;flex-direction:column;gap:3px}
.tx-bcd i{display:block;width:118px;height:26px;background:repeating-linear-gradient(90deg,#C8102E 0 2px,transparent 2px 3.5px,#C8102E 3.5px 4.5px,transparent 4.5px 6.5px,#C8102E 6.5px 9.5px,transparent 9.5px 10.5px,#C8102E 10.5px 11.3px,transparent 11.3px 13px);opacity:.9}
.tx-bcd small{font-family:var(--f-mono);font-size:.56rem;font-weight:700;color:#7A6064;letter-spacing:.18em}
.tx-sig{display:flex;flex-direction:column;align-items:center;gap:2px;position:relative}
.tx-sig b{font-family:var(--f-display);font-size:1rem;color:#E31414;transform:rotate(-4deg)}
.tx-sig span{width:110px;border-top:1.5px dotted #B08B8F}
.tx-sig small{font-size:.54rem;font-weight:800;color:#7A6064}
.tx-ab-stamp{position:absolute;right:140px;bottom:4px;width:84px;height:84px;transform:rotate(-13deg);pointer-events:none;mix-blend-mode:multiply;opacity:.95}
.tx-ab-stamp svg{display:block;width:100%;height:100%;overflow:visible}
.tx-ab-band .dm{display:inline-block;width:5px;height:5px;margin:0 9px 2px;background:#fff;transform:rotate(45deg);opacity:.85}
.tx-ab-in::before{content:"";position:absolute;left:12px;top:0;bottom:0;width:4px;border-left:1.2px solid #F6B3AE;border-right:1.2px solid #F6B3AE;pointer-events:none}
.tx-ab-in::after{content:"";position:absolute;right:7px;top:24px;bottom:24px;width:7px;background:repeating-linear-gradient(180deg,#E31414 0 4px,transparent 4px 22px);opacity:.75;pointer-events:none}
.tx-ab-rg{position:absolute;width:9px;height:9px;background:#E31414;pointer-events:none}
.tx-ab-sec em{font-style:normal;flex:none;background:#E31414;color:#fff;border-radius:5px;padding:2px 7px;font-size:.56rem;letter-spacing:.08em}
.tx-ab-sec small{order:3;flex:none;font-size:.54rem;color:#B07C80;letter-spacing:.02em}
.tx-ab-ty{padding:6px 7px 5px!important}
.tx-ab-ty>small{font-size:.5rem!important;white-space:nowrap}
.tx-ab-ty span{gap:3px!important}
.tx-ab-ty button{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;padding:0;font:inherit;cursor:pointer}
.tx-ab-ty button i{width:23px;height:23px;border-radius:50%;border:1.5px solid #E9B9B4;display:grid;place-items:center;font-style:normal;font-size:.62rem;font-weight:800;color:#B07C80;transition:transform .15s}
.tx-ab-ty button small{font-family:var(--f-mono);font-size:.46rem;font-weight:800;color:#B07C80}
.tx-ab-ty button[aria-pressed="true"] i{background:radial-gradient(circle at 40% 35%,#FF7A7A,#E31414);border-color:#E31414;color:#fff;box-shadow:0 4px 8px -3px rgba(227,20,20,.7)}
.tx-ab-ty button[aria-pressed="true"] small{color:#E31414}
.tx-ab-ty button:active i{transform:scale(.88)}
.tx-ab-id .nm{gap:3px!important}
.tx-ab-id .kv{display:flex;align-items:baseline;gap:6px;font-size:.62rem}
.tx-ab-id .kv small,.tx-ab-id .tx-sgn small{flex:none;font-size:.5rem!important}
.tx-ab-id .kv em{font-style:normal;font-weight:800;color:#2B1A1F;font-family:var(--f-mono);font-size:.62rem;letter-spacing:.06em;border-bottom:1px dotted #D9AFAB;flex:1}
.tx-ab-id .tx-sgn{display:flex;flex-direction:column;gap:0;margin-top:auto;border-bottom:1.2px solid #D9AFAB;padding-bottom:2px}
.tx-ab-id .tx-sgn em{font-style:normal;font-family:var(--f-display);font-size:1.05rem;color:#C8102E;transform:rotate(-5deg);transform-origin:left;display:block;padding-left:6px;line-height:1.3}
.tx-om{display:flex;gap:2px;margin-top:3px}
.tx-om>span{width:15px;display:flex;flex-direction:column;align-items:center;gap:2px}
.tx-om i{width:11px;height:11px;border-radius:50%;border:1px solid #EBC4BF;display:grid;place-items:center;font-style:normal;font-family:var(--f-mono);font-size:.36rem;font-weight:800;color:#C9A5A5;line-height:1}
.tx-om i.on{background:#E31414;border-color:#E31414;color:#fff}
.tx-om2{display:flex;flex-direction:column;border:1.5px solid #E9C4C0;border-radius:12px;overflow:hidden;background:#fff}
.tx-om2 button{display:grid;grid-template-columns:22px 82px 1fr 34px;align-items:center;gap:6px;padding:7px 9px;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}
.tx-om2 button+button{border-top:1px dashed #EBC4BF}
.tx-om2 button:nth-child(even){background:#FFF8F7}
.tx-om2 button:active{background:#FFECEA}
.tx-om2 em{font-style:normal;font-family:var(--f-mono);font-size:.6rem;font-weight:800;color:#E31414}
.tx-om2 .n{font-size:.7rem;font-weight:800;line-height:1.15;color:#2B1A1F;min-width:0}
.tx-om2 .n small{display:block;font-size:.5rem;font-weight:700;color:#9A7E82}
.tx-om2 .b{display:flex;justify-content:space-between;gap:2px}
.tx-om2 .b i{width:13px;height:13px;border-radius:50%;border:1.2px solid #EBC4BF;display:grid;place-items:center;font-style:normal;font-family:var(--f-mono);font-size:.38rem;font-weight:800;color:#CDAAA6}
.tx-om2 .b i.on{background:radial-gradient(circle at 40% 35%,#FF7A7A,#E31414);border-color:#E31414;color:#fff}
.tx-om2 b{font-family:var(--f-mono);font-size:.66rem;color:#E31414;text-align:right}
.tx-xp b.ok{color:#fff;background:#E31414;border-radius:5px;padding:1px 6px;font-weight:800}
.tx-a4{container-type:inline-size}
.tx-a4{aspect-ratio:1.414/1;display:flex;flex-direction:column;font-size:2.6cqw}
@supports not (font-size:1cqw){.tx-a4{font-size:9px}}
.tx-a4 .tx-ab-band{font-size:.9em;padding:.55em 1.3em .5em;letter-spacing:.12em}
.tx-a4 .tx-ab-band .dm{width:.5em;height:.5em;margin:0 .8em .15em}
.tx-a4 .tx-ab-tm{height:.6em;margin:0 1.2em;-webkit-mask:linear-gradient(180deg,#000 0 .35em,transparent .35em);mask:linear-gradient(180deg,#000 0 .35em,transparent .35em);background:repeating-linear-gradient(90deg,#E31414 0 1em,transparent 1em 2.2em)}
.tx4-in{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:41% 1fr;column-gap:1.3em;padding:.5em 1.9em .6em 2.2em;background:repeating-linear-gradient(180deg,transparent 0 2.2em,#F7EEEC 2.2em calc(2.2em + 1px))}
.tx4-in::before{content:"";position:absolute;left:1.15em;top:0;bottom:0;width:.4em;border-left:1px solid #F6B3AE;border-right:1px solid #F6B3AE;pointer-events:none}
.tx4-in::after{content:"";position:absolute;right:.65em;top:2em;bottom:2em;width:.6em;background:repeating-linear-gradient(180deg,#E31414 0 .35em,transparent .35em 1.9em);opacity:.75;pointer-events:none}
.tx-a4 .tx-ab-rg{width:.65em;height:.65em}
.tx4-l,.tx4-r{display:flex;flex-direction:column;gap:.38em;min-width:0;min-height:0}
.tx4-hd small{display:block;font-size:.8em;font-weight:800;color:#E31414;line-height:1.2}
.tx4-hd h1{margin:0;font-family:var(--f-display);font-size:1.95em;line-height:1;color:#2B1A1F}
.tx4-id{flex:1;display:flex;flex-direction:column;border:1px solid #E9C4C0;border-radius:.8em;background:#fff;overflow:hidden;min-height:0}
.tx4-id .tx4-rw{display:flex;align-items:center;gap:.5em;padding:.35em .6em;min-width:0}
.tx4-id .tx4-rw+.tx4-rw{border-top:1px solid #E9C4C0}
.tx4-id small{flex:none;font-size:.7em;font-weight:800;color:#7A6064}
.tx4-id b{font-family:var(--f-display);font-size:1.05em;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx4-id .tx4-st{flex:1;flex-direction:column;align-items:flex-start;gap:.25em}
.tx-a4 .tx-dg{gap:.15em}
.tx-a4 .tx-dg i{width:1.35em;height:1.6em;font-size:.85em;border-width:1px;border-radius:.25em}
.tx-a4 .tx-dg em{font-size:.8em}
.tx4-id .tx4-dt{justify-content:space-between}
.tx4-id .tx4-dt .tx-dg i{width:1.2em;height:1.5em;font-size:.78em}
.tx-a4 .tx-om{gap:.15em;margin-top:.1em}
.tx-a4 .tx-om>span{width:1.15em;gap:.1em}
.tx-a4 .tx-om i{width:1.85em;height:1.85em;font-size:.42em;border-width:1px}
.tx-a4 .tx-ab-sec{font-size:.72em;gap:.6em}
.tx-a4 .tx-ab-sec em{font-size:.9em;padding:.15em .6em;border-radius:.4em}
.tx4-sc{display:grid;grid-template-columns:repeat(3,1fr);gap:.45em}
.tx4-sc button{position:relative;display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;cursor:pointer;padding:0;border:1px solid #E9C4C0;border-radius:.7em;background:#fff;overflow:hidden;min-width:0}
.tx4-sc button:active{transform:scale(.97)}
.tx4-sc .h{display:flex;justify-content:space-between;padding:.25em .5em;background:#FFF1F0;border-bottom:1px solid #E9C4C0;font-size:.68em;font-weight:800;color:#7A6064;white-space:nowrap}
.tx4-sc .h em{font-style:normal;font-family:var(--f-mono);color:#E31414}
.tx4-sc .v{display:flex;align-items:flex-end;gap:.1em;padding:.35em .4em .15em}
.tx4-sc .v .tx-dg{gap:.08em}
.tx4-sc .v .tx-dg i{width:auto;min-width:.95em;height:1.45em;padding:0 .05em;font-family:var(--f-display);font-size:.95em;color:#E31414;border-color:#EBC4BF;background:#fff}
.tx4-sc .v small{font-size:.7em;font-weight:800;color:#E31414}
.tx4-sc .m{padding:0 .6em .4em;font-size:.62em;font-weight:700;color:#7A6064;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx4-sc button::after{content:"";position:absolute;right:0;bottom:0;width:.8em;height:.8em;background:linear-gradient(135deg,#F7D2CE 0 50%,#FBF6F5 50%)}
.tx4-g{display:flex;align-items:center;justify-content:space-between;gap:.5em;border:1px solid #E9C4C0;border-radius:.7em;background:#fff;padding:.2em .6em}
.tx4-g .tx4-gt{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1 1 auto;overflow:hidden}.tx4-g .tx4-gt small em{font-style:normal;margin-left:.4em;color:#E31414}
.tx4-g .tx4-gt small{font-size:.62em;font-weight:800;color:#7A6064}
.tx4-g .tx4-gt b{font-size:.8em;font-weight:800;color:#E31414;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.tx4-g .tx4-gt b.ok{color:#fff;background:#E31414;border-radius:.4em;padding:0 .4em}
.tx4-g .tx4-gb{display:flex;gap:.4em;flex:none}
.tx4-g button{display:flex;align-items:center;gap:.2em;border:0;background:none;padding:0;font:inherit;cursor:pointer}
.tx4-g button i{width:1.55em;height:1.55em;border-radius:50%;border:1px solid #E9B9B4;display:grid;place-items:center;font-style:normal;font-size:.75em;font-weight:800;color:#B07C80}
.tx4-g button small{font-family:var(--f-mono);font-size:.55em;font-weight:800;color:#B07C80}
.tx4-g button[aria-pressed="true"] i{background:radial-gradient(circle at 40% 35%,#FF7A7A,#E31414);border-color:#E31414;color:#fff}
.tx4-g button[aria-pressed="true"] small{color:#E31414}
.tx-a4 .tx-om2{border-width:1px;border-radius:.7em}
.tx-a4 .tx-om2 button{grid-template-columns:1.2em 5em minmax(0,1fr) 2.1em;gap:.3em;padding:.1em .5em;min-height:0;line-height:1.15}
.tx-a4 .tx-om2 em{font-size:.6em}
.tx-a4 .tx-om2 .n{font-size:.68em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-a4 .tx-om2 .n small{display:none}
.tx-a4 .tx-om2 .b{gap:.06em;min-width:0}
.tx-a4 .tx-om2 .b i{flex:none;width:1.75em;height:1.75em;font-size:.4em;border-width:1px}
.tx-a4 .tx-om2 b{font-size:.66em}
.tx4-ft{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:.6em}
.tx-a4 .tx-bcd{gap:.15em}
.tx-a4 .tx-bcd i{width:7em;height:1.5em}
.tx-a4 .tx-bcd small{font-size:.55em}
.tx-a4 .tx-sig b{font-size:.95em}
.tx-a4 .tx-sig span{width:6.5em}
.tx-a4 .tx-sig small{font-size:.55em}
.tx-a4 .tx-ab-stamp{width:6.2em;height:6.2em;right:auto;bottom:auto;left:calc(41% - 4.6em);top:11.5em}
/* บัตรเข้าสอบ */
.tx-ac{position:relative;display:grid;grid-template-columns:1fr 80px;width:100%;text-align:left;font:inherit;border:0;padding:0;cursor:pointer;color:#fff;border-radius:22px;background:linear-gradient(140deg,#FF7A7A 0%,#F24A4A 52%,#E31414 100%);box-shadow:0 18px 32px -18px rgba(227,20,20,.75),inset 0 1.5px 0 rgba(255,255,255,.45),inset 0 -1.5px 0 rgba(140,10,10,.2);overflow:hidden}
.tx-ac::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:1;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.16) 42%,transparent 54%),radial-gradient(circle at 15% 120%,rgba(255,255,255,.2),transparent 40%)}
.tx-ac-gl{display:none}
.tx-ac-ro{display:none}
.tx-ac-m{position:relative;z-index:2;padding:10px 14px 0 16px;display:grid;grid-template-columns:66px 1fr;gap:8px 12px;align-items:start}
.tx-ac-hd{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:7px;border-bottom:1px solid rgba(255,255,255,.35)}
.tx-ac-hd span{font-family:var(--f-mono);font-size:.5rem;font-weight:800;letter-spacing:.16em;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-ac-holo{flex:none;width:26px;height:26px;border-radius:50%;background:conic-gradient(from 30deg,#FFE3E0,#FFFFFF,#FFC2BE,#FFF4F2,#FF9F9A,#FFE9E6,#FFFFFF,#FFD0CC,#FFE3E0);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.9),0 2px 6px -2px rgba(120,10,10,.5);position:relative;opacity:.92}
.tx-ac-holo::after{content:"";position:absolute;inset:5px;border-radius:50%;border:1px solid rgba(227,20,20,.35);background:repeating-radial-gradient(circle,rgba(227,20,20,.18) 0 1px,transparent 1px 3px)}
.tx-ac-ph{position:relative;width:66px;height:84px;border-radius:6px;background:linear-gradient(180deg,#FFF6F5,#FFE4E1);box-shadow:0 4px 10px -4px rgba(120,10,10,.55);display:grid;place-items:end center;color:#F4A6A1;margin-top:2px}
.tx-ac-ph svg{width:52px;height:60px}
.tx-ac-ph i{position:absolute;width:12px;height:12px;background:rgba(255,255,255,.95);box-shadow:0 1px 2px rgba(120,10,10,.35)}
.tx-ac-ph i:nth-child(1){left:-3px;top:-3px;clip-path:polygon(0 0,100% 0,0 100%)}
.tx-ac-ph i:nth-child(2){right:-3px;top:-3px;clip-path:polygon(0 0,100% 0,100% 100%)}
.tx-ac-ph i:nth-child(3){left:-3px;bottom:-3px;clip-path:polygon(0 0,0 100%,100% 100%)}
.tx-ac-ph i:nth-child(4){right:-3px;bottom:-3px;clip-path:polygon(100% 0,0 100%,100% 100%)}
.tx-ac-seal{position:absolute;left:-16px;bottom:-16px;width:50px;height:50px;transform:rotate(-16deg);pointer-events:none;mix-blend-mode:multiply;opacity:.95}
.tx-ac-seal svg{display:block;width:100%;height:100%;overflow:visible}
.tx-ac-t{display:flex;flex-direction:column;gap:2px;min-width:0;padding-top:2px}
.tx-ac-t small{font-size:.56rem;font-weight:800;letter-spacing:.12em;opacity:.95}
.tx-ac-t b{font-family:var(--f-display);font-size:1.42rem;line-height:1.1;text-shadow:0 1px 0 rgba(140,10,10,.25)}
.tx-ac-t>span{font-family:var(--f-mono);font-size:.68rem;font-weight:800;letter-spacing:.1em;opacity:.92}
.tx-ac-nm{display:flex;align-items:flex-end;gap:6px;margin-top:5px}
.tx-ac-nm small{font-size:.5rem;letter-spacing:.04em;opacity:.85;flex:none}
.tx-ac-nm em{flex:1;min-width:0;font-style:normal;font-weight:800;font-size:.8rem;border-bottom:1px dotted rgba(255,255,255,.75);padding:0 2px 1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-ac-kv{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:4px}
.tx-ac-kv span{border-radius:9px;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3),inset 0 1.5px 0 rgba(255,255,255,.25);padding:5px 7px;display:flex;flex-direction:column;gap:1px;min-width:0}
.tx-ac-kv small{font-size:.5rem;font-weight:800;opacity:.88;white-space:nowrap}
.tx-ac-kv b{font-family:var(--f-display);font-size:1rem;line-height:1.1}
.tx-ac-mt{grid-column:1/-1;margin:8px -14px 0 -16px;padding:4px 16px 6px;border-top:1px solid rgba(255,255,255,.3);font-family:var(--f-mono);font-size:.38rem;font-weight:800;letter-spacing:.12em;white-space:nowrap;overflow:hidden;opacity:.7;background:rgba(150,10,10,.08)}
.tx-ac-s{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:5px;padding:22px 6px 12px;background:rgba(255,255,255,.07)}
.tx-ac-s::before{content:"";position:absolute;left:-2px;top:12px;bottom:12px;width:4px;background:radial-gradient(circle,rgba(255,255,255,.8) 1.3px,transparent 1.8px) center top/4px 7px repeat-y}
.tx-ac-s .hole{position:absolute;top:8px;left:50%;width:22px;height:6px;margin-left:-11px;border-radius:4px;background:#FBF6F5;box-shadow:inset 0 1px 2px rgba(120,10,10,.45)}
.tx-ac-nt{position:absolute;z-index:3;left:calc(100% - 80px);width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#FBF6F5;box-shadow:inset 0 0 3px rgba(120,10,10,.25)}
.tx-ac-nt.t{top:-9px}.tx-ac-nt.b{bottom:-9px}
.tx-ac-s small{font-size:.5rem;font-weight:800;letter-spacing:.14em;opacity:.92}
.tx-ac-s b{font-family:var(--f-mono);font-size:.82rem;letter-spacing:.14em;writing-mode:vertical-rl;transform:rotate(180deg)}
.tx-ac-s .bcv{width:30px;height:50px;display:block;background:#fff;border-radius:3px;padding:3px}
.tx-ac-s .bcv svg{display:block;width:100%;height:100%}
.tx-ac-s .go{width:34px;height:34px;border-radius:50%;background:#fff;color:#E31414;display:grid;place-items:center;font-weight:800;font-size:1.1rem;box-shadow:0 6px 12px -6px rgba(120,10,10,.7)}
.tx-ac-tag{position:absolute;z-index:3;top:38px;right:94px;font-family:var(--f-mono);font-size:.56rem;font-weight:900;letter-spacing:.14em;color:#fff;border:2px solid rgba(255,255,255,.85);border-radius:6px;padding:2px 7px;transform:rotate(8deg);box-shadow:0 0 0 2px rgba(255,255,255,0),inset 0 0 0 1.5px rgba(227,20,20,.0);outline:1px solid rgba(255,255,255,.55);outline-offset:2px;opacity:.9}
/* แฟ้มข้อสอบจริง */
.tx-fo{position:relative;display:block;width:100%;text-align:left;font:inherit;border:0;padding:58px 0 0;margin-top:4px;background:none;cursor:pointer;color:#fff;filter:drop-shadow(0 16px 18px rgba(200,30,30,.22))}
.tx-fo-bk{position:absolute;left:0;right:0;top:28px;bottom:26px;border-radius:6px 20px 20px 20px;background:linear-gradient(180deg,#EA3B3B,#CF1A1A);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.35)}
.tx-fo-tab{position:absolute;left:0;top:-16px;height:22px;width:128px;border-radius:14px 4px 0 0;background:#EA3B3B;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.35);display:flex;align-items:center;padding-left:16px;font-size:.6rem;font-weight:800;letter-spacing:.18em;color:#fff}
.tx-fo-tab::after{content:"";position:absolute;left:100%;top:0;width:30px;height:24px;margin-left:-4px;background:#EA3B3B;clip-path:path('M0 0 C14 0 13 16 30 16 L30 24 L0 24 Z')}
.tx-fo-pp{position:absolute;right:22px;top:10px;display:flex;gap:4px;z-index:1}
.tx-fo-pp i{width:58px;height:64px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#fff,#FFF4F3);box-shadow:0 -2px 6px -2px rgba(120,20,20,.35);display:flex;justify-content:center;padding-top:7px;font-style:normal;font-family:var(--f-mono);font-size:.68rem;font-weight:800;color:#E31414;transform:translateY(calc(var(--k)*-3px)) rotate(calc((var(--k) - 1)*2.5deg));position:relative}
.tx-fo-pp i::after{content:"";position:absolute;left:9px;right:9px;top:24px;height:14px;background:repeating-linear-gradient(180deg,#F3D3D0 0 1.5px,transparent 1.5px 5px)}
.tx-fo-in{position:relative;z-index:2;display:flex;flex-direction:column;gap:11px;border-radius:20px;padding:18px 16px 16px;background:linear-gradient(180deg,#FF8682 0%,#F65551 45%,#E93330 100%);box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -2px 0 rgba(150,10,10,.18),0 -6px 12px -8px rgba(120,10,10,.35);overflow:hidden}
.tx-fo-in::before{content:"";position:absolute;left:-20%;top:-60%;width:90%;height:120%;background:radial-gradient(closest-side,rgba(255,255,255,.28),transparent);pointer-events:none}
.tx-fo-in>*{position:relative}
.tx-fo-r{display:flex;justify-content:space-between;align-items:center;gap:10px}
.tx-fo-r small{display:block;font-size:.7rem;font-weight:800;color:#FFE9E7}
.tx-fo-r b{display:block;font-family:var(--f-display);font-size:1.45rem;line-height:1.15;color:#fff;text-shadow:0 1px 0 rgba(150,10,10,.25)}
.tx-fo-r .go{flex:none;width:46px;height:46px;border-radius:50%;background:#fff;color:#E31414;display:grid;place-items:center;font-size:1.25rem;font-weight:800;box-shadow:0 8px 14px -8px rgba(120,10,10,.7)}
.tx-fo-st{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.tx-fo-st span{border-radius:12px;background:rgba(255,255,255,.2);box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.4),inset 0 1.5px 0 rgba(255,255,255,.35);padding:7px 9px}
.tx-fo-st small{display:block;font-size:.58rem;font-weight:800;color:#FFF0EE}
.tx-fo-st b{font-family:var(--f-display);font-size:1.05rem;color:#fff}
.tx-fo-ps{display:flex;flex-wrap:wrap;gap:5px}
.tx-fo-ps i{width:26px;height:32px;border-radius:4px;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.45);position:relative;font-style:normal}
.tx-fo-ps i::after{content:"";position:absolute;left:5px;right:5px;top:8px;height:12px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.55) 0 1.5px,transparent 1.5px 4px)}
.tx-fo-ps i.d{background:#fff;box-shadow:0 3px 6px -3px rgba(120,10,10,.6)}
.tx-fo-ps i.d::after{background:repeating-linear-gradient(180deg,#F4B9B5 0 1.5px,transparent 1.5px 4px)}
.tx-fo-yr{display:flex;gap:6px;flex-wrap:wrap}
.tx-fo-yr span{border:1.5px solid rgba(255,255,255,.55);background:rgba(255,255,255,.16);border-radius:99px;padding:3px 11px;font-size:.72rem;font-weight:800;color:#fff}
.tx-fo-yr span.bs{background:#fff;border-color:#fff;color:#E31414}
`;
function digs(v,max){var s=String(v);return '<span class="tx-dg">'+s.split('').map(function(c){return c===','?'<em>,</em>':'<i>'+esc(c)+'</i>'}).join('')+'</span>'}
function seatNo(){var u='';try{u=String((G('META')||window.META||{}).current||'guest')}catch(e){u='guest'}var h=0;for(var i=0;i<u.length;i++)h=(h*31+u.charCodeAt(i))>>>0;return String(100000+h%900000)}
LEX.META=function(){return META};LEX.mkNick=function(){return mkNick};
function nick(){try{return G('mkNick')()}catch(e){return 'ผู้เข้าสอบ'}}
function acGL(){var p='';for(var k=0;k<9;k++){var d='M0 '+(20+k*15);for(var x=0;x<=300;x+=6){var y=20+k*15+Math.sin(x/22+k*.7)*7+Math.sin(x/9+k)*2;d+=' L'+x+' '+y.toFixed(1)}p+='<path d="'+d+'"/>'}return '<svg class="tx-ac-gl" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width=".6">'+p+'</g></svg>'}
function acRO(){var R=34,r=13,dd=24,d='';for(var t=0;t<=Math.PI*26+.01;t+=.06){var x=(R-r)*Math.cos(t)+dd*Math.cos((R-r)/r*t),y=(R-r)*Math.sin(t)-dd*Math.sin((R-r)/r*t);d+=(t?' L':'M')+(60+x).toFixed(1)+' '+(60+y).toFixed(1)}return '<svg class="tx-ac-ro" viewBox="0 0 120 120" aria-hidden="true"><path d="'+d+'" fill="none" stroke="#fff" stroke-width=".5"/><circle cx="60" cy="60" r="56" fill="none" stroke="#fff" stroke-width=".7"/><circle cx="60" cy="60" r="53" fill="none" stroke="#fff" stroke-width=".4" stroke-dasharray="1.5 2"/></svg>'}
function acBC(v){var s=String(v),y=0,r='',w=[1,2,1,3,1,2,2,1,3,1];for(var i=0;i<s.length*3+4;i++){var n=+(s[i%s.length])||0,h=w[(n+i)%10];if(i%2===0)r+='<rect x="0" y="'+y+'" width="24" height="'+h+'"/>';y+=h}return '<svg viewBox="0 0 24 '+y+'" preserveAspectRatio="none"><g fill="#E31414">'+r+'</g></svg>'}
var DG=[20,40,60,100];
function omr(v){var s=String(v);return '<span class="tx-om" aria-hidden="true">'+s.split('').map(function(c){var h='';for(var k=0;k<10;k++)h+='<i class="'+(String(k)===c?'on':'')+'">'+k+'</i>';return '<span>'+h+'</span>'}).join('')+'</span>'}
function sjRows(){var A=(St()||{}).ans||{},by={};allQ().forEach(function(q){var r=A[q.id];if(!r||!acc(q))return;var k=sjOf(q);var o=by[k]=by[k]||{n:0,ok:0};o.n++;if(r.ok)o.ok++});
 return '<div class="tx-om2">'+subjL().map(function(z,i){var o=by[z[0]],pc=o?Math.round(o.ok/o.n*100):null,f=pc==null?0:Math.round(pc/10),h='';for(var k=1;k<=10;k++)h+='<i class="'+(k<=f?'on':'')+'">'+(k%10)+'</i>';return '<button data-tx="h-sj" data-v="'+z[0]+'"><em>'+String(i+1).padStart(2,'0')+'</em><span class="n">'+z[1]+'<small>'+(o?'ทำ '+o.n+' ข้อ':'ยังไม่ได้ทำ')+'</small></span><span class="b" aria-hidden="true">'+h+'</span><b>'+(pc==null?'ว่าง':pc+'%')+'</b></button>'}).join('')+'</div>'}
var PH='<svg viewBox="0 0 64 80" aria-hidden="true"><circle cx="32" cy="30" r="13" fill="currentColor"/><path d="M6 80c1-17 12-27 26-27s25 10 26 27z" fill="currentColor"/></svg>';
function heroHTML(ex){var A=(St()||{}).ans||{},ids=Object.keys(A),okN=ids.filter(function(k){return A[k].ok}).length,bank=allQ().length,td=dayCount(tdy()).n,a7=acc7();
 var cnt={mock:0,mcq:0,real:0};var SS=(St()||{}).sets||{};Object.keys(SS).forEach(function(id){var st=sets().filter(function(x){return x.id===id})[0];if(!st)return;var n=(SS[id]||[]).length;if(st.mcq)cnt.mcq+=n;else if(st.real)cnt.real+=n;else cnt.mock+=n});cnt.mock+=((St()||{}).mocks||[]).length;var tries=cnt.mock+cnt.mcq+cnt.real;
 var pc=ids.length?Math.round(okN/ids.length*100):0,cov=bank?Math.min(100,Math.round(ids.length/bank*100)):0;var f=Math.round(pc/10),bb='';for(var z=0;z<10;z++)bb+='<i class="'+(z<f?'on':'')+'"></i>';
 var d=new Date(),dd=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+String((d.getFullYear()+543)%100).padStart(2,'0');
 var seat=seatNo();var dg=X().dg||40;var stampD=String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String((d.getFullYear()+543)%100).padStart(2,'0');
 var a4c=function(lb,no,val,meta){return '<button data-tx="h-stats"><span class="h">'+lb+'<em>'+no+'</em></span><span class="v">'+val+'</span><span class="m">'+meta+'</span></button>'};
 var book='<section class="tx-ab tx-a4"><div class="tx-ab-band"><span>กระดาษคำตอบ<i class="dm" aria-hidden="true"></i>ANSWER SHEET</span><span>คลัง '+bank.toLocaleString('en-US')+' ข้อ</span></div><div class="tx-ab-tm" aria-hidden="true"></div>'
 +'<div class="tx4-in"><i class="tx-ab-rg" style="left:.5em;top:.5em"></i><i class="tx-ab-rg" style="right:.5em;top:.5em"></i><i class="tx-ab-rg" style="left:.5em;bottom:.5em"></i><i class="tx-ab-rg" style="right:.5em;bottom:.5em"></i>'
 +'<div class="tx4-l"><div class="tx4-hd"><small>ห้องสอบของฉัน</small><h1>ฝึกสอบ</h1></div>'
 +'<div class="tx4-id"><div class="tx4-rw"><small>ชื่อผู้เข้าสอบ</small><b>'+esc(nick())+'</b></div><div class="tx4-rw tx4-st"><small>เลขที่นั่งสอบ</small>'+digs(seat)+omr(seat)+'</div><div class="tx4-rw tx4-dt"><small>วันที่</small>'+digs(dd)+'</div></div></div>'
 +'<div class="tx4-r"><span class="tx-ab-sec"><em>ตอนที่ 1</em>บันทึกคะแนน</span>'
 +'<div class="tx4-sc">'+a4c('ทำแล้ว','01',digs(ids.length),'ครอบคลุม '+cov+'%')+a4c('ตอบถูก','02',digs(pc)+'<small>%</small>',a7?'7 วัน '+a7.pc+'%':okN+'/'+ids.length)+a4c('ครั้งที่สอบ','03',digs(tries),'จำลอง '+cnt.mock+' ครั้ง')+'</div>'
 +'<div class="tx4-g"><span class="tx4-gt"><small>เป้าต่อวัน'+(td>=dg?'<em>ครบแล้ว</em>':'')+'</small><b class="'+(td>=dg?'ok':'')+'">วันนี้ '+td+'/'+dg+'</b></span><span class="tx4-gb">'+DG.map(function(v,i){return '<button data-tx="h-dg" data-v="'+v+'" aria-pressed="'+(v===dg)+'" aria-label="เป้าวันละ '+v+' ข้อ"><i>'+['ก','ข','ค','ง'][i]+'</i><small>'+v+'</small></button>'}).join('')+'</span></div>'
 +'<span class="tx-ab-sec"><em>ตอนที่ 2</em>ตอบรายวิชา</span>'+sjRows()
 +'<div class="tx4-ft"><span class="tx-bcd"><i aria-hidden="true"></i><small>MYC '+seat+'</small></span><span class="tx-sig"><b>พี่วอลส์</b><span></span><small>ผู้คุมสอบ</small></span></div></div>'
 +'<span class="tx-ab-stamp" aria-hidden="true"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><filter id="txInk" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.25 1.42" result="sp"/><feComposite in="d" in2="sp" operator="in" result="s1"/><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="11" result="p"/><feColorMatrix in="p" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.55" result="pr"/><feComposite in="s1" in2="pr" operator="in"/></filter><path id="txArcT" d="M 21.5 60 A 38.5 38.5 0 0 1 98.5 60"/><path id="txArcB" d="M 14 60 A 46 46 0 0 0 106 60"/></defs><g filter="url(#txInk)" fill="#C8102E" stroke="#C8102E"><circle cx="60" cy="60" r="56" fill="none" stroke-width="4.2"/><circle cx="60" cy="60" r="50.5" fill="none" stroke-width="1.6"/><circle cx="60" cy="60" r="31" fill="none" stroke-width="1.8"/><text font-family="Arial Black,Helvetica,sans-serif" font-weight="900" font-size="13.5" letter-spacing="2" stroke-width=".6" text-anchor="middle"><textPath href="#txArcT" startOffset="50%">MYCROSOC</textPath></text><text font-family="Arial,Helvetica,sans-serif" font-size="9.6" letter-spacing="2.4" font-weight="900" stroke-width=".45" text-anchor="middle" dominant-baseline="hanging"><textPath href="#txArcB" startOffset="50%">EXAM ROOM</textPath></text><path stroke="none" d="M12 60l2.2-1.6 0.85 2.6-2.2-1.6h2.7z M108 60l-2.2-1.6-0.85 2.6 2.2-1.6h-2.7z"/><path d="M28 51.5h64v17H28z" fill="none" stroke-width="1.8"/><text x="60" y="64.6" font-family="var(--f-display),sans-serif" font-weight="800" font-size="13.5" stroke-width=".35" text-anchor="middle">ตรวจแล้ว</text><text x="60" y="46" font-family="monospace" font-weight="700" font-size="7" letter-spacing="1" stroke="none" text-anchor="middle">'+stampD+'</text><text x="60" y="80" font-family="monospace" font-weight="700" font-size="6.4" letter-spacing="1.2" stroke="none" text-anchor="middle">No. '+seat+'</text></g></svg></span>'+'</div></section>';
 // บัตรเข้าสอบ
 var Y=years(),nS=1,nQ=0;Y.forEach(function(y){sets().filter(function(s){return s.yr===y}).forEach(function(s){nS++;nQ+=qs(s.id).length})});try{nQ+=G('FULL_N')||0}catch(e){}var at=attempts();var best=at.length?Math.max.apply(null,at.map(function(a){return a.score})):null;
 var me=ex.querySelector('.mk-entry');var adm=me?'<button class="tx-ac" data-act="mock-year" data-v="0">'+acGL()+acRO()+'<span class="tx-ac-nt t" aria-hidden="true"></span><span class="tx-ac-nt b" aria-hidden="true"></span><span class="tx-ac-m"><span class="tx-ac-hd"><span>MYCROSOC EXAM ADMISSION CARD</span><span class="tx-ac-holo" aria-hidden="true"></span></span><span class="tx-ac-ph"><i></i><i></i><i></i><i></i>'+PH+'<span class="tx-ac-seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><filter id="txInk2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.15 1.6" result="sp"/><feComposite in="d" in2="sp" operator="in" result="d2"/><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="1" seed="5" result="pr"/><feColorMatrix in="pr" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1 1.6" result="pm"/><feComposite in="d2" in2="pm" operator="in"/></filter><path id="txSlT" d="M22 60a38 38 0 0 1 76 0"/><path id="txSlB" d="M17 60a43 43 0 0 0 86 0"/></defs><g filter="url(#txInk2)" fill="#C8102E" stroke="#C8102E"><circle cx="60" cy="60" r="55" fill="none" stroke-width="5.5"/><circle cx="60" cy="60" r="48.5" fill="none" stroke-width="1.8"/><circle cx="60" cy="60" r="27" fill="none" stroke-width="2.2"/><text font-family="var(--f-mono),monospace" font-size="15" font-weight="900" stroke-width=".7" letter-spacing="2"><textPath href="#txSlT" startOffset="50%" text-anchor="middle">MYCROSOC</textPath></text><text font-family="var(--f-mono),monospace" font-size="12" font-weight="900" stroke-width=".5" letter-spacing="3"><textPath href="#txSlB" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">CERTIFIED</textPath></text><path d="M11 60l3-2 3 2-3 2zM103 60l3-2 3 2-3 2z" stroke="none"/><text x="60" y="66" text-anchor="middle" font-family="var(--f-display),sans-serif" font-size="17" font-weight="900" stroke-width=".6">MYC</text><path d="M44 72h32" stroke-width="1.6"/><path d="M44 49h32" stroke-width="1.6"/></g></svg></span></span><span class="tx-ac-t"><small>บัตรประจำตัวผู้เข้าสอบ</small><b>สนามสอบจำลอง</b><span>TCAS'+(Y[0]||'')+'–'+(Y[Y.length-1]||'')+'</span><span class="tx-ac-nm"><small>ชื่อ</small><em>'+esc(nick())+'</em></span></span>'
  +'<span class="tx-ac-kv"><span><small>สนาม</small><b>'+nS+'</b></span><span><small>ข้อสอบ</small><b>'+nQ.toLocaleString('en-US')+'</b></span><span><small>สูงสุด</small><b>'+(best!=null?best:'—')+'</b></span><span><small>สอบแล้ว</small><b>'+at.length+'</b></span></span>'
  +'<span class="tx-ac-mt" aria-hidden="true">'+Array(8).join('MYCROSOC ADMIT '+seat+' ')+'</span></span>'
  +'<span class="tx-ac-s"><span class="hole" aria-hidden="true"></span><small>SEAT</small><b>'+seat+'</b><span class="bcv" aria-hidden="true">'+acBC(seat)+'</span><span class="go" aria-hidden="true">›</span></span><span class="tx-ac-tag">ADMIT</span></button>':'';
 // แฟ้มข้อสอบจริง
 var px=ex.querySelector('.pxe');var fold='';if(px){var R=[];try{R=window.pxReal()}catch(e){R=sets().filter(function(s){return s.real})}var n=R.reduce(function(a,s){return a+qs(s.id).length},0);var yrs=[];R.forEach(function(s){if(yrs.indexOf(s.yr)<0)yrs.push(s.yr)});yrs.sort(function(a,b){return b-a});var done=R.filter(function(s){return hist(s.id).length}).length;var bs=R.map(function(s){var h=hist(s.id);return h.length?Math.max.apply(null,h.map(function(r){return +r.score})):null}).filter(function(v){return v!=null});
  fold='<button class="tx-fo" data-act="'+(px.dataset.act||'nav')+'" data-v="'+(px.dataset.v||'pastx')+'"><span class="tx-fo-bk" aria-hidden="true"><span class="tx-fo-tab">ARCHIVE</span></span><span class="tx-fo-pp" aria-hidden="true">'+yrs.slice(0,3).reverse().map(function(y,k){return '<i style="--k:'+k+'">25'+y+'</i>'}).join('')+'</span>'
  +'<span class="tx-fo-in"><span class="tx-fo-r"><span><small>ข้อสอบที่เคยออกจริง</small><b>คลังข้อสอบจริง</b></span><span class="go" aria-hidden="true">›</span></span>'
  +'<span class="tx-fo-st"><span><small>ฉบับ</small><b>'+R.length+'</b></span><span><small>ข้อ</small><b>'+n+'</b></span><span><small>ลองทำแล้ว</small><b>'+done+'/'+R.length+'</b></span></span>'
  +'<span class="tx-fo-bt"><span class="tx-fo-ps" aria-label="ทำแล้ว '+done+' จาก '+R.length+' ฉบับ">'+R.map(function(s){return '<i class="'+(hist(s.id).length?'d':'')+'" title="'+esc(setName(s))+'"></i>'}).join('')+'</span>'
  +'<span class="tx-fo-yr">'+yrs.map(function(y){return '<span>25'+y+'</span>'}).join('')+(bs.length?'<span class="bs">คะแนนสูงสุด '+Math.max.apply(null,bs)+'</span>':'')+'</span></span></span></button>'}
 return book+adm+fold}

/* ---------- ต่อสายเข้าแอป ---------- */
function after(){try{var V=G('V');if(V&&V.view!=='quiz'){var w=document.getElementById('tx-warn');if(w)w.classList.remove('on');var o=document.getElementById('tx-ov');if(o)o.remove()}var root=document.body;if(!V)return;
  if(V.view==='mock'&&!V.sid){if(!V.yr)enhanceMain(root);else enhanceYear(root,V.yr)}
  else if(V.view==='quiz'){enhanceQuiz(root);enhanceQuiz2(root);saveRun(false)}
  else if(V.view==='result')enhanceResult(root);
  else if(V.view==='practice')enhancePractice(root);
  else if(V.view==='cal')enhanceCal(root);
  else if(V.view==='career')enhanceCareer(root);
  else if(V.view==='laws')enhanceLaws(root);
  else if(V.view==='fly')enhanceFly(root);
  if(V.view==='essay')enhanceEssay(root);
  if(V.view==='practice')enhancePracticeEs(root);
  if(V.view==='quiz')enhanceLearn(root);
  bodyCls()}catch(e){console.warn('tx',e)}}
/* ---------- ปฏิทิน TCAS70 และธรรมศาสตร์ (ตรวจจากประกาศ ณ ธ.ค. 2569) ---------- */
var CAL_ADD=[
 {s:'2026-09-14',e:'2026-12-16',t:'สมัคร Portfolio ธรรมศาสตร์ ปิดระบบ 15.00 น.',k:'reg',hot:1},
 {s:'2026-12-07',e:'2027-02-01',t:'พิมพ์บัตรเข้าสอบ TGAT/TPAT',k:'reg'},
 {s:'2026-12-17',t:'ชำระค่าสมัคร Portfolio มธ. วันสุดท้าย ภายใน 22.00 น.',k:'reg',hot:1},
 {s:'2026-12-22',t:'อัปโหลดหรือแก้ไข Portfolio มธ. วันสุดท้าย 15.00 น.',k:'reg',hot:1},
 {s:'2027-01-13',e:'2027-02-10',t:'สมัครโครงการธรรมศาสตร์ช้างเผือก รอบ 2 Quota',k:'reg'},
 {s:'2027-01-21',e:'2027-01-22',t:'ยื่นคำร้องสมัคร A-Level ล่าช้า',k:'reg'},
 {s:'2027-02-03',t:'ประกาศรายชื่อผู้มีสิทธิ์สัมภาษณ์ Portfolio มธ.',k:'ann',hot:1},
 {s:'2027-02-06',t:'สัมภาษณ์ Portfolio สังคมสงเคราะห์ศาสตร์ รังสิตและลำปาง ทาง ZOOM รายงานตัว 08.30 น.',k:'exam',hot:1},
 {s:'2027-02-07',t:'สัมภาษณ์ Portfolio นโยบายสังคมและการพัฒนา ท่าพระจันทร์ ทาง ZOOM',k:'exam'},
 {s:'2027-02-15',e:'2027-03-15',t:'พิมพ์บัตรเข้าสอบ A-Level',k:'reg'},
 {s:'2027-02-18',t:'ชำระค่าสมัครวิชาเฉพาะ มธ. วันสุดท้าย ภายใน 22.00 น.',k:'reg',hot:1},
 {s:'2027-03-01',e:'2027-03-06',t:'ขอทบทวนคะแนน TGAT/TPAT',k:'reg'},
 {s:'2027-03-04',t:'ประกาศรายชื่อผู้มีสิทธิ์สัมภาษณ์ ธรรมศาสตร์ช้างเผือก',k:'ann'},
 {s:'2027-03-06',t:'สัมภาษณ์ ธรรมศาสตร์ช้างเผือก',k:'exam'},
 {s:'2027-03-10',e:'2027-03-11',t:'ยืนยันสิทธิ์รอบ 1 Portfolio ใน myTCAS',k:'reg',hot:1},
 {s:'2027-03-11',t:'ประกาศรายชื่อผู้มีสิทธิ์สอบและแผนผังที่นั่ง วิชาเฉพาะสังคมสงเคราะห์ มธ.',k:'ann',hot:1},
 {s:'2027-03-12',t:'สละสิทธิ์รอบ 1 ในระบบ ถ้าจะไปสมัครรอบถัดไป',k:'reg'},
 {s:'2027-03-22',t:'ประกาศรายชื่อผู้ยืนยันสิทธิ์ Portfolio มธ.',k:'ann'},
 {s:'2027-03-26',t:'ประกาศเฉลย A-Level',k:'ann'},
 {s:'2027-05-03',e:'2027-05-04',t:'ยืนยันสิทธิ์รอบ 2 Quota ใน myTCAS',k:'reg'},
 {s:'2027-05-05',t:'สละสิทธิ์รอบ 2 ในระบบ ถ้าจะไปสมัครรอบ 3',k:'reg'},
 {s:'2027-05-12',e:'2027-05-13',t:'สมัครรอบ 3 Admission ช่วงเพิ่มเติม',k:'reg'},
 {s:'2027-05-22',e:'2027-05-23',t:'ยืนยันสิทธิ์รอบ 3 Admission',k:'reg',hot:1},
 {s:'2027-05-28',t:'สละสิทธิ์รอบ 3 ในระบบ',k:'reg'},
 {s:'2027-06-07',t:'ประกาศผลรอบ 4 ครั้งที่ 1 ยืนยันสิทธิ์ 7 ถึง 8 มิ.ย.',k:'ann'},
 {s:'2027-06-18',t:'ประกาศผลรอบ 4 ครั้งที่ 2 ยืนยันสิทธิ์ 18 ถึง 19 มิ.ย.',k:'ann'}
];
var WEEK_TX=['ทวนข้อที่ทำผิดในสัปดาห์ เขียนเรียงความสักข้อ แล้วพักให้เต็มที่','เคลียร์การบ้านให้เสร็จก่อน แล้วค่อยอ่านบทเรียนสัก 30 นาที','ทวนการ์ดศัพท์ 10 คำ แล้วลองทำโจทย์ 10 ข้อ','เคลียร์การบ้านก่อน แล้วอ่านบทเรียนต่ออีก 30 นาที','ทวนการ์ดศัพท์ 10 คำ แล้วทำโจทย์อีก 10 ข้อ','วันนี้อ่านเบา ๆ หรือจะพักไปเลยก็ได้','นั่งทำข้อสอบจำลองหรือเคสจำลองสัก 1 ถึง 2 ชั่วโมง'];
var WEEK_P='งานโรงเรียนต้องมาก่อนเสมอ เพราะเกรดใช้ยื่นได้หลายรอบ เวลาที่เหลือค่อยแบ่งมาอ่านวิชาเฉพาะ วันละนิดก็พอ ขอแค่ทำทุกวัน';
function calAdd(){try{if(typeof WEEK!=='undefined'&&Array.isArray(WEEK))WEEK.forEach(function(w,i){if(WEEK_TX[i])w[1]=WEEK_TX[i]})}catch(e){}try{if(typeof CAL==='undefined'||!Array.isArray(CAL))return;CAL_ADD.forEach(function(e){if(!CAL.some(function(x){return x.s===e.s&&x.t===e.t}))CAL.push(e)});CAL.sort(function(a,b){return a.s<b.s?-1:a.s>b.s?1:0})}catch(e){}}
/* ================= ปฏิทินเตรียมสอบ: ฟังก์ชันเสริม ================= */
var TU_URL='https://www.tuadmissions.in.th',TCAS_URL='https://www.mytcas.com',SWPC_URL='https://www.swpc.or.th';
var PATHS=[
 {id:'port',t:'Portfolio มธ.',g:['port'],h:'รอบ 1 ยื่นแฟ้มสะสมผลงานและสัมภาษณ์'},
 {id:'spec',t:'วิชาเฉพาะ มธ.',g:['spec'],h:'คะแนนใช้ยื่นรอบ 2 และรอบ 3 ของคณะ'},
 {id:'cp',t:'ช้างเผือก',g:['cp','r2'],h:'รอบ 2 Quota ทุนการศึกษา'},
 {id:'tgat',t:'TGAT/TPAT',g:['tgat'],h:'สอบ 30 ม.ค. ถึง 1 ก.พ. 70'},
 {id:'alv',t:'A-Level',g:['alv'],h:'สอบ 13 ถึง 15 มี.ค. 70'},
 {id:'r3',t:'รอบ 3 Admission',g:['r3'],h:'สมัคร 7 ถึง 11 พ.ค. 70'},
 {id:'r4',t:'รอบ 4 Direct',g:['r4'],h:'29 พ.ค. ถึง 15 มิ.ย. 70'}
];
var SWPC_EV=[]; /* ใส่วันสอบสภาวิชาชีพรอบ 2570 ที่นี่เมื่อประกาศ เช่น {s:'2027-01-20',e:'2027-02-05',t:'สมัครสอบข้อเขียน สค.ร ครั้งที่ 1/2570',k:'reg',src:'swpc'} */
function cx(){var x=X();x.cal=x.cal||{};x.cal.path=x.cal.path||{};x.cal.chk=x.cal.chk||{};return x.cal}
function todayISO(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function pDx(x){var a=x.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])}
function dDiff(a,b){return Math.round((pDx(b)-pDx(a))/864e5)}
var TMS=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],TDS=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
function thD(x){var d=pDx(x);return TDS[d.getDay()]+' '+d.getDate()+' '+TMS[d.getMonth()]+' '+String(d.getFullYear()+543).slice(2)}
function thR(s,e){return e&&e!==s?thD(s)+' ถึง '+thD(e):thD(s)}
function evGrp(e){var t=e.t||'';if(e.src==='swpc')return 'swpc';if(/ช้างเผือก/.test(t))return 'cp';if(/วิชาเฉพาะ/.test(t))return 'spec';if(/Portfolio|รอบ 1/.test(t))return 'port';if(/TGAT|TPAT/.test(t))return 'tgat';if(/A-Level/.test(t))return 'alv';if(/รอบ 2|Quota/.test(t))return 'r2';if(/รอบ 3|Admission/.test(t))return 'r3';if(/รอบ 4|Direct/.test(t))return 'r4';return 'gen'}
function evSrc(e){if(e.src)return e.src;if(e.k==='mine'||e.k==='lsn')return '';return /มธ|ธรรมศาสตร์|วิชาเฉพาะ|ช้างเผือก/.test(e.t||'')?'tu':'tcas'}
var SRC_T={tu:'ประกาศ มธ.',tcas:'ปฏิทินกลาง ทปอ.',swpc:'ประกาศสภาวิชาชีพ'},SRC_U={tu:TU_URL,tcas:TCAS_URL,swpc:SWPC_URL};
function pathOn(){var p=cx().path;return PATHS.filter(function(x){return p[x.id]})}
function pathGroups(){var g={};pathOn().forEach(function(p){p.g.forEach(function(k){g[k]=1})});return g}
function inPath(e){if(e.k==='mine'||e.k==='lsn'||!e.k)return true;var on=pathOn();if(!on.length)return true;var g=evGrp(e);return g==='gen'||g==='swpc'||!!pathGroups()[g]}
function evKey(e){return e.s+'|'+e.t}

/* เช็กลิสต์ของแต่ละวันสำคัญ */
var CHK=[
 {id:'port-apply',m:/สมัคร Portfolio ธรรมศาสตร์|อัปโหลดหรือแก้ไข Portfolio|ชำระค่าสมัคร Portfolio/,t:'ยื่น Portfolio มธ.',items:['ลงทะเบียน TCAS70 ที่ student.mytcas.com','ทำ TCASFolio หรือ Portfolio ไม่เกิน 10 หน้า','เตรียม ปพ.1 หน้าหลัง แสดงผล 5 ภาคเรียน','เขียน Statement of Purpose','รวบรวมหลักฐานกิจกรรมจิตอาสาต่อเนื่องอย่างน้อย 1 ปี','ตรวจ GPAX ถึงเกณฑ์ รังสิต 3.25 ลำปาง 2.50','สมัครที่ tuadmissions.in.th ภายใน 16 ธ.ค. 15.00 น.','ชำระค่าสมัครภายใน 17 ธ.ค. 22.00 น.','อัปโหลดเอกสารครบภายใน 22 ธ.ค. 15.00 น.'],src:'tu'},
 {id:'port-iv',m:/สัมภาษณ์ Portfolio|ผู้มีสิทธิ์สัมภาษณ์ Portfolio/,t:'สัมภาษณ์ Portfolio มธ.',items:['ตรวจรายชื่อผู้มีสิทธิ์สัมภาษณ์ 3 ก.พ.','อ่านรายละเอียดวิธีเข้า ZOOM ที่คณะแจ้ง','ทดสอบกล้อง ไมค์ และอินเทอร์เน็ตล่วงหน้า','ตั้งชื่อบัญชี ZOOM ตามที่คณะกำหนด','ซ้อมแนะนำตัวให้จบใน 1 นาที','ทวน Portfolio และ Statement of Purpose ของตัวเอง','เตรียมเหตุผลที่อยากเรียนสังคมสงเคราะห์พร้อมตัวอย่างจริง','วางบัตรประชาชนไว้ใกล้ตัว','รายงานตัวตามเวลา 08.30 น.'],src:'tu'},
 {id:'spec-apply',m:/สมัครสอบวิชาเฉพาะ|ชำระค่าสมัครวิชาเฉพาะ/,t:'สมัครวิชาเฉพาะ มธ.',items:['สมัครที่ tuadmissions.in.th หัวข้อ วิชาเฉพาะ มธ.','เลือกสนามสอบ รังสิต หรือ ลำปาง','ชำระค่าสมัคร 300 บาท ภายใน 18 ก.พ. 22.00 น.','ตรวจสถานะการสมัครหลังชำระเงิน','เก็บหลักฐานการชำระเงินไว้'],src:'tu'},
 {id:'spec-exam',m:/^สอบวิชาเฉพาะ|แผนผังที่นั่ง วิชาเฉพาะ/,t:'สอบวิชาเฉพาะสังคมสงเคราะห์',items:['ตรวจรายชื่อและแผนผังที่นั่ง 11 มี.ค.','จดห้องสอบและเลขที่นั่ง','ทำข้อสอบจำลองจับเวลา 3 ชั่วโมงอย่างน้อย 2 ชุด','ทวนกล่อง จำให้แม่น ทุกบท','เตรียมบัตรประชาชนและเครื่องเขียนตามประกาศ','วางแผนการเดินทาง ไปถึงสนามก่อนเวลาสอบอย่างน้อย 1 ชั่วโมง','นอนให้พอคืนก่อนสอบ'],src:'tu'},
 {id:'cp-apply',m:/สมัครโครงการธรรมศาสตร์ช้างเผือก/,t:'สมัครธรรมศาสตร์ช้างเผือก',items:['ตรวจคุณสมบัติ GPAX ไม่ต่ำกว่า 2.50','ตรวจรายได้ครอบครัวรวมไม่เกิน 360,000 บาทต่อปี','ตรวจพื้นที่ที่โครงการกำหนด','เตรียมเอกสารรับรองรายได้และเอกสารตามประกาศ','สมัครและอัปโหลดเอกสารภายใน 10 ก.พ. 15.00 น.','สอบ TGAT ปีการศึกษา 2570'],src:'tu'},
 {id:'cp-iv',m:/สัมภาษณ์ ธรรมศาสตร์ช้างเผือก|ผู้มีสิทธิ์สัมภาษณ์ ธรรมศาสตร์ช้างเผือก/,t:'สัมภาษณ์ช้างเผือก',items:['ตรวจรายชื่อและรายละเอียดของคณะ 4 มี.ค.','เตรียมเอกสารตัวจริงที่คณะขอ','ซ้อมเล่าเป้าหมายและความจำเป็นด้านทุน','รายงานตัวตามเวลาที่คณะแจ้ง'],src:'tu'},
 {id:'tgat-exam',m:/^สอบ TGAT|พิมพ์บัตรเข้าสอบ TGAT/,t:'สอบ TGAT/TPAT',items:['พิมพ์บัตรเข้าสอบ ภายใน 1 ก.พ.','ตรวจสนามสอบ ห้อง และวันเวลาของแต่ละวิชา','เตรียมบัตรประชาชนตัวจริง','ทำโจทย์ TGAT จับเวลาครบทุกพาร์ต','ไปถึงสนามก่อนเวลา'],src:'tcas'},
 {id:'tgat-score',m:/ประกาศคะแนน TGAT|ทบทวนคะแนน TGAT/,t:'ประกาศคะแนน TGAT/TPAT',items:['ดูคะแนนที่ student.mytcas.com','จดคะแนนลงเครื่องคำนวณในแอป','เทียบกับเกณฑ์ขั้นต่ำของคณะที่จะยื่น','ถ้าคะแนนผิดปกติ ขอทบทวนภายใน 6 มี.ค.'],go:['score','ไปกรอกคะแนนของฉัน'],src:'tcas'},
 {id:'alv-apply',m:/สมัครสอบ A-Level|สมัคร A-Level ล่าช้า/,t:'สมัคร A-Level',items:['ตรวจวิชาที่คณะเป้าหมายใช้','สมัครที่ student.mytcas.com 14 ถึง 20 ม.ค.','ชำระค่าสมัครให้ครบทุกวิชา','ตรวจรายวิชาที่สมัครอีกครั้ง'],src:'tcas'},
 {id:'alv-exam',m:/^สอบ A-Level|พิมพ์บัตรเข้าสอบ A-Level/,t:'สอบ A-Level',items:['พิมพ์บัตรเข้าสอบ ภายใน 15 มี.ค.','ตรวจตารางสอบรายวิชา','เตรียมบัตรประชาชนตัวจริง','ทำข้อสอบจำลองสังคมและภาษาไทยจับเวลา','ไปถึงสนามก่อนเวลา'],src:'tcas'},
 {id:'confirm',m:/ยืนยันสิทธิ์รอบ/,t:'ยืนยันสิทธิ์',items:['เข้าสู่ระบบ student.mytcas.com','ตรวจชื่อคณะและสาขาที่ผ่าน','กดยืนยันสิทธิ์ภายในเวลาที่กำหนด','เก็บภาพหน้าจอผลการยืนยันสิทธิ์'],src:'tcas'},
 {id:'r3-apply',m:/สมัคร TCAS รอบ 3|สมัครรอบ 3 Admission/,t:'สมัครรอบ 3 Admission',items:['ตรวจคะแนนทุกวิชาที่ใช้ครบแล้ว','ตรวจเกณฑ์ขั้นต่ำของแต่ละสาขา','เรียงอันดับสาขาที่อยากเรียนมากที่สุดไว้ก่อน','ชำระค่าสมัครตามจำนวนอันดับ','ตรวจรายการก่อนกดยืนยัน'],src:'tcas'}
];
function chkOf(e){for(var i=0;i<CHK.length;i++)if(CHK[i].m.test(e.t||''))return CHK[i];return null}
function chkPct(c){var d=cx().chk[c.id]||{},n=0;c.items.forEach(function(_,i){if(d[i])n++});return Math.round(n/c.items.length*100)}

/* บัตรวันสอบ */
var EXAMS=[
 {id:'tgat',g:'tgat',t:'TGAT/TPAT2 ถึง 5',sub:'สอบความถนัดทั่วไปและความถนัดวิชาชีพ',s:'2027-01-30',e:'2027-02-01',time:'ตามบัตรเข้าสอบ',card:'พิมพ์บัตรเข้าสอบ 7 ธ.ค. 69 ถึง 1 ก.พ. 70',chk:'tgat-exam',src:'tcas'},
 {id:'port',g:'port',t:'สัมภาษณ์ Portfolio มธ.',sub:'สังคมสงเคราะห์ศาสตรบัณฑิต รังสิตและลำปาง',s:'2027-02-06',time:'รายงานตัว 08.30 น. ทาง ZOOM',card:'ประกาศรายชื่อผู้มีสิทธิ์ 3 ก.พ. 70',chk:'port-iv',src:'tu'},
 {id:'alv',g:'alv',t:'A-Level',sub:'สอบวิชาการตามที่คณะกำหนด',s:'2027-03-13',e:'2027-03-15',time:'ตามบัตรเข้าสอบ',card:'พิมพ์บัตรเข้าสอบ 15 ก.พ. ถึง 15 มี.ค. 70',chk:'alv-exam',src:'tcas'},
 {id:'spec',g:'spec',t:'วิชาเฉพาะสังคมสงเคราะห์ มธ.',sub:'ความถนัดเฉพาะเชิงวิชาชีพสังคมสงเคราะห์ 100 คะแนน',s:'2027-03-21',time:'09.00 ถึง 12.00 น.',card:'ประกาศรายชื่อและแผนผังที่นั่ง 11 มี.ค. 70',venue:['รังสิต','ลำปาง'],chk:'spec-exam',src:'tu'}
];
function chkById(id){for(var i=0;i<CHK.length;i++)if(CHK[i].id===id)return CHK[i];return null}

/* ไฟล์ปฏิทินมือถือ */
function icsDate(x){return x.replace(/-/g,'')}
function icsNext(x){var d=pDx(x);d.setDate(d.getDate()+1);return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
function icsEsc(s){return String(s).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n')}
function makeICS(list){var now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MYCROSOC//Dek70//TH','CALSCALE:GREGORIAN','X-WR-CALNAME:MYCROSOC Dek70'];
 list.forEach(function(e0,i){var e=e0;if(e0.e&&e0.e!==e0.s&&e0.k==='reg'){e={s:e0.e,e:e0.e,t:'วันสุดท้าย '+e0.t+' (เปิด '+thD(e0.s)+')',src:e0.src,k:e0.k}}var src=evSrc(e0);L.push('BEGIN:VEVENT','UID:myc-'+icsDate(e.s)+'-'+i+'-'+(e.t.length)+'@mycrosoc','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+icsDate(e.s),'DTEND;VALUE=DATE:'+icsNext(e.e||e.s),'SUMMARY:'+icsEsc(e.t),'DESCRIPTION:'+icsEsc((SRC_T[src]?'ที่มา '+SRC_T[src]+' '+SRC_U[src]+'\n':'')+'จากแอปห้องเรียน MYCROSOC'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(e.t),'TRIGGER:-PT15H','END:VALARM','END:VEVENT')});
 L.push('END:VCALENDAR');return L.join('\r\n')}
function saveICS(list,name){if(!list.length){toastT('ยังไม่มีรายการให้บันทึก');return}var txt=makeICS(list),fn=(name||'mycrosoc-dek70')+'.ics';
 try{var f=new File([txt],fn,{type:'text/calendar'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'ปฏิทิน Dek70'}).catch(function(){dl()});return}}catch(e){}
 dl();function dl(){try{var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);toastT('บันทึกไฟล์ปฏิทินแล้ว เปิดไฟล์เพื่อเพิ่มลงมือถือ')}catch(e){toastT('บันทึกไฟล์ไม่ได้ในหน้านี้ ลองเปิดแอปจากเว็บไซต์')}}}

function officialEv(){var C=[];try{C=CAL.slice()}catch(e){}if(G('S')&&G('S').track==='general')C=C.concat(SWPC_EV);return C.map(function(e){var o={};for(var k in e)o[k]=e[k];o.e=o.e||o.s;return o})}
function upcomingOfficial(){var t=todayISO();return officialEv().filter(function(e){return e.e>=t}).sort(function(a,b){return a.s<b.s?-1:a.s>b.s?1:0})}

/* วันชนกัน */
function conflicts(){var t=todayISO(),S0=G('S')||{},out=[];var mine=(S0.ev||[]).filter(function(e){return e.d>=t}).map(function(e){return {d:e.d,t:e.t,w:'นัดของฉัน'}});
 try{if(typeof bkxCalEv==='function')bkxCalEv().forEach(function(e){if(e.s>=t)mine.push({d:e.s,t:e.t,w:'เรียนพิเศษ'})})}catch(e){}
 var off=officialEv().filter(function(e){return e.k==='exam'||(e.hot&&e.k==='reg'&&e.s!==e.e?false:e.hot)});
 mine.forEach(function(m){off.forEach(function(o){var hit=o.k==='exam'?(o.s<=m.d&&m.d<=o.e):(o.e===m.d);if(hit&&inPath(o))out.push({d:m.d,mine:m,off:o})})});
 return out.sort(function(a,b){return a.d<b.d?-1:1})}

/* ---------- วาดส่วนเสริมในหน้า ---------- */
function calHTML(){var c=cx(),t=todayISO(),on=pathOn(),flt=!!c.only&&on.length;
 var up=upcomingOfficial().filter(inPath);
 var h='<section class="sec txc-sec"><div class="txr"><div class="txr-rings" aria-hidden="true">'+'<i></i>'.repeat(7)+'</div>'
  +'<div class="txr-hd"><span><small>MY ROUTE DEK70</small><b>เส้นทางของฉัน</b><em>แตะรอบที่จะยื่น ปฏิทินจะจัดให้เอง</em></span>'+(on.length?'<button class="txc-sw'+(flt?' on':'')+'" data-txc="only" aria-pressed="'+flt+'"><i></i>เฉพาะของฉัน</button>':'')+'</div>'
  +'<div class="txr-g">'+PATHS.map(function(p){var kd=pathKey(p),sel=!!c.path[p.id],d=kd?pDx(kd.d):null;
     return '<button class="txr-p'+(sel?' on':'')+(kd?'':' past')+'" data-txc="path" data-v="'+p.id+'" aria-pressed="'+sel+'" aria-label="'+p.t+(kd?' '+kd.l+' '+thD(kd.d):'')+'">'
      +'<span class="mh">'+(d?TMS[d.getMonth()]+' '+String(d.getFullYear()+543).slice(2):'จบแล้ว')+'</span>'
      +'<span class="dn">'+(d?d.getDate():'✓')+'</span><span class="lb">'+(kd?kd.l:'ผ่านไปแล้ว')+'</span>'
      +'<span class="nm">'+p.t+'</span><i class="ck" aria-hidden="true"></i></button>'}).join('')
  +'<button class="txr-p txr-act" data-txc="ics-all"><span class="mh">เตือน</span><span class="dn ic">'+IC.cal+'</span><span class="lb">'+up.length+' รายการ</span><span class="nm">ลงมือถือ</span></button></div>'
  +'<div class="txr-ft"><span class="cnt"><b>'+on.length+'</b><small>รอบที่เลือก</small></span><span class="cnt"><b>'+up.length+'</b><small>วันสำคัญที่เกี่ยวข้อง</small></span><span class="nx">'+(function(){var n=up[0];return n?'<small>ถัดไป</small><em>'+esc(n.t)+'</em><small>'+thR(n.s,n.e)+'</small>':'<small>ยังไม่มีวันสำคัญที่รอ</small>'})()+'</span></div>'
  +(c.path.spec&&!c.path.r3?'<p class="txr-note">คะแนนวิชาเฉพาะ มธ. ใช้ยื่นรอบ 2 และรอบ 3 ของคณะ ลองเลือก รอบ 3 Admission ไว้ด้วย</p>':'')
  +(on.length?'':'<p class="txr-note soft">ยังไม่ได้เลือก ตอนนี้ปฏิทินแสดงทุกรอบ แตะหน้ากระดาษของรอบที่จะยื่นได้เลย</p>')+'</div></section>';
 /* วันชนกัน */
 var cf=conflicts();if(cf.length)h+='<section class="sec">'+cfHTML(cf)+'</section>';
 /* บัตรวันสอบ */
 var ex=EXAMS.filter(function(e){return (e.e||e.s)>=t&&(!on.length||pathGroups()[e.g])});
 if(ex.length)h+='<section class="sec"><div class="txc-hd"><span><small>วันเวลา สนาม และสิ่งที่ต้องเตรียม</small><b>บัตรวันสอบ</b></span>'+(ex.length>1?'<em class="txc-sw-h">'+ex.length+' ใบ เลื่อนดู</em>':'')+'</div><div class="txc-tix">'+ex.map(function(x,i){return tixHTML(x,i,ex.length)}).join('')+'</div></section>';
 /* เช็กลิสต์ */
 var seen={},cl=[];up.forEach(function(e){var k=chkOf(e);if(k&&!seen[k.id]&&dDiff(t,e.s)<=75){seen[k.id]=1;cl.push({c:k,e:e})}});
 if(cl.length){var cs=cl.slice(0,5),tot=0,dn=0;cs.forEach(function(x){var d=cx().chk[x.c.id]||{};tot+=x.c.items.length;x.c.items.forEach(function(_,i){if(d[i])dn++})});
  h+='<section class="sec"><div class="txk"><div class="txr-rings" aria-hidden="true">'+'<i></i>'.repeat(7)+'</div>'
   +'<div class="txk-hd"><span><small>TO DO BEFORE EXAM</small><b>เตรียมให้พร้อม</b><em>ติ๊กทีละข้อ ช่องนับถอยหลังจะบอกว่าพร้อมกี่เปอร์เซ็นต์</em></span>'+ringSVG(tot?Math.round(dn/tot*100):0,46,'txk-big')+'</div>'
   +'<div class="txk-sm"><span><b>'+dn+'</b>/'+tot+' ข้อ</span><span class="br"><i style="width:'+(tot?Math.round(dn/tot*100):0)+'%"></i></span><span>'+cs.length+' รายการ</span></div>'
   +'<div class="txk-l">'+cs.map(function(x,i){return clHTML(x.c,x.e,false)}).join('')+'</div></div></section>'}
 /* สภาวิชาชีพ */
 if((G('S')||{}).track==='general')h+=swpcHTML();
 return h}
var KSHORT={reg:'สมัคร',exam:'สอบ',ann:'ประกาศ'};
function pathKey(p){var t=todayISO(),g={};p.g.forEach(function(k){g[k]=1});var L=officialEv().filter(function(e){return g[evGrp(e)]&&e.e>=t}).sort(function(a,b){return (a.s>=t?a.s:a.e)<(b.s>=t?b.s:b.e)?-1:1});var e=L[0];if(!e)return null;
 if(e.s>=t)return {d:e.s,l:KSHORT[e.k]||'วันสำคัญ'};return {d:e.e,l:e.k==='reg'?'ปิดรับ':'ถึงวันนี้'}}
function cfHTML(cf){var hard=cf.filter(function(x){return x.off.k==='exam'}).length;
 return '<div class="txw"><div class="txw-hd"><i class="txw-ic" aria-hidden="true">!</i><span><small>DOUBLE BOOKED</small><b>'+(hard?'มี '+hard+' วันที่นัดชนกับวันสอบ':'มี '+cf.length+' วันที่ต้องจัดเวลาให้ดี')+'</b></span><em>'+cf.length+' วัน</em></div>'
  +cf.slice(0,4).map(function(x){var d=pDx(x.d),ex=x.off.k==='exam',tm=(x.mine.t.match(/\d{1,2}[:.]\d{2}(?:\s*[–-]\s*\d{1,2}[:.]\d{2})?/)||[''])[0],tt=x.mine.t.replace(tm,'').replace(/\s*·\s*/g,' ').replace(/\s{2,}/g,' ').trim();
   return '<button class="txw-it'+(ex?' hard':'')+'" data-txc="go" data-d="'+x.d+'"><span class="txw-pg"><small>'+TDS[d.getDay()].replace('.','')+'</small><b>'+d.getDate()+'</b><span>'+TMS[d.getMonth()]+'</span></span>'
    +'<span class="txw-rw"><span class="txw-a"><em class="tg me">'+esc(x.mine.w)+'</em>'+(tm?'<em class="tm">'+tm.replace(/\s*[–-]\s*/,' ถึง ')+' น.</em>':'')+'<b>'+esc(tt)+'</b></span>'
    +'<span class="txw-x" aria-hidden="true"><i></i><em>'+(ex?'ชนกัน':'วันเดียวกัน')+'</em><i></i></span>'
    +'<span class="txw-a"><em class="tg k-'+x.off.k+'">'+({exam:'วันสอบ',reg:'กำหนดส่ง',ann:'ประกาศ'}[x.off.k]||'วันสำคัญ')+'</em><b>'+esc(x.off.t)+'</b></span>'
    +'<small class="txw-tip">'+(ex?(x.mine.w==='เรียนพิเศษ'?'แจ้งพี่วอลส์เพื่อเลื่อนคาบเรียน วันสอบเลื่อนไม่ได้':'ย้ายนัดไปวันอื่น วันสอบเลื่อนไม่ได้'):'จัดการให้เสร็จก่อนถึงเวลานัด จะได้ไม่ลืม')+'</small></span><span class="txw-go" aria-hidden="true">›</span></button>'}).join('')+'</div>'}
function leftTxt(e){var t=todayISO();if(e.s<=t&&t<=(e.e||e.s))return e.s===(e.e||e.s)?'วันนี้':'กำลังเปิด';var n=dDiff(t,e.s);return n===1?'พรุ่งนี้':'อีก '+n+' วัน'}
function thS(x){var d=pDx(x);return TDS[d.getDay()]+' '+d.getDate()+' '+TMS[d.getMonth()]}
function tixHTML(x,i,n){var c=cx(),t=todayISO(),dd=Math.max(0,dDiff(t,x.s)),k=chkById(x.chk),pc=k?chkPct(k):0,ven=x.venue?(c.venue||x.venue[0]):'',d=pDx(x.s),seat=seatNo();
 return '<div class="txt"><div class="txt-st"><span class="lb">ADMIT</span><small>อีก</small><b>'+dd+'</b><small>วัน</small><span class="dt">'+d.getDate()+' '+TMS[d.getMonth()]+'</span></div>'
  +'<div class="txt-m"><div class="txt-bd"><span>บัตรเข้าสอบ <em>ADMISSION CARD</em></span><span class="no">'+String(i+1).padStart(2,'0')+'/'+String(n).padStart(2,'0')+'</span></div>'
  +'<div class="txt-in"><div class="txt-hd"><span class="txt-ph" aria-hidden="true"><svg viewBox="0 0 40 48"><circle cx="20" cy="17" r="8"/><path d="M5 48c0-10 7-16 15-16s15 6 15 16z"/></svg></span>'
  +'<span class="txt-ti"><span class="tg">'+SRC_T[x.src]+'</span><b>'+esc(x.t)+'</b><small>'+esc(x.sub)+'</small></span></div>'
  +'<div class="txt-tb"><span><small>วันสอบ</small><em>'+(x.e&&x.e!==x.s?pDx(x.s).getDate()+(pDx(x.s).getMonth()!==pDx(x.e).getMonth()?' '+TMS[pDx(x.s).getMonth()]:'')+' ถึง '+pDx(x.e).getDate()+' '+TMS[pDx(x.e).getMonth()]:thS(x.s))+'</em></span><span><small>เวลา</small><em>'+esc(x.time)+'</em></span>'
  +'<span><small>ผู้เข้าสอบ</small><em>'+esc(nick())+'</em></span><span><small>'+(x.venue?'สนามสอบ':'เลขที่นั่ง')+'</small>'+(x.venue?'<em class="vn">'+x.venue.map(function(v){return '<button data-txc="venue" data-v="'+v+'" aria-pressed="'+(v===ven)+'">'+v+'</button>'}).join('')+'</em>':'<em class="mono">'+seat+'</em>')+'</span></div>'
  +'<p class="txt-pre"><i></i>'+esc(x.card)+'</p>'
  +'<div class="txt-ft"><span class="bc" aria-hidden="true"></span><span class="rd"><span class="br"><i style="width:'+pc+'%"></i></span><small>พร้อม '+pc+'%</small></span><a href="'+SRC_U[x.src]+'" target="_blank" rel="noopener">ประกาศ</a><button data-txc="ics-one" data-k="'+esc(x.s+'|'+x.t)+'" aria-label="เตือนในมือถือ">'+IC.cal+'</button></div></div></div></div>'}
var CLK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
function ringSVG(pc,sz,cls){var r=(sz/2)-4,C=2*Math.PI*r;return '<span class="txk-ring '+(cls||'')+(pc===100?' ok':'')+'" style="width:'+sz+'px;height:'+sz+'px"><svg viewBox="0 0 '+sz+' '+sz+'"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="bg"/><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" class="fg'+(pc?'':' z')+'" stroke-dasharray="'+(C*pc/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 '+sz/2+' '+sz/2+')"/></svg><b>'+(pc===100?'✓':pc+'<small>%</small>')+'</b></span>'}
function clHTML(k,e,open){var d=cx().chk[k.id]||{},pc=chkPct(k),t=todayISO(),dl=(e.s<=t?e.e:e.s),dd=pDx(dl),n=k.items.filter(function(_,i){return d[i]}).length,lab=e.s<=t&&e.s!==e.e?'ปิดรับ':(e.k==='exam'?'สอบ':e.k==='ann'?'ประกาศ':'เริ่ม');
 return '<details class="txk-it'+(pc===100?' done':'')+'"'+(open?' open':'')+'><summary><span class="txk-pg"><small>'+lab+'</small><b>'+dd.getDate()+'</b><span>'+TMS[dd.getMonth()]+'</span></span>'
  +'<span class="txk-r"><b>'+esc(k.t)+'</b><small>'+thR(e.s,e.e)+'</small><span class="txk-lf'+(dDiff(t,dl)<=7?' hot':'')+'">'+leftTxt(e)+'  ทำแล้ว '+n+'/'+k.items.length+'</span></span>'+ringSVG(pc,38)+'<i class="txk-cv" aria-hidden="true"></i></summary>'
  +'<ul class="txk-ul">'+k.items.map(function(it,i){return '<li><button data-txc="chk" data-c="'+k.id+'" data-i="'+i+'" aria-pressed="'+(!!d[i])+'"><i></i><span>'+esc(it)+'</span></button></li>'}).join('')+'</ul>'
  +'<div class="txk-ac"><span class="tg">'+SRC_T[k.src]+'</span><a href="'+SRC_U[k.src]+'" target="_blank" rel="noopener">ดูประกาศ</a><span class="sp"></span>'+(k.go?'<button class="ln" data-txc="nav" data-v="'+k.go[0]+'">'+k.go[1]+'</button>':'')+'<button data-txc="ics-one" data-k="'+esc(evKey(e))+'">'+IC.cal+'เตือน</button></div></details>'}
function swpcHTML(){var t=todayISO(),up=SWPC_EV.filter(function(e){return (e.e||e.s)>=t});
 return '<section class="sec"><div class="txc-hd"><span><small>สำหรับนักศึกษาที่จะเป็นนักสังคมสงเคราะห์รับอนุญาต</small><b>ใบอนุญาตสภาวิชาชีพ</b></span></div><div class="txc-sw2">'
  +(up.length?'<ul class="txc-swl">'+up.map(function(e){return '<li><button data-txc="go" data-d="'+e.s+'"><b>'+thR(e.s,e.e)+'</b><span>'+esc(e.t)+'</span></button></li>'}).join('')+'</ul>':'<p class="txc-w"><b>รอบปี 2570 ยังไม่ประกาศ</b>เมื่อสภาวิชาชีพประกาศ วันสมัครและวันสอบจะขึ้นในปฏิทินนี้ทันที</p>')
  +'<div class="txc-st"><div><em>1</em><b>สอบข้อเขียน</b><small>2 วิชา หลักคิด ปรัชญา จริยธรรม และการปฏิบัติงาน ผ่านเมื่อได้วิชาละ 60% ขึ้นไป หรือเฉลี่ย 65% โดยแต่ละวิชาไม่ต่ำกว่า 50%</small></div><div><em>2</em><b>สอบสัมภาษณ์</b><small>ส่งแบบ สวชส.8 กับงานเขียนสรุปบทเรียนจากประสบการณ์ 5 ถึง 7 หน้า ผ่านเมื่อได้ 60 คะแนนขึ้นไป</small></div><div><em>3</em><b>ขึ้นทะเบียน</b><small>ยื่นขอรับใบอนุญาตเป็นผู้ประกอบวิชาชีพสังคมสงเคราะห์รับอนุญาต</small></div></div>'
  +'<p class="txc-ps">รอบที่ผ่านมา สอบสัมภาษณ์ครั้งที่ 3/2569 สมัคร 30 ก.ย. ถึง 14 ต.ค. 69 สอบ 24 ถึง 25 ต.ค. 69 ประกาศผล 30 ต.ค. 69</p><a href="'+SWPC_URL+'" target="_blank" rel="noopener">ดูประกาศสภาวิชาชีพ</a></div></section>'}

function fixText(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())if(n.nodeValue.indexOf('·')>-1&&!(n.parentNode.closest&&n.parentNode.closest('.agenda .tt,.ov-it,input,textarea')))L.push(n);L.forEach(function(n){n.nodeValue=n.nodeValue.replace(/\s*·\s*/g,' ').replace(/^ /,'')})}
function enhanceCal(root){var home=document.querySelector('.cxh');if(!home)return;var page=home.closest('.home')||document;var t=todayISO();
 /* 1 ป้ายวันนี้ทับวันสอบ */
 var now=home.querySelector('.cxr-trk em.now'),fin=home.querySelector('.cxr-trk em.fin');if(now&&fin){var tp=parseFloat(now.style.left)||0,n=dDiff(t,'2027-03-21');if(tp>62){fin.style.display='none';now.textContent=n>0?'วันนี้ อีก '+n+' วันถึงวันสอบ':'วันสอบ';now.classList.add('txc-now');if(tp>80)now.style.transform='translateX(-88%)'}}
 /* 2 ตัดจุดกลาง */
 fixText(page);var wk=page.querySelector('.week');if(wk){var wp=wk.parentNode.querySelector('p.muted');if(wp)wp.textContent=WEEK_P}var cn=page.querySelector('.cal-note p');if(cn)cn.textContent='วันที่ TCAS70 และของธรรมศาสตร์ตรวจกับประกาศ มธ. และปฏิทินกลาง ทปอ. ณ ธ.ค. 2569 ตรวจที่ mytcas.com และ tuadmissions.in.th อีกครั้งก่อนสมัคร รายการ ของฉัน เก็บในเบราว์เซอร์นี้เท่านั้น';
 /* 3 ตัวเลขวันสำคัญใน 30 วัน */
 var st=home.querySelectorAll('.cxh-st>div');if(st[1]){var lim=(function(){var d=pDx(t);d.setDate(d.getDate()+30);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();var c30=upcomingOfficial().filter(inPath).filter(function(e){return e.s<=lim}).length;st[1].querySelector('b').textContent=c30;st[1].querySelector('span').textContent='ใน 30 วันนี้'}
 /* ความพร้อมในช่องนับถอยหลัง */
 var nt=home.querySelector('.cxh-nt b');if(nt){var ev=upcomingOfficial().filter(function(e){return e.t===nt.textContent})[0],k=ev&&chkOf(ev);if(k){var sp=document.createElement('span');sp.className='txc-rd'+(chkPct(k)===100?' ok':'');sp.innerHTML='<i style="width:'+chkPct(k)+'%"></i><em>พร้อม '+chkPct(k)+'%</em>';nt.parentNode.appendChild(sp)}}
 /* แหล่งที่มาและจางรายการนอกเส้นทาง */
 var on=pathOn();page.querySelectorAll('.agenda li').forEach(function(li){var tt=li.querySelector('.tt');if(!tt)return;var e=officialEv().filter(function(x){return x.t===tt.textContent})[0];if(!e)return;var s=evSrc(e);var sm=li.querySelector('.at small');if(sm&&SRC_T[s]&&!sm.querySelector('.txc-src')){var b=document.createElement('em');b.className='txc-src';b.textContent=SRC_T[s];sm.appendChild(b)}if(on.length&&!inPath(e))li.classList.add('txc-dim');var k=chkOf(e);if(k){var p=document.createElement('em');p.className='txc-src p';p.textContent='พร้อม '+chkPct(k)+'%';if(sm)sm.appendChild(p)}});
 /* ส่วนใหม่ */
 var old=document.getElementById('txc-box');if(old)old.remove();var box=document.createElement('div');box.id='txc-box';box.innerHTML=calHTML();home.parentNode.insertBefore(box,home.nextSibling)}

/* ปุ่มต่าง ๆ */
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-txc]');if(!b)return;var a=b.dataset.txc,c=cx(),V0=G('V');ev.preventDefault();ev.stopPropagation();
 if(a==='path'){var id=b.dataset.v;c.path[id]=!c.path[id];if(!c.path[id])delete c.path[id];if(pathOn().length&&c.only==null)c.only=true;persist();G('render')();return}
 if(a==='only'){c.only=!c.only;persist();G('render')();toastT(c.only?'แสดงเฉพาะเส้นทางของฉัน':'แสดงทุกรอบ');return}
 if(a==='chk'){var d=c.chk[b.dataset.c]=c.chk[b.dataset.c]||{},i=b.dataset.i;if(d[i])delete d[i];else d[i]=1;persist();var k=chkById(b.dataset.c);var y=window.scrollY;G('render')();window.scrollTo(0,y);var dt=document.querySelectorAll('.txk-it');dt.forEach(function(x){if(x.querySelector('[data-c="'+b.dataset.c+'"]'))x.open=true});if(k&&chkPct(k)===100)toastT('เตรียมพร้อมครบแล้ว '+k.t);return}
 if(a==='venue'){c.venue=b.dataset.v;persist();var y2=window.scrollY;G('render')();window.scrollTo(0,y2);return}
 if(a==='ics-all'){var L=upcomingOfficial().filter(inPath);saveICS(L,'mycrosoc-dek70');return}
 if(a==='ics-one'){var key=b.dataset.k,e=officialEv().filter(function(x){return evKey(x)===key})[0];if(!e){var ex=EXAMS.filter(function(x){return x.s+'|'+x.t===key})[0];if(ex)e={s:ex.s,e:ex.e||ex.s,t:'สอบ '+ex.t+' '+ex.time,src:ex.src}}if(e)saveICS([e],'mycrosoc-'+e.s);return}
 if(a==='go'){var dd=b.dataset.d;if(V0){V0.sel=dd;V0.ym=dd.slice(0,7)}G('render')();var o=document.querySelector('.overview');if(o)o.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(a==='nav'){var go=G('go');if(typeof go==='function')go(b.dataset.v);return}
},true);

/* กรองรายการในปฏิทินตามเส้นทาง */
function wrapAllEv(){var f=window.allEv;if(typeof f!=='function'||f.__tx)return;var w=function(){var r=f.apply(this,arguments);try{if((G('S')||{}).track==='general')r=r.concat(SWPC_EV.map(function(e){var o={};for(var k in e)o[k]=e[k];o.e=o.e||o.s;return o}));var c=cx();if(c.only&&pathOn().length)r=r.filter(inPath)}catch(e){}return r};w.__tx=1;window.allEv=w}

var CSS7=`
.txk{position:relative;margin-top:12px;background:#fff;border-radius:24px;padding:22px 14px 8px;border:1px solid #F1D9D6;box-shadow:0 18px 30px -24px rgba(227,20,20,.55)}
.txk-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 4px 10px}
.txk-hd>span:first-child{display:flex;flex-direction:column;min-width:0}
.txk-hd>span:first-child>small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.12em;word-spacing:-.35em;color:#E31414;margin-bottom:4px}
.txk-hd>span:first-child>b{font-family:var(--f-display);font-size:1.4rem;line-height:1.15;color:#2B1A1F}
.txk-hd>span:first-child>em{font-style:normal;font-size:.64rem;color:#9A7E82;font-weight:700}
.txk-sm{display:flex;align-items:center;gap:10px;margin:0 4px 6px;padding:8px 12px;border-radius:12px;background:#FFF1F0;font-size:.66rem;font-weight:800;color:#9A7E82}
.txk-sm b{font-family:var(--f-display);font-size:.95rem;color:#E31414}
.txk-sm .br{flex:1;height:5px;border-radius:9px;background:#F7D9D6;overflow:hidden}
.txk-sm .br i{display:block;height:100%;background:linear-gradient(90deg,#FF7A7A,#E31414);border-radius:9px}
.txk-ring{position:relative;flex:none;display:grid;place-items:center}
.txk-ring svg{position:absolute;inset:0;width:100%;height:100%}
.txk-ring .bg{fill:none;stroke:#F7E1DE;stroke-width:4}
.txk-ring .fg{fill:none;stroke:#E31414;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .3s}
.txk-ring>b{position:relative;line-height:1;display:flex;align-items:baseline;font-family:var(--f-mono);font-size:.62rem;font-weight:800;color:#E31414}
.txk-ring b small{font-size:.75em}
.txk-ring.txk-big b{font-size:.78rem}
.txk-ring.ok .bg{stroke:#E31414}
.txk-ring.ok{background:radial-gradient(circle,#E31414 58%,transparent 59%);border-radius:50%}
.txk-ring.ok b{color:#fff;font-size:.9rem}
.txk-l{display:flex;flex-direction:column}
.txk-it{border-top:1.5px dashed #F2CFCB}
.txk-it summary{list-style:none;display:flex;align-items:center;gap:11px;padding:11px 4px;cursor:pointer}
.txk-it summary::-webkit-details-marker{display:none}
.txk-pg{flex:none;width:46px;display:flex;flex-direction:column;align-items:center;background:#fff;border-radius:9px;overflow:hidden;box-shadow:0 0 0 1.5px #F0D3D0,0 5px 9px -7px rgba(120,10,10,.5);padding-bottom:3px}
.txk-pg small{align-self:stretch;text-align:center;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;font-size:.5rem;font-weight:800;padding:2px 0 1px}
.txk-pg b{font-family:var(--f-display);font-size:1.2rem;line-height:1.05;color:#E31414;margin-top:1px}
.txk-pg span{font-size:.5rem;font-weight:800;color:#9A7E82}
.txk-r{flex:1;display:flex;flex-direction:column;min-width:0}
.txk-r b{font-size:.84rem;font-weight:800;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txk-r small{font-size:.6rem;color:#9A7E82;font-weight:700}
.txk-r .txk-lf{display:block;margin:1px 0 0;padding:0;text-align:left;font-size:.58rem;font-weight:800;color:#B07C80;white-space:pre}
.txk-r .txk-lf.hot{color:#E31414}
.txk-cv{flex:none;width:8px;height:8px;border-right:2px solid #E9B9B4;border-bottom:2px solid #E9B9B4;transform:rotate(45deg);margin:-4px 2px 0 0;transition:transform .2s}
.txk-it[open] .txk-cv{transform:rotate(225deg);margin-top:4px}
.txk-it.done .txk-pg small{background:#E9B9B4}
.txk-it.done .txk-r b{color:#9A7E82}
.txk-ul{list-style:none;margin:0 4px 0 61px;padding:0}
.txk-ul li{border-bottom:1px solid #F5E3E1}
.txk-ring .fg.z{display:none}
.txk-ul li button{display:flex;align-items:flex-start;gap:9px;width:100%;min-height:34px;text-align:left;border:0;background:none;padding:8px 0 7px;font:inherit;font-size:.76rem;color:#2B1A1F;cursor:pointer;line-height:1.35}
.txk-ul li button i{flex:none;width:17px;height:17px;margin-top:0;border-radius:5px;border:1.5px solid #E9B9B4;background:#fff;position:relative}
.txk-ul li button[aria-pressed="true"] i{background:#E31414;border-color:#E31414}
.txk-ul li button[aria-pressed="true"] i::after{content:"";position:absolute;left:4.5px;top:1px;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.txk-ul li button[aria-pressed="true"] span{color:#B9A0A3;text-decoration:line-through;text-decoration-color:rgba(227,20,20,.45)}
.txk-ac{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:4px 4px 0 61px;padding:8px 0 13px}
.txk-ac .tg{font-size:.56rem;font-weight:800;color:#B07C80;border:1px solid #EBC4BF;border-radius:6px;padding:1px 6px}
.txk-ac a{font-size:.62rem;font-weight:800;color:#E31414}
.txk-ac .sp{flex:1}
.txk-ac button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:99px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;font:inherit;font-size:.62rem;font-weight:800;padding:5px 10px;cursor:pointer;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txk-ac button svg{width:12px;height:12px}
.txk-ac button.ln{background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txc-sw-h{flex:none;font-style:normal;font-size:.62rem;font-weight:800;color:#B07C80}
.txc-tix{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 16px;scrollbar-width:none}
.txc-tix::-webkit-scrollbar{display:none}
.txt{flex:0 0 calc(100% - 28px);scroll-snap-align:start;display:grid;grid-template-columns:62px 1fr;position:relative;border-radius:16px;background:#fff;box-shadow:0 0 0 1px #F0D6D3,0 14px 22px -18px rgba(227,20,20,.75)}
.txc-tix .txt:only-child{flex-basis:100%}
.txt::before,.txt::after{content:"";position:absolute;left:62px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#FBF6F5;box-shadow:inset 0 0 0 1px #F0D6D3;z-index:2}
.txt::before{top:-7px}.txt::after{bottom:-7px}
.txt-st{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;border-radius:16px 0 0 16px;background:linear-gradient(165deg,#FF7A7A,#E31414);color:#fff;padding:10px 4px;overflow:hidden}
.txt-st>*{position:relative}
.txt-st .lb{font-family:var(--f-mono);font-size:.46rem;font-weight:800;letter-spacing:.22em;opacity:.85;margin-bottom:6px;padding-left:.22em}
.txt-st small{font-size:.54rem;font-weight:800;opacity:.92;line-height:1.15}
.txt-st b{font-family:var(--f-display);font-size:1.7rem;line-height:1}
.txt-st .dt{margin-top:7px;font-size:.54rem;font-weight:800;background:#fff;color:#E31414;border-radius:99px;padding:1px 7px;white-space:nowrap}
.txt-m{display:flex;flex-direction:column;min-width:0;border-left:2px dotted #F2B3AE;border-radius:0 16px 16px 0;overflow:hidden}
.txt-bd{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 12px 5px 14px;border-bottom:1px solid #F3DEDB;background:linear-gradient(90deg,#FFF1F0,#fff)}
.txt-bd span{font-size:.6rem;font-weight:800;color:#C8102E;white-space:nowrap}
.txt-bd em{font-style:normal;font-family:var(--f-mono);font-size:.48rem;letter-spacing:.12em;color:#D99590;margin-left:4px}
.txt-bd .no{font-family:var(--f-mono);font-size:.56rem;color:#C9A5A5;letter-spacing:.08em}
.txt-in{display:flex;flex-direction:column;gap:7px;padding:9px 12px 9px 14px}
.txt-hd{display:flex;gap:9px;align-items:center;min-width:0}
.txt-ph{flex:none;width:34px;height:42px;border-radius:5px;background:linear-gradient(180deg,#FFF4F3,#FFE4E1);box-shadow:inset 0 0 0 1px #F1CFCB;display:grid;place-items:end center;overflow:hidden}
.txt-ph svg{width:30px;height:36px;fill:#F4B7B2}
.txt-ti{display:flex;flex-direction:column;min-width:0;gap:1px}
.txt-ti .tg{align-self:flex-start;font-size:.5rem;font-weight:800;color:#C8102E;background:#FFE9E7;border-radius:4px;padding:0 5px}
.txt-ti b{font-family:var(--f-display);font-size:.98rem;line-height:1.2;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txt-ti small{font-size:.58rem;color:#9A7E82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txt-tb{display:grid;grid-template-columns:1fr 1fr;border:1px solid #EFD3D0;border-radius:9px;overflow:hidden}
.txt-tb>span{display:flex;flex-direction:column;padding:4px 8px;min-width:0}
.txt-tb>span:nth-child(odd){border-right:1px solid #EFD3D0}
.txt-tb>span:nth-child(-n+2){border-bottom:1px solid #EFD3D0}
.txt-tb small{font-size:.5rem;font-weight:800;color:#B07C80}
.txt-tb em{font-style:normal;font-size:.66rem;font-weight:800;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txt-tb em.mono{font-family:var(--f-mono);letter-spacing:.16em;color:#E31414}
.txt-tb em.vn{display:flex;gap:4px;margin-top:1px}
.txt-tb .vn button{border:1px solid #EBC4BF;background:#fff;color:#7A6064;border-radius:99px;padding:0 7px;font:inherit;font-size:.56rem;font-weight:800;cursor:pointer;line-height:1.55}
.txt-tb .vn button[aria-pressed="true"]{background:#E31414;border-color:#E31414;color:#fff}
.txt-pre{display:flex;align-items:center;gap:6px;margin:0;font-size:.58rem;font-weight:700;color:#7A6064;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txt-pre i{flex:none;width:5px;height:5px;border-radius:50%;background:#E31414}
.txt-ft{display:flex;align-items:center;gap:8px;padding-top:7px;border-top:1px dashed #F0D3D0}
.txt-ft .bc{flex:none;width:54px;height:16px;background:repeating-linear-gradient(90deg,#C8102E 0 2px,transparent 2px 3.5px,#C8102E 3.5px 4.3px,transparent 4.3px 6px,#C8102E 6px 8.5px,transparent 8.5px 9.5px);opacity:.85}
.txt-ft .rd{flex:1;display:flex;align-items:center;gap:6px;min-width:0}
.txt-ft .br{flex:1;height:4px;border-radius:9px;background:#F7E3E1;overflow:hidden}
.txt-ft .br i{display:block;height:100%;background:linear-gradient(90deg,#FF7A7A,#E31414);border-radius:9px}
.txt-ft small{font-size:.56rem;font-weight:800;color:#E31414;white-space:nowrap}
.txt-ft a{font-size:.56rem;font-weight:800;color:#9A7E82;white-space:nowrap}
.txt-ft button{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:0;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;cursor:pointer;padding:0}
.txt-ft button svg{width:12px;height:12px}
.txw{position:relative;background:#fff;border-radius:22px;border:1px solid #F1D9D6;padding:14px;box-shadow:0 16px 28px -24px rgba(227,20,20,.6);display:flex;flex-direction:column;gap:10px;overflow:hidden}
.txw::before{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:repeating-linear-gradient(135deg,#E31414 0 8px,#FFB3AE 8px 16px)}
.txw-hd{display:flex;align-items:center;gap:10px;padding:4px 2px 0}
.txw-ic{flex:none;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:1rem;box-shadow:0 6px 12px -6px rgba(227,20,20,.9)}
.txw-hd>span{flex:1;display:flex;flex-direction:column;min-width:0}
.txw-hd small{font-family:var(--f-mono);font-size:.54rem;font-weight:800;letter-spacing:.14em;word-spacing:-.3em;color:#E31414}
.txw-hd b{font-family:var(--f-display);font-size:1.05rem;line-height:1.2;color:#2B1A1F}
.txw-hd>em{flex:none;font-style:normal;font-family:var(--f-mono);font-size:.66rem;font-weight:800;color:#E31414;border:1.5px solid #F2A9A3;border-radius:99px;padding:2px 9px}
.txw-it{display:grid;grid-template-columns:58px 1fr 14px;align-items:center;gap:11px;width:100%;text-align:left;border:0;font:inherit;color:inherit;cursor:pointer;background:#FFF8F7;border-radius:16px;padding:10px 10px 10px 10px;box-shadow:inset 0 0 0 1px #F5DCD9}
.txw-it:active{transform:scale(.98)}
.txw-pg{display:flex;flex-direction:column;align-items:center;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1.5px #F0D3D0,0 6px 10px -8px rgba(120,10,10,.5);padding-bottom:4px;position:relative}
.txw-pg small{align-self:stretch;text-align:center;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;font-size:.56rem;font-weight:800;padding:3px 0 2px}
.txw-pg b{font-family:var(--f-display);font-size:1.5rem;line-height:1.05;color:#E31414;margin-top:2px}
.txw-pg span{font-size:.58rem;font-weight:800;color:#9A7E82}
.txw-rw{display:flex;flex-direction:column;gap:4px;min-width:0}
.txw-a{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;min-width:0}
.txw-a b{flex-basis:100%;font-size:.78rem;font-weight:800;color:#2B1A1F;line-height:1.35}
.txw-a .tg{font-style:normal;font-size:.56rem;font-weight:800;border-radius:6px;padding:1px 7px;background:#fff;color:#7A6064;box-shadow:inset 0 0 0 1px #EBC4BF}
.txw-a .tg.k-exam{background:#E31414;color:#fff;box-shadow:none}
.txw-a .tg.k-reg{background:#FFE3E0;color:#C8102E;box-shadow:none}
.txw-a .tm{font-style:normal;font-family:var(--f-mono);font-size:.6rem;font-weight:800;color:#E31414}
.txw-x{display:flex;align-items:center;gap:6px}
.txw-x i{flex:1;height:0;border-top:1.5px dashed #F2B3AE}
.txw-x em{flex:none;font-style:normal;font-size:.56rem;font-weight:800;color:#C8102E;background:#fff;border:1px solid #F2B3AE;border-radius:99px;padding:0 8px}
.txw-it.hard .txw-x i{border-top-color:#E31414}
.txw-it.hard .txw-x em{background:#E31414;border-color:#E31414;color:#fff}
.txw-tip{font-size:.62rem;font-weight:700;color:#9A7E82}
.txw-go{font-size:1.2rem;font-weight:800;color:#E9B9B4}
.txr{position:relative;margin-top:12px;background:#fff;border-radius:24px;padding:24px 14px 14px;border:1px solid #F1D9D6;box-shadow:0 18px 30px -24px rgba(227,20,20,.55)}
.txr-rings{position:absolute;left:26px;right:26px;top:-10px;display:flex;justify-content:space-between;pointer-events:none}
.txr-rings i{width:9px;height:22px;border-radius:6px;background:linear-gradient(90deg,#E9E2E2,#fff 45%,#D9CFCF);box-shadow:0 2px 3px rgba(120,0,0,.25)}
.txr-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:0 4px 12px;border-bottom:1.5px dashed #F2CFCB}
.txr-hd>span{display:flex;flex-direction:column;min-width:0}
.txr-hd small{font-family:var(--f-mono);font-size:.58rem;font-weight:800;letter-spacing:.12em;word-spacing:-.35em;color:#E31414;line-height:1.2;margin-bottom:6px}
.txr-hd b{font-family:var(--f-display);font-size:1.45rem;line-height:1.15;color:#2B1A1F}
.txr-hd em{font-style:normal;font-size:.68rem;color:#9A7E82;font-weight:700}
.txr-hd .txc-sw{margin-top:4px}
.txr-g{display:grid;grid-template-columns:repeat(4,1fr);gap:9px 8px;padding:14px 2px 4px}
.txr-p{position:relative;display:flex;flex-direction:column;align-items:center;border:0;padding:0 0 7px;font:inherit;cursor:pointer;background:#fff;border-radius:12px;box-shadow:0 0 0 1.5px #F0D3D0,0 6px 12px -10px rgba(120,10,10,.5);overflow:hidden;color:#2B1A1F;transition:transform .15s,box-shadow .15s;min-width:0}
.txr-p:active{transform:scale(.95)}
.txr-p .mh{align-self:stretch;text-align:center;background:#F7E1DE;color:#B07C80;font-size:.56rem;font-weight:800;letter-spacing:.06em;padding:3px 0 2px;position:relative}
.txr-p .mh::before,.txr-p .mh::after{content:"";position:absolute;top:-3px;width:4px;height:8px;border-radius:3px;background:#fff;box-shadow:0 1px 1px rgba(120,10,10,.25)}
.txr-p .mh::before{left:28%}.txr-p .mh::after{right:28%}
.txr-p .dn{font-family:var(--f-display);font-size:1.55rem;line-height:1.05;margin-top:4px;color:#C9A5A5}
.txr-p .dn.ic{display:grid;place-items:center;height:1.63rem}
.txr-p .dn.ic svg{width:22px;height:22px}
.txr-p .lb{font-size:.52rem;font-weight:800;color:#B07C80;letter-spacing:.02em}
.txr-p .nm{margin-top:4px;padding:3px 4px 0;border-top:1px dashed #F0D3D0;align-self:stretch;text-align:center;font-size:.62rem;font-weight:800;line-height:1.25;color:#7A6064;min-height:2.5em;flex:1;display:flex;align-items:center;justify-content:center}
.txr-p .ck{position:absolute;right:4px;top:19px;width:15px;height:15px;border-radius:50%;border:1.5px solid #EBC4BF;background:#fff}
.txr-p.on{box-shadow:0 0 0 2px #E31414,0 10px 16px -10px rgba(227,20,20,.8);transform:translateY(-2px) rotate(-1.5deg)}
.txr-p.on:nth-child(even){transform:translateY(-2px) rotate(1.5deg)}
.txr-p.on .mh{background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff}
.txr-p.on .dn{color:#E31414}
.txr-p.on .lb{color:#E31414}
.txr-p.on .nm{color:#2B1A1F;border-top-color:#F2B3AE}
.txr-p.on .ck{border-color:#E31414;background:#E31414}
.txr-p.on .ck::after{content:"";position:absolute;left:4.2px;top:1.6px;width:3.5px;height:7px;border:solid #fff;border-width:0 1.8px 1.8px 0;transform:rotate(45deg)}
.txr-p.past{opacity:.55}
.txr-p.txr-act{background:linear-gradient(170deg,#FF7A7A 0%,#F24A4A 50%,#E31414 100%)!important;box-shadow:0 10px 16px -10px rgba(227,20,20,.9)!important;border:0!important}
.txr-p.txr-act .mh{background:none;color:#fff;border-bottom:1px dashed rgba(255,255,255,.45)}
.txr-p.txr-act .mh::before,.txr-p.txr-act .mh::after{background:#FFE3E0}
.txr-p.txr-act .dn,.txr-p.txr-act .lb,.txr-p.txr-act .nm{color:#fff}
.txr-p.txr-act .nm{border-top-color:rgba(255,255,255,.45)}
.txr-ft{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:8px;margin-top:10px;padding:10px 4px 0;border-top:1.5px dashed #F2CFCB}
.txr-ft .cnt{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:4px 6px;border-radius:10px;background:#FFF1F0}
.txr-ft .cnt b{font-family:var(--f-display);font-size:1.15rem;line-height:1.1;color:#E31414}
.txr-ft .cnt small{font-size:.5rem;font-weight:800;color:#9A7E82;white-space:nowrap}
.txr-ft .nx{display:flex;flex-direction:column;min-width:0;padding-left:4px}
.txr-ft .nx small{font-size:.56rem;font-weight:800;color:#9A7E82}
.txr-ft .nx em{font-style:normal;font-size:.72rem;font-weight:800;color:#2B1A1F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.txr-note{margin:10px 2px 0;padding:8px 11px;border-radius:10px;background:#FFF1F0;border-left:3px solid #E31414;font-size:.68rem;font-weight:700;color:#C8102E;line-height:1.45}
.txr-note.soft{border-left-color:#F2B3AE;color:#9A7E82;background:#FFF8F7}
#txc-box>.sec{margin-top:26px}
#txc-box>.sec:first-child{margin-top:0}
.txc-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:0 2px 10px}
.txc-hd>span{display:flex;flex-direction:column;min-width:0}
.txc-hd small{font-size:.72rem;font-weight:700;color:#9A7E82}
.txc-hd b{font-family:var(--f-display);font-size:1.35rem;color:#2B1A1F;line-height:1.2}
.txc-sw{flex:none;display:flex;align-items:center;gap:7px;border:1.5px solid #EBC4BF;background:#fff;border-radius:99px;padding:5px 11px 5px 6px;font:inherit;font-size:.7rem;font-weight:800;color:#7A6064;cursor:pointer}
.txc-sw i{width:26px;height:15px;border-radius:99px;background:#EBD3D0;position:relative;transition:background .2s}
.txc-sw i::after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:transform .2s;box-shadow:0 1px 2px rgba(120,10,10,.3)}
.txc-sw.on{border-color:#E31414;color:#E31414}.txc-sw.on i{background:#E31414}.txc-sw.on i::after{transform:translateX(11px)}
.txc-path{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}
.txc-path button{display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:1.5px solid #EBC4BF;background:#fff;border-radius:14px;padding:9px 11px 9px 34px;font:inherit;cursor:pointer;position:relative;color:#2B1A1F}
.txc-path button::before{content:"";position:absolute;left:11px;top:11px;width:15px;height:15px;border-radius:50%;border:1.5px solid #E9B9B4;background:#fff}
.txc-path button[aria-pressed="true"]{border-color:#E31414;background:#FFF4F3}
.txc-path button[aria-pressed="true"]::before{background:radial-gradient(circle at 40% 35%,#FF7A7A,#E31414);border-color:#E31414;box-shadow:inset 0 0 0 2.5px #fff}
.txc-path b{font-size:.84rem;font-weight:800}
.txc-path small{font-size:.62rem;color:#9A7E82;line-height:1.3}
.txc-pf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;padding:8px 8px 8px 12px;border-radius:12px;background:#FFF1F0}
.txc-pf span{font-size:.7rem;font-weight:700;color:#7A6064}
.txc-pf button,.txc-ck .txc-ac button{display:inline-flex;align-items:center;gap:5px;border:0;border-radius:99px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;font:inherit;font-size:.68rem;font-weight:800;padding:6px 11px;cursor:pointer;white-space:nowrap;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txc-pf button svg,.txc-ck .txc-ac button svg,.txc-tk .txc-ft button svg{width:14px;height:14px}
.txc-tip{margin:8px 2px 0;font-size:.7rem;color:#E31414;font-weight:700}
.txc-warn{display:flex;flex-direction:column;gap:6px;border:1.5px solid #F2A9A3;background:#FFF6F5;border-radius:16px;padding:12px}
.txc-warn>b{font-size:.84rem;color:#E31414}
.txc-warn button{display:grid;grid-template-columns:86px 1fr;gap:1px 8px;text-align:left;border:0;background:#fff;border-radius:10px;padding:7px 10px;font:inherit;cursor:pointer}
.txc-warn button span{grid-row:span 2;font-family:var(--f-mono);font-size:.68rem;font-weight:800;color:#E31414;align-self:center}
.txc-warn em{font-style:normal;font-size:.74rem;font-weight:800;color:#2B1A1F}
.txc-warn small{font-size:.64rem;color:#9A7E82}
.txc-cl{display:flex;flex-direction:column;gap:8px}
.txc-ck{border:1.5px solid #EBC4BF;background:#fff;border-radius:16px;padding:0 12px;overflow:hidden}
.txc-ck[open]{border-color:#F2A9A3;box-shadow:0 12px 22px -18px rgba(227,20,20,.6)}
.txc-ck summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;cursor:pointer}
.txc-ck summary::-webkit-details-marker{display:none}
.txc-ck .txc-r{display:flex;flex-direction:column;min-width:0}
.txc-ck .txc-r b{font-size:.88rem;font-weight:800;color:#2B1A1F}
.txc-ck .txc-r small{font-size:.64rem;color:#9A7E82;font-weight:700;white-space:pre}
.txc-ck .txc-p{flex:none;font-family:var(--f-mono);font-size:.8rem;font-weight:800;color:#E31414;border:1.5px solid #F2A9A3;border-radius:99px;padding:2px 9px}
.txc-ck .txc-p.ok{background:#E31414;color:#fff;border-color:#E31414}
.txc-ck>.txc-bar{display:block;height:5px;border-radius:9px;background:#F7E3E1;overflow:hidden;margin-bottom:8px}
.txc-ck>.txc-bar i{display:block;height:100%;background:linear-gradient(90deg,#FF7A7A,#E31414);border-radius:9px}
.txc-ck ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.txc-ck li+li{border-top:1px dashed #F0D6D3}
.txc-ck li button{display:flex;align-items:flex-start;gap:9px;width:100%;text-align:left;border:0;background:none;padding:8px 0;font:inherit;font-size:.78rem;color:#2B1A1F;cursor:pointer;line-height:1.4}
.txc-ck li button i{flex:none;width:18px;height:18px;margin-top:1px;border-radius:5px;border:1.5px solid #E9B9B4;background:#fff;position:relative}
.txc-ck li button[aria-pressed="true"] i{background:#E31414;border-color:#E31414}
.txc-ck li button[aria-pressed="true"] i::after{content:"";position:absolute;left:5px;top:1.5px;width:4px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.txc-ck li button[aria-pressed="true"] span{color:#9A7E82;text-decoration:line-through;text-decoration-color:rgba(227,20,20,.5)}
.txc-ck .txc-ac{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:8px 0 12px}
.txc-ck .txc-ac .txc-tg{font-size:.6rem;font-weight:800;color:#B07C80;border:1px solid #EBC4BF;border-radius:6px;padding:1px 6px}
.txc-ck .txc-ac a{font-size:.66rem;font-weight:800;color:#E31414}
.txc-ck .txc-ac .txc-go{background:#fff!important;color:#E31414!important;border:1.5px solid #F2A9A3!important;box-shadow:none!important}
.txc-rd{display:flex;align-items:center;gap:6px;margin-top:5px}
.txc-rd i{display:block;height:5px;max-width:90px;flex:0 0 90px;border-radius:9px;background:linear-gradient(90deg,#FF7A7A,#E31414);box-shadow:0 0 0 1px #F7D5D2 inset}
.txc-rd{position:relative}
.txc-rd::before{content:"";position:absolute;left:0;top:50%;width:90px;height:5px;margin-top:-2.5px;border-radius:9px;background:#F7E3E1;z-index:-1}
.txc-rd em{font-style:normal;font-size:.64rem;font-weight:800;color:#E31414}
.agenda .txc-src{font-style:normal;margin-left:6px;font-size:.58rem;font-weight:800;color:#B07C80;border:1px solid #EBC4BF;border-radius:5px;padding:0 5px;white-space:nowrap}
.agenda .txc-src.p{color:#E31414;border-color:#F2A9A3}
.agenda li.txc-dim{opacity:.42}
.cxr-trk em.txc-now{z-index:2}
.txc-sw2{border:1.5px solid #EBC4BF;background:#fff;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
.txc-sw2 .txc-w{margin:0;font-size:.74rem;color:#7A6064;background:#FFF1F0;border-radius:12px;padding:10px 12px;line-height:1.5}
.txc-sw2 .txc-w b{display:block;color:#E31414;font-size:.84rem}
.txc-sw2 .txc-st{display:flex;flex-direction:column;gap:8px}
.txc-sw2 .txc-st>div{display:grid;grid-template-columns:26px 1fr;gap:0 9px}
.txc-sw2 .txc-st em{grid-row:span 2;width:24px;height:24px;border-radius:50%;background:#E31414;color:#fff;display:grid;place-items:center;font-style:normal;font-size:.72rem;font-weight:800}
.txc-sw2 .txc-st b{font-size:.82rem;color:#2B1A1F}
.txc-sw2 .txc-st small{font-size:.68rem;color:#7A6064;line-height:1.45}
.txc-sw2 .txc-ps{margin:0;font-size:.64rem;color:#9A7E82}
.txc-sw2>a{align-self:flex-start;font-size:.72rem;font-weight:800;color:#E31414}
.txc-swl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.txc-swl button{display:flex;flex-direction:column;align-items:flex-start;width:100%;border:1px solid #EBC4BF;border-radius:10px;background:#FFF8F7;padding:7px 10px;font:inherit;cursor:pointer;text-align:left}
.txc-swl b{font-size:.68rem;color:#E31414}.txc-swl span{font-size:.78rem;font-weight:800;color:#2B1A1F}
`;

/* ================= เส้นทางอาชีพ: ฟังก์ชันเสริม ================= */
var CR_ADD=[
 {c:{id:'local',sec:'gov',t:'นักพัฒนาสังคมในท้องถิ่น',w:'อบต. เทศบาล อบจ. สำนักงานเขต',d:'ดูแลสวัสดิการของคนในพื้นที่ ตั้งแต่เบี้ยยังชีพจนถึงงานพัฒนาชุมชน',lic:0,ic:'<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>',
  job:['รับลงทะเบียนและจ่ายเบี้ยยังชีพผู้สูงอายุ คนพิการ และผู้ป่วยเอดส์','สำรวจข้อมูลครัวเรือนเปราะบางในพื้นที่','จัดโครงการพัฒนาอาชีพ กลุ่มสตรี และเยาวชน','ประสานความช่วยเหลือเมื่อเกิดภัยพิบัติ'],
  day:[['08:30','รับคำขอสวัสดิการและเรื่องร้องเรียนที่สำนักงาน'],['10:00','ลงพื้นที่เยี่ยมบ้านผู้สูงอายุที่อยู่ลำพัง'],['13:30','ประชุมกรรมการชุมชนเรื่องโครงการฝึกอาชีพ'],['15:30','ทำทะเบียนและรายงานส่งอำเภอ']],
  skill:['การทำงานกับชุมชน','การเขียนโครงการ','ระเบียบงานท้องถิ่นและงานเอกสาร','การประสานงานหลายหน่วยงาน'],
  tip:'ถ้าถูกถามเรื่องเป้าหมาย เล่าได้ว่าอยากกลับไปพัฒนาบ้านเกิด เพราะงานท้องถิ่นอยู่ใกล้ชีวิตคนที่สุด ทำแล้วเห็นผลกับคนในชุมชนจริง'},
  x:{about:'ทำงานในองค์กรปกครองส่วนท้องถิ่นใกล้บ้าน เป็นด่านแรกที่ชาวบ้านมาหาเมื่อมีเรื่องสวัสดิการ งานมีทั้งเอกสารในสำนักงานและการลงพื้นที่ ทำไปสักพักจะรู้จักคนในชุมชนแทบทุกบ้าน',
  client:['ผู้สูงอายุและคนพิการในพื้นที่','ครัวเรือนรายได้น้อย','กลุ่มสตรีและเยาวชน','ผู้ประสบภัย'],tool:['การพัฒนาชุมชน (Community Development)','การทำแผนพัฒนาท้องถิ่น','การสำรวจข้อมูลชุมชน','การทำงานแบบมีส่วนร่วม'],
  fit:['อยากทำงานใกล้บ้าน','ชอบพูดคุยกับผู้คน','จัดการงานเอกสารได้ดี'],chall:['เอกสารและระเบียบเยอะ','งบประมาณจำกัด','ต้องรับความคาดหวังของคนในพื้นที่'],
  joy:'เดินผ่านตลาดแล้วมีป้าที่เคยช่วยเรื่องเบี้ยยังชีพทักทาย รู้เลยว่างานเราไปถึงคนจริง ๆ',
  path:['เรียนวิชาการพัฒนาชุมชนและฝึกงานในพื้นที่','สอบท้องถิ่นตามประกาศ หรือสมัครพนักงานจ้างของ อปท.','บรรจุในตำแหน่งนักพัฒนาชุมชนหรือตำแหน่งที่ใกล้เคียง']}},
 {c:{id:'child',sec:'ngo',t:'นักสังคมสงเคราะห์ในมูลนิธิและบ้านพักเด็ก',w:'มูลนิธิเด็ก บ้านพักฉุกเฉิน ศูนย์คุ้มครองเด็ก',d:'ดูแลเด็กที่ต้องได้รับการคุ้มครอง ให้กลับไปมีชีวิตที่ปลอดภัย',lic:1,ic:'<circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0112 0v3"/><path d="M3 12l3-2M21 12l-3-2"/>',
  job:['รับเด็กเข้าบ้านพักและประเมินความต้องการ','วางแผนการดูแลเด็กเป็นรายคน','ทำงานกับครอบครัวเพื่อเตรียมเด็กกลับบ้าน','ติดตามเด็กหลังกลับสู่ครอบครัวหรือชุมชน'],
  day:[['08:00','ดูความเรียบร้อยของเด็ก ๆ ก่อนไปโรงเรียน'],['10:00','ประชุมเคสกับนักจิตวิทยาและครู'],['13:00','เยี่ยมบ้านครอบครัวเด็ก ประเมินความพร้อม'],['16:00','บันทึกพัฒนาการเด็กและวางแผนสัปดาห์ถัดไป']],
  skill:['การประเมินความเสี่ยงของเด็ก','การสื่อสารกับเด็กตามวัย','การทำงานกับครอบครัว','ความรู้กฎหมายคุ้มครองเด็ก'],
  tip:'ถ้าเล่าเรื่องนี้ในสัมภาษณ์ เน้นว่าเป้าหมายคือให้เด็กได้กลับไปอยู่กับครอบครัวที่ปลอดภัย ไม่ใช่ให้เด็กอยู่ในสถานสงเคราะห์ไปตลอด'},
  x:{about:'ทำงานกับเด็กที่ถูกทอดทิ้ง ถูกทำร้าย หรือครอบครัวดูแลไม่ได้ งานไม่ได้จบแค่ให้ที่พัก แต่ต้องช่วยให้เด็กฟื้นตัว ได้เรียนต่อ และหาทางให้เด็กกลับไปอยู่กับครอบครัวหรือครอบครัวทดแทนที่ปลอดภัย',
  client:['เด็กที่ถูกทารุณกรรมหรือถูกทอดทิ้ง','เด็กเร่ร่อนและเด็กไร้สัญชาติ','แม่วัยรุ่นและลูก','ครอบครัวอุปถัมภ์'],tool:['หลักประโยชน์สูงสุดของเด็ก','การจัดการรายกรณี (Case Management)','การดูแลที่เข้าใจบาดแผลทางใจ (Trauma-Informed Care)','การทำงานกับครอบครัว'],
  fit:['รักเด็กและอดทน','หนักแน่นเมื่อเจอเรื่องสะเทือนใจ','ชอบเห็นพัฒนาการระยะยาว'],chall:['เจอเรื่องรุนแรงบ่อย ต้องดูแลใจตัวเอง','เงินทุนขององค์กรไม่แน่นอน','บางเคสใช้เวลาหลายปี'],
  joy:'เด็กที่วันแรกไม่ยอมพูดกับใคร เรียนจบแล้วกลับมาเยี่ยมพร้อมรอยยิ้ม',
  path:['ฝึกงานในมูลนิธิหรือบ้านพักเด็กระหว่างเรียน','ขอรับใบอนุญาต สค.ร','สมัครงานตามประกาศของมูลนิธิหรือองค์กร']}},
 {c:{id:'intl',sec:'ngo',t:'งานในองค์กรระหว่างประเทศ',w:'หน่วยงานสหประชาชาติ องค์กรพัฒนาเอกชนระหว่างประเทศ',d:'ทำงานประเด็นข้ามพรมแดน เช่น ผู้ลี้ภัย แรงงานข้ามชาติ และการค้ามนุษย์',lic:0,ic:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  job:['ช่วยเหลือผู้ลี้ภัยและผู้พลัดถิ่นในพื้นที่ชายแดน','ทำงานประเด็นแรงงานข้ามชาติและการค้ามนุษย์','เก็บข้อมูลและเขียนรายงานเป็นภาษาอังกฤษ','ประสานงานระหว่างรัฐ องค์กร และชุมชน'],
  day:[['09:00','ประชุมออนไลน์กับทีมต่างประเทศ'],['11:00','ลงพื้นที่ศูนย์พักพิง คุยกับผู้รับบริการผ่านล่าม'],['14:00','ประสานหน่วยงานรัฐเรื่องการส่งต่อ'],['16:30','เขียนรายงานภาษาอังกฤษส่งสำนักงานภูมิภาค']],
  skill:['ภาษาอังกฤษ','การทำงานข้ามวัฒนธรรม','การเขียนรายงานและโครงการ','หลักสิทธิมนุษยชน'],
  tip:'ถ้าเล่าเป้าหมายนี้ บอกด้วยว่ากำลังฝึกภาษาอังกฤษอยู่อย่างไร กรรมการจะเห็นว่าเราเตรียมตัวจริง ไม่ใช่แค่ฝัน'},
  x:{about:'ทำงานกับประเด็นที่ใหญ่กว่าประเทศเดียว ทั้งผู้ลี้ภัย คนไร้รัฐ แรงงานข้ามชาติ และผู้เสียหายจากการค้ามนุษย์ ส่วนใหญ่ใช้ภาษาอังกฤษทุกวันและทำงานกับคนหลายชาติ',
  client:['ผู้ลี้ภัยและผู้พลัดถิ่น','แรงงานข้ามชาติ','ผู้เสียหายจากการค้ามนุษย์','คนไร้รัฐไร้สัญชาติ'],tool:['หลักสิทธิมนุษยชน','การคุ้มครองทางสังคม (Social Protection)','การบริหารโครงการ','การทำงานข้ามวัฒนธรรม'],
  fit:['ชอบภาษาและวัฒนธรรมต่างประเทศ','ปรับตัวเก่ง','สนใจประเด็นระดับโลก'],chall:['แข่งขันสูง หลายตำแหน่งขอประสบการณ์','สัญญาจ้างเป็นช่วงโครงการ','บางพื้นที่ห่างไกลหรือมีความเสี่ยง'],
  joy:'ได้ช่วยให้ครอบครัวที่ต้องหนีจากบ้านเกิดมีที่อยู่ปลอดภัย และลูกได้เข้าเรียน',
  path:['ฝึกภาษาอังกฤษและฝึกงานกับองค์กรระหว่างประเทศ','เริ่มจากอาสาสมัครหรือผู้ช่วยโครงการ','เรียนต่อปริญญาโทด้านการพัฒนาหรือสิทธิมนุษยชนเพื่อเติบโต']}},
 {c:{id:'elder',sec:'pri',t:'งานดูแลผู้สูงอายุและการดูแลระยะยาว',w:'ศูนย์ดูแลผู้สูงอายุ เนอร์สซิ่งโฮม บริษัทดูแลที่บ้าน',d:'วางแผนให้ผู้สูงอายุมีคุณภาพชีวิตที่ดี และครอบครัวไม่หมดแรง',lic:0,ic:'<circle cx="10" cy="5" r="2.5"/><path d="M10 8v6l-3 7M10 14l3 7M10 10l4 2M17 9v12"/>',
  job:['ประเมินความต้องการของผู้สูงอายุและครอบครัวแรกรับ','วางแผนการดูแลร่วมกับพยาบาลและนักกายภาพบำบัด','จัดกิจกรรมกลุ่มและกิจกรรมกระตุ้นความจำ','ให้คำปรึกษาครอบครัวเรื่องการดูแลและสิทธิสวัสดิการ'],
  day:[['08:30','ประชุมทีมดูแลประจำวัน'],['10:00','นำกิจกรรมกลุ่มกระตุ้นความจำ'],['13:00','คุยกับลูกหลานที่จะพาผู้สูงอายุเข้ามาใหม่'],['15:30','ปรับแผนการดูแลและบันทึกรายงาน']],
  skill:['การประเมินผู้สูงอายุ','การออกแบบกิจกรรมกลุ่ม','การให้คำปรึกษาครอบครัว','การสื่อสารกับผู้มีภาวะสมองเสื่อม'],
  tip:'ประเทศไทยเข้าสู่สังคมสูงวัยแล้ว ถ้าถูกถามว่าทำไมเลือกงานนี้ เชื่อมกับเรื่องนี้ได้ และเล่าประสบการณ์ดูแลผู้สูงอายุในบ้านถ้ามี'},
  x:{about:'งานนี้โตเร็วมากเพราะผู้สูงอายุเพิ่มขึ้นทุกปี นักสังคมสงเคราะห์ช่วยมองผู้สูงอายุให้ครบทั้งสุขภาพ จิตใจ ครอบครัว และสิทธิ ไม่ใช่ดูแลแค่ร่างกาย',
  client:['ผู้สูงอายุที่มีภาวะพึ่งพิง','ผู้มีภาวะสมองเสื่อม','ผู้ดูแลในครอบครัว','ผู้สูงอายุที่อยู่ลำพัง'],tool:['การดูแลระยะยาว (Long-term Care)','การดูแลที่ยึดบุคคลเป็นศูนย์กลาง','การประเมินความสามารถในชีวิตประจำวัน','การดูแลแบบประคับประคอง'],
  fit:['ใจเย็นและช่างสังเกต','ชอบคุยกับผู้สูงอายุ','ทำงานเป็นทีมได้'],chall:['ต้องรับมือกับความเสื่อมถอยและการจากลา','ครอบครัวมีความคาดหวังสูง','บางที่ทำงานเป็นกะ'],
  joy:'คุณยายที่ไม่ยอมออกจากห้อง เริ่มมาร่วมร้องเพลงกับเพื่อนทุกเช้า',
  path:['ฝึกงานในศูนย์ดูแลผู้สูงอายุหรือโรงพยาบาล','หาความรู้เพิ่มเรื่องการดูแลระยะยาวและภาวะสมองเสื่อม','สมัครงานกับศูนย์ดูแลหรือบริษัทดูแลที่บ้าน']}},
 {c:{id:'media',sec:'pri',t:'นักสื่อสารประเด็นสังคม',w:'สำนักข่าว สื่อออนไลน์ ฝ่ายสื่อสารขององค์กรสังคม',d:'เล่าเรื่องปัญหาสังคมให้คนทั่วไปเข้าใจ และอยากลงมือช่วย',lic:0,ic:'<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
  job:['ทำเนื้อหาประเด็นสังคม ทั้งบทความ วิดีโอ และอินโฟกราฟิก','สัมภาษณ์ผู้ได้รับผลกระทบโดยรักษาศักดิ์ศรีและความเป็นส่วนตัว','วางแผนแคมเปญรณรงค์ร่วมกับองค์กร','ตรวจข้อมูลให้ถูกต้องก่อนเผยแพร่'],
  day:[['09:30','ประชุมทีมเลือกประเด็นของสัปดาห์'],['11:00','สัมภาษณ์ผู้เชี่ยวชาญและผู้ได้รับผลกระทบ'],['14:00','เขียนบทและตรวจข้อมูล'],['16:30','ทำงานกับกราฟิกเพื่อปิดชิ้นงาน']],
  skill:['การเขียนและเล่าเรื่อง','จริยธรรมการนำเสนอเรื่องของคนเปราะบาง','การตรวจสอบข้อมูล','การใช้สื่อออนไลน์'],
  tip:'ถ้าชอบทำคอนเทนต์ เล่าได้ว่าอยากใช้ความรู้สังคมสงเคราะห์ช่วยให้การนำเสนอเรื่องคนเปราะบางไม่ซ้ำเติมเขา กรรมการจะเห็นความเชื่อมโยงกับวิชาชีพ'},
  x:{about:'คนจบสังคมสงเคราะห์เข้าใจปัญหาสังคมลึกกว่าคนทั่วไป จึงเล่าเรื่องได้ถูกต้องและไม่ซ้ำเติมผู้ได้รับผลกระทบ เหมาะกับคนที่ชอบเขียน ชอบเล่าเรื่อง และอยากให้สังคมเห็นปัญหาที่ถูกมองข้าม',
  client:['ผู้อ่านและผู้ชมทั่วไป','องค์กรด้านสังคม','ผู้ได้รับผลกระทบที่อยากส่งเสียง','ผู้กำหนดนโยบาย'],tool:['การสื่อสารเพื่อการเปลี่ยนแปลงทางสังคม','จริยธรรมสื่อ','การเล่าเรื่อง (Storytelling)','การวางแผนแคมเปญ'],
  fit:['ชอบเขียนหรือทำคอนเทนต์','ช่างสงสัยและชอบหาข้อมูล','อยากให้เสียงของคนตัวเล็กดังขึ้น'],chall:['ต้องแข่งกับเวลาและกระแส','ต้องระวังไม่ละเมิดสิทธิของผู้ให้ข้อมูล','รายได้ช่วงแรกขึ้นกับองค์กร'],
  joy:'บทความชิ้นเดียวทำให้คนอ่านช่วยกันบริจาคจนชุมชนมีศูนย์เด็กเล็ก',
  path:['ฝึกเขียนและทำผลงานของตัวเองตั้งแต่ระหว่างเรียน','ฝึกงานกับสื่อหรือฝ่ายสื่อสารขององค์กรสังคม','สมัครงานพร้อมแฟ้มผลงาน']}}
];
var CR_Q2=[
 ['ชอบทำงานแบบไหนมากกว่ากัน',[['ช่วยเหลือทีละคนอย่างลึกซึ้ง',{med:2,mental:2,just:1,elder:1}],['ลงพื้นที่ ทำงานกับชุมชน',{local:2,ngo:2,msdhs:1,child:1}],['วิเคราะห์ข้อมูล เปลี่ยนระบบ',{policy:3,intl:1,csr:1}],['เล่าเรื่องให้คนเข้าใจปัญหา',{media:3,csr:1}]]],
 ['อยากทำงานกับใครมากที่สุด',[['ผู้ป่วยและครอบครัว',{med:3,mental:1,elder:1}],['เด็กและวัยรุ่น',{school:2,child:2,just:1,msdhs:1}],['ผู้สูงอายุ',{elder:3,msdhs:2,local:1}],['คนทั่วไปหรือสังคมวงกว้าง',{csr:2,policy:1,media:2,intl:1}]]],
 ['สภาพแวดล้อมการทำงานที่ชอบ',[['หน่วยงานรัฐที่มั่นคง',{msdhs:2,just:2,local:2,med:1,school:1}],['องค์กรยืดหยุ่น ได้ทำตามอุดมการณ์',{ngo:3,child:2,mental:1}],['บริษัทหรือธุรกิจ',{csr:2,elder:2,media:1}],['องค์กรนานาชาติหรือสถาบันวิชาการ',{intl:3,policy:2}]]],
 ['เวลาเพื่อนมีปัญหา เรามักเป็นคนที่',[['รับฟังและอยู่ข้าง ๆ',{mental:3,med:1,school:1}],['ช่วยหาคนหรือที่ที่ช่วยได้',{med:2,msdhs:2,local:2,child:1}],['ชวนคิดว่าต้นเหตุจริงคืออะไร',{policy:3,intl:1,just:1}],['ชวนคนอื่นมาช่วยกัน',{ngo:2,csr:2,media:2}]]],
 ['ทักษะที่มั่นใจที่สุด',[['ภาษาอังกฤษ',{intl:3,policy:1}],['คุยกับคนแปลกหน้าได้สบาย',{local:2,msdhs:1,elder:1,ngo:1}],['เขียนและเล่าเรื่อง',{media:3,policy:1}],['ใจเย็น อยู่กับความทุกข์ของคนอื่นได้',{med:2,mental:2,just:1,child:1}]]],
 ['งานแบบไหนที่รับได้',[['เคสฉุกเฉินหรือทำงานเป็นกะ',{med:2,child:2,just:1}],['เดินทางลงพื้นที่บ่อย',{local:2,ngo:2,intl:1,msdhs:1}],['งานเอกสารและข้อมูลเยอะ',{policy:2,csr:1,just:1}],['งานที่เกี่ยวกับกฎหมายและศาล',{just:3,child:1}]]],
 ['อยากเห็นผลงานของตัวเองเป็นแบบไหน',[['ชีวิตคนหนึ่งคนดีขึ้น',{med:2,mental:2,school:1,elder:1}],['ชุมชนเข้มแข็งขึ้น',{local:3,ngo:2}],['นโยบายเปลี่ยน',{policy:3,intl:1}],['สังคมตื่นรู้',{media:3,csr:1}]]]
];
var CR_PAY={gov:'ข้าราชการวุฒิปริญญาตรี แรกบรรจุไม่น้อยกว่า 18,000 บาท ตามมติ ครม. มีผลตั้งแต่ 1 พ.ค. 2568 ส่วนพนักงานราชการและพนักงานจ้างได้ตามประกาศของแต่ละหน่วยงาน',pri:'ขึ้นกับองค์กรและประสบการณ์ ดูจากประกาศรับสมัครจริงหรือถามรุ่นพี่ที่ทำงานอยู่',ngo:'ขึ้นกับองค์กรและแหล่งทุนของโครงการ ดูจากประกาศรับสมัครจริงหรือถามรุ่นพี่ที่ทำงานอยู่'};
var CR_ROLE={med:'นักสังคมสงเคราะห์ในโรงพยาบาล',just:'นักสังคมสงเคราะห์ในกระบวนการยุติธรรม',msdhs:'นักสังคมสงเคราะห์ที่ดูแลเด็ก ครอบครัว และผู้สูงอายุ',school:'นักสังคมสงเคราะห์ในโรงเรียน',ngo:'นักพัฒนาในองค์กรไม่แสวงหากำไร',csr:'คนทำงานด้านความรับผิดชอบต่อสังคมในองค์กร',policy:'นักวิจัยและนักนโยบายสังคม',mental:'คนทำงานให้คำปรึกษาด้านสุขภาพจิต',local:'นักพัฒนาชุมชนในท้องถิ่น',child:'นักสังคมสงเคราะห์ในมูลนิธิที่ดูแลเด็ก',intl:'คนทำงานในองค์กรระหว่างประเทศ',elder:'นักสังคมสงเคราะห์ที่ดูแลผู้สูงอายุ',media:'นักสื่อสารประเด็นสังคม'};
var CR_VOICES=[]; /* เสียงจากรุ่นพี่: {n:'ชื่อ',r:'บทบาท',q:'คำพูด'} ใส่เมื่อได้ข้อความจริง */
var CR_YEARS=[['ปี 1','รู้จักวิชาชีพ','วิชาศึกษาทั่วไปของมหาวิทยาลัย กับวิชาพื้นฐาน เช่น ความรู้เบื้องต้นทางสังคมสงเคราะห์และสวัสดิการสังคม'],['ปี 2','เรียนวิธีทำงาน','ทฤษฎีพฤติกรรมมนุษย์ และวิธีทำงานกับบุคคล กลุ่ม และชุมชน เริ่มฝึกภาคปฏิบัติครั้งแรก'],['ปี 3','เลือกทางที่ชอบ','เรียนวิชาเฉพาะด้าน เช่น การแพทย์ เด็กและครอบครัว หรือกระบวนการยุติธรรม แล้วฝึกในหน่วยงานจริง'],['ปี 4','ลงสนามเต็มตัว','ฝึกภาคปฏิบัติเต็มรูปแบบ ทำสัมมนาหรือวิจัย และเตรียมขอรับใบอนุญาตหลังจบ']];
function crAdd(){try{if(typeof CAREERS==='undefined')return;CR_ADD.forEach(function(o){if(!CAREERS.some(function(c){return c.id===o.c.id})){CAREERS.push(o.c);CR_X[o.c.id]=o.x}});
 var ord={gov:0,ngo:1,pri:2};CAREERS.sort(function(a,b){return ord[a.sec]-ord[b.sec]});
 if(typeof CR_QUIZ!=='undefined'&&CR_QUIZ.length!==CR_Q2.length){CR_QUIZ.length=0;CR_Q2.forEach(function(q){CR_QUIZ.push(q)})}}catch(e){}}
function crScores(){var V0=G('V')||{},qa=V0.crq||[],sc={},mx={};CR_QUIZ.forEach(function(q,i){var m={};q[1].forEach(function(o){for(var k in o[1])m[k]=Math.max(m[k]||0,o[1][k])});for(var k in m)mx[k]=(mx[k]||0)+m[k];var a=qa[i];if(a!=null&&q[1][a])for(var k2 in q[1][a][1])sc[k2]=(sc[k2]||0)+q[1][a][1][k2]});
 return CAREERS.map(function(c){return {c:c,s:sc[c.id]||0,p:mx[c.id]?Math.min(99,Math.round((sc[c.id]||0)/mx[c.id]*100)):0}}).sort(function(a,b){return b.s-a.s||b.p-a.p})}
function crMap(top){var V0=G('V')||{},S={gov:[],ngo:[],pri:[]};CAREERS.forEach(function(c){S[c.sec].push(c)});var Y={gov:28,ngo:70,pri:112},T={gov:'ภาครัฐ',ngo:'ประชาสังคม',pri:'เอกชน'},col={gov:'#fff',ngo:'#FFD1CC',pri:'#FFA8A0'};
 var g='';['gov','ngo','pri'].forEach(function(k){var L=S[k],y=Y[k],x0=150,x1=304;g+='<text x="'+((x0+x1)/2)+'" y="'+(y-11)+'" text-anchor="middle" class="lb">'+T[k]+' '+L.length+'</text>';
  L.forEach(function(c,i){var x=L.length===1?x1:x0+(x1-x0)*(i/(L.length-1)),on=V0.cr===c.id,tp=top&&top.indexOf(c.id)>-1;g+='<g class="st'+(on?' on':'')+(tp?' tp':'')+'" data-txc="cr-st" data-v="'+c.id+'" role="button" aria-label="'+esc(c.t)+'"><circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="12" class="hit"/>'+(tp?'<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="10" class="pl"/>':'')+'<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="'+(on?7.5:5.5)+'" class="dt"/></g>'})});
 return '<svg class="cr-map txm" viewBox="0 0 320 132" aria-label="แผนที่เส้นทางอาชีพ"><g fill="none" stroke-linecap="round"><path d="M30 70H96C120 70 120 28 146 28H304" stroke="'+col.gov+'" stroke-width="6"/><path d="M96 70H304" stroke="'+col.ngo+'" stroke-width="6"/><path d="M96 70C120 70 120 112 146 112H304" stroke="'+col.pri+'" stroke-width="6"/></g>'
  +'<circle cx="30" cy="70" r="13" fill="#fff"/><path d="M23 68l7-4 7 4-7 4z M26 70v4c2 1.4 6 1.4 8 0v-4" fill="#E31414" stroke="#E31414" stroke-width="1.2" stroke-linejoin="round"/><text x="30" y="100" text-anchor="middle" class="lb">จบ ป.ตรี</text>'+g+'</svg>'}
function crOverlay(html){var o=document.getElementById('txcr-ov');if(o)o.remove();o=document.createElement('div');o.id='txcr-ov';o.innerHTML='<div class="bk" data-txc="cr-close"></div><div class="pn"><button class="x" data-txc="cr-close" aria-label="ปิด">×</button>'+html+'</div>';document.body.appendChild(o);document.body.style.overflow='hidden'}
function crClose(){var o=document.getElementById('txcr-ov');if(o)o.remove();document.body.style.overflow=''}
function crLicHTML(){return '<div class="txo-hd"><small>LICENSE</small><b>ใบอนุญาต สค.ร</b><em>นักสังคมสงเคราะห์รับอนุญาต ตาม พ.ร.บ.วิชาชีพสังคมสงเคราะห์ พ.ศ. 2556</em></div>'
 +'<ol class="txo-st"><li><em>1</em><b>เรียนจบปริญญาตรีสังคมสงเคราะห์ศาสตร์</b><small>จากหลักสูตรที่สภาวิชาชีพรับรอง</small></li><li><em>2</em><b>สอบข้อเขียน 2 วิชา</b><small>หลักคิด ปรัชญา จริยธรรม กับการปฏิบัติงานสังคมสงเคราะห์ ผ่านเมื่อได้วิชาละ 60% ขึ้นไป หรือเฉลี่ย 65% โดยแต่ละวิชาไม่ต่ำกว่า 50%</small></li><li><em>3</em><b>สอบสัมภาษณ์</b><small>ส่งงานเขียนสรุปบทเรียนจากประสบการณ์ของตัวเอง 5 ถึง 7 หน้า แล้วนำเสนอต่อกรรมการ ผ่านเมื่อได้ 60 คะแนนขึ้นไป</small></li><li><em>4</em><b>ขึ้นทะเบียนรับใบอนุญาต</b><small>ใบอนุญาตมีอายุ ต้องเก็บหน่วยการศึกษาต่อเนื่องเพื่อต่ออายุ</small></li></ol>'
 +'<p class="txo-n">เกณฑ์และรอบสอบอาจเปลี่ยน ตรวจประกาศล่าสุดที่สภาวิชาชีพสังคมสงเคราะห์ก่อนสมัครทุกครั้ง</p><a class="txo-a" href="https://www.swpc.or.th" target="_blank" rel="noopener">เปิดเว็บไซต์สภาวิชาชีพ</a>'}
function crIvHTML(id){var c=null;CAREERS.forEach(function(x){if(x.id===id)c=x});if(!c)c=CAREERS[0];var x=CR_X[c.id]||{},A=(X().crAns=X().crAns||{}),a=A[c.id]||['','',''],top=crScores().slice(0,3);
 var role=CR_ROLE[c.id]||c.t,place=(c.w||'').split(/\s+/)[0]||'หน่วยงานจริง',sk0=(c.skill&&c.skill[0])||'การทำงานกับคน',sk1=(c.skill&&c.skill[1])||'การสื่อสาร';
 var P=[['จุดเริ่มต้น','เล่าเหตุการณ์จริงหนึ่งครั้งที่ทำให้สนใจงานนี้ ใคร ที่ไหน เห็นอะไร แล้วรู้สึกอย่างไร','ตอนไปทำกิจกรรมจิตอาสา ได้คุยกับ'+((x.client&&x.client[0])||'คนในชุมชน')+' แล้วเห็นว่าปัญหาของเขาไม่ได้มีแค่เรื่องเดียว ตั้งแต่วันนั้นก็อยากรู้ว่าจะช่วยให้ชีวิตเขาดีขึ้นได้อย่างไร'],
  ['อยากเป็นอะไร','บอกอาชีพที่อยากทำ และภาพที่อยากเห็นเกิดขึ้นกับผู้รับบริการ','อยากเป็น'+role+(x.joy?' ภาพที่อยากเห็นคือ'+x.joy:' เพื่อช่วยให้ผู้รับบริการได้รับความช่วยเหลือที่ตรงกับปัญหาจริง')],
  ['เตรียมตัวอย่างไร','บอกว่าจะใช้ 4 ปีในคณะอย่างไร และตอนนี้เริ่มทำอะไรไปแล้ว','ระหว่างเรียนอยากฝึกงานที่'+place+' และฝึก'+sk0+'ให้คล่อง ตอนนี้เริ่มฝึก'+sk1+'จากกิจกรรมที่โรงเรียนอยู่แล้ว']];
 var tot=a.join('').length;
 return '<div class="txo-hd"><small>INTERVIEW BUILDER</small><b>ทำไมอยากเรียนสังคมสงเคราะห์</b><em>ตอบเป็น 3 ช่วง ช่วงละ 2 ถึง 3 ประโยค พูดจบในราว 1 นาที</em></div>'
  +'<div class="txo-ch">'+(top.length?top:[]).map(function(t){return '<button data-txc="cr-iv" data-v="'+t.c.id+'" aria-pressed="'+(t.c.id===c.id)+'">'+esc(t.c.t)+'</button>'}).join('')+(top.some(function(t){return t.c.id===c.id})?'':'<button aria-pressed="true">'+esc(c.t)+'</button>')+'</div>'
  +P.map(function(p,i){return '<div class="txo-p"><div class="h"><em>'+(i+1)+'</em><b>'+p[0]+'</b></div><small>'+p[1]+'</small><p class="ex"><span>ตัวอย่าง</span>'+esc(p[2])+'</p><textarea data-cr="'+c.id+'" data-i="'+i+'" rows="3" placeholder="เขียนด้วยคำของตัวเอง">'+esc(a[i])+'</textarea></div>'}).join('')
  +'<div class="txo-tip"><small>เคล็ดลับจากสถานีนี้</small><p>'+esc(c.tip)+'</p></div>'
  +'<div class="txo-ft"><span id="txcr-cnt">'+tot+' ตัวอักษร พูดราว '+Math.round(tot/7)+' วินาที</span><button data-txc="cr-copy" data-v="'+c.id+'">คัดลอกคำตอบ</button><button class="pr" data-txc="cr-nav" data-v="interview">ไปฝึกสัมภาษณ์</button></div>'}
function enhanceCareer(root){var page=document.querySelector('.crp');if(!page)return;var hero=page.querySelector('.cr-hero');
 /* กรอบซ้อน */
 if(hero){var p=hero.parentElement;while(p&&p!==page){p.style.background='none';p.style.border='0';p.style.boxShadow='none';p.style.padding='0';p=p.parentElement}}
 fixText(page);
 /* แผนที่ */
 var V0=G('V')||{},qa=V0.crq||[],done=CR_QUIZ.every(function(_,i){return qa[i]!=null}),sc=crScores(),top=done?sc.slice(0,3).map(function(t){return t.c.id}):null;
 var mp=page.querySelector('.cr-hero .cr-map');if(mp){var tmp=document.createElement('div');tmp.innerHTML=crMap(top);mp.replaceWith(tmp.firstChild);var hint=document.createElement('p');hint.className='txm-h';hint.textContent='แตะจุดบนเส้นเพื่อเปิดอาชีพนั้น';page.querySelector('.cr-hero .txm').insertAdjacentElement('afterend',hint)}
 var stl=page.querySelectorAll('.cr-stat>div');if(stl[2]){stl[2].setAttribute('data-txc','cr-lic');stl[2].classList.add('txm-lic');stl[2].setAttribute('role','button')}
 /* แบบทดสอบ */
 var hd=page.querySelector('.crq-hd small');if(hd)hd.textContent='ตอบ '+CR_QUIZ.length+' ข้อ แล้วดูว่าสถานีไหนใกล้ตัวเรามากที่สุด';
 var crq=page.querySelector('.crq');if(crq&&!done){var n=qa.filter(function(x){return x!=null}).length;var pr=document.createElement('div');pr.className='txq-pr';pr.innerHTML='<span><i style="width:'+Math.round(n/CR_QUIZ.length*100)+'%"></i></span><small>ตอบแล้ว '+n+'/'+CR_QUIZ.length+'</small>';crq.querySelector('.crq-hd').insertAdjacentElement('afterend',pr)}
 var res=page.querySelector('.crq-res');if(res&&done){var t3=sc.slice(0,3);X().crTop=t3.map(function(t){return t.c.id});
  res.className='crq-res txq-res';res.innerHTML='<small>3 สถานีที่ใกล้ตัวเรามากที่สุด</small>'+t3.map(function(t,i){return '<button class="txq-it" data-act="cr" data-v="'+t.c.id+'" data-go="1"><em>'+(i+1)+'</em><span><b>'+esc(t.c.t)+'</b><small>'+esc(t.c.d)+'</small></span><i>'+t.p+'%</i></button>'}).join('')
   +'<div class="txq-ac"><button data-txc="cr-iv" data-v="'+t3[0].c.id+'">เอาไปตอบสัมภาษณ์</button><button class="ghost" data-act="crq-reset">ทำใหม่</button></div>'}
 /* การ์ดอาชีพที่เปิด */
 page.querySelectorAll('.cr-st.on .cr-bd').forEach(function(bd){var id=(bd.closest('.cr-st').id||'').replace('cr-','');var c=null;CAREERS.forEach(function(x){if(x.id===id)c=x});if(!c||bd.querySelector('.txc-cra'))return;var d=document.createElement('div');d.className='txc-cra';
  d.innerHTML='<div class="txc-pay"><small>เงินเดือนเริ่มต้นโดยประมาณ</small><p>'+CR_PAY[c.sec]+'</p></div><div class="txc-bt"><button data-txc="cr-iv" data-v="'+c.id+'">เอาไปตอบสัมภาษณ์</button>'+(c.lic?'<button class="ghost" data-txc="cr-lic">ดูขั้นตอนใบอนุญาต</button>':'')+'</div>';bd.appendChild(d)});
 /* จัดจุดบนเส้นให้ตรงกลางไอคอนของแต่ละการ์ด */
 var alignDots=function(){page.querySelectorAll('.cr-line>.cr-st').forEach(function(li){var d=li.querySelector('.cr-dot'),ic=li.classList.contains('on')?li.querySelector('.cr-hd'):li.querySelector('.cr-c');if(!d||!ic)return;var r=li.getBoundingClientRect(),q=ic.getBoundingClientRect();if(!q.height)return;d.style.top=(q.top-r.top+q.height/2-d.offsetHeight/2).toFixed(1)+'px'})};
 alignDots();requestAnimationFrame(alignDots);setTimeout(alignDots,250);if(!window.__txDotRs){window.__txDotRs=1;window.addEventListener('resize',function(){var p2=document.querySelector('.crp');if(p2)p2.querySelectorAll('.cr-line>.cr-st').forEach(function(li){var d=li.querySelector('.cr-dot'),ic=li.classList.contains('on')?li.querySelector('.cr-hd'):li.querySelector('.cr-c');if(!d||!ic)return;var r=li.getBoundingClientRect(),q=ic.getBoundingClientRect();d.style.top=(q.top-r.top+q.height/2-d.offsetHeight/2).toFixed(1)+'px'})})}
 /* 4 ปีในคณะ เงินเดือน เสียงรุ่นพี่ */
 if(!page.querySelector('.txy')){var lic=page.querySelector('.cr-lic');var box=document.createElement('section');box.className='txy';
  box.innerHTML='<div class="txy-hd"><small>4 YEARS</small><b>4 ปีในคณะสังคมสงเคราะห์</b><em>ภาพรวมโดยทั่วไป รายวิชาจริงดูจากหลักสูตรของคณะ</em></div><ol>'+CR_YEARS.map(function(y,i){return '<li><span class="yr"><small>ปี</small><b>'+(i+1)+'</b></span><span class="tx"><b>'+y[1]+'</b><small>'+y[2]+'</small></span></li>'}).join('')+'</ol>'
  +'<div class="txy-pay"><b>เงินเดือนเริ่มต้นโดยประมาณ</b><div><span><small>ภาครัฐ</small>'+CR_PAY.gov+'</span><span><small>เอกชนและประชาสังคม</small>ขึ้นกับองค์กร แหล่งทุน และประสบการณ์ ดูจากประกาศรับสมัครจริงหรือถามรุ่นพี่</span></div><a href="https://thaipublica.org/?p=330579" target="_blank" rel="noopener">ที่มา มติ ครม. 28 พ.ย. 2566</a></div>'
  +(CR_VOICES.length?'<div class="txy-v"><b>เสียงจากรุ่นพี่</b>'+CR_VOICES.map(function(v){return '<blockquote><p>'+esc(v.q)+'</p><cite>'+esc(v.n)+' '+esc(v.r)+'</cite></blockquote>'}).join('')+'</div>':'');
  if(lic)lic.insertAdjacentElement('afterend',box)}}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-txc^="cr-"]');if(!b)return;var a=b.dataset.txc,V0=G('V');ev.preventDefault();ev.stopPropagation();
 if(a==='cr-st'){var id=b.dataset.v;if(V0){V0.cr=id;V0.crf='all'}G('render')();setTimeout(function(){var el=document.getElementById('cr-'+id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
 if(a==='cr-lic'){crOverlay(crLicHTML());return}
 if(a==='cr-iv'){crOverlay(crIvHTML(b.dataset.v));return}
 if(a==='cr-close'){crClose();return}
 if(a==='cr-copy'){var A=(X().crAns||{})[b.dataset.v]||[];var t=A.filter(Boolean).join('\n\n');if(!t){toastT('ยังไม่ได้เขียนคำตอบ');return}try{navigator.clipboard.writeText(t).then(function(){toastT('คัดลอกแล้ว')},function(){toastT('คัดลอกไม่สำเร็จ')})}catch(e){toastT('คัดลอกไม่สำเร็จ')}return}
 if(a==='cr-nav'){crClose();var go=G('go');if(typeof go==='function')go(b.dataset.v);return}
},true);
document.addEventListener('input',function(ev){var t=ev.target;if(!t.matches||!t.matches('#txcr-ov textarea[data-cr]'))return;var A=(X().crAns=X().crAns||{}),r=A[t.dataset.cr]=A[t.dataset.cr]||['','',''];r[+t.dataset.i]=t.value;persist();var n=r.join('').length,c=document.getElementById('txcr-cnt');if(c)c.textContent=n+' ตัวอักษร พูดราว '+Math.round(n/7)+' วินาที'});
var CSS8=`
.crp .cr-hd{align-items:center!important}
.txm{margin:6px 0 0!important}
.txm .lb{font-family:inherit;font-weight:800;font-size:10.5px;fill:#fff}
.txm .st{cursor:pointer}
.txm .st .hit{fill:transparent}
.txm .st .dt{fill:#fff;stroke:#E31414;stroke-width:3;transition:r .2s}
.txm .st.on .dt{fill:#E31414;stroke:#fff}
.txm .st .pl{fill:none;stroke:#fff;stroke-width:2;opacity:.9;animation:txmP 1.6s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes txmP{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.5);opacity:0}}
.txm-h{margin:0 0 4px;font-size:.66rem;font-weight:700;opacity:.9;text-align:center}
.txm-lic{cursor:pointer;position:relative}
.txm-lic::after{content:"แตะดูขั้นตอน";display:block;font-size:.52rem;font-weight:800;opacity:.85;margin-top:1px}
.txq-pr{display:flex;align-items:center;gap:8px;margin:2px 0 4px}
.txq-pr span{flex:1;height:5px;border-radius:9px;background:#F7E1DE;overflow:hidden}
.txq-pr i{display:block;height:100%;background:linear-gradient(90deg,#FF7A7A,#E31414);border-radius:9px}
.txq-pr small{font-size:.64rem;font-weight:800;color:#E31414;white-space:nowrap}
.txq-res{gap:8px!important}
.txq-res>small{font-size:.7rem}
.txq-it{display:flex!important;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-radius:14px!important;padding:9px 11px!important;background:rgba(255,255,255,.16)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);color:#fff!important;cursor:pointer;margin:0!important}
.txq-it em{flex:none;width:24px;height:24px;border-radius:50%;background:#fff;color:#E31414;display:grid;place-items:center;font-style:normal;font-size:.74rem;font-weight:800;text-shadow:none}
.txq-it span{flex:1;display:flex!important;flex-direction:column;min-width:0;gap:0!important;margin:0!important}
.txq-it b{font-size:.86rem!important;line-height:1.3!important}
.txq-it small{font-size:.66rem!important;font-weight:600!important;opacity:.9;line-height:1.35}
.txq-it i{flex:none;font-style:normal;font-family:var(--f-mono);font-size:.74rem;font-weight:800;background:rgba(255,255,255,.22);border-radius:99px;padding:2px 8px}
.txq-it:first-of-type{background:#fff!important;color:#2B1A1F!important;text-shadow:none}
.txq-it:first-of-type em{background:#E31414;color:#fff}
.txq-it:first-of-type small{color:#7A6064;opacity:1}
.txq-it:first-of-type i{background:#FFE3E0;color:#E31414}
.txq-ac{display:flex;gap:8px;margin-top:4px!important}
.txc-cra{display:flex;flex-direction:column;gap:9px;margin-top:4px;padding-top:12px;border-top:1.5px dashed #F2CFCB}
.txc-cra .txc-pay{border-radius:12px;background:#FFF1F0;padding:9px 12px;box-shadow:none}
.txc-cra .txc-pay small{display:block;font-size:.62rem;font-weight:800;color:#E31414}
.txc-cra .txc-pay p{margin:2px 0 0;font-size:.74rem;line-height:1.5;color:#2B1A1F}
.txc-cra .txc-bt{display:flex;flex-wrap:wrap;gap:7px}
.txc-cra button,.txq-ac button{border:0;border-radius:99px;padding:7px 13px;font:inherit;font-size:.74rem;font-weight:800;cursor:pointer;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txc-cra button.ghost{background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txq-ac button{background:#fff;color:#E31414;box-shadow:none;text-shadow:none}
.txq-ac button.ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)}
.txy{background:#fff;border-radius:22px;border:1px solid #F1D9D6;padding:16px 14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 16px 28px -24px rgba(227,20,20,.55)}
.txy-hd{display:flex;flex-direction:column}
.txy-hd small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.14em;color:#E31414}
.txy-hd b{font-family:var(--f-display);font-size:1.3rem;line-height:1.2;color:#2B1A1F}
.txy-hd em{font-style:normal;font-size:.66rem;color:#9A7E82;font-weight:700}
.txy ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;position:relative}
.txy ol::before{content:"";position:absolute;left:21px;top:20px;bottom:20px;width:2px;background:repeating-linear-gradient(180deg,#F2B3AE 0 5px,transparent 5px 9px)}
.txy li{display:flex;gap:12px;align-items:flex-start;padding:6px 0;position:relative}
.txy .yr{flex:none;width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txy .yr b{font-family:var(--f-display);font-size:1.2rem;line-height:1}
.txy .yr small{font-size:.5rem;font-weight:800}
.txy .tx{display:flex;flex-direction:column;min-width:0;padding-top:3px}
.txy .tx b{font-size:.86rem;color:#2B1A1F}
.txy .tx small{font-size:.72rem;color:#7A6064;line-height:1.5}
.txy-pay{border-radius:16px;background:#FFF6F5;box-shadow:inset 0 0 0 1px #F5DCD9;padding:12px;display:flex;flex-direction:column;gap:7px}
.txy-pay>b{font-size:.86rem;color:#2B1A1F}
.txy-pay>div{display:flex;flex-direction:column;gap:6px}
.txy-pay span{font-size:.72rem;line-height:1.5;color:#2B1A1F;background:#fff;border-radius:10px;padding:7px 10px}
.txy-pay span small{display:block;font-size:.6rem;font-weight:800;color:#E31414}
.txy-pay a{font-size:.62rem;font-weight:800;color:#9A7E82}
.txy-v{display:flex;flex-direction:column;gap:8px}
.txy-v>b{font-size:.86rem;color:#2B1A1F}
.txy-v blockquote{margin:0;border-left:3px solid #E31414;background:#FFF6F5;border-radius:0 12px 12px 0;padding:9px 12px}
.txy-v p{margin:0;font-size:.76rem;line-height:1.55;color:#2B1A1F}
.txy-v cite{font-style:normal;font-size:.62rem;font-weight:800;color:#E31414}
#txcr-ov{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center}
#txcr-ov .bk{position:absolute;inset:0;background:rgba(80,20,25,.35)}
#txcr-ov .pn{position:relative;width:100%;max-width:560px;max-height:88vh;overflow:auto;background:#FBF6F5;border-radius:24px 24px 0 0;padding:20px 16px 26px;display:flex;flex-direction:column;gap:12px;animation:txoUp .25s ease}
@keyframes txoUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
#txcr-ov .x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;border:0;background:#fff;color:#E31414;font-size:1.3rem;font-weight:800;cursor:pointer;box-shadow:0 0 0 1px #F1D9D6}
.txo-hd{display:flex;flex-direction:column;padding-right:40px}
.txo-hd small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.14em;color:#E31414}
.txo-hd b{font-family:var(--f-display);font-size:1.3rem;line-height:1.2;color:#2B1A1F}
.txo-hd em{font-style:normal;font-size:.68rem;color:#9A7E82;font-weight:700;line-height:1.45}
.txo-st{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.txo-st li{display:grid;grid-template-columns:28px 1fr;gap:1px 10px;background:#fff;border-radius:14px;padding:10px 12px;box-shadow:inset 0 0 0 1px #F1D9D6}
.txo-st em{grid-row:span 2;width:26px;height:26px;border-radius:50%;background:#E31414;color:#fff;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.76rem}
.txo-st b{font-size:.84rem;color:#2B1A1F}
.txo-st small{font-size:.7rem;color:#7A6064;line-height:1.5}
.txo-n{margin:0;font-size:.66rem;color:#9A7E82}
.txo-a{align-self:flex-start;font-size:.74rem;font-weight:800;color:#E31414}
.txo-ch{display:flex;flex-wrap:wrap;gap:6px}
.txo-ch button{border:1.5px solid #EBC4BF;background:#fff;color:#7A6064;border-radius:99px;padding:4px 11px;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer}
.txo-ch button[aria-pressed="true"]{background:#E31414;border-color:#E31414;color:#fff}
.txo-p{background:#fff;border-radius:16px;padding:12px;box-shadow:inset 0 0 0 1px #F1D9D6;display:flex;flex-direction:column;gap:6px}
.txo-p .h{display:flex;align-items:center;gap:8px}
.txo-p .h em{width:24px;height:24px;border-radius:50%;background:#E31414;color:#fff;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.72rem}
.txo-p .h b{font-size:.9rem;color:#2B1A1F}
.txo-p>small{font-size:.7rem;color:#7A6064;line-height:1.45}
.txo-p .ex{margin:0;font-size:.72rem;line-height:1.55;color:#7A6064;background:#FFF6F5;border-radius:10px;padding:8px 10px}
.txo-p .ex span{display:block;font-size:.58rem;font-weight:800;color:#E31414}
.txo-p textarea{min-height:0!important;height:92px;width:100%;box-sizing:border-box;border:1.5px solid #EBC4BF;border-radius:12px;padding:9px 11px;font:inherit;font-size:.8rem;line-height:1.55;color:#2B1A1F;background:#fff;resize:vertical;outline:none}
.txo-p textarea:focus{border-color:#E31414}
.txo-tip{border-left:3px solid #E31414;background:#fff;border-radius:0 12px 12px 0;padding:9px 12px}
.txo-tip small{font-size:.6rem;font-weight:800;color:#E31414}
.txo-tip p{margin:2px 0 0;font-size:.74rem;line-height:1.55;color:#2B1A1F}
.txo-ft{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.txo-ft span{flex:1;font-size:.64rem;font-weight:800;color:#9A7E82;min-width:120px}
.txo-ft button{border:0;border-radius:99px;padding:8px 14px;font:inherit;font-size:.74rem;font-weight:800;cursor:pointer;background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txo-ft button.pr{background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
`;

/* ================= คลังกฎหมาย: ฟังก์ชันเสริม ================= */
var LW_BEG={l:{id:'beg',c:'vul',y:2559,t:'พ.ร.บ.ควบคุมการขอทาน',ag:'กรมพัฒนาสังคมและสวัสดิการ กระทรวง พม.',d:'ควบคุมการขอทาน และคุ้มครองพัฒนาคุณภาพชีวิตผู้ทำการขอทาน ไม่ให้ถูกนำไปแสวงหาประโยชน์',
 k:['ห้ามทำการขอทาน ผู้ทำการขอทานจะถูกคัดกรองและส่งต่อความช่วยเหลือ ไม่ได้มุ่งลงโทษอย่างเดียว','<b>การแสดงความสามารถ</b>ในที่สาธารณะเพื่อให้ได้เงินไม่ถือเป็นการขอทาน แต่ต้องได้รับอนุญาตตามที่กฎหมายกำหนด','กิจกรรมทางศาสนาและประเพณี เช่น การบิณฑบาต ไม่ถือเป็นการขอทาน','ผู้ที่<b>ชักชวน บังคับ หรือใช้ผู้อื่นไปขอทาน</b>มีโทษหนักกว่าผู้ทำการขอทาน','ผู้ทำการขอทานจะถูกส่งเข้าสถานแรกรับหรือสถานคุ้มครองเพื่อฟื้นฟูและฝึกอาชีพ'],
 ex:['การแสดงความสามารถ','บิณฑบาตไม่ใช่การขอทาน','ขอทาน vs คนไร้ที่พึ่ง'],rel:'พ.ร.บ.คุ้มครองคนไร้ที่พึ่ง 2557 และสายด่วน 1300'},
 x:{def:[['การขอทาน','การขอเงินหรือทรัพย์สินจากผู้อื่นเพื่อประโยชน์ของตนเอง ด้วยวาจา ข้อความ หรือการกระทำ'],['การแสดงความสามารถ','การแสดงความสามารถในที่สาธารณะเพื่อให้ได้เงินหรือทรัพย์สิน ซึ่งไม่ถือเป็นการขอทาน']],
 mech:['คณะกรรมการควบคุมการขอทาน','สถานแรกรับ','สถานคุ้มครองและพัฒนาคุณภาพชีวิต','กรมพัฒนาสังคมและสวัสดิการ'],
 sw:['คัดกรองว่าผู้ทำการขอทานเป็นคนไร้ที่พึ่ง ผู้ป่วย หรือถูกบังคับ','ประสานส่งต่อการรักษาและสวัสดิการ','ฝึกอาชีพและเตรียมกลับสู่ครอบครัวหรือชุมชน','สังเกตสัญญาณการค้ามนุษย์ในกรณีถูกบังคับให้ขอทาน']}};
var LW_NUM=[['18','เด็ก','อายุต่ำกว่า 18 ปีบริบูรณ์ ไม่รวมผู้บรรลุนิติภาวะด้วยการสมรส','child'],['18 ถึง 25','เยาวชน','อายุตั้งแต่ 18 ปีบริบูรณ์ถึง 25 ปีบริบูรณ์ ตามกฎหมายส่งเสริมการพัฒนาเด็กและเยาวชน','youth'],['15 ถึง 18','เยาวชนในคดี','อายุเกิน 15 ปีบริบูรณ์แต่ยังไม่ถึง 18 ปีบริบูรณ์ ส่วนเด็กคืออายุไม่เกิน 15 ปี ตามกฎหมายศาลเยาวชน','court'],['10 ถึง 20','วัยรุ่น','อายุเกิน 10 ปีบริบูรณ์แต่ยังไม่ถึง 20 ปีบริบูรณ์','teen'],['60','ผู้สูงอายุ','อายุเกิน 60 ปีบริบูรณ์ และมีสัญชาติไทย','elder'],['12','ไม่ต้องรับโทษ','เด็กอายุยังไม่เกิน 12 ปีกระทำความผิด ไม่ต้องรับโทษ ตามประมวลกฎหมายอาญาที่แก้ไขปี 2565',''],['20','บรรลุนิติภาวะ','เมื่ออายุครบ 20 ปีบริบูรณ์ หรือเมื่อสมรสตามกฎหมาย',''],['15 ถึง 60','ผู้ประกันตน ม.33','ลูกจ้างอายุไม่ต่ำกว่า 15 ปีและไม่เกิน 60 ปีบริบูรณ์','sso']];
var LW_FUND=[['child','คณะกรรมการคุ้มครองเด็กแห่งชาติ','กองทุนคุ้มครองเด็ก'],['elder','คณะกรรมการผู้สูงอายุแห่งชาติ (กผส.)','กองทุนผู้สูงอายุ'],['welfare','คณะกรรมการส่งเสริมการจัดสวัสดิการสังคมแห่งชาติ','กองทุนส่งเสริมการจัดสวัสดิการสังคม'],['disab','คณะกรรมการส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการแห่งชาติ','กองทุนส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ'],['traffic','คณะกรรมการป้องกันและปราบปรามการค้ามนุษย์','กองทุนเพื่อการป้องกันและปราบปรามการค้ามนุษย์'],['gender','คณะกรรมการส่งเสริมความเท่าเทียมระหว่างเพศ (สทพ.)','กองทุนส่งเสริมความเท่าเทียมระหว่างเพศ'],['uhc','คณะกรรมการหลักประกันสุขภาพแห่งชาติ','กองทุนหลักประกันสุขภาพแห่งชาติ'],['sso','คณะกรรมการประกันสังคม','กองทุนประกันสังคม']];
var LW_CASE=[['ครูเห็นรอยฟกช้ำตามตัวนักเรียนอายุ 9 ปีบ่อยครั้ง เด็กเล่าว่าพ่อตีทุกครั้งที่เมา','child','ผู้ถูกกระทำเป็นเด็ก จึงเป็นเด็กที่พึงได้รับการคุ้มครองสวัสดิภาพตาม พ.ร.บ.คุ้มครองเด็ก ครูแจ้งพนักงานเจ้าหน้าที่หรือสายด่วน 1300 ได้ทันที'],
 ['ภรรยาถูกสามีทำร้ายร่างกายในบ้านซ้ำหลายครั้ง และอยากได้รับการคุ้มครองระหว่างแก้ปัญหา','family','ความรุนแรงระหว่างสมาชิกครอบครัวที่เป็นผู้ใหญ่ อยู่ใน พ.ร.บ.ส่งเสริมการพัฒนาและคุ้มครองสถาบันครอบครัว 2562 ซึ่งใช้แทนฉบับ 2550'],
 ['ผู้สูงอายุวัย 75 ปีถูกลูกทิ้งไว้ที่บ้านคนเดียว ไม่มีรายได้และไม่มีคนดูแล','elder','ผู้สูงอายุมีสิทธิได้รับการคุ้มครองและช่วยเหลือเมื่อถูกทอดทิ้งตาม พ.ร.บ.ผู้สูงอายุ มีกรมกิจการผู้สูงอายุเป็นหน่วยงานหลัก'],
 ['ชายวัยกลางคนนอนตามป้ายรถเมล์ ไม่มีบ้านและติดต่อญาติไม่ได้ อยากได้ที่พักชั่วคราว','homeless','คนที่ไม่มีที่อยู่และไม่มีรายได้พอดำรงชีพ คือคนไร้ที่พึ่ง ได้รับการคุ้มครองและฟื้นฟูตาม พ.ร.บ.คุ้มครองคนไร้ที่พึ่ง 2557'],
 ['เด็กหญิงถูกพาข้ามชายแดนมาทำงานในร้านคาราโอเกะ ถูกยึดบัตรและห้ามออกจากร้าน','traffic','มีการพาตัวมา บังคับ และแสวงหาประโยชน์ เข้าข่ายการค้ามนุษย์ ใช้ พ.ร.บ.ป้องกันและปราบปรามการค้ามนุษย์ 2551'],
 ['นักเรียนหญิงอายุ 15 ปีตั้งครรภ์ โรงเรียนจะให้ออกเพราะกลัวเสียชื่อเสียง','teen','วัยรุ่นที่ตั้งครรภ์มีสิทธิได้เรียนต่อและได้รับบริการที่เหมาะสมตาม พ.ร.บ.การป้องกันและแก้ไขปัญหาการตั้งครรภ์ในวัยรุ่น 2559'],
 ['เยาวชนอายุ 16 ปีถูกจับในคดีลักทรัพย์ และต้องเข้าสู่การพิจารณาคดี','court','ผู้ที่อายุเกิน 15 แต่ยังไม่ถึง 18 ปีคือเยาวชน คดีอยู่ในศาลเยาวชนและครอบครัว ตามกฎหมายศาลเยาวชน 2553'],
 ['ผู้ป่วยจิตเวชมีอาการกำเริบ ทำร้ายคนในชุมชน ญาติไม่รู้ว่าจะพาไปรักษาอย่างไร','mental','ผู้ป่วยที่มีภาวะอันตรายนำส่งเข้ารับการบำบัดรักษาได้ตาม พ.ร.บ.สุขภาพจิต 2551'],
 ['พนักงานโรงงานถูกเลิกจ้าง อยากรู้ว่ามีสิทธิได้เงินทดแทนกรณีว่างงานหรือไม่','sso','ลูกจ้างที่เป็นผู้ประกันตนได้ประโยชน์ทดแทนกรณีว่างงานจากกองทุนประกันสังคม ตาม พ.ร.บ.ประกันสังคม 2533'],
 ['ชายคนหนึ่งร้องเพลงเปิดหมวกรับเงินตามถนนคนเดิน โดยไม่ได้ขออนุญาต','beg','การแสดงความสามารถเพื่อแลกเงินไม่ถือเป็นการขอทาน แต่ต้องได้รับอนุญาตตาม พ.ร.บ.ควบคุมการขอทาน 2559'],
 ['บริษัทปฏิเสธไม่รับผู้สมัครงานเพราะเป็นคนข้ามเพศ','gender','การเลือกปฏิบัติเพราะผู้นั้นมีการแสดงออกที่ต่างจากเพศโดยกำเนิด เป็นการเลือกปฏิบัติโดยไม่เป็นธรรมระหว่างเพศตาม พ.ร.บ.ความเท่าเทียมระหว่างเพศ 2558'],
 ['คนพิการทางการเคลื่อนไหวต้องการทำบัตรประจำตัวคนพิการและขอรับเบี้ยความพิการ','disab','บัตรประจำตัวคนพิการและสิทธิสวัสดิการเป็นไปตาม พ.ร.บ.ส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ 2550']];
var LW_KW={child:['คุ้มครองเด็ก'],youth:['พัฒนาเด็กและเยาวชน'],court:['ศาลเยาวชน'],teen:['ตั้งครรภ์ในวัยรุ่น'],family:['สถาบันครอบครัว','ความรุนแรงในครอบครัว'],gender:['ความเท่าเทียมระหว่างเพศ'],elder:['ผู้สูงอายุ'],disab:['คนพิการ'],welfare:['จัดสวัสดิการสังคม'],prof:['วิชาชีพสังคมสงเคราะห์','สภาวิชาชีพ'],homeless:['ไร้ที่พึ่ง'],traffic:['ค้ามนุษย์'],drug:['ยาเสพติด'],mental:['สุขภาพจิต'],uhc:['หลักประกันสุขภาพ','บัตรทอง'],sso:['ประกันสังคม'],udhr:['ปฏิญญาสากล'],crc:['สิทธิเด็ก','CRC'],cedaw:['CEDAW'],crpd:['CRPD','สิทธิคนพิการ'],beg:['ขอทาน']};
var LW_HOTLAW={'1300':['child','elder','homeless'],'1323':['mental'],'1165':['drug'],'1330':['uhc'],'1506':['sso']};
function lawAdd(){try{if(typeof LAWS==='undefined')return;if(!LAWS.some(function(l){return l.id==='beg'})){var i=LAWS.findIndex(function(l){return l.c==='intl'});LAWS.splice(i<0?LAWS.length:i,0,LW_BEG.l);LAW_X.beg=LW_BEG.x}
 var cl=function(t){return String(t).replace(/\s*\+\s*/g,' และ ').replace(/\s*→\s*/g,' สู่ ')};LAWS.forEach(function(l){if(l.ex)l.ex=l.ex.map(cl);if(l.k)l.k=l.k.map(cl);if(l.d)l.d=cl(l.d);if(l.rel)l.rel=cl(l.rel)});
 if(typeof LAW_CMP!=='undefined')LAW_CMP.forEach(function(r){for(var k=0;k<r.length;k++)r[k]=String(r[k]).replace(/\s*\+\s*/g,' และ ')});
 if(typeof LAW_AG!=='undefined')LAW_AG.forEach(function(r){if(r[0]==='กรมพัฒนาสังคมและสวัสดิการ'&&r[1].indexOf('beg')<0)r[1].push('beg')})}catch(e){}}
function lawById(id){for(var i=0;i<LAWS.length;i++)if(LAWS[i].id===id)return LAWS[i];return null}
function lawShort(l){return l.t.replace('พ.ร.บ.','').replace(/\s*\(.*\)/,'')}
function lawQs(id){var kw=LW_KW[id]||[];if(!kw.length||typeof QUESTIONS==='undefined')return [];var ok=G('topicOK');return QUESTIONS.filter(function(q){var t=(q.q||'')+' '+(q.c||[]).join(' ');return kw.some(function(k){return t.indexOf(k)>-1})&&(typeof ok!=='function'||ok(q.t))}).map(function(q){return q.id})}
function lwRead(){var x=X();x.lawRead=x.lawRead||{};return x.lawRead}
function caseState(){var x=X();x.lcase=x.lcase||{i:0,a:null,s:[0,0]};return x.lcase}
var LW_SH={court:'ศาลเยาวชนและครอบครัว',disab:'คุณภาพชีวิตคนพิการ',teen:'ตั้งครรภ์ในวัยรุ่น',traffic:'การค้ามนุษย์',youth:'พัฒนาเด็กและเยาวชน',welfare:'การจัดสวัสดิการสังคม',family:'คุ้มครองสถาบันครอบครัว',gender:'ความเท่าเทียมระหว่างเพศ',homeless:'คุ้มครองคนไร้ที่พึ่ง',uhc:'หลักประกันสุขภาพ',prof:'วิชาชีพสังคมสงเคราะห์',beg:'ควบคุมการขอทาน',child:'คุ้มครองเด็ก',elder:'ผู้สูงอายุ',sso:'ประกันสังคม',mental:'สุขภาพจิต',drug:'ประมวลกฎหมายยาเสพติด'};
var LW_WHO=['เด็กอายุ 9 ปี','ผู้หญิงในครอบครัว','ผู้สูงอายุ 75 ปี','ชายไร้ที่อยู่','เด็กหญิงข้ามชาติ','นักเรียนอายุ 15 ปี','เยาวชนอายุ 16 ปี','ผู้ป่วยจิตเวช','ลูกจ้างโรงงาน','นักแสดงเปิดหมวก','ผู้สมัครงานข้ามเพศ','คนพิการ'];
function lwSh(l){return LW_SH[l.id]||lawShort(l)}
function caseHTML(){var st=caseState();st.h=st.h||{};var N=LW_CASE.length,ci=st.i%N,c=LW_CASE[ci],ans=c[1],th=LAWS.filter(function(l){return l.c!=='intl'&&l.id!==ans});var seed=ci*7+3,opts=[ans];while(opts.length<4){var l=th[(seed+opts.length*5)%th.length].id;if(opts.indexOf(l)<0)opts.push(l);seed++}
 opts.sort(function(x,y){return ((x.charCodeAt(0)+ci)%5)-((y.charCodeAt(0)+ci)%5)||(x<y?-1:1)});
 var done=Object.keys(st.h).length,ok=Object.keys(st.h).filter(function(k){return st.h[k]}).length,res=st.a==null?'':st.a===ans?'ok':'no';
 return '<div class="txc2"><div class="txc2-hd"><span><small>CASE FILE</small><b>เคสนี้ใช้กฎหมายไหน</b><em>อ่านสถานการณ์ แล้ววินิจฉัยว่าต้องใช้กฎหมายฉบับใด</em></span><span class="txc2-sc"><b>'+ok+'</b><small>ถูก '+ok+' จาก '+done+'</small></span></div>'
  +'<div class="txc2-pg">'+LW_CASE.map(function(_,k){var v=st.h[k];return '<i class="'+(k===ci?'cur ':'')+(v===1?'ok':v===0?'no':'')+'"></i>'}).join('')+'</div>'
  +'<div class="txc2-fl"><div class="tab">แฟ้มเคส <b>No. '+String(ci+1).padStart(2,'0')+'/'+N+'</b></div><div class="pp">'
  +'<div class="rw"><small>ผู้รับบริการ</small><b>'+esc(LW_WHO[ci]||'ผู้รับบริการ')+'</b></div><div class="rw sit"><small>สถานการณ์</small><p>'+esc(c[0])+'</p></div>'
  +'<div class="rw"><small>กฎหมายที่ใช้</small><b class="'+(res?'':'q')+'">'+(res?esc('พ.ร.บ.'+lwSh(lawById(ans))+' '+lawById(ans).y):'รอวินิจฉัย')+'</b></div>'
  +(res?'<span class="stp '+res+'" aria-hidden="true"><b>'+(res==='ok'?'ถูกต้อง':'ทบทวน')+'</b><small>MYCROSOC</small></span>':'')+'</div></div>'
  +'<div class="txc2-o">'+opts.map(function(id,k){var l=lawById(id),cls=st.a==null?'':id===ans?'ok':id===st.a?'no':'dim';return '<button class="'+cls+'" data-txl="case" data-v="'+id+'"'+(st.a!=null?' disabled':'')+'><i>'+['ก','ข','ค','ง'][k]+'</i><span><small>พ.ร.บ.</small><b>'+esc(lwSh(l))+'</b></span><em>'+l.y+'</em></button>'}).join('')+'</div>'
  +(res?'<div class="txc2-r '+res+'"><div class="h"><b>'+(res==='ok'?'วินิจฉัยถูกต้อง':'คำตอบคือ พ.ร.บ.'+esc(lwSh(lawById(ans))))+'</b></div><p>'+esc(c[2])+'</p><div class="txc2-bt"><button data-txl="case-open" data-v="'+ans+'">เปิดกฎหมายฉบับนี้</button>'+(done>=N?'<button class="pr" data-txl="case-reset">เริ่มใหม่ทั้งชุด</button>':'<button class="pr" data-txl="case-next">เคสถัดไป ›</button>')+'</div>'+(done>=N?'<p class="fin">ครบ '+N+' เคสแล้ว ได้ '+ok+' จาก '+N+' เคส</p>':'')+'</div>':'')+'</div>'}
function numHTML(){return '<div class="txn"><div class="txn-hd"><small>NUMBERS</small><b>ตัวเลขที่ข้อสอบชอบถาม</b><em>แตะเพื่อเปิดกฎหมายที่กำหนดตัวเลขนั้น</em></div><div class="txn-g">'+LW_NUM.map(function(n){var l=n[3]?lawById(n[3]):null;return '<button'+(l?' data-act="lw" data-v="'+n[3]+'" data-go="1"':' disabled')+'><span class="nb"><b>'+n[0]+'</b><small>ปี</small></span><span class="tx"><b>'+n[1]+'</b><small>'+esc(n[2])+'</small>'+(l?'<em>'+esc(lawShort(l))+' '+l.y+'</em>':'<em>ประมวลกฎหมาย</em>')+'</span></button>'}).join('')+'</div></div>'}
function fundHTML(){return '<div class="txf">'+LW_FUND.map(function(f){var l=lawById(f[0]);if(!l)return '';return '<button data-act="lw" data-v="'+f[0]+'" data-go="1"><span class="txf-lw"><b>'+esc(lawShort(l))+'</b><small>พ.ศ. '+l.y+'</small></span><span class="r"><i class="cm">คณะกรรมการ</i><em>'+esc(f[1])+'</em></span><span class="r"><i class="fd">กองทุน</i><em>'+esc(f[2])+'</em></span></button>'}).join('')+'</div>'}
function sheetHTML(){var th=LAWS.filter(function(l){return l.c!=='intl'}).slice().sort(function(a,b){return a.y-b.y}),it=LAWS.filter(function(l){return l.c==='intl'});
 return '<div class="txs"><div class="txs-hd"><div><small>MYCROSOC</small><b>สรุปกฎหมายสังคมสงเคราะห์ ฉบับทวนก่อนสอบ</b></div><button class="np" data-txl="print">พิมพ์ชีตนี้</button></div>'
  +'<table><thead><tr><th>ปี</th><th>กฎหมาย</th><th>หน่วยงานหลัก</th><th>คำที่ต้องจำ</th></tr></thead><tbody>'+th.map(function(l){return '<tr><td>'+l.y+'</td><td>'+esc(lawShort(l))+'</td><td>'+esc(l.ag.replace(/\s*·\s*/g,' ').replace(/ กระทรวง.*$/,''))+'</td><td>'+esc(l.ex.join(' / ').replace(/·/g,' '))+'</td></tr>'}).join('')+'</tbody></table>'
  +'<div class="txs-2"><div><b>อนุสัญญาสากล</b>'+it.map(function(l){return '<p>'+esc(l.t)+' <span>'+esc(l.ag.replace(/\s*·\s*/g,' '))+'</span></p>'}).join('')+'</div><div><b>ตัวเลขที่ต้องจำ</b>'+LW_NUM.map(function(n){return '<p><strong>'+n[0]+' ปี</strong> '+esc(n[1])+'</p>'}).join('')+'</div></div>'
  +'<p class="txs-n">สรุปเพื่อการเรียน ไม่ใช่ตัวบทกฎหมาย ตรวจตัวบทล่าสุดจากราชกิจจานุเบกษาก่อนนำไปใช้</p></div>'}
function enhanceLaws(root){var page=document.querySelector('.lwp');if(!page)return;fixText(page);var rd=lwRead(),th=LAWS.filter(function(l){return l.c!=='intl'});
 /* หัวการ์ด: ความคืบหน้าการอ่าน + ชีต */
 var hin=page.querySelector('.lwh-in');if(hin&&!hin.querySelector('.txr2')){var n=LAWS.filter(function(l){return rd[l.id]}).length;var d=document.createElement('div');d.className='txr2';d.innerHTML='<span class="t"><small>อ่านจบแล้ว</small><b>'+n+'<small>/'+LAWS.length+' ฉบับ</small></b></span><span class="br"><i style="width:'+Math.round(n/LAWS.length*100)+'%"></i></span><button data-txl="sheet">ชีตสรุป A4</button>';hin.appendChild(d)}
 /* ไทม์ไลน์ */
 var lwt=page.querySelector('.lwt');if(lwt&&!lwt.parentNode.querySelector('.txt2')){var w=document.createElement('div');w.className='txt2';lwt.parentNode.insertBefore(w,lwt);w.appendChild(lwt);w.insertAdjacentHTML('beforeend','<button class="ar l" data-txl="tl" data-v="-1" aria-label="เลื่อนซ้าย">‹</button><button class="ar r" data-txl="tl" data-v="1" aria-label="เลื่อนขวา">›</button><div class="txt2-d"></div>');
  var yrs=lwt.querySelectorAll('.lwt-y');var dots=w.querySelector('.txt2-d');dots.innerHTML='<small>เลื่อนดู '+yrs.length+' ปี</small>'+Array.prototype.map.call(yrs,function(){return '<i></i>'}).join('');
  var upd=function(){var mx=lwt.scrollWidth-lwt.clientWidth,p=mx>0?lwt.scrollLeft/mx:0,ii=Math.round(p*(yrs.length-1));dots.querySelectorAll('i').forEach(function(x,k){x.classList.toggle('on',k===ii)});w.classList.toggle('at-s',lwt.scrollLeft<4);w.classList.toggle('at-e',lwt.scrollLeft>mx-4)};lwt.addEventListener('scroll',upd,{passive:true});upd();
  lwt.querySelectorAll('.lwt-y button').forEach(function(b){if(rd[b.dataset.v])b.classList.add('txrd')})}
 /* ตัวเลข + เคส หลังเกมทายปี */
 var lq=page.querySelector('.lq');if(lq&&!page.querySelector('.txn')){var s1=document.createElement('section');s1.className='sec tx-lsec';s1.innerHTML=numHTML();lq.insertAdjacentElement('afterend',s1);var s2=document.createElement('section');s2.className='sec tx-lsec';s2.id='txk2-box';s2.innerHTML=caseHTML();s1.insertAdjacentElement('afterend',s2)}
 /* กองทุนและคณะกรรมการ */
 var agm=page.querySelector('.agm');if(agm&&!page.querySelector('.txf')){var s3=document.createElement('section');s3.className='sec tx-lsec';s3.innerHTML='<div class="sec-hd tx-hd2"><small>ข้อสอบชอบถามว่ากฎหมายไหนตั้งอะไรขึ้นมา</small><b>คณะกรรมการและกองทุน</b></div>'+fundHTML();agm.closest('.sec').insertAdjacentElement('afterend',s3)}
 /* สายด่วนโทรได้ */
 var hot=page.querySelector('.hot');if(hot&&!hot.classList.contains('txh')){hot.className='txh';hot.innerHTML=LAW_HOT.map(function(h){var L=(LW_HOTLAW[h[0]]||[]).map(lawById).filter(Boolean);return '<div><a class="call" href="tel:'+h[0]+'" aria-label="โทร '+h[0]+'"><b>'+h[0]+'</b><small>แตะโทร</small></a><span class="i"><b>'+esc(h[1])+'</b><small>'+esc(h[2])+'</small>'+(L.length?'<span class="txh-lk">'+L.map(function(l){return '<button data-act="lw" data-v="'+l.id+'" data-go="1">'+esc(lawShort(l))+'</button>'}).join('')+'</span>':'')+'</span></div>'}).join('')}
 /* การ์ดที่เปิดอยู่ */
 page.querySelectorAll('.lw.on .lw-bd').forEach(function(bd){var id=(bd.closest('.lw').id||'').replace('lw-','');if(bd.querySelector('.txla'))return;var qs=lawQs(id),x=LAW_X[id]||{},l=lawById(id);var d=document.createElement('div');d.className='txla';
  d.innerHTML='<button class="rd'+(rd[id]?' on':'')+'" data-txl="read" data-v="'+id+'"><i></i>'+(rd[id]?'อ่านจบแล้ว':'ทำเครื่องหมายว่าอ่านจบ')+'</button>'+(qs.length>=3?'<button data-txl="quiz" data-v="'+id+'">ทำโจทย์ '+Math.min(10,qs.length)+' ข้อ</button>':'')+(x.def&&x.def.length?'<button class="gh" data-txl="cards" data-v="'+id+'">ส่งนิยามเข้าการ์ด</button>':'');bd.appendChild(d)});
 page.querySelectorAll('.lw').forEach(function(a){var id=(a.id||'').replace('lw-','');if(rd[id])a.classList.add('txrd')})}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-txl]');if(!b)return;var a=b.dataset.txl,V0=G('V');ev.preventDefault();ev.stopPropagation();
 if(a==='case'){var st=caseState();if(st.a!=null)return;st.a=b.dataset.v;st.s[1]++;st.h=st.h||{};var okc=st.a===LW_CASE[st.i%LW_CASE.length][1];if(okc)st.s[0]++;st.h[st.i%LW_CASE.length]=okc?1:0;persist();var bx=document.getElementById('txk2-box');if(bx)bx.innerHTML=caseHTML();return}
 if(a==='case-reset'){var st3=caseState();st3.i=0;st3.a=null;st3.h={};st3.s=[0,0];persist();var bx3=document.getElementById('txk2-box');if(bx3)bx3.innerHTML=caseHTML();return}
 if(a==='case-next'){var st2=caseState();st2.h=st2.h||{};var nx=st2.i;for(var q=1;q<=LW_CASE.length;q++){var c2=(st2.i+q)%LW_CASE.length;if(st2.h[c2]==null){nx=c2;break}}st2.i=nx;st2.a=null;persist();var bx2=document.getElementById('txk2-box');if(bx2)bx2.innerHTML=caseHTML();return}
 if(a==='case-open'||a==='open'){var id=b.dataset.v;if(V0){V0.lw=id;V0.lwf='all';V0.lws=''}G('render')();setTimeout(function(){var el=document.getElementById('lw-'+id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
 if(a==='read'){var r=lwRead(),i2=b.dataset.v;if(r[i2])delete r[i2];else r[i2]=1;persist();var y=window.scrollY;G('render')();window.scrollTo(0,y);if(r[i2])toastT('บันทึกว่าอ่านจบแล้ว');return}
 if(a==='quiz'){var qs=lawQs(b.dataset.v).sort(function(){return Math.random()-.5}).slice(0,10),l=lawById(b.dataset.v),sq=G('startQuiz');if(qs.length&&typeof sq==='function')sq('topic',qs,'ทดสอบ '+lawShort(l));return}
 if(a==='cards'){var x=LAW_X[b.dataset.v]||{},l2=lawById(b.dataset.v),go=G('go');if(!x.def||typeof go!=='function')return;var rows=x.def.map(function(p){return {term:String(p[0]).replace(/<[^>]+>/g,''),def:String(p[1]).replace(/<[^>]+>/g,'')}});go('cards',{cmode:'edit',editId:null,draftRows:rows,draftName:'นิยาม '+lawShort(l2)+' '+l2.y});toastT('เพิ่มนิยามให้แล้ว กดบันทึกชุดการ์ดได้เลย');return}
 if(a==='tl'){var w=b.closest('.txt2'),t=w&&w.querySelector('.lwt');if(t)t.scrollBy({left:(+b.dataset.v)*220,behavior:'smooth'});return}
 if(a==='sheet'){crOverlay(sheetHTML());var o=document.getElementById('txcr-ov');if(o)o.classList.add('txs-ov');return}
 if(a==='print'){document.body.classList.add('txs-print');try{window.print()}catch(e){toastT('พิมพ์จากหน้านี้ไม่ได้ ลองเปิดแอปจากเว็บไซต์')}setTimeout(function(){document.body.classList.remove('txs-print')},800);return}
},true);
var CSS9=`
.txc2{background:#fff;border-radius:22px;border:1px solid #F1D9D6;padding:16px 14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 16px 28px -24px rgba(227,20,20,.55)}
.txc2-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.txc2-hd>span:first-child{display:flex;flex-direction:column;min-width:0}
.txc2-hd>span:first-child>small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.14em;word-spacing:-.35em;color:#E31414;margin-bottom:3px}
.txc2-hd>span:first-child>b{font-family:var(--f-display);font-size:1.3rem;line-height:1.2;color:#2B1A1F}
.txc2-hd>span:first-child>em{font-style:normal;font-size:.66rem;color:#9A7E82;font-weight:700}
.txc2-hd .txc2-sc{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF8A86,#E31414);color:#fff;box-shadow:0 8px 14px -8px rgba(227,20,20,.9),inset 0 0 0 3px rgba(255,255,255,.35)}
.txc2-hd .txc2-sc b,.txc2-hd .txc2-sc small{color:#fff!important}
.txc2-hd .txc2-sc b{font-family:var(--f-display);font-size:1.35rem;line-height:1}
.txc2-hd .txc2-sc small{font-size:.44rem;font-weight:800;opacity:.92;white-space:nowrap}
.txc2-pg{display:grid;grid-template-columns:repeat(12,1fr);gap:4px}
.txc2-pg i{height:6px;border-radius:9px;background:#F5E3E1}
.txc2-pg i.ok{background:#E31414}
.txc2-pg i.no{background:#F2A9A3}
.txc2-pg i.cur{box-shadow:0 0 0 1.5px #fff,0 0 0 3px #E31414}
.txc2-fl{position:relative;padding-top:20px}
.txc2-fl .tab{position:absolute;left:14px;top:0;height:24px;padding:0 14px;border-radius:10px 10px 0 0;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;display:flex;align-items:center;gap:5px;font-size:.62rem;font-weight:800}
.txc2-fl .tab b{font-family:var(--f-mono);letter-spacing:.04em}
.txc2-fl .pp{position:relative;border-radius:4px 16px 16px 16px;background:#FFFDFC;box-shadow:0 0 0 1.5px #F0D3D0,0 10px 18px -16px rgba(120,10,10,.6);padding:4px 14px;overflow:hidden}
.txc2-fl .pp::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#E31414}
.txc2-fl .rw{display:grid;grid-template-columns:76px 1fr;gap:8px;align-items:baseline;padding:9px 0;border-bottom:1px dashed #F0D3D0}
.txc2-fl .rw:last-of-type{border-bottom:0}
.txc2-fl .rw small{font-size:.6rem;font-weight:800;color:#B07C80}
.txc2-fl .rw b{font-size:.82rem;color:#2B1A1F}
.txc2-fl .rw b.q{color:#C9A5A5;font-weight:700;letter-spacing:.06em}
.txc2-fl .rw.sit p{margin:0;font-size:.86rem;line-height:1.6;color:#2B1A1F;font-weight:600}
.txc2-fl .stp{position:absolute;right:12px;bottom:8px;width:76px;height:76px;border-radius:50%;border:3px solid currentColor;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-14deg);opacity:.85;mix-blend-mode:multiply;box-shadow:inset 0 0 0 2px #FFFDFC,inset 0 0 0 3.5px currentColor}
.txc2-fl .stp.ok{color:#C8102E}.txc2-fl .stp.no{color:#D98A86}
.txc2-fl .stp b{font-family:var(--f-display);font-size:.9rem;line-height:1}
.txc2-fl .stp small{font-family:var(--f-mono);font-size:.38rem;font-weight:800;letter-spacing:.1em;margin-top:2px}
.txc2-o{display:flex;flex-direction:column;gap:7px}
.txc2-o button{display:flex;align-items:center;gap:11px;width:100%;text-align:left;border:1.5px solid #EBC4BF;background:#fff;border-radius:14px;padding:9px 12px;font:inherit;cursor:pointer;color:#2B1A1F;transition:transform .12s}
.txc2-o button:active{transform:scale(.98)}
.txc2-o i{flex:none;width:28px;height:28px;border-radius:50%;border:1.5px solid #E9B9B4;display:grid;place-items:center;font-style:normal;font-size:.76rem;font-weight:800;color:#B07C80;background:#fff}
.txc2-o span{flex:1;display:flex;flex-direction:column;min-width:0}
.txc2-o span small{font-size:.54rem;font-weight:800;color:#B07C80;line-height:1.2}
.txc2-o span b{font-size:.84rem;line-height:1.3}
.txc2-o em{flex:none;font-style:normal;font-family:var(--f-mono);font-size:.66rem;font-weight:800;color:#E31414;background:#FFF1F0;border-radius:99px;padding:2px 8px}
.txc2-o button.ok{border-color:#E31414;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 10px 16px -10px rgba(227,20,20,.9)}
.txc2-o button.ok i{background:#fff;border-color:#fff;color:#E31414}
.txc2-o button.ok span small{color:#FFE3E0}
.txc2-o button.ok em{background:rgba(255,255,255,.25);color:#fff}
.txc2-o button.no{border-color:#F2A9A3;background:#FFF6F5}
.txc2-o button.no i{background:#F2A9A3;border-color:#F2A9A3;color:#fff}
.txc2-o button.no b{text-decoration:line-through;text-decoration-color:rgba(227,20,20,.5);color:#9A7E82}
.txc2-o button.dim{opacity:.45}
.txc2-o button:disabled{cursor:default}
.txc2-r{border-radius:16px;padding:12px;background:#FFF6F5;box-shadow:inset 0 0 0 1px #F5DCD9;display:flex;flex-direction:column;gap:7px}
.txc2-r.ok{background:#FFF1F0;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txc2-r .h b{font-size:.88rem;color:#E31414}
.txc2-r p{margin:0;font-size:.76rem;line-height:1.6;color:#2B1A1F}
.txc2-r .txc2-bt{display:flex;gap:7px;flex-wrap:wrap;background:none;padding:0;box-shadow:none;border:0}
.txc2-r .txc2-bt button{border:0;border-radius:99px;padding:7px 13px;font:inherit;font-size:.72rem;font-weight:800;cursor:pointer;background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txc2-r .txc2-bt button.pr{background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txc2-r .fin{font-weight:800;color:#E31414}
.lwp .lq{background:#fff!important;color:#2B1A1F!important;border:1px solid #F1D9D6;box-shadow:0 16px 28px -24px rgba(227,20,20,.55)!important}
.lwp .lq-hd small{color:#E31414!important}
.lwp .lq-hd b{color:#2B1A1F}
.lwp .lq-m{background:#FFF1F0!important}
.lwp .lq-m button{color:#9A7E82!important}
.lwp .lq-m button[aria-pressed="true"]{color:#fff!important}
.lwp .lq-sc{color:#E31414!important;border:1.5px solid #F2A9A3;border-radius:99px;padding:1px 10px;font-family:var(--f-mono)!important;font-size:.74rem!important}
.lwp .lq-o button{border:1.5px solid #EBC4BF!important;background:#fff!important;color:#2B1A1F!important}
.lwp .lq-o button.ok{background:linear-gradient(155deg,#FF7A7A,#E31414)!important;border-color:transparent!important;color:#fff!important}
.lwp .lq-o button.no{background:#FFF1F0!important;color:#B9A0A3!important;border-color:#F2A9A3!important}
.lwp .lq-r{color:#E31414}
.lwp .lq-r button{background:linear-gradient(135deg,#FF7A7A,#E31414)!important;color:#fff!important}
.tx-lsec{margin-top:0}
.tx-hd2{display:flex;flex-direction:column;margin:0 2px 10px}
.tx-hd2 small{font-size:.72rem;font-weight:700;color:#9A7E82}
.tx-hd2 b{font-family:var(--f-display);font-size:1.35rem;color:#2B1A1F;line-height:1.2}
.txr2{display:flex;align-items:center;gap:10px;margin-top:10px;padding:9px 10px 9px 12px;border-radius:14px;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}
.txr2 .t{display:flex;flex-direction:column;flex:none}
.txr2 .t>small{font-size:.58rem;font-weight:800;opacity:.9}
.txr2 .t b{font-family:var(--f-display);font-size:1.1rem;line-height:1.1}
.txr2 .t b small{font-size:.6rem;font-family:inherit;opacity:.9}
.txr2 .br{flex:1;height:6px;border-radius:9px;background:rgba(255,255,255,.28);overflow:hidden}
.txr2 .br i{display:block;height:100%;background:#fff;border-radius:9px}
.txr2 button{flex:none;border:0;border-radius:99px;background:#fff;color:#E31414;font:inherit;font-size:.7rem;font-weight:800;padding:6px 11px;cursor:pointer}
.txt2{position:relative}
.txt2::before,.txt2::after{content:"";position:absolute;top:0;bottom:26px;width:34px;z-index:1;pointer-events:none;transition:opacity .2s}
.txt2::before{left:-16px;background:linear-gradient(90deg,var(--paper,#FBF6F5),transparent)}
.txt2::after{right:-16px;background:linear-gradient(270deg,var(--paper,#FBF6F5),transparent)}
.txt2.at-s::before,.txt2.at-e::after{opacity:0}
.txt2 .ar{position:absolute;top:12px;z-index:2;width:30px;height:30px;border-radius:50%;border:0;background:#fff;color:#E31414;font-size:1.2rem;font-weight:800;cursor:pointer;box-shadow:0 4px 10px -4px rgba(120,10,10,.45),0 0 0 1px #F1D9D6;display:grid;place-items:center;line-height:1}
.txt2 .ar.l{left:-6px}.txt2 .ar.r{right:-6px}
.txt2.at-s .ar.l,.txt2.at-e .ar.r{opacity:0;pointer-events:none}
.txt2-d{display:flex;align-items:center;justify-content:center;gap:5px;margin-top:6px}
.txt2-d small{font-size:.6rem;font-weight:800;color:#B07C80;margin-right:6px}
.txt2-d i{width:6px;height:6px;border-radius:99px;background:#EBC4BF;transition:all .2s}
.txt2-d i.on{width:16px;background:#E31414}
.lwt button.txrd::after{content:"";position:absolute;top:-4px;right:12px;width:14px;height:14px;border-radius:50%;background:#E31414 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-8' fill='none' stroke='white' stroke-width='3'/%3E%3C/svg%3E") center/10px no-repeat;box-shadow:0 0 0 2px #fff}
.txn,.txk2{background:#fff;border-radius:22px;border:1px solid #F1D9D6;padding:16px 14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 16px 28px -24px rgba(227,20,20,.55)}
.txn-hd,.txk2-hd>span{display:flex;flex-direction:column}
.txn-hd small,.txk2-hd small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.14em;color:#E31414}
.txn-hd b,.txk2-hd b{font-family:var(--f-display);font-size:1.3rem;line-height:1.2;color:#2B1A1F}
.txn-hd em{font-style:normal;font-size:.66rem;color:#9A7E82;font-weight:700}
.txn-g{display:flex;flex-direction:column;gap:7px}
.txn-g button{display:flex;align-items:center;gap:11px;width:100%;text-align:left;border:0;font:inherit;color:inherit;background:#FFF8F7;border-radius:14px;padding:9px 11px;box-shadow:inset 0 0 0 1px #F5DCD9;cursor:pointer}
.txn-g button:disabled{cursor:default}
.txn-g .nb{flex:none;min-width:62px;height:50px;padding:0 6px;border-radius:12px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txn-g .nb b{font-family:var(--f-display);font-size:1.05rem;line-height:1.05;white-space:nowrap}
.txn-g .nb small{font-size:.52rem;font-weight:800;opacity:.9}
.txn-g .tx{display:flex;flex-direction:column;min-width:0}
.txn-g .tx b{font-size:.86rem;color:#2B1A1F}
.txn-g .tx small{font-size:.7rem;color:#7A6064;line-height:1.45}
.txn-g .tx em{font-style:normal;font-size:.58rem;font-weight:800;color:#E31414;margin-top:2px}
.txk2-hd{display:flex;align-items:flex-start;justify-content:space-between}
.txk2-hd>em{font-style:normal;font-family:var(--f-mono);font-size:.74rem;font-weight:800;color:#E31414;border:1.5px solid #F2A9A3;border-radius:99px;padding:2px 10px}
.txk2-q{border-radius:16px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;padding:12px 14px}
.txk2-q small{font-size:.6rem;font-weight:800;opacity:.9}
.txk2-q p{margin:3px 0 0;font-size:.88rem;font-weight:700;line-height:1.55}
.txk2-o{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.txk2-o button{display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:1.5px solid #EBC4BF;background:#fff;border-radius:13px;padding:8px 10px;font:inherit;cursor:pointer;color:#2B1A1F;min-width:0}
.txk2-o b{font-size:.74rem;line-height:1.35}
.txk2-o small{font-size:.56rem;font-weight:800;color:#B07C80}
.txk2-o button.ok{border-color:#E31414;background:#E31414;color:#fff}.txk2-o button.ok small{color:#FFE3E0}
.txk2-o button.no{border-color:#F2A9A3;background:#FFF1F0;color:#B9A0A3;text-decoration:line-through}
.txk2-o button:disabled:not(.ok):not(.no){opacity:.55}
.txk2-r{border-radius:14px;padding:10px 12px;background:#FFF6F5;box-shadow:inset 0 0 0 1px #F5DCD9;display:flex;flex-direction:column;gap:5px}
.txk2-r>b{font-size:.84rem;color:#E31414}
.txk2-r p{margin:0;font-size:.74rem;line-height:1.55;color:#2B1A1F}
.txk2-r div{display:flex;gap:7px;flex-wrap:wrap}
.txk2-r button,.txla button{border:0;border-radius:99px;padding:6px 12px;font:inherit;font-size:.7rem;font-weight:800;cursor:pointer;background:#fff;color:#E31414;box-shadow:inset 0 0 0 1.5px #F2A9A3}
.txk2-r button.pr,.txla button:not(.gh):not(.rd){background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 6px 12px -8px rgba(227,20,20,.9)}
.txf{display:flex;flex-direction:column;gap:8px}
.txf button{display:grid;grid-template-columns:1fr;gap:5px;width:100%;text-align:left;border:0;font:inherit;color:inherit;background:#fff;border-radius:16px;padding:11px 12px;box-shadow:0 0 0 1px #F1D9D6;cursor:pointer}
.txf .txf-lw{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-bottom:5px;border-bottom:1px dashed #F2CFCB}
.txf .txf-lw b{font-size:.84rem;color:#2B1A1F}
.txf .txf-lw small{flex:none;font-family:var(--f-mono);font-size:.62rem;font-weight:800;color:#E31414}
.txf .r{display:flex;align-items:flex-start;gap:7px}
.txf .r i{flex:none;font-style:normal;font-size:.54rem;font-weight:800;border-radius:5px;padding:1px 6px;margin-top:2px}
.txf .r i.cm{background:#FFE3E0;color:#C8102E}.txf .r i.fd{background:#E31414;color:#fff}
.txf .r em{font-style:normal;font-size:.72rem;line-height:1.45;color:#2B1A1F}
.txh{display:flex;flex-direction:column;gap:8px}
.txh>div{display:flex;align-items:center;gap:11px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 0 0 1px #F1D9D6}
.txh .call{flex:none;width:66px;height:56px;border-radius:14px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;box-shadow:0 8px 14px -8px rgba(227,20,20,.9)}
.txh .call b{font-family:var(--f-display);font-size:1.2rem;line-height:1.05}
.txh .call small{font-size:.52rem;font-weight:800;opacity:.92}
.txh .i{display:flex;flex-direction:column;min-width:0;gap:1px}
.txh .i>b{font-size:.84rem;color:#2B1A1F}
.txh .i>small{font-size:.68rem;color:#7A6064}
.txh .txh-lk{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
.txh .txh-lk button{border:1px solid #EBC4BF;background:#FFF8F7;color:#C8102E;border-radius:99px;padding:0 8px;font:inherit;font-size:.56rem;font-weight:800;cursor:pointer;line-height:1.7}
.txla{display:flex;flex-wrap:wrap;gap:7px;margin-top:4px;padding-top:12px;border-top:1.5px dashed #F2CFCB}
.txla .rd{display:inline-flex;align-items:center;gap:6px}
.txla .rd i{width:15px;height:15px;border-radius:4px;border:1.5px solid #E9B9B4;background:#fff;position:relative}
.txla .rd.on{background:#E31414;color:#fff;box-shadow:none}
.txla .rd.on i{border-color:#fff;background:#fff}
.txla .rd.on i::after{content:"";position:absolute;left:4px;top:1px;width:3.5px;height:7px;border:solid #E31414;border-width:0 2px 2px 0;transform:rotate(45deg)}
.lw.txrd .lw-sp{position:relative}
.lw.txrd .lw-sp::after{content:"";position:absolute;right:-5px;top:-5px;width:15px;height:15px;border-radius:50%;background:#E31414 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-8' fill='none' stroke='white' stroke-width='3'/%3E%3C/svg%3E") center/10px no-repeat;box-shadow:0 0 0 2px #fff}
#txcr-ov.txs-ov .pn{max-width:760px}
.txs{display:flex;flex-direction:column;gap:12px;background:#fff;border-radius:16px;padding:14px;box-shadow:0 0 0 1px #F1D9D6}
.txs-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:8px;border-bottom:2px solid #E31414}
.txs-hd small{font-family:var(--f-mono);font-size:.56rem;font-weight:800;letter-spacing:.14em;color:#E31414}
.txs-hd b{display:block;font-family:var(--f-display);font-size:1.05rem;color:#2B1A1F;line-height:1.25}
.txs-hd button{flex:none;border:0;border-radius:99px;background:linear-gradient(135deg,#FF7A7A,#E31414);color:#fff;font:inherit;font-size:.7rem;font-weight:800;padding:6px 12px;cursor:pointer}
.txs table{width:100%;border-collapse:collapse;font-size:.62rem;line-height:1.4}
.txs th{text-align:left;background:#FFF1F0;color:#C8102E;font-weight:800;padding:5px 6px;border-bottom:1px solid #F2CFCB}
.txs td{padding:5px 6px;border-bottom:1px solid #F5E3E1;color:#2B1A1F;vertical-align:top}
.txs td:first-child{font-family:var(--f-mono);font-weight:800;color:#E31414;white-space:nowrap}
.txs-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.txs-2>div{background:#FFF8F7;border-radius:12px;padding:9px 10px}
.txs-2 b{font-size:.74rem;color:#E31414}
.txs-2 p{margin:3px 0 0;font-size:.62rem;line-height:1.45;color:#2B1A1F}
.txs-2 p span{color:#9A7E82}
.txs-n{margin:0;font-size:.58rem;color:#9A7E82}
@media print{body.txs-print>*:not(#txcr-ov){display:none!important}body.txs-print #txcr-ov{position:static!important;display:block!important}body.txs-print #txcr-ov .bk,body.txs-print #txcr-ov .x,body.txs-print .np{display:none!important}body.txs-print #txcr-ov .pn{max-height:none!important;overflow:visible!important;background:#fff!important;padding:0!important;border-radius:0!important}@page{size:A4 portrait;margin:12mm}.txs{box-shadow:none!important}.txs table{font-size:9pt}}
`;

/* ---------- เลือกเครื่องบิน: เครื่องเดิมเปิดให้ทุกคน เครื่องลำใหม่ปิดปรับปรุง เข้าได้เฉพาะเจ้าของ ---------- */
/* ===== v999 เครื่องเดิม: ปุ่มบังคับ ปุ่มวิ่ง ปุ่มทำงาน แถบปุ่มด้านบน และหน้าตั้งค่าเกม แบบเดียวกับเครื่องลำใหม่ ===== */
var FWX_IC={
 up:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4 13 11H3z" fill="currentColor"/></svg>',
 run:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><g fill="currentColor"><rect x="5" y="7" width="7" height="3"/><rect x="8" y="5" width="3" height="2"/><rect x="4" y="10" width="9" height="2"/><rect x="11" y="9" width="2" height="1"/></g><g fill="currentColor" opacity=".45"><rect x="1" y="7" width="3" height="1"/><rect x="0" y="9" width="3" height="1"/></g></svg>',
 disp:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><g fill="#E31414"><rect x="4" y="2" width="6" height="1"/><rect x="3" y="3" width="1" height="6"/><rect x="10" y="3" width="1" height="6"/><rect x="4" y="9" width="6" height="1"/><rect x="10" y="10" width="2" height="2"/><rect x="12" y="12" width="2" height="2"/></g><rect x="4" y="3" width="6" height="6" fill="#FF7A7A"/><rect x="5" y="4" width="2" height="2" fill="#fff"/></svg>',
 snd:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><g fill="#E31414"><rect x="2" y="6" width="3" height="4"/><rect x="5" y="4" width="2" height="8"/><rect x="7" y="2" width="1" height="12"/></g><g fill="#FF7A7A"><rect x="10" y="5" width="1" height="6"/><rect x="12" y="3" width="1" height="10"/></g></svg>',
 ctl:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><rect x="1" y="5" width="14" height="7" fill="#E31414"/><rect x="2" y="6" width="12" height="5" fill="#FF7A7A"/><g fill="#fff"><rect x="4" y="7" width="1" height="3"/><rect x="3" y="8" width="3" height="1"/><rect x="10" y="7" width="1" height="1"/><rect x="12" y="9" width="1" height="1"/></g></svg>',
 play:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><rect x="2" y="2" width="12" height="12" fill="#E31414"/><rect x="3" y="3" width="10" height="10" fill="#fff"/><g fill="#E31414"><rect x="5" y="5" width="2" height="2"/><rect x="9" y="5" width="2" height="2"/><rect x="5" y="9" width="6" height="2"/></g></svg>',
 lang:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><rect x="1" y="2" width="10" height="8" fill="#E31414"/><rect x="5" y="6" width="10" height="8" fill="#FF7A7A"/><rect x="3" y="5" width="5" height="1" fill="#fff"/><rect x="8" y="9" width="5" height="1" fill="#fff"/><rect x="8" y="11" width="3" height="1" fill="#fff"/></svg>',
 acc:'<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><g fill="#E31414"><rect x="7" y="1" width="2" height="2"/><rect x="3" y="4" width="10" height="2"/><rect x="7" y="6" width="2" height="4"/><rect x="5" y="10" width="2" height="5"/><rect x="9" y="10" width="2" height="5"/></g></svg>'};
function fwxOn(){try{var V=G('V');return acOld()&&V&&V.view==='fly'&&V.fly&&V.fly.ph==='play'}catch(e){return false}}
function fwxPadMode(){try{return fwOpt('txPad')==='joy'?'joy':'btn'}catch(e){return 'btn'}}
function fwxNavPos(){var nv=document.querySelector('.flyw .fw-nav'),b=document.querySelector('.flyw .fw-side .fw-btns'),f=document.querySelector('.flyw');if(!nv||!b||!f)return;var r=b.getBoundingClientRect(),F=f.getBoundingClientRect();if(!r.height)return;var t=Math.round(r.bottom-F.top+6),rt=Math.round(F.right-r.right);if(nv.__t!==t||nv.__r!==rt){nv.__t=t;nv.__r=rt;nv.style.setProperty('top',t+'px','important');nv.style.setProperty('right',rt+'px','important')}}function fwxMount(){var on=fwxOn(),H=document.documentElement;H.classList.toggle('fwx',on);if(!on)return;try{fwxNavPos()}catch(e){}
 var fl=document.querySelector('.flyw');if(!fl)return;fl.classList.toggle('fwx-joy',fwxPadMode()==='joy');
 var ctl=fl.querySelector('.fw-ctl');
 if(ctl&&!ctl.querySelector('.fwx-pad')){var d=document.createElement('div');d.className='fwx-pad';d.innerHTML=['up','left','right','down'].map(function(k){return '<button type="button" class="fwx-d fwx-'+k+'" data-fwk="'+k+'" aria-label="'+({up:'เดินขึ้น',down:'เดินลง',left:'เดินซ้าย',right:'เดินขวา'})[k]+'">'+FWX_IC.up+'</button>'}).join('');ctl.insertBefore(d,ctl.firstChild)}
 if(ctl&&!ctl.querySelector('.fwx-run')){var r=document.createElement('button');r.type='button';r.className='fwx-run';r.setAttribute('data-fwx','run');r.setAttribute('aria-label','วิ่ง');r.innerHTML=FWX_IC.run+'<small>วิ่ง</small>';var rb=ctl.querySelector('.fw-rb');ctl.insertBefore(r,rb||null)}
 var rn=fl.querySelector('.fwx-run');if(rn)rn.setAttribute('aria-pressed',window.__fwxRun?'true':'false');
 }
function fwxSetSec(){var o=window.__fwxSetO;if(!o)return '';var FWo=(typeof FW!=='undefined'&&FW)?FW:null,cur=FWo&&FWo.optTab,out='';
 var T=[['disp','แสดงผล'],['snd','เสียง'],['ctl','การควบคุม'],['play','การเล่น'],['lang','ภาษา'],['acc','การเข้าถึง']];
 T.forEach(function(t){try{if(FWo)FWo.optTab=t[0];var h=o(),i=h.indexOf('<div class="op-body">'),j=h.lastIndexOf('<div class="op-foot">');if(i<0)return;var body=h.slice(i+21,j>i?j:h.length).replace(/<\/div>\s*$/,'');
  if(t[0]==='ctl'){var pm=fwxPadMode();body='<div class="op-row op-col"><span><b>ปุ่มเดิน</b></span><div class="op-seg"><button data-opt="txPad" data-ov="btn" class="'+(pm==='btn'?'on':'')+'">ปุ่มลูกศร</button><button data-opt="txPad" data-ov="joy" class="'+(pm==='joy'?'on':'')+'">จอยสติ๊ก</button></div></div>'+body}
  out+='<section class="fwx-sec"><h5>'+(FWX_IC[t[0]]||'')+'<span>'+t[1]+'</span></h5>'+body+'</section>'}catch(e){}});
 if(FWo)FWo.optTab=cur;var ver='';try{ver=FW_VER}catch(e){}
 return '<div class="fwx-hd"><b>ตั้งค่าเกม</b><button type="button" class="fwx-x" data-fwx="x" aria-label="ปิด">'+'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div><div class="op-body fwx-bd">'+out+'</div><div class="op-foot"><button data-optreset="1">คืนค่าเริ่มต้น</button><small>MYCROSOC Air '+ver+'</small></div>'}
function fwxAdd(){
 var sh=window.fwSetHTML;if(typeof sh==='function'){window.__fwxSetO=sh;window.fwSetHTML=function(){if(fwxOn()){try{return fwxSetSec()}catch(e){console.warn('fwx set',e)}}return sh.apply(this,arguments)}}
 var tk=window.fwTick;if(typeof tk==='function')window.fwTick=function(w,dt){try{if(window.__fwxRun&&acOld()&&w&&w.keys&&(w.keys.up||w.keys.down||w.keys.left||w.keys.right||(w.path&&w.path.length))&&!w.act)dt=dt*1.6}catch(e){}return tk.call(this,w,dt)};
 window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fwx]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();var k=b.getAttribute('data-fwx');
  if(k==='run'){window.__fwxRun=!window.__fwxRun;b.setAttribute('aria-pressed',window.__fwxRun?'true':'false');try{var w=fwW();if(w&&typeof fwMsg==='function')fwMsg(w,window.__fwxRun?'โหมดวิ่ง เดินเร็วขึ้น':'กลับมาเดินปกติ')}catch(_){}return}
  if(k==='x'){try{fwHudClose()}catch(_){var p=document.querySelector('.fw-hp.hp-set');if(p)p.remove()}return}},true);
 document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-opt="txPad"]');if(!t)return;setTimeout(function(){try{fwxMount()}catch(_){}},30)},true);
 setInterval(function(){try{fwxMount()}catch(e){}},400)}

var CSS15=`.tx-fo-bt{display:flex!important;align-items:center;gap:6px;flex-wrap:nowrap;width:100%}.tx-fo-bt .tx-fo-ps{flex:none!important;flex-wrap:nowrap!important;gap:2px!important;margin:0!important}.tx-fo-bt .tx-fo-ps i{width:11px!important;height:15px!important;min-width:0!important;border-radius:3px!important;padding:0!important}.tx-fo-bt .tx-fo-ps i::after{left:2px!important;right:2px!important;top:4px!important;height:7px!important;background-size:auto!important}.tx-fo-bt .tx-fo-yr{flex:1 1 auto!important;min-width:0;flex-wrap:nowrap!important;justify-content:flex-end;gap:4px!important;overflow-x:auto;scrollbar-width:none;margin:0!important}.tx-fo-bt .tx-fo-yr::-webkit-scrollbar{display:none}.tx-fo-bt .tx-fo-yr span{flex:none;white-space:nowrap;padding:2px 6px!important;font-size:.58rem!important;border-width:1.2px!important}html body #main .rsx-lk{position:relative;opacity:.62;filter:saturate(.7)}html body #main .rsx-lk::after{content:'';position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:50%;background:#FFFFFF url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23E31414' stroke-width='2.4' stroke-linecap='round'%3E%3Crect x='5' y='11' width='14' height='9' rx='2'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E") center/14px no-repeat;box-shadow:0 1px 4px rgba(227,20,20,.25);pointer-events:none;z-index:2}html.fwx body .flyw .fw-pa{z-index:6!important}@media (max-width:640px){html.fwx body .flyw .fw-pa{bottom:calc(max(14px,env(safe-area-inset-bottom)) + 236px)!important}html.fwx body .flyw .fw-pa b{max-height:30vh!important}}@media (max-height:440px) and (orientation:landscape){html.fwx body .flyw .fw-pa{left:calc(max(12px,env(safe-area-inset-left)) + 60px)!important;width:min(380px,calc(100% - 330px))!important;bottom:auto!important;top:calc(max(10px,env(safe-area-inset-top)) + 54px)!important}html.fwx body .flyw .fw-pa b{max-height:calc(100vh - 236px)!important}}@media (max-height:440px) and (orientation:landscape){html.fwx body .flyw .fw-side .fw-btns{position:absolute!important;right:calc(100% + 8px)!important;top:0!important;left:auto!important;bottom:auto!important;width:auto!important;display:grid!important;grid-template-columns:40px 40px!important;grid-auto-rows:40px!important;gap:6px!important;margin:0!important;max-height:none!important}html.fwx body .flyw .fw-side .fw-btns button{width:40px!important;height:40px!important;min-height:0!important}html.fwx body .flyw .fw-rb .fw-a,html.fwx body div.flyw .fw-a{width:84px!important;height:84px!important}html.fwx body .flyw .fwx-pad{transform:scale(.86);transform-origin:left bottom}html.fwx body .flyw.opt-padR .fwx-pad{transform-origin:right bottom}}\nhtml.fwx body .flyw .fw-ctl{left:12px!important;right:12px!important;bottom:max(16px,env(safe-area-inset-bottom))!important;align-items:flex-end!important}
html.fwx body .flyw:not(.fwx-joy) .fw-pad{display:none!important}
html.fwx body .flyw.fwx-joy .fwx-pad{display:none!important}
.fwx-pad{position:relative!important;width:156px!important;height:156px!important;flex:none!important;pointer-events:auto!important}
.fwx-d{position:absolute!important;width:56px!important;height:56px!important;padding:0!important;border-radius:14px!important;border:2px solid #F2B8B5!important;background:#FFFFFF!important;color:#E31414!important;box-shadow:0 4px 0 #F6C9C5!important;display:flex!important;align-items:center!important;justify-content:center!important;touch-action:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-tap-highlight-color:transparent!important;cursor:pointer!important}
.fwx-d svg{width:22px!important;height:22px!important}
.fwx-d:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #F6C9C5!important;background:#FFF0EE!important}
.fwx-up{left:50px!important;top:0!important}.fwx-down{left:50px!important;bottom:0!important}.fwx-left{left:0!important;top:50px!important}.fwx-right{right:0!important;top:50px!important}
.fwx-down svg{transform:rotate(180deg)!important}.fwx-left svg{transform:rotate(-90deg)!important}.fwx-right svg{transform:rotate(90deg)!important}
.fwx-run{flex:none!important;align-self:flex-end!important;margin:0 10px 6px auto!important;width:58px!important;height:58px!important;border-radius:50%!important;border:0!important;padding:0!important;background:#FFFFFF!important;box-shadow:inset 0 0 0 3px #F2B8B5,0 4px 0 #F6C9C5!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important;font:inherit!important;font-size:.6rem!important;font-weight:800!important;color:#B30F22!important;pointer-events:auto!important;cursor:pointer!important;-webkit-tap-highlight-color:transparent!important}
.fwx-run svg{width:24px!important;height:24px!important}
.fwx-run[aria-pressed="true"]{background:#F24A4A!important;color:#FFFFFF!important;box-shadow:inset 0 -4px 0 #B30F22!important}
html.fwx body .flyw .fw-rb{width:auto!important;height:auto!important;flex:none!important}
html.fwx body .flyw .fw-a{width:98px!important;height:98px!important;border-radius:50%!important;border:0!important;background:#FFF0EE!important;color:#B5636A!important;box-shadow:inset 0 0 0 3px #F6D3CF,0 5px 0 #F6D3CF!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;padding:8px!important;text-align:center!important;line-height:1.15!important}
html.fwx body .flyw .fw-a svg{width:30px!important;height:30px!important;stroke:#E31414!important}
html.fwx body .flyw .fw-a span{font-size:.72rem!important;font-weight:800!important;color:inherit!important;max-width:84px!important;white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:3!important;-webkit-box-orient:vertical!important;overflow:hidden!important}
html.fwx body .flyw .fw-a:active{transform:translateY(3px)!important}
html.fwx body .flyw.opt-padR .fw-ctl{flex-direction:row-reverse!important}
html.fwx body .flyw.opt-padR .fwx-run{margin:0 auto 6px 10px!important}
html.fwx body .flyw.opt-big .fwx-pad{transform:scale(1.14)!important;transform-origin:left bottom!important}
html.fwx body .flyw.opt-big .fw-a{transform:scale(1.1)!important;transform-origin:right bottom!important}
html.fwx body .flyw .fw-ob{background:#FFFFFF!important;border:2px solid #F3C7C7!important;border-radius:14px!important;box-shadow:0 4px 0 #F6C9C5!important}
html.fwx body .fw-hp.hp-set{position:fixed!important;left:10px!important;right:10px!important;top:calc(max(12px,env(safe-area-inset-top)) + 62px)!important;bottom:calc(max(12px,env(safe-area-inset-bottom)) + 8px)!important;width:auto!important;max-height:none!important;transform:none!important;display:flex!important;flex-direction:column!important;gap:0!important;padding:0!important;background:#FFFFFF!important;border:3px solid #F6C9C5!important;border-radius:16px!important;box-shadow:0 6px 0 #F6C9C5!important;overflow:hidden!important;z-index:2147483000!important}
.fwx-hd{display:flex!important;align-items:center!important;justify-content:space-between!important;padding:12px 14px 10px!important;border-bottom:2px solid #FBE3E1!important;flex:none!important}
.fwx-hd b{font-size:1rem!important;font-weight:800!important;color:#3A1A20!important}
.fwx-x{width:40px!important;height:40px!important;padding:0!important;border-radius:11px!important;border:2px solid #F3C7C7!important;background:#FFFFFF!important;color:#E31414!important;box-shadow:0 3px 0 #F6C9C5!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important}
.fwx-x svg{width:18px!important;height:18px!important}
html.fwx body .hp-set .op-body.fwx-bd{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;padding:12px 12px 18px!important;display:flex!important;flex-direction:column!important;gap:12px!important}
.fwx-sec{border:2px solid #F6D3CF!important;border-radius:12px!important;background:#FFFBFA!important;padding:10px 12px 6px!important;display:flex!important;flex-direction:column!important;gap:0!important}
.fwx-sec h5{display:flex!important;align-items:center!important;gap:8px!important;margin:0 0 6px!important;font-size:.92rem!important;font-weight:800!important;color:#3A1A20!important}
.fwx-sec h5 svg{width:22px!important;height:22px!important;flex:none!important}
html.fwx body .hp-set .fwx-sec .op-row{padding:9px 0!important;border-top:1px solid #F8E1DE!important;background:transparent!important;box-shadow:none!important;border-radius:0!important}
html.fwx body .hp-set .fwx-sec h5+.op-row{border-top:0!important}
html.fwx body .hp-set .fwx-sec .op-seg{background:transparent!important;gap:6px!important;padding:0!important;flex-wrap:wrap!important}
html.fwx body .hp-set .fwx-sec .op-seg button{flex:0 1 auto!important;min-width:54px!important;padding:7px 10px!important;border-radius:8px!important;border:2px solid #F3C7C7!important;background:#FFFFFF!important;color:#B5636A!important;box-shadow:none!important}
html.fwx body .hp-set .fwx-sec .op-seg button.on{background:#E31414!important;border-color:#E31414!important;color:#FFFFFF!important;box-shadow:0 3px 0 #B30F22!important}
html.fwx body .hp-set .op-foot{flex:none!important;padding:10px 14px!important;border-top:2px solid #FBE3E1!important;display:flex!important;align-items:center!important;justify-content:space-between!important;background:#FFFFFF!important}

html.fwx body .flyw .fw-a.on{background:radial-gradient(circle at 35% 30%,#FF7A7A,#E31414)!important;color:#FFFFFF!important;box-shadow:0 0 0 4px #FFFFFF,0 6px 0 4px #B30F22!important}
html.fwx body .flyw .fw-a.on svg{stroke:#FFFFFF!important}html.fwx body .flyw .fwx-run{display:none!important}html.fwx body .flyw .fw-freeb{right:calc(max(12px,env(safe-area-inset-right)) + 112px)!important;left:auto!important;bottom:calc(max(14px,env(safe-area-inset-bottom)) + 4px)!important;width:56px!important;height:56px!important}html.fwx body .flyw.opt-padR .fw-freeb{right:auto!important;left:calc(max(12px,env(safe-area-inset-left)) + 112px)!important}@media (max-height:440px) and (orientation:landscape){html.fwx body .flyw .fw-freeb{right:calc(max(12px,env(safe-area-inset-right)) + 96px)!important;width:50px!important;height:50px!important}html.fwx body .flyw.opt-padR .fw-freeb{left:calc(max(12px,env(safe-area-inset-left)) + 96px)!important}html.fwx body .flyw .fw-pa{left:calc(max(12px,env(safe-area-inset-left)))!important;width:min(380px,calc(100% - 270px))!important}}html.fwx body .flyw .fw-nav,html.fwx body .flyw.opt-padR .fw-nav{left:auto!important;bottom:auto!important;transform:none!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:6px!important;max-width:none!important;align-items:flex-end!important}html.fwx body .flyw .fw-nav .nb-dk{display:none!important}html.fwx body .flyw .fw-nav .fw-nb{width:44px!important;min-width:0!important;padding-left:0!important;padding-right:0!important}@media (max-width:640px){html.fwx body .flyw .fw-pa{bottom:calc(max(14px,env(safe-area-inset-bottom)) + 176px)!important;width:calc(100% - 84px)!important}}@media (max-height:440px) and (orientation:landscape){html.fwx body .flyw .fw-nav,html.fwx body .flyw.opt-padR .fw-nav{flex-direction:row!important}html.fwx body .flyw .fw-nav .fw-nb{width:40px!important;height:44px!important}html.fwx body .flyw .fw-pa{width:min(370px,calc(100% - 230px))!important}}`;
/* ===== v1000 เครื่องเดิม หน้าตาแบบเครื่องลำใหม่ ขั้นที่ 1: เบาะชั้นประหยัดและพื้น คงสีเดิมของเครื่องเดิม ===== */
function cbxAdd(){
 try{if(typeof cbSeat!=='function'||typeof CB==='undefined')return}catch(e){return}
 window.cbSeat=function(){return fwS('cbx-se',14,12,function(c,R){
  /* ที่วางแขนยาวตลอดเบาะ แบบเครื่องลำใหม่ */R('#CFC6CA',0,1,2,10);R('#E9E3E5',0,1,2,2);R('#CFC6CA',12,1,2,10);R('#E9E3E5',12,1,2,2);R('#B9AEB3',0,10,2,2);R('#B9AEB3',12,10,2,2);
  /* ขอบหน้าเบาะ */R(CB.red3,2,0,10,2);R(CB.red2,2,1,10,1);
  /* เบาะนั่ง มีแถบไฮไลต์ด้านบน */R(CB.red,2,2,10,9);R('#F0404F',3,3,8,1);R('#F0404F',3,4,1,5);R(CB.red2,2,10,10,1);
  /* เข็มขัดนิรภัย */R('#8E8A9A',3,7,3,1);R('#8E8A9A',8,7,3,1);R('#D8DAE2',6,6,2,3);R('#FFFFFF',6,6,2,1)})};
 window.cbBack=function(){return fwS('cbx-sb',14,5,function(c,R){
  /* พนักพิง โครงเข้ม จอที่หลังเบาะ ผ้าคลุมศีรษะสีขาวด้านบน */R('#D7CDD0',0,0,14,5);R(CB.red2,1,0,12,5);R(CB.red3,1,0,12,1);
  R(CB.scr2,5,0,4,3);R(CB.scr,6,1,2,1);R(CB.wht,2,3,10,2);R('#F3D3D6',2,4,10,1);R('#B3A7AC',0,4,1,1);R('#B3A7AC',13,4,1,1)})};
 window.cbCarpet=function(v){return fwS('cbx-cp'+v,16,16,function(c,R){for(var y=0;y<16;y++)for(var x=0;x<16;x++){var n=cbH(x+v*16,y,11);R(x%4===1?'#CC4458':n>.86?'#D24A5E':n<.12?'#BC2E44':'#C73D52',x,y,1,1)}},false)};
 window.cbFloor=function(){return fwS('cbx-fl',16,16,function(c,R){R('#EFE6E7',0,0,16,16);R('#E2D4D6',0,0,16,1);R('#E2D4D6',0,0,1,16);R('#FAF6F6',1,1,15,1);
  [[4,4],[11,4],[4,11],[11,11]].forEach(function(p){R('#E2D4D6',p[0],p[1],2,2);R('#F7F1F2',p[0],p[1],1,1)})},false)};
 var ot=window.fwTile;if(typeof ot==='function')window.fwTile=function(c,R,d,x,y,X,Y,now){var r=ot.apply(this,arguments);try{var f=d.f[y][x],T=FW.T;if(f==='.'&&(x===4||x===9||x===3||x===10)){var ex=x<7?X+1:X+T-2;R('rgba(255,224,229,.38)',ex,Y,1,T);/* v1021 เอาจุดไฟขาวริมทางเดินออก ตอนกลางคืนมันเรืองทับตัวละคร */0}}catch(e){}return r};
 try{['se','sb'].forEach(function(k){if(FW.spr)delete FW.spr[k]})}catch(e){}}

/* ===== v1001 เบาะชั้นประหยัดขนาดเต็มช่อง ออกแบบตามเบาะเครื่องบินพาณิชย์จริง ===== */
var CBX_OL='#2B1A1F';
function cbxSeatFull(){if(FW.spr['cbx-full3'])return FW.spr['cbx-full3'];var cv=document.createElement('canvas');cv.width=16;cv.height=20;var c=cv.getContext('2d');var R=function(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)};
 /* เบาะกว้างเต็มช่อง ที่วางแขนใช้ร่วมกับเบาะข้างๆ แบบชุดเบาะสามที่นั่งจริง  แถว 0 คือ Y+3 ของช่อง */
 R(CBX_OL,1,0,14,1);
 /* ที่วางแขนร่วม ขอบซ้ายขวา 1 จุด ต่อกับเบาะข้างเป็นแขน 2 จุด ฝาครอบสีอ่อน */R('#CFC6CA',0,1,1,7);R('#CFC6CA',15,1,1,7);R('#E9E3E5',0,1,1,3);R('#E9E3E5',15,1,1,3);R('#8E8A9A',0,5,1,1);R('#8E8A9A',15,5,1,1);
 /* เบาะนั่งกว้าง 14 จุด ขอบหน้าโค้ง ปีกข้าง ผ้าสองแผงเย็บตะเข็บ */R(CB.red3,2,1,12,1);R(CB.red2,1,2,14,1);R(CB.red,1,3,14,5);R(CB.red2,1,3,1,5);R(CB.red2,14,3,1,5);R('#F0404F',2,3,12,1);R('#F0404F',2,4,1,3);R('#D51C30',5,4,1,3);R('#D51C30',10,4,1,3);R('#D51C30',2,6,12,1);
 /* เข็มขัดนิรภัย สายสองข้าง หัวล็อกโลหะ */R('#8E8A9A',2,7,5,1);R('#8E8A9A',9,7,5,1);R('#D8DAE2',7,6,2,2);R('#FFFFFF',7,6,2,1);
 /* พนักพิง เปลือกแยกแต่ละที่นั่ง เห็นร่องระหว่างพนัก */R(CBX_OL,0,8,16,12);R('#D7CDD0',1,8,14,11);R(CB.red2,1,8,14,11);
 /* หมอนรองศีรษะเต็มความกว้าง ปีกสองข้าง ผ้าคลุมสีขาว แถบแดงกลาง */R(CB.red3,1,8,1,3);R(CB.red3,14,8,1,3);R(CB.wht,2,8,12,2);R('#F3D3D6',2,10,12,1);R(CB.red,7,8,2,1);
 /* จอความบันเทิง 10 จุด กรอบเข้ม */R(CB.ink,3,11,10,5);R(CB.scr2,4,12,8,3);R(CB.scr,4,12,8,1);R('#9AA8C8',5,13,1,1);
 /* สลักโต๊ะพับ กระเป๋าหลังเบาะ ฐานพนัก */R('#B9AEB3',7,16,2,1);R(CB.red3,2,17,12,1);R('#F3D3D6',4,17,3,1);R(CB.red3,1,18,14,1);
 return FW.spr['cbx-full3']=cv}
function cbxBackPart(){if(FW.spr['cbx-bk3'])return FW.spr['cbx-bk3'];var src=cbxSeatFull(),cv=document.createElement('canvas');cv.width=15;cv.height=12;cv.getContext('2d').drawImage(src,1,8,15,12,0,0,15,12);return FW.spr['cbx-bk3']=cv}
function cbx2Add(){try{if(typeof CB==='undefined'||typeof FW==='undefined')return}catch(e){return}
 window.fwSeatE=function(){window.__cbxSit=1;return cbxSeatFull()};window.fwBack=function(){window.__cbxSit=0;return cbxBackPart()};
 /* ผู้โดยสารนั่งจริง: เลื่อนตัวลงให้ไหล่อยู่ระดับหมอนรองศีรษะ ลำตัวอยู่หลังพนักพิง */
 var cs=window.charSprite,SH=new WeakMap();if(typeof cs==='function')window.charSprite=function(a,dir,fr,pose){var s0=cs.apply(this,arguments);try{if(window.__cbxSit&&pose==='sit'&&s0&&s0.width){var m=SH.get(s0);if(!m){m=document.createElement('canvas');m.width=s0.width;m.height=s0.height+9;m.getContext('2d').drawImage(s0,0,9);SH.set(s0,m)}return m}}catch(e){}return s0};
 var ife=window.fwIfe;if(typeof ife==='function')window.fwIfe=function(c,R,w,s,X,Y,now){return ife.call(this,c,R,w,s,X,Y+3,now)}}

/* ===== v1004 เครื่องเดิม หน้าตาแบบเครื่องลำใหม่ ขั้นที่ 2 ถึง 4: ผนังและหน้าต่าง ประตู เบาะชั้นธุรกิจ และสวีทชั้นหนึ่ง คงสีเดิม ===== */
function cbxCv(k,w,h,f){if(FW.spr[k])return FW.spr[k];var cv=document.createElement('canvas');cv.width=w;cv.height=h;var c=cv.getContext('2d');c.imageSmoothingEnabled=false;f(c,function(col,x,y,ww,hh){if(ww<=0||hh<=0)return;c.fillStyle=col;c.fillRect(x,y,ww,hh)});return FW.spr[k]=cv}
/* ผนังลำตัว: โครงฉนวน แผงผนังโค้ง ขอบพนักวางแขน ช่องลมคืนด้านล่าง  L คือผนังซ้าย ด้านในคือขวา */
function cbxWall(L,kind,y){return cbxCv('cbx-w2'+(L?1:0)+kind+(y%2),18,18,function(c,R0){/* v1020 แอปวาดผนังที่ X-1,Y-1 จึงเว้นขอบ 1 พิกเซลรอบภาพ ไม่ให้เกิดรูเห็นพื้นหลัง */var R=function(col,x,yy,w,h){R0(col,(L?x:16-x-w)+1,yy+1,w,h)};
 R(CB.pnl3,0,0,1,16);R(CB.pnl2,1,0,3,16);R(CB.pnl2,4,0,2,16);R(CB.pnl,6,0,4,16);R(CB.wht,10,0,1,16);R(CB.pnl,11,0,1,16);
 R('#EADDDF',12,0,3,16);R(CB.wht,12,0,1,16);R(CB.pnl3,15,0,1,16);
 if(y%2){R('#E8DFE1',4,15,8,1)}else{for(var i=4;i<12;i+=2)R(CB.pnl3,13,i,1,1)}
 if(kind==='W'){/* กรอบหน้าต่างลึก ขอบมน วงขอบสองชั้น */R(CB.pnl3,4,1,7,14);R(CB.pnl3,5,0,5,16);R(CB.wht,5,2,5,12);R('#F7F2F3',5,1,5,1);R(CB.pnl2,5,14,5,1);R(CB.pnl3,5,2,1,1);R(CB.pnl3,9,2,1,1);R(CB.pnl3,5,13,1,1);R(CB.pnl3,9,13,1,1)}},false)}
function cbxWin(c,R,X,Y,L){var sky=FW.L?fwRgb(FW.L.s):'#BFD9F0',cl=FW.L?fwRgb(FW.L.cl):'#FFFFFF',x=X+6;
 R(sky,x,Y+3,4,10);R(cl,x,Y+10,4,3);R('rgba(255,255,255,.7)',x,Y+7,1,2);
 /* ม่านบังแดดดึงลงครึ่งบน มีที่จับ */R('#F4EEEF',x,Y+3,4,3);R('#E2D8DA',x,Y+6,4,1);R(CB.pnl3,x+1,Y+6,2,1);
 /* มุมโค้งของกระจก */R(CB.wht,x,Y+3,1,1);R(CB.wht,x+3,Y+3,1,1);R(CB.wht,x,Y+12,1,1);R(CB.wht,x+3,Y+12,1,1)}
/* ประตูทางออกแบบปลั๊ก: กรอบซีล แผงประตู ช่องมอง คันโยกเปิด คันอาร์มสไลด์ กล่องสไลด์ ราวจับ */
function cbxDoor(c,R0,d,x,y,X,Y){var L=x===0,R=function(col,xx,yy,w,h){R0(col,L?X+xx:X+16-xx-w,Y+yy,w,h)};var top=!d.f[y-1]||d.f[y-1][x]!=='D',bot=!d.f[y+1]||d.f[y+1][x]!=='D';
 var sky=FW.L?fwRgb(FW.L.s):'#BFD9F0';
 /* โครงลำตัวและกรอบซีลประตู */R(CB.pnl3,0,0,1,16);R(CB.pnl2,1,0,3,16);R(CB.stl3,4,0,11,16);R(CB.stl,5,0,9,16);R('#F4F5F8',6,0,1,16);R(CB.stl2,13,0,1,16);R(CB.pnl3,15,0,1,16);R('#EADDDF',14,0,1,16);
 if(top){R(CB.stl3,4,0,11,2);R(CB.red,5,2,9,1);
  /* ช่องมองกลมกรอบหนา เห็นท้องฟ้า */R(CB.stl3,7,4,5,6);R(CB.stl3,8,3,3,8);R(sky,8,5,3,4);R(CB.wht,8,5,1,1);
  /* คันอาร์มสไลด์สีแดง */R(CB.red,6,12,6,2);R(CB.red3,6,13,6,1);R(CB.stl3,12,12,1,2)}
 else if(bot){/* กล่องสไลด์ เกจแรงดัน หน้าต่างสถานะ คานยึดสไลด์ */R(CB.stl2,6,1,7,10);R(CB.stl,7,2,5,8);R('#F4F5F8',7,2,5,1);srpDisc(c,'#7FE0A8',L?X+9:X+6,Y+5,1);R(CB.red,8,7,3,2);R(CB.wht,9,7,1,1);R(CB.red,5,12,9,1);R(CB.stl3,4,14,11,2)}
 else{/* คันโยกเปิดประตูและป้ายวิธีใช้ */R(CB.stl3,9,1,2,13);R(CB.stl,9,1,1,13);R(CB.wht,6,4,2,6);R(CB.red,6,4,2,1)}
 /* ราวจับฝั่งห้องโดยสาร */R(CB.stl3,14,2,1,12);R(CB.wht,14,2,1,1)}
/* ที่นั่งชั้นธุรกิจแบบห้องส่วนตัว: เปลือกที่นั่ง จอหน้า ช่องวางเท้า เบาะหนัง หมอน คอนโซลข้าง */
function cbxBiz(W,H,fl){return cbxCv('cbx-b'+W+'x'+H+(fl?1:0),W,H,function(c,R){var sx=fl?4:9,cx=fl?W-8:2;
 R('#E9E3E5',1,1,W-2,H-2);R('#D9D2D5',2,1,W-4,H-2);R('#F7F3F4',3,2,W-6,H-4);
 /* จอหน้าและช่องวางเท้ามีเบาะรองเท้า */R(CB.ink,sx+2,2,15,4);R(CB.scr2,sx+3,2,13,3);R(CB.scr,sx+3,2,13,1);R(CB.ink,sx+4,6,11,4);R(CB.red2,sx+5,7,9,3);R(CB.red,sx+5,7,9,1);
 /* เบาะหนังเย็บลาย ปีกข้าง เข็มขัด */R(CB.red2,sx,11,19,17);R(CB.red,sx+1,11,17,12);R('#F0404F',sx+2,12,15,1);R('#D51C30',sx+2,15,15,1);R('#D51C30',sx+2,19,15,1);R(CB.red2,sx+1,11,1,12);R(CB.red2,sx+17,11,1,12);
 R('#8E8A9A',sx+2,18,6,1);R('#8E8A9A',sx+11,18,6,1);R('#D8DAE2',sx+8,17,3,2);
 /* พนักพิงและหมอน ผ้าห่มพับ */R(CB.red3,sx,23,19,5);R(CB.wht,sx+4,24,11,3);R('#F3D3D6',sx+4,26,11,1);R('#FBE7EA',sx+1,21,5,2);
 /* คอนโซลข้าง: โคมไฟ ขวดน้ำ รีโมต โต๊ะค็อกเทล ช่องโต๊ะพับ */R('#E2D8DA',cx,2,6,27);R(CB.wht,cx+1,3,4,8);srpDisc(c,'#FFE7B8',cx+3,5,1);R(CB.pnl3,cx+1,12,4,1);R(CB.wht,cx+1,14,2,5);R(CB.scr,cx+1,14,2,1);R(CB.ink,cx+3,15,2,4);R(CB.stl2,cx+1,21,4,6);R('#F4F5F8',cx+2,22,2,2);R(CB.pnl3,cx+5,2,1,27);
 /* ขอบกั้นความเป็นส่วนตัว */R('#E9E3E5',fl?1:W-3,3,2,H-6)})}
/* สวีทชั้นหนึ่งริมหน้าต่าง: ผนังสูง ประตูเลื่อน จอใหญ่ โต๊ะทำงาน อาร์มแชร์หนัง ออตโตมัน ตู้เสื้อผ้า */
function cbxSuite(W,H,A,row){return cbxCv('cbx-su3'+W+'x'+H+(A?'A':'K'),W,H,function(c,R0){var R=function(col,x,y,w,h){R0(col,A?x:W-x-w,y,w,h)};
 R('#FFF4EE',0,0,W,H);for(var yy=4;yy<H-4;yy+=6)R('#FBE9E3',3,yy,W-6,1);
 /* ผนังหน้า ผนังหลัง และผนังฝั่งทางเดินพร้อมช่องประตูเลื่อน */R(CB.wht,0,0,W,3);R('#E8A0A0',0,2,W,1);R(CB.wht,0,H-3,W,3);R('#E8A0A0',0,H-3,W,1);
 R(CB.wht,W-3,0,3,32);R('#E8A0A0',W-3,0,1,32);R(CB.wht,W-3,48,3,H-48);R('#E8A0A0',W-3,48,1,H-48);R('#F4E4DF',W-6,33,3,14);R(CB.wht,W-6,33,1,14);R(CB.red,W-5,39,1,3);
 /* จอใหญ่บนผนังหน้า */R(CB.ink,17,3,13,4);R(CB.scr2,18,3,11,3);R(CB.scr,18,3,11,1);
 /* โต๊ะทำงาน โคมไฟ แจกันดอกไม้ เมนู */R(CB.wht,17,8,13,9);R(CB.pnl3,17,16,13,1);srpDisc(c,'#FFE7B8',A?20:W-20,11,2);srpDisc(c,'#FF7A7A',A?26:W-26,10,2);R('#3FB37A',A?26:W-27,12,1,2);R('#FFC9D0',A?22:W-25,13,3,2);
 /* ออตโตมันหน้าที่นั่ง */R(CB.red2,3,3,11,8);R(CB.red,4,4,9,5);R('#F0404F',4,4,9,1);R('#FBE7EA',4,8,9,2);
 /* อาร์มแชร์หนัง ที่วางแขนกว้าง เบาะเย็บ หมอนหนุน พนักพิงสูง */R('#E2D8DA',2,13,13,17);R(CB.red2,4,13,9,17);R(CB.red,5,14,7,10);R('#F0404F',5,14,7,1);R('#D51C30',5,18,7,1);R('#D51C30',5,21,7,1);R(CB.wht,2,13,2,10);R(CB.wht,13,13,2,10);R(CB.red3,4,25,9,5);R(CB.wht,5,26,7,2);R('#F3D3D6',5,28,7,1);
 /* แผงควบคุมที่นั่งบนแขน */R(CB.ink,13,17,2,3);R('#9AD0B4',13,18,1,1);
 /* ตู้เสื้อผ้าและที่เก็บของด้านหลัง ป้ายเลขที่นั่ง */R('#F4E4DF',2,36,13,10);R(CB.wht,3,37,11,3);R(CB.pnl3,8,40,1,6);R('#E58C86',7,42,1,2);R('#E58C86',9,42,1,2);
 /* ช่องลิ้นชักริมหน้าต่าง */R('#F7D6D6',17,20,11,12);R(CB.wht,18,21,9,1);R('#E8A0A0',18,26,9,1);/* มินิบาร์และกระจกแต่งตัว */R(CB.wht,17,48,12,10);R(CB.pnl3,17,57,12,1);R('#BFD9F0',18,49,4,4);R(CB.wht,18,49,1,1);[23,25,27].forEach(function(bx,i){R(i===1?'#FF7A7A':'#9AD0B4',bx,50,1,4);R(CB.pnl3,bx,49,1,1)});/* พรมหน้าตู้ */R('#F7D6D6',3,49,12,9);R('#FBE9E3',4,50,10,7)});}
function cbxSuite2(W,H){return cbxCv('cbx-sm'+W+'x'+H,W,H,function(c,R){R('#FFF4EE',0,0,W,H);for(var yy=4;yy<H-4;yy+=6)R('#FBE9E3',3,yy,W-6,1);
 R(CB.wht,0,0,W,3);R('#E8A0A0',0,2,W,1);R(CB.wht,0,H-3,W,3);R('#E8A0A0',0,H-3,W,1);
 [0,W-3].forEach(function(x){R(CB.wht,x,0,3,32);R('#E8A0A0',x===0?2:x,0,1,32);R(CB.wht,x,48,3,H-48);R('#E8A0A0',x===0?2:x,48,1,H-48);R('#F4E4DF',x===0?3:W-6,33,3,14);R(CB.red,x===0?4:W-5,39,1,3)});
 /* ฉากกั้นกลางเลื่อนลงได้ สำหรับคู่เดินทาง */R(CB.wht,31,3,2,28);R('#E8A0A0',31,3,1,28);R('#F4E4DF',31,31,2,14);
 [17,33].forEach(function(sx,i){/* จอ ออตโตมัน อาร์มแชร์ */R(CB.ink,sx,3,13,3);R(CB.scr2,sx+1,3,11,2);R(CB.red2,sx+1,6,11,6);R(CB.red,sx+2,7,9,4);R('#FBE7EA',sx+2,10,9,1);
  R('#E2D8DA',sx-1,13,15,17);R(CB.red2,sx+1,13,11,17);R(CB.red,sx+2,14,9,10);R('#F0404F',sx+2,14,9,1);R('#D51C30',sx+2,18,9,1);R('#D51C30',sx+2,21,9,1);R(CB.red3,sx+1,25,11,5);R(CB.wht,sx+2,26,9,2);R('#F3D3D6',sx+2,28,9,1)});
 /* โต๊ะข้างสองฝั่ง โคมไฟ ดอกไม้ */[4,50].forEach(function(tx){R(CB.wht,tx,4,10,9);R(CB.pnl3,tx,12,10,1);srpDisc(c,'#FFE7B8',tx+3,7,2);srpDisc(c,'#FF7A7A',tx+7,7,1);R('#F4E4DF',tx,36,10,10);R(CB.wht,tx+1,37,8,3)})})}
function cbx3Add(){try{if(typeof CB==='undefined'||typeof FW==='undefined')return}catch(e){return}
 window.cbWall=cbxWall;window.cbWin=cbxWin;
 var ot=window.fwTile;if(typeof ot==='function')window.fwTile=function(c,R,d,x,y,X,Y,now){var f=d.f[y]&&d.f[y][x];if(f==='D'&&(x===0||x===d.W-1)){try{cbxDoor(c,R,d,x,y,X,Y);return}catch(e){}}
  var r=ot.apply(this,arguments);try{var T=FW.T;if(x===1&&d.f[y][0]==='D'){R(CB.stl2,X,Y,2,T);R(CB.wht,X,Y,1,T)}else if(x===d.W-2&&d.f[y][d.W-1]==='D'){R(CB.stl2,X+T-2,Y,2,T);R(CB.wht,X+T-1,Y,1,T)}}catch(e){}return r};
 var od=window.fwDrawObj;if(typeof od==='function')window.fwDrawObj=function(c,R,o,X,Y,now,dk){try{var T=FW.T,W=o.w*T,H=o.h*T;
  if(o.k==='bseat'){c.drawImage(cbxBiz(W,H,o.flip),X,Y);return}
  if(o.k==='suite'){c.drawImage(cbxSuite(W,H,o.side==='A',o.row),X,Y);flyTxt(c,String(o.row)+(o.side==='A'?'A':'K'),o.side==='A'?X+18:X+4,Y+39,'#E8A0A0');return}
  if(o.k==='suite2'){c.drawImage(cbxSuite2(W,H),X,Y);flyTxt(c,o.row+'E',X+5,Y+39,'#E8A0A0');flyTxt(c,o.row+'F',X+50,Y+39,'#E8A0A0');return}}catch(e){}
  return od.apply(this,arguments)}}

/* ===== v1005 คอนโซลกลางชั้นธุรกิจ: ตู้มีมิติ พื้นหินอ่อน โคมไฟอ่านหนังสือมีแสงตกกระทบ แก้วน้ำ ขวดน้ำ ช่องเก็บของ แผงปลั๊ก ===== */
function cbxConsole(W,H){return cbxCv('cbx-con2'+W+'x'+H,W,H,function(c,R){
 var P=function(col,x,y){R(col,x,y,1,1)},disc=function(col,cx,cy,r){for(var y=-r;y<=r;y++)for(var x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6)P(col,cx+x,cy+y)};
 /* เงาตกกระทบพื้น */c.fillStyle='rgba(96,26,46,.16)';c.fillRect(4,29,26,2);c.fillRect(29,6,2,24);
 /* ตัวตู้ ด้านหน้าเห็นความหนา */R('#CDBFC2',2,3,28,27);R('#E2D4D6',3,25,26,4);R('#D6C7CA',3,28,26,1);R('#EADDDF',3,25,26,1);
 /* พื้นโต๊ะหินอ่อน ไล่แสงจากมุมซ้ายบน */var g=c.createLinearGradient(3,4,28,24);g.addColorStop(0,'#FFFFFF');g.addColorStop(.55,'#FBF5F4');g.addColorStop(1,'#F1E6E6');c.fillStyle=g;c.fillRect(3,4,26,21);
 for(var i=0;i<60;i++){var h=cbH(i,7,31),x=3+Math.floor(h*26),y=4+Math.floor(cbH(i,13,17)*21);P(cbH(i,3,5)>.5?'#EFE2E2':'#F6EDED',x,y);if(cbH(i,9,2)>.7)P('#EBDCDC',Math.min(28,x+1),Math.min(24,y+1))}
 /* ขอบโลหะและเส้นตกแต่ง */R('#FFFFFF',3,4,26,1);R('#FFFFFF',3,4,1,21);R('#E3D5D7',28,5,1,20);R('#E3D5D7',4,24,25,1);R('#E8A0A0',3,25,26,1);
 /* โคมไฟอ่านหนังสือ: ฐานโลหะ แสงอุ่นตกบนโต๊ะ โป๊ะผ้า */var lg=c.createRadialGradient(16,10,1,16,10,10);lg.addColorStop(0,'rgba(255,214,150,.55)');lg.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=lg;c.fillRect(5,3,22,17);
 disc('#BDB2B6',16,11,3);disc('#D8CED1',16,11,2);R('#A9A0A4',16,8,1,3);disc('#D9BC96',16,8,4);disc('#F6E2C4',16,8,3);disc('#FFF1DC',16,8,2);disc('#FFF8EC',15,7,1);P('#FFFFFF',14,6);R('#D8C3A8',13,11,7,1);
 /* แก้วน้ำบนที่รองแก้ว */disc('#E8A0A0',8,19,3);disc('#F4C3C3',8,19,2);disc('#C9CBD4',8,18,2);disc('#BFD9F0',8,18,1);P('#FFFFFF',7,17);P('#FFFFFF',9,19);c.fillStyle='rgba(96,26,46,.12)';c.fillRect(9,21,3,1);
 /* ขวดน้ำ ฉลากและฝา */R('#E9EEF6',22,13,4,9);R('#FFFFFF',22,13,1,9);R('#DCEBFA',22,16,4,3);R('#E31414',22,17,4,1);R('#7FB2E0',23,11,2,2);R('#5D8FC0',23,12,2,1);c.fillStyle='rgba(96,26,46,.14)';c.fillRect(26,15,1,7);
 /* ช่องเก็บของ ฝาปิดและมือจับ */R('#E9DCDD',12,15,8,8);R('#F7F0F0',12,15,8,1);R('#D4C6C9',12,22,8,1);R('#D4C6C9',19,15,1,8);R('#BDB2B6',14,19,4,1);R('#FFFFFF',14,18,4,1);
 /* แผงปลั๊กไฟ ช่อง USB ไฟสถานะ ที่ด้านหน้าตู้ */R('#C9CBD4',5,26,8,2);R(CB.ink,6,26,1,1);R(CB.ink,8,26,1,1);R(CB.ink,10,26,2,1);R('#7FE0A8',12,26,1,1);R('#C9CBD4',20,26,6,2);R(CB.ink,21,26,1,1);R(CB.ink,23,26,1,1);
 /* ที่แขวนหูฟังด้านข้าง */R('#A9ACB8',2,11,1,4);R('#C9CBD4',2,11,1,1)})}
function cbx4Add(){var od=window.fwDrawObj;if(typeof od!=='function')return;window.fwDrawObj=function(c,R,o,X,Y,now,dk){try{if(o.k==='console'){var T=FW.T;c.drawImage(cbxConsole(o.w*T,o.h*T),X,Y);
  /* แสงโคมไฟเข้มขึ้นตอนหรี่ไฟห้องโดยสาร */var L=FW.L,dark=L&&L.dk!=null?L.dk:0;try{if(!dark&&L&&L.tod&&/กลางคืน|ดึก|night/i.test(String(L.tod[1]||'')))dark=.6}catch(_){}
  if(dark>0){var g=c.createRadialGradient(X+16,Y+10,1,X+16,Y+10,16);g.addColorStop(0,'rgba(255,214,150,'+(.35*dark).toFixed(3)+')');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(X-2,Y-4,36,32)}return}}catch(e){}
  return od.apply(this,arguments)}}

/* ===== v1006 ที่นั่งชั้นธุรกิจ: เปลือกที่นั่งมีความหนา แสงเงา จอส่องสว่าง ช่องวางเท้าลึก เบาะหนังเย็บร่อง คอนโซลพร้อมของใช้ ===== */
function cbxBizBase(W,H){return cbxCv('cbx-bb'+W+'x'+H,W,H,function(c,R){
 var P=function(col,x,y){R(col,x,y,1,1)},disc=function(col,cx,cy,r){for(var y=-r;y<=r;y++)for(var x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6)P(col,cx+x,cy+y)},LG=function(x0,y0,x1,y1,a,b){var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 var sx=9,cx=2;
 /* เงาตกบนพื้น */c.fillStyle='rgba(96,26,46,.16)';c.fillRect(3,30,28,2);c.fillRect(30,3,2,27);
 /* เปลือกที่นั่ง ไล่แสงและด้านหน้าที่เห็นความหนา */c.fillStyle=LG(1,1,30,30,'#FBF8F8','#D3CBCE');c.fillRect(1,1,29,29);R('#C6BCC0',1,27,29,3);R('#D8CFD2',1,27,29,1);R('#FFFFFF',1,1,29,1);R('#FFFFFF',1,1,1,26);R('#BDB2B6',29,2,1,25);
 /* ปีกกั้นฝั่งทางเดิน ขอบมน */R('#E9E3E5',28,3,2,23);R('#FFFFFF',28,3,1,23);R('#C9C0C3',29,26,1,1);
 /* ช่องที่นั่งลึกลงไป */c.fillStyle=LG(sx,3,sx+19,27,'#EDE6E8','#DCD3D6');c.fillRect(sx-1,2,21,25);R('#CFC6CA',sx-1,2,21,1);R('#CFC6CA',sx-1,2,1,25);
 /* จอหน้า กรอบ จอสว่าง แสงจอตกลงในช่องวางเท้า */R(CB.ink,sx+2,2,15,5);c.fillStyle=LG(sx+3,3,sx+16,5,'#8A9BC2',CB.scr2);c.fillRect(sx+3,3,13,3);R('#B7C4E0',sx+3,3,13,1);R('#FFFFFF',sx+4,3,3,1);
 /* ช่องวางเท้าลึก ไล่เงาจากมืดไปสว่าง เบาะรองเท้าหนัง */c.fillStyle=LG(0,7,0,11,'#3A2228','#6E5A60');c.fillRect(sx+3,7,13,4);c.fillStyle='rgba(150,170,220,.22)';c.fillRect(sx+4,7,11,2);
 c.fillStyle=LG(sx+4,8,sx+15,11,'#E8323F',CB.red3);c.fillRect(sx+4,8,11,3);R('#F25A64',sx+5,8,9,1);
 /* ผ้าห่มพับวางบนเบาะรองเท้า */R('#FBE7EA',sx+10,8,5,3);R('#F0C9CF',sx+10,10,5,1);R('#FFFFFF',sx+10,8,5,1);
 /* เบาะนั่งหนัง เย็บร่องแนวนอน แสงจากซ้ายบน ปีกข้างนูน */c.fillStyle=LG(sx,12,sx+18,23,'#F0303C',CB.red2);c.fillRect(sx,12,19,11);
 R(CB.red3,sx,12,2,11);R(CB.red3,sx+17,12,2,11);R('#C8102E',sx+1,12,1,11);R('#D51C30',sx+17,12,1,11);
 [14,17,20].forEach(function(y){R('#B50E26',sx+2,y,15,1);R('#F2505B',sx+2,y+1,15,1)});R('#FF7A86',sx+3,12,8,1);R('#FF9AA3',sx+3,13,3,1);
 /* เข็มขัดนิรภัย หัวล็อกเงา */R('#8E8A9A',sx+2,19,6,1);R('#8E8A9A',sx+11,19,6,1);R('#D8DAE2',sx+8,18,3,3);R('#FFFFFF',sx+8,18,2,1);R('#9A9DAA',sx+8,20,3,1);
 /* พนักพิงและหมอน ไล่เงาลงด้านล่าง */c.fillStyle=LG(0,23,0,27,CB.red2,'#7F0A1C');c.fillRect(sx,23,19,4);R(CB.red3,sx,22,19,1);
 R('#E9DFE1',sx+4,23,11,3);R('#FFFFFF',sx+4,23,10,1);R('#F3D3D6',sx+4,25,11,1);R(CB.red,sx+9,23,1,1);
 /* คอนโซลข้าง ไล่แสง ความหนาด้านหน้า */c.fillStyle=LG(cx,2,cx+6,28,'#FFFFFF','#E2D8DA');c.fillRect(cx,2,6,25);R('#CFC6CA',cx,27,6,2);R(CB.pnl3,cx+6,2,1,27);R('#FFFFFF',cx,2,6,1);
 /* โคมไฟอ่านหนังสือ แสงอุ่น */var lg=c.createRadialGradient(cx+3,5,0,cx+3,5,5);lg.addColorStop(0,'rgba(255,214,150,.6)');lg.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=lg;c.fillRect(cx-2,1,10,9);disc('#D9BC96',cx+3,4,2);disc('#FFF1DC',cx+3,4,1);P('#FFFFFF',cx+2,3);
 /* แผงควบคุมที่นั่ง ไฟ LED */R(CB.ink,cx+1,8,4,3);P('#7FE0A8',cx+2,9);P('#FFE7B8',cx+3,9);P('#9AA8C8',cx+4,9);
 /* ขวดน้ำ */R('#E9EEF6',cx+1,13,2,5);R('#FFFFFF',cx+1,13,1,5);R('#E31414',cx+1,15,2,1);R('#7FB2E0',cx+1,12,2,1);
 /* รีโมตมีจอ */R(CB.ink,cx+4,13,2,5);R(CB.scr,cx+4,14,2,1);P('#9AA8C8',cx+4,16);
 /* โต๊ะค็อกเทลขอบโลหะ แก้วบนที่รอง */R('#D8CED1',cx,20,6,1);R('#F7F0F0',cx,21,6,5);disc('#E8A0A0',cx+3,23,1);P('#BFD9F0',cx+3,23);P('#FFFFFF',cx+2,22);
 /* หูฟังแขวนข้างคอนโซล */R('#A9ACB8',cx+6,14,1,4);P(CB.ink,cx+6,18)})}
function cbxBizV(W,H,fl){if(!fl)return cbxBizBase(W,H);return cbxCv('cbx-bbf'+W+'x'+H,W,H,function(c){c.save();c.translate(W,0);c.scale(-1,1);c.drawImage(cbxBizBase(W,H),0,0);c.restore();
 /* เงาหลังพลิกให้ยังตกขวาล่าง */var s=c.getImageData(0,0,W,H);c.clearRect(0,0,W,H);c.putImageData(s,0,0)})}
function cbx5Add(){var od=window.fwDrawObj;if(typeof od!=='function')return;window.fwDrawObj=function(c,R,o,X,Y,now,dk){try{if(o.k==='bseat'){var T=FW.T,W=o.w*T,H=o.h*T;c.drawImage(cbxBizV(W,H,o.flip),X,Y);
  /* จอเปิดอยู่ช่วงล่องเครื่องและบริการ แสงจอกะพริบเบาๆ */var k='';try{k=fwPhK()}catch(_){}if(k==='svc'||k==='cruise'){var sx=o.flip?4:9,a=.18+.08*Math.sin(now/700+o.y);c.fillStyle='rgba(180,200,255,'+a.toFixed(3)+')';c.fillRect(X+sx+3,Y+3,13,3)}return}}catch(e){}
  return od.apply(this,arguments)}}

/* ===== v1007 ผู้โดยสารนั่งจริงในชั้นธุรกิจและสวีท: ไหล่อยู่ระดับพนักพิง ลำตัวหายหลังพนัก ===== */
function cbx6Add(){var CLS={};function cls(d,x,y){var k=d+'_'+x+'_'+y;if(k in CLS)return CLS[k];var c=null;try{var w=fwW(),s=w.decks[d].seats.find(function(q){return q.x===x&&q.y===y});c=s?s.c:null}catch(e){}return CLS[k]=c}
 var oc=window.fwOccNow;if(typeof oc==='function')window.fwOccNow=function(d,x,y){var r=oc.apply(this,arguments);window.__cbxSeat=r?[d,x,y]:null;return r};
 var cs=window.charSprite,SH=new WeakMap();if(typeof cs!=='function')return;
 window.charSprite=function(a,dir,fr,pose){var s0=cs.apply(this,arguments),cur=window.__cbxSeat;window.__cbxSeat=null;
  try{if(pose==='sit'&&cur&&!window.__cbxSit&&s0&&s0.width){var c=cls(cur[0],cur[1],cur[2]),K=c==='b'?6:c==='f'?13:0;if(K){var dx=c==='b'?-2:(window.__cbxSuiteDx?window.__cbxSuiteDx(cur[0],cur[1],cur[2]):0),mk=K+'_'+dx,m=SH.get(s0);if(!m)SH.set(s0,m={});if(!m[mk]){var cv=document.createElement('canvas');cv.width=s0.width;cv.height=s0.height+K;cv.getContext('2d').drawImage(s0,0,0,s0.width,23,Math.max(-7,Math.min(7,dx)),K,s0.width,23);m[mk]=cv}return m[mk]}}}catch(e){}return s0}}

/* ===== v1009 สวีทชั้นหนึ่ง: ผนังสูงมีความหนา เงาตกบนพรม ไฟซ่อนฐานผนัง จอใหญ่ส่องสว่าง โต๊ะหินอ่อน โคมไฟ อาร์มแชร์หนัง ออตโตมัน ตู้เสื้อผ้า มินิบาร์ ===== */
function cbxSuiteKit(c,W,mir){var X=function(x,w){return mir?W-x-(w||1):x};
 var R=function(col,x,y,w,h){if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(X(x,w),y,w,h)};
 var P=function(col,x,y){R(col,x,y,1,1)};
 var G=function(x0,y0,x1,y1,a,b,m){var g=c.createLinearGradient(X(x0),y0,X(x1),y1);g.addColorStop(0,a);if(m)g.addColorStop(.5,m);g.addColorStop(1,b);return g};
 var disc=function(col,cx,cy,r){for(var y=-r;y<=r;y++)for(var x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6)P(col,cx+x,cy+y)};
 var glow=function(cx,cy,r,rgb,a){var g=c.createRadialGradient(X(cx),cy,0,X(cx),cy,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(X(cx)-r,cy-r,r*2,r*2)};
 return {R:R,P:P,G:G,disc:disc,glow:glow}}
function cbxFloor(K,W,H,x0,x1){K.R(K.G(x0,3,x1,H-3,'#FBEFE9','#F0D9D2'),x0,3,x1-x0,H-6);for(var i=0;i<90;i++){var x=x0+Math.floor(cbH(i,W,41)*(x1-x0)),y=3+Math.floor(cbH(i,H,43)*(H-6));K.P(cbH(i,5,7)>.5?'#F8E9E3':'#FFFAF7',x,y)}}
function cbxChair(K,sx,top){/* อาร์มแชร์หนัง: เงาใต้เก้าอี้ ที่วางแขนกว้าง เบาะร่อง พนักพิง หมอน */var y=top;
 K.R('rgba(96,26,46,.16)',sx,y+18,14,2);
 K.R(K.G(sx-1,y,sx+13,y+17,'#F7F1F2','#D9CDD0'),sx-1,y,15,18);K.R('#FFFFFF',sx-1,y,15,1);K.R('#C9BDC0',sx+13,y+1,1,17);
 K.R(K.G(sx+1,y,sx+11,y+12,'#F0303C',CB.red2),sx+1,y,11,12);K.R(CB.red3,sx+1,y,1,12);K.R(CB.red3,sx+11,y,1,12);
 [y+3,y+6,y+9].forEach(function(q){K.R('#B50E26',sx+2,q,9,1);K.R('#F2505B',sx+2,q+1,9,1)});K.R('#FF8A94',sx+2,y,5,1);
 K.R(K.G(0,y+12,0,y+17,CB.red2,'#7F0A1C'),sx+1,y+12,11,5);K.R('#E9DFE1',sx+2,y+13,9,2);K.R('#FFFFFF',sx+2,y+13,8,1);K.R('#F3D3D6',sx+2,y+15,9,1);
 /* แผงควบคุมบนแขนเก้าอี้ */K.R(CB.ink,sx+12,y+4,1,4);K.P('#7FE0A8',sx+12,y+5);K.P('#FFE7B8',sx+12,y+6)}
function cbxOtto(K,sx,y){K.R('rgba(96,26,46,.22)',sx+1,y+8,11,1);K.R(K.G(sx,y,sx+12,y+8,'#F0303C',CB.red3),sx,y,12,8);K.R('#FF7A86',sx+1,y,10,1);K.R('#B50E26',sx+1,y+4,10,1);
 /* ผ้าห่มพับและหมอนเล็ก */K.R('#FBE7EA',sx+6,y+1,5,5);K.R('#FFFFFF',sx+6,y+1,5,1);K.R('#F0C9CF',sx+6,y+5,5,1);K.R('#F0C9CF',sx+8,y+1,1,5)}
function cbxTV(K,x,w){K.R(CB.ink,x,1,w,5);K.R(K.G(x+1,2,x+w-1,4,'#9AAAD0',CB.scr2),x+1,2,w-2,3);K.R('#C2CDE6',x+1,2,w-2,1);K.R('#FFFFFF',x+2,2,2,1);K.glow(x+w/2,8,9,'170,190,240',.18)}
function cbxDesk(K,x,y,w,h,flower){K.R('rgba(96,26,46,.22)',x+1,y+h,w,2);K.R('#D8CACD',x,y+h-2,w,2);K.R(K.G(x,y,x+w,y+h-2,'#FFFFFF','#F1E6E6'),x,y,w,h-2);K.R('#FFFFFF',x,y,w,1);K.R('#E8A0A0',x,y+h-2,w,1);
 for(var i=0;i<12;i++)K.P('#F1E4E4',x+1+Math.floor(cbH(i,x,y)*(w-2)),y+1+Math.floor(cbH(i,y,x)*(h-4)));
 K.glow(x+3,y+3,7,'255,214,150',.5);K.disc('#D9BC96',x+3,y+3,2);K.disc('#FFF1DC',x+3,y+3,1);
 if(flower){K.disc('#FFFFFF',x+w-4,y+3,2);K.disc('#FF7A7A',x+w-4,y+2,1);K.P('#FF9A94',x+w-5,y+3);K.P('#3FB37A',x+w-3,y+4)}
 /* เมนูและชุดของใช้ส่วนตัว */K.R('#FFFFFF',x+w-6,y+h-6,3,3);K.R(CB.red,x+w-6,y+h-6,3,1);K.R('#FFC9D0',x+2,y+h-6,3,2)}
function cbxWard(K,x,y,w,h){K.R('rgba(96,26,46,.22)',x+1,y+h,w,1);K.R('#CFC2C5',x,y+h-2,w,2);K.R(K.G(x,y,x+w,y+h,'#FFFFFF','#EADCDD'),x,y,w,h-2);K.R('#FFFFFF',x,y,w,1);K.R(CB.pnl3,x+Math.floor(w/2),y+1,1,h-3);K.R('#E58C86',x+Math.floor(w/2)-2,y+Math.floor(h/2),1,2);K.R('#E58C86',x+Math.floor(w/2)+2,y+Math.floor(h/2),1,2)}
function cbxBar(K,x,y,w,h){K.R('rgba(96,26,46,.22)',x+1,y+h,w,1);K.R('#CFC2C5',x,y+h-2,w,2);K.R(K.G(x,y,x+w,y+h,'#FDFBFC','#E7DCDE'),x,y,w,h-2);
 /* ฝากระจกมินิบาร์ ขวดและแก้วด้านใน ไฟในตู้ */K.R(K.G(x+1,y+1,x+w-1,y+h-3,'rgba(191,217,240,.9)','rgba(160,190,225,.9)'),x+1,y+1,w-2,h-4);K.glow(x+w/2,y+h/2,6,'255,236,210',.35);
 [[2,'#9AD0B4'],[4,'#FF7A7A'],[6,'#FFE7B8']].forEach(function(b){K.R(b[1],x+b[0],y+2,1,3);K.P('#FFFFFF',x+b[0],y+2)});K.disc('#FFFFFF',x+w-3,y+4,1);K.R('#FFFFFF',x+1,y+1,w-2,1)}
function cbxWalls(K,W,H,sides,doorY){/* ผนังหน้า เห็นหน้าผนังด้านในและเงา */K.R('#FFFFFF',0,0,W,2);K.R(K.G(0,2,0,5,'#EAD6D3','#D7BDBA'),0,2,W,3);K.R('rgba(96,26,46,.2)',0,5,W,2);K.R('#E58C86',0,1,W,1);
 /* ไฟซ่อนฐานผนังหน้า */K.R('rgba(255,170,190,.28)',2,5,W-4,1);
 /* ผนังหลัง */K.R('#FFFFFF',0,H-3,W,3);K.R('#E8A0A0',0,H-3,W,1);K.R('rgba(96,26,46,.16)',0,H-5,W,2);
 sides.forEach(function(sd){var x=sd==='r'?W-3:0,fx=sd==='r'?W-4:3;/* ผนังข้างฝั่งทางเดิน ช่องประตูเลื่อน */
  K.R('#FFFFFF',x,0,3,doorY);K.R('#FFFFFF',x,doorY+16,3,H-doorY-16);K.R('#E58C86',sd==='r'?x:x+2,0,1,doorY);K.R('#E58C86',sd==='r'?x:x+2,doorY+16,1,H-doorY-16);K.R('#E6D6D8',sd==='r'?x+1:x+1,0,1,doorY);
  K.R('rgba(96,26,46,.2)',sd==='r'?x-2:x+3,6,2,doorY-6);K.R('rgba(96,26,46,.2)',sd==='r'?x-2:x+3,doorY+16,2,H-doorY-20);
  /* ประตูเลื่อนเปิดครึ่ง ราง มือจับ ธรณี */K.R(CB.stl2,x,doorY,3,16);K.R('#F4E4DF',fx-(sd==='r'?2:0),doorY+1,3,8);K.R('#FFFFFF',fx-(sd==='r'?2:0),doorY+1,1,8);K.R(CB.red,sd==='r'?fx-1:fx+1,doorY+4,1,3);K.R(CB.stl,x,doorY+9,3,7)})}
function cbxSuiteA(W,H,A){return cbxCv('cbx-sa2'+W+'x'+H+(A?'A':'K'),W,H,function(c){var K=cbxSuiteKit(c,W,!A);
 cbxFloor(K,W,H,0,W);cbxWalls(K,W,H,['r'],32);
 cbxTV(K,17,13);cbxDesk(K,17,8,13,11,true);
 /* โต๊ะข้างหน้าต่าง กระจกแต่งตัว ชุดอาบน้ำ */K.R('#CFC2C5',17,30,12,2);K.R(K.G(17,21,29,30,'#FFFFFF','#EEE2E3'),17,21,12,9);K.R(K.G(18,22,28,25,'#DCEBFA','#B8CFE6'),18,22,10,3);K.R('#FFFFFF',18,22,4,1);K.R('#FFC9D0',19,27,2,2);K.R('#E9EEF6',23,26,2,3);K.R('#9AD0B4',26,27,2,2);
 cbxOtto(K,3,4);cbxChair(K,2,13);
 cbxWard(K,2,35,13,12);cbxBar(K,17,48,12,10);
 /* พรมนุ่มหน้าตู้ */K.R(K.G(3,49,14,58,'#F9DADA','#F1C9CB'),3,49,11,9);K.R('#FBE6E6',4,50,9,1)})}
function cbxSuiteM(W,H){return cbxCv('cbx-sm3'+W+'x'+H,W,H,function(c){var K=cbxSuiteKit(c,W,false);
 cbxFloor(K,W,H,0,W);cbxWalls(K,W,H,['l','r'],32);
 /* ฉากกั้นกลางเลื่อนลงได้ มีความหนาและเงา */K.R('rgba(96,26,46,.12)',33,5,2,28);K.R(K.G(31,3,33,32,'#FFFFFF','#E9DADB'),31,3,2,28);K.R('#E8A0A0',31,3,1,28);K.R('#D8CACD',31,30,2,2);
 [17,33].forEach(function(sx){cbxTV(K,sx,13);cbxOtto(K,sx+1,6);cbxChair(K,sx,13)});
 cbxDesk(K,4,6,10,10,true);cbxDesk(K,50,6,10,10,true);
 cbxWard(K,4,48,10,10);cbxBar(K,50,48,10,10)})}
function cbx7Add(){var od=window.fwDrawObj;if(typeof od!=='function')return;window.fwDrawObj=function(c,R,o,X,Y,now,dk){try{var T=FW.T,W=o.w*T,H=o.h*T;
  if(o.k==='suite'){var A=o.side==='A';c.drawImage(cbxSuiteA(W,H,A),X,Y);flyTxt(c,String(o.row)+(A?'A':'K'),A?X+18:X+4,Y+39,'#E8A0A0');return}
  if(o.k==='suite2'){c.drawImage(cbxSuiteM(W,H),X,Y);flyTxt(c,o.row+'E',X+5,Y+39,'#E8A0A0');flyTxt(c,o.row+'F',X+50,Y+39,'#E8A0A0');return}}catch(e){}
  return od.apply(this,arguments)}}

/* ===== v1010 สวีทชั้นหนึ่ง: ที่นั่งใหญ่กว่าตัวผู้โดยสาร จัดผังห้องใหม่ให้รับเก้าอี้กว้าง ===== */
function cbxBigChair(K,x,top,w,h){var y=top,cw=w-6,h=h||29,ch=h-11;/* เงา ที่วางแขนกว้าง เบาะ ร่องเย็บ พนักพิงสูง หมอน */
 K.R('rgba(96,26,46,.24)',x+1,y+h,w,2);
 K.R(K.G(x,y,x+w,y+h,'#FBF7F8','#D5C8CB'),x,y,w,h);K.R('#FFFFFF',x,y,w,1);K.R('#FFFFFF',x,y,1,h-1);K.R('#C2B5B8',x+w-1,y+1,1,h-1);
 K.R('#E9E0E2',x+1,y+2,2,ch-1);K.R('#E9E0E2',x+w-3,y+2,2,ch-1);
 K.R(K.G(x+3,y+1,x+3+cw,y+ch,'#F0303C',CB.red2),x+3,y+1,cw,ch);K.R(CB.red3,x+3,y+1,1,ch);K.R(CB.red3,x+2+cw,y+1,1,ch);
 for(var q=y+4;q<y+ch-1;q+=4){K.R('#B50E26',x+4,q,cw-2,1);K.R('#F2505B',x+4,q+1,cw-2,1)}K.R('#FF8A94',x+4,y+1,Math.floor(cw/2),1);K.R('#FFB0B6',x+4,y+2,3,1);
 var by=y+ch-4,mid=x+3+Math.floor(cw/2);K.R('#8E8A9A',x+4,by,mid-x-5,1);K.R('#8E8A9A',mid+2,by,x+2+cw-mid-2,1);K.R('#D8DAE2',mid-1,by-1,3,2);K.R('#FFFFFF',mid-1,by-1,2,1);
 var bk=y+ch;K.R(K.G(0,bk,0,y+h,CB.red2,'#7A0A1B'),x+2,bk,w-4,h-ch);K.R(CB.red3,x+2,bk,w-4,1);K.R('#EDE3E5',x+5,bk+2,w-10,4);K.R('#FFFFFF',x+5,bk+2,w-11,1);K.R('#F3D3D6',x+5,bk+5,w-10,1);K.R(CB.red,x+Math.floor(w/2),bk+2,1,1);
 K.R(CB.ink,x+w-3,y+5,2,5);K.P('#7FE0A8',x+w-3,y+6);K.P('#FFE7B8',x+w-3,y+7);K.P('#9AA8C8',x+w-3,y+8)}
function cbxSuiteDesk(K,x,y,w){/* คอนโซลยาวหินอ่อน: ส่วนหน้าเป็นโต๊ะทำงาน ส่วนหลังเป็นโต๊ะแต่งตัว */
 var h=24;K.R('rgba(96,26,46,.22)',x+1,y+h,w,2);K.R('#CDBFC2',x,y+h-2,w,2);K.R('#E8A0A0',x,y+h-3,w,1);
 K.R(K.G(x,y,x+w,y+h-3,'#FFFFFF','#EFE3E3'),x,y,w,h-3);K.R('#FFFFFF',x,y,w,1);K.R('#FFFFFF',x,y,1,h-3);K.R('#E1D2D4',x+w-1,y+1,1,h-4);
 for(var i=0;i<26;i++){var px=x+1+Math.floor(cbH(i,x,7)*(w-2)),py=y+1+Math.floor(cbH(i,y,9)*(h-5));K.P(cbH(i,3,3)>.5?'#F0E3E3':'#F6EEEE',px,py)}
 /* โคมไฟตั้งโต๊ะ: แสงอุ่นตกบนโต๊ะ ฐานโลหะ ก้าน โป๊ะผ้าทรงกลม */K.glow(x+4,y+4,8,'255,214,150',.55);K.disc('#BDB2B6',x+4,y+6,2);K.R('#A9A0A4',x+4,y+3,1,3);K.disc('#D9BC96',x+4,y+3,3);K.disc('#F6E2C4',x+4,y+3,2);K.disc('#FFF6E6',x+3,y+2,1);
 /* แจกันแก้วใส่ดอกไม้: ก้าน ใบ ดอกสองดอก */K.R('rgba(190,215,240,.9)',x+w-5,y+5,3,4);K.R('#FFFFFF',x+w-5,y+5,1,4);K.R('#3FB37A',x+w-4,y+2,1,4);K.P('#3FB37A',x+w-5,y+3);K.P('#5CC98F',x+w-3,y+4);K.disc('#FF7A7A',x+w-5,y+1,1);K.P('#FFC9D0',x+w-5,y+1);K.disc('#F24A4A',x+w-3,y+2,1);K.P('#FFE7B8',x+w-3,y+2);
 /* การ์ดเมนูตั้งพับครึ่ง เงาด้านล่าง */K.R('rgba(96,26,46,.18)',x+4,y+13,6,1);K.R('#FFFFFF',x+3,y+9,6,4);K.R(CB.red,x+3,y+9,6,1);K.R('#E8DADC',x+3,y+11,6,1);K.R('#F3D3D6',x+4,y+12,4,1);
 /* แก้วแชมเปญ ฟองอากาศ */K.disc('#E9EEF6',x+w-5,y+12,1);K.P('#FFE7B8',x+w-5,y+12);K.P('#FFFFFF',x+w-6,y+11);
 /* กระเป๋าของใช้ส่วนตัว ซิป */K.R('#F7C6CC',x+w-9,y+14,5,3);K.R('#FFFFFF',x+w-9,y+14,5,1);K.R('#E8A0A0',x+w-9,y+15,5,1);K.P(CB.stl2,x+w-5,y+15);
 /* เส้นแบ่งโต๊ะทำงานกับโต๊ะแต่งตัว */K.R('#E7D9DB',x+1,y+17,w-2,1);
 /* กระจกพับบานใหญ่ กรอบโลหะ แสงสะท้อนเฉียง */K.R(CB.stl2,x+2,y+18,w-4,4);K.R(K.G(x+3,y+18,x+w-3,y+21,'#E6F1FB','#AFC6E0'),x+3,y+18,w-6,3);K.P('#FFFFFF',x+4,y+18);K.P('#FFFFFF',x+5,y+19);K.P('#FFFFFF',x+6,y+20);K.P('#F7FBFF',x+8,y+18)}
function cbxSuiteA2(W,H,A){return cbxCv('cbx-sa5'+W+'x'+H+(A?'A':'K'),W,H,function(c){var K=cbxSuiteKit(c,W,!A);
 cbxFloor(K,W,H,0,W);cbxWalls(K,W,H,['r'],34);
 cbxTV(K,29,14);cbxOtto(K,8,3);cbxBigChair(K,2,11,25,29);
 cbxSuiteDesk(K,28,7,16);
 /* ชั้นวางขวดของใช้ใต้กระจก */K.R('rgba(96,26,46,.18)',29,40,15,1);K.R(K.G(28,33,44,39,'#FFFFFF','#EEE2E3'),28,33,16,6);K.R('#E8A0A0',28,38,16,1);[[30,'#F7C6CC'],[33,'#FFFFFF'],[36,'#9AD0B4'],[39,'#FFE7B8']].forEach(function(b){K.R(b[1],b[0],33,2,4);K.R('#D8CED1',b[0],33,2,1);K.P('#FFFFFF',b[0],34)});K.R('#FFFFFF',41,34,2,3);K.R('#E8DADC',41,36,2,1);
 cbxWard(K,2,44,13,10);cbxBar(K,31,47,12,10);K.R(K.G(17,49,28,58,'#F9DADA','#F1C9CB'),17,49,11,9);K.R('#FBE6E6',18,50,9,1)})}
function cbxSuiteM2(W,H){return cbxCv('cbx-sm5'+W+'x'+H,W,H,function(c){var K=cbxSuiteKit(c,W,false);
 cbxFloor(K,W,H,0,W);cbxWalls(K,W,H,['l','r'],34);
 cbxTV(K,10,15);cbxTV(K,39,15);cbxOtto(K,11,3);cbxOtto(K,40,3);
 cbxBigChair(K,5,11,25,29);cbxBigChair(K,34,11,25,29);
 K.R('rgba(96,26,46,.14)',33,6,1,34);K.R(K.G(31,3,33,40,'#FFFFFF','#E9DADB'),31,3,2,37);K.R('#E8A0A0',31,3,1,37);
 [3,55].forEach(function(tx){K.glow(tx+3,7,5,'255,214,150',.5);K.R(K.G(tx,4,tx+6,10,'#FFFFFF','#EEE2E3'),tx,4,6,6);K.disc('#D9BC96',tx+3,7,1);K.P('#FFF1DC',tx+3,7)});
 cbxWard(K,4,47,10,10);cbxBar(K,50,47,10,10);K.R(K.G(18,49,46,58,'#F9DADA','#F1C9CB'),18,49,28,9);K.R('#FBE6E6',19,50,26,1)})}
function cbx8Add(){var od=window.fwDrawObj;if(typeof od==='function')window.fwDrawObj=function(c,R,o,X,Y,now,dk){try{var T=FW.T,W=o.w*T,H=o.h*T;
  if(o.k==='suite'){var A=o.side==='A';c.drawImage(cbxSuiteA2(W,H,A),X,Y);flyTxt(c,String(o.row)+(A?'A':'K'),A?X+18:X+22,Y+44,'#E8A0A0');return}
  if(o.k==='suite2'){c.drawImage(cbxSuiteM2(W,H),X,Y);flyTxt(c,o.row+'E',X+14,Y+44,'#E8A0A0');flyTxt(c,o.row+'F',X+43,Y+44,'#E8A0A0');return}}catch(e){}
  return od.apply(this,arguments)};
 /* เลื่อนผู้โดยสารให้นั่งกลางเก้าอี้ใหม่ */window.__cbxSuiteDx=function(d,x,y){try{var w=fwW(),D=w.decks[d],T=16;var o=D.objs.find(function(q){return (q.k==='suite'||q.k==='suite2')&&x>=q.x&&x<q.x+q.w&&y>=q.y&&y<q.y+q.h});if(!o)return 0;var W=o.w*T,pc=(x-o.x)*T+8,cc;
  if(o.k==='suite')cc=o.side==='A'?2+12.5:W-2-12.5;else cc=(x-o.x)<=1?5+12.5:34+12.5;return Math.round(cc-pc)}catch(e){return 0}}}

/* ===== v1013 แสงโคมไฟอ่านหนังสือชั้นธุรกิจและสวีท: แสงตกบนโต๊ะ แสงฟุ้ง ขอบแสงไล่โทนอุ่น เข้มขึ้นตอนหรี่ไฟห้องโดยสาร ===== */
function cbxLampList(D){if(D.__cbxL)return D.__cbxL;var T=16,L=[];(D.objs||[]).forEach(function(o){var W=o.w*T;
 if(o.k==='console')L.push([o.x*T+16,o.y*T+8,1]);
 else if(o.k==='bseat')L.push([o.x*T+(o.flip?26:5),o.y*T+4,.8]);
 else if(o.k==='suite')L.push([o.x*T+(o.side==='A'?32:W-33),o.y*T+10,1.1]);
 else if(o.k==='suite2'){L.push([o.x*T+6,o.y*T+7,.85]);L.push([o.x*T+58,o.y*T+7,.85])}});return D.__cbxL=L}
function cbxLamp(c,x,y,I,now,k){var f=1+.025*Math.sin(now/530+k*1.7)+.015*Math.sin(now/170+k);I*=f;
 var rg=function(r,stops){var g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(function(s){g.addColorStop(s[0],s[1])});return g};
 /* แอ่งแสงบนพื้นโต๊ะ เป็นวงรีกว้างกว่าสูง เลื่อนลงใต้โป๊ะเล็กน้อย */c.save();c.translate(x,y+2);c.scale(1.35,1);var g=c.createRadialGradient(0,0,0,0,0,13);g.addColorStop(0,'rgba(255,214,150,'+(.42*I).toFixed(3)+')');g.addColorStop(.45,'rgba(255,196,128,'+(.22*I).toFixed(3)+')');g.addColorStop(1,'rgba(255,180,110,0)');c.fillStyle=g;c.fillRect(-14,-14,28,28);c.restore();
 /* แสงฟุ้งแบบบวกแสง สามชั้น: แกนสว่าง แสงกลาง หมอกแสงรอบนอก */c.save();c.globalCompositeOperation='lighter';
 c.fillStyle=rg(22,[[0,'rgba(255,170,90,'+(.10*I).toFixed(3)+')'],[.5,'rgba(255,150,80,'+(.05*I).toFixed(3)+')'],[1,'rgba(255,140,70,0)']]);c.fillRect(x-22,y-22,44,44);
 c.fillStyle=rg(9,[[0,'rgba(255,226,170,'+(.38*I).toFixed(3)+')'],[.6,'rgba(255,200,130,'+(.12*I).toFixed(3)+')'],[1,'rgba(255,190,120,0)']]);c.fillRect(x-9,y-9,18,18);
 c.fillStyle=rg(3.5,[[0,'rgba(255,250,232,'+Math.min(1,.9*I).toFixed(3)+')'],[1,'rgba(255,236,200,0)']]);c.fillRect(x-4,y-4,8,8);
 /* วงแสงจางรอบโป๊ะ ให้เห็นขอบผ้าโป๊ะเรืองแสง */c.strokeStyle='rgba(255,236,196,'+(.22*I).toFixed(3)+')';c.lineWidth=1;c.beginPath();c.arc(x+.5,y+.5,3.2,0,Math.PI*2);c.stroke();c.restore()}
function cbx9Add(){try{var cl0=window.fwCabLight;if(typeof cl0==='function'&&!cl0.__cbx){var cl=function(c,D,cx,cy,x0,x1,y0,y1,w){var fr=c.fillRect,T=FW.T,rs=[];/* v1023 ไฟนำทางบนพื้นยังติด แต่ไม่วาดทับตัวละคร: หาตำแหน่งตัวละครที่ยืนหรือเดินอยู่ แล้วข้ามจุดไฟที่อยู่หลังตัว */try{var add=function(x,y){if(x==null||y==null)return;var X=x*T-cx,Y=y*T-cy;rs.push([X-8,Y-26,X+8,Y+6])};if(w){if(!w.sit)add(w.x,w.y);(w.crew||[]).forEach(function(n){if(n.d===w.deck&&!n.hide&&!n.sit)add(n.x,n.y)});(w.px||[]).forEach(function(p){if(p.d===w.deck&&p.st!=='seat')add(p.x,p.y)})}}catch(e){}c.fillRect=function(x,y,ww,hh){if(c.globalCompositeOperation==='lighter'&&ww===hh&&(ww===2||Math.abs(ww-T*.6)<.01)){var mx=x+ww/2,my=y+hh/2;for(var i=0;i<rs.length;i++){var r=rs[i];if(mx>r[0]&&mx<r[2]&&my>r[1]&&my<r[3])return}}return fr.apply(c,arguments)};try{return cl0.apply(this,arguments)}finally{delete c.fillRect;if(c.fillRect!==CanvasRenderingContext2D.prototype.fillRect)c.fillRect=fr}};cl.__cbx=1;window.fwCabLight=cl}}catch(e){}/* v1022 เอาท่ายกแขนของผู้โดยสารออก (ท่านอนเอามือไพล่หัว และเด็กโบกแขน) */try{var po=window.fwPaxOver;if(typeof po==='function'&&!po.__cbx){var pw=function(c,R,w,s,p,ox,oy,now,sl){var R2=function(col,x,y,ww,hh){var rx=x-ox;if((col==='#E9A7B0'||col==='#FFC2CC')&&((rx===9&&ww===14&&hh<=2)||(ww===2&&hh===4&&(rx===8||rx===22))))return;if(ww===2&&(hh===6||hh===2)&&(rx===4||rx===26))return;return R(col,x,y,ww,hh)};return po.call(this,c,R2,w,s,p,ox,oy,now,sl)};pw.__cbx=1;window.fwPaxOver=pw}}catch(e){}var lf0=window.fwLights;if(typeof lf0!=='function')return;/* v1019 เอาไฟดวงเล็กที่เรียงเป็นแถวตามทางเดินและเหนือเบาะออก เหลือแสงจากแกลลีย์ บาร์ ห้องน้ำ และโคมไฟโต๊ะ */var lf=function(){var g=window.fwGlow,a=arguments;if(typeof g!=='function')return lf0.apply(this,a);window.fwGlow=function(c,x,y,r){if(r===7||r===12||r===16)return;return g.apply(this,arguments)};try{return lf0.apply(this,a)}finally{window.fwGlow=g}};window.fwLights=function(c,R,D,cx,cy,x0,x1,y0,y1,L,w,now){var r=lf.apply(this,arguments);
 try{var V=G('V');if(V&&V.fwFlip)return r;var t=L&&L.t||[255,255,255],dark=1-(t[0]+t[1]+t[2])/765,I=Math.min(1.3,.32+dark*2.2),T=16,CW=c.canvas.width,CH=c.canvas.height;
  var px=w.x*T-cx,py=w.y*T-cy;cbxLampList(D).forEach(function(p,i){var sx=p[0]-cx,sy=p[1]-cy;if(sx<-30||sy<-30||sx>CW+30||sy>CH+30)return;var hid=Math.abs(sx-px)<9&&sy>py-26&&sy<py+4;cbxLamp(c,sx,sy,I*p[2]*(hid?.35:1),now,i)})}catch(e){}return r}}

var AC_NEW={};
/* ===== v998 เครื่องเดิม: เลือกทีมและจัดประตูแบบเครื่องลำใหม่ คู่ประตูคือคนที่ประจำประตูฝั่งตรงข้าม ชื่อในคำถามและในเกมเปลี่ยนตามทีม ===== */
var AC_NEWFN={},AC_M=null,AC_K='';
function acRtNow(){var V=G('V');try{if(V&&V.fly&&V.fly.ph==='play')return flyRt()}catch(e){}try{return fwRtSel()}catch(e){return null}}
function acBase(r){try{return (r&&r.ac==='nb')?FW_CR_NB:FW_CR0}catch(e){return []}}
function acNm(id){try{var c=fwR8C(id);if(c&&c.n)return c.n}catch(e){}try{var x=FW_CR0.find(function(c){return c.id===id});if(x)return x.n}catch(e){}return id}
function acBare(n){return String(n||'').replace(/^คุณ/,'')}
function acPos(){try{return typeof fwR8Pos==='function'?fwR8Pos():0}catch(e){return 0}}
function acDoorsOld(){var r=acRtNow(),S=fwSt();return acBase(r).filter(function(e){return !e.lead&&!e.bar&&e.st!=='U3L'&&e.id!==S.hide&&e.st!==S.door}).map(function(e){return e.st})}
function acKey(r){var S=fwSt(),f={};try{f=flyS()}catch(e){}return [r&&r.id,S&&S.key,acPos(),(f.team||[]).join(','),JSON.stringify(f.teamDoor||{})].join('|')}
function acCrewApply(r){r=r||acRtNow();var k=acKey(r);if(AC_M&&AC_K===k)return AC_M;AC_K=k;
 var base=acBase(r),S0=fwSt(),nb=!!(r&&r.ac==='nb');
 Object.keys(FW_ST).forEach(function(key){var S=FW_ST[key];if(!S||typeof S!=='object')return;if(!S.__p0)S.__p0=[S.partner,S.pname];S.partner=S.__p0[0];S.pname=S.__p0[1]});
 var res={},asg={};base.forEach(function(e){res[e.st]=e.id});
 if(acPos()>=6){try{var dm=crewDoors(),TT=crewTeam();Object.keys(dm).forEach(function(id){if(TT.indexOf(id)>=0&&dm[id]&&res[dm[id]]!=null)asg[dm[id]]=id})}catch(e){}}
 var A=Object.keys(asg).map(function(d){return asg[d]});Object.keys(asg).forEach(function(d){res[d]=asg[d]});
 var used=function(){return Object.keys(res).map(function(d){return res[d]})};
 var spare=Object.keys(asg).map(function(d){return base.find(function(e){return e.st===d}).id}).filter(function(id){return A.indexOf(id)<0});
 base.forEach(function(e){var d=e.st;if(asg[d])return;if(A.indexOf(res[d])>=0){var u=used(),nx=spare.find(function(x){return u.indexOf(x)<0});if(!nx){try{nx=FW_R8POOL.map(function(x){return x[0]}).find(function(x){return u.indexOf(x)<0})}catch(_){}}if(nx)res[d]=nx}});
 var seed={},map={},crew=base.map(function(e){var sd=res[e.st]||e.id,o=Object.assign({},e);if(sd!==e.id){o.n=acNm(sd);seed[e.id]=sd;map[e.n]=o.n;if('คุณ'+acBare(e.n)!==e.n)map['คุณ'+acBare(e.n)]=o.n;var P=null;try{P=FW_R8POOL.find(function(x){return x[0]===sd})}catch(_){}o.r=(P&&P[2])?'ลูกเรือ '+P[2]:'ลูกเรือ ประตู '+e.st}return o});
 Object.keys(FW_ST).forEach(function(key){var S=FW_ST[key];if(!S||typeof S!=='object'||(!!S.nb)!==nb)return;var p=crew.find(function(c){return c.st===S.xdoor&&c.id!==S.hide&&!c.lead});if(p){S.partner=p.id;S.pname=p.n}});
 crew.forEach(function(c){if(c.id===S0.partner&&c.st===S0.xdoor)c.r='คู่ประตูของคุณ ประจำประตู '+c.st;else if(/คู่ประตู/.test(c.r||''))c.r='ลูกเรือ ประตู '+c.st});
 if(S0.pname&&S0.pname!=='คุณภูมิ')map['คุณภูมิ']=S0.pname;
 var ks=Object.keys(map).filter(function(x){return x&&map[x]!==x}).sort(function(a,b){return b.length-a.length});
 AC_M={crew:crew,seed:seed,map:map,re:ks.length?new RegExp(ks.map(function(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|'),'g'):null};return AC_M}
function acTx(s){if(typeof s!=='string'||!acOld())return s;var M=acCrewApply();return M&&M.re?s.replace(M.re,function(x){return M.map[x]}):s}
function acSeedOn(){var V=G('V');return !!(window.__acSeedOn||(V&&V.fly&&V.fly.ph==='play'))}
function acTeamOld(r,stV){var M=acCrewApply(r),S=FW_ST[stV]||fwSt(),me=flyMe(),pos=acPos();
 var ky=function(st){return (st[0]==='U'?100:0)+(+(String(st).match(/\d/)||[9])[0])*2+(/R/.test(String(st))?1:0)};
 var L=M.crew.filter(function(c){return c.id!==S.hide&&c.st!==S.door}).map(function(c){return [c,c.st]});L.push(['me',S.door]);L.sort(function(x,y){return ky(x[1])-ky(y[1])});
 var pn=null;M.crew.forEach(function(c){if(c.st===S.xdoor)pn=c});
 window.__acSeedOn=1;var cards;try{cards=L.map(function(p){var c=p[0],st=p[1],me1=c==='me';var a=me1?flyUni(me,'',fwUniId()):flyNpc({seed:c.id,crew:1,lead:c.lead}),n=me1?'คุณ':acBare(c.n);
  return '<div class="l2-cm'+(me1?' me':'')+(!me1&&c.lead?' l2-ld':'')+(pn&&c===pn?' acc-pt':'')+'"><span class="l2-av"><canvas width="40" height="40" data-ava="'+esc(JSON.stringify(a))+'" aria-hidden="true"></canvas></span><em>'+esc(st)+'</em><b>'+esc(n)+'</b></div>'}).join('')}finally{window.__acSeedOn=0}
 var sub=L.length+' คน  คุณประจำประตู '+S.door+(pn?'  คู่ประตู '+acBare(pn.n)+' ประตู '+S.xdoor:'')+(pos>=6?'  คุณเป็นหัวหน้าห้องโดยสาร':'');
 return fwL2Box('l2-team','','ทีมลูกเรือ',sub,'crew',r.no,'<div class="l2-tms">'+cards+'</div>')}
function acCrewInstall(){
 if(AC_NEWFN.fwR8TeamPick){var np=AC_NEWFN.fwR8TeamPick;window.fwR8TeamPick=function(){acData();return np.apply(this,arguments)}}
 var t0=window.fwL2Team;if(typeof t0==='function')window.fwL2Team=function(r,stV){if(acOld()){try{return acTeamOld(r,stV)}catch(e){console.warn('acc team',e)}}return t0.apply(this,arguments)};
 var dl=window.crewDoorList;if(typeof dl==='function')window.crewDoorList=function(){if(acOld()){try{var D=acDoorsOld();if(D.length)return D}catch(e){}}return dl.apply(this,arguments)};
 var cn=window.crewN;if(typeof cn==='function')window.crewN=function(){var n=cn.apply(this,arguments);if(acOld()){try{var D=acDoorsOld();if(D.length)n=Math.min(n,D.length)}catch(e){}}return n};
 var rs=window.fwRouteSetup;if(typeof rs==='function')window.fwRouteSetup=function(r){var o=rs.apply(this,arguments);try{if(acOld()){AC_K='';var M=acCrewApply(r);FW_CR.splice.apply(FW_CR,[0,FW_CR.length].concat(M.crew))}}catch(e){console.warn('acc rt',e)}return o};
 var tx=window.fwStTx;if(typeof tx==='function')window.fwStTx=function(s){return acTx(tx.apply(this,arguments))};
 var gh=window.fwGlHint;if(typeof gh==='function')window.fwGlHint=function(){var a=gh.apply(this,arguments);try{if(acOld()&&a)return [acTx(a[0]),acTx(a[1])]}catch(e){}return a};
 var pq=window.fwPreQ;if(typeof pq==='function')window.fwPreQ=function(kind){if(acOld())try{acCrewApply()}catch(e){}var L=pq.apply(this,arguments);if(!acOld()||kind!=='door')return L;
  try{var S=fwSt(),M=acCrewApply(),pn=acBare(S.pname),R=fwL2Rnd(fwRtSel().id+'acx'+(flyS().flights||0));
   var others=M.crew.filter(function(c){return c.st!==S.xdoor&&c.id!==S.hide}).map(function(c){return 'คุณ'+acBare(c.n)});
   L=L.map(function(q){if(q&&/cross check/.test(q[0])){var dr=['L1','L2','L3','L4','R1','R2','R3','R4','U1L','U1R','U2L','U2R'].filter(function(x){return x!==S.xdoor&&x!==S.door});var pick=function(a,n){var x=a.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(R()*(i+1));var t=x[i];x[i]=x[j];x[j]=t}return x.slice(0,n)};var pool=others.slice();try{FW_R8POOL.forEach(function(x){var n='คุณ'+acBare(acNm(x[0]));if(pool.length<6&&pool.indexOf(n)<0&&n!=='คุณ'+pn)pool.push(n)})}catch(_){}var nm=pick(others,3);pick(pool.filter(function(n){return nm.indexOf(n)<0}),3).forEach(function(n){if(nm.length<3)nm.push(n)});var xd=pick(dr,3);return [q[0],['คุณ'+pn+' ประตู '+S.xdoor].concat(nm.map(function(n,i){return n+' ประตู '+xd[i]})),q[2]]}return q.map?q.map(function(v){return typeof v==='string'?acTx(v):v}):q});
   var sig=L.map(function(q){return q[0]+'>'+(q[1]||[])[0]}).join('|'),st=fwPreState();if(st.acSig!==sig){if(st.acSig!=null&&st.pd)Object.keys(st.pd).forEach(function(k){delete st.pd[k]});st.acSig=sig}}catch(e){console.warn('acc q',e)}return L};
 var fn=window.flyNpc;if(typeof fn==='function')window.flyNpc=function(w){try{if(w&&w.crew&&acOld()&&acSeedOn()){var M=acCrewApply(),sd=(M.seed[w.seed])||w.seed,look=false;try{look=!!CREW_LOOK[sd]}catch(_){}if((sd!==w.seed||look)&&AC_NEWFN.flyNpc)return AC_NEWFN.flyNpc(Object.assign({},w,{seed:sd}))}}catch(e){}return fn.apply(this,arguments)};
}

function acVip(){try{return !!isVip()}catch(e){try{var f=G('isVip');return typeof f==='function'&&!!f()}catch(x){return false}}}
function acPick(){var v='old';try{v=localStorage.getItem('txAc')||'old'}catch(e){}return v==='new'&&acVip()?'new':'old'}
function acOld(){return acPick()==='old'}
var acState=null;
function acData(){var old=acOld();window.__fwOld=old?1:0;var SN=window.__txAcSnap||{};if(acState===old)return;acState=old;AC_K='';AC_M=null;if(!old){try{Object.keys(FW_ST).forEach(function(k){var S=FW_ST[k];if(S&&S.__p0){S.partner=S.__p0[0];S.pname=S.__p0[1]}})}catch(e){}}
 try{if(SN.st&&AC_NEW.st)Object.keys(SN.st).forEach(function(k){var S=FW_ST[k];if(!S)return;var src=old?SN.st[k]:AC_NEW.st[k];if(!src)return;['door','xdoor','cls','gal','rows'].forEach(function(p){S[p]=src[p]})})}catch(e){}
 try{if(SN.zn&&AC_NEW.zn)Object.keys(SN.zn).forEach(function(k){var Z=FW_ZN[k];if(!Z)return;var src=old?SN.zn[k]:AC_NEW.zn[k];if(!src)return;['t','f','pic'].forEach(function(p){var a=src[p];if(!a)return;if(a[0])Z[p]=a[1];else delete Z[p]})})}catch(e){}}
function acAdd(){var SN=window.__txAcSnap||{};
 try{var st={};Object.keys(FW_ST).forEach(function(k){var S=FW_ST[k];if(S&&typeof S==='object')st[k]={door:S.door,xdoor:S.xdoor,cls:S.cls,gal:S.gal,rows:S.rows}});AC_NEW.st=st}catch(e){}
 try{var zn={};Object.keys(FW_ZN).forEach(function(k){var Z=FW_ZN[k];if(!Z||typeof Z!=='object')return;var o={};['t','f','pic'].forEach(function(p){o[p]=[p in Z,Z[p]]});zn[k]=o});AC_NEW.zn=zn}catch(e){}
 var F=SN.fn||{};Object.keys(F).forEach(function(n){var cur=window[n];if(typeof cur!=='function'||cur===F[n])return;var nw=cur,od=F[n];AC_NEWFN[n]=nw;
  window[n]=function(){acData();if(n==='flyAct')try{acZn()}catch(e){}return (acOld()?od:nw).apply(this,arguments)}});
 try{var o0=window.fwSt;if(typeof o0==='function'){var busy=0;window.fwSt=function(){if(!busy){busy=1;try{acZn()}catch(e){}busy=0}return o0.apply(this,arguments)}}}catch(e){}
 acData();try{acCrewInstall()}catch(e){console.warn('acc',e)}}
/* เครื่องเดิม: โซนประจำต้องตรงกับแบบเครื่องบินของเส้นทาง ไม่งั้นจุดภารกิจจะไปโผล่ผิดแถว */
function acZn(){if(!acOld())return;var V0=G('V');if(!V0)return;var F=V0.fly,r=null;try{r=(F&&typeof flyRt==='function')?flyRt():fwRtSel()}catch(e){try{r=fwRtSel()}catch(x){}}if(!r||!r.ac)return;var nb=r.ac==='nb',k=(F&&F.st)||V0.flySt,S=FW_ST[k];if(S&&!!S.nb===nb)return;var nk=fwZnFix(nb);if(F&&nk&&F.st!==nk)F.st=nk}
var AC_PL='<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M4 15.5c0-1.6 1.3-2.6 3-2.6h37l9-8.4c.6-.5 1.3-.8 2-.8h2.4l-5.2 9.2H58c2.2 0 4 1.2 4 2.6s-1.8 2.6-4 2.6H52.2L57.4 27H55c-.7 0-1.4-.3-2-.8l-9-8.1H7c-1.7 0-3-1-3-2.6z" fill="currentColor"/><path d="M24 12.9 31 4h4l-3.2 8.9zM24 18.1l7 8.9h4l-3.2-8.9z" fill="currentColor" opacity=".55"/><g fill="#fff"><rect x="12" y="14.4" width="2.4" height="2.2" rx=".6"/><rect x="17" y="14.4" width="2.4" height="2.2" rx=".6"/><rect x="22" y="14.4" width="2.4" height="2.2" rx=".6"/><rect x="27" y="14.4" width="2.4" height="2.2" rx=".6"/><rect x="32" y="14.4" width="2.4" height="2.2" rx=".6"/><rect x="37" y="14.4" width="2.4" height="2.2" rx=".6"/></g></svg>';
var AC_LK='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="2" fill="currentColor"/><path d="M5.2 7V5.4a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
function acHTML(){var vip=acVip(),cur=acPick();
 return '<div class="txac"><div class="txac-hd"><small>เลือกเครื่องบินสำหรับเที่ยวบินนี้</small></div><div class="txac-g">'
  +'<button class="txac-o'+(cur==='old'?' on':'')+'" data-txa="old" aria-pressed="'+(cur==='old')+'"><span class="txac-pl">'+AC_PL+'</span><span class="txac-tx"><b>เครื่องเดิม</b><small>ข้อสอบระหว่างบิน งานบริการ ครบแบบเดิม</small></span></button>'
  +'<button class="txac-o'+(cur==='new'?' on':'')+(vip?'':' lk')+'" data-txa="new" aria-pressed="'+(cur==='new')+'"><span class="txac-pl">'+AC_PL+'</span><span class="txac-tx"><b>เครื่องลำใหม่</b><small class="txac-tg">'+AC_LK+(vip?'เฉพาะผู้ดูแล':'ปิดปรับปรุง')+'</small></span></button>'
  +'</div></div>'}
function enhanceFly(root){var cta=root.querySelector('.cw-cta');if(!cta)return;var V=G('V');if(V&&V.fly&&V.fly.ph==='play')return;var z0=V&&V.flySt;try{acZn()}catch(e){}if(V&&V.flySt!==z0){setTimeout(function(){try{G('render')()}catch(e){}},0);return}
 root.querySelectorAll('.txac').forEach(function(x){x.remove()});
 var fr=root.querySelector('[data-act="fly-rt"][aria-pressed="true"]')||root.querySelector('[data-act="fly-rt"].on');if(!fr)return;var box=document.createElement('div');box.innerHTML=acHTML();fr.parentNode.insertBefore(box.firstChild,fr.nextSibling);
 var sm=cta.querySelector('small');if(sm&&!sm.querySelector('.txac-cc')){var e=document.createElement('em');e.className='txac-cc';e.textContent=acOld()?'เครื่องเดิม':'เครื่องลำใหม่';sm.appendChild(e)}}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-txa]');if(!b)return;ev.preventDefault();ev.stopPropagation();var a=b.dataset.txa;
 if(a==='new'&&!acVip()){toastT('เครื่องลำใหม่ปิดปรับปรุงอยู่ ตอนนี้บินกับเครื่องเดิมได้ตามปกติ');return}
 try{localStorage.setItem('txAc',a)}catch(e){}acData();toastT(a==='old'?'เลือกเครื่องเดิมแล้ว':'เลือกเครื่องลำใหม่แล้ว เปิดให้เฉพาะบัญชีนี้');try{G('render')()}catch(e){}},true);
var CSS10='.txac{margin:2px 0 12px;background:#FFF7F6;border-radius:18px;padding:10px;box-shadow:inset 0 0 0 1.5px #F6D9D5}'
 +'.txac-hd small{display:block;font-size:.66rem;font-weight:800;color:#E31414;margin:0 4px 8px}'
 +'.txac-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
 +'.txac-o{font:inherit;display:flex;align-items:center;gap:8px;text-align:left;border:0;border-radius:14px;padding:9px 10px;background:#fff;box-shadow:inset 0 0 0 1.5px #F6D9D5;color:#3a1414;cursor:pointer;min-width:0}'
 +'.txac-tx{display:flex;flex-direction:column;gap:2px;min-width:0}.txac-o b{font-size:.8rem}.txac-o small{font-size:.6rem;line-height:1.35;color:#8a5a5a}'
 +'.txac-pl{flex:none;width:34px;height:16px;color:#F24A4A}.txac-pl svg{width:100%;height:100%;display:block;transform:scaleX(-1)}'
 +'.txac-o.on{background:linear-gradient(160deg,#FF7A7A,#E31414);box-shadow:0 3px 0 #B3122E;color:#fff}.txac-o.on small{color:#FFE3E1}.txac-o.on .txac-pl{color:#fff}'
 +'.txac-tg{display:inline-flex;align-items:center;gap:3px;font-weight:800}.txac-tg svg{width:9px;height:9px}'
 +'.txac-o.lk{background:#FBF7F7;box-shadow:inset 0 0 0 1.5px #EFE3E3}.txac-o.lk b{color:#9b8080}.txac-o.lk small{color:#ad8a8a}.txac-o.lk .txac-pl{color:#D9C3C3}'
 +'.txac-cc{font-style:normal;margin-left:6px;font-size:.92em;font-weight:800;color:#E31414;background:#FFF1F0;border-radius:999px;padding:1px 7px}';

/* ---------- v983 ข้อเขียน: จับเวลาแบบสนามจริง ความยาวและย่อหน้า คำต้องห้าม คีย์เวิร์ด เทียบแนวตอบ ประวัติเกณฑ์ ส่งตรวจ สุ่มข้อ ร่างค้าง ---------- */
var ES_TARGET=1400,ES_PAGE=930;
var ES_GEN=['ศักดิ์ศรีความเป็นมนุษย์','สิทธิ','ผู้รับบริการ','กลุ่มเปราะบาง','สหวิชาชีพ','การเสริมพลัง','ทุนทางสังคม','ระบบสวัสดิการ','ความเหลื่อมล้ำ','การมีส่วนร่วม'];
var ES_ROLE=['นำ ตอบคำถามและจุดยืน','วิเคราะห์ เหตุผลและตัวอย่าง','สรุป ข้อเสนอและปิดท้าย'];
function esX(){var x=X();x.eTm=x.eTm||{};x.eRl=x.eRl||[];x.eFb=x.eFb||{};x.eSent=x.eSent||{};return x}
function esTxt(k){var s=St();return s&&s.essay?(s.essay[k]||''):''}
function esRub(k){var s=St();return s&&s.rub?(s.rub[k]||[]):[]}
function esPI(k){try{return pastItem(k)}catch(e){return null}}
function esQ(k){var P=esPI(k);if(P)return P.q;try{return ESSAYS[k]}catch(e){return ''}}
function esLen(t){return String(t||'').replace(/\s/g,'').length}
function esParas(t){return String(t||'').split(/\n+/).map(function(s){return s.trim()}).filter(Boolean)}
function esSt(k){try{return essayState(k)}catch(e){var t=esTxt(k);return{len:esLen(t),r:esRub(k).filter(Boolean).length,ink:0}}}
function esNR(){try{return RUBRIC.length}catch(e){return 6}}
function esKeys(){var a=[];try{PAST.forEach(function(Y){Y.items.forEach(function(it){a.push('p'+Y.y+'-'+it.no)})})}catch(e){}try{BLUE.forEach(function(Y){Y.items.forEach(function(it){a.push('b'+Y.y+'-'+it.no)})})}catch(e){}return a}
function esAllKeys(){var a=esKeys();try{ESSAYS.forEach(function(_,i){a.push(i)})}catch(e){}return a}
function esKw(k){var P=esPI(k);return P&&P.k&&P.k.length?{own:1,L:P.k}:{own:0,L:ES_GEN}}
function esBad(t){var out=[],seen={};String(t||'').replace(/ข้าพเจ้า|ขยาย|ป้าย|ยาย|ป้า|ลุง|ปู่|คุณตา/g,function(m){if(m==='ขยาย'||m==='ป้าย')return m;if(!seen[m]){seen[m]=1;out.push(m)}return m});return out}
function esFmt(ms){ms=Math.max(0,ms);var s=Math.ceil(ms/1000),m=Math.floor(s/60);s=s%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function esOpen(k){var b=document.createElement('button');b.dataset.act='essay';b.dataset.k=String(k);b.style.display='none';(document.querySelector('#main')||document.body).appendChild(b);b.click();b.remove()}
function esRing(f,sz){sz=sz||22;var r=sz/2-2.5,C=2*Math.PI*r;f=Math.max(0,Math.min(1,f||0));return '<svg class="txe-rg" viewBox="0 0 '+sz+' '+sz+'" width="'+sz+'" height="'+sz+'" aria-hidden="true"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="#F6D9D5" stroke-width="3"/>'+(f>0?'<circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="#E31414" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 '+sz/2+' '+sz/2+')"/>':'')+'</svg>'}
var ES_FIX=[['แนะนำ 3 ส่วน: จุดยืน → เหตุผลและตัวอย่าง → ข้อเสนอและสรุป','แนะนำ 3 ส่วน คือจุดยืน เหตุผลและตัวอย่าง แล้วปิดด้วยข้อเสนอและสรุป'],['จุดยืน → เหตุผลและตัวอย่าง → ข้อเสนอและสรุป','จุดยืน เหตุผลและตัวอย่าง แล้วปิดด้วยข้อเสนอและสรุป'],['ESSAY DESK · โต๊ะเขียนตอบ','ESSAY DESK  โต๊ะเขียนตอบ']];
function esClean(el){if(!el)return;var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);L.forEach(function(t){var v=t.nodeValue,o=v;if(v.indexOf('·')<0&&v.indexOf('→')<0)return;ES_FIX.forEach(function(p){v=v.split(p[0]).join(p[1])});v=v.replace(/\s*·\s*/g,'  ').replace(/\s*→\s*/g,'  ');if(v!==o)t.nodeValue=v})}
/* ---------- จับเวลา ---------- */
function esTm(k){return esX().eTm[k]||null}
function esLocked(k){var T=esTm(k);return !!(T&&T.end&&Date.now()>=T.end&&!T.unl)}
function esTmHTML(k){var T=esTm(k),now=Date.now();
 if(!T||(!T.end&&!T.used)){var m=(T&&T.mins)||45;return '<section class="txe-tm idle"><div class="txe-tmh"><span class="txe-ic">'+ES_IC.clock+'</span><div><b>จับเวลาแบบสนามจริง</b><small>หมดเวลาแล้วกระดาษจะล็อก ฝึกแบ่งเวลาให้ทันเหมือนวันสอบ</small></div></div><div class="txe-tmc">'+[30,45,60].map(function(v){return '<button data-txe="tm-m" data-v="'+v+'" aria-pressed="'+(v===m)+'">'+v+' นาที</button>'}).join('')+'<button class="go" data-txe="tm-go" data-v="'+m+'">เริ่มจับเวลา</button></div></section>'}
 if(T.end&&now<T.end){var left=T.end-now,tot=T.mins*60000;return '<section class="txe-tm run'+(left<=300000?' warn':'')+'"><div class="txe-tmr"><span class="txe-clk" data-txe-clk="'+k+'">'+esDig(esFmt(left))+'</span><div class="txe-tmi"><small>เหลือเวลา จากทั้งหมด '+T.mins+' นาที</small><span class="txe-bar"><i data-txe-bar="'+k+'" style="width:'+(left/tot*100).toFixed(1)+'%"></i></span></div><button data-txe="tm-end">ส่งก่อนเวลา</button></div></section>'}
 var used=T.used||T.mins*60000;return '<section class="txe-tm done"><div class="txe-tmh"><span class="txe-ic">'+ES_IC.clock+'</span><div><b>'+(T.early?'ส่งก่อนเวลา':'หมดเวลาแล้ว')+'</b><small>ใช้เวลา '+Math.round(used/60000)+' นาที จาก '+T.mins+' นาที'+(esLocked(k)?'  กระดาษล็อกไว้แล้ว':'')+'</small></div></div><div class="txe-tmc">'+(esLocked(k)?'<button data-txe="tm-unl">ปลดล็อกแก้ต่อ</button>':'')+'<button class="go" data-txe="tm-new">จับเวลาใหม่</button></div></section>'}
function esApplyLock(root,k){var lk=esLocked(k);root.querySelectorAll('textarea[data-essay]').forEach(function(t){t.readOnly=lk;t.classList.toggle('txe-lk',lk)});var ov=root.querySelector('.txe-inklk');if(lk&&!ov){var host=root.querySelector('#ik');if(host){host.style.position=host.style.position||'relative';var d=document.createElement('div');d.className='txe-inklk';d.textContent='หมดเวลาแล้ว กระดาษล็อกไว้';host.appendChild(d)}}else if(!lk&&ov)ov.remove()}
setInterval(function(){var el=document.querySelector('[data-txe-clk]');if(!el)return;var k=el.dataset.txeClk,T=esTm(k);if(!T||!T.end)return;var left=T.end-Date.now();
 if(left<=0){T.used=T.mins*60000;persist();toastT('หมดเวลาแล้ว วางปากกา กระดาษล็อกไว้ให้แล้ว');try{G('render')()}catch(e){}return}
 el.innerHTML=esDig(esFmt(left));var b=document.querySelector('[data-txe-bar="'+k+'"]');if(b)b.style.width=(left/(T.mins*60000)*100).toFixed(1)+'%';var tm=el.closest('.txe-tm');if(tm)tm.classList.toggle('warn',left<=300000);
 if(left<=300000&&!T.w5){T.w5=1;persist();toastT('เหลือเวลา 5 นาที เริ่มเขียนย่อหน้าสรุปได้แล้ว')}},500);
/* ---------- เครื่องมือใต้กระดาษ ---------- */
var ES_IC={clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2.5h6"/></svg>',key:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h7"/><path d="M15 16l2 2 4-4"/></svg>',warn:'<svg viewBox="0 0 24 24"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.2v.3"/></svg>',cmp:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/><path d="M5.5 8.5h3M5.5 12h3M16 8.5h3M16 12h3"/></svg>',send:'<svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-6.5 18-4.5-7-7-4.5z"/></svg>',dice:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="15.5" cy="8.5" r="1.2"/><circle cx="8.5" cy="15.5" r="1.2"/></svg>',pen:'<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.4L16.5 4.3a2 2 0 012.8 0l.4.4a2 2 0 010 2.8L8.4 18.8z"/></svg>'};
function esMeterHTML(k){var t=esTxt(k),L=esLen(t),P=esParas(t),f=Math.min(1,L/ES_TARGET),pg=(L/ES_PAGE);
 var chips=P.slice(0,Math.max(3,P.length)).map(function(p,i){return '<span class="'+(esLen(p)>=180?'ok':'')+'"><b>ย่อหน้า '+(i+1)+'</b><small>'+(ES_ROLE[i]||'ย่อหน้าเพิ่ม')+'</small><em>'+esLen(p)+' ตัวอักษร</em></span>'});
 for(var i=P.length;i<3;i++)chips.push('<span class="empty"><b>ย่อหน้า '+(i+1)+'</b><small>'+ES_ROLE[i]+'</small><em>ยังไม่เขียน</em></span>');
 var hint=!L?'เริ่มเขียนได้เลย ขึ้นบรรทัดใหม่เมื่อเริ่มย่อหน้าใหม่ ระบบจะนับให้':P.length<3?'ตอนนี้มี '+P.length+' ย่อหน้า คำตอบที่ดีควรแบ่งเป็น 3 ย่อหน้า':P.length>3?'มี '+P.length+' ย่อหน้า ลองรวมให้เหลือ 3 ย่อหน้าหลักจะอ่านง่ายกว่า':L<ES_TARGET?'ครบ 3 ย่อหน้าแล้ว เขียนเพิ่มอีกราว '+(ES_TARGET-L)+' ตัวอักษรจะได้ประมาณหนึ่งหน้าครึ่ง':'ครบ 3 ย่อหน้าและยาวพอแล้ว ตรวจเกณฑ์ด้านล่างต่อได้เลย';
 return '<div class="txe-len" data-txe-len="'+k+'"><div class="txe-lh"><b>ความยาวคำตอบ</b><span><em>'+L.toLocaleString()+'</em> / '+ES_TARGET.toLocaleString()+' ตัวอักษร ราว '+pg.toFixed(1)+' หน้า</span></div><span class="txe-lb"><i style="width:'+(f*100).toFixed(1)+'%"></i><u style="left:'+(ES_PAGE/ES_TARGET*100).toFixed(1)+'%"><small>1 หน้า</small></u><u style="left:100%"><small>1.5 หน้า</small></u></span><div class="txe-pc">'+chips.join('')+'</div><p class="txe-hint">'+hint+'</p></div>'}
function esBadHTML(k){var B=esBad(esTxt(k));if(!B.length)return '<div class="txe-bad ok" data-txe-bad="'+k+'"><span class="txe-ic">'+ES_IC.key+'</span><p>ภาษาเรียบร้อย ไม่มีคำว่าข้าพเจ้า และไม่เรียกผู้รับบริการด้วยคำเครือญาติ</p></div>';
 return '<div class="txe-bad" data-txe-bad="'+k+'"><span class="txe-ic">'+ES_IC.warn+'</span><div><b>คำที่ควรเปลี่ยน</b>'+B.map(function(w){return '<p><em>'+esc(w)+'</em>'+(w==='ข้าพเจ้า'?'เขียนแบบไม่ใช้สรรพนาม หรือใช้คำว่า นักสังคมสงเคราะห์ แทน':'เปลี่ยนเป็น ผู้รับบริการ หรือ ผู้ป่วย ตามบริบท')+'</p>'}).join('')+'</div></div>'}
function esKwHTML(k){var K=esKw(k),t=esTxt(k),got=K.L.filter(function(w){return t.indexOf(w)>=0}).length,op=esX().eKwO;
 return '<details class="txe-kw" data-txe-kw="'+k+'"'+(op?' open':'')+'><summary><span class="txe-ic">'+ES_IC.key+'</span><span><b>คีย์เวิร์ดที่ควรมี</b><small>'+(K.own?'จากแนวตอบของข้อนี้':'คำหลักที่ใช้ได้กับข้อเขียนทั่วไป')+'  ใช้แล้ว '+got+'/'+K.L.length+'</small></span>'+esRing(got/Math.max(1,K.L.length),26)+'</summary><p class="txe-kwn">ลองเขียนเองให้จบก่อนแล้วค่อยเปิดดู ใช้คำไหนในคำตอบแล้วระบบจะติ๊กให้</p><div class="txe-kwl">'+K.L.map(function(w){var on=t.indexOf(w)>=0;return '<span class="'+(on?'on':'')+'"><i>'+(on?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':'')+'</i>'+esc(w)+'</span>'}).join('')+'</div></details>'}
function esToolsHTML(k){var m=((St()||{}).emode||{})[k]||'type',P=esPI(k),canCmp=!!(P&&P.p&&P.p.length),ul=true;try{ul=unlocked()}catch(e){}
 var sent=esX().eSent[k],fb=esX().eFb[k]||'';
 var body=m==='ink'?'<div class="txe-inkn"><span class="txe-ic">'+ES_IC.pen+'</span><p>โหมดเขียนด้วยปากกานับตัวอักษรและตรวจคำให้ไม่ได้ ถ้าอยากใช้ตัวนับและตัวตรวจคำ ให้สลับไปโหมดพิมพ์</p></div>':esMeterHTML(k)+esBadHTML(k);
 return '<section class="txe-tools txb-back"><div class="txb-bh"><b>ส่วนท้ายสมุดคำตอบ</b><small>ตรวจตัวเองหลังวางปากกา</small></div>'+body+esKwHTML(k)
  +'<div class="txe-act">'+(canCmp?'<button data-txe="cmp"'+(ul?'':' disabled')+'><span class="txe-ic">'+ES_IC.cmp+'</span><span><b>เทียบแนวตอบทีละย่อหน้า</b><small>'+(ul?'ดูว่าย่อหน้าไหนยังขาดประเด็น':'เปิดเมื่อมีสิทธิ์ดูแนวตอบ')+'</small></span></button>':'')
  +'<button data-txe="send"><span class="txe-ic">'+ES_IC.send+'</span><span><b>ส่งให้พี่วอลส์ตรวจ</b><small>'+(sent?'ส่งล่าสุด '+new Date(sent).toLocaleDateString('th-TH',{day:'numeric',month:'short'}):'คัดลอกคำตอบไปส่งในแชต MYCROSOC')+'</small></span></button></div>'
  +'<div class="txe-fb"><label for="txe-fb-'+k+'"><b>คอมเมนต์จากพี่วอลส์</b><small>วางคอมเมนต์ที่ได้กลับมา เก็บไว้ดูคู่กับคำตอบ</small></label><textarea id="txe-fb-'+k+'" data-txe-fb="'+k+'" placeholder="ยังไม่มีคอมเมนต์">'+esc(fb)+'</textarea></div></section>'}
function esLive(k){var a=document.querySelector('[data-txe-len="'+k+'"]');if(a)a.outerHTML=esMeterHTML(k);var b=document.querySelector('[data-txe-bad="'+k+'"]');if(b)b.outerHTML=esBadHTML(k);var c=document.querySelector('[data-txe-kw="'+k+'"]');if(c){var o=c.open;c.outerHTML=esKwHTML(k);var c2=document.querySelector('[data-txe-kw="'+k+'"]');if(c2)c2.open=o}}
var esPT=0;
document.addEventListener('input',function(e){var t=e.target;if(!t||!t.matches)return;
 if(t.matches('textarea[data-essay]')){var k=t.dataset.essay;setTimeout(function(){esLive(k)},0);var x=esX();x.eLast={k:k,t:Date.now()};clearTimeout(esPT);esPT=setTimeout(persist,1500)}
 else if(t.matches('textarea[data-txe-fb]')){esX().eFb[t.dataset.txeFb]=t.value;clearTimeout(esPT);esPT=setTimeout(persist,800)}},true);
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.matches||!t.matches('input[data-rub]'))return;var k=t.dataset.rub;setTimeout(function(){var x=esX(),n=esRub(k).filter(Boolean).length,now=Date.now(),L=x.eRl,last=L[L.length-1];
 if(last&&last.k===k&&now-last.t<600000){last.n=n;last.t=now;last.r=esRub(k).slice()}else L.push({k:k,t:now,n:n,r:esRub(k).slice()});if(L.length>300)L.splice(0,L.length-300);persist()},30)},true);
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.classList&&d.classList.contains('txe-kw'))esX().eKwO=d.open?1:0},true);
/* ---------- เทียบแนวตอบ ---------- */
function esMark(txt,kws,mine){var h=esc(txt);kws.slice().sort(function(a,b){return b.length-a.length}).forEach(function(w){var e=esc(w);if(h.indexOf(e)<0)return;h=h.split(e).join('<mark class="'+(mine.indexOf(w)>=0?'ok':'miss')+'">'+e+'</mark>')});return h}
function esCmpHTML(k){var P=esPI(k);if(!P)return '';var mine=esTxt(k),MP=esParas(mine),kws=(P.k||[]),hit=kws.filter(function(w){return mine.indexOf(w)>=0}),miss=kws.filter(function(w){return mine.indexOf(w)<0}),n=Math.max(MP.length,P.p.length);
 var rows='';for(var i=0;i<n;i++){var a=MP[i],b=P.p[i];rows+='<section class="txe-cr"><div class="txe-crh"><b>ย่อหน้า '+(i+1)+'</b><small>'+(ES_ROLE[i]||'ย่อหน้าเพิ่ม')+'</small></div><div class="txe-cm me"><small>ของฉัน</small>'+(a?'<p>'+esMark(a,kws,mine)+'</p>':'<p class="no">ยังไม่ได้เขียนย่อหน้านี้</p>')+'</div><div class="txe-cm gd"><small>แนวตอบ</small>'+(b?'<p>'+esMark(b,kws,mine)+'</p>':'<p class="no">แนวตอบไม่มีย่อหน้านี้</p>')+'</div></section>'}
 return '<div class="txe-ovp"><div class="txe-ovh"><div><small>เทียบทีละย่อหน้า</small><b>'+esc(P.q.length>70?P.q.slice(0,70)+'…':P.q)+'</b></div><button data-txe="cmp-x" aria-label="ปิด"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
  +'<div class="txe-ovs"><div class="txe-ovr">'+esRing(hit.length/Math.max(1,kws.length),54)+'<span><b>'+hit.length+'/'+kws.length+'</b><small>คีย์เวิร์ดที่ใช้แล้ว</small></span></div><div class="txe-ovk">'+(miss.length?'<small>ประเด็นที่แนวตอบมีแต่ยังไม่เห็นในคำตอบ</small><div>'+miss.map(function(w){return '<span>'+esc(w)+'</span>'}).join('')+'</div>':'<small>ใช้คีย์เวิร์ดครบทุกคำแล้ว</small>')+'</div></div>'
  +'<p class="txe-ovl"><mark class="ok">คำที่มีทั้งสองฝั่ง</mark><mark class="miss">คำที่ยังขาด</mark></p>'+rows
  +'<p class="txe-ovn">แนวตอบเป็นตัวอย่างวิธีวางโครง ไม่จำเป็นต้องเขียนเหมือนทุกคำ ดูว่าแต่ละย่อหน้าครบประเด็นหรือยังก็พอ</p></div>'}
function esOv(html){var o=document.getElementById('txe-ov');if(o)o.remove();if(!html)return;o=document.createElement('div');o.id='txe-ov';o.innerHTML=html;o.addEventListener('click',function(e){if(e.target===o)o.remove()});document.body.appendChild(o)}
/* ---------- ส่งตรวจ ---------- */
function esSendText(k){var t=esTxt(k),P=esParas(t),T=esTm(k),n=esRub(k).filter(Boolean).length,u=null;try{u=G('me')()}catch(e){}var nick=(u&&(u.nick||u.fname))||'';
 var ref=esPI(k),tag=ref?(ref.mock?'สนามสอบจำลอง ชุดที่ '+ref.y:ref.blue?'ชุดฝึกข้อเขียนเสริม ชุดที่ '+ref.y:'ข้อเขียนจริง TCAS'+String(ref.y).slice(2))+' ข้อ '+ref.no:'โจทย์ฝึกเพิ่มเติม ข้อ '+(+k+1);
 return 'ส่งข้อเขียนให้พี่วอลส์ตรวจ\n'+(nick?'ชื่อ '+nick+'\n':'')+tag+'\n\nโจทย์\n'+esQ(k)+'\n\nความยาว '+esLen(t)+' ตัวอักษร '+P.length+' ย่อหน้า\nตรวจตัวเองผ่าน '+n+' จาก '+esNR()+' เกณฑ์'+(T&&T.used?'\nใช้เวลาเขียน '+Math.round(T.used/60000)+' นาที':'')+'\n\nคำตอบ\n'+P.join('\n\n')}
function esSendHTML(k){var t=esTxt(k);if(!esLen(t))return '<div class="txe-ovp sm"><div class="txe-ovh"><div><small>ส่งให้พี่วอลส์ตรวจ</small><b>ยังไม่มีคำตอบที่พิมพ์ไว้</b></div><button data-txe="cmp-x" aria-label="ปิด"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="txe-ovn">ส่งได้เฉพาะคำตอบในโหมดพิมพ์ ถ้าเขียนด้วยปากกา ให้แคปหน้ากระดาษส่งในแชตแทน</p></div>';
 return '<div class="txe-ovp sm"><div class="txe-ovh"><div><small>ส่งให้พี่วอลส์ตรวจ</small><b>คัดลอกแล้วส่งในแชต MYCROSOC</b></div><button data-txe="cmp-x" aria-label="ปิด"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><ol class="txe-stp"><li>กดคัดลอกคำตอบ</li><li>เปิดแชต MYCROSOC แล้ววางส่งพี่วอลส์</li><li>ได้คอมเมนต์กลับมา วางเก็บไว้ในช่องคอมเมนต์ใต้คำตอบ</li></ol><textarea class="txe-snd" readonly>'+esc(esSendText(k))+'</textarea><div class="txe-sbt"><button class="go" data-txe="copy">คัดลอกคำตอบ</button>'+(navigator.share?'<button data-txe="share">แชร์</button>':'')+'</div></div>'}
function esCopy(k){var s=esSendText(k),done=function(){esX().eSent[k]=Date.now();persist();toastT('คัดลอกแล้ว ไปวางส่งในแชต MYCROSOC ได้เลย')};
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,function(){esCopyF(done)});return}}catch(e){}esCopyF(done)}
function esCopyF(done){var t=document.querySelector('.txe-snd');if(!t)return;t.readOnly=false;t.focus();t.select();try{document.execCommand('copy');done()}catch(e){toastT('กดค้างที่ข้อความแล้วเลือกคัดลอกได้เลย')}t.readOnly=true}
/* ---------- คลิก ---------- */
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-txe]');if(!b)return;ev.preventDefault();ev.stopPropagation();var a=b.dataset.txe,V0=G('V'),k=V0&&V0.e,x=esX();
 if(a==='cmp-x'){esOv(null);return}
 if(a==='rand'){var keys=esKeys(),fresh=keys.filter(function(q){var s=esSt(q);return !s.len&&!s.ink}),pool=fresh.length?fresh:keys;if(!pool.length)return;var q=pool[Math.floor(Math.random()*pool.length)];x.eBlind=q;x.eTm[q]={mins:45,end:Date.now()+45*60000};persist();esOpen(q);return}
 if(a==='resume'){esOpen(b.dataset.v);return}
 if(k==null)return;
 if(a==='tm-m'){x.eTm[k]={mins:+b.dataset.v};persist();try{G('render')()}catch(e){}return}
 if(a==='tm-go'){var m=+b.dataset.v||45;x.eTm[k]={mins:m,end:Date.now()+m*60000};persist();toastT('เริ่มจับเวลา '+m+' นาที');try{G('render')()}catch(e){}return}
 if(a==='tm-end'){var T=x.eTm[k];if(T){T.used=Math.max(0,Date.now()-(T.end-T.mins*60000));T.end=Date.now();T.early=1;T.unl=1}persist();try{G('render')()}catch(e){}return}
 if(a==='tm-unl'){if(x.eTm[k])x.eTm[k].unl=1;persist();try{G('render')()}catch(e){}return}
 if(a==='tm-new'){x.eTm[k]={mins:(x.eTm[k]&&x.eTm[k].mins)||45};persist();try{G('render')()}catch(e){}return}
 if(a==='cmp'){if(b.disabled)return;esOv(esCmpHTML(k));return}
 if(a==='send'){esOv(esSendHTML(k));return}
 if(a==='copy'){esCopy(k);return}
 if(a==='share'){try{navigator.share({title:'ข้อเขียนส่งพี่วอลส์',text:esSendText(k)}).then(function(){x.eSent[k]=Date.now();persist()},function(){})}catch(e){esCopy(k)}return}},true);
/* ---------- หน้ารวมข้อเขียน ---------- */
function esRubStats(){var keys=esAllKeys(),s=St()||{},R=s.rub||{},N=esNR(),ev=keys.filter(function(k){return (R[k]||[]).some(Boolean)}),per=[];for(var j=0;j<N;j++)per.push(ev.filter(function(k){return R[k][j]}).length);return{ev:ev,per:per}}
function esRubHTML(){var N=esNR(),S0=esRubStats(),n=S0.ev.length,L=(esX().eRl||[]).slice(-12),lab=[];try{lab=RUBRIC}catch(e){}
 if(!n)return '<section class="txe-rh"><div class="txe-rhh"><b>เกณฑ์ที่ทำได้และพลาดบ่อย</b><small>ยังไม่มีข้อมูล</small></div><p class="txe-hint">เขียนเสร็จแล้วติ๊กเกณฑ์ตรวจตัวเองท้ายแต่ละข้อ ระบบจะสรุปให้ตรงนี้ว่าเกณฑ์ไหนยังพลาดบ่อย</p></section>';
 var mn=Math.min.apply(null,S0.per),wi=S0.per.indexOf(mn);
 return '<section class="txe-rh"><div class="txe-rhh"><b>เกณฑ์ที่ทำได้และพลาดบ่อย</b><small>จาก '+n+' ข้อที่ตรวจตัวเองแล้ว</small></div>'
  +'<div class="txe-rl">'+S0.per.map(function(v,j){var p=Math.round(v/n*100);return '<div class="'+(j===wi&&p<100?'lo':'')+'"><span class="t"><i>'+(j+1)+'</i>'+esc(lab[j]||('เกณฑ์ '+(j+1)))+'</span><span class="b"><u style="width:'+p+'%"></u></span><em>'+v+'/'+n+'</em></div>'}).join('')+'</div>'
  +(wi>=0&&mn<n?'<p class="txe-rw"><b>ควรฝึกเพิ่ม</b>'+esc(lab[wi]||'')+'</p>':'<p class="txe-rw ok"><b>เยี่ยมมาก</b>ทุกข้อที่ตรวจผ่านครบทุกเกณฑ์</p>')
  +(L.length>1?'<div class="txe-sp"><small>คะแนนเกณฑ์ '+L.length+' ครั้งล่าสุด</small><div>'+L.map(function(r){return '<i style="height:'+Math.max(8,r.n/N*100)+'%" class="'+(r.n===N?'f':'')+'"><b>'+r.n+'</b></i>'}).join('')+'</div></div>':'')+'</section>'}
function esEnvHTML(){var keys=esKeys(),fresh=keys.filter(function(q){var s=esSt(q);return !s.len&&!s.ink}).length,d=new Date(),e=new Date(d.getTime()+45*60000),hm=function(t){return ('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2)};
 var TM=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'],day=d.getDate()+' '+TM[d.getMonth()]+' '+(d.getFullYear()+543),seat='000000';try{seat=String(seatNo())}catch(x){}
 var bc='';for(var i=0;i<38;i++){var w=[1,2,1,3,1,2][(i*7+3)%6];bc+='<i style="width:'+w+'px"></i>'}
 var F=function(l,v,c){return '<span class="env-f'+(c?' '+c:'')+'"><small>'+l+'</small><em>'+v+'</em></span>'};
 return '<button class="txe-env" data-txe="rand" aria-label="สุ่มข้อแบบวันสอบ เปิดซองข้อสอบ"><span class="env-lb">'
  +'<span class="env-h1">ใบปะหน้า <u>ซอง</u> บรรจุแบบทดสอบ</span>'
  +'<span class="env-hr"><span class="env-org"><i>MY</i><span><b>สนามสอบจำลอง MYCROSOC</b><small>ฝ่ายจัดสอบข้อเขียน วิชาเฉพาะทางสังคมสงเคราะห์</small></span></span>'
  +'<span class="env-no"><span class="env-f"><small>ซองที่</small><em>1/1</em></span><span class="env-bc">'+bc+'</span><small class="env-bn">8102'+seat+'0001</small></span></span>'
  +'<span class="env-rw">'+F('รหัสวิชา','02','s')+F('วิชา','เฉพาะทางสังคมสงเคราะห์ ตอนที่ 2')+'</span>'
  +'<span class="env-rw">'+F('รหัสศูนย์สอบ','0001','s')+F('ศูนย์สอบ','MYCROSOC')+'</span>'
  +'<span class="env-rw">'+F('รหัสสนามสอบ',seat,'s')+F('สนามสอบ','ห้องเรียน MYCROSOC')+'</span>'
  +'<span class="env-rw">'+F('วันที่สอบ',day)+F('เวลาสอบ',hm(d)+' ถึง '+hm(e)+' น.','t')+'</span>'
  +'<span class="env-rw">'+F('จำนวนข้อสอบ','1','s')+'<span class="env-u">ข้อ สุ่มจากคลัง '+keys.length+' ข้อ'+(fresh?' ยังไม่เคยเขียน '+fresh+' ข้อ':'')+'</span></span>'
  +'<span class="env-nt"><b>หมายเหตุ</b> ก่อนเปิดซอง ตรวจดูว่าซองยังปิดผนึกเรียบร้อย ข้อสอบสุ่มจากข้อเขียนจริงและชุดฝึกเสริม ไม่บอกปีและหัวข้อ เปิดซองแล้วเริ่มจับเวลาทันที</span>'
  +'</span><span class="env-ft"><span class="env-tp">ปิดผนึก ห้ามเปิดก่อนเวลาสอบ</span><span class="env-go">ฉีกซองเริ่มสอบ ›</span></span></button>'}
function esTopHTML(){var x=esX(),last=x.eLast,h='';
 if(last&&esLen(esTxt(last.k))){var s=esSt(last.k);if(s.r<esNR())h+='<button class="txe-rs" data-txe="resume" data-v="'+esc(String(last.k))+'"><span class="txe-ic">'+ES_IC.pen+'</span><span><small>ร่างค้างไว้ล่าสุด</small><b>'+esc(esQ(last.k).slice(0,60))+(esQ(last.k).length>60?'…':'')+'</b><em>'+s.len+' ตัวอักษร  ตรวจแล้ว '+s.r+'/'+esNR()+' เกณฑ์</em></span><i>เขียนต่อ ›</i></button>'}
 h+=esEnvHTML();
 return '<div class="txe-top">'+h+'</div>'}
function esDraftN(){return esAllKeys().filter(function(k){var s=esSt(k);return (s.len||s.ink)&&s.r<esNR()}).length}
function esYrsHTML(){var h='';try{PAST.slice().sort(function(a,b){return a.y-b.y}).forEach(function(Y){var n=Y.items.length,d=Y.items.filter(function(it){var s=esSt('p'+Y.y+'-'+it.no);return s.len||s.ink}).length,c=Y.items.filter(function(it){return esSt('p'+Y.y+'-'+it.no).r===esNR()}).length;h+='<span>'+esRing(d/Math.max(1,n),24)+'<b>'+String(Y.y).slice(2)+'</b><small>'+d+'/'+n+(c?' ตรวจ '+c:'')+'</small></span>'})}catch(e){}return '<span class="txe-yr">'+h+'</span>'}
function enhanceEssay(root){var V=G('V');if(!V)return;
 if(V.e==null){var ew=root.querySelector('.ew');if(!ew)return;esClean(ew);ew.classList.add('txc');if(!ew.querySelector('.txc-cv')){var hr=ew.querySelector('.ew-hero');if(hr)hr.insertAdjacentHTML('beforebegin',esCoverList())}
  var hero=ew.querySelector('.ew-hero');if(hero&&!ew.querySelector('.txe-top')){var d=document.createElement('div');d.innerHTML=esTopHTML()+esRubHTML();var how=ew.querySelector('.ew-how');while(d.firstChild)ew.insertBefore(d.firstChild,how||hero.nextSibling)}
  ew.querySelectorAll('.ew-yrs:not(.set) button[data-act="ey"]').forEach(function(b){if(b.querySelector('.txe-rg')||b.classList.contains('soon'))return;var y=+b.dataset.v,Y=null;try{Y=PAST.find(function(z){return z.y===y})}catch(e){}if(!Y)return;var n=Y.items.length,dn=Y.items.filter(function(it){var s=esSt('p'+y+'-'+it.no);return s.len||s.ink}).length;b.insertAdjacentHTML('afterbegin',esRing(dn/Math.max(1,n),20))});
  ew.querySelectorAll('.ew-yrs.set button[data-act="eb"]').forEach(function(b){if(b.querySelector('.txe-rg'))return;var y=+b.dataset.v,Y=null;try{Y=BLUE.find(function(z){return z.y===y})}catch(e){}if(!Y)return;var n=Y.items.length,dn=Y.items.filter(function(it){var s=esSt('b'+y+'-'+it.no);return s.len||s.ink}).length;b.insertAdjacentHTML('afterbegin',esRing(dn/Math.max(1,n),20))});
  ew.querySelectorAll('button[data-act="essay"][data-k]').forEach(function(b){if(b.querySelector('.txe-dr'))return;var k=b.dataset.k;if(/^\d+$/.test(k))k=+k;var s=esSt(k);if((s.len||s.ink)&&s.r<esNR()){var f=b.querySelector('.eq-f,.ew-ms');var t=document.createElement('i');t.className='txe-dr';t.textContent='ร่างค้างไว้';if(f&&f.classList.contains('eq-f'))f.insertBefore(t,f.firstChild);else if(f){f.textContent='';f.appendChild(t)}}});
  return}
 var one=root.querySelector('.essay-one');if(!one)return;var k=V.e;esClean(one);
 if(esX().eBlind===k){var eb=one.querySelector('.eyebrow');if(eb)eb.textContent='โจทย์สุ่มแบบวันสอบ';var bk=one.querySelector('.back');if(bk)bk.textContent='‹ โจทย์ทั้งหมด'}
 if(!one.querySelector('.txe-tm')){var paper=one.querySelector('textarea[data-essay],.em-sw'),st=paper&&paper.closest('.stack');if(st&&st!==one){var d1=document.createElement('div');d1.innerHTML=esTmHTML(k);one.insertBefore(d1.firstChild,st)}}
 if(!one.querySelector('.txe-tools')){var rub=one.querySelector('.panel.rub');var d2=document.createElement('div');d2.innerHTML=esToolsHTML(k);if(rub)one.insertBefore(d2.firstChild,rub);else one.appendChild(d2.firstChild)}
 try{esBooklet(one,k)}catch(e){console.warn('esb',e)}
 esApplyLock(one,k)}
function enhancePracticeEs(root){var hero=root.querySelector('.es-hero');if(!hero)return;esClean(hero);var list=root.querySelector('.es-list');if(list){esClean(list);}
 if(!root.querySelector('.txe-pd')){var n=esDraftN(),last=esX().eLast;if(n&&last&&esLen(esTxt(last.k))){hero.insertAdjacentHTML('afterend','<button class="txe-pd" data-txe="resume" data-v="'+esc(String(last.k))+'"><span class="txe-ic">'+ES_IC.pen+'</span><span><b>มีร่างค้างไว้ '+n+' ข้อ</b><small>เขียนต่อข้อล่าสุด '+esc(esQ(last.k).slice(0,40))+'…</small></span><i>เขียนต่อ ›</i></button>')}}}
var CSS11='.txe-ic{flex:none;width:34px;height:34px;border-radius:11px;background:#FFF1F0;color:#E31414;display:grid;place-items:center}.txe-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
 +'.txe-tm{margin:4px 0 10px;border-radius:20px;padding:12px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5}.txe-tmh{display:flex;gap:10px;align-items:center}.txe-tmh b{display:block;font-size:.9rem;color:#3a1414}.txe-tmh small{display:block;font-size:.7rem;color:#8a5a5a;line-height:1.45}'
 +'.txe-tmc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.txe-tmc button{font:inherit;border:0;border-radius:999px;padding:7px 12px;font-size:.74rem;font-weight:800;background:#FFF1F0;color:#B3122E;cursor:pointer}.txe-tmc button[aria-pressed="true"]{box-shadow:inset 0 0 0 2px #E31414;color:#E31414;background:#fff}.txe-tmc button.go{margin-left:auto;background:linear-gradient(160deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 3px 0 #B3122E}'
 +'.txe-tm.run{position:sticky;top:6px;z-index:5;background:linear-gradient(160deg,#FF7A7A,#E31414);box-shadow:0 10px 22px -14px rgba(179,18,46,.8)}.txe-tmr{display:flex;align-items:center;gap:12px}.txe-clk{font-family:var(--f-mono,monospace);font-size:1.7rem;font-weight:800;color:#fff;letter-spacing:.04em;min-width:96px}.txe-tmi{flex:1;min-width:0}.txe-tmi small{display:block;font-size:.66rem;color:#FFE3E1;font-weight:700;margin-bottom:6px}'
 +'.txe-bar{display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.3);overflow:hidden}.txe-bar i{display:block;height:100%;border-radius:9px;background:#fff;transition:width .5s linear}.txe-tmr button{font:inherit;border:0;border-radius:999px;padding:7px 11px;font-size:.7rem;font-weight:800;background:#fff;color:#E31414;cursor:pointer;flex:none}'
 +'.txe-tm.run.warn{animation:txeP 1.2s ease-in-out infinite}@keyframes txeP{50%{box-shadow:0 0 0 4px rgba(255,122,122,.45),0 10px 22px -14px rgba(179,18,46,.8)}}.txe-tm.done{background:#FFF7F6}'
 +'textarea.txe-lk{opacity:.6;background-image:repeating-linear-gradient(135deg,transparent 0 12px,rgba(242,74,74,.05) 12px 24px)!important}.txe-inklk{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:rgba(255,247,246,.72);color:#B3122E;font-weight:800;font-size:.86rem;border-radius:14px}'
 +'.txe-tools{display:flex;flex-direction:column;gap:10px;margin:12px 0}.txe-len,.txe-bad,.txe-kw,.txe-fb,.txe-inkn{background:#fff;border-radius:18px;padding:12px;box-shadow:0 0 0 1.5px #F6D9D5}'
 +'.txe-lh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}.txe-lh b{font-size:.84rem;color:#3a1414}.txe-lh span{font-size:.68rem;color:#8a5a5a;font-weight:700}.txe-lh em{font-style:normal;color:#E31414;font-size:.9rem;font-weight:800}'
 +'.txe-lb{position:relative;display:block;height:9px;border-radius:9px;background:#FBEDEC;margin:4px 0 22px}.txe-lb i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#FF7A7A,#E31414)}.txe-lb u{position:absolute;top:-3px;width:2px;height:15px;background:#E9C4C0;text-decoration:none;transform:translateX(-1px)}.txe-lb u small{position:absolute;top:17px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:.58rem;color:#B07C80;font-weight:700}.txe-lb u:last-child small{left:auto;right:0;transform:none}'
 +'.txe-pc{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.txe-pc span{border-radius:12px;padding:8px;background:#FFF7F6;box-shadow:inset 0 0 0 1px #F6D9D5;min-width:0}.txe-pc b{display:block;font-size:.7rem;color:#3a1414}.txe-pc small{display:block;font-size:.58rem;color:#8a5a5a;line-height:1.35;margin:2px 0 4px}.txe-pc em{font-style:normal;font-size:.62rem;font-weight:800;color:#B07C80}.txe-pc span.ok{background:#FFF1F0;box-shadow:inset 0 0 0 1.5px #FF7A7A}.txe-pc span.ok em{color:#E31414}.txe-pc span.empty{opacity:.65;border:1px dashed #E9C4C0;box-shadow:none;background:#fff}'
 +'.txe-hint{margin:8px 0 0;font-size:.7rem;color:#8a5a5a;line-height:1.5}'
 +'.txe-bad{display:flex;gap:10px;align-items:flex-start}.txe-bad b{display:block;font-size:.8rem;color:#E31414;margin-bottom:4px}.txe-bad p{margin:0 0 3px;font-size:.7rem;color:#5a3a3a;line-height:1.5}.txe-bad p em{font-style:normal;font-weight:800;color:#fff;background:#E31414;border-radius:6px;padding:0 6px;margin-right:6px}.txe-bad.ok{align-items:center}.txe-bad.ok p{color:#8a5a5a}.txe-bad:not(.ok){box-shadow:0 0 0 1.5px #FF7A7A;background:#FFF7F6}'
 +'.txe-inkn{display:flex;gap:10px;align-items:center}.txe-inkn p{margin:0;font-size:.72rem;color:#8a5a5a;line-height:1.5}'
 +'.txe-kw summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none}.txe-kw summary::-webkit-details-marker{display:none}.txe-kw summary>span:nth-child(2){flex:1;min-width:0}.txe-kw summary b{display:block;font-size:.84rem;color:#3a1414}.txe-kw summary small{display:block;font-size:.66rem;color:#8a5a5a}'
 +'.txe-kwn{font-size:.68rem;color:#8a5a5a;margin:10px 0 8px;line-height:1.5}.txe-kwl{display:flex;flex-wrap:wrap;gap:6px}.txe-kwl span{display:inline-flex;align-items:center;gap:5px;font-size:.72rem;font-weight:700;color:#8a5a5a;background:#FFF7F6;border-radius:999px;padding:5px 10px 5px 6px;box-shadow:inset 0 0 0 1px #F6D9D5}.txe-kwl i{width:15px;height:15px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #E9B9B4;display:grid;place-items:center}.txe-kwl span.on{background:#FFF1F0;color:#E31414;box-shadow:inset 0 0 0 1.5px #FF7A7A}.txe-kwl span.on i{background:#E31414;box-shadow:none}.txe-kwl i svg{width:11px;height:11px;fill:none;stroke:#fff;stroke-width:3}'
 +'.txe-act{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.txe-act button{font:inherit;text-align:left;display:flex;gap:10px;align-items:center;border:0;border-radius:18px;padding:11px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5;cursor:pointer;color:#3a1414}.txe-act button b{display:block;font-size:.8rem}.txe-act button small{display:block;font-size:.64rem;color:#8a5a5a;line-height:1.4}.txe-act button[disabled]{opacity:.5}.txe-act button[data-txe="send"]{background:linear-gradient(160deg,#FF7A7A,#E31414);box-shadow:0 4px 0 #B3122E;color:#fff}.txe-act button[data-txe="send"] small{color:#FFE3E1}.txe-act button[data-txe="send"] .txe-ic{background:#fff}'
 +'.txe-fb label b{display:block;font-size:.82rem;color:#3a1414}.txe-fb label small{display:block;font-size:.64rem;color:#8a5a5a;margin-bottom:8px}.txe-fb textarea{width:100%;box-sizing:border-box;height:84px;min-height:0;border:0;border-radius:12px;background:#FFF7F6;box-shadow:inset 0 0 0 1px #F6D9D5;padding:9px 11px;font:inherit;font-size:.8rem;color:#3a1414;resize:vertical}'
 +'#txe-ov{position:fixed;inset:0;z-index:3000;background:rgba(255,235,233,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);overflow:auto;padding:24px 12px 40px}.txe-ovp{max-width:620px;margin:0 auto;background:#fff;border-radius:24px;padding:16px;box-shadow:0 0 0 1px #F6D9D5,0 24px 50px -30px rgba(179,18,46,.6)}'
 +'.txe-ovh{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;margin-bottom:12px}.txe-ovh small{display:block;font-size:.62rem;letter-spacing:.08em;font-weight:800;color:#F24A4A}.txe-ovh b{display:block;font-size:.92rem;color:#3a1414;line-height:1.45}.txe-ovh button{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#FFF1F0;color:#E31414;display:grid;place-items:center;cursor:pointer}.txe-ovh button svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}'
 +'.txe-ovs{display:flex;gap:12px;align-items:center;background:#FFF7F6;border-radius:18px;padding:12px;margin-bottom:10px}.txe-ovr{display:flex;gap:8px;align-items:center;flex:none}.txe-ovr b{display:block;font-size:1.1rem;color:#E31414}.txe-ovr small{display:block;font-size:.62rem;color:#8a5a5a}.txe-ovk{min-width:0}.txe-ovk small{display:block;font-size:.66rem;color:#8a5a5a;margin-bottom:5px}.txe-ovk div{display:flex;flex-wrap:wrap;gap:5px}.txe-ovk span{font-size:.68rem;font-weight:800;color:#E31414;background:#fff;border-radius:999px;padding:3px 9px;box-shadow:inset 0 0 0 1.5px #FF7A7A}'
 +'.txe-ovl{display:flex;gap:8px;font-size:.64rem;margin:0 0 10px}.txe-ovp mark{border-radius:5px;padding:0 3px;font-weight:700}.txe-ovp mark.ok{background:#FFE3E1;color:#B3122E}.txe-ovp mark.miss{background:#E31414;color:#fff}'
 +'.txe-cr{border-top:1px dashed #F0D2CE;padding:12px 0}.txe-crh{display:flex;gap:8px;align-items:baseline;margin-bottom:8px}.txe-crh b{font-size:.84rem;color:#E31414}.txe-crh small{font-size:.66rem;color:#8a5a5a}.txe-cm{border-radius:14px;padding:10px 12px;margin-bottom:6px}.txe-cm small{display:block;font-size:.6rem;font-weight:800;letter-spacing:.06em;margin-bottom:4px}.txe-cm p{margin:0;font-size:.78rem;line-height:1.7;color:#3a1414}.txe-cm p.no{color:#B07C80}.txe-cm.me{background:#fff;box-shadow:inset 0 0 0 1.5px #F6D9D5}.txe-cm.me small{color:#8a5a5a}.txe-cm.gd{background:#FFF7F6}.txe-cm.gd small{color:#E31414}.txe-ovn{font-size:.68rem;color:#8a5a5a;line-height:1.55;margin:8px 0 0}'
 +'.txe-ovp.sm{max-width:480px}.txe-stp{margin:0 0 10px;padding-left:20px;font-size:.74rem;color:#5a3a3a;line-height:1.7}.txe-snd{width:100%;box-sizing:border-box;height:200px;min-height:0;border:0;border-radius:14px;background:#FFF7F6;box-shadow:inset 0 0 0 1px #F6D9D5;padding:10px 12px;font:inherit;font-size:.72rem;line-height:1.6;color:#3a1414}.txe-sbt{display:flex;gap:8px;margin-top:10px}.txe-sbt button{font:inherit;flex:1;border:0;border-radius:999px;padding:11px;font-size:.8rem;font-weight:800;background:#FFF1F0;color:#E31414;cursor:pointer}.txe-sbt button.go{background:linear-gradient(160deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 3px 0 #B3122E}'
 +'.txe-top{display:flex;flex-direction:column;gap:8px;margin:12px 0}.txe-rs,.txe-rd,.txe-pd{font:inherit;text-align:left;display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:20px;padding:12px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5;color:#3a1414;cursor:pointer}.txe-rs>span:nth-child(2),.txe-rd>span:nth-child(2),.txe-pd>span:nth-child(2){flex:1;min-width:0}.txe-rs small,.txe-pd small{display:block;font-size:.62rem;color:#8a5a5a}.txe-rs b,.txe-rd b,.txe-pd b{display:block;font-size:.82rem;line-height:1.4}.txe-rs em{display:block;font-style:normal;font-size:.62rem;color:#E31414;font-weight:700;margin-top:2px}.txe-rd small{display:block;font-size:.64rem;color:#FFE3E1;line-height:1.4}.txe-rs>i,.txe-rd>i,.txe-pd>i{font-style:normal;font-size:.7rem;font-weight:800;color:#E31414;flex:none}'
 +'.txe-rd{background:linear-gradient(160deg,#FF7A7A,#E31414);box-shadow:0 4px 0 #B3122E;color:#fff}.txe-rd>i{color:#fff}.txe-rd .txe-ic{background:#fff}.txe-pd{margin:10px 0 0}'
 +'.txe-rh{background:#fff;border-radius:22px;padding:14px;margin:0 0 12px;box-shadow:0 0 0 1.5px #F6D9D5}.txe-rhh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:10px}.txe-rhh b{font-size:.9rem;color:#3a1414}.txe-rhh small{font-size:.64rem;color:#8a5a5a}'
 +'.txe-rl{display:flex;flex-direction:column;gap:8px}.txe-rl>div{display:grid;grid-template-columns:1fr 70px 34px;gap:8px;align-items:center}.txe-rl .t{display:flex;gap:6px;align-items:center;font-size:.68rem;color:#5a3a3a;line-height:1.35;min-width:0}.txe-rl .t i{flex:none;width:18px;height:18px;border-radius:50%;background:#FFF1F0;color:#E31414;font-style:normal;font-size:.6rem;font-weight:800;display:grid;place-items:center}.txe-rl .b{height:7px;border-radius:9px;background:#FBEDEC;overflow:hidden}.txe-rl .b u{display:block;height:100%;background:#FF7A7A;border-radius:9px;text-decoration:none}.txe-rl em{font-style:normal;font-size:.64rem;font-weight:800;color:#B07C80;text-align:right}.txe-rl>div.lo .t i{background:#E31414;color:#fff}.txe-rl>div.lo .b u{background:#E31414}.txe-rl>div.lo em{color:#E31414}'
 +'.txe-rw{margin:12px 0 0;font-size:.72rem;color:#5a3a3a;background:#FFF7F6;border-radius:12px;padding:8px 10px;line-height:1.5}.txe-rw b{color:#E31414;margin-right:6px}'
 +'.txe-sp{margin-top:12px}.txe-sp small{display:block;font-size:.62rem;color:#8a5a5a;margin-bottom:6px}.txe-sp div{display:flex;align-items:flex-end;gap:4px;height:52px}.txe-sp i{flex:1;border-radius:6px 6px 3px 3px;background:#FFC9C4;position:relative}.txe-sp i.f{background:#E31414}.txe-sp i b{position:absolute;top:-14px;left:50%;transform:translateX(-50%);font-size:.56rem;color:#B07C80}'
 +'.txe-rg{flex:none;display:block}.ew-yrs button .txe-rg{margin:0 auto 2px}.txe-dr{font-style:normal;background:#FFF1F0!important;color:#E31414!important;font-weight:800!important;border-radius:999px;padding:2px 8px!important;box-shadow:inset 0 0 0 1px #FF7A7A}'
 +'.txe-yrw{margin:-6px 6px 4px;padding:12px 12px 10px;background:#fff;border-radius:0 0 18px 18px;box-shadow:0 0 0 1px #F6D9D5}.txe-yrw>small{display:block;font-size:.62rem;font-weight:800;color:#B07C80;margin-bottom:6px}.txe-yr{display:flex;gap:6px;flex-wrap:wrap}.txe-yr>span{display:flex;align-items:center;gap:5px;background:#FFF7F6;border-radius:999px;padding:3px 9px 3px 3px;box-shadow:inset 0 0 0 1px #F6D9D5}.txe-yr b{font-size:.7rem;color:#E31414}.txe-yr small{font-size:.6rem;color:#8a5a5a;font-weight:700}';

/* ---------- v984 หน้าเขียนตอบแบบสมุดคำตอบข้อเขียน (กระดาษเขียนคงเดิม) ---------- */
function esDig(t){return String(t).split('').map(function(c){return c===':'?'<b>:</b>':'<i>'+c+'</i>'}).join('')}
function esTag(k){var P=esPI(k);if(esX().eBlind===k)return {set:'สุ่มแบบวันสอบ',no:'?'};if(!P)return {set:'โจทย์ฝึกเพิ่มเติม',no:String(+k+1)};return {set:P.mock?'สนามจำลอง ชุด '+P.y:P.blue?'ชุดฝึกเสริม ชุด '+P.y:'TCAS'+String(P.y).slice(2),no:String(P.no)}}
function esCoverHTML(k){var u=null;try{u=G('me')()}catch(e){}var nm=(u&&(u.nick||((u.fname||'')+' '+(u.lname||'')).trim()))||'ผู้เข้าสอบ',seat='000000';try{seat=String(seatNo())}catch(e){}var T=esTag(k),d=new Date(),dd=('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+String(d.getFullYear()+543).slice(2);
 return '<section class="txb-cv"><span class="txb-st s1"></span><span class="txb-st s2"></span><div class="txb-ch"><div><small>MYCROSOC ANSWER BOOKLET</small><b>สมุดคำตอบข้อเขียน</b><span>วิชาเฉพาะทางสังคมสงเคราะห์ ตอนที่ 2</span></div><div class="txb-no"><small>ข้อที่</small><b>'+esc(T.no)+'</b></div></div>'
  +'<div class="txb-cf"><div class="w"><small>ชื่อผู้เข้าสอบ</small><b>'+esc(nm)+'</b></div><div><small>เลขที่นั่งสอบ</small><span class="txb-dg">'+seat.split('').map(function(c){return '<i>'+esc(c)+'</i>'}).join('')+'</span></div></div>'
  +'<div class="txb-cf"><div><small>ชุดข้อสอบ</small><b>'+esc(T.set)+'</b></div><div><small>วันที่สอบ</small><b class="m">'+dd+'</b></div><div><small>ลายมือชื่อ</small><b class="sg">'+esc(nm)+'</b></div></div>'
  +'<p class="txb-rule"><b>คำชี้แจง</b>เขียนตอบเป็นความเรียง 3 ย่อหน้า ราวหนึ่งหน้าครึ่ง ห้ามใช้คำว่าข้าพเจ้า และเรียกบุคคลในโจทย์ว่าผู้รับบริการหรือผู้ป่วย</p></section>'}
function esBooklet(one,k){if(one.classList.contains('txb'))return;one.classList.add('txb');
 var bk=one.querySelector('.back');var cv=document.createElement('div');cv.innerHTML=esCoverHTML(k);var cvEl=cv.firstChild;
 var sw=one.querySelector('.mk-sw');var anchor=sw||bk;if(anchor&&anchor.parentNode===one)one.insertBefore(cvEl,anchor.nextSibling);else one.insertBefore(cvEl,one.firstChild);
 var eb=one.querySelector('.eyebrow'),q=eb&&eb.parentElement;if(q&&q!==one){q.classList.add('txb-q');var T=esTag(k);q.insertAdjacentHTML('afterbegin','<div class="txb-qh"><span>คำถาม</span><b>ข้อ '+esc(T.no)+'</b></div>');q.insertAdjacentHTML('beforeend','<p class="txb-qn">อ่านโจทย์ให้ครบทุกประเด็น ขีดเส้นใต้สิ่งที่ถาม แล้วตอบให้ตรงทุกข้อ</p>')}
 var lb=one.querySelector('label.muted');if(lb){lb.classList.add('txb-lb');lb.innerHTML='<span>กระดาษคำตอบ</span>'+lb.innerHTML}
 var tools=one.querySelector('.txe-tools'),rub=one.querySelector('.panel.rub');if(tools&&rub){rub.classList.add('txb-rb');var act=tools.querySelector('.txe-act');tools.insertBefore(rub,act||null);var h=rub.querySelector('h3');if(h)h.innerHTML='ตารางตรวจให้คะแนนตัวเอง<small>ติ๊กเกณฑ์ที่ทำได้ครบ</small>';
  rub.querySelectorAll('label').forEach(function(l,i){if(!l.querySelector('.txb-rn'))l.insertAdjacentHTML('afterbegin','<em class="txb-rn">'+(i+1)+'</em>')});
  var n=esRub(k).filter(Boolean).length,N=esNR();if(!rub.querySelector('.txb-rt'))rub.insertAdjacentHTML('beforeend','<div class="txb-rt"><span>รวม</span><b>'+n+'</b><small>/ '+N+' เกณฑ์</small></div>')}}
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.matches||!t.matches('.txb-rb input[data-rub]'))return;setTimeout(function(){var k=t.dataset.rub,b=document.querySelector('.txb-rt b');if(b)b.textContent=esRub(k).filter(Boolean).length},40)},true);
var CSS12='.essay-one.txb{gap:14px}'
 +'.txb-cv{position:relative;background:#fff;border-radius:22px 22px 18px 18px;padding:18px 16px 14px 26px;box-shadow:0 0 0 1.5px #F6D9D5,0 14px 28px -22px rgba(179,18,46,.55);overflow:hidden}'
 +'.txb-cv::before{content:"";position:absolute;left:0;top:0;bottom:0;width:12px;background:linear-gradient(180deg,#FF7A7A,#E31414)}.txb-cv::after{content:"";position:absolute;left:12px;top:0;bottom:0;width:3px;background:repeating-linear-gradient(180deg,#F6D9D5 0 6px,transparent 6px 12px)}'
 +'.txb-st{position:absolute;left:3px;width:6px;height:22px;border-radius:2px;background:#fff;box-shadow:inset 0 0 0 1px #E9C4C0}.txb-st.s1{top:26%}.txb-st.s2{top:66%}'
 +'.txb-ch{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding-bottom:12px;border-bottom:2px solid #E31414}.txb-ch small{display:block;font-family:var(--f-mono,monospace);font-size:.58rem;letter-spacing:.16em;font-weight:800;color:#F24A4A}.txb-ch b{display:block;font-size:1.2rem;color:#3a1414;margin:2px 0}.txb-ch span{display:block;font-size:.68rem;color:#8a5a5a}'
 +'.txb-no{flex:none;width:62px;border-radius:14px;box-shadow:inset 0 0 0 2px #E31414;text-align:center;padding:6px 0}.txb-no small{letter-spacing:0;font-family:inherit;font-size:.6rem}.txb-no b{font-size:1.6rem;color:#E31414;margin:0;line-height:1.1}'
 +'.txb-cf{display:flex;gap:10px;margin-top:10px}.txb-cf>div{flex:1;min-width:0;border-bottom:1.5px dotted #E9B9B4;padding-bottom:5px}.txb-cf>div.w{flex:1.4}.txb-cf small{display:block;font-size:.58rem;font-weight:800;color:#B07C80}.txb-cf b{display:block;font-size:.84rem;color:#3a1414;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.txb-cf b.m{font-family:var(--f-mono,monospace);letter-spacing:.06em}.txb-cf b.sg{font-style:normal;color:#E31414;transform:rotate(-4deg);transform-origin:left;font-weight:700}'
 +'.txb-dg{display:flex;gap:3px;margin-top:2px}.txb-dg i{width:17px;height:21px;border-radius:5px;box-shadow:inset 0 0 0 1.5px #E9C4C0;display:grid;place-items:center;font-style:normal;font-family:var(--f-mono,monospace);font-size:.74rem;font-weight:800;color:#E31414}'
 +'.txb-rule{margin:12px 0 0;font-size:.68rem;line-height:1.6;color:#5a3a3a;background:#FFF7F6;border-radius:12px;padding:8px 10px}.txb-rule b{display:inline-block;color:#fff;background:#E31414;border-radius:6px;padding:0 7px;margin-right:6px;font-size:.62rem}'
 +'.essay-one .txb-q{position:relative;background:#fff;border-radius:18px;padding:14px 14px 12px 30px;box-shadow:0 0 0 1.5px #F6D9D5}'
 +'.essay-one .txb-q::before{content:"";position:absolute;left:20px;top:0;bottom:0;width:1.5px;background:#FF9A94}'
 +'.txb-qh{display:flex;align-items:center;gap:8px;margin-bottom:6px}.txb-qh span{font-size:.62rem;font-weight:800;color:#fff;background:#E31414;border-radius:6px;padding:2px 8px}.txb-qh b{font-size:.9rem;color:#E31414}'
 +'.essay-one .txb-q .eyebrow{display:block;font-family:var(--f-mono,monospace);font-size:.62rem;letter-spacing:.06em;color:#B07C80;margin-bottom:4px}.essay-one .txb-q h1.eq{font-size:1.02rem;line-height:32px;margin:0;color:#3a1414;background-image:repeating-linear-gradient(180deg,transparent 0 31px,#FBEAE8 31px 32px)}'
 +'.txb-qn{margin:8px 0 0;font-size:.66rem;color:#B07C80;border-top:1.5px dashed #F6D9D5;padding-top:7px}'
 +'.essay-one label.txb-lb{display:flex;flex-direction:column;gap:2px;font-size:.72rem!important;color:#8a5a5a}.txb-lb span{font-size:.62rem;font-weight:800;letter-spacing:.08em;color:#E31414}'
 +'.txb .txe-tm.idle,.txb .txe-tm.done{border-radius:18px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5;background-image:linear-gradient(90deg,#FFF1F0 0 6px,transparent 6px)}'
 +'.txb .txe-clk{display:flex;align-items:center;gap:3px;min-width:0;font-size:1.25rem}.txb .txe-clk i{width:28px;height:36px;border-radius:8px;background:#fff;color:#E31414;display:grid;place-items:center;font-style:normal;box-shadow:inset 0 -3px 0 #FFD9D6}.txb .txe-clk b{color:#fff;font-size:1.1rem;padding:0 1px}'
 +'.txb .txe-tools.txb-back{position:relative;gap:0;background:#fff;border-radius:22px;padding:22px 14px 14px;box-shadow:0 0 0 1.5px #F6D9D5,0 14px 28px -24px rgba(179,18,46,.5);margin-top:4px}'
 +'.txb .txb-back::before{content:"";position:absolute;left:14px;right:14px;top:9px;height:2px;background:repeating-linear-gradient(90deg,#F6D9D5 0 7px,transparent 7px 13px)}'
 +'.txb-bh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:6px 2px 10px;border-bottom:2px solid #E31414;margin-bottom:4px}.txb-bh b{font-size:.92rem;color:#3a1414}.txb-bh small{font-size:.62rem;color:#8a5a5a}'
 +'.txb .txb-back>.txe-len,.txb .txb-back>.txe-bad,.txb .txb-back>.txe-kw,.txb .txb-back>.txe-inkn,.txb .txb-back>.txb-rb{border-radius:0;box-shadow:none;background:transparent;padding:14px 2px;border-bottom:1.5px dashed #F6D9D5}'
 +'.txb .txb-back>.txe-bad:not(.ok){background:transparent}.txb .txb-back>.txe-bad:not(.ok) b{font-family:inherit}.txb .txe-bad:not(.ok) .txe-ic{background:#E31414;color:#fff}.txb .txe-bad p em{background:none;color:#E31414;padding:0 2px;text-decoration:underline wavy #E31414;text-underline-offset:3px}'
 +'.txb .txe-pc span{border-radius:4px 12px 12px 4px;box-shadow:inset 3px 0 0 #FF9A94,inset 0 0 0 1px #F6D9D5}.txb .txe-pc span.ok{box-shadow:inset 3px 0 0 #E31414,inset 0 0 0 1.5px #FF7A7A}.txb .txe-pc span.empty{box-shadow:none}'
 +'.txb .txe-lb{background:repeating-linear-gradient(90deg,#FBEDEC 0 calc(10% - 2px),#fff calc(10% - 2px) 10%)}'
 +'.txb-rb h3{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:.86rem!important;color:#3a1414;margin:0 0 8px!important}.txb-rb h3 small{font-size:.62rem;font-weight:600;color:#8a5a5a}'
 +'.txb .txb-rb label{display:grid!important;grid-template-columns:24px 1fr 26px;align-items:center;gap:8px;padding:8px 0!important;border-top:1px solid #F6E2DF;margin:0!important}.txb .txb-rb label span{font-size:.74rem;color:#3a1414;line-height:1.45}'
 +'.txb-rn{font-style:normal;width:22px;height:22px;border-radius:6px;background:#FFF1F0;color:#E31414;font-size:.66rem;font-weight:800;display:grid;place-items:center}'
 +'.txb .txb-rb input[type="checkbox"]{order:3;appearance:none;-webkit-appearance:none;width:24px;height:24px;margin:0;border-radius:7px;box-shadow:inset 0 0 0 2px #E9B9B4;background:#fff;cursor:pointer;display:grid;place-items:center}.txb .txb-rb input[type="checkbox"]:checked{box-shadow:none;background:#E31414 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M5 12.5l4.5 4.5L19 7.5%27 fill=%27none%27 stroke=%27white%27 stroke-width=%273.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/16px no-repeat}'
 +'.txb .txb-rb label span{order:2}.txb .txb-rb label .txb-rn{order:1}'
 +'.txb-rt{display:flex;align-items:baseline;justify-content:flex-end;gap:6px;padding-top:10px;border-top:2px solid #E31414;margin-top:2px}.txb-rt span{font-size:.7rem;font-weight:800;color:#8a5a5a}.txb-rt b{font-size:1.4rem;color:#E31414}.txb-rt small{font-size:.7rem;color:#8a5a5a}'
 +'.txb .txb-back>.txe-act{padding:14px 0 4px}'
 +'.txb .txb-back>.txe-fb{margin-top:10px;border-radius:16px;box-shadow:inset 0 0 0 2px #FF9A94;background:#FFF7F6;position:relative;padding-top:16px}.txb .txb-back>.txe-fb::before{content:"สำหรับผู้ตรวจ";position:absolute;top:-9px;left:12px;font-size:.6rem;font-weight:800;color:#fff;background:#E31414;border-radius:6px;padding:2px 8px}.txb .txe-fb textarea{background-color:#fff;background-image:repeating-linear-gradient(180deg,transparent 0 33px,#F6E2DF 33px 34px);background-attachment:local;background-position:0 4px;line-height:34px;padding:4px 12px 0;height:110px}';

/* ---------- v986 หน้ารวมข้อเขียนแบบปกสมุดคำตอบ ---------- */
function esCoverList(){var keys=esAllKeys(),N=esNR(),wrote=0,chk=0,ink=0,draft=0;keys.forEach(function(k){var s=esSt(k);if(s.len||s.ink)wrote++;if(s.r===N)chk++;ink+=s.ink||0;if((s.len||s.ink)&&s.r<N)draft++});
 var u=null;try{u=G('me')()}catch(e){}var nm=(u&&(u.nick||((u.fname||'')+' '+(u.lname||'')).trim()))||'ผู้เข้าสอบ',seat='000000';try{seat=String(seatNo())}catch(e){}
 var T=keys.length,pct=T?Math.round(wrote/T*100):0,R=30,C=2*Math.PI*R,pages=Math.min(12,Math.max(1,Math.ceil(T/4))),fill=Math.round(wrote/Math.max(1,T)*pages);
 return '<section class="txc-cv"><span class="txc-sp"></span><span class="txb-st s1"></span><span class="txb-st s2"></span><span class="txb-st s3"></span>'
  +'<div class="txc-top"><div><small>MYCROSOC ANSWER BOOKLET</small><b>สมุดข้อเขียน</b><span>วิชาเฉพาะทางสังคมสงเคราะห์ ตอนที่ 2</span></div><div class="txc-sl"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="'+R+'" fill="none" stroke="#FFE3E1" stroke-width="6"/>'+(pct?'<circle cx="36" cy="36" r="'+R+'" fill="none" stroke="#E31414" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+(C*pct/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 36 36)"/>':'')+'</svg><b>'+pct+'%</b><small>เขียนแล้ว</small></div></div>'
  +'<div class="txc-lb"><div class="txc-lr"><div class="w"><small>ชื่อเจ้าของสมุด</small><b>'+esc(nm)+'</b></div><div><small>เลขที่นั่งสอบ</small><span class="txb-dg">'+seat.split('').map(function(c){return '<i>'+esc(c)+'</i>'}).join('')+'</span></div></div>'
  +'<table class="txc-tb"><thead><tr><th>เขียนแล้ว</th><th>ตรวจครบ '+N+' เกณฑ์</th><th>ร่างค้าง</th><th>หน้าเขียนมือ</th></tr></thead><tbody><tr><td><b>'+wrote+'</b><small>/'+T+'</small></td><td><b>'+chk+'</b></td><td><b>'+draft+'</b></td><td><b>'+ink+'</b></td></tr></tbody></table>'
  +'<div class="txc-pg"><small>หน้าที่ใช้ไปแล้ว</small><span>'+Array.apply(null,Array(pages)).map(function(_,i){return '<i class="'+(i<fill?'on':'')+'"></i>'}).join('')+'</span></div></div>'
  +'<div class="txc-md"><span>'+ES_IC.key.replace('<svg','<svg aria-hidden="true"')+'พิมพ์</span><span>'+ES_IC.pen+'เขียนด้วยปากกา</span><span>'+ES_IC.clock+'จับเวลาแบบสนามจริง</span><span><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>บันทึกอัตโนมัติ</span></div>'
  +'<p class="txc-ft">เขียนเองให้จบก่อน ตรวจด้วยเกณฑ์ '+N+' ข้อ แล้วค่อยเปิดแนวตอบเทียบ</p></section>'}
var CSS13='.ew.txc .ew-hero{display:none}'
 +'.txc-cv{position:relative;margin:6px 0 14px;border-radius:10px 24px 24px 10px;padding:20px 16px 16px 34px;background:linear-gradient(160deg,#FF7A7A,#F24A4A 55%,#E31414);box-shadow:0 18px 34px -22px rgba(179,18,46,.75),inset 0 1px 0 rgba(255,255,255,.35);color:#fff;overflow:hidden}'
 +'.txc-cv::after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;border:28px solid rgba(255,255,255,.08)}'
 +'.txc-sp{position:absolute;left:0;top:0;bottom:0;width:18px;background:linear-gradient(90deg,#C8102E,#E31414);box-shadow:inset -2px 0 0 rgba(255,255,255,.25)}'
 +'.txc-cv .txb-st{left:6px;background:#FFF1F0;box-shadow:0 1px 0 rgba(120,10,20,.3)}.txc-cv .txb-st.s1{top:18%}.txc-cv .txb-st.s2{top:48%}.txc-cv .txb-st.s3{top:78%}'
 +'.txc-top{position:relative;z-index:1;display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.txc-top small{display:block;font-family:var(--f-mono,monospace);font-size:.58rem;letter-spacing:.18em;font-weight:800;color:#FFE3E1}.txc-top b{display:block;font-size:1.7rem;line-height:1.25;margin:4px 0 2px}.txc-top span{display:block;font-size:.72rem;color:#FFE3E1}'
 +'.txc-sl{position:relative;flex:none;width:76px;height:76px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 6px 14px -8px rgba(120,10,20,.6);transform:rotate(-6deg)}.txc-sl svg{position:absolute;inset:2px;width:72px;height:72px}.txc-sl b{position:relative;font-size:1rem;color:#E31414;margin:0;line-height:1}.txc-sl small{position:absolute;bottom:15px;font-family:inherit;letter-spacing:0;font-size:.5rem;color:#B07C80}'
 +'.txc-lb{position:relative;z-index:1;margin-top:16px;background:#fff;border-radius:16px;padding:12px 12px 10px;color:#3a1414;box-shadow:0 8px 18px -14px rgba(120,10,20,.6)}'
 +'.txc-lb::before{content:"";position:absolute;left:12px;right:12px;top:-5px;height:10px;background:radial-gradient(circle,#fff 3px,transparent 3.5px) 0 0/14px 10px repeat-x}'
 +'.txc-lr{display:flex;gap:10px;padding-bottom:8px;border-bottom:2px solid #E31414}.txc-lr>div{min-width:0}.txc-lr>div.w{flex:1}.txc-lr small{display:block;font-size:.58rem;font-weight:800;color:#B07C80}.txc-lr b{display:block;font-size:.92rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-bottom:1.5px dotted #E9B9B4;padding-bottom:3px}'
 +'.txc-tb{width:100%;border-collapse:collapse;margin-top:8px;table-layout:fixed}.txc-tb th{font-size:.56rem;font-weight:800;color:#B07C80;text-align:center;padding:4px 2px;border:1px solid #F6D9D5;background:#FFF7F6;line-height:1.3}.txc-tb td{text-align:center;padding:8px 2px 6px;border:1px solid #F6D9D5}.txc-tb td b{font-size:1.3rem;color:#E31414}.txc-tb td small{font-size:.7rem;color:#B07C80}'
 +'.txc-pg{display:flex;align-items:center;gap:8px;margin-top:9px}.txc-pg small{flex:none;font-size:.58rem;font-weight:800;color:#B07C80}.txc-pg span{flex:1;display:flex;gap:3px}.txc-pg i{flex:1;height:14px;border-radius:2px 4px 4px 2px;background:#FFF1F0;box-shadow:inset 0 0 0 1px #F6D9D5}.txc-pg i.on{background:repeating-linear-gradient(180deg,#FF9A94 0 1.5px,#FFE3E1 1.5px 4px);box-shadow:inset 0 0 0 1px #FF7A7A}'
 +'.txc-md{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.txc-md span{display:inline-flex;align-items:center;gap:5px;font-size:.64rem;font-weight:800;background:rgba(255,255,255,.18);border-radius:999px;padding:5px 10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3)}.txc-md svg{width:13px;height:13px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
 +'.txc-ft{position:relative;z-index:1;margin:12px 0 0;font-size:.66rem;color:#FFE3E1;border-top:1.5px dashed rgba(255,255,255,.35);padding-top:9px}'
 +'.ew.txc .txe-top{margin-top:0}'
 +'.ew.txc .txe-rd{position:relative;overflow:hidden;border-radius:6px 6px 18px 18px;padding:24px 14px 14px;background:#fff;color:#3a1414;box-shadow:0 0 0 1.5px #F6D9D5,0 4px 0 #F6D9D5}'
 +'.ew.txc .txe-rd::before{content:"";position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(160deg,#FF7A7A,#E31414);clip-path:polygon(0 0,100% 0,100% 30%,50% 100%,0 30%)}'
 +'.ew.txc .txe-rd .txe-ic{position:relative;z-index:1;width:42px;height:42px;border-radius:50%;background:linear-gradient(160deg,#FF7A7A,#E31414);color:#fff;box-shadow:0 0 0 4px #FFE3E1;margin-top:-6px}.ew.txc .txe-rd small{color:#8a5a5a}.ew.txc .txe-rd>i{color:#fff;background:linear-gradient(160deg,#FF7A7A,#E31414);border-radius:999px;padding:7px 11px;box-shadow:0 3px 0 #B3122E}'
 +'.ew.txc .txe-rd b::after{content:"ซองข้อสอบปิดผนึก";display:block;font-family:var(--f-mono,monospace);font-size:.55rem;letter-spacing:.14em;color:#F24A4A;margin-top:1px}'
 +'.ew.txc .txe-rs{position:relative;border-radius:18px;padding-left:16px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5}.ew.txc .txe-rs::after{content:"";position:absolute;right:58px;top:-2px;width:14px;height:30px;background:#E31414;clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)}'
 +'.ew.txc .txe-rh{border-radius:20px;padding:16px 14px;background:#fff;box-shadow:0 0 0 1.5px #F6D9D5}.ew.txc .txe-rhh{padding-bottom:10px;border-bottom:2px solid #E31414;margin-bottom:6px}'
 +'.ew.txc .txe-rl{gap:0}.ew.txc .txe-rl>div{padding:9px 0;border-bottom:1px solid #F6E2DF}.ew.txc .txe-rl .t i{border-radius:6px;width:22px;height:22px}'
 +'.ew.txc .txe-rhh b::before{content:"แบบบันทึกผลการตรวจ";display:block;font-family:var(--f-mono,monospace);font-size:.55rem;letter-spacing:.12em;color:#F24A4A;font-weight:800}';

var CSS14='.txe-top{container-type:inline-size}.txe-env{font:inherit;font-size:3.05cqw;aspect-ratio:1.414/1;overflow:hidden;display:flex!important;flex-direction:column;justify-content:center;box-sizing:border-box;position:relative;display:block;width:100%;text-align:left;border:0;margin:0.25em 0 0.375em;cursor:pointer;color:#2a1a1a;padding:0.9em 0.9em 0.7em;border-radius:0.375em;background:linear-gradient(160deg,#F2C67E,#E6B064);box-shadow:0 0 0 1px #CF9A4E,0 0.75em 1.375em -1em rgba(110,60,15,.7);-webkit-tap-highlight-color:transparent}'
 +'.txe-env::before{content:"";position:absolute;left:0;right:0;top:0;height:0.75em;border-radius:0.375em 0.375em 0 0;background:linear-gradient(180deg,rgba(110,60,15,.18),transparent)}'
 +'.env-lb{display:block;background:#fff;padding:0.55em 0.75em 0.5em;box-shadow:0 1px 0 rgba(0,0,0,.08),0 0.25em 0.625em -0.375em rgba(120,40,20,.35);color:#1f1414}'
 +'.env-h1{display:block;font-size:.92em;font-weight:800;letter-spacing:.01em}.env-h1 u{text-decoration-thickness:1.5px;text-underline-offset:0.188em}'
 +'.env-hr{display:flex;justify-content:space-between;gap:0.5em;align-items:flex-start;margin:0.2em 0 0.1em}'
 +'.env-org{display:flex;gap:0.438em;align-items:center;min-width:0}.env-org>i{flex:none;width:1.75em;height:1.75em;border-radius:0.5em;background:linear-gradient(160deg,#FF7A7A,#E31414);color:#fff;font-style:normal;font-size:.62em;font-weight:800;display:grid;place-items:center}.env-org b{display:block;font-size:.6em}.env-org small{display:block;font-size:.5em;color:#5a4a4a;line-height:1.35}'
 +'.env-no{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:0.188em}.env-no .env-f small{font-size:.8em;font-weight:700;color:#1f1414}.env-no .env-f em{min-width:3.625em;font-size:.92em;text-align:center}'
 +'.env-bc{display:flex;gap:1px;height:1.25em}.env-bc i{display:block;height:100%;background:#C8102E}.env-bn{font-family:var(--f-mono,monospace);font-size:.4em;letter-spacing:.06em;color:#3a2a2a}'
 +'.env-rw{display:flex;gap:0.375em;align-items:baseline;margin-top:0}'
 +'.env-f{display:flex;align-items:baseline;gap:0.188em;flex:1;min-width:0}.env-f.s{flex:0 0 auto}.env-f.t{flex:0 0 auto}.env-f small{flex:none;font-size:.6em;color:#2a1a1a;white-space:nowrap}.env-f em{flex:1;min-width:1.875em;font-style:normal;font-weight:800;font-size:.72em;color:#1f1414;padding:0.5em 0.25em 0.14em;border-bottom:1.5px dotted #6a5050;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.15}.env-f.s em{flex:none;min-width:2.75em;text-align:center}.env-f.t em{flex:none}'
 +'.env-u{font-size:.6em;color:#2a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0.5em 0 0.2em;line-height:1.15}'
 +'.env-nt{display:block;margin-top:0.45em;border:1.5px solid #1f1414;padding:0.375em 0.5em;font-size:.58em;line-height:1.55;text-align:center;color:#1f1414}.env-nt b{text-decoration:underline;text-underline-offset:2px}'
 +'.env-ft{display:flex;align-items:center;justify-content:space-between;gap:0.625em;margin-top:0.55em}.env-tp{font-size:.56em;font-weight:800;letter-spacing:.06em;color:#fff;background:#E31414;padding:0.25em 0.625em;transform:rotate(-2deg);box-shadow:0 2px 0.25em -2px rgba(120,10,20,.5)}'
 +'.env-go{flex:none;font-size:.76em;font-weight:800;color:#fff;background:linear-gradient(160deg,#FF7A7A,#E31414);border-radius:62.438em;padding:0.562em 0.875em;box-shadow:0 0.188em 0 #B3122E}'
 +'.txe-env:active{transform:translateY(1px)}';

/* ---------- v993 ชุดการ์ดสิทธิและกฎหมาย 100 ใบ ---------- */
var RT_CARDS=[["หลักการพื้นฐานสิทธิมนุษยชน", "สิทธิมนุษยชน", "Human Rights", "สิทธิที่ทุกคนมีเพราะเป็นมนุษย์ ไม่ขึ้นกับเชื้อชาติ ศาสนา เพศ หรือฐานะ"], ["หลักการพื้นฐานสิทธิมนุษยชน", "ศักดิ์ศรีความเป็นมนุษย์", "Human Dignity", "คุณค่าที่มนุษย์ทุกคนมีเท่ากัน เป็นฐานของสิทธิทุกประเภท และรัฐธรรมนูญไทยรับรองไว้"], ["หลักการพื้นฐานสิทธิมนุษยชน", "สิทธิที่ติดตัวมาโดยกำเนิด", "Inherent Rights", "สิทธิมนุษยชนมีมาพร้อมการเกิด รัฐไม่ได้เป็นผู้มอบให้ รัฐมีหน้าที่รับรองและคุ้มครอง"], ["หลักการพื้นฐานสิทธิมนุษยชน", "สิทธิตามธรรมชาติ", "Natural Rights", "แนวคิดว่ามนุษย์มีสิทธิบางอย่างก่อนมีรัฐ จอห์น ล็อก เสนอว่าได้แก่ชีวิต เสรีภาพ และทรัพย์สิน"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักความเป็นสากล", "Universality", "สิทธิมนุษยชนเป็นของทุกคน ทุกที่ ทุกเวลา ไม่ว่าอยู่ประเทศใดหรือวัฒนธรรมใด"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักไม่อาจถ่ายโอนได้", "Inalienability", "สิทธิมนุษยชนขายหรือยกให้ใครไม่ได้ และไม่มีใครพรากไปได้ เว้นแต่ถูกจำกัดตามกฎหมายอย่างเป็นธรรม"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักแบ่งแยกไม่ได้", "Indivisibility", "สิทธิทุกประเภทสำคัญเท่ากัน จะเลือกคุ้มครองบางสิทธิแล้วละเลยสิทธิอื่นไม่ได้"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักพึ่งพาอาศัยกัน", "Interdependence", "การได้ใช้สิทธิหนึ่งต้องอาศัยสิทธิอื่นด้วย เช่น สิทธิในการทำงานต้องอาศัยสิทธิในการศึกษา"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักสัมพันธ์เกี่ยวเนื่องกัน", "Interrelatedness", "เมื่อสิทธิหนึ่งถูกละเมิด สิทธิอื่นมักได้รับผลกระทบไปด้วย เช่น ไม่มีที่อยู่ ก็กระทบสุขภาพและการศึกษา"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักความเสมอภาค", "Equality", "ทุกคนเท่าเทียมกันในศักดิ์ศรีและสิทธิ และได้รับความคุ้มครองตามกฎหมายเท่ากัน"], ["หลักการพื้นฐานสิทธิมนุษยชน", "ความเสมอภาคเชิงรูปแบบ", "Formal Equality", "การปฏิบัติต่อทุกคนแบบเดียวกันทุกประการ โดยไม่ดูว่าแต่ละคนเริ่มต้นไม่เท่ากัน"], ["หลักการพื้นฐานสิทธิมนุษยชน", "ความเสมอภาคเชิงเนื้อหา", "Substantive Equality", "การปฏิบัติที่คำนึงถึงความต่างของแต่ละคน เพื่อให้ได้ผลลัพธ์ที่เท่าเทียมจริง เช่น ทำทางลาดให้ผู้ใช้รถเข็น"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักไม่เลือกปฏิบัติ", "Non-discrimination", "ห้ามกีดกันหรือปฏิบัติต่างกันอย่างไม่เป็นธรรมเพราะเพศ อายุ ความพิการ ศาสนา หรือสถานะทางสังคม"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักการมีส่วนร่วม", "Participation", "ทุกคนมีสิทธิร่วมตัดสินใจในเรื่องที่กระทบชีวิตตนเอง โดยเฉพาะกลุ่มที่มักถูกมองข้าม"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักความรับผิดชอบ", "Accountability", "รัฐและหน่วยงานต้องตอบคำถามและรับผิดได้ เมื่อไม่ทำตามหน้าที่หรือทำให้สิทธิถูกละเมิด"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักนิติธรรม", "Rule of Law", "ทุกคนรวมทั้งรัฐต้องอยู่ใต้กฎหมายที่เป็นธรรมเท่ากัน และกฎหมายต้องคุ้มครองสิทธิของประชาชน"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักการเสริมพลัง", "Empowerment", "ช่วยให้ผู้ทรงสิทธิรู้สิทธิของตนและมีความสามารถเรียกร้องสิทธินั้นได้ด้วยตนเอง"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลักความชอบด้วยกฎหมาย", "Legality", "การทำงานด้านสิทธิต้องอ้างอิงกฎหมายและมาตรฐานสิทธิมนุษยชนที่รับรองไว้"], ["หลักการพื้นฐานสิทธิมนุษยชน", "หลัก PANEL", "PANEL Principles", "หลักการทำงานแนวสิทธิ 5 ข้อ คือการมีส่วนร่วม ความรับผิดชอบ การไม่เลือกปฏิบัติและความเสมอภาค การเสริมพลัง และความชอบด้วยกฎหมาย"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "หน้าที่ของรัฐ 3 ประการ", "Respect, Protect, Fulfil", "เคารพ คือรัฐไม่ละเมิดเอง คุ้มครอง คือป้องกันไม่ให้ผู้อื่นละเมิด และทำให้เกิดผล คือจัดบริการให้ใช้สิทธิได้จริง"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "สิทธิเชิงลบ", "Negative Rights", "สิทธิที่รัฐต้องไม่เข้าไปแทรกแซง เช่น ห้ามจับกุมตามอำเภอใจ และห้ามปิดกั้นการแสดงความเห็น"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "สิทธิเชิงบวก", "Positive Rights", "สิทธิที่รัฐต้องลงมือจัดให้ เช่น จัดการศึกษา บริการสุขภาพ และสวัสดิการสังคม"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "หลักความได้สัดส่วน", "Proportionality", "ถ้าจำเป็นต้องจำกัดสิทธิ ต้องจำกัดเท่าที่จำเป็นและพอสมควรแก่เหตุ ไม่เกินกว่าเป้าหมาย"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "การจำกัดสิทธิโดยชอบ", "Permissible Limitation", "จำกัดสิทธิได้เมื่อมีกฎหมายรองรับ มีวัตถุประสงค์ชอบธรรม เช่น ความปลอดภัยสาธารณะ และต้องจำเป็นจริง"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "สิทธิที่ไม่อาจระงับได้", "Non-derogable Rights", "สิทธิที่ระงับไม่ได้แม้ในภาวะฉุกเฉิน เช่น สิทธิในชีวิต การห้ามทรมาน และการห้ามเอาคนลงเป็นทาส"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "การทำให้เกิดผลอย่างก้าวหน้า", "Progressive Realization", "สิทธิทางเศรษฐกิจและสังคมอาจทำให้ครบได้ทีละขั้นตามทรัพยากรของรัฐ แต่ต้องเดินหน้าอย่างต่อเนื่อง"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "หลักไม่ถอยหลัง", "Non-retrogression", "รัฐไม่ควรลดระดับการคุ้มครองสิทธิที่เคยให้ไว้แล้ว เว้นแต่มีเหตุผลหนักแน่นและจำเป็น"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "พันธกรณีขั้นต่ำ", "Minimum Core Obligations", "ระดับพื้นฐานที่รัฐต้องจัดให้ทันทีไม่ว่ามีทรัพยากรเท่าใด เช่น อาหารและการรักษาพยาบาลที่จำเป็น"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "สิทธิที่จะได้รับการเยียวยา", "Right to Remedy", "ผู้ถูกละเมิดสิทธิต้องมีช่องทางร้องเรียน ได้รับการชดใช้ และได้รับการฟื้นฟูอย่างเป็นธรรม"], ["หน้าที่ของรัฐและการจำกัดสิทธิ", "หลักห้ามส่งกลับ", "Non-refoulement", "ห้ามส่งบุคคลกลับไปยังที่ที่เขาอาจถูกทรมาน ถูกประหัตประหาร หรือได้รับอันตรายร้ายแรง"], ["ปฏิญญา อนุสัญญา และหลักสากล", "ปฏิญญาสากลว่าด้วยสิทธิมนุษยชน", "UDHR", "ปฏิญญาของสหประชาชาติ ประกาศเมื่อ 10 ธันวาคม 2491 มี 30 ข้อ เป็นต้นแบบของกฎหมายสิทธิมนุษยชนทั่วโลก"], ["ปฏิญญา อนุสัญญา และหลักสากล", "กติการะหว่างประเทศว่าด้วยสิทธิพลเมืองและสิทธิทางการเมือง", "ICCPR", "สนธิสัญญาคุ้มครองสิทธิในชีวิต เสรีภาพ และการมีส่วนร่วมทางการเมือง ไทยเข้าเป็นภาคีปี 2539"], ["ปฏิญญา อนุสัญญา และหลักสากล", "กติการะหว่างประเทศว่าด้วยสิทธิทางเศรษฐกิจ สังคม และวัฒนธรรม", "ICESCR", "สนธิสัญญาคุ้มครองสิทธิด้านการศึกษา สุขภาพ การทำงาน และมาตรฐานการครองชีพ ไทยเข้าเป็นภาคีปี 2542"], ["ปฏิญญา อนุสัญญา และหลักสากล", "อนุสัญญาว่าด้วยสิทธิเด็ก", "CRC", "ไทยให้สัตยาบันปี 2535 รับรองสิทธิเด็ก 4 ด้าน คือ มีชีวิตรอด ได้รับการปกป้อง ได้รับการพัฒนา และมีส่วนร่วม"], ["ปฏิญญา อนุสัญญา และหลักสากล", "หลักผลประโยชน์สูงสุดของเด็ก", "Best Interests of the Child", "หลักจากอนุสัญญาว่าด้วยสิทธิเด็ก การตัดสินใจทุกเรื่องที่เกี่ยวกับเด็กต้องยึดประโยชน์ของเด็กเป็นอันดับแรก"], ["ปฏิญญา อนุสัญญา และหลักสากล", "อนุสัญญาว่าด้วยการขจัดการเลือกปฏิบัติต่อสตรีในทุกรูปแบบ", "CEDAW", "อนุสัญญาคุ้มครองสิทธิสตรีในทุกด้าน ไทยเข้าเป็นภาคีปี 2528"], ["ปฏิญญา อนุสัญญา และหลักสากล", "อนุสัญญาว่าด้วยสิทธิคนพิการ", "CRPD", "อนุสัญญาที่มองความพิการเป็นเรื่องสิทธิ ไม่ใช่เรื่องการสงเคราะห์ ไทยให้สัตยาบันปี 2551"], ["ปฏิญญา อนุสัญญา และหลักสากล", "อนุสัญญาต่อต้านการทรมาน", "CAT", "อนุสัญญาห้ามการทรมานและการลงโทษที่โหดร้ายหรือย่ำยีศักดิ์ศรี ไทยเข้าเป็นภาคีปี 2550"], ["ปฏิญญา อนุสัญญา และหลักสากล", "อนุสัญญาว่าด้วยสถานภาพผู้ลี้ภัย", "Refugee Convention 1951", "อนุสัญญาปี ค.ศ. 1951 คุ้มครองผู้ลี้ภัย ไทยยังไม่ได้เข้าเป็นภาคี แต่ยังต้องเคารพหลักห้ามส่งกลับ"], ["ปฏิญญา อนุสัญญา และหลักสากล", "ปฏิญญาเวียนนา", "Vienna Declaration", "ปฏิญญาจากการประชุมสิทธิมนุษยชนโลกปี 2536 ยืนยันว่าสิทธิมนุษยชนเป็นสากล แบ่งแยกไม่ได้ และพึ่งพาอาศัยกัน"], ["ปฏิญญา อนุสัญญา และหลักสากล", "หลักการปารีส", "Paris Principles", "มาตรฐานสากลขององค์กรสิทธิมนุษยชนแห่งชาติอย่าง กสม. เช่น ต้องเป็นอิสระจากรัฐบาลและมีอำนาจหน้าที่ชัดเจน"], ["ปฏิญญา อนุสัญญา และหลักสากล", "ไม่ทิ้งใครไว้ข้างหลัง", "Leave No One Behind", "หลักของเป้าหมายการพัฒนาที่ยั่งยืน ปี 2558 ให้การพัฒนาไปถึงทุกคน โดยเฉพาะกลุ่มเปราะบางที่สุดก่อน"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "รัฐธรรมนูญแห่งราชอาณาจักรไทย พ.ศ. 2560", "Constitution 2017", "กฎหมายสูงสุดของประเทศ กฎหมายใดขัดหรือแย้งกับรัฐธรรมนูญจะใช้บังคับไม่ได้"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "สิทธิและเสรีภาพของปวงชนชาวไทย", "Rights and Liberties", "หมวด 3 ของรัฐธรรมนูญ 2560 รับรองสิทธิและเสรีภาพของประชาชน เช่น เสรีภาพในการแสดงความคิดเห็นและการนับถือศาสนา"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "หน้าที่ของปวงชนชาวไทย", "Duties of Thai People", "หมวด 4 ของรัฐธรรมนูญ 2560 เช่น ปฏิบัติตามกฎหมาย ไปเลือกตั้ง และเสียภาษีอากร"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "หน้าที่ของรัฐ", "Duties of the State", "หมวด 5 ของรัฐธรรมนูญ 2560 กำหนดสิ่งที่รัฐต้องทำให้ประชาชน เช่น จัดการศึกษาและบริการสาธารณสุข"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "แนวนโยบายแห่งรัฐ", "Directive Principles of State Policies", "หมวด 6 ของรัฐธรรมนูญ 2560 เป็นแนวทางที่รัฐควรดำเนินการ เช่น ลดความเหลื่อมล้ำและส่งเสริมสวัสดิการ"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "สิทธิชุมชน", "Community Rights", "สิทธิของชุมชนในการอนุรักษ์ ฟื้นฟู และจัดการทรัพยากรธรรมชาติและวัฒนธรรมท้องถิ่นร่วมกับรัฐ"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "คณะกรรมการสิทธิมนุษยชนแห่งชาติ", "NHRCT", "องค์กรอิสระตามรัฐธรรมนูญ เรียกย่อว่า กสม. ตรวจสอบการละเมิดสิทธิและเสนอแนะการแก้ไขต่อรัฐ"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "ผู้ตรวจการแผ่นดิน", "Ombudsman", "องค์กรอิสระตามรัฐธรรมนูญ รับเรื่องร้องเรียนเมื่อหน่วยงานรัฐปฏิบัติหน้าที่ไม่เป็นธรรมต่อประชาชน"], ["รัฐธรรมนูญและองค์กรคุ้มครองสิทธิ", "ศาลปกครอง", "Administrative Court", "ศาลที่พิจารณาคดีพิพาทระหว่างหน่วยงานรัฐหรือเจ้าหน้าที่รัฐกับประชาชน เช่น คำสั่งทางปกครองที่ไม่ชอบ"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.คุ้มครองเด็ก พ.ศ. 2546", "Child Protection Act", "เด็กคือผู้มีอายุต่ำกว่า 18 ปีบริบูรณ์ ไม่รวมผู้ที่บรรลุนิติภาวะด้วยการสมรส คุ้มครองเด็กจากการทารุณกรรมและการแสวงประโยชน์"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "หน้าที่แจ้งเหตุตามมาตรา 29", "Duty to Report", "ตาม พ.ร.บ.คุ้มครองเด็ก ผู้พบเห็นเด็กถูกทารุณกรรมต้องแจ้งเจ้าหน้าที่ และผู้แจ้งโดยสุจริตได้รับความคุ้มครอง"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ส่งเสริมการพัฒนาเด็กและเยาวชนแห่งชาติ พ.ศ. 2550", "Child and Youth Development Act", "ส่งเสริมให้เด็กและเยาวชนได้รับการพัฒนาและมีส่วนร่วม และตั้งสภาเด็กและเยาวชนในระดับต่าง ๆ"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ศาลเยาวชนและครอบครัว พ.ศ. 2553", "Juvenile and Family Court Act", "กำหนดวิธีพิจารณาคดีที่เด็กหรือเยาวชนกระทำผิด เน้นแก้ไขฟื้นฟูมากกว่าลงโทษ"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.การรับเด็กเป็นบุตรบุญธรรม พ.ศ. 2522", "Child Adoption Act", "กำหนดขั้นตอนการรับเด็กเป็นบุตรบุญธรรม โดยยึดสวัสดิภาพของเด็กเป็นหลัก"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ผู้สูงอายุ พ.ศ. 2546", "Older Persons Act", "ผู้สูงอายุคือผู้มีอายุเกิน 60 ปีบริบูรณ์และมีสัญชาติไทย กำหนดสิทธิได้รับการคุ้มครองและสวัสดิการ"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ พ.ศ. 2550", "Persons with Disabilities Act", "กำหนดสิทธิคนพิการด้านบริการสุขภาพ การศึกษา การทำงาน และสิ่งอำนวยความสะดวก"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ส่งเสริมการพัฒนาและคุ้มครองสถาบันครอบครัว พ.ศ. 2562", "Family Institution Act", "ใช้แทนกฎหมายคุ้มครองผู้ถูกกระทำด้วยความรุนแรงในครอบครัวฉบับเดิม เน้นป้องกันและคุ้มครองสมาชิกในครอบครัว"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ป้องกันและปราบปรามการค้ามนุษย์ พ.ศ. 2551", "Anti-Trafficking in Persons Act", "ห้ามแสวงประโยชน์จากบุคคล เช่น บังคับใช้แรงงานหรือบังคับค้าประเวณี และคุ้มครองผู้เสียหาย"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ความเท่าเทียมระหว่างเพศ พ.ศ. 2558", "Gender Equality Act", "ห้ามเลือกปฏิบัติโดยไม่เป็นธรรมระหว่างเพศ รวมถึงผู้ที่แสดงออกต่างจากเพศกำเนิด"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "สมรสเท่าเทียม", "Marriage Equality", "การแก้ประมวลกฎหมายแพ่งและพาณิชย์ให้บุคคลสองคนสมรสกันได้โดยไม่จำกัดเพศ มีผลบังคับใช้ 23 มกราคม 2568"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.การป้องกันและแก้ไขปัญหาการตั้งครรภ์ในวัยรุ่น พ.ศ. 2559", "Adolescent Pregnancy Act", "รับรองสิทธิวัยรุ่นในการได้รับข้อมูลและบริการอนามัยเจริญพันธุ์ และเรียนต่อได้ระหว่างตั้งครรภ์"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.สุขภาพจิต พ.ศ. 2551", "Mental Health Act", "คุ้มครองสิทธิผู้ป่วยจิตเวช และกำหนดขั้นตอนนำผู้มีภาวะอันตรายเข้ารับการบำบัด"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "ประมวลกฎหมายยาเสพติด พ.ศ. 2564", "Narcotics Code", "รวมกฎหมายยาเสพติดเป็นฉบับเดียว และมองผู้เสพเป็นผู้ป่วยที่ควรได้รับการบำบัดรักษา"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.คุ้มครองคนไร้ที่พึ่ง พ.ศ. 2557", "Destitute Persons Protection Act", "คุ้มครองผู้ไม่มีที่อยู่และไม่มีรายได้พอ ให้ได้รับที่พักและการฟื้นฟู"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ควบคุมการขอทาน พ.ศ. 2559", "Beggar Control Act", "ห้ามการขอทาน แยกคนขอทานออกจากผู้แสดงความสามารถ และส่งผู้ทำการขอทานเข้ารับการคุ้มครองและฟื้นฟู"], ["กฎหมายคุ้มครองกลุ่มเป้าหมาย", "พ.ร.บ.ป้องกันและปราบปรามการทรมานและการกระทำให้บุคคลสูญหาย พ.ศ. 2565", "Anti-Torture and Enforced Disappearance Act", "ห้ามเจ้าหน้าที่รัฐทรมาน ปฏิบัติอย่างโหดร้าย หรือทำให้บุคคลสูญหาย และกำหนดให้บันทึกการควบคุมตัว"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.หลักประกันสุขภาพแห่งชาติ พ.ศ. 2545", "National Health Security Act", "รับรองสิทธิคนไทยได้รับบริการสาธารณสุขที่จำเป็น เป็นที่มาของบัตรทอง"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.สุขภาพแห่งชาติ พ.ศ. 2550", "National Health Act", "มาตรา 12 ให้บุคคลทำหนังสือแสดงเจตนาไม่ประสงค์รับบริการสาธารณสุขที่เพียงเพื่อยืดการตายในวาระสุดท้ายของชีวิต"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.ประกันสังคม พ.ศ. 2533", "Social Security Act", "หลักประกันสำหรับผู้ทำงาน ผู้ประกันตน นายจ้าง และรัฐร่วมจ่ายเงินสมทบ"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541", "Labour Protection Act", "กำหนดมาตรฐานการจ้างงาน เช่น เวลาทำงาน วันหยุด ค่าจ้าง และห้ามจ้างเด็กอายุต่ำกว่า 15 ปี"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.การศึกษาแห่งชาติ พ.ศ. 2542", "National Education Act", "วางหลักให้ทุกคนมีสิทธิและโอกาสเสมอกันในการได้รับการศึกษาขั้นพื้นฐาน"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.ส่งเสริมการจัดสวัสดิการสังคม พ.ศ. 2546", "Social Welfare Promotion Act", "วางระบบสวัสดิการสังคม และให้รัฐ ท้องถิ่น และภาคประชาสังคมร่วมจัดสวัสดิการ"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.วิชาชีพสังคมสงเคราะห์ พ.ศ. 2556", "Social Work Profession Act", "ตั้งสภาวิชาชีพสังคมสงเคราะห์ และกำหนดใบอนุญาตประกอบวิชาชีพ"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562", "PDPA", "ต้องได้รับความยินยอมก่อนเก็บและใช้ข้อมูลส่วนบุคคล ข้อมูลสุขภาพเป็นข้อมูลอ่อนไหวที่ต้องดูแลเป็นพิเศษ"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "พ.ร.บ.กองทุนยุติธรรม พ.ศ. 2558", "Justice Fund Act", "ช่วยค่าทนาย ค่าประกันตัว และค่าใช้จ่ายในการต่อสู้คดีแก่ผู้ที่ขาดโอกาส"], ["กฎหมายสวัสดิการ สุขภาพ และวิชาชีพ", "ค่าตอบแทนผู้เสียหาย", "Victim Compensation", "ตาม พ.ร.บ.ค่าตอบแทนผู้เสียหายและค่าทดแทนและค่าใช้จ่ายแก่จำเลยในคดีอาญา พ.ศ. 2544 รัฐจ่ายเงินช่วยผู้เสียหายจากคดีอาญา"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "สภาพบุคคล", "Legal Personality", "ตามประมวลกฎหมายแพ่งและพาณิชย์ สภาพบุคคลเริ่มเมื่อคลอดแล้วอยู่รอดเป็นทารก และสิ้นสุดเมื่อตาย"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "นิติบุคคล", "Juristic Person", "บุคคลที่กฎหมายสมมติขึ้นให้มีสิทธิและหน้าที่ได้ เช่น บริษัท มูลนิธิ และสมาคม"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "นิติกรรม", "Juristic Act", "การกระทำโดยสมัครใจและชอบด้วยกฎหมาย มุ่งก่อ เปลี่ยนแปลง หรือระงับสิทธิ เช่น ทำสัญญาหรือทำพินัยกรรม"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "ผู้เยาว์", "Minor", "ผู้ที่ยังไม่บรรลุนิติภาวะ การทำนิติกรรมโดยทั่วไปต้องได้รับความยินยอมจากผู้แทนโดยชอบธรรม"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "บรรลุนิติภาวะ", "Sui Juris", "พ้นจากภาวะผู้เยาว์เมื่ออายุ 20 ปีบริบูรณ์ หรือเมื่อสมรสโดยชอบด้วยกฎหมาย"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "อำนาจปกครอง", "Parental Power", "อำนาจของบิดามารดาที่มีต่อบุตรผู้เยาว์ เช่น กำหนดที่อยู่ ดูแลอบรม และจัดการทรัพย์สินของบุตร"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "ผู้ปกครอง", "Guardian", "บุคคลที่ศาลตั้งให้ดูแลผู้เยาว์ เมื่อไม่มีบิดามารดาหรือบิดามารดาถูกถอนอำนาจปกครอง"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "ค่าอุปการะเลี้ยงดู", "Child Maintenance", "เงินที่บิดามารดาต้องจ่ายเพื่อเลี้ยงดูบุตรผู้เยาว์ ฟ้องเรียกร้องได้แม้บิดามารดาแยกทางกัน"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "คนไร้ความสามารถ", "Incompetent Person", "ผู้ที่ศาลสั่งเพราะวิกลจริต ทำนิติกรรมเองไม่ได้ ต้องมีผู้อนุบาล"], ["แนวคิดกฎหมายแพ่งและครอบครัว", "คนเสมือนไร้ความสามารถ", "Quasi-incompetent Person", "ผู้ที่ศาลสั่งเพราะจัดการงานของตนเองไม่ได้ เช่น ติดสุรายาเมาหรือใช้จ่ายสุรุ่ยสุร่าย บางนิติกรรมต้องได้รับความยินยอมจากผู้พิทักษ์"], ["แนวคิดในการปฏิบัติงาน", "แนวทางสิทธิเป็นฐาน", "Rights-based Approach", "การทำงานที่มองผู้รับบริการเป็นผู้ทรงสิทธิ ไม่ใช่ผู้รอรับความช่วยเหลือ และเน้นให้รัฐทำหน้าที่ของตน"], ["แนวคิดในการปฏิบัติงาน", "ผู้ทรงสิทธิ", "Rights Holders", "บุคคลหรือกลุ่มที่เป็นเจ้าของสิทธิ เช่น ผู้รับบริการ เด็ก ผู้สูงอายุ และคนพิการ"], ["แนวคิดในการปฏิบัติงาน", "ผู้มีหน้าที่", "Duty Bearers", "ฝ่ายที่ต้องทำให้สิทธิเกิดขึ้นจริง โดยรัฐเป็นผู้มีหน้าที่หลัก"], ["แนวคิดในการปฏิบัติงาน", "การพิทักษ์สิทธิ", "Advocacy", "การที่นักสังคมสงเคราะห์เป็นปากเสียงหรือช่วยผู้รับบริการเรียกร้องสิทธิที่ควรได้รับจากหน่วยงานต่าง ๆ"], ["แนวคิดในการปฏิบัติงาน", "สิทธิในการกำหนดตนเอง", "Self-determination", "ผู้รับบริการมีสิทธิตัดสินใจเรื่องชีวิตของตนเอง นักสังคมสงเคราะห์ให้ข้อมูลและทางเลือก แต่ไม่ตัดสินใจแทน"], ["แนวคิดในการปฏิบัติงาน", "ความยุติธรรมทางสังคม", "Social Justice", "การกระจายทรัพยากร โอกาส และสิทธิอย่างเป็นธรรม เป็นคุณค่าหลักของวิชาชีพสังคมสงเคราะห์"], ["แนวคิดในการปฏิบัติงาน", "ความยินยอมโดยได้รับข้อมูล", "Informed Consent", "ผู้รับบริการต้องได้ข้อมูลครบและเข้าใจก่อนตัดสินใจยินยอม และถอนความยินยอมได้ทุกเมื่อ"], ["แนวคิดในการปฏิบัติงาน", "การรักษาความลับ", "Confidentiality", "ไม่เปิดเผยข้อมูลผู้รับบริการ ยกเว้นมีความเสี่ยงต่อชีวิตหรือกฎหมายกำหนดให้เปิดเผย"], ["แนวคิดในการปฏิบัติงาน", "การเลือกปฏิบัติโดยอ้อม", "Indirect Discrimination", "กฎที่ดูเท่ากันทุกคนแต่ทำให้บางกลุ่มเสียเปรียบ เช่น รับเอกสารทางออนไลน์อย่างเดียว ผู้สูงอายุจึงเข้าถึงยาก"], ["แนวคิดในการปฏิบัติงาน", "มาตรการพิเศษชั่วคราว", "Temporary Special Measures", "การให้สิทธิพิเศษแก่กลุ่มที่เสียเปรียบเพื่อให้เกิดความเท่าเทียมจริง กฎหมายไม่นับว่าเป็นการเลือกปฏิบัติ"], ["แนวคิดในการปฏิบัติงาน", "การปรับให้เหมาะสมอย่างสมเหตุสมผล", "Reasonable Accommodation", "การปรับสภาพแวดล้อมหรือวิธีทำงานให้คนพิการใช้สิทธิได้เท่าผู้อื่น โดยไม่เป็นภาระเกินสมควร"], ["แนวคิดในการปฏิบัติงาน", "การเข้าถึงความยุติธรรม", "Access to Justice", "การที่ทุกคน โดยเฉพาะผู้ด้อยโอกาส ใช้กระบวนการยุติธรรมได้จริงเมื่อถูกละเมิด เช่น มีทนายและไม่เสียค่าใช้จ่ายเกินกำลัง"]];
function rtAdd(){try{if(CARDS.some(function(c){return c.t==='rights'}))return;RT_CARDS.forEach(function(r,i){CARDS.push({id:'rt'+(i+1),t:'rights',term:r[1],en:r[2],def:r[3],g:r[0]})})}catch(e){console.warn('rt',e)}}
/* ---------- v994 ชุดการ์ดนโยบายและสวัสดิการ 100 ใบ (แทนชุดเดิม 20 ใบ คำซ้ำใช้ id เดิมเพื่อเก็บความคืบหน้า) ---------- */
var PL_CARDS=[["แนวคิดพื้นฐานนโยบายสังคม", "นโยบายสังคม", "Social Policy", "แนวทางของรัฐในการแก้ปัญหาสังคมและส่งเสริมคุณภาพชีวิต เช่น การศึกษา สุขภาพ ที่อยู่อาศัย และสวัสดิการ"], ["แนวคิดพื้นฐานนโยบายสังคม", "สวัสดิการสังคม", "Social Welfare", "ระบบบริการที่ช่วยให้ประชาชนดำรงชีวิตได้ตามมาตรฐาน กฎหมายไทยแบ่งเป็น 7 ด้าน คือ การศึกษา สุขภาพอนามัย ที่อยู่อาศัย การทำงานและการมีรายได้ นันทนาการ กระบวนการยุติธรรม และบริการสังคมทั่วไป"], ["แนวคิดพื้นฐานนโยบายสังคม", "ความต้องการพื้นฐาน", "Basic Needs", "สิ่งจำเป็นต่อการมีชีวิตอยู่ เช่น อาหาร ที่อยู่อาศัย เครื่องนุ่งห่ม ยารักษาโรค การศึกษา และน้ำสะอาด"], ["แนวคิดพื้นฐานนโยบายสังคม", "ข้อมูลความจำเป็นพื้นฐาน (จปฐ.)", "Basic Minimum Needs", "ข้อมูลที่ใช้วัดคุณภาพชีวิตระดับครัวเรือนของไทย เพื่อใช้วางแผนพัฒนาและจัดสวัสดิการในพื้นที่"], ["แนวคิดพื้นฐานนโยบายสังคม", "ปัญหาสังคม", "Social Problem", "สภาพที่คนจำนวนมากในสังคมเห็นว่าไม่พึงปรารถนา กระทบคนหมู่มาก และต้องร่วมกันแก้ไข"], ["แนวคิดพื้นฐานนโยบายสังคม", "ความยากจนสัมบูรณ์", "Absolute Poverty", "สภาพที่รายได้ไม่พอซื้อสิ่งจำเป็นขั้นต่ำในการดำรงชีวิต วัดจากรายได้ที่ต่ำกว่าเส้นความยากจน"], ["แนวคิดพื้นฐานนโยบายสังคม", "ความยากจนสัมพัทธ์", "Relative Poverty", "ความยากจนเมื่อเทียบกับคนอื่นในสังคมเดียวกัน แม้มีปัจจัยพื้นฐานพอ แต่มีรายได้หรือโอกาสต่ำกว่าคนส่วนใหญ่มาก"], ["แนวคิดพื้นฐานนโยบายสังคม", "เส้นความยากจน", "Poverty Line", "ระดับรายจ่ายขั้นต่ำต่อคนที่พอสำหรับค่าใช้จ่ายจำเป็น ใครมีรายจ่ายต่ำกว่านี้ถือเป็นคนจน ไทยใช้ตัวเลขของ สศช."], ["แนวคิดพื้นฐานนโยบายสังคม", "ความเหลื่อมล้ำทางสังคม", "Social Inequality", "ความไม่เท่าเทียมด้านรายได้ ทรัพย์สิน โอกาส และการเข้าถึงบริการระหว่างคนแต่ละกลุ่ม"], ["แนวคิดพื้นฐานนโยบายสังคม", "สัมประสิทธิ์จีนี", "Gini Coefficient", "ค่าวัดความเหลื่อมล้ำของการกระจายรายได้ มีค่าระหว่าง 0 ถึง 1 ยิ่งใกล้ 1 ยิ่งเหลื่อมล้ำมาก"], ["แนวคิดพื้นฐานนโยบายสังคม", "การกีดกันทางสังคม", "Social Exclusion", "การที่บางกลุ่มถูกกันออกจากการมีส่วนร่วมทางเศรษฐกิจ สังคม และการเมือง จนเข้าไม่ถึงสิทธิและบริการ"], ["แนวคิดพื้นฐานนโยบายสังคม", "ความเป็นธรรมทางสังคม", "Social Equity", "การจัดสรรทรัพยากรโดยคำนึงถึงความจำเป็นที่ต่างกัน ให้คนที่เสียเปรียบได้รับการช่วยเหลือมากกว่า"], ["แนวคิดพื้นฐานนโยบายสังคม", "ความมั่นคงของมนุษย์", "Human Security", "การที่คนปลอดภัยจากความหวาดกลัวและความขาดแคลน มีโอกาสพัฒนาตนเองและดำรงชีวิตอย่างมีศักดิ์ศรี"], ["แนวคิดพื้นฐานนโยบายสังคม", "ทุนทางสังคม", "Social Capital", "ความไว้วางใจ เครือข่าย และบรรทัดฐานที่ทำให้คนในชุมชนร่วมมือกันได้ เป็นทรัพยากรในการพัฒนาและดูแลกันเอง"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "รัฐสวัสดิการ", "Welfare State", "รัฐที่รับผิดชอบหลักในการจัดหลักประกันให้ประชาชนตั้งแต่เกิดจนตาย โดยใช้ภาษีและระบบประกันสังคม"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "ตัวแบบสวัสดิการแบบส่วนเหลือ", "Residual Model", "แนวคิดของวิเลนสกีและเลอโบซ์ รัฐเข้าช่วยเฉพาะเมื่อครอบครัวและตลาดล้มเหลว ช่วยแบบชั่วคราวและเฉพาะกลุ่ม"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "ตัวแบบสวัสดิการแบบสถาบัน", "Institutional Model", "แนวคิดของวิเลนสกีและเลอโบซ์ สวัสดิการเป็นหน้าที่ปกติของสังคมสมัยใหม่ จัดให้ทุกคนเป็นสิทธิ ไม่ต้องรอให้เดือดร้อนก่อน"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "ตัวแบบสวัสดิการของทิทมัส", "Titmuss Models", "ริชาร์ด ทิทมัส แบ่งสวัสดิการเป็น 3 ตัวแบบ คือ แบบส่วนเหลือ แบบผลงานทางอุตสาหกรรม และแบบสถาบันที่เน้นการกระจายรายได้"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "รัฐสวัสดิการแบบเสรีนิยม", "Liberal Welfare Regime", "ตามการแบ่งของเอสปิง แอนเดอร์เซน เน้นกลไกตลาด รัฐช่วยเฉพาะคนจนแบบพิสูจน์ความจน เช่น สหรัฐอเมริกา"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "รัฐสวัสดิการแบบอนุรักษนิยม", "Conservative Welfare Regime", "ตามการแบ่งของเอสปิง แอนเดอร์เซน สวัสดิการผูกกับอาชีพและการทำงาน ผ่านระบบประกันสังคม เน้นบทบาทครอบครัว เช่น เยอรมนี"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "รัฐสวัสดิการแบบสังคมประชาธิปไตย", "Social Democratic Welfare Regime", "ตามการแบ่งของเอสปิง แอนเดอร์เซน สวัสดิการถ้วนหน้าระดับสูง ใช้ภาษีสูง เน้นความเท่าเทียม เช่น กลุ่มประเทศนอร์ดิก"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "การลดสภาพความเป็นสินค้า", "Decommodification", "ระดับที่คนดำรงชีวิตได้โดยไม่ต้องพึ่งการขายแรงงานในตลาด ยิ่งสวัสดิการดี คนยิ่งพึ่งตลาดน้อยลง"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "รายงานเบเวอริดจ์", "Beveridge Report", "รายงานของอังกฤษปี 2485 เสนอระบบประกันสังคมถ้วนหน้าเพื่อขจัดยักษ์ร้าย 5 ตน คือ ความขาดแคลน โรคภัย ความไม่รู้ ความสกปรก และความเกียจคร้าน"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "ระบบประกันสังคมแบบบิสมาร์ก", "Bismarckian Model", "ระบบประกันสังคมแรกของโลกที่เยอรมนีในสมัยบิสมาร์ก ทศวรรษ 1880 สิทธิผูกกับการทำงานและการจ่ายเงินสมทบ"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "เศรษฐศาสตร์แบบเคนส์", "Keynesian Economics", "แนวคิดที่ให้รัฐใช้จ่ายและแทรกแซงเศรษฐกิจเพื่อลดการว่างงาน เป็นฐานคิดของการขยายรัฐสวัสดิการหลังสงครามโลก"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "เสรีนิยมใหม่", "Neoliberalism", "แนวคิดลดบทบาทรัฐ ตัดลดสวัสดิการ แปรรูปบริการสาธารณะ และให้กลไกตลาดทำงานมากขึ้น"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "แนวทางที่สาม", "Third Way", "แนวคิดของแอนโทนี กิดเดนส์ อยู่ระหว่างรัฐสวัสดิการเต็มรูปกับเสรีนิยมใหม่ เน้นสิทธิคู่กับความรับผิดชอบ และการลงทุนทางสังคม"], ["ตัวแบบรัฐสวัสดิการและแนวคิด", "สังคมสวัสดิการ", "Welfare Society", "แนวคิดที่ทุกภาคส่วน ทั้งรัฐ ท้องถิ่น เอกชน ชุมชน และครอบครัว ร่วมกันจัดสวัสดิการ ไม่ได้ฝากไว้กับรัฐฝ่ายเดียว"], ["รูปแบบและหลักการจัดสวัสดิการ", "การประกันสังคม", "Social Insurance", "ระบบที่ผู้ประกันตนจ่ายเงินสมทบล่วงหน้า แล้วได้รับประโยชน์ทดแทนเมื่อเกิดความเสี่ยง เช่น เจ็บป่วย ว่างงาน หรือชราภาพ"], ["รูปแบบและหลักการจัดสวัสดิการ", "การช่วยเหลือทางสังคม", "Social Assistance", "ความช่วยเหลือจากรัฐที่ไม่ต้องจ่ายเงินสมทบ มักให้ผู้ยากไร้หรือผู้ที่ผ่านการพิสูจน์ความจน เรียกอีกอย่างว่าการสงเคราะห์"], ["รูปแบบและหลักการจัดสวัสดิการ", "บริการสังคม", "Social Services", "บริการที่รัฐหรือองค์กรจัดให้ประชาชนโดยตรง เช่น บริการสุขภาพ การศึกษา การดูแลเด็กและผู้สูงอายุ"], ["รูปแบบและหลักการจัดสวัสดิการ", "การคุ้มครองทางสังคม", "Social Protection", "ชุดนโยบายที่ช่วยลดความเสี่ยงและความเปราะบางตลอดช่วงชีวิต ครอบคลุมการประกันสังคม การช่วยเหลือทางสังคม และบริการสังคม"], ["รูปแบบและหลักการจัดสวัสดิการ", "ข่ายความปลอดภัยทางสังคม", "Social Safety Net", "มาตรการรองรับคนที่ตกอยู่ในภาวะวิกฤตหรือยากจน ไม่ให้ตกต่ำกว่ามาตรฐานขั้นต่ำ เช่น เงินช่วยเหลือฉุกเฉิน"], ["รูปแบบและหลักการจัดสวัสดิการ", "ฐานการคุ้มครองทางสังคม", "Social Protection Floor", "แนวคิดขององค์การแรงงานระหว่างประเทศ ให้ทุกคนมีหลักประกันขั้นพื้นฐานด้านสุขภาพและรายได้ตลอดช่วงชีวิต"], ["รูปแบบและหลักการจัดสวัสดิการ", "สวัสดิการถ้วนหน้า", "Universalism", "การจัดสวัสดิการให้ทุกคนในกลุ่มเป้าหมายเป็นสิทธิ โดยไม่ต้องพิสูจน์ความจน เช่น บัตรทอง"], ["รูปแบบและหลักการจัดสวัสดิการ", "สวัสดิการแบบเจาะจง", "Selectivism", "การจัดสวัสดิการให้เฉพาะผู้ที่ผ่านเกณฑ์ เช่น รายได้น้อย ใช้งบประมาณน้อยกว่า แต่อาจตกหล่นและเกิดการตีตรา"], ["รูปแบบและหลักการจัดสวัสดิการ", "การพิสูจน์ความจน", "Means Test", "การตรวจสอบรายได้หรือทรัพย์สินก่อนให้ความช่วยเหลือ เพื่อคัดเฉพาะผู้ที่เดือดร้อนจริง"], ["รูปแบบและหลักการจัดสวัสดิการ", "การตีตรา", "Stigma", "ความรู้สึกอับอายหรือถูกมองในแง่ลบเมื่อรับความช่วยเหลือ ทำให้คนที่มีสิทธิบางส่วนไม่กล้าใช้สิทธิ"], ["รูปแบบและหลักการจัดสวัสดิการ", "การโอนเงินช่วยเหลือ", "Cash Transfer", "การให้เงินแก่ประชาชนโดยตรง เช่น เบี้ยยังชีพ ผู้รับเลือกใช้จ่ายได้ตามความจำเป็นของตนเอง"], ["รูปแบบและหลักการจัดสวัสดิการ", "การโอนเงินแบบมีเงื่อนไข", "Conditional Cash Transfer", "การให้เงินโดยผู้รับต้องทำตามเงื่อนไข เช่น พาลูกไปรับวัคซีนหรือส่งลูกเรียนหนังสือ"], ["รูปแบบและหลักการจัดสวัสดิการ", "รายได้พื้นฐานถ้วนหน้า", "Universal Basic Income", "การให้เงินแก่ทุกคนเท่ากันเป็นประจำ โดยไม่มีเงื่อนไขและไม่ต้องพิสูจน์ความจน"], ["รูปแบบและหลักการจัดสวัสดิการ", "ภาษีเงินได้แบบติดลบ", "Negative Income Tax", "แนวคิดของมิลตัน ฟรีดแมน คนที่มีรายได้ต่ำกว่าเกณฑ์จะได้รับเงินจากรัฐแทนการเสียภาษี"], ["รูปแบบและหลักการจัดสวัสดิการ", "พหุนิยมด้านสวัสดิการ", "Welfare Pluralism", "การจัดสวัสดิการจากหลายภาคส่วนร่วมกัน คือ รัฐ ตลาด ภาคประชาสังคม และครอบครัว"], ["ระบบหลักประกันและสวัสดิการไทย", "หลักประกันสุขภาพถ้วนหน้า", "Universal Coverage", "ระบบที่ให้คนไทยทุกคนเข้าถึงบริการสุขภาพที่จำเป็น ตาม พ.ร.บ.หลักประกันสุขภาพแห่งชาติ พ.ศ. 2545 รู้จักกันในชื่อบัตรทอง"], ["ระบบหลักประกันและสวัสดิการไทย", "สำนักงานหลักประกันสุขภาพแห่งชาติ (สปสช.)", "NHSO", "หน่วยงานบริหารกองทุนหลักประกันสุขภาพแห่งชาติ จ่ายเงินให้หน่วยบริการที่ดูแลผู้มีสิทธิบัตรทอง"], ["ระบบหลักประกันและสวัสดิการไทย", "สวัสดิการรักษาพยาบาลข้าราชการ", "CSMBS", "สิทธิรักษาพยาบาลของข้าราชการและครอบครัว ดูแลโดยกรมบัญชีกลาง กระทรวงการคลัง"], ["ระบบหลักประกันและสวัสดิการไทย", "เบี้ยยังชีพผู้สูงอายุ", "Old Age Allowance", "เงินรายเดือนแบบขั้นบันไดตามอายุ 600 700 800 และ 1,000 บาท สำหรับผู้สูงอายุที่ไม่ได้รับสวัสดิการประจำอื่นจากรัฐ"], ["ระบบหลักประกันและสวัสดิการไทย", "เบี้ยความพิการ", "Disability Allowance", "เงินรายเดือนสำหรับคนพิการที่มีบัตรประจำตัวคนพิการ 800 บาท และคนพิการอายุต่ำกว่า 18 ปีได้ 1,000 บาท"], ["ระบบหลักประกันและสวัสดิการไทย", "เงินอุดหนุนเพื่อการเลี้ยงดูเด็กแรกเกิด", "Child Support Grant", "เงิน 600 บาทต่อเดือนจนเด็กอายุครบ 6 ปี สำหรับครัวเรือนรายได้น้อยตามเกณฑ์ที่รัฐกำหนด"], ["ระบบหลักประกันและสวัสดิการไทย", "บัตรสวัสดิการแห่งรัฐ", "State Welfare Card", "บัตรช่วยเหลือผู้มีรายได้น้อยที่ลงทะเบียนกับรัฐ ใช้ซื้อสินค้าจำเป็นและจ่ายค่าเดินทางบางประเภท"], ["ระบบหลักประกันและสวัสดิการไทย", "กองทุนการออมแห่งชาติ (กอช.)", "National Savings Fund", "กองทุนออมเพื่อการชราภาพสำหรับผู้ที่ไม่อยู่ในระบบบำนาญอื่น ออมเท่าไรรัฐสมทบเพิ่มให้ตามช่วงอายุ"], ["ระบบหลักประกันและสวัสดิการไทย", "กองทุนผู้สูงอายุ", "Older Persons Fund", "กองทุนตาม พ.ร.บ.ผู้สูงอายุ ให้ผู้สูงอายุกู้ยืมเงินไปประกอบอาชีพ และสนับสนุนโครงการด้านผู้สูงอายุ"], ["ระบบหลักประกันและสวัสดิการไทย", "กองทุนส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ", "Disability Fund", "กองทุนให้คนพิการกู้ยืมเงินประกอบอาชีพโดยไม่มีดอกเบี้ย และสนับสนุนโครงการพัฒนาคนพิการ"], ["ระบบหลักประกันและสวัสดิการไทย", "กองทุนคุ้มครองเด็ก", "Child Protection Fund", "กองทุนตาม พ.ร.บ.คุ้มครองเด็ก ช่วยเหลือเด็กที่ต้องได้รับการสงเคราะห์และคุ้มครองสวัสดิภาพ รวมทั้งครอบครัวของเด็ก"], ["ระบบหลักประกันและสวัสดิการไทย", "กองทุนเงินให้กู้ยืมเพื่อการศึกษา (กยศ.)", "Student Loan Fund", "กองทุนให้นักเรียนนักศึกษาที่ขาดแคลนทุนทรัพย์กู้ยืมเพื่อเรียน และผ่อนชำระคืนหลังเรียนจบ"], ["ระบบหลักประกันและสวัสดิการไทย", "เรียนฟรี 15 ปี", "15 Years Free Education", "นโยบายสนับสนุนค่าใช้จ่ายการศึกษาตั้งแต่อนุบาลจนจบมัธยมปลายหรือเทียบเท่า เช่น ค่าเล่าเรียน หนังสือ และเครื่องแบบ"], ["ระบบหลักประกันและสวัสดิการไทย", "ศูนย์ช่วยเหลือสังคม สายด่วน 1300", "Social Assistance Center", "ช่องทางของกระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์ รับแจ้งเหตุและให้ความช่วยเหลือทางสังคมตลอด 24 ชั่วโมง"], ["ระบบหลักประกันและสวัสดิการไทย", "อาสาสมัครพัฒนาสังคมและความมั่นคงของมนุษย์ (อพม.)", "Social Development Volunteers", "อาสาสมัครในชุมชนที่ช่วยสำรวจ เฝ้าระวัง และส่งต่อกลุ่มเปราะบางให้ได้รับความช่วยเหลือจาก พม."], ["ประกันสังคมและสังคมสูงวัย", "สำนักงานประกันสังคม", "Social Security Office", "หน่วยงานในกระทรวงแรงงาน ดูแลกองทุนประกันสังคมและกองทุนเงินทดแทน"], ["ประกันสังคมและสังคมสูงวัย", "ผู้ประกันตนมาตรา 33", "Section 33 Insured", "ลูกจ้างในสถานประกอบการ อายุ 15 ถึง 60 ปี นายจ้างหักเงินสมทบจากค่าจ้างทุกเดือน"], ["ประกันสังคมและสังคมสูงวัย", "ผู้ประกันตนมาตรา 39", "Section 39 Insured", "ผู้ที่เคยเป็นผู้ประกันตนมาตรา 33 แล้วออกจากงาน สมัครส่งเงินสมทบต่อเองเพื่อรักษาสิทธิ"], ["ประกันสังคมและสังคมสูงวัย", "ผู้ประกันตนมาตรา 40", "Section 40 Insured", "แรงงานนอกระบบหรืออาชีพอิสระที่สมัครใจเข้าประกันสังคม เลือกจ่ายเงินสมทบได้ตามทางเลือก"], ["ประกันสังคมและสังคมสูงวัย", "ประโยชน์ทดแทน 7 กรณี", "Seven Benefits", "สิทธิของผู้ประกันตนมาตรา 33 คือ เจ็บป่วย คลอดบุตร ทุพพลภาพ ตาย สงเคราะห์บุตร ชราภาพ และว่างงาน"], ["ประกันสังคมและสังคมสูงวัย", "เงินสมทบสามฝ่าย", "Tripartite Contribution", "กองทุนประกันสังคมมาจากเงินสมทบของนายจ้าง ลูกจ้าง และรัฐบาล"], ["ประกันสังคมและสังคมสูงวัย", "กองทุนเงินทดแทน", "Workmen Compensation Fund", "กองทุนตาม พ.ร.บ.เงินทดแทน นายจ้างจ่ายฝ่ายเดียว คุ้มครองลูกจ้างที่บาดเจ็บ เจ็บป่วย หรือเสียชีวิตเพราะการทำงาน"], ["ประกันสังคมและสังคมสูงวัย", "บำนาญชราภาพ", "Old Age Pension", "เงินรายเดือนตลอดชีวิตจากประกันสังคม สำหรับผู้ที่จ่ายเงินสมทบครบตามเกณฑ์และมีอายุถึงกำหนด ถ้าจ่ายไม่ครบจะได้บำเหน็จก้อนเดียว"], ["ประกันสังคมและสังคมสูงวัย", "แรงงานนอกระบบ", "Informal Workers", "ผู้ทำงานที่ไม่มีนายจ้างหรือไม่ได้รับความคุ้มครองตามกฎหมายแรงงาน เช่น เกษตรกร ค้าขาย และรับจ้างอิสระ"], ["ประกันสังคมและสังคมสูงวัย", "สังคมสูงอายุ", "Aging Society", "สังคมที่มีประชากรอายุ 60 ปีขึ้นไปเกินร้อยละ 10 ถ้าเกินร้อยละ 20 เรียกว่าสังคมสูงอายุโดยสมบูรณ์"], ["ประกันสังคมและสังคมสูงวัย", "สังคมสูงอายุระดับสุดยอด", "Super Aged Society", "สังคมที่มีประชากรอายุ 60 ปีขึ้นไปเกินร้อยละ 28 ของประชากรทั้งหมด"], ["ประกันสังคมและสังคมสูงวัย", "อัตราส่วนพึ่งพิง", "Dependency Ratio", "สัดส่วนของเด็กและผู้สูงอายุต่อประชากรวัยแรงงาน ยิ่งสูง ภาระการดูแลของคนวัยทำงานยิ่งมาก"], ["ประกันสังคมและสังคมสูงวัย", "การดูแลระยะยาว", "Long Term Care", "การดูแลผู้ที่ช่วยเหลือตนเองไม่ได้เป็นเวลานาน เช่น ผู้สูงอายุติดเตียง ผ่านผู้ดูแลในชุมชนและทีมสุขภาพ"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์ (พม.)", "MSDHS", "กระทรวงหลักด้านสวัสดิการสังคมของไทย ดูแลเด็ก เยาวชน สตรี ครอบครัว ผู้สูงอายุ คนพิการ และผู้ด้อยโอกาส"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กรมกิจการเด็กและเยาวชน (ดย.)", "DCY", "หน่วยงานใน พม. ดูแลการคุ้มครองและพัฒนาเด็กและเยาวชน รวมทั้งสถานรองรับเด็ก"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กรมกิจการผู้สูงอายุ (ผส.)", "DOP", "หน่วยงานใน พม. ดูแลนโยบายและสวัสดิการผู้สูงอายุ เช่น กองทุนผู้สูงอายุและศูนย์พัฒนาคุณภาพชีวิตผู้สูงอายุ"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กรมส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ (พก.)", "DEP", "หน่วยงานใน พม. ดูแลสิทธิและสวัสดิการคนพิการ รวมทั้งกองทุนคนพิการ"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กรมพัฒนาสังคมและสวัสดิการ (พส.)", "DSDW", "หน่วยงานใน พม. ดูแลผู้ด้อยโอกาส คนไร้ที่พึ่ง และการจัดสวัสดิการสังคมทั่วไป"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "กรมกิจการสตรีและสถาบันครอบครัว (สค.)", "DWF", "หน่วยงานใน พม. ส่งเสริมความเท่าเทียมระหว่างเพศ และคุ้มครองสถาบันครอบครัว"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "สถาบันพัฒนาองค์กรชุมชน (พอช.)", "CODI", "องค์การมหาชนที่สนับสนุนองค์กรชุมชน ดำเนินโครงการบ้านมั่นคงและสวัสดิการชุมชน"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "โครงการบ้านมั่นคง", "Baan Mankong", "โครงการของ พอช. ให้ชุมชนผู้มีรายได้น้อยรวมกลุ่มแก้ปัญหาที่อยู่อาศัยเอง โดยรัฐสนับสนุนงบและสินเชื่อ"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "การเคหะแห่งชาติ", "National Housing Authority", "รัฐวิสาหกิจที่จัดที่อยู่อาศัยราคาไม่สูงให้ผู้มีรายได้น้อยและปานกลาง"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "สวัสดิการชุมชน", "Community Welfare", "ระบบที่คนในชุมชนร่วมกันออมและดูแลกันเอง เช่น กองทุนสวัสดิการชุมชนแบบวันละบาท"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "ธนาคารเวลา", "Time Bank", "การแลกเปลี่ยนความช่วยเหลือโดยใช้เวลาเป็นหน่วย เช่น ช่วยดูแลผู้สูงอายุวันนี้ แล้วสะสมเวลาไว้รับการดูแลภายหลัง"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "การจ้างงานคนพิการ", "Disability Employment Quota", "กฎหมายกำหนดให้นายจ้างจ้างคนพิการในอัตราส่วนลูกจ้าง 100 คน ต่อคนพิการ 1 คน ถ้าไม่จ้างต้องส่งเงินเข้ากองทุนคนพิการ"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "ประชาสังคม", "Civil Society", "พื้นที่ที่ประชาชนรวมตัวกันทำงานเพื่อส่วนรวมนอกภาครัฐและภาคธุรกิจ เช่น เครือข่ายชุมชนและอาสาสมัคร"], ["หน่วยงานและสวัสดิการตามกลุ่มเป้าหมาย", "องค์กรพัฒนาเอกชน", "NGO", "องค์กรที่ไม่แสวงหากำไรและไม่ใช่หน่วยงานรัฐ ทำงานพัฒนาสังคม ช่วยเหลือกลุ่มเปราะบาง และพิทักษ์สิทธิ"], ["แผนพัฒนาและกระบวนการนโยบาย", "แผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ", "National Economic and Social Development Plan", "แผนแม่บทการพัฒนาประเทศระยะ 5 ปี ฉบับแรกเริ่มใช้ปี 2504 ปัจจุบันเป็นฉบับที่ 13 ช่วงปี 2566 ถึง 2570"], ["แผนพัฒนาและกระบวนการนโยบาย", "สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ (สศช.)", "NESDC", "หน่วยงานที่จัดทำแผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ และติดตามสถานการณ์เศรษฐกิจสังคมของประเทศ"], ["แผนพัฒนาและกระบวนการนโยบาย", "แผนพัฒนาฯ ฉบับที่ 8", "8th Plan", "แผนช่วงปี 2540 ถึง 2544 เปลี่ยนแนวคิดมาเน้นคนเป็นศูนย์กลางการพัฒนา"], ["แผนพัฒนาและกระบวนการนโยบาย", "แผนพัฒนาฯ ฉบับที่ 9", "9th Plan", "แผนช่วงปี 2545 ถึง 2549 เริ่มน้อมนำปรัชญาของเศรษฐกิจพอเพียงมาเป็นแนวทางพัฒนาประเทศ"], ["แผนพัฒนาและกระบวนการนโยบาย", "แผนพัฒนาฯ ฉบับที่ 13", "13th Plan", "แผนช่วงปี 2566 ถึง 2570 กำหนดหมุดหมายการพัฒนา 13 ข้อ เพื่อพลิกโฉมประเทศสู่สังคมก้าวหน้าและเศรษฐกิจสร้างคุณค่าอย่างยั่งยืน"], ["แผนพัฒนาและกระบวนการนโยบาย", "ยุทธศาสตร์ชาติ 20 ปี", "National Strategy", "กรอบการพัฒนาประเทศระยะยาวช่วงปี 2561 ถึง 2580 มี 6 ด้าน เช่น ความมั่นคง ความสามารถในการแข่งขัน และการพัฒนาทรัพยากรมนุษย์"], ["แผนพัฒนาและกระบวนการนโยบาย", "ปรัชญาของเศรษฐกิจพอเพียง", "Sufficiency Economy Philosophy", "แนวทางดำเนินชีวิตแบบ 3 ห่วง 2 เงื่อนไข คือ ความพอประมาณ ความมีเหตุผล และภูมิคุ้มกัน บนเงื่อนไขความรู้และคุณธรรม"], ["แผนพัฒนาและกระบวนการนโยบาย", "เป้าหมายการพัฒนาที่ยั่งยืน", "SDGs", "เป้าหมายของสหประชาชาติ 17 ข้อ ที่ประเทศสมาชิกตั้งใจทำให้สำเร็จภายในปี 2573 เช่น ขจัดความยากจนและลดความเหลื่อมล้ำ"], ["แผนพัฒนาและกระบวนการนโยบาย", "นโยบายสาธารณะ", "Public Policy", "สิ่งที่รัฐเลือกจะทำหรือไม่ทำ เพื่อแก้ปัญหาหรือตอบสนองความต้องการของประชาชน"], ["แผนพัฒนาและกระบวนการนโยบาย", "กระบวนการนโยบาย", "Policy Process", "ขั้นตอนของนโยบาย คือ การกำหนดวาระ การก่อรูปนโยบาย การตัดสินใจ การนำนโยบายไปปฏิบัติ และการประเมินผล"], ["แผนพัฒนาและกระบวนการนโยบาย", "การนำนโยบายไปปฏิบัติ", "Policy Implementation", "การแปลงนโยบายเป็นโครงการและการให้บริการจริง เป็นขั้นที่มักเกิดปัญหาเรื่องงบประมาณ คน และการประสานงาน"], ["แผนพัฒนาและกระบวนการนโยบาย", "การประเมินผลนโยบาย", "Policy Evaluation", "การตรวจสอบว่านโยบายบรรลุเป้าหมายหรือไม่ คุ้มค่าเพียงใด และควรปรับปรุงอย่างไร"], ["แผนพัฒนาและกระบวนการนโยบาย", "การกระจายอำนาจ", "Decentralization", "การโอนอำนาจและงบประมาณจากส่วนกลางไปให้องค์กรปกครองส่วนท้องถิ่น เพื่อให้จัดบริการได้ตรงความต้องการของพื้นที่"], ["แผนพัฒนาและกระบวนการนโยบาย", "ภาษีอัตราก้าวหน้า", "Progressive Tax", "ระบบที่คนรายได้สูงเสียภาษีในอัตราสูงกว่า ใช้ลดความเหลื่อมล้ำและหารายได้มาจัดสวัสดิการ"], ["แผนพัฒนาและกระบวนการนโยบาย", "การกระจายรายได้", "Income Redistribution", "การโอนทรัพยากรจากคนรายได้สูงไปสู่คนรายได้น้อย ผ่านภาษีและสวัสดิการ เพื่อลดช่องว่างทางเศรษฐกิจ"]];
function plAdd(){try{if(CARDS.some(function(c){return c.t==='policy'&&/^pl/.test(c.id)}))return;var old={};for(var i=CARDS.length-1;i>=0;i--){if(CARDS[i].t==='policy'){old[CARDS[i].term]=CARDS[i].id;CARDS.splice(i,1)}}PL_CARDS.forEach(function(r,i){CARDS.push({id:old[r[1]]||('pl'+(i+1)),t:'policy',term:r[1],en:r[2],def:r[3],g:r[0]})})}catch(e){console.warn('pl',e)}}
var PR_CARDS=[["หลักการพื้นฐานของวิชาชีพ", "หลักการ 7 ประการของไบสเต็ก", "Biestek Principles", "หลักการสร้างสัมพันธภาพในงานรายบุคคล คือ การยอมรับ ความเป็นปัจเจกบุคคล การแสดงความรู้สึกอย่างมีจุดมุ่งหมาย การควบคุมอารมณ์ร่วม การไม่ตัดสิน การให้ผู้รับบริการกำหนดตนเอง และการรักษาความลับ"], ["หลักการพื้นฐานของวิชาชีพ", "การยอมรับ", "Acceptance", "การยอมรับผู้รับบริการตามสภาพที่เป็นจริง ทั้งจุดแข็งและข้อจำกัด โดยไม่ได้แปลว่าเห็นด้วยกับทุกพฤติกรรม"], ["หลักการพื้นฐานของวิชาชีพ", "ความเป็นปัจเจกบุคคล", "Individualization", "การมองผู้รับบริการแต่ละคนว่ามีลักษณะและปัญหาเฉพาะตัว ไม่เหมารวมว่าทุกคนในกลุ่มเดียวกันเหมือนกัน"], ["หลักการพื้นฐานของวิชาชีพ", "การแสดงความรู้สึกอย่างมีจุดมุ่งหมาย", "Purposeful Expression of Feelings", "การเปิดโอกาสให้ผู้รับบริการได้ระบายความรู้สึก ทั้งด้านบวกและด้านลบ เพื่อช่วยให้เข้าใจปัญหาของเขามากขึ้น"], ["หลักการพื้นฐานของวิชาชีพ", "การควบคุมอารมณ์ร่วม", "Controlled Emotional Involvement", "การรับรู้และเข้าใจความรู้สึกของผู้รับบริการ โดยไม่ปล่อยให้อารมณ์ของตนเองเข้าไปมีผลต่อการตัดสินใจในการช่วยเหลือ"], ["หลักการพื้นฐานของวิชาชีพ", "การไม่ตัดสิน", "Non-judgmental Attitude", "การไม่ตำหนิหรือชี้ว่าผู้รับบริการผิดหรือถูก แต่ประเมินพฤติกรรมและสถานการณ์อย่างเป็นกลาง"], ["หลักการพื้นฐานของวิชาชีพ", "การให้ผู้รับบริการกำหนดตนเอง", "Client Self-determination", "การเคารพสิทธิของผู้รับบริการในการตัดสินใจเรื่องชีวิตตนเอง นักสังคมสงเคราะห์ให้ข้อมูลและทางเลือก แต่ไม่ตัดสินใจแทน"], ["หลักการพื้นฐานของวิชาชีพ", "การรักษาความลับ", "Confidentiality", "การไม่เปิดเผยข้อมูลของผู้รับบริการ ยกเว้นมีความเสี่ยงต่อชีวิตหรือกฎหมายกำหนดให้เปิดเผย"], ["หลักการพื้นฐานของวิชาชีพ", "การเริ่มต้นจากจุดที่ผู้รับบริการอยู่", "Start Where the Client Is", "การเริ่มทำงานจากความพร้อม ความเข้าใจ และสิ่งที่ผู้รับบริการเห็นว่าสำคัญ ไม่ใช่จากสิ่งที่ผู้ช่วยเหลือคิดเอง"], ["หลักการพื้นฐานของวิชาชีพ", "การมองคนในสภาพแวดล้อม", "Person in Environment", "การเข้าใจผู้รับบริการโดยดูความสัมพันธ์กับครอบครัว ชุมชน และสังคมรอบตัว ไม่ได้มองที่ตัวบุคคลอย่างเดียว"], ["หลักการพื้นฐานของวิชาชีพ", "มุมมองจุดแข็ง", "Strengths Perspective", "การมองหาความสามารถ ทรัพยากร และศักยภาพของผู้รับบริการ แทนที่จะเน้นแต่ปัญหาและข้อบกพร่อง"], ["หลักการพื้นฐานของวิชาชีพ", "สัมพันธภาพทางวิชาชีพ", "Professional Relationship", "ความสัมพันธ์ระหว่างนักสังคมสงเคราะห์กับผู้รับบริการที่มีจุดมุ่งหมาย มีขอบเขต และมุ่งประโยชน์ของผู้รับบริการ"], ["หลักการพื้นฐานของวิชาชีพ", "ความเข้าใจความรู้สึกผู้อื่น", "Empathy", "ความสามารถในการเข้าใจความรู้สึกและมุมมองของผู้รับบริการเหมือนอยู่ในสถานการณ์เดียวกัน ต่างจากความสงสาร"], ["หลักการพื้นฐานของวิชาชีพ", "การตระหนักรู้ในตนเอง", "Self-awareness", "การรู้จักความคิด ค่านิยม อคติ และอารมณ์ของตนเอง เพื่อไม่ให้มีผลต่อการช่วยเหลือผู้รับบริการ"], ["หลักการพื้นฐานของวิชาชีพ", "ความจริงใจ", "Genuineness", "การแสดงออกอย่างตรงไปตรงมาและสอดคล้องกับความรู้สึกจริง ทำให้ผู้รับบริการไว้วางใจ"], ["วิธีการทางสังคมสงเคราะห์", "การปฏิบัติงานระดับจุลภาค", "Micro Practice", "การทำงานกับบุคคลและครอบครัวโดยตรง เช่น การให้คำปรึกษาและการจัดการรายกรณี"], ["วิธีการทางสังคมสงเคราะห์", "การปฏิบัติงานระดับกลาง", "Mezzo Practice", "การทำงานกับกลุ่มเล็ก องค์กร และชุมชนขนาดเล็ก เช่น กลุ่มบำบัดและกลุ่มช่วยเหลือตนเอง"], ["วิธีการทางสังคมสงเคราะห์", "การปฏิบัติงานระดับมหภาค", "Macro Practice", "การทำงานระดับชุมชนใหญ่ องค์กร และนโยบาย เช่น การผลักดันนโยบายและการพัฒนาชุมชน"], ["วิธีการทางสังคมสงเคราะห์", "สังคมสงเคราะห์รายบุคคล", "Social Casework", "วิธีการช่วยเหลือบุคคลและครอบครัวเป็นรายกรณี แมรี ริชมอนด์วางรากฐานไว้ในหนังสือ Social Diagnosis ปี 2460"], ["วิธีการทางสังคมสงเคราะห์", "สังคมสงเคราะห์กลุ่ม", "Social Group Work", "วิธีการใช้กระบวนการกลุ่มช่วยให้สมาชิกพัฒนาตนเองและแก้ปัญหาร่วมกัน"], ["วิธีการทางสังคมสงเคราะห์", "สังคมสงเคราะห์ชุมชน", "Community Organization", "วิธีการทำงานกับชุมชนให้คนในชุมชนรวมตัวกันวิเคราะห์ปัญหาและจัดการทรัพยากรเพื่อแก้ปัญหาของตนเอง"], ["วิธีการทางสังคมสงเคราะห์", "การบริหารงานสังคมสงเคราะห์", "Social Welfare Administration", "การวางแผน จัดองค์กร และบริหารหน่วยงานบริการสังคม ให้บริการถึงผู้รับบริการอย่างมีประสิทธิภาพ"], ["วิธีการทางสังคมสงเคราะห์", "การวิจัยทางสังคมสงเคราะห์", "Social Work Research", "การศึกษาอย่างเป็นระบบเพื่อสร้างความรู้ ประเมินบริการ และพัฒนาวิธีการทำงานบนหลักฐาน"], ["วิธีการทางสังคมสงเคราะห์", "การปฏิบัติงานแบบองค์รวม", "Generalist Practice", "การทำงานที่ใช้ได้หลายระดับและหลายวิธีตามความต้องการของผู้รับบริการ โดยไม่ยึดวิธีใดวิธีเดียว"], ["วิธีการทางสังคมสงเคราะห์", "การทำงานแบบสหวิชาชีพ", "Multidisciplinary Team", "การทำงานร่วมกับแพทย์ พยาบาล นักจิตวิทยา ครู ตำรวจ และวิชาชีพอื่น เพื่อช่วยผู้รับบริการได้รอบด้าน"], ["วิธีการทางสังคมสงเคราะห์", "การจัดการรายกรณี", "Case Management", "การประเมิน วางแผน ประสานบริการ และติดตามผลให้ผู้รับบริการได้รับความช่วยเหลือจากหลายหน่วยงานอย่างต่อเนื่อง"], ["วิธีการทางสังคมสงเคราะห์", "การพิทักษ์สิทธิ", "Advocacy", "การเป็นปากเสียงหรือช่วยผู้รับบริการเรียกร้องสิทธิที่ควรได้รับจากหน่วยงานและสังคม"], ["วิธีการทางสังคมสงเคราะห์", "การปฏิบัติงานบนฐานหลักฐาน", "Evidence-based Practice", "การเลือกวิธีช่วยเหลือโดยพิจารณาผลการวิจัย ประสบการณ์ของผู้ปฏิบัติ และความต้องการของผู้รับบริการร่วมกัน"], ["กระบวนการให้ความช่วยเหลือ", "การรับเรื่อง", "Intake", "ขั้นแรกของการให้บริการ รับฟังปัญหา ตรวจสอบว่าอยู่ในขอบเขตบริการหรือไม่ และตัดสินใจรับไว้หรือส่งต่อ"], ["กระบวนการให้ความช่วยเหลือ", "การสร้างสัมพันธภาพ", "Engagement", "การสร้างความไว้วางใจและความร่วมมือกับผู้รับบริการตั้งแต่ช่วงแรก เป็นพื้นฐานของทุกขั้นตอน"], ["กระบวนการให้ความช่วยเหลือ", "การศึกษาข้อเท็จจริง", "Study", "การรวบรวมข้อมูลเกี่ยวกับผู้รับบริการ ครอบครัว และสภาพแวดล้อม จากการสัมภาษณ์ การเยี่ยมบ้าน และเอกสาร"], ["กระบวนการให้ความช่วยเหลือ", "การประเมินปัญหา", "Assessment", "การวิเคราะห์ข้อมูลเพื่อเข้าใจปัญหา สาเหตุ จุดแข็ง และความต้องการของผู้รับบริการ"], ["กระบวนการให้ความช่วยเหลือ", "การวินิจฉัยทางสังคม", "Social Diagnosis", "การสรุปสาเหตุและลักษณะของปัญหาทางสังคมของผู้รับบริการ เพื่อนำไปวางแผนช่วยเหลือ"], ["กระบวนการให้ความช่วยเหลือ", "การวางแผนการช่วยเหลือ", "Planning", "การกำหนดเป้าหมาย วิธีการ ผู้รับผิดชอบ และระยะเวลา โดยให้ผู้รับบริการมีส่วนร่วมตัดสินใจ"], ["กระบวนการให้ความช่วยเหลือ", "สัญญาบริการ", "Service Contract", "ข้อตกลงระหว่างนักสังคมสงเคราะห์กับผู้รับบริการ ว่าจะทำอะไร เพื่อเป้าหมายใด และใช้เวลาเท่าไร"], ["กระบวนการให้ความช่วยเหลือ", "การปฏิบัติตามแผน", "Intervention", "การลงมือช่วยเหลือตามแผน เช่น ให้คำปรึกษา ประสานทรัพยากร หรือทำงานกับครอบครัว"], ["กระบวนการให้ความช่วยเหลือ", "การส่งต่อ", "Referral", "การส่งผู้รับบริการไปรับบริการจากหน่วยงานที่เหมาะสมกว่า พร้อมข้อมูลที่จำเป็นและการติดตามผล"], ["กระบวนการให้ความช่วยเหลือ", "การประเมินผล", "Evaluation", "การตรวจสอบว่าการช่วยเหลือบรรลุเป้าหมายหรือไม่ และควรปรับแผนอย่างไร"], ["กระบวนการให้ความช่วยเหลือ", "การยุติบริการ", "Termination", "การสิ้นสุดความช่วยเหลืออย่างมีแผน เมื่อบรรลุเป้าหมายหรือส่งต่อแล้ว โดยเตรียมผู้รับบริการให้พร้อม"], ["กระบวนการให้ความช่วยเหลือ", "การติดตามผล", "Follow-up", "การติดต่อผู้รับบริการหลังยุติบริการ เพื่อดูว่าสถานการณ์ยังดีอยู่และยังต้องการความช่วยเหลือหรือไม่"], ["กระบวนการให้ความช่วยเหลือ", "การบันทึกรายงาน", "Recording", "การจดบันทึกข้อมูลและความก้าวหน้าของการช่วยเหลืออย่างเป็นระบบ ใช้ทบทวน ส่งต่อ และเป็นหลักฐานทางวิชาชีพ"], ["กระบวนการให้ความช่วยเหลือ", "การนิเทศงาน", "Supervision", "การที่ผู้มีประสบการณ์ให้คำแนะนำ สอนงาน และสนับสนุนด้านจิตใจแก่นักสังคมสงเคราะห์ เพื่อพัฒนาคุณภาพการทำงาน"], ["เครื่องมือประเมินและเก็บข้อมูล", "แผนผังครอบครัว", "Genogram", "แผนภาพแสดงสมาชิกครอบครัวอย่างน้อย 3 รุ่น พร้อมความสัมพันธ์ เหตุการณ์สำคัญ และรูปแบบปัญหาที่ส่งต่อกันในครอบครัว"], ["เครื่องมือประเมินและเก็บข้อมูล", "แผนผังนิเวศ", "Ecomap", "แผนภาพแสดงความสัมพันธ์ระหว่างครอบครัวกับบุคคล หน่วยงาน และแหล่งทรัพยากรภายนอก เสนอโดยแอน ฮาร์ทแมน"], ["เครื่องมือประเมินและเก็บข้อมูล", "เส้นชีวิต", "Lifeline", "การเรียงเหตุการณ์สำคัญในชีวิตผู้รับบริการตามลำดับเวลา เพื่อเห็นจุดเปลี่ยนและผลกระทบต่อปัญหาปัจจุบัน"], ["เครื่องมือประเมินและเก็บข้อมูล", "การประเมินแบบองค์รวม", "Biopsychosocial-spiritual Assessment", "การประเมินผู้รับบริการครบทุกด้าน คือ ร่างกาย จิตใจ สังคม และจิตวิญญาณ"], ["เครื่องมือประเมินและเก็บข้อมูล", "INHOMESSS", "INHOMESSS", "กรอบการประเมินจากการเยี่ยมบ้าน ครอบคลุมการเคลื่อนไหว สภาพบ้าน ผู้ดูแล การกินอาหาร ยา ความปลอดภัย จิตวิญญาณ บริการ และสุขภาพ"], ["เครื่องมือประเมินและเก็บข้อมูล", "การเยี่ยมบ้าน", "Home Visit", "การไปพบผู้รับบริการที่บ้าน เพื่อเห็นสภาพความเป็นอยู่และความสัมพันธ์ในครอบครัวจริง"], ["เครื่องมือประเมินและเก็บข้อมูล", "การสัมภาษณ์", "Interview", "การสนทนาอย่างมีจุดมุ่งหมาย เพื่อเก็บข้อมูล ประเมิน และช่วยเหลือผู้รับบริการ"], ["เครื่องมือประเมินและเก็บข้อมูล", "การสังเกต", "Observation", "การเฝ้าดูพฤติกรรม ท่าทาง และสภาพแวดล้อมอย่างเป็นระบบ เพื่อใช้ประกอบข้อมูลจากการสัมภาษณ์"], ["เครื่องมือประเมินและเก็บข้อมูล", "แผนที่ชุมชน", "Community Map", "การวาดผังชุมชนแสดงบ้าน ทรัพยากร สถานที่สำคัญ และจุดเสี่ยง เพื่อเข้าใจพื้นที่ร่วมกับคนในชุมชน"], ["เครื่องมือประเมินและเก็บข้อมูล", "ปฏิทินชุมชน", "Community Calendar", "การบันทึกกิจกรรมของชุมชนตลอดปี เช่น ฤดูเพาะปลูก เทศกาล และช่วงย้ายถิ่น เพื่อวางแผนกิจกรรมให้เหมาะกับจังหวะชีวิตชุมชน"], ["เครื่องมือประเมินและเก็บข้อมูล", "ประวัติศาสตร์ชุมชน", "Community Timeline", "การเรียงเหตุการณ์สำคัญของชุมชนตามลำดับเวลา เพื่อเข้าใจที่มาของปัญหาและทุนของชุมชน"], ["เครื่องมือประเมินและเก็บข้อมูล", "การวิเคราะห์ SWOT", "SWOT Analysis", "การวิเคราะห์จุดแข็ง จุดอ่อน โอกาส และอุปสรรค ใช้ได้ทั้งกับองค์กร ชุมชน และโครงการ"], ["เครื่องมือประเมินและเก็บข้อมูล", "กิจวัตรประจำวัน", "Activities of Daily Living", "ความสามารถในการทำกิจวัตรพื้นฐาน เช่น กินอาหาร อาบน้ำ แต่งตัว และเคลื่อนไหว ใช้ประเมินระดับการพึ่งพาของผู้สูงอายุและผู้ป่วย"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การฟังอย่างตั้งใจ", "Active Listening", "การฟังทั้งคำพูด น้ำเสียง และท่าทาง พร้อมแสดงให้ผู้พูดรู้ว่ากำลังรับฟังอย่างเข้าใจ"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "คำถามปลายเปิด", "Open-ended Question", "คำถามที่ให้ผู้รับบริการเล่าได้อย่างอิสระ เช่น ช่วยเล่าให้ฟังหน่อยว่าเกิดอะไรขึ้น"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "คำถามปลายปิด", "Closed-ended Question", "คำถามที่ตอบได้สั้น เช่น ใช่หรือไม่ใช่ ใช้เมื่อต้องการข้อมูลเฉพาะ"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การทวนความ", "Paraphrasing", "การพูดเนื้อหาที่ผู้รับบริการเล่าซ้ำด้วยคำของเราเอง เพื่อตรวจสอบความเข้าใจ"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การสะท้อนความรู้สึก", "Reflection of Feeling", "การบอกความรู้สึกที่รับรู้จากผู้รับบริการ เช่น ฟังดูคุณรู้สึกผิดหวังมาก ช่วยให้เขาเข้าใจอารมณ์ตนเอง"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การสรุปความ", "Summarizing", "การรวบรวมประเด็นสำคัญที่คุยกันมา ใช้ปิดช่วงการสนทนาหรือเชื่อมสู่ประเด็นใหม่"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การทำให้กระจ่าง", "Clarifying", "การถามเพิ่มเมื่อข้อมูลยังคลุมเครือ เพื่อให้เข้าใจตรงกัน"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การเผชิญหน้า", "Confrontation", "การชี้ให้ผู้รับบริการเห็นความขัดแย้งระหว่างคำพูดกับการกระทำอย่างนุ่มนวล ใช้เมื่อมีสัมพันธภาพที่ดีแล้ว"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การใช้ความเงียบ", "Silence", "การเว้นช่วงให้ผู้รับบริการได้คิดและเรียบเรียงความรู้สึก โดยไม่รีบพูดแทรก"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การให้กำลังใจ", "Encouraging", "การใช้คำพูดหรือท่าทางสั้น ๆ ช่วยให้ผู้รับบริการเล่าต่อ เช่น พยักหน้าหรือพูดว่า ครับ แล้วยังไงต่อ"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การเปิดเผยตนเอง", "Self-disclosure", "การเล่าประสบการณ์ของผู้ช่วยเหลือเองอย่างระมัดระวัง เพื่อประโยชน์ของผู้รับบริการ ไม่ใช่เพื่อตนเอง"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การตีความ", "Interpretation", "การเสนอมุมมองใหม่ต่อพฤติกรรมหรือความรู้สึกของผู้รับบริการ ช่วยให้เขาเห็นสาเหตุที่ลึกขึ้น"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "ท่าทีการฟังแบบ SOLER", "SOLER", "แนวทางภาษากายของอีแกน คือ หันหน้าเข้าหา ท่าทางเปิด โน้มตัวเล็กน้อย สบตา และผ่อนคลาย"], ["ทักษะการสัมภาษณ์และการสื่อสาร", "การสร้างความไว้วางใจ", "Rapport", "การทำให้ผู้รับบริการรู้สึกปลอดภัยและไว้ใจ พร้อมจะเล่าเรื่องและร่วมมือในการช่วยเหลือ"], ["ทฤษฎีและแนวการปฏิบัติ", "ทฤษฎีระบบ", "Systems Theory", "แนวคิดว่าบุคคลเป็นส่วนหนึ่งของระบบที่เชื่อมโยงกัน เมื่อส่วนหนึ่งเปลี่ยน ส่วนอื่นก็ได้รับผลกระทบ"], ["ทฤษฎีและแนวการปฏิบัติ", "ทฤษฎีระบบนิเวศของบรอนเฟนเบรนเนอร์", "Ecological Systems Theory", "แบ่งสภาพแวดล้อมรอบตัวคนเป็นระดับ คือ ระบบจุลภาค ระบบเชื่อมโยง ระบบภายนอก ระบบมหภาค และระบบตามกาลเวลา"], ["ทฤษฎีและแนวการปฏิบัติ", "ตัวแบบชีวิต", "Life Model", "แนวคิดของเจอร์เมนและกิตเตอร์แมน มองปัญหาว่าเกิดจากความไม่สอดคล้องระหว่างคนกับสภาพแวดล้อม"], ["ทฤษฎีและแนวการปฏิบัติ", "แนวทางการแก้ปัญหา", "Problem-solving Approach", "แนวคิดของเพิร์ลแมน มองงานรายบุคคลผ่าน 4P คือ บุคคล ปัญหา สถานที่ และกระบวนการ"], ["ทฤษฎีและแนวการปฏิบัติ", "แนวทางจิตสังคม", "Psychosocial Approach", "แนวคิดของฮอลลิส มองปัญหาจากทั้งด้านจิตใจของบุคคลและสภาพแวดล้อมทางสังคมควบคู่กัน"], ["ทฤษฎีและแนวการปฏิบัติ", "การแทรกแซงภาวะวิกฤต", "Crisis Intervention", "การช่วยเหลือระยะสั้นและเร่งด่วน เมื่อผู้รับบริการเผชิญเหตุการณ์ที่ทำให้รับมือไม่ได้ เพื่อให้กลับมาสู่สภาวะสมดุล"], ["ทฤษฎีและแนวการปฏิบัติ", "แนวทางเน้นงาน", "Task-centered Approach", "แนวคิดของรีดและเอปสไตน์ ช่วยเหลือระยะสั้นโดยกำหนดงานที่ชัดเจนให้ผู้รับบริการทำทีละขั้น"], ["ทฤษฎีและแนวการปฏิบัติ", "การบำบัดแบบเน้นทางออก", "Solution-focused Brief Therapy", "แนวคิดของเดอ เชเซอร์และเบิร์ก เน้นทางออกและอนาคตมากกว่าสาเหตุของปัญหา ใช้คำถามมหัศจรรย์และคำถามมาตรวัด"], ["ทฤษฎีและแนวการปฏิบัติ", "การบำบัดความคิดและพฤติกรรม", "Cognitive Behavioral Therapy", "การช่วยให้ผู้รับบริการปรับความคิดที่บิดเบือน ซึ่งส่งผลต่ออารมณ์และพฤติกรรม"], ["ทฤษฎีและแนวการปฏิบัติ", "การบำบัดแบบเรื่องเล่า", "Narrative Therapy", "แนวคิดของไวท์และเอปสตัน แยกคนออกจากปัญหา และช่วยให้ผู้รับบริการเขียนเรื่องราวชีวิตใหม่"], ["ทฤษฎีและแนวการปฏิบัติ", "การบำบัดแบบยึดผู้รับบริการเป็นศูนย์กลาง", "Person-centered Approach", "แนวคิดของคาร์ล โรเจอร์ส เน้นการยอมรับอย่างไม่มีเงื่อนไข ความจริงใจ และความเข้าใจความรู้สึก"], ["ทฤษฎีและแนวการปฏิบัติ", "ลำดับขั้นความต้องการของมาสโลว์", "Maslow Hierarchy of Needs", "ความต้องการ 5 ขั้น คือ ร่างกาย ความปลอดภัย ความรักและการเป็นส่วนหนึ่ง การได้รับการยอมรับ และการพัฒนาตนเองเต็มศักยภาพ"], ["ทฤษฎีและแนวการปฏิบัติ", "ทฤษฎีพัฒนาการทางจิตสังคมของอีริคสัน", "Erikson Psychosocial Stages", "พัฒนาการ 8 ขั้นตลอดชีวิต แต่ละขั้นมีภาวะวิกฤตที่ต้องผ่าน เช่น วัยรุ่นต้องค้นหาอัตลักษณ์ของตนเอง"], ["ทฤษฎีและแนวการปฏิบัติ", "ทฤษฎีความผูกพัน", "Attachment Theory", "แนวคิดของโบลบี ความผูกพันระหว่างเด็กกับผู้เลี้ยงดูในช่วงแรกของชีวิต ส่งผลต่อความสัมพันธ์ในอนาคต"], ["ทฤษฎีและแนวการปฏิบัติ", "การดูแลที่คำนึงถึงบาดแผลทางใจ", "Trauma-informed Care", "การให้บริการที่ตระหนักว่าผู้รับบริการอาจเคยผ่านเหตุการณ์รุนแรง เน้นความปลอดภัย ความไว้วางใจ และไม่ซ้ำเติม"], ["ทฤษฎีและแนวการปฏิบัติ", "การสัมภาษณ์เพื่อสร้างแรงจูงใจ", "Motivational Interviewing", "แนวคิดของมิลเลอร์และโรลนิก ช่วยให้ผู้รับบริการค้นพบเหตุผลของตนเองในการเปลี่ยนพฤติกรรม ใช้มากในงานยาเสพติด"], ["การทำงานกลุ่มและชุมชน", "ขั้นตอนพัฒนากลุ่มของทักแมน", "Tuckman Stages", "ขั้นตอนของกลุ่ม คือ ขั้นก่อตัว ขั้นขัดแย้ง ขั้นสร้างบรรทัดฐาน ขั้นปฏิบัติงาน และขั้นยุติกลุ่ม"], ["การทำงานกลุ่มและชุมชน", "พลวัตกลุ่ม", "Group Dynamics", "ปฏิสัมพันธ์และแรงที่เกิดขึ้นในกลุ่ม เช่น บทบาท บรรทัดฐาน ความเป็นอันหนึ่งอันเดียวกัน และความขัดแย้ง"], ["การทำงานกลุ่มและชุมชน", "กลุ่มช่วยเหลือตนเอง", "Self-help Group", "กลุ่มของคนที่เผชิญปัญหาคล้ายกัน มาแลกเปลี่ยนประสบการณ์และให้กำลังใจกันเอง เช่น กลุ่มผู้ดูแลผู้ป่วย"], ["การทำงานกลุ่มและชุมชน", "กลุ่มบำบัด", "Therapeutic Group", "กลุ่มที่มีผู้นำกลุ่มเป็นผู้เชี่ยวชาญ ใช้กระบวนการกลุ่มช่วยแก้ปัญหาด้านจิตใจและพฤติกรรม"], ["การทำงานกลุ่มและชุมชน", "กลุ่มให้ความรู้", "Educational Group", "กลุ่มที่เน้นให้ข้อมูลและทักษะ เช่น กลุ่มเตรียมความพร้อมผู้ปกครองหรือกลุ่มให้ความรู้เรื่องโรค"], ["การทำงานกลุ่มและชุมชน", "ผู้อำนวยความสะดวกกลุ่ม", "Group Facilitator", "ผู้ช่วยให้กลุ่มดำเนินไปได้ดี ดูแลบรรยากาศ ให้ทุกคนมีส่วนร่วม และพากลุ่มไปสู่เป้าหมาย"], ["การทำงานกลุ่มและชุมชน", "การพัฒนาชุมชนท้องถิ่น", "Locality Development", "ตัวแบบแรกของรอธแมน เน้นให้คนในชุมชนรวมตัว มีส่วนร่วม และช่วยเหลือตนเอง"], ["การทำงานกลุ่มและชุมชน", "การวางแผนสังคม", "Social Planning", "ตัวแบบที่สองของรอธแมน ใช้ข้อมูลและผู้เชี่ยวชาญวางแผนแก้ปัญหาของชุมชนอย่างเป็นระบบ"], ["การทำงานกลุ่มและชุมชน", "การเคลื่อนไหวทางสังคม", "Social Action", "ตัวแบบที่สามของรอธแมน รวมพลังกลุ่มที่เสียเปรียบเพื่อเรียกร้องการเปลี่ยนแปลงอำนาจและทรัพยากรในสังคม"], ["การทำงานกลุ่มและชุมชน", "การมีส่วนร่วมของชุมชน", "Community Participation", "การให้คนในชุมชนร่วมคิด ร่วมตัดสินใจ ร่วมทำ และร่วมรับผลประโยชน์ในการแก้ปัญหาของตนเอง"], ["การทำงานกลุ่มและชุมชน", "แผนชุมชน", "Community Plan", "แผนที่คนในชุมชนร่วมกันจัดทำจากข้อมูลและปัญหาของตนเอง เพื่อใช้พัฒนาชุมชนและของบประมาณ"], ["การทำงานกลุ่มและชุมชน", "ผู้นำชุมชน", "Community Leader", "บุคคลที่คนในชุมชนยอมรับ ทั้งผู้นำแบบทางการ เช่น ผู้ใหญ่บ้าน และผู้นำตามธรรมชาติ เช่น ผู้อาวุโสหรือพระ"], ["การทำงานกลุ่มและชุมชน", "เครือข่ายทางสังคม", "Social Network", "ความสัมพันธ์ระหว่างบุคคล กลุ่ม และองค์กรที่ช่วยเหลือเกื้อกูลกัน เป็นแหล่งสนับสนุนสำคัญของผู้รับบริการ"], ["การทำงานกลุ่มและชุมชน", "การระดมทรัพยากร", "Resource Mobilization", "การรวบรวมคน เงิน ความรู้ และสิ่งของจากหลายแหล่ง เพื่อใช้แก้ปัญหาหรือพัฒนาชุมชน"], ["การทำงานกลุ่มและชุมชน", "การจัดเวทีประชาคม", "Community Forum", "การจัดประชุมให้คนในชุมชนมาแสดงความคิดเห็น แลกเปลี่ยนข้อมูล และตัดสินใจร่วมกัน"]];
function prAdd(){try{if(CARDS.some(function(c){return c.t==='proc'}))return;PR_CARDS.forEach(function(r,i){CARDS.push({id:'pr'+(i+1),t:'proc',term:r[1],en:r[2],def:r[3],g:r[0]})})}catch(e){console.warn('pr',e)}}
var HS_CARDS=[["ความหมายและความสำคัญ", "สังคมสงเคราะห์", "Social Work", "วิชาชีพที่ช่วยให้บุคคล ครอบครัว กลุ่ม และชุมชนแก้ปัญหาและพัฒนาความสามารถในการทำหน้าที่ทางสังคม โดยใช้ความรู้ ทักษะ และค่านิยมทางวิชาชีพ"], ["ความหมายและความสำคัญ", "นักสังคมสงเคราะห์", "Social Worker", "ผู้ที่ผ่านการศึกษาด้านสังคมสงเคราะห์ ทำหน้าที่ช่วยเหลือผู้รับบริการตามหลักวิชาและจรรยาบรรณ ในไทยต้องได้รับใบอนุญาตจากสภาวิชาชีพจึงประกอบวิชาชีพได้"], ["ความหมายและความสำคัญ", "สวัสดิการสังคม", "Social Welfare", "ระบบบริการที่รัฐและสังคมจัดให้ประชาชนมีความมั่นคงในชีวิต ทั้งด้านการศึกษา สุขภาพ ที่อยู่อาศัย รายได้ และบริการสังคม สังคมสงเคราะห์เป็นวิชาชีพหลักที่ทำงานในระบบนี้"], ["ความหมายและความสำคัญ", "การทำหน้าที่ทางสังคม", "Social Functioning", "ความสามารถของบุคคลในการทำบทบาทของตนในสังคมและตอบสนองความต้องการพื้นฐานได้ เป็นจุดเน้นที่ทำให้สังคมสงเคราะห์ต่างจากวิชาชีพอื่น"], ["ความหมายและความสำคัญ", "ปัญหาสังคม", "Social Problem", "สภาพการณ์ที่คนจำนวนมากเห็นว่าเป็นผลเสียต่อสังคมและควรร่วมกันแก้ไข เช่น ความยากจน ยาเสพติด และความรุนแรงในครอบครัว"], ["ความหมายและความสำคัญ", "ความยุติธรรมทางสังคม", "Social Justice", "การที่ทุกคนได้รับสิทธิ โอกาส และทรัพยากรอย่างเป็นธรรม เป็นคุณค่าหลักที่วิชาชีพสังคมสงเคราะห์ยึดถือ"], ["ความหมายและความสำคัญ", "ศักดิ์ศรีความเป็นมนุษย์", "Human Dignity", "คุณค่าที่ติดตัวมนุษย์ทุกคนตั้งแต่เกิด ไม่ขึ้นกับฐานะ เชื้อชาติ หรือพฤติกรรม เป็นพื้นฐานของการเคารพผู้รับบริการ"], ["ความหมายและความสำคัญ", "จรรยาบรรณวิชาชีพ", "Code of Ethics", "หลักความประพฤติที่ผู้ประกอบวิชาชีพต้องยึดถือ ใช้กำกับการตัดสินใจและปกป้องผู้รับบริการ"], ["ความหมายและความสำคัญ", "คุณลักษณะของวิชาชีพ", "Attributes of a Profession", "แนวคิดของกรีนวูดปี 2500 ระบุว่าวิชาชีพต้องมีองค์ความรู้เชิงทฤษฎี อำนาจทางวิชาชีพ การยอมรับจากสังคม จรรยาบรรณ และวัฒนธรรมทางวิชาชีพ"], ["ความหมายและความสำคัญ", "แนวคิดสวัสดิการแบบส่วนที่เหลือ", "Residual Conception", "แนวคิดว่ารัฐควรช่วยเหลือเฉพาะเมื่อครอบครัวและตลาดล้มเหลว เป็นการช่วยแบบชั่วคราว เสนอโดยวิเลนสกีและเลอโบ"], ["ความหมายและความสำคัญ", "แนวคิดสวัสดิการแบบสถาบัน", "Institutional Conception", "แนวคิดว่าสวัสดิการเป็นหน้าที่ปกติของสังคมสมัยใหม่ ทุกคนควรได้รับเป็นสิทธิ ไม่ใช่การสงเคราะห์คนที่ล้มเหลว"], ["ความหมายและความสำคัญ", "การเปลี่ยนจากการสงเคราะห์สู่การพัฒนา", "From Relief to Development", "การเปลี่ยนจุดเน้นจากการให้ของช่วยเหลือเฉพาะหน้า ไปสู่การเสริมพลังให้ผู้รับบริการพึ่งตนเองได้"], ["ความหมายและความสำคัญ", "การป้องกันปัญหาสังคม", "Prevention", "บทบาทของสังคมสงเคราะห์ในการลดปัจจัยเสี่ยงก่อนปัญหาเกิด ควบคู่กับการแก้ไขและการฟื้นฟู"], ["ความหมายและความสำคัญ", "ความรับผิดชอบร่วมกัน", "Collective Responsibility", "หลักการว่าคนในสังคมต้องรับผิดชอบต่อกันและต่อสิ่งแวดล้อม เป็นหนึ่งในหลักการของนิยามสากลปี 2557"], ["รากฐานการช่วยเหลือยุคแรก", "การกุศล", "Charity", "การช่วยเหลือผู้ยากไร้ด้วยความเมตตา มักมีรากจากคำสอนทางศาสนา เป็นจุดเริ่มต้นของการช่วยเหลือก่อนจะเป็นวิชาชีพ"], ["รากฐานการช่วยเหลือยุคแรก", "การให้ทานในพระพุทธศาสนา", "Dana", "การให้เพื่อลดความเห็นแก่ตัวและช่วยเหลือผู้อื่น เป็นรากฐานของการช่วยเหลือกันในสังคมไทย"], ["รากฐานการช่วยเหลือยุคแรก", "ซะกาต", "Zakat", "การบริจาคทรัพย์ตามหลักศาสนาอิสลาม เป็นหน้าที่ของมุสลิมที่มีทรัพย์ถึงเกณฑ์ เพื่อช่วยผู้ยากไร้และผู้ขัดสน"], ["รากฐานการช่วยเหลือยุคแรก", "การช่วยเหลือตามหลักคริสต์ศาสนา", "Christian Charity", "การช่วยคนจน คนป่วย และเด็กกำพร้าผ่านโบสถ์และอาราม เป็นระบบช่วยเหลือหลักในยุโรปยุคกลาง"], ["รากฐานการช่วยเหลือยุคแรก", "ระบบเครือญาติ", "Kinship System", "การที่ญาติพี่น้องดูแลกันเองเมื่อมีปัญหา เป็นแหล่งช่วยเหลือแรกของสังคมเกษตรก่อนมีบริการของรัฐ"], ["รากฐานการช่วยเหลือยุคแรก", "การช่วยเหลือแบบไม่เป็นทางการ", "Informal Help", "ความช่วยเหลือจากครอบครัว เพื่อนบ้าน และวัด ที่ไม่มีระบบหรือกฎหมายรองรับ"], ["รากฐานการช่วยเหลือยุคแรก", "การช่วยเหลือแบบเป็นทางการ", "Formal Help", "ความช่วยเหลือที่มีหน่วยงาน กฎหมาย และผู้รับผิดชอบชัดเจน เกิดขึ้นเมื่อสังคมซับซ้อนขึ้น"], ["รากฐานการช่วยเหลือยุคแรก", "การปฏิวัติอุตสาหกรรม", "Industrial Revolution", "การเปลี่ยนจากเกษตรสู่โรงงานในอังกฤษช่วงศตวรรษที่ 18 ทำให้เกิดการย้ายเข้าเมือง ความยากจน และปัญหาสังคมจำนวนมาก"], ["รากฐานการช่วยเหลือยุคแรก", "การเติบโตของเมือง", "Urbanization", "การที่คนย้ายจากชนบทเข้าเมือง ทำให้ระบบเครือญาติอ่อนแอลง และเกิดชุมชนแออัด"], ["รากฐานการช่วยเหลือยุคแรก", "กฎหมายแรงงานปี 1349", "Statute of Labourers", "กฎหมายอังกฤษหลังกาฬโรคระบาด ห้ามขอทานที่ทำงานได้และควบคุมค่าแรง ถือเป็นกฎหมายแรกที่แยกคนจนที่ทำงานได้ออกจากคนที่ทำงานไม่ได้"], ["รากฐานการช่วยเหลือยุคแรก", "กาฬโรค", "Black Death", "โรคระบาดในยุโรปกลางศตวรรษที่ 14 ทำให้แรงงานขาดแคลนและรัฐเริ่มเข้ามาควบคุมเรื่องแรงงานและความยากจน"], ["รากฐานการช่วยเหลือยุคแรก", "การยุบอาราม", "Dissolution of the Monasteries", "การที่พระเจ้าเฮนรีที่ 8 ยุบอารามในอังกฤษ ทำให้ระบบช่วยเหลือคนจนของศาสนาหายไป รัฐจึงต้องรับภาระแทน"], ["รากฐานการช่วยเหลือยุคแรก", "คนจนที่สมควรได้รับความช่วยเหลือ", "Deserving Poor", "คนที่จนเพราะเหตุสุดวิสัย เช่น ผู้สูงอายุ คนพิการ และเด็กกำพร้า สังคมยุคนั้นเห็นว่าควรช่วย"], ["รากฐานการช่วยเหลือยุคแรก", "คนจนที่ไม่สมควรได้รับความช่วยเหลือ", "Undeserving Poor", "คนที่ทำงานได้แต่ไม่ทำ สังคมยุคนั้นมองว่าจนเพราะขี้เกียจ จึงต้องถูกบังคับให้ทำงาน"], ["ความเป็นมาในอังกฤษและยุโรป", "กฎหมายคนจนสมัยพระนางเอลิซาเบธ", "Elizabethan Poor Law 1601", "กฎหมายอังกฤษปี 2144 ให้แต่ละตำบลรับผิดชอบคนจนในพื้นที่ แบ่งคนจนเป็น 3 กลุ่ม ถือเป็นต้นแบบของการช่วยเหลือโดยรัฐ"], ["ความเป็นมาในอังกฤษและยุโรป", "คนจนที่ร่างกายแข็งแรง", "Able-bodied Poor", "กลุ่มแรกตามกฎหมายปี 1601 ถูกส่งไปทำงานในสถานที่ทำงาน ถ้าปฏิเสธจะถูกลงโทษ"], ["ความเป็นมาในอังกฤษและยุโรป", "คนจนที่ช่วยตนเองไม่ได้", "Impotent Poor", "กลุ่มที่สองตามกฎหมายปี 1601 คือ ผู้สูงอายุ คนป่วย และคนพิการ ได้รับการดูแลในสถานสงเคราะห์หรือที่บ้าน"], ["ความเป็นมาในอังกฤษและยุโรป", "เด็กที่ต้องพึ่งพิง", "Dependent Children", "กลุ่มที่สามตามกฎหมายปี 1601 คือ เด็กกำพร้าและเด็กที่ครอบครัวเลี้ยงไม่ได้ ถูกส่งไปฝึกงานกับครอบครัวอื่น"], ["ความเป็นมาในอังกฤษและยุโรป", "ระบบสปีนแฮมแลนด์", "Speenhamland System", "ระบบปี 2338 ช่วยเสริมค่าแรงให้คนงานรายได้ต่ำตามราคาขนมปังและจำนวนบุตร ถือเป็นต้นแบบของการประกันรายได้ขั้นต่ำ"], ["ความเป็นมาในอังกฤษและยุโรป", "กฎหมายคนจนฉบับแก้ไขปี 1834", "Poor Law Amendment Act 1834", "กฎหมายที่ยกเลิกการช่วยเหลือที่บ้าน ให้คนจนที่ทำงานได้ต้องเข้าโรงงานสงเคราะห์เท่านั้น"], ["ความเป็นมาในอังกฤษและยุโรป", "โรงงานสงเคราะห์", "Workhouse", "สถานที่ให้คนจนอยู่และทำงานแลกที่พักและอาหาร สภาพความเป็นอยู่ถูกทำให้ลำบาก เพื่อไม่ให้คนอยากมาพึ่ง"], ["ความเป็นมาในอังกฤษและยุโรป", "หลักความด้อยกว่า", "Less Eligibility", "หลักว่าความช่วยเหลือที่คนจนได้ ต้องแย่กว่าชีวิตของคนงานรายได้ต่ำสุด เป็นหัวใจของกฎหมายปี 1834"], ["ความเป็นมาในอังกฤษและยุโรป", "โทมัส ชาลเมอร์ส", "Thomas Chalmers", "นักบวชชาวสกอตแลนด์ จัดการช่วยเหลือคนจนในกลาสโกว์ด้วยการแบ่งเขตและเยี่ยมบ้าน เป็นต้นแบบของการศึกษาข้อเท็จจริงรายบุคคล"], ["ความเป็นมาในอังกฤษและยุโรป", "ระบบเอลเบอร์เฟลด์", "Elberfeld System", "ระบบช่วยเหลือคนจนในเยอรมนีปี 2395 แบ่งเมืองเป็นเขตเล็ก ให้อาสาสมัครดูแลไม่กี่ครอบครัวและเยี่ยมบ้านสม่ำเสมอ"], ["ความเป็นมาในอังกฤษและยุโรป", "สมาคมจัดระเบียบการกุศล", "Charity Organization Society", "ตั้งที่ลอนดอนปี 2412 ประสานองค์กรการกุศลไม่ให้ช่วยซ้ำซ้อน ใช้การสืบสวนรายกรณี เป็นรากฐานของงานรายบุคคล"], ["ความเป็นมาในอังกฤษและยุโรป", "ทอยน์บีฮอลล์", "Toynbee Hall", "บ้านสงเคราะห์แห่งแรก ตั้งในลอนดอนปี 2427 โดยซามูเอล บาร์เน็ตต์ ให้นักศึกษามหาวิทยาลัยมาอยู่ร่วมกับคนจนในชุมชน"], ["ความเป็นมาในอังกฤษและยุโรป", "ประกันสังคมของบิสมาร์ก", "Bismarck Social Insurance", "ระบบประกันสุขภาพ อุบัติเหตุ และชราภาพที่เยอรมนีเริ่มช่วงทศวรรษ 1880 เป็นระบบประกันสังคมแห่งแรกของโลก"], ["ความเป็นมาในอังกฤษและยุโรป", "รายงานเบเวอริดจ์", "Beveridge Report", "รายงานปี 2485 ในอังกฤษ เสนอระบบสวัสดิการครอบคลุมตั้งแต่เกิดจนตาย เพื่อขจัด 5 ปีศาจร้าย เป็นรากฐานของรัฐสวัสดิการอังกฤษ"], ["ความเป็นมาในอังกฤษและยุโรป", "ปีศาจร้าย 5 ตัว", "Five Giants", "ปัญหาสังคม 5 ด้านในรายงานเบเวอริดจ์ คือ ความขัดสน โรคภัย ความไม่รู้ ความสกปรก และความเกียจคร้าน"], ["ความเป็นมาในสหรัฐอเมริกา", "สมาคมจัดระเบียบการกุศลในอเมริกา", "American COS", "ตั้งครั้งแรกที่เมืองบัฟฟาโลปี 2420 โดยสตีเฟน ฮัมฟรีส์ เกิร์ทเทน แล้วขยายไปหลายเมือง"], ["ความเป็นมาในสหรัฐอเมริกา", "ผู้เยี่ยมเยียนฉันมิตร", "Friendly Visitors", "อาสาสมัครของสมาคมจัดระเบียบการกุศล ไปเยี่ยมบ้านคนจนเพื่อให้คำแนะนำ เป็นต้นแบบของนักสังคมสงเคราะห์รายบุคคล"], ["ความเป็นมาในสหรัฐอเมริกา", "ขบวนการบ้านสงเคราะห์", "Settlement House Movement", "แนวทางที่ผู้ช่วยเหลือเข้าไปอยู่ในชุมชนคนจน ทำงานด้านการศึกษาและปฏิรูปสังคม เป็นรากฐานของงานกลุ่มและงานชุมชน"], ["ความเป็นมาในสหรัฐอเมริกา", "ฮัลล์เฮาส์", "Hull House", "บ้านสงเคราะห์ที่ชิคาโก ตั้งปี 2432 โดยเจน แอดดัมส์และเอลเลน เกตส์ สตาร์ ให้บริการผู้อพยพและผลักดันกฎหมายแรงงานเด็ก"], ["ความเป็นมาในสหรัฐอเมริกา", "เจน แอดดัมส์", "Jane Addams", "ผู้ก่อตั้งฮัลล์เฮาส์ นักปฏิรูปสังคมและนักสันติภาพ ได้รับรางวัลโนเบลสาขาสันติภาพปี 2474"], ["ความเป็นมาในสหรัฐอเมริกา", "แมรี ริชมอนด์", "Mary Richmond", "ผู้วางรากฐานงานรายบุคคล เขียนหนังสือ Social Diagnosis ปี 2460 และ What Is Social Case Work ปี 2465"], ["ความเป็นมาในสหรัฐอเมริกา", "หนังสือ Social Diagnosis", "Social Diagnosis", "ตำราของแมรี ริชมอนด์ปี 2460 อธิบายการเก็บหลักฐานทางสังคมและการวินิจฉัย ทำให้งานรายบุคคลเป็นระบบและสอนได้"], ["ความเป็นมาในสหรัฐอเมริกา", "การกุศลเชิงวิทยาศาสตร์", "Scientific Charity", "แนวคิดการกุศลเชิงวิทยาศาสตร์ ใช้การสืบสวน การบันทึก และการประสานงาน แทนการแจกของโดยไม่ตรวจสอบ"], ["ความเป็นมาในสหรัฐอเมริกา", "โรงเรียนการกุศลนิวยอร์ก", "New York School of Philanthropy", "จุดเริ่มต้นการศึกษาสังคมสงเคราะห์อย่างเป็นทางการ เริ่มจากหลักสูตรภาคฤดูร้อนปี 2441 ต่อมาเป็นคณะสังคมสงเคราะห์ของมหาวิทยาลัยโคลัมเบีย"], ["ความเป็นมาในสหรัฐอเมริกา", "คำถามของเฟล็กซ์เนอร์", "Flexner Report 1915", "อับราฮัม เฟล็กซ์เนอร์บรรยายปี 2458 ว่าสังคมสงเคราะห์ยังไม่ใช่วิชาชีพเต็มตัว กระตุ้นให้วงการสร้างองค์ความรู้และหลักสูตร"], ["ความเป็นมาในสหรัฐอเมริกา", "การประชุมมิลฟอร์ด", "Milford Conference", "การประชุมช่วงปี 2466 ถึง 2472 สรุปว่างานรายบุคคลมีหลักร่วมกันไม่ว่าทำงานในสถานที่ใด"], ["ความเป็นมาในสหรัฐอเมริกา", "อิทธิพลของจิตวิเคราะห์", "Psychiatric Influence", "ช่วงทศวรรษ 1920 แนวคิดของฟรอยด์เข้ามามีผลมาก ทำให้งานรายบุคคลหันไปเน้นจิตใจภายในของผู้รับบริการ"], ["ความเป็นมาในสหรัฐอเมริกา", "สำนักวินิจฉัยกับสำนักหน้าที่", "Diagnostic and Functional Schools", "สองแนวคิดงานรายบุคคลในอเมริกา สำนักวินิจฉัยอิงฟรอยด์ ส่วนสำนักหน้าที่อิงอ็อตโต แรงก์ และเน้นหน้าที่ของหน่วยงาน"], ["ความเป็นมาในสหรัฐอเมริกา", "นโยบายนิวดีล", "New Deal", "นโยบายของประธานาธิบดีแฟรงคลิน รูสเวลต์ แก้วิกฤตเศรษฐกิจตกต่ำครั้งใหญ่ ทำให้รัฐเข้ามามีบทบาทด้านสวัสดิการมากขึ้น"], ["ความเป็นมาในสหรัฐอเมริกา", "กฎหมายประกันสังคมของสหรัฐ", "Social Security Act 1935", "กฎหมายปี 2478 วางระบบบำนาญชราภาพ ประกันการว่างงาน และความช่วยเหลือแก่ครอบครัวที่มีเด็ก"], ["ความเป็นมาในสหรัฐอเมริกา", "สมาคมนักสังคมสงเคราะห์แห่งชาติ", "NASW", "สมาคมวิชาชีพของสหรัฐ ตั้งปี 2498 จากการรวมสมาคมย่อยหลายแห่ง และเป็นผู้ออกจรรยาบรรณนักสังคมสงเคราะห์ของอเมริกา"], ["ความเป็นมาในประเทศไทย", "ระฆังหน้าประตูวังสมัยสุโขทัย", "Sukhothai Bell", "ศิลาจารึกพ่อขุนรามคำแหงกล่าวถึงการให้ราษฎรที่เดือดร้อนมาสั่นกระดิ่งร้องทุกข์ได้ แสดงบทบาทผู้ปกครองในการดูแลราษฎร"], ["ความเป็นมาในประเทศไทย", "วัดกับการช่วยเหลือ", "Temple as Welfare Center", "วัดเป็นทั้งโรงเรียน ที่พึ่งของคนยากไร้ สถานพยาบาล และที่ประชุมของชุมชนไทยมาแต่โบราณ"], ["ความเป็นมาในประเทศไทย", "โรงทาน", "Alms House", "สถานที่แจกอาหารและสิ่งของแก่ผู้ยากไร้ พระมหากษัตริย์และผู้มีฐานะจัดตั้งในโอกาสต่าง ๆ"], ["ความเป็นมาในประเทศไทย", "การเลิกทาส", "Abolition of Slavery", "รัชกาลที่ 5 ทรงทยอยเลิกทาส และตราพระราชบัญญัติเลิกทาสใน ร.ศ.124 ถือเป็นการปฏิรูปสังคมครั้งสำคัญ"], ["ความเป็นมาในประเทศไทย", "โรงศิริราชพยาบาล", "Siriraj Hospital", "โรงพยาบาลแห่งแรกที่รัฐตั้งขึ้นในสมัยรัชกาลที่ 5 ปี 2431 เป็นจุดเริ่มต้นของบริการสุขภาพแบบตะวันตก"], ["ความเป็นมาในประเทศไทย", "สภาอุณาโลมแดง", "Red Unalom Society", "ตั้งปี 2436 ช่วงวิกฤต ร.ศ.112 เพื่อช่วยทหารบาดเจ็บ ต่อมาเปลี่ยนชื่อเป็นสภากาชาดสยามและสภากาชาดไทย"], ["ความเป็นมาในประเทศไทย", "สภากาชาดไทย", "Thai Red Cross Society", "องค์กรมนุษยธรรมที่พัฒนามาจากสภาอุณาโลมแดง ทำงานด้านบรรเทาทุกข์ การแพทย์ และการบริจาคโลหิต"], ["ความเป็นมาในประเทศไทย", "กรมประชาสงเคราะห์", "Department of Public Welfare", "หน่วยงานสวัสดิการสังคมของรัฐแห่งแรก ตั้งปี 2483 สังกัดกระทรวงมหาดไทย ดูแลผู้ยากไร้ เด็ก และผู้ประสบภัย"], ["ความเป็นมาในประเทศไทย", "กรมการพัฒนาชุมชน", "Community Development Department", "หน่วยงานที่ตั้งขึ้นเพื่อส่งเสริมให้ชุมชนพึ่งตนเองได้ ทำงานพัฒนาชนบทควบคู่กับงานสงเคราะห์"], ["ความเป็นมาในประเทศไทย", "กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์", "Ministry of Social Development and Human Security", "กระทรวงที่ตั้งปี 2545 จากการปฏิรูประบบราชการ รับงานสวัสดิการสังคมจากกรมประชาสงเคราะห์เดิม"], ["ความเป็นมาในประเทศไทย", "สภาสังคมสงเคราะห์แห่งประเทศไทย", "National Council of Social Welfare of Thailand", "องค์กรในพระบรมราชูปถัมภ์ ประสานงานองค์กรสวัสดิการภาคเอกชนทั่วประเทศ"], ["ความเป็นมาในประเทศไทย", "มูลนิธิและองค์กรสาธารณประโยชน์", "Foundations and NGOs", "องค์กรภาคเอกชนที่ช่วยเหลือกลุ่มเปราะบาง ทำงานเสริมกับรัฐ มีบทบาทมากในงานเด็ก สตรี และผู้พิการ"], ["ความเป็นมาในประเทศไทย", "งานสังคมสงเคราะห์ทางการแพทย์ในไทย", "Medical Social Work in Thailand", "การจัดนักสังคมสงเคราะห์ในโรงพยาบาลเพื่อดูแลปัญหาสังคมของผู้ป่วย เป็นสาขาที่เติบโตเร็วในไทย"], ["การพัฒนาวิชาชีพในประเทศไทย", "การเรียนสังคมสงเคราะห์ในระดับมหาวิทยาลัย", "Social Work Education", "การผลิตนักสังคมสงเคราะห์ในไทยเริ่มที่มหาวิทยาลัยธรรมศาสตร์ ก่อนขยายไปมหาวิทยาลัยอื่น"], ["การพัฒนาวิชาชีพในประเทศไทย", "คณะสังคมสงเคราะห์ศาสตร์ ธรรมศาสตร์", "Faculty of Social Administration", "สถานศึกษาสังคมสงเคราะห์แห่งแรกของไทย เริ่มเปิดสอนช่วงปี 2497 ต่อมายกฐานะเป็นคณะ"], ["การพัฒนาวิชาชีพในประเทศไทย", "การฝึกภาคปฏิบัติ", "Field Practicum", "การให้นักศึกษาฝึกงานในหน่วยงานจริงภายใต้การนิเทศ เป็นส่วนบังคับของหลักสูตรสังคมสงเคราะห์"], ["การพัฒนาวิชาชีพในประเทศไทย", "สมาคมนักสังคมสงเคราะห์แห่งประเทศไทย", "Social Workers Association of Thailand", "องค์กรวิชาชีพของนักสังคมสงเคราะห์ไทย ทำงานพัฒนาความรู้และผลักดันมาตรฐานวิชาชีพก่อนจะมีกฎหมายวิชาชีพ"], ["การพัฒนาวิชาชีพในประเทศไทย", "พระราชบัญญัติส่งเสริมการจัดสวัสดิการสังคม", "Social Welfare Promotion Act", "กฎหมายปี 2546 วางระบบการจัดสวัสดิการสังคมของไทย และกำหนดให้มีการพัฒนามาตรฐานผู้ปฏิบัติงานสังคมสงเคราะห์"], ["การพัฒนาวิชาชีพในประเทศไทย", "พระราชบัญญัติวิชาชีพสังคมสงเคราะห์", "Social Work Profession Act 2013", "กฎหมายปี 2556 ตั้งสภาวิชาชีพและกำหนดให้ผู้ประกอบวิชาชีพต้องมีใบอนุญาต ทำให้สังคมสงเคราะห์เป็นวิชาชีพตามกฎหมาย"], ["การพัฒนาวิชาชีพในประเทศไทย", "สภาวิชาชีพสังคมสงเคราะห์", "Social Work Professional Council", "องค์กรตามพระราชบัญญัติวิชาชีพปี 2556 ทำหน้าที่ออกใบอนุญาต กำกับจรรยาบรรณ และรับรองหลักสูตร"], ["การพัฒนาวิชาชีพในประเทศไทย", "ใบอนุญาตประกอบวิชาชีพ", "Professional License", "หนังสือที่สภาวิชาชีพออกให้ ผู้ถือใบอนุญาตเรียกว่านักสังคมสงเคราะห์รับอนุญาต ใช้อักษรย่อ สค.ร"], ["การพัฒนาวิชาชีพในประเทศไทย", "นักสังคมสงเคราะห์รับอนุญาต", "Licensed Social Worker", "ผู้ได้รับใบอนุญาตจากสภาวิชาชีพ มีทั้งระดับวิชาชีพ ระดับชำนาญการ และระดับเชี่ยวชาญ"], ["การพัฒนาวิชาชีพในประเทศไทย", "การรับรองหลักสูตร", "Curriculum Accreditation", "การที่สภาวิชาชีพตรวจและรับรองหลักสูตรของสถานศึกษา ผู้จบหลักสูตรที่รับรองจึงสอบใบอนุญาตได้"], ["การพัฒนาวิชาชีพในประเทศไทย", "การศึกษาต่อเนื่อง", "Continuing Professional Development", "การเก็บหน่วยการเรียนรู้หลังได้ใบอนุญาต เพื่อพัฒนาความรู้และใช้ต่ออายุใบอนุญาต"], ["การพัฒนาวิชาชีพในประเทศไทย", "สาขาการปฏิบัติงานในไทย", "Fields of Practice", "สาขาหลักของนักสังคมสงเคราะห์ไทย เช่น การแพทย์ เด็กและครอบครัว ยุติธรรม การศึกษา ผู้สูงอายุ และแรงงาน"], ["การพัฒนาวิชาชีพในประเทศไทย", "งานสังคมสงเคราะห์ในกระบวนการยุติธรรม", "Forensic Social Work", "งานในศาลเยาวชน สถานพินิจ และเรือนจำ รวมถึงการร่วมสอบปากคำเด็กตามกฎหมาย"], ["การพัฒนาวิชาชีพในประเทศไทย", "สังคมสงเคราะห์ในโรงเรียน", "School Social Work", "งานช่วยเหลือนักเรียนที่มีปัญหาครอบครัว พฤติกรรม หรือเสี่ยงหลุดออกนอกระบบการศึกษา"], ["วิชาชีพในระดับสากล", "สหพันธ์นักสังคมสงเคราะห์นานาชาติ", "IFSW", "องค์กรวิชาชีพระดับโลก ตั้งปี 2499 สืบต่อจากสำนักงานนักสังคมสงเคราะห์นานาชาติที่ตั้งในปารีสปี 2471"], ["วิชาชีพในระดับสากล", "สมาคมสถาบันการศึกษาสังคมสงเคราะห์นานาชาติ", "IASSW", "เครือข่ายสถานศึกษาสังคมสงเคราะห์ทั่วโลก ตั้งปี 2471 ทำงานร่วมกับสหพันธ์นักสังคมสงเคราะห์นานาชาติ"], ["วิชาชีพในระดับสากล", "สภาสวัสดิการสังคมระหว่างประเทศ", "ICSW", "องค์กรระหว่างประเทศที่ส่งเสริมนโยบายสวัสดิการสังคมและการพัฒนาสังคม ตั้งปี 2471"], ["วิชาชีพในระดับสากล", "นิยามสากลของวิชาชีพสังคมสงเคราะห์", "Global Definition of Social Work", "นิยามที่รับรองปี 2557 ระบุว่าสังคมสงเคราะห์ส่งเสริมการเปลี่ยนแปลงทางสังคม การพัฒนา ความเป็นอันหนึ่งอันเดียวกัน และการเสริมพลัง"], ["วิชาชีพในระดับสากล", "วันสังคมสงเคราะห์โลก", "World Social Work Day", "วันอังคารที่สามของเดือนมีนาคม จัดเพื่อเผยแพร่บทบาทของวิชาชีพทั่วโลก"], ["วิชาชีพในระดับสากล", "การเปลี่ยนแปลงทางสังคม", "Social Change", "เป้าหมายของวิชาชีพที่จะแก้โครงสร้างที่ทำให้เกิดความเหลื่อมล้ำ ไม่ได้ช่วยเฉพาะตัวบุคคล"], ["วิชาชีพในระดับสากล", "ความเคารพในความหลากหลาย", "Respect for Diversities", "หลักการในนิยามสากล ให้เคารพความแตกต่างด้านวัฒนธรรม เชื้อชาติ เพศ และความเชื่อ"], ["วิชาชีพในระดับสากล", "ความรู้ของชนพื้นถิ่น", "Indigenous Knowledge", "นิยามสากลปี 2557 ยอมรับว่าความรู้ท้องถิ่นเป็นฐานความรู้ของวิชาชีพ ไม่ใช่เฉพาะความรู้จากตะวันตก"], ["วิชาชีพในระดับสากล", "การเสริมพลัง", "Empowerment", "การช่วยให้ผู้รับบริการมีอำนาจควบคุมชีวิตตนเอง และเข้าถึงทรัพยากรที่ต้องการได้"], ["วิชาชีพในระดับสากล", "ผู้เอื้ออำนวย", "Enabler", "บทบาทที่ช่วยให้ผู้รับบริการเห็นทางเลือกและใช้ความสามารถของตนแก้ปัญหา"], ["วิชาชีพในระดับสากล", "ผู้เชื่อมโยงทรัพยากร", "Broker", "บทบาทที่เชื่อมผู้รับบริการเข้ากับบริการและหน่วยงานที่เหมาะสม"], ["วิชาชีพในระดับสากล", "ผู้ไกล่เกลี่ย", "Mediator", "บทบาทที่ช่วยคลี่คลายความขัดแย้งระหว่างผู้รับบริการกับครอบครัว หน่วยงาน หรือชุมชน"], ["วิชาชีพในระดับสากล", "ผู้ให้ความรู้", "Educator", "บทบาทที่ให้ข้อมูล สอนทักษะ และสร้างความเข้าใจแก่ผู้รับบริการและชุมชน"], ["วิชาชีพในระดับสากล", "ผู้ริเริ่มเปลี่ยนแปลง", "Initiator", "บทบาทที่ชี้ให้สังคมเห็นปัญหาที่ยังไม่มีใครสนใจ และเริ่มต้นหาทางแก้"]];
function hsAdd(){try{if(CARDS.some(function(c){return c.t==='hist'&&/^hs/.test(c.id)}))return;var old={};for(var i=CARDS.length-1;i>=0;i--){if(CARDS[i].t==='hist'){old[CARDS[i].term]=CARDS[i].id;CARDS.splice(i,1)}}HS_CARDS.forEach(function(r,i){CARDS.push({id:old[r[1]]||('hs'+(i+1)),t:'hist',term:r[1],en:r[2],def:r[3],g:r[0]})})}catch(e){console.warn('hs',e)}}
var PH_CARDS=[["ปรัชญาพื้นฐานของวิชาชีพ", "ปรัชญาสังคมสงเคราะห์", "Social Work Philosophy", "ความเชื่อพื้นฐานเกี่ยวกับมนุษย์และสังคมที่เป็นแกนของวิชาชีพ ใช้กำหนดค่านิยม หลักการ และวิธีการช่วยเหลือ"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความเชื่อในคุณค่าของมนุษย์", "Inherent Worth of the Person", "ความเชื่อว่ามนุษย์ทุกคนมีคุณค่าในตัวเอง ไม่ว่าจะมีฐานะ การศึกษา หรือพฤติกรรมอย่างไร"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความเชื่อในศักยภาพของมนุษย์", "Human Potential", "ความเชื่อว่ามนุษย์ทุกคนเปลี่ยนแปลงและพัฒนาได้ ถ้าได้รับโอกาสและการสนับสนุนที่เหมาะสม"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความเชื่อว่ามนุษย์ต้องการสังคม", "Social Nature of Humans", "ความเชื่อว่ามนุษย์เติบโตและมีความสุขได้ผ่านความสัมพันธ์กับผู้อื่น ปัญหาจึงต้องมองในบริบททางสังคม"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความเท่าเทียมของมนุษย์", "Egalitarianism", "ความเชื่อว่าทุกคนควรได้รับสิทธิและโอกาสเท่าเทียมกัน ไม่ถูกเลือกปฏิบัติ"], ["ปรัชญาพื้นฐานของวิชาชีพ", "มนุษยธรรม", "Humanitarianism", "การช่วยเหลือผู้อื่นด้วยความเมตตาและเคารพในความเป็นมนุษย์ เป็นแรงจูงใจดั้งเดิมของงานสังคมสงเคราะห์"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ประชาธิปไตย", "Democracy", "หลักที่ทุกคนมีสิทธิมีเสียงในเรื่องที่กระทบต่อชีวิตตน สะท้อนออกมาเป็นหลักการมีส่วนร่วมและการกำหนดตนเอง"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความรับผิดชอบต่อสังคม", "Social Responsibility", "ความเชื่อว่าบุคคลมีหน้าที่ต่อสังคม และสังคมก็มีหน้าที่ดูแลสมาชิกที่เปราะบาง"], ["ปรัชญาพื้นฐานของวิชาชีพ", "การพึ่งพาอาศัยกัน", "Interdependence", "ความเชื่อว่าบุคคลและสังคมต้องพึ่งพากัน ความเป็นอยู่ของคนหนึ่งกระทบต่อคนอื่นเสมอ"], ["ปรัชญาพื้นฐานของวิชาชีพ", "สิทธิในการกำหนดตนเอง", "Right to Self-determination", "ความเชื่อว่าคนแต่ละคนมีสิทธิตัดสินใจเรื่องชีวิตของตน ตราบที่ไม่ละเมิดสิทธิผู้อื่น"], ["ปรัชญาพื้นฐานของวิชาชีพ", "สิทธิในการได้รับบริการ", "Right to Services", "ความเชื่อว่าการได้รับความช่วยเหลือเป็นสิทธิของประชาชน ไม่ใช่ความกรุณาของผู้ให้"], ["ปรัชญาพื้นฐานของวิชาชีพ", "องค์รวม", "Holism", "การมองมนุษย์ทั้งร่างกาย จิตใจ สังคม และจิตวิญญาณ เชื่อมโยงกันและแยกจากกันไม่ได้"], ["ปรัชญาพื้นฐานของวิชาชีพ", "ความเป็นวิทยาศาสตร์และศิลปะ", "Science and Art of Social Work", "สังคมสงเคราะห์ใช้ความรู้เชิงวิทยาศาสตร์ควบคู่กับศิลปะในการสร้างสัมพันธภาพและใช้วิจารณญาณเฉพาะกรณี"], ["ปรัชญาพื้นฐานของวิชาชีพ", "สุขภาวะ", "Well-being", "สภาวะที่บุคคลมีความสุขและมีคุณภาพชีวิตที่ดีครบทุกด้าน เป็นเป้าหมายปลายทางของงานสังคมสงเคราะห์"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ค่านิยมทางวิชาชีพ", "Professional Values", "สิ่งที่วิชาชีพเห็นว่าดีและควรยึดถือ ใช้กำกับการตัดสินใจและพฤติกรรมของนักสังคมสงเคราะห์"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ค่านิยมหลัก 6 ประการของ NASW", "NASW Core Values", "การบริการ ความยุติธรรมทางสังคม ศักดิ์ศรีและคุณค่าของบุคคล ความสำคัญของสัมพันธภาพ ความซื่อตรง และความสามารถทางวิชาชีพ"], ["ค่านิยมและจริยธรรมวิชาชีพ", "การบริการ", "Service", "ค่านิยมว่าเป้าหมายหลักของนักสังคมสงเคราะห์คือช่วยผู้ที่ต้องการความช่วยเหลือ และแก้ปัญหาสังคม มาก่อนประโยชน์ส่วนตน"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ความซื่อตรง", "Integrity", "การทำงานอย่างซื่อสัตย์ รับผิดชอบ และสอดคล้องกับค่านิยมของวิชาชีพ"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ความสามารถทางวิชาชีพ", "Competence", "การทำงานในขอบเขตความรู้และทักษะของตน และพัฒนาความรู้อย่างต่อเนื่อง"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ความสำคัญของสัมพันธภาพ", "Importance of Human Relationships", "ค่านิยมว่าความสัมพันธ์ระหว่างคนเป็นเครื่องมือสำคัญของการเปลี่ยนแปลง"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ประเด็นขัดแย้งทางจริยธรรม", "Ethical Dilemma", "สถานการณ์ที่ค่านิยมหรือหน้าที่ทางวิชาชีพขัดกันเอง ทุกทางเลือกมีผลเสียบางอย่าง เช่น ระหว่างการรักษาความลับกับการปกป้องชีวิต"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ลำดับหลักจริยธรรมของดอลกอฟฟ์", "Ethical Principles Screen", "ลำดับใช้ตัดสินประเด็นขัดแย้งทางจริยธรรม 7 ข้อ เริ่มจากการปกป้องชีวิต ความเท่าเทียม อิสรภาพ ความเสียหายน้อยที่สุด คุณภาพชีวิต ความเป็นส่วนตัว และความจริง"], ["ค่านิยมและจริยธรรมวิชาชีพ", "การให้ความยินยอมโดยได้รับข้อมูล", "Informed Consent", "การที่ผู้รับบริการยินยอมหลังได้รับข้อมูลครบถ้วนเรื่องบริการ ความเสี่ยง และทางเลือก"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ความสัมพันธ์ซ้อน", "Dual Relationship", "การที่นักสังคมสงเคราะห์มีความสัมพันธ์กับผู้รับบริการมากกว่าบทบาททางวิชาชีพ เช่น เป็นเพื่อนหรือคู่ค้า ทำให้เสี่ยงต่อการเอาเปรียบ"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ขอบเขตทางวิชาชีพ", "Professional Boundaries", "เส้นแบ่งที่ทำให้สัมพันธภาพเป็นไปเพื่อประโยชน์ของผู้รับบริการ ไม่ล้ำเข้าเรื่องส่วนตัว"], ["ค่านิยมและจริยธรรมวิชาชีพ", "หน้าที่ในการเตือน", "Duty to Warn", "หน้าที่เปิดเผยข้อมูลเมื่อผู้รับบริการมีแนวโน้มทำร้ายผู้อื่นอย่างร้ายแรง มาจากคดีทาราซอฟของสหรัฐ"], ["ค่านิยมและจริยธรรมวิชาชีพ", "ผลประโยชน์ทับซ้อน", "Conflict of Interest", "สถานการณ์ที่ประโยชน์ส่วนตัวของนักสังคมสงเคราะห์อาจกระทบการตัดสินใจเพื่อผู้รับบริการ"], ["ค่านิยมและจริยธรรมวิชาชีพ", "การไม่ทำอันตราย", "Non-maleficence", "หลักว่าการช่วยเหลือต้องไม่ทำให้ผู้รับบริการเสียหายมากกว่าเดิม"], ["ค่านิยมและจริยธรรมวิชาชีพ", "การทำประโยชน์", "Beneficence", "หลักว่าการกระทำของผู้ช่วยเหลือต้องมุ่งให้เกิดผลดีต่อผู้รับบริการ"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "อรรถประโยชน์นิยม", "Utilitarianism", "แนวคิดของเบนแธมและมิลล์ ถือว่าการกระทำที่ถูกคือการกระทำที่ให้ประโยชน์สุขแก่คนจำนวนมากที่สุด"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "จริยศาสตร์หน้าที่นิยม", "Deontology", "แนวคิดของคานท์ ถือว่าความถูกผิดอยู่ที่การทำตามหน้าที่และหลักการ ไม่ได้ดูที่ผลลัพธ์"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "จริยศาสตร์คุณธรรม", "Virtue Ethics", "แนวคิดของอริสโตเติล เน้นการเป็นคนดีที่มีคุณธรรม มากกว่ากฎหรือผลลัพธ์"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "ทฤษฎีความยุติธรรมของรอลส์", "Rawls Theory of Justice", "แนวคิดว่าสังคมที่ยุติธรรมต้องจัดสรรทรัพยากรให้เป็นประโยชน์ต่อคนที่เสียเปรียบที่สุด ใช้อธิบายเหตุผลของสวัสดิการ"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "สัญญาประชาคม", "Social Contract", "แนวคิดของฮอบส์ ล็อก และรุสโซ ว่ารัฐเกิดจากการที่ประชาชนยอมสละสิทธิบางส่วนเพื่อแลกกับความคุ้มครอง"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "มนุษยนิยม", "Humanism", "แนวคิดที่ให้ความสำคัญกับคุณค่า ความสามารถ และเสรีภาพของมนุษย์เป็นศูนย์กลาง"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "อัตถิภาวนิยม", "Existentialism", "แนวคิดว่ามนุษย์มีเสรีภาพในการเลือกและต้องรับผิดชอบต่อการเลือกของตน ชีวิตมีความหมายตามที่ตนสร้าง"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "ปฏิบัตินิยม", "Pragmatism", "แนวคิดของดิวอี้และเจมส์ ตัดสินความรู้จากผลที่ใช้ได้จริง มีอิทธิพลต่อการทำงานแบบลงมือแก้ปัญหา"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "เสรีนิยม", "Liberalism", "แนวคิดที่เน้นเสรีภาพของปัจเจก ตลาด และการจำกัดบทบาทของรัฐ"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "สังคมนิยม", "Socialism", "แนวคิดที่เน้นความเท่าเทียมและให้รัฐหรือส่วนรวมจัดสรรทรัพยากร สนับสนุนสวัสดิการแบบถ้วนหน้า"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "ประชาธิปไตยสังคม", "Social Democracy", "แนวคิดที่ผสมเศรษฐกิจแบบตลาดเข้ากับรัฐสวัสดิการที่เข้มแข็ง เป็นต้นแบบของประเทศกลุ่มนอร์ดิก"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "ปัจเจกนิยม", "Individualism", "แนวคิดที่ให้ความสำคัญกับเสรีภาพและความรับผิดชอบของแต่ละคน มองว่าปัญหาเกิดจากตัวบุคคล"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "คติรวมหมู่", "Collectivism", "แนวคิดที่ให้ความสำคัญกับกลุ่มและส่วนรวมมากกว่าตัวบุคคล พบมากในสังคมเอเชีย"], ["ปรัชญาและจริยศาสตร์ตะวันตก", "สัมพัทธนิยมทางจริยธรรม", "Ethical Relativism", "แนวคิดว่าความถูกผิดขึ้นกับวัฒนธรรมและบริบท ไม่มีหลักสากลที่ใช้ได้ทุกที่"], ["หลักธรรมและแนวคิดแบบไทย", "พรหมวิหาร 4", "Four Sublime States", "หลักธรรมของผู้ช่วยเหลือ คือ เมตตา กรุณา มุทิตา และอุเบกขา ใช้อธิบายท่าทีของนักสังคมสงเคราะห์ได้"], ["หลักธรรมและแนวคิดแบบไทย", "เมตตา", "Loving-kindness", "ความปรารถนาให้ผู้อื่นมีความสุข"], ["หลักธรรมและแนวคิดแบบไทย", "กรุณา", "Compassion", "ความปรารถนาให้ผู้อื่นพ้นทุกข์ และลงมือช่วยเหลือ"], ["หลักธรรมและแนวคิดแบบไทย", "มุทิตา", "Sympathetic Joy", "ความยินดีเมื่อผู้อื่นได้ดี ไม่อิจฉา"], ["หลักธรรมและแนวคิดแบบไทย", "อุเบกขา", "Equanimity", "การวางใจเป็นกลาง ไม่ลำเอียง ใกล้เคียงกับการควบคุมอารมณ์ร่วมของนักสังคมสงเคราะห์"], ["หลักธรรมและแนวคิดแบบไทย", "สังคหวัตถุ 4", "Four Bases of Social Harmony", "หลักการสร้างความสัมพันธ์ที่ดีในสังคม คือ ทาน ปิยวาจา อัตถจริยา และสมานัตตตา"], ["หลักธรรมและแนวคิดแบบไทย", "อริยสัจ 4", "Four Noble Truths", "ทุกข์ สมุทัย นิโรธ และมรรค มีโครงคล้ายกระบวนการแก้ปัญหา คือ รู้ปัญหา หาสาเหตุ ตั้งเป้าหมาย และหาวิธี"], ["หลักธรรมและแนวคิดแบบไทย", "หลักกรรม", "Law of Karma", "ความเชื่อว่าการกระทำส่งผลต่อชีวิต บางครั้งทำให้คนยอมรับความทุกข์โดยไม่เรียกร้องสิทธิ ผู้ช่วยเหลือจึงต้องเข้าใจความเชื่อนี้"], ["หลักธรรมและแนวคิดแบบไทย", "ปรัชญาของเศรษฐกิจพอเพียง", "Sufficiency Economy Philosophy", "แนวพระราชดำริรัชกาลที่ 9 ประกอบด้วยความพอประมาณ ความมีเหตุผล และภูมิคุ้มกัน ภายใต้เงื่อนไขความรู้และคุณธรรม"], ["หลักธรรมและแนวคิดแบบไทย", "บวร", "Home Temple School", "แนวคิดความร่วมมือระหว่างบ้าน วัด และโรงเรียน เป็นฐานการพัฒนาชุมชนแบบไทย"], ["หลักธรรมและแนวคิดแบบไทย", "ระบบอุปถัมภ์", "Patronage System", "ความสัมพันธ์แบบผู้ใหญ่ดูแลผู้น้อยแลกกับความภักดี มีผลต่อการเข้าถึงบริการและสิทธิในสังคมไทย"], ["หลักธรรมและแนวคิดแบบไทย", "ความกตัญญูกตเวที", "Gratitude", "ค่านิยมไทยเรื่องการรู้คุณและตอบแทนบุพการี มีผลต่อการดูแลผู้สูงอายุในครอบครัว"], ["หลักธรรมและแนวคิดแบบไทย", "ชุมชนเข้มแข็ง", "Strong Community", "แนวคิดว่าชุมชนที่พึ่งตนเองได้ มีผู้นำ มีเครือข่าย และมีทุนของตน จะแก้ปัญหาได้ยั่งยืน"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีหน้าที่นิยม", "Structural Functionalism", "แนวคิดของดูร์กไฮม์และพาร์สันส์ มองสังคมเหมือนร่างกาย แต่ละส่วนทำหน้าที่เพื่อความสมดุล ปัญหาเกิดเมื่อบางส่วนทำหน้าที่ผิดปกติ"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีความขัดแย้ง", "Conflict Theory", "แนวคิดของมาร์กซ์ มองว่าสังคมเกิดจากการแย่งชิงอำนาจและทรัพยากร ปัญหาเกิดจากความไม่เท่าเทียมเชิงโครงสร้าง"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการปฏิสัมพันธ์เชิงสัญลักษณ์", "Symbolic Interactionism", "แนวคิดของมี้ดและบลูเมอร์ มองว่าคนสร้างความหมายต่อสิ่งต่าง ๆ ผ่านการปฏิสัมพันธ์กับผู้อื่น"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการตีตรา", "Labeling Theory", "แนวคิดว่าเมื่อสังคมติดป้ายให้ใครว่าเบี่ยงเบน คนนั้นมักยอมรับและทำตามป้ายนั้น"], ["ทฤษฎีทางสังคมวิทยา", "ตราบาป", "Stigma", "แนวคิดของกอฟฟ์แมน คุณลักษณะที่ทำให้คนถูกมองต่ำและถูกกีดกันจากสังคม เช่น ผู้ติดเชื้อเอชไอวีหรือผู้ป่วยจิตเวช"], ["ทฤษฎีทางสังคมวิทยา", "ภาวะไร้บรรทัดฐาน", "Anomie", "แนวคิดของดูร์กไฮม์ สภาพที่สังคมเปลี่ยนเร็วจนกฎเกณฑ์เดิมใช้ไม่ได้ ทำให้คนสับสนและเกิดปัญหาสังคม"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการแลกเปลี่ยนทางสังคม", "Social Exchange Theory", "แนวคิดว่าความสัมพันธ์ดำรงอยู่ได้เมื่อคนรู้สึกว่าได้รับคุ้มกับสิ่งที่ให้"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการเลือกอย่างมีเหตุผล", "Rational Choice Theory", "แนวคิดว่าคนตัดสินใจโดยชั่งน้ำหนักผลได้และผลเสีย แล้วเลือกทางที่คุ้มที่สุดสำหรับตน"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีบทบาท", "Role Theory", "แนวคิดว่าแต่ละคนมีบทบาทตามสถานภาพ ปัญหาเกิดเมื่อบทบาทขัดกัน ไม่ชัดเจน หรือมากเกินไป"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีทุนทางสังคม", "Social Capital Theory", "แนวคิดของพัทนัมและบูร์ดิเยอ ว่าเครือข่าย ความไว้วางใจ และบรรทัดฐานร่วมเป็นทุนที่ช่วยให้คนและชุมชนพัฒนาได้"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีอัตลักษณ์ทางสังคม", "Social Identity Theory", "แนวคิดของทาจเฟล ว่าคนนิยามตนเองจากกลุ่มที่สังกัด ทำให้เกิดการลำเอียงเข้าข้างกลุ่มตนและอคติต่อกลุ่มอื่น"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการเปลี่ยนแปลงทางสังคม", "Social Change Theory", "แนวคิดที่อธิบายว่าสังคมเปลี่ยนเพราะอะไร เช่น เทคโนโลยี เศรษฐกิจ หรือขบวนการทางสังคม"], ["ทฤษฎีทางสังคมวิทยา", "ทฤษฎีการพึ่งพิง", "Dependency Theory", "แนวคิดว่าประเทศกำลังพัฒนายากจนเพราะต้องพึ่งพาและถูกเอาเปรียบจากประเทศพัฒนาแล้ว"], ["ทฤษฎีทางสังคมวิทยา", "ความเหลื่อมล้ำทางสังคม", "Social Inequality", "การที่คนในสังคมเข้าถึงทรัพยากร โอกาส และอำนาจไม่เท่ากัน ตามชนชั้น เพศ หรือพื้นที่"], ["ทฤษฎีทางสังคมวิทยา", "การกีดกันทางสังคม", "Social Exclusion", "กระบวนการที่ทำให้บางกลุ่มถูกผลักออกจากการมีส่วนร่วมทางเศรษฐกิจ สังคม และการเมือง"], ["ทฤษฎีทางสังคมวิทยา", "การขัดเกลาทางสังคม", "Socialization", "กระบวนการที่คนเรียนรู้ค่านิยม บรรทัดฐาน และบทบาทจากครอบครัว โรงเรียน และสังคม"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ทฤษฎีเชิงวิพากษ์", "Critical Theory", "แนวคิดที่ตั้งคำถามกับโครงสร้างอำนาจในสังคม และมุ่งปลดปล่อยคนจากการถูกกดขี่"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ทฤษฎีสตรีนิยม", "Feminist Theory", "แนวคิดที่วิเคราะห์ความไม่เท่าเทียมระหว่างเพศ และมองว่าปัญหาส่วนตัวของผู้หญิงเชื่อมกับโครงสร้างทางสังคม"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ทฤษฎีเสริมพลังอำนาจ", "Empowerment Theory", "แนวคิดที่ช่วยให้ผู้ด้อยอำนาจตระหนักในความสามารถของตน และมีอำนาจควบคุมชีวิตและทรัพยากรได้มากขึ้น"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "การปฏิบัติงานแบบต่อต้านการกดขี่", "Anti-oppressive Practice", "แนวทางที่ตระหนักว่าผู้รับบริการอาจถูกกดขี่จากโครงสร้างสังคม และมุ่งลดการใช้อำนาจของผู้ช่วยเหลือเอง"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "การปฏิบัติงานแบบต่อต้านการเลือกปฏิบัติ", "Anti-discriminatory Practice", "แนวทางที่ท้าทายการเลือกปฏิบัติด้านเชื้อชาติ เพศ อายุ ความพิการ และอื่น ๆ ในการให้บริการ"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "สังคมสงเคราะห์เชิงโครงสร้าง", "Structural Social Work", "แนวคิดว่าปัญหาของผู้รับบริการมีรากจากโครงสร้างสังคม จึงต้องทำงานทั้งระดับบุคคลและเปลี่ยนโครงสร้าง"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "สังคมสงเคราะห์แนวถอนรากถอนโคน", "Radical Social Work", "แนวคิดช่วงทศวรรษ 1970 วิจารณ์ว่างานรายบุคคลทำให้คนปรับตัวกับระบบที่ไม่เป็นธรรม และเรียกร้องการเปลี่ยนแปลงโครงสร้าง"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ภาวะทับซ้อนของอัตลักษณ์", "Intersectionality", "แนวคิดของเครนชอว์ ว่าคนหนึ่งอาจถูกกดทับจากหลายอัตลักษณ์พร้อมกัน เช่น เพศ ชนชั้น และเชื้อชาติ"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "การสร้างจิตสำนึกเชิงวิพากษ์", "Conscientization", "แนวคิดของเปาโล แฟร์ ช่วยให้ผู้ถูกกดขี่ตระหนักถึงสาเหตุทางโครงสร้างของปัญหา และลุกขึ้นเปลี่ยนแปลง"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "แนวคิดหลังสมัยใหม่", "Postmodernism", "แนวคิดที่ปฏิเสธความจริงหนึ่งเดียว ให้ความสำคัญกับเรื่องเล่าและมุมมองของผู้รับบริการ"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ความสามารถเชิงวัฒนธรรม", "Cultural Competence", "ความรู้ ทักษะ และท่าทีที่ทำให้ทำงานกับผู้รับบริการต่างวัฒนธรรมได้อย่างเหมาะสม"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ความถ่อมตนเชิงวัฒนธรรม", "Cultural Humility", "ท่าทีที่ยอมรับว่าเราไม่มีวันรู้วัฒนธรรมของผู้อื่นทั้งหมด ต้องเรียนรู้จากผู้รับบริการและทบทวนอคติของตนเสมอ"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "อภิสิทธิ์", "Privilege", "ข้อได้เปรียบที่บางกลุ่มได้รับโดยไม่ได้ร้องขอ จากเพศ ชนชั้น หรือเชื้อชาติ ผู้ช่วยเหลือต้องรู้ทันอภิสิทธิ์ของตน"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "อำนาจเชิงโครงสร้าง", "Structural Power", "อำนาจที่แฝงอยู่ในกฎหมาย สถาบัน และวัฒนธรรม ซึ่งทำให้บางกลุ่มเสียเปรียบโดยไม่มีใครตั้งใจ"], ["แนวคิดเชิงวิพากษ์และความเป็นธรรม", "ความรุนแรงเชิงโครงสร้าง", "Structural Violence", "แนวคิดของกัลตุง ความเสียหายที่เกิดจากระบบสังคมที่ไม่เป็นธรรม เช่น ความยากจนที่ทำให้คนเข้าถึงการรักษาไม่ได้"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีการเรียนรู้ทางสังคม", "Social Learning Theory", "แนวคิดของแบนดูรา ว่าคนเรียนรู้พฤติกรรมจากการสังเกตตัวแบบ และผลที่ตัวแบบได้รับ"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "การรับรู้ความสามารถของตนเอง", "Self-efficacy", "แนวคิดของแบนดูรา ความเชื่อว่าตนทำสิ่งหนึ่งได้สำเร็จ มีผลต่อความพยายามและการเปลี่ยนพฤติกรรม"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีมนุษยนิยม", "Humanistic Theory", "แนวคิดของโรเจอร์สและมาสโลว์ เชื่อว่ามนุษย์มีแนวโน้มพัฒนาตนเอง ถ้าอยู่ในสภาพแวดล้อมที่ยอมรับและเข้าใจ"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีความยืดหยุ่น", "Resilience Theory", "แนวคิดว่าบางคนฟื้นตัวจากความยากลำบากได้ดี เพราะมีปัจจัยปกป้อง เช่น ความสัมพันธ์ที่ดีและทักษะการแก้ปัญหา"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีการเปลี่ยนแปลงพฤติกรรม", "Transtheoretical Model", "แนวคิดของโปรชาสกาและดิคเลเมนเต ว่าการเปลี่ยนพฤติกรรมมีขั้นตอน คือ ยังไม่คิด เริ่มคิด เตรียมตัว ลงมือ และคงพฤติกรรม"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ภาวะสิ้นหวังที่เกิดจากการเรียนรู้", "Learned Helplessness", "แนวคิดของเซลิกแมน ว่าเมื่อคนเจอความล้มเหลวซ้ำ ๆ จนเชื่อว่าทำอะไรไม่ได้ จะเลิกพยายามแม้มีทางออก"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ความเชื่ออำนาจในตน", "Locus of Control", "แนวคิดของร็อตเทอร์ ว่าคนเชื่อว่าผลที่เกิดกับชีวิตมาจากตนเองหรือจากโชคชะตาและคนอื่น"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีพัฒนาการทางสติปัญญาของเพียเจต์", "Piaget Cognitive Development", "พัฒนาการทางความคิด 4 ขั้น คือ ประสาทสัมผัส ก่อนปฏิบัติการ ปฏิบัติการรูปธรรม และปฏิบัติการนามธรรม"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีพัฒนาการทางจริยธรรมของโคลเบิร์ก", "Kohlberg Moral Development", "พัฒนาการทางจริยธรรม 3 ระดับ คือ ก่อนกฎเกณฑ์ ตามกฎเกณฑ์ และเหนือกฎเกณฑ์"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีจิตวิเคราะห์", "Psychoanalytic Theory", "แนวคิดของฟรอยด์ ว่าพฤติกรรมถูกกำหนดโดยจิตไร้สำนึกและประสบการณ์วัยเด็ก มีโครงสร้างจิตคืออิด อีโก้ และซูเปอร์อีโก้"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "กลไกการป้องกันตนเอง", "Defense Mechanisms", "วิธีที่จิตใช้ลดความวิตกกังวลโดยไม่รู้ตัว เช่น การปฏิเสธ การโทษผู้อื่น และการหาเหตุผลเข้าข้างตน"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "ทฤษฎีพฤติกรรมนิยม", "Behaviorism", "แนวคิดของพาฟลอฟและสกินเนอร์ ว่าพฤติกรรมเกิดจากการเรียนรู้ผ่านสิ่งเร้า การเสริมแรง และการลงโทษ"], ["แนวคิดทางจิตวิทยาและพัฒนาการ", "แนวคิดการเปลี่ยนผ่านในช่วงชีวิต", "Life Course Perspective", "แนวคิดที่มองชีวิตเป็นเส้นทางต่อเนื่อง เหตุการณ์และจังหวะเวลาในช่วงหนึ่งส่งผลต่อช่วงต่อไป"]];
function phAdd(){try{if(CARDS.some(function(c){return c.t==='philo'&&/^ph/.test(c.id)}))return;var old={};for(var i=CARDS.length-1;i>=0;i--){if(CARDS[i].t==='philo'){old[CARDS[i].term]=CARDS[i].id;CARDS.splice(i,1)}}PH_CARDS.forEach(function(r,i){CARDS.push({id:old[r[1]]||('ph'+(i+1)),t:'philo',term:r[1],en:r[2],def:r[3],g:r[0]})})}catch(e){console.warn('ph',e)}}

/* ===== v1024 บัตร ROSE เสริมสิทธิ์รายคน: รหัสเข้าแอปที่ใส่รายการเสริมไว้ในข้อมูลเข้ารหัส (x)
   b ชุดฝึกข้อเขียนเสริมที่เปิดให้ m ชุดข้อกาที่เปิดให้ c ชุดการ์ดศัพท์ที่เปิดให้ สิทธิ์ได้จากการถอดรหัสจริงทุกครั้ง แก้ localStorage อย่างเดียวไม่ได้ ===== */
var RSX_E=[{"v": "c70b2793b7bf22f78c7ba9ab1ffd3c487f8fefa4685014b18c65ccbcb88e43d0", "i": "z0PrVCj6gBh7BSkY", "c": "y4m2vyJk4S+ksI6P4BVURdNQurvYyD9hXwBbybUf0M6DchirnPkE0SqdNkpcA+DChsxs672SK1dQSVvQz/37UJopmxDrk/iBFtrn57CktGq1FHS3+uB1epPXP/R4RMwv+DsDFpV6J8Dg/VW3yzfieyRmt22NCOyatJINKLta6sCDjL0evpBnRjC7c2CDJuxEQpNM+zuN1xnSmopusGCvBj/rwTp7K74TKMlxQkqwFehHXp/JAuEQOHVTtLDaY021Ikzxeqd38RDkifsHubQoDwoy0ntoqnOAbruGeAmnV8RPbHcAWUu3kh+jgMZP5fQtFrNxVc9m3KPoqT5IVTsDhidgV7OsehLfmnG8FhsUIAL9+eN0"}, {"v": "86a3695cff6fd4bf942cb5ffd88fff78c94be2d72514aaaa7284bdbb3c6df02e", "i": "6SDWGViZlmNcWzeB", "c": "EaxC1RVKdKZCFHTC5ND/YrzavspUWVZtf1nSHTioDuCTtJ75PJLxHxsHBtOZvGqg3ADE4X2D33aW9ZWdzG8CJCSp7+E+cMLpuVvlOQszECmVHboPl2yRKih3pS+ptt3aj/yX4OO6dz0QBerU5S1Tg9wQWFZhG8VqFqwR/NknNfmREUMlcl9XxPfb5QHWcPPigJoqtKms7q/y6FycaqXu9vOi7P7BuC7S341OQyrJ73vAyTrT7Te24Srd1hKuYzvN/ZDoC1k3ujxXLGwULc9GPhnV1ifGeQejJL/+5MH8XcwCTghxHFcVJJ0voIZIgyqxfmmj46CcI2xy5VWrUKvttSN8dvQka/ol"}],RSX={cv:'',x:null,busy:0};
function rsxX(){try{if(isStaff()||myTierR()>0)return null;var u=me();if(!u||!u.codeAcct||!u.cv||u.cv!==RSX.cv)return null;return RSX.x}catch(e){return null}}
function myTierR(){var f=window.__rsxMT||window.myTier;return f()}
function rsxLoad(){try{var u=me();if(!u||!u.codeAcct||!u.ck||!u.cv){RSX.cv='';RSX.x=null;return}if(u.cv===RSX.cv||RSX.busy)return;RSX.busy=1;var e=ACODES.codes.find(function(x){return x.v===u.cv});if(!e){RSX.busy=0;return}
 var ub=function(s){return Uint8Array.from(atob(s),function(ch){return ch.charCodeAt(0)})};
 crypto.subtle.importKey('raw',ub(u.ck),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:ub(e.i)},k,ub(e.c))}).then(function(b){var p=JSON.parse(new TextDecoder().decode(b));RSX.cv=u.cv;RSX.x=p&&p.rose&&p.x?p.x:null;RSX.busy=0;try{G('render')()}catch(er){}}).catch(function(){RSX.busy=0;RSX.cv=u.cv;RSX.x=null})}catch(e){RSX.busy=0}}
function rsxEssOK(k){var X=rsxX();if(!X)return false;var m=/^b(\d+)-/.exec(String(k));return !!m&&(X.b||[]).indexOf(+m[1])>=0}
/* v1025 ผูกชื่อกับรหัสสำรอง: แทนข้อมูลเข้ารหัสของรหัสเดิม (รหัสเดิม ระดับเดิม) ให้ล็อกชื่อเล่น ชื่อ และนามสกุล */var RSX_OV=[{"v": "2f80c15d0d466f8527476cf9db9764770c7e3f16bc718970ad77ab4eec81bb26", "i": "sxpkb0jWOGjLOkcy", "c": "GJBfPwa64Q8ctbNR6rV9Qd+0dAcSpnW35l4V+vIPlpvUHAmaiFKXAFYlPTZFKoKs83aaIOlQKy9WaAxzkVMhUBYc/yxujmDmk6SDiKck+2dfsPQEpLumYTgcL09JNIqOpYuHKg/ceELG2AoRWilqdnjo4zFbIRtf73Z7JtSTvaS911aGdayZDTrD8OaPG7KyJuI7JQPNTN4yWRLQpKRrd1VSTzvJnDDryz1m6irvEk5B9njtr/AzHA=="}];
function rsxAdd(){try{RSX_E.forEach(function(e){if(!ACODES.codes.some(function(x){return x.v===e.v}))ACODES.codes.push(e)});RSX_OV.forEach(function(o){var e=ACODES.codes.find(function(x){return x.v===o.v});if(e){e.i=o.i;e.c=o.c}else ACODES.codes.push(o)});setTimeout(function(){try{codeRefresh()}catch(e){}},300)}catch(e){}
 var ro=window.roseOK;if(typeof ro==='function')window.roseOK=function(v){if(ro.apply(this,arguments))return true;var X=rsxX();return !!(X&&v==='essay'&&X.b&&X.b.length)};
 var no=window.needOf;if(typeof no==='function')window.needOf=function(a,b){var r=no.apply(this,arguments);if(!r)return r;var X=rsxX();if(!X)return r;try{var v=b&&b.dataset&&b.dataset.v;
  if(a==='start-set'&&(X.m||[]).indexOf(v)>=0)return 0;
  if(a==='set-open'){var st=JSON.parse(b.dataset.set);if(st&&st.k==='topic'&&(X.c||[]).indexOf(st.v)>=0)return 0}
  if(a==='nav'&&v==='essay'&&X.b&&X.b.length)return 0}catch(e){}return r};
 var mt=window.myTier;window.__rsxMT=mt;
 setTimeout(rsxWrapR,0)}
function rsxWrapR(){var rn=window.render;if(typeof rn==='function'&&!rn.__rsx){var rw=function(){rsxLoad();var X=rsxX(),bump=0,ul=null;
   try{if(typeof V!=='undefined'&&V&&V.view==='practice'&&!isStaff()&&myTierR()===0&&G('META').current)bump=1;if(X&&typeof V!=='undefined'&&V){if(V.view==='practice'&&(V.ptab||S.ptab)==='mcq'&&X.m&&X.m.length)bump=1;if(V.view==='essay'&&V.e!=null&&rsxEssOK(V.e))bump=2;if((V.view==='quiz'||V.view==='result')&&rsxQOK())bump=3}}catch(e){}
   if(!bump)return rn.apply(this,arguments);
   var om=window.myTier;window.myTier=function(){return 1};var op=null;if(bump===3){op=window.isPearl;window.isPearl=function(){return true}}var olc=null;if(bump===2&&typeof window.lockCard==='function'){olc=window.lockCard;window.lockCard=function(w){if(w==='แนวการเขียนตอบข้อเขียน'){try{return rsxGuide(pastItem(V.e))}catch(e){}}return olc.apply(this,arguments)}}
   try{return rn.apply(this,arguments)}finally{window.myTier=om;try{if(V.view==='practice')setTimeout(rsxMarkLk,0)}catch(e){}if(op)window.isPearl=op;if(olc)window.lockCard=olc}};
  rw.__rsx=1;window.render=rw}
 /* ชุดข้อกาที่ได้รับ เริ่มทำและส่งคำตอบได้เหมือนบัตรที่เปิดชุดนั้น */
 ['startSet','finishMock'].forEach(function(n){var f=window[n];if(typeof f!=='function'||f.__rsx)return;var g=function(id){var X=rsxX(),ok=false;try{ok=!!X&&(n==='startSet'?(X.m||[]).indexOf(id)>=0:rsxQOK())}catch(e){}if(!ok)return f.apply(this,arguments);var op=window.isPearl,st=null,pr;if(n==='startSet'){try{st=EXAM_SETS.find(function(x){return x.id===id})}catch(e){}if(st){pr=st.real;st.real=true}}window.isPearl=function(){return true};try{return f.apply(this,arguments)}finally{if(n==='startSet')try{RSX.q=G('Q')}catch(e){}window.isPearl=op;if(st){if(pr===undefined)delete st.real;else st.real=pr}}};g.__rsx=1;window[n]=g})}
function rsxGuide(P){if(!P||!P.p||!P.p.length)return '';var E=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};return '<section class="eguide"><h2>แนวการเขียนตอบ</h2><div class="eg-box"><h3>โครงคำตอบ</h3><ol>'+(P.o||[]).map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ol></div><div class="eg-box"><h3>คำสำคัญที่ควรมี</h3><div class="eg-kw">'+(P.k||[]).map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div></div><details class="eg-full"'+(V.eFull?' open':'')+'><summary>ตัวอย่างคำตอบเต็ม <small>'+P.p.length+' ย่อหน้า · '+P.p.join('').replace(/\s/g,'').length+' ตัวอักษร</small></summary><div class="eg-ans">'+P.p.map(function(x){return '<p>'+E(x)+'</p>'}).join('')+'</div></details><p class="note">ตัวอย่างคำตอบเป็นแนวทาง ไม่ใช่คำตอบเดียวที่ถูก ใช้ดูวิธีวางโครงและการใช้แนวคิด อย่าลอก</p></section>'}
function rsxMarkLk(){try{if(!G('META').current||isStaff()||myTierR()>0||V.view!=='practice')return;var tr=0;var A=['lesson','start-topic','start-set','start-full','start-all','start-review','fin-open','iv-open','set-new','pq-mode','set-open','tgseq-open','essay-go','start-mock','start-wrong'];
 document.querySelectorAll('#main [data-act]').forEach(function(el){var a=el.dataset.act;if(A.indexOf(a)<0)return;var n=1;try{if(a==='essay-go'){var X=rsxX();n=(X&&X.b&&X.b.length&&el.dataset.v==='blue')?0:1}else if(a!=='start-mock'&&a!=='start-wrong')n=window.needOf(a,el)}catch(e){}el.classList.toggle('rsx-lk',n>tr)})}catch(e){}}
function rsxQOK(){var X=rsxX();if(!X)return false;var q=G('Q');return !!(q&&((RSX.q&&q===RSX.q)||(q.set&&(X.m||[]).indexOf(q.set)>=0)))}
function rsxClick(){
 /* ในหน้าข้อเขียน บัตร ROSE เสริมสิทธิ์เปิดได้เฉพาะชุดฝึกเสริมที่ได้รับ ข้ออื่นพาไปหน้าอัปเกรด */
 document.addEventListener('click',function(ev){try{var e0=ev.target&&ev.target.closest&&ev.target.closest('[data-act]');if(e0&&(e0.dataset.act==='start-mock'||e0.dataset.act==='start-wrong')&&G('META').current&&!isStaff()&&myTierR()===0){ev.stopPropagation();ev.preventDefault();go('ruby',{what:'ฝึกข้อสอบ'});return}}catch(er){}var X=rsxX();if(!X)return;var el=ev.target&&ev.target.closest&&ev.target.closest('[data-act]');if(!el)return;var a=el.dataset.act;
  if(a==='essay'&&!rsxEssOK(el.dataset.k)){ev.stopPropagation();ev.preventDefault();try{go('ruby',{what:'ข้อเขียนข้อนี้'})}catch(e){}}
  else if(a==='eb'&&(X.b||[]).indexOf(+el.dataset.v)<0){ev.stopPropagation();ev.preventDefault();try{go('ruby',{what:'ชุดฝึกข้อเขียนเสริมชุดที่ '+el.dataset.v})}catch(e){}}},true)}rsxClick();
function wire(){if(window.__txWired)return;var r=G('render'),fm=G('finishMock'),ss=G('startSet');if(typeof r!=='function'||typeof fm!=='function'||typeof ss!=='function')return false;window.__txWired=1;calAdd();wrapAllEv();crAdd();lawAdd();try{acAdd()}catch(e){console.warn("acx",e)}try{fwxAdd()}catch(e){console.warn('fwx',e)}try{cbxAdd()}catch(e){console.warn('cbx',e)}try{cbx2Add()}catch(e){console.warn('cbx2',e)}try{cbx3Add()}catch(e){console.warn('cbx3',e)}try{cbx4Add()}catch(e){console.warn('cbx4',e)}try{cbx5Add()}catch(e){console.warn('cbx5',e)}try{cbx6Add()}catch(e){console.warn('cbx6',e)}try{cbx7Add()}catch(e){console.warn('cbx7',e)}try{cbx8Add()}catch(e){console.warn('cbx8',e)}try{cbx9Add()}catch(e){console.warn('cbx9',e)}rtAdd();plAdd();prAdd();hsAdd();phAdd();try{rsxAdd()}catch(e){console.warn('rsx',e)}
 var st=document.createElement('style');st.id='tx-css';st.textContent=CSS+CSS2+CSS3+CSS5+CSS6+CSS7+CSS8+CSS9+CSS10+CSS11+CSS12+CSS13+CSS14+CSS15;document.head.appendChild(st);
 window.__txRender=r;window.__txFin=fm;window.__txStart=ss;
 window.__txRenderW=function(){var o=window.__txRender.apply(this,arguments);after();return o};
 window.__txFinW=function(){var Q=curQ();var t=Date.now();clearRun();try{keepFromRun(Q)}catch(e){}var o=window.__txFin.apply(this,arguments);try{if(Q&&Q.set){var R=hist(Q.set);if(R.length&&!R[R.length-1].t){R[R.length-1].t=t;if(Q.tq){var used=Q.ids.reduce(function(a,id){return a+(Q.tq[id]||0)},0);R[R.length-1].used=used}}}var s=St();if(Q&&Q.full&&s.mocks&&s.mocks.length){var m=s.mocks[s.mocks.length-1];if(!m.t)m.t=t}persist()}catch(e){}return o};
 window.__txStartW=function(id,mode){var o=window.__txStart.apply(this,arguments);var Q=curQ();if(Q&&mode==='exam'){Q.flags=[];Q._w={};lastSig='';saveRun(true)}return o};
 if(typeof window.recordAnswer==='function'){window.__txRec=window.recordAnswer;window.recordAnswer=function(id,ok){var o=window.__txRec.apply(this,arguments);try{onAnswer(id,ok)}catch(e){}return o}}
 window.render=window.__txRenderW;window.finishMock=window.__txFinW;window.startSet=window.__txStartW;
 try{G('render')()}catch(e){}return true}
function boot(){if(wire()===false){var n=0,iv=setInterval(function(){if(wire()!==false||++n>80)clearInterval(iv)},250)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
