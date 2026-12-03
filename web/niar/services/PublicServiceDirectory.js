export class PublicServiceDirectory {
 constructor(){this.entries=new Map();}
 add({id,name,category,facilityId=null,contact="Quầy tiếp nhận",description=""}){if(!id||this.entries.has(id))return false;this.entries.set(id,{id,name,category,facilityId,contact,description});return true;}
 find(category){return [...this.entries.values()].filter(x=>!category||x.category===category);}
 all(){return [...this.entries.values()];}
 snapshot(){return this.all().map(x=>({...x}));}
 restore(d=[]){this.entries=new Map(d.map(x=>[x.id,{...x}]));}
}