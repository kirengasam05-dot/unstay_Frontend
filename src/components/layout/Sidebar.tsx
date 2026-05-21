import { NavLink } from 'react-router-dom';
import { Home, Building2, Briefcase, BookOpen, Bell, Mail, User, ShieldCheck, BarChart3, ClipboardList, GraduationCap, Users, Settings, FileCheck } from 'lucide-react';
import type { Role } from '../../types';

const iconMap:any={Home,Building2,Briefcase,BookOpen,Bell,Mail,User,ShieldCheck,BarChart3,ClipboardList,GraduationCap,Users,Settings,FileCheck};
const links:Record<Role,{label:string;path:string;icon:string}[]>={
 STUDENT:[
  {label:'Dashboard',path:'/dashboard',icon:'Home'}, {label:'Housing',path:'/student/housing',icon:'Building2'}, {label:'My Bookings',path:'/student/bookings',icon:'ClipboardList'}, {label:'Jobs',path:'/student/jobs',icon:'Briefcase'}, {label:'My Applications',path:'/student/applications',icon:'FileCheck'}, {label:'Skills & Courses',path:'/student/skills',icon:'BookOpen'}, {label:'Assignments & Exams',path:'/student/exams',icon:'GraduationCap'}, {label:'Recommendations',path:'/student/recommendations',icon:'BarChart3'}, {label:'Notifications',path:'/student/notifications',icon:'Bell'}, {label:'Emails',path:'/student/emails',icon:'Mail'}, {label:'Profile',path:'/student/profile',icon:'User'}
 ],
 HOST:[
  {label:'Dashboard',path:'/dashboard',icon:'Home'}, {label:'Add Housing',path:'/host/housing/new',icon:'Building2'}, {label:'My Housing Listings',path:'/host/housing',icon:'ClipboardList'}, {label:'Bookings',path:'/host/bookings',icon:'FileCheck'}, {label:'Availability',path:'/host/availability',icon:'Settings'}, {label:'Emails',path:'/host/emails',icon:'Mail'}, {label:'Verification',path:'/host/verification',icon:'ShieldCheck'}, {label:'Profile',path:'/host/profile',icon:'User'}
 ],
 EMPLOYER:[
  {label:'Dashboard',path:'/dashboard',icon:'Home'}, {label:'My Jobs',path:'/employer/jobs',icon:'Briefcase'}, {label:'Applications',path:'/employer/applications',icon:'FileCheck'}, {label:'Courses',path:'/employer/courses',icon:'BookOpen'}, {label:'Upload Materials',path:'/employer/materials',icon:'ClipboardList'}, {label:'Exams & Assignments',path:'/employer/exams',icon:'GraduationCap'}, {label:'Emails',path:'/employer/emails',icon:'Mail'}, {label:'Verification',path:'/employer/verification',icon:'ShieldCheck'}, {label:'Profile',path:'/employer/profile',icon:'User'}
 ],
 ADMIN:[
  {label:'Dashboard',path:'/dashboard',icon:'Home'}, {label:'Users',path:'/admin/users',icon:'Users'}, {label:'Create & Assign Roles',path:'/admin/create-users',icon:'Settings'}, {label:'Housing Moderation',path:'/admin/housing',icon:'Building2'}, {label:'Job Moderation',path:'/admin/jobs',icon:'Briefcase'}, {label:'Verifications',path:'/admin/verifications',icon:'ShieldCheck'}, {label:'Emails',path:'/admin/emails',icon:'Mail'}, {label:'Analytics',path:'/admin/analytics',icon:'BarChart3'}
 ]
};
export default function Sidebar({role}:{role:Role}){ return <aside className="hidden min-h-screen w-72 shrink-0 border-r border-neutral-200 bg-white p-5 lg:block"><div className="mb-8 text-2xl font-black">UniStay+</div><div className="space-y-2">{links[role].map(l=>{const Icon=iconMap[l.icon]; return <NavLink key={l.path} to={l.path} end={l.path==='/dashboard'} className={({isActive})=>`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ${isActive?'bg-black text-white':'text-neutral-700 hover:bg-neutral-100'}`}><Icon size={18}/>{l.label}</NavLink>})}</div></aside> }
