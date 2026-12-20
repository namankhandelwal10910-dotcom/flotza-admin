import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const home = {
  admin:'admin',customer:'customer',vendor:'vendor',sdddriver:'driver',driver:'driver',
  staff:'sales',manager:'sales',executive:'sales',
};

export default function ProtectedRoute({ children }) {
  const token = useSelector(state=>state.auth.token);
  const { pathname } = useLocation();
  try {
    const {role,exp}=jwtDecode(token);
    const dashboard=home[role];
    if(!dashboard || exp*1000<=Date.now())return <Navigate to="/login" replace/>;
    const root='/'+dashboard+'-dashboard';
    if(pathname.startsWith(root) || (role==='customer'&&pathname==='/wallet-history') ||
       (role==='admin'&&pathname.startsWith('/order-details')))return children;
    return <Navigate to={root} replace/>;
  } catch {
    return <Navigate to="/login" replace/>;
  }
}
