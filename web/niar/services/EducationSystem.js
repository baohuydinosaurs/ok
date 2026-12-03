export class EducationSystem {
 constructor(events){this.events=events;this.courses=new Map();this.enrollments=new Map();}
 addCourse({id,title,durationDays=5,skill="knowledge",capacity=20}){if(!id||this.courses.has(id))return false;this.courses.set(id,{id,title,durationDays,skill,capacity});return true;}
 enroll(personId,courseId){const c=this.courses.get(courseId);if(!c||[...this.enrollments.values()].filter(e=>e.courseId===courseId&&e.status==="active").length>=c.capacity)return null;const id="edu-"+personId+"-"+courseId;if(this.enrollments.has(id))return null;const e={id,personId,courseId,progress:0,status:"active"};this.enrollments.set(id,e);return {...e};}
 advance(days=1){for(const e of this.enrollments.values()){if(e.status!=="active")continue;const c=this.courses.get(e.courseId);e.progress=Math.min(100,e.progress+100/Math.max(1,c.durationDays)*days);if(e.progress>=100){e.status="completed";this.events?.emit("education:completed",e);}}}
 all(){return [...this.enrollments.values()];}
 snapshot(){return {courses:[...this.courses.values()].map(c=>({...c})),enrollments:this.all().map(e=>({...e}))};}
 restore(d={}){this.courses=new Map((d.courses??[]).map(c=>[c.id,{...c}]));this.enrollments=new Map((d.enrollments??[]).map(e=>[e.id,{...e}]));}
}