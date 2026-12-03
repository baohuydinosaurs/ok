export class ConversationSystem {
  #active=new Map();
  constructor(events,dialogue,relationships,memories,clock){this.events=events;this.dialogue=dialogue;this.relationships=relationships;this.memories=memories;this.clock=clock}
  start(a,b,topic="greeting") {
    if(!a||!b||a.id===b.id||this.#active.has(a.id)||this.#active.has(b.id))return null;
    const session={id:crypto.randomUUID(),participants:[a.id,b.id],startedAt:this.#minute(),topic,turns:[]};
    this.#active.set(a.id,session);this.#active.set(b.id,session);this.events.emit("conversation:started",{...session});
    return this.speak(a,b,topic);
  }
  speak(speaker,listener,topic) {
    const session=this.#active.get(speaker.id);if(!session||!session.participants.includes(listener.id))return null;
    const line=this.dialogue.choose(speaker,listener,topic??session.topic);session.turns.push(line);
    this.relationships.change(speaker.id,listener.id,{affinity:1,trust:0});
    this.memories.remember(speaker.id,{tag:"conversation",summary:`Trò chuyện với ${listener.name}: ${line.text}`,otherPersonId:listener.id,minute:this.#minute()});
    this.events.emit("conversation:line",line);return line;
  }
  end(personId) {
    const session=this.#active.get(personId);if(!session)return false;
    for(const id of session.participants)this.#active.delete(id);
    this.events.emit("conversation:ended",{id:session.id,participants:[...session.participants],turns:session.turns.length});return true;
  }
  activeFor(id){const s=this.#active.get(id);return s?{...s,turns:[...s.turns]}:null}
  snapshot(){const unique=new Map();for(const s of this.#active.values())unique.set(s.id,{...s,participants:[...s.participants],turns:[...s.turns]});return [...unique.values()]}
  restore(sessions=[]){this.#active.clear();for(const s of sessions)for(const id of s.participants??[])this.#active.set(id,s)}
  #minute(){return (this.clock.day-1)*1440+this.clock.minuteOfDay}
}