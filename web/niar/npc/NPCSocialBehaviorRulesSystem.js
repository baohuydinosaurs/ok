export class NPCSocialBehaviorRulesSystem {
 constructor(){this.rules=new Map()}
 register(name,rule={}){this.rules.set(String(name),{...rule});return true}
 evaluate(name,context={}){const r=this.rules.get(name);if(!r)return {allowed:true,reason:'no_rule'};const minTrust=Number(r.minTrust??0),trust=Number(context.trust??50);const allowed=trust>=minTrust&&(!r.requiresInvitation||!!context.invited)&&(!r.blockWhenAngry||!(context.anger>70));return {allowed,reason:allowed?'rule_passed':'rule_blocked',rule:name}}
 snapshot(){return [...this.rules].map(([k,v])=>[k,{...v}])}
 restore(rows=[]){this.rules=new Map(rows.map(([k,v])=>[k,{...v}]))}
}