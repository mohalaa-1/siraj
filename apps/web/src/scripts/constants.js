export const roles=['student','teacher','admin'];
export const roleNames={student:['طالب','Student'],teacher:['معلم','Teacher'],admin:['مدير','Admin']};
export const categories={tech:['التقنية والبرمجة','Technology'],language:['اللغات','Languages'],science:['العلوم والرياضيات','Science & math'],design:['التصميم والإبداع','Design'],business:['الأعمال والمهارات','Business']};
export const demoAccounts=roles.map((role,i)=>({id:role+'-demo',role,email:role+'@siraj.demo',password:'Siraj123!',name:['أحمد محمد','سارة علي','إدارة سراج'][i],nameEn:['Ahmed Mohamed','Sara Ali','Siraj Admin'][i]}));
