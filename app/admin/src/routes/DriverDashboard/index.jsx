import { useState, useEffect } from 'react';
import { useNavigate, Outlet, NavLink, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../lib/auth/authSlice';
import Header from './components/Header';
import Dispatch from '../../workspace/Dispatch';
import { useData } from '../../workspace/api';

export default function DriverDashboard(){
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const {pathname}=useLocation();
  const [driver,setDriver]=useState({});
  const [sidebarOpen,setSidebarOpen]=useState(false);
  const [service,setService]=useState('');
  const [error,setError]=useState('');
  const options=useData('dispatch');
  useEffect(()=>{
    const controller=new AbortController();
    fetch(import.meta.env.VITE_BASE_URL+'/api/auth/driver/me',{signal:controller.signal,headers:{Authorization:'Bearer '+localStorage.getItem('token')}})
      .then(res=>res.json()).then(res=>{if(res.success)setDriver(res.data);else setError(res.message)})
      .catch(()=>{if(!controller.signal.aborted)setError('Unable to load your profile.')});
    return ()=>controller.abort();
  },[]);
  const signOut=()=>{dispatch(logout());localStorage.removeItem('driverData');navigate('/login')};
  return <div className="min-h-screen bg-slate-50">
    <Header driverData={driver} onLogout={signOut} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
    <nav className={(sidebarOpen?"flex":"hidden lg:flex")+" flex-wrap items-center gap-4 p-4 bg-white border-b border-slate-200"}>
      {[['','My trips'],['delivery-history','Delivery history'],['outstanding','Outstanding COD'],['profile','Profile'],['change-password','Change password']].map(([key,label])=>
        <NavLink key={key} end className={({isActive})=>isActive?'font-bold text-indigo-700':'text-slate-700'} to={'/driver-dashboard'+(key?'/'+key:'')}>{label}</NavLink>)}
      <button className="ml-auto" onClick={signOut}>Sign out</button>
    </nav>
    {error&&<p role="alert">{error}</p>}
    {pathname.replace(/\/$/,'')==='/driver-dashboard'?<>
      <div className="px-6 pt-4 flex items-center gap-3 flex-wrap">
        <span>Driver status · {driver.status||'Loading'}</span>
        <select className="bg-white border rounded p-2" aria-label="Filter by service" value={service} onChange={e=>setService(e.target.value)}>
          <option value="">All services</option>{Object.entries(options.data?.services||{}).map(([k,v])=><option value={k} key={k}>{v}</option>)}
        </select>
      </div>
      <Dispatch key={service} service={service} mode="My trips"/>
    </>:<Outlet context={{driverData:driver,onProfileUpdate:setDriver}}/>}
  </div>;
}
