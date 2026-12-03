export class InteractionResolver {
  resolve(a,b,kind="friendly_chat") {
    if(!a||!b||a.id===b.id||a.kind!=="npc"||b.kind!=="npc") return null;
    const tired=(a.needs?.energy??100)<15||(b.needs?.energy??100)<15;
    const action=tired?"brief_greeting":kind;
    const outcomes={
      friendly_chat:{affinity:2,trust:1,socialA:8,socialB:8,text:"Hai người trò chuyện vui vẻ."},
      help:{affinity:4,trust:6,socialA:5,socialB:5,text:"Một người giúp đỡ người kia."},
      disagreement:{affinity:-3,trust:-2,socialA:1,socialB:1,text:"Hai người bất đồng quan điểm."},
      brief_greeting:{affinity:1,trust:0,socialA:3,socialB:3,text:"Hai người chào hỏi ngắn gọn."}
    };
    return {a:a.id,b:b.id,kind:action,...outcomes[action],at:Date.now()};
  }
}