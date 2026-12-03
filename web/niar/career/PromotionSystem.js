export class PromotionSystem{
 constructor(events,employment,performance,skills){Object.assign(this,{events,employment,performance,skills})}
 review(id){const c=this.employment.get(id);if(!c)return {eligible:false,reason:"Chưa có hợp đồng"};const score=this.performance.get(id);if(score<75||c.daysWorked<5)return {eligible:false,reason:"Cần thêm kinh nghiệm và hiệu suất"};return {eligible:true,reason:"Đủ điều kiện xét thăng chức"}}
 promote(id){const result=this.review(id),c=this.employment.get(id);if(!result.eligible||!c)return false;c.baseSalary=Math.round(c.baseSalary*1.2);c.title="Senior "+c.title;c.daysWorked=0;this.events.emit("career:promoted",{npcId:id,title:c.title,salary:c.baseSalary});return true}
}