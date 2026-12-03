const JOBS=[
{id:"office-clerk",title:"Nhân viên hành chính",sector:"Văn phòng",minSkill:15,salary:75,shiftStart:540,shiftEnd:1020,slots:8},
{id:"operations-manager",title:"Quản lý vận hành",sector:"Quản lý",minSkill:55,salary:145,shiftStart:480,shiftEnd:1020,slots:3},
{id:"designer",title:"Nhà thiết kế",sector:"Sáng tạo",minSkill:30,salary:110,shiftStart:600,shiftEnd:1020,slots:5},
{id:"barista",title:"Nhân viên pha chế",sector:"Dịch vụ",minSkill:10,salary:65,shiftStart:420,shiftEnd:900,slots:6},
{id:"developer",title:"Lập trình viên",sector:"Công nghệ",minSkill:45,salary:135,shiftStart:540,shiftEnd:1020,slots:6},
{id:"chef",title:"Đầu bếp",sector:"Ẩm thực",minSkill:35,salary:100,shiftStart:480,shiftEnd:960,slots:4}
];
export class JobCatalog{all(){return JOBS.map(j=>({...j}))}get(id){const j=JOBS.find(x=>x.id===id);return j?{...j}:null}}