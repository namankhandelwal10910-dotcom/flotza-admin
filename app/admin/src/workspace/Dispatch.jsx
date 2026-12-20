import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Page, Cards, Grid, Modal, Badge } from './UI';
import { useData, request, dateTime, currency } from './api';

function Booking({data,service,close,reload}){
  const [chosen,setChosen]=useState(service||Object.keys(data.services)[0]);
  const [weight,setWeight]=useState('');
  const [manual,setManual]=useState('');
  const rate=data.rates.find(row=>row.Service===chosen);
  const estimate=rate?Math.max(Number(rate.Minimum),Number(rate['Base fare'])+Number(weight)*rate['Per kg']).toFixed(2):'';
  async function submit(form){
    await request('dispatch','POST',form);
    reload();
  }
  return <Modal title="Manual booking" close={close} submit={submit} save="Book order">
    <label className="wide">Customer<select name="customer" required defaultValue=""><option value="">Select a customer</option>
      {data.customers.map(c=><option key={c.customer_id} value={c.customer_id}>{c.full_name} · {c.customer_id}</option>)}</select></label>
    <label>Service<select name="service" value={chosen} onChange={e=>{setChosen(e.target.value);setManual('')}}>
      {Object.entries(data.services).filter(([key])=>!service||service===key).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
    <label>Pickup date<input name="date" type="date" required/></label>
    <label>Pickup address<input name="pickup" maxLength={250} required/></label>
    <label>Delivery address<input name="destination" maxLength={250} required/></label>
    <label>Packages<input name="units" type="number" min="1" defaultValue="1" required/></label>
    <label>Gross weight (kg)<input name="weight" type="number" step="0.01" min="0.01" value={weight} onChange={e=>setWeight(e.target.value)} required/></label>
    <label>Agreed charge (₹)<input name="amount" type="number" required min="0" step="0.01" value={manual||estimate} onChange={e=>setManual(e.target.value)}/></label>
    <p>{rate?'Rate estimate '+currency(estimate)+'. ':''}Manual orders do not debit the customer wallet.</p>
    <label className="wide">Pickup instructions<textarea name="note" maxLength={500}/></label>
  </Modal>;
}

function Details({order:o,data,reload,close}){
  const [stage,setStage]=useState('');
  const admin=data.role==='admin';
  const canChange=admin||['sdddriver','driver'].includes(data.role);
  const next=(data.steps[o.stage]||[]).filter(s=>(admin||!['Assigned','Booked','Cancelled'].includes(s))&&(s!=='Cancelled'||o.booking_source==='Manual'));
  async function submit(form){
    await request('dispatch/'+encodeURIComponent(o.order_id),'PATCH',{...form,previous:o.stage});
    reload();
  }
  return <Modal title={'Order '+o.order_id} close={close} submit={canChange&&next.length?submit:null} save="Update order">
    <dl><dt>Customer</dt><dd>{o.customer}</dd><dt>Pickup</dt><dd>{o.pickup}</dd><dt>Delivery</dt><dd>{o.destination}</dd>
      <dt>Schedule</dt><dd>{o.schedule_date} {o.preferred_pickup_time}</dd><dt>Load</dt><dd>{o.total_units} units · {o.total_gross_weight} kg</dd>
      <dt>Driver</dt><dd>{o.driver||'Unassigned'}</dd><dt>Charge</dt><dd>{currency(o.final_payable)} · {o.booking_source}</dd>
      <dt>COD</dt><dd>{o.cod_collection?currency(o.cod_amount):'None'}</dd>
      <dt>Instructions</dt><dd>{[o.pickup_note,o.drop_note].filter(Boolean).join(' · ')||'—'}</dd></dl>
    <ol>{(o.events[0]?.stage==='Booked'?o.events:[{stage:'Booked',at:o.created_at},...o.events]).map((item,i)=>
      <li key={i}><b>{item.stage}</b> · {dateTime(item.at)}{item.note && <p>{item.note}</p>}</li>)}</ol>
    {canChange&&next.length>0&&<>
      <label>Next status<select required name="stage" value={stage} onChange={e=>setStage(e.target.value)}><option value="">Choose action</option>
        {next.map(s=><option key={s} value={s}>{s==='Booked'?'Remove assignment':s==='Assigned'?'Assign driver':s}</option>)}</select></label>
      {stage==='Assigned'&&<label>Approved driver<select name="driver" required defaultValue=""><option value="">Select driver</option>
        {data.drivers.map(d=><option key={d.id} value={d.id}>{d.full_name} · {d.driver_id}</option>)}</select></label>}
      {stage==='Assigned'&&!data.drivers.length&&<p>Approve a driver in <Link className="fl-link" to="/admin-dashboard/fleet">Fleet assignments</Link> first.</p>}
      <label className="wide">Update visible to the customer<textarea name="note" maxLength={500} required={['Cancelled','Exception','Returned'].includes(stage)}/></label>
    </>}
  </Modal>;
}

export default function Dispatch({service,mode='Orders'}){
  const state=useData('dispatch',30000);
  const [params]=useSearchParams();
  const [stage,setStage]=useState('');
  const [selected,setSelected]=useState(null);
  const [booking,setBooking]=useState(false);
  const data=state.data;
  const admin=data?.role==='admin';
  const rows=(data?.orders||[]).filter(o=>!service||o.service===service).filter(o=>{
    if(mode==='Delivery history')return ['Delivered','Returned'].includes(o.stage);
    if(mode==='Outstanding COD')return o.cod_collection && !['Returned','Cancelled','Delivered'].includes(o.stage);
    if(mode==='Incomplete orders')return !['Delivered','Cancelled','Returned'].includes(o.stage);
    if(mode==='Manual orders')return o.booking_source==='Manual';
    return true;
  });
  const columns=[['order_id','Order'],['stage','Status',v=><Badge>{v}</Badge>],['schedule_date','Pickup date'],['customer','Customer'],
    ['pickup','From'],['destination','To'],['driver','Driver',v=>v||'Unassigned'],['final_payable','Charge',currency],['cod_amount','COD',currency]];
  const actions=admin&&<button className="fl-primary" onClick={()=>setBooking(true)}>+ Book order</button>;
  return <Page group={data?.services[service]||'Operations'} title={mode} state={state} actions={actions}>
    {admin&&<div className="fl-links"><Link to="/admin-dashboard/orders">All orders</Link><Link to="/admin-dashboard/fleet">Fleet assignments</Link>
      <Link to={'/admin-dashboard/rates'+(service?'/'+service:'')}>Service rates</Link></div>}
    <Cards items={mode==='Outstanding COD'?[['Pending collections',rows.length],['Amount to collect',currency(rows.reduce((s,o)=>s+Number(o.cod_amount),0))]]:
      [['Orders',rows.length],['Awaiting assignment',rows.filter(o=>o.stage==='Booked').length],['On the road',rows.filter(o=>['Picked up','In transit'].includes(o.stage)).length],['Delivered',rows.filter(o=>o.stage==='Delivered').length]]}/>
    <Grid key={params.get("order")||service||mode} columns={columns} rows={rows.filter(o=>!stage||o.stage===stage)} open={setSelected} initialSearch={params.get('order')||''}
      name="orders" empty="No orders match this view." tools={<select aria-label="Order status" value={stage} onChange={e=>setStage(e.target.value)}>
        <option value="">All statuses</option>{Object.keys(data?.steps||{}).map(s=><option key={s}>{s}</option>)}</select>}/>
    {booking&&data&&<Booking data={data} service={service} reload={state.reload} close={()=>setBooking(false)}/>}
    {selected&&data&&<Details data={data} order={selected} reload={state.reload} close={()=>setSelected(null)}/>}
  </Page>;
}
