import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../lib/auth/authSlice';

export default function Header({setRenderPage}){
  const dispatch=useDispatch();
  const navigate=useNavigate();
  return <header className="flex gap-4 items-center px-6 py-4 bg-white flex-wrap border-b border-slate-200">
    <strong className="text-indigo-700 mr-auto">Flotza · Sales</strong>
    <button onClick={()=>setRenderPage('notices')}>Announcements</button>
    <button onClick={()=>setRenderPage('admin')}>Team chat</button>
    <button onClick={()=>setRenderPage('settings')}>Settings</button>
    <button onClick={()=>{dispatch(logout());navigate('/login',{replace:true})}}>Sign out</button>
  </header>;
}
