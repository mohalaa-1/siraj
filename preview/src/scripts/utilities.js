export const progress=(course,completed=[])=>course?.lessons?.length?Math.round(completed.filter(id=>course.lessons.some(l=>l.id===id)).length/course.lessons.length*100):0;
export const searchMatch=(query,...values)=>values.join(' ').toLowerCase().includes(query.trim().toLowerCase());
export const dashboardFor=role=>'/dashboard/'+role;
