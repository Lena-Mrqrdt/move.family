window.PlanEngine=(()=>{
 const GROUPS=['Beine & Gesäß','Brust','Rücken','Schultern & Arme','Bauch & Rumpf'];
 const coverage=list=>GROUPS.map(name=>({name,covered:list.some(e=>(e.primaryMuscles||[]).includes(name))}));
 const normalize=s=>({...s,limitations:(s.limitations||[]).filter(x=>x!=='nerve'),equipment:s.equipment||['Kein Gerät']});
 function reasons(e,input){const s=normalize(input),r=[],lim=s.limitations;
  if(e.age&&!e.age.includes('Alle')&&!e.age.includes(s.age))r.push('Altersgruppe nicht hinterlegt');
  if(e.equipment?.length&&!e.equipment.some(x=>x==='Kein Gerät'||s.equipment.includes(x)))r.push('Ausrüstung fehlt');
  if(s.fitness==='leicht'&&e.levels?.length&&!e.levels.includes('leicht'))r.push('Fitnesslevel');
  if(s.intensity==='leicht'&&['burpees','skater-hop'].includes(e.id))r.push('Hohe Intensität');
  if(lim.some(x=>x!=='back'&&(e.limitations||[]).includes(x)))r.push('Angegebene Einschränkung');
  if(lim.includes('back')&&e.impactLevel==='high')r.push('Hohe Belastung bei Rückenbeschwerden');
  if(lim.includes('standing')){
   const pos=(e.positions||[]).map(x=>String(x).toLowerCase());
   if(e.requiresStanding||e.requiresLegWeightBearing||!pos.some(x=>['sitting','seated','lying','supine','prone'].includes(x)))r.push('Stehfähigkeit oder Beinbelastung erforderlich bzw. Position nicht eindeutig');
  }
  if(lim.includes('balance')&&(e.balanceDemand==='high'||['squat','lunge','jump','balance','standing'].includes(e.movementPattern)))r.push('Gleichgewichtsanforderung');
  if(lim.includes('standing')&&lim.includes('balance')&&e.requiresProfessionalClearanceForLegImpairment)r.push('Beinbewegung erfordert individuelle Prüfung');
  return [...new Set(r)];
 }
 const isSuitable=(e,s)=>reasons(e,s).length===0;
 function prescription(e,s){const mobility=e.category==='Mobility'||e.category==='Gleichgewicht';const cardio=e.category==='Ausdauer';const easy=s.fitness==='leicht'||s.intensity==='leicht';const sets=mobility?1:easy?2:3;const reps=mobility?6:cardio?0:easy?8:12;const seconds=cardio?(easy?45:60):mobility?40:reps*4;const rest=mobility?15:easy?60:75;return {sets,reps,secondsPerSet:seconds,restSeconds:rest,estimatedSeconds:sets*seconds+(sets-1)*rest+30};}
 const totalSeconds=(list,s)=>list.reduce((sum,e)=>sum+prescription(e,s).estimatedSeconds,0);
 function generatePlan(items,input,variant=0){const s=normalize(input);const duration=Math.max(10,Number(s.duration)||20);const warmup=duration<20?3:5,cooldown=duration<20?2:3;const budget=Math.max(60,(duration-warmup-cooldown)*60);const mixed=s.goal==='Mischung';const pool=items.filter(e=>isSuitable(e,s)&&(mixed||e.category===s.goal||(s.goal==='Kraft'&&e.category==='Kraft-Ausdauer')));
  const chosen=[];let spent=0;const wanted=mixed?GROUPS:[];
  const patterns=mixed?['squat','hinge','push','pull','core']:[];
  function score(e){const missing=wanted.filter(g=>!coverage(chosen).find(x=>x.name===g).covered);const gain=(e.primaryMuscles||[]).filter(g=>missing.includes(g)).length;const pattern=e.movementPattern||'other';const n=chosen.filter(x=>x.movementPattern===pattern).length;const patternBonus=patterns.includes(pattern)&&!n?9:0;const compound=e.compound?5:0;const overlap=n*22;const goalBonus=!mixed&&(e.category===s.goal)?12:0;
   let backBonus=0, backPenalty=0;
   if(s.limitations.includes('back')){
    const hasMobility=chosen.some(x=>x.category==='Mobility'||(x.primaryMuscles||[]).includes('Mobilität'));
    const hasCore=chosen.some(x=>(x.primaryMuscles||[]).includes('Bauch & Rumpf'));
    if(!hasMobility&&(e.category==='Mobility'||(e.primaryMuscles||[]).includes('Mobilität')))backBonus+=18;
    if(!hasCore&&(e.primaryMuscles||[]).includes('Bauch & Rumpf'))backBonus+=15;
    if(e.impactLevel==='moderate'||e.category==='Kraft-Ausdauer')backPenalty+=8;
   }
   const tie=((hash(e.id)+variant*17)%23)/25;return gain*12+patternBonus+compound+goalBonus-overlap+backBonus-backPenalty+tie;}
  while(chosen.length<9){const candidates=pool.filter(e=>!chosen.some(x=>x.id===e.id)&&spent+prescription(e,s).estimatedSeconds<=budget);if(!candidates.length)break;candidates.sort((a,b)=>score(b)-score(a));const best=candidates[0];if(chosen.length>=3&&score(best)<1)break;chosen.push(best);spent+=prescription(best,s).estimatedSeconds;}
  chosen.sort((a,b)=>Number(!!b.compound)-Number(!!a.compound));
  return {title:'Dein individueller Trainingsplan',profile:`${s.age} · ${s.fitness} · ${s.goal}`,duration,warmupMinutes:warmup,cooldownMinutes:cooldown,estimatedMinutes:Math.ceil((spent/60)+warmup+cooldown),exercises:chosen,coverage:coverage(chosen),rest:'Pausen pro Übung',safety:'Die Auswahl ist keine medizinische Eignungsprüfung. Bei erheblichen Einschränkungen Übungen fachlich freigeben lassen.',variant};
 }
 function hash(x){let h=0;for(const c of x)h=(h*31+c.charCodeAt(0))>>>0;return h;}
 return {generatePlan,isSuitable,reasons,coverage,prescription,totalSeconds,GROUPS};
})();
