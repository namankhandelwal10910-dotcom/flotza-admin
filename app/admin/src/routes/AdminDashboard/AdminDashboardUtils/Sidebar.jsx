import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import AdminDashboardNavigation from './AdminDashboardNavigation';

export default function Sidebar({sidebarOpen,setSidebarOpen}){
  return <aside className={'bg-white z-40 fixed top-16 bottom-0 left-0 border-r border-slate-200 '+(sidebarOpen?'w-60':'w-20')}>
    <button className="absolute top-4 -right-3 rounded-lg bg-white border border-slate-200 shadow-sm p-1 z-10"
      aria-label="Toggle navigation" onClick={()=>setSidebarOpen(!sidebarOpen)}>
      {sidebarOpen?<PanelLeftClose size={17}/>:<PanelLeftOpen size={17}/>}
    </button>
    <AdminDashboardNavigation open={sidebarOpen} toggle={setSidebarOpen}/>
  </aside>;
}
