export class NPCDemographicSystem {
 constructor(entities){this.entities=entities}
 report(){const rows=this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"),bins={"0-5":0,"6-12":0,"13-17":0,"18-29":0,"30-59":0,"60+":0};for(const n of rows){const a=n.age??18;bins[a<=5?"0-5":a<=12?"6-12":a<=17?"13-17":a<=29?"18-29":a<=59?"30-59":"60+"]++}const byDistrict={};for(const n of rows){const d=n.district??"unspecified";byDistrict[d]=(byDistrict[d]??0)+1}return {total:rows.length,ageBands:bins,byDistrict,genderDeclared:rows.filter(n=>n.gender).length}}
}