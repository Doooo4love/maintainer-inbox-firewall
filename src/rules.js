function normalizeTitle(t){return (t||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function similarity(a,b){const A=new Set(normalizeTitle(a).split(' ')),B=new Set(normalizeTitle(b).split(' '));const inter=[...A].filter(x=>B.has(x)).length;return inter/Math.max(A.size,B.size,1)}
function evaluate({item,recent=[],config={}}){
 const cfg={maxPerDay:3,duplicateThreshold:0.8,requireAiDisclosure:false,labels:{rate:'rate-limited',duplicate:'possible-duplicate',ai:'needs-ai-disclosure',ready:'ready-for-review'},...config};
 const actions=[];const day=864e5;const mine=recent.filter(r=>r.author===item.author&&Date.now()-new Date(r.created_at)<day);
 if(mine.length>=cfg.maxPerDay)actions.push({type:'label',label:cfg.labels.rate,reason:`${mine.length} items in 24h`});
 const dup=recent.find(r=>r.number!==item.number&&similarity(r.title,item.title)>=cfg.duplicateThreshold);
 if(dup)actions.push({type:'label',label:cfg.labels.duplicate,reason:`Similar to #${dup.number}`});
 if(cfg.requireAiDisclosure&&!/(ai|llm|chatgpt|claude|copilot|codex)/i.test(item.body||''))actions.push({type:'label',label:cfg.labels.ai,reason:'No AI disclosure found'});
 if(!actions.length)actions.push({type:'label',label:cfg.labels.ready,reason:'Passed inbox checks'});
 return actions;
}
module.exports={evaluate,similarity,normalizeTitle};
