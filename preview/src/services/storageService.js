import {courses,teachers} from '../data/mockData.js';
import {demoAccounts} from '../scripts/constants.js';
import {uid} from '../scripts/helpers.js';
const key='siraj.mvp.v1';
const initial=()=>({lang:'ar',session:null,users:demoAccounts.map(({password,...u})=>u),courses,teachers,enrollments:[],completed:{},activities:[]});
export function load(){try{const saved=JSON.parse(localStorage.getItem(key));return saved&&Array.isArray(saved.courses)?saved:initial()}catch{return initial()}}
export function save(state){localStorage.setItem(key,JSON.stringify(state));return state}
export function login(state,email,password){const demo=demoAccounts.find(u=>u.email===email.toLowerCase()&&u.password===password);const registered=state.users.find(u=>u.email===email.toLowerCase()&&u.id.startsWith('u-')&&password==='Siraj123!');const user=demo||registered;if(!user)return null;return {...state,session:user.id}}
export function register(state,{name,email,role}){email=email.toLowerCase();if(state.users.some(u=>u.email===email))return null;const user={id:'u-'+uid(),name,nameEn:name,email,role};const t=role==='teacher'?{id:user.id,name,nameEn:name,subject:'معلم مستقل',subjectEn:'Independent teacher',experience:0,rating:0,initials:name.slice(0,2).toUpperCase(),tone:'purple',bio:'معلم جديد على سراج.',bioEn:'New educator on Siraj.'}:null;return {...state,users:[...state.users,user],teachers:t?[...state.teachers,t]:state.teachers,session:user.id}}
export const userOf=s=>s.users.find(u=>u.id===s.session);
export const teacherIdOf=u=>u?.id==='teacher-demo'?'t1':u?.id;
export const enrollmentsOf=(s,u)=>s.enrollments.filter(e=>e.userId===u?.id);
export function enroll(s,id){const u=userOf(s);if(u?.role!=='student'||!s.courses.some(c=>c.id===id)||enrollmentsOf(s,u).some(e=>e.courseId===id))return s;return {...s,enrollments:[...s.enrollments,{userId:u.id,courseId:id,date:new Date().toISOString()}],activities:[...s.activities,{userId:u.id,type:'enroll',courseId:id,date:new Date().toISOString()}]}}
export const completedOf=(s,id)=>s.completed[s.session+':'+id]||[];
export function complete(s,id,lesson){const u=userOf(s);if(u?.role!=='student'||!enrollmentsOf(s,u).some(e=>e.courseId===id)||!s.courses.find(c=>c.id===id)?.lessons.some(l=>l.id===lesson))return s;const done=completedOf(s,id);if(done.includes(lesson))return s;return {...s,completed:{...s.completed,[s.session+':'+id]:[...done,lesson]},activities:[...s.activities,{userId:u.id,type:'complete',courseId:id,date:new Date().toISOString()}]}}
export function upsertCourse(s,course){const u=userOf(s);if(u?.role!=='teacher')return s;const old=s.courses.find(c=>c.id===course.id);if(old&&old.teacherId!==teacherIdOf(u))return s;return {...s,courses:old?s.courses.map(c=>c.id===course.id?course:c):[...s.courses,{...course,id:uid(),teacherId:teacherIdOf(u),rating:0,art:course.category}]}}
export function removeCourse(s,id){const u=userOf(s),course=s.courses.find(c=>c.id===id);if(!course||!(u?.role==='admin'||u?.role==='teacher'&&course.teacherId===teacherIdOf(u)))return s;return {...s,courses:s.courses.filter(c=>c.id!==id),enrollments:s.enrollments.filter(e=>e.courseId!==id)}}
export function removeTeacher(s,id){if(userOf(s)?.role!=='admin'||s.courses.some(c=>c.teacherId===id))return s;return {...s,teachers:s.teachers.filter(t=>t.id!==id)}}
