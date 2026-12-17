const GAME = (() => {
 const labels = ["Verdad bíblica","Creencia humana","Verdad a medias"];
 const symbols = ["◆","▲","●"];
 const points = (answer, correct, started, deadline) => {
   if(!answer || answer.choice!==correct || !Number.isFinite(answer.at) || answer.at>deadline || answer.at<started) return 0;
   return 500+Math.round(500*Math.max(0, Math.min(1,(deadline-answer.at)/Math.max(1,deadline-started))));
 };
 const ranking = (players, scores) => Object.entries(players||{}).map(([id,p])=>({id,name:p.name,score:scores?.[id]||0})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'es')||a.id.localeCompare(b.id));
 const tally = answers => Object.values(answers||{}).reduce((a,x)=>{if(Number.isInteger(x.choice)&&x.choice>=0&&x.choice<=2)a[x.choice]++;return a},[0,0,0]);
 const finishRound = (players, old, answers, correct, started, deadline) => Object.fromEntries(Object.keys(players||{}).map(id=>[id,(old?.[id]||0)+points(answers?.[id],correct,started,deadline)]));
 return {labels,symbols,points,ranking,tally,finishRound};
})();
if(typeof module!=="undefined")module.exports=GAME;
