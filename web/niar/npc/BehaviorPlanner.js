const clamp=n=>Math.max(0,Math.min(100,Number(n)||0));
export class BehaviorPlanner {
  score(npc,context={}) {
    const n=npc.needs??{}, hour=(context.minuteOfDay??480)/60;
    const social=clamp(100-(n.social??70));
    return [
      {action:"drink",score:100-clamp(n.thirst??100)+5,reason:"khát nước"},
      {action:"eat",score:100-clamp(n.hunger??100)+4,reason:"đói bụng"},
      {action:"rest",score:100-clamp(n.energy??100)+3,reason:"cần nghỉ ngơi"},
      {action:"wash",score:100-clamp(n.hygiene??100)+2,reason:"cần vệ sinh cá nhân"},
      {action:"socialize",score:social+(hour>=18&&hour<22?12:0),reason:"muốn kết nối"}
    ].sort((a,b)=>b.score-a.score);
  }
  decide(npc,context={}) { const ranked=this.score(npc,context);const threshold=Number.isFinite(context.threshold)?context.threshold:65;return ranked[0].score>=threshold?ranked[0]:{action:"continue",score:0,reason:"chưa có nhu cầu cấp thiết"}; }
}