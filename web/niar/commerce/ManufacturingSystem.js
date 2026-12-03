export class ManufacturingSystem {
  constructor(events,inventory){this.events=events;this.inventory=inventory;this.recipes=new Map();this.jobs=new Map()}
  defineRecipe(v){if(!v?.id||this.recipes.has(v.id)||!v.outputId||!(Number(v.outputQty)>0)||!Array.isArray(v.inputs))return false;this.recipes.set(v.id,{...v,inputs:v.inputs.map(x=>({...x}))});return true}
  start(id,recipeId){const r=this.recipes.get(recipeId);if(!r||this.jobs.has(id))return null;for(const x of r.inputs)if((this.inventory.get(x.itemId)?.quantity??0)<x.quantity)return null;for(const x of r.inputs)this.inventory.remove(x.itemId,x.quantity);const job={id,recipeId,status:"in-progress",startedAt:0};this.jobs.set(id,job);this.events?.emit("commerce:production-started",{...job});return {...job}}
  complete(id){const j=this.jobs.get(id),r=j&&this.recipes.get(j.recipeId);if(!j||!r||j.status!=="in-progress")return false;if(!this.inventory.get(r.outputId))this.inventory.define(r.outputId,r.outputId,0);this.inventory.add(r.outputId,r.outputQty);j.status="completed";this.events?.emit("commerce:production-completed",{...j});return {...j}}
  all(){return [...this.jobs.values()].map(v=>({...v}))}
  snapshot(){return {recipes:[...this.recipes.values()].map(v=>({...v,inputs:v.inputs.map(x=>({...x}))})),jobs:this.all()}}
  restore(d={}){this.recipes.clear();this.jobs.clear();for(const r of d.recipes??[])this.defineRecipe(r);for(const j of d.jobs??[])this.jobs.set(j.id,{...j})}
}