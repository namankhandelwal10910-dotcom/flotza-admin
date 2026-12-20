import { useState } from 'react';
import { Page, Cards, Grid, Badge } from './UI';
import { useData,currency,dateTime } from './api';

export default function Reports({group,profit=false}){
  const state=useData('reports/'+group);
  const [month,setMonth]=useState('');
  const rows=(state.data?.rows||[]).filter(r=>!month||String(r.fields.Date||r.fields.Period||r.fields['Issue date']||r.created_at).startsWith(month));
  const sum=(kind,key,status)=>rows.reduce((total,r)=>total+(r.kind===kind&&(!status||r.status===status)?Number(r.fields[key]||0):0),0);
  const income=sum('receipts','Amount','Received');
  const expenses=sum('expenses','Amount','Paid');
  const wages=sum('payroll','Gross','Paid');
  const tax=sum('tax','Amount','Paid');
  const metrics={
    Finance:[['Receipts',currency(income)],['Expenses',currency(expenses)],['Payroll (gross)',currency(wages)],['Tax paid',currency(tax)],['Net',currency(income-expenses-wages-tax)]],
    Sales:[['Leads',rows.filter(r=>r.kind==='leads').length],['Won',currency(sum('leads','Value','Won'))],['Accepted quotes',currency(sum('quotes','Amount','Accepted'))],['Visits',rows.filter(r=>r.kind==='visits'&&r.status==='Visited').length]],
    People:[['Attendance entries',rows.filter(r=>r.kind==='attendance').length],['Approved hours',sum('time','Hours','Approved')],['Pending leave',rows.filter(r=>r.kind==='leave'&&r.status==='Pending').length]],
    Marketing:[['Campaign budget',currency(sum('campaigns','Budget'))],['Spend',currency(sum('campaigns','Spend'))],['Campaign leads',sum('campaigns','Leads')]],
    Fleet:[['Vehicles',rows.filter(r=>r.kind==='vehicles').length],['Available',rows.filter(r=>r.status==='Available').length],['Capacity (kg)',sum('vehicles','Capacity kg')]],
  };
  const lines=rows.map(r=>({id:r.id,kind:state.data.labels[r.kind],name:Object.values(r.fields)[0],status:r.status,
    amount:r.fields.Amount??r.fields.Gross??r.fields.Value??r.fields.Spend,created:r.created_at}));
  return <Page group={group} title={profit?'Income and expenses':'Analytics and reports'} state={state}
    actions={<><input type="month" aria-label="Month" value={month} onChange={e=>setMonth(e.target.value)}/><button onClick={()=>setMonth('')}>All time</button></>}>
    <Cards items={metrics[group]}/>
    {group==='Finance'&&<p>Net uses received payments less paid expenses, gross payroll and paid taxes. Wallet movements and unpaid invoices are excluded.</p>}
    <Grid rows={lines} name={group} columns={[['kind','Source'],['name','Record'],['status','Status',v=><Badge>{v}</Badge>],['amount','Amount',v=>v==null?'—':currency(v)],['created','Recorded',dateTime]]}/>
  </Page>;
}
