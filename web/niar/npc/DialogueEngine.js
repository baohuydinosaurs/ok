import {DIALOGUE_CATALOG} from "./DialogueCatalog.js";
export class DialogueEngine {
  constructor(relationships){this.relationships=relationships}
  choose(speaker,listener,topic="greeting") {
    const lines=DIALOGUE_CATALOG[topic]??DIALOGUE_CATALOG.greeting;
    const edge=this.relationships.get(speaker.id,listener.id);
    const index=Math.abs((speaker.id.length*7+listener.id.length*11+Math.trunc(edge.affinity)+topic.length))%lines.length;
    const line=lines[index];
    return {speakerId:speaker.id,listenerId:listener.id,topic,lineId:line.id,text:line.text,relationship:edge.type};
  }
}