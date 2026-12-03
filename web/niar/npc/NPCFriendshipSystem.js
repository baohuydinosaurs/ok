export class NPCFriendshipSystem {
 constructor(relationships,events){this.relationships=relationships;this.events=events}
 befriend(a,b,amount=8){if(!a||!b||a===b)return false;this.relationships.change(a,b,{affinity:amount,trust:Math.ceil(amount/3),type:"friend"});this.events?.emit("friendship:changed",{a,b,level:this.level(a,b)});return true}
 level(a,b){const e=this.relationships.get(a,b);return e.affinity>=70?"thân thiết":e.affinity>=35?"bạn tốt":e.affinity>=10?"bạn bè":e.affinity>=-20?"quen biết":"xa cách"}
 friends(id){return this.relationships.forPerson(id).filter(e=>e.affinity>=10).sort((a,b)=>b.affinity-a.affinity)}
}