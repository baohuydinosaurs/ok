export class ArchitectureStyleSystem {
 constructor(){this.styles=new Map([["modern",{name:"Hiện đại",materials:["glass","concrete"],costFactor:1}],["tropical",{name:"Nhiệt đới",materials:["wood","stone"],costFactor:1.12}],["classic",{name:"Cổ điển",materials:["brick","stone"],costFactor:1.18}],["industrial",{name:"Công nghiệp",materials:["steel","concrete"],costFactor:.92}]])}
 get(id){const v=this.styles.get(id);return v?{id,...v,materials:[...v.materials]}:null}
 all(){return [...this.styles.keys()].map(id=>this.get(id))}
 apply(buildingId,styleId,registry){const s=this.get(styleId),b=registry.get(buildingId);if(!s||!b)return false;registry.update(buildingId,{style:styleId});return {buildingId,style:s}}
 snapshot(){return this.all()}
 restore(){}
}