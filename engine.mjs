const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const clean = s => { assert(typeof s==='string' && s.trim().length>0 && s.trim().length<=100,'Ungültiger Name'); return s.trim(); };
const id = () => globalThis.crypto.randomUUID();
function create(uid,name,film,names){return {host:uid,film:clean(film),players:{[uid]:{name:clean(name),active:true}},figures:Object.fromEntries(names.map(n=>[id(),clean(n)])),rounds:[],tips:{},locked:false,ended:false};}
function apply(g,uid,a){
 assert(!g.ended,'Film beendet');
 if(a.type==='join'){if(g.players[uid])g.players[uid].active=true;else g.players[uid]={name:clean(a.name),active:true};return g;}
 assert(g.players[uid],'Kein Mitglied');
 if(a.type==='leave'){assert(uid!==g.host,'Spielleiter bleibt Mitglied');g.players[uid].active=false;return g;}
 assert(g.players[uid].active,'Bitte erneut beitreten');
 const dead=new Set(g.rounds.map(r=>r.victim));
 if(a.type==='tip'){assert(!g.locked,'Wetten geschlossen');if(a.figure==null)delete g.tips[uid];else {assert(g.figures[a.figure]&&!dead.has(a.figure),'Ungültige Figur');g.tips[uid]=a.figure;}return g;}
 assert(uid===g.host,'Nur Spielleiter');
 switch(a.type){
 case 'lock': assert(!g.locked,'Bereits geschlossen');g.locked=true;break;
 case 'add': assert(Array.isArray(a.names),'Namen fehlen');for(const n of a.names)g.figures[id()]=clean(n);break;
 case 'rename': assert(g.figures[a.figure],'Figur fehlt');g.figures[a.figure]=clean(a.name);break;
 case 'delete': assert(!g.locked && g.figures[a.figure] && !g.rounds.some(r=>r.victim===a.figure||Object.values(r.tips).includes(a.figure)),'Figur geschützt');delete g.figures[a.figure];for(const p of Object.keys(g.tips))if(g.tips[p]===a.figure)delete g.tips[p];break;
 case 'death': {
 assert(g.locked && g.figures[a.figure]&&!dead.has(a.figure),'Ungültiges Ergebnis');
 g.rounds.push({tips:g.tips,victim:null});
 g.rounds.find(r=>r.victim==null).victim=a.figure;
 g.tips={};g.locked=false;break;
 }
 case 'revive': {
 assert(g.figures[a.figure]&&dead.has(a.figure),'Figur ist nicht verstorben');
 const previous=g.rounds.map(r=>r.victim);
 const remaining=previous.filter(v=>v!=null&&v!==a.figure);
 g.rounds.forEach((r,i)=>r.victim=remaining[i]??null);
 (g.corrections??=[]).push({previous,next:g.rounds.map(r=>r.victim),revived:a.figure,by:uid,at:Date.now()});break;
 }
 case 'finish': assert(a.confirm===true,'Bestätigung fehlt');g.ended=true;g.tips={};break;
 default: throw Error('Unbekannte Aktion');
 }return g;
}
function balances(g){const b=Object.fromEntries(Object.keys(g.players).map(p=>[p,0]));for(const r of g.rounds){if(r.victim==null)continue;const w=Object.keys(r.tips).filter(p=>r.tips[p]===r.victim).sort();if(!w.length)continue;const l=Object.keys(r.tips).filter(p=>r.tips[p]!==r.victim);for(const p of l)b[p]-=500;w.forEach((p,i)=>b[p]+=Math.floor(l.length*500/w.length)+(i<l.length*500%w.length?1:0));}return b;}
function settlement(b){const debt=Object.entries(b).filter(([,v])=>v<0).map(([id,v])=>({id,n:-v})),credit=Object.entries(b).filter(([,v])=>v>0).map(([id,v])=>({id,n:v}));const out=[];let i=0,j=0;while(i<debt.length&&j<credit.length){const amount=Math.min(debt[i].n,credit[j].n);out.push({from:debt[i].id,to:credit[j].id,amount});debt[i].n-=amount;credit[j].n-=amount;if(!debt[i].n)i++;if(!credit[j].n)j++;}return out;}
export {create,apply,balances,settlement};
