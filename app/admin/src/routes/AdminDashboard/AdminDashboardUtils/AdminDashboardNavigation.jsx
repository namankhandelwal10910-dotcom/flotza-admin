import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Layers, BookOpen, Package, Route, Truck, SlidersHorizontal, Users, Contact, Wallet, ChartNoAxesCombined, ClipboardPlus,
  Megaphone, Headset, Map, Building, Settings, LayoutDashboard, ChevronDown, LogOut } from 'lucide-react';
import { sections } from './menu';
import { logout } from '../../../lib/auth/authSlice';

const icons=[Layers,BookOpen,Package,Route,Truck,SlidersHorizontal,Users,Contact,Wallet,ChartNoAxesCombined,ClipboardPlus,Megaphone,Headset,Map];
export default function AdminDashboardNavigation({open,toggle}){
  const {pathname}=useLocation();
  const [active,setActive]=useState(null);
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const current=sections.find(group=>group.links.some(item=>item.path===pathname))?.key;
  const style=selected=>'flex items-center gap-3 rounded-lg py-2.5 px-3 text-sm w-full text-left '+(open?'':'justify-center ')+
    (selected?'bg-indigo-50 text-indigo-700 font-semibold':'text-slate-600 hover:bg-slate-100');
  const collapse=()=>{setActive(null);if(innerWidth<800)toggle(false);};
  function single(path,label,icon){
    const Icon=icon;
    return <Link title={label} to={path} className={style(path===pathname)} onClick={collapse}><Icon size={18}/>{open&&label}</Link>;
  }
  return <nav aria-label="Admin navigation" className="overflow-y-auto h-full px-3 py-3 space-y-1">
    {single('/admin-dashboard','Dashboard',LayoutDashboard)}
    {sections.map(({key,label,links},i)=>{
      const Icon=icons[i];
      const expanded=open&&(active??current)===key;
      return <div key={key}>
        <button className={style(current===key)} aria-expanded={expanded} title={label}
          onClick={()=>{toggle(true);setActive(expanded?'':key)}}>
          <Icon size={18}/>{open&&<><span className="flex-1">{label}</span><ChevronDown className={expanded?'rotate-180':''} size={15}/></>}
        </button>
        {expanded&&<div className="ml-5 pl-2 border-l border-slate-200">{links.map(item=>
          <Link className={'block py-2 pl-2 text-[13px] hover:text-indigo-700 '+(pathname===item.path?'font-semibold text-indigo-700':'text-slate-600')}
            key={item.path} to={item.path} onClick={collapse}>{item.label}</Link>)}</div>}
      </div>;
    })}
    {single('/admin-dashboard/dc-manager','DC Manager',Building)}
    {single('/admin-dashboard/settings','Settings',Settings)}
    <button title="Sign out" className={style(false)} onClick={()=>{dispatch(logout());navigate('/login',{replace:true})}}><LogOut size={18}/>{open&&'Sign out'}</button>
  </nav>;
}
