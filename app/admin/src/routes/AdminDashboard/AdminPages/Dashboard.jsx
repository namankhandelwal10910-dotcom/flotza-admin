import { Link, useNavigate } from 'react-router-dom';
import { useData, currency, dateTime } from '../../../workspace/api';
import { Badge, Grid, Page, Cards } from '../../../workspace/UI';

export default function Dashboard(){
  const state=useData('overview',30000);
  const navigate=useNavigate();
  const stats=state.data?.totals||{};
  const root='/admin-dashboard/';
  const items=[
    ['Orders',stats.orders,'orders'],['Delivered',stats.delivered,'orders'],
    ['Approved drivers',stats.drivers,'fleet'],['Customers',stats.customers,'user-directories/retail-customer'],
    ['Pending recharges',stats.payments,'finance/manual-balance-request'],['Open tickets',stats.tickets,'csd/ticket-management'],
    ['New applicants',stats.candidates,'user-directories/careersource'],['New enquiries',stats.enquiries,'csd/first-contact']
  ];
  return <Page title="Operations overview" group="Flotza · Dashboard" state={state}
    actions={<button className="fl-primary" onClick={()=>navigate(root+'orders')}>Manage orders →</button>}>
    <Cards items={items.map(([label,value,path])=>[label,value,root+path])}/>
    <div className="fl-links">
      <Link to={root+'rates'}>Service rates</Link><Link to={root+'fleet'}>Fleet assignments</Link>
      <Link to={root+'finance/analytics'}>Financial reports</Link><Link to={root+'hr-portal/activity-tracking'}>Activity log</Link>
    </div>
    <h2 className="mb-4">Recent orders</h2>
    <Grid name="recent-orders" rows={state.data?.recent||[]} open={row=>navigate(root+'orders?order='+encodeURIComponent(row.order_id))}
      columns={[['order_id','Order'],['full_name','Customer'],['service','Service',v=>v.replaceAll('-',' ')],
        ['stage','Status',v=><Badge>{v}</Badge>],['final_payable','Charge',currency],['created_at','Created',dateTime]]}
      empty="Your first booking will appear here."/>
  </Page>;
}
