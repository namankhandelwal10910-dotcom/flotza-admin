import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Search, Settings } from 'lucide-react';
import logo from '../../../assets/logo.png';
import { destinations } from './menu';

export default function Header(){
  const [query,setQuery]=useState('');
  const text=query.trim().toLowerCase();
  const results=destinations.filter(item=>(item.group+' '+item.label).toLowerCase().includes(text)).slice(0,7);
  return <header className="fixed inset-x-0 top-0 h-16 z-50 bg-white border-b border-slate-200 px-4 flex items-center gap-5">
    <Link to="/admin-dashboard" className="flex items-center gap-2 sm:w-52">
      <img className="h-9 w-auto" alt="Flotza" src={logo}/><span className="hidden sm:block text-xs tracking-widest text-indigo-700 font-bold">ADMIN</span>
    </Link>
    <div className="relative min-w-0 flex-1 max-w-lg" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setQuery('')}}>
      <Search className="absolute top-3 left-3 text-slate-400" size={16}/>
      <input aria-label="Search pages or order ID" className="w-full rounded-lg bg-slate-50 border border-slate-200 pl-10 pr-3 h-10 text-sm" placeholder="Search pages or order ID"
        value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setQuery('')}}/>
      {text&&<div className="absolute bg-white border border-slate-100 shadow-xl w-full top-11 rounded-lg p-2 max-h-[65vh] overflow-y-auto">
        {[...results,{label:query,group:'Find order',path:'/admin-dashboard/orders?order='+encodeURIComponent(query)}].map(item=>
          <Link key={item.path} to={item.path} onClick={()=>setQuery('')} className="block rounded p-2 text-sm hover:bg-indigo-50 break-words">
            <span className="text-slate-500">{item.group} / </span>{item.label}</Link>)}
      </div>}
    </div>
    <Link to="/admin-dashboard/settings" className="ml-auto text-slate-600" aria-label="Account settings"><Settings size={21}/></Link>
  </header>;
}
