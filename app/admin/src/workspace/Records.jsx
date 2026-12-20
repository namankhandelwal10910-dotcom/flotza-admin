import { useState } from 'react';
import { Plus, Archive } from 'lucide-react';
import { Page, Badge, Grid, Modal, Cards } from './UI';
import { request, useData, currency, dateTime } from './api';

function Field({field, value, disabled, services}) {
  const {name,type,required}=field;
  const props={name,required,disabled,defaultValue:value??''};
  const number=['number','percent','money','count','hours','rating','latitude','longitude'].includes(type);
  return <label className={type==='note'?'wide':''}>{name}{required&&!disabled?' *':''}
    {type==='note'?<textarea {...props} maxLength={6000}/>:
      type==='service'?<select {...props}><option value="">Choose service</option>{Object.entries(services).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>:
      <input {...props} type={number?'number':type} step={number?(['rating','count'].includes(type)?1:'any'):undefined}
        min={number&&!['latitude','longitude'].includes(type)?0:undefined} />}
    {type==='url' && /^https?:\/\//i.test(value) && <a className="fl-link" href={value} target="_blank" rel="noreferrer">Open link</a>}
  </label>;
}

export default function Records(props){
  return <Collection key={props.kind+JSON.stringify(props.preset)} {...props}/>;
}

function Collection({kind,initialStatus='',preset={},heading}) {
  const [archived,setArchived]=useState(false);
  const state=useData('records/'+kind+'?archived='+archived,kind==='messages'||kind==='tickets'?20000:0);
  const [editing,setEditing]=useState(null);
  const [filter,setFilter]=useState(initialStatus);
  const [error,setError]=useState('');
  const {spec,admin,rows=[],services}=state.data||{};
  const canAdd=spec&&!archived&&(admin||!spec.readOnly);
  const ticket=kind==='tickets'&&!admin;
  const canEdit=canAdd&&(!editing?.id || (admin||(!spec.appendOnly&&!ticket)));
  const visible=rows.filter(r=>(!filter || filter===r.status)&&Object.entries(preset).every(([key,v])=>r.fields[key]===v));
  const data=visible.map(r=>({...r,...r.fields}));
  const columns=(spec?.fields||[]).map(({name,type})=>[name,name,v=>v==null?'—':type==='money'?currency(v):type==='service'?services[v]:v]);
  if(kind==='messages'||(admin&&kind==='tickets')) columns.unshift(['owner_id','From']);
  columns.push(['status','Status',v=><Badge>{v}</Badge>],['updated_at','Updated',dateTime]);
  const sum=key=>visible.reduce((s,r)=>s+Number(r.fields[key]||0),0);
  const metrics=[['Matching records',visible.length]];
  if(spec?.fields.some(f=>f.name==='Amount'))metrics.push(['Total amount',currency(sum('Amount'))]);
  if(kind==='payroll')metrics.push(['Net pay',currency(sum('Gross')-sum('Deductions'))]);
  if(kind==='targets')metrics.push(['Target',currency(sum('Target'))],['Achieved',currency(sum('Achieved'))]);
  if(kind==='campaigns')metrics.push(['Budget',currency(sum('Budget'))],['Spend',currency(sum('Spend'))],['Leads',sum('Leads')]);
  async function save(form){
    const {status,...values}=form;
    await request('records/'+kind+(editing.id?'/'+editing.id:''),editing.id?'PUT':'POST',{
      fields:{...editing.fields,...values,...preset},status:status||editing.status||spec.stages[0],revision:editing.revision
    });
    state.reload();
  }
  async function archive(){
    if(!confirm(archived?'Restore this record?':'Archive this record? You can restore it later.'))return;
    try {
      await request('records/'+kind+'/'+editing.id,'PUT',{fields:editing.fields,revision:editing.revision,status:editing.status,archived:!archived});
      setEditing(null);state.reload();
    }catch(e){setError(e.message);}
  }
  return <Page group={spec?.group||'Flotza'} title={heading||spec?.title||'Records'} state={state} actions={<>
    {admin&&<button onClick={()=>{setArchived(!archived);setEditing(null)}}><Archive size={16}/>{archived?'Current':'Archive'}</button>}
    {canAdd&&<button className="fl-primary" onClick={()=>{setEditing({fields:preset});setError('')}}><Plus size={17}/>{ticket?'New ticket':kind==='messages'?'New message':'Add record'}</button>}</>}>
    {['email','landing','social','campaigns','content'].includes(kind)&&<p>Plan and review work here. Saving a record does not send or publish it.</p>}
    {spec?.group==='Finance'&&<p>Record keeping only. No payment or wallet transfer is made.</p>}
    {metrics.length>1 && <Cards items={metrics}/>}
    <Grid name={kind} rows={data} columns={columns} open={row=>{setEditing(row);setError('')}}
      tools={<select aria-label="Filter status" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option>
        {spec?.stages.map(s=><option key={s}>{s}</option>)}</select>} empty={filter?'No records match this status.':archived?'No archived records.':'No records here yet.'}/>
    {editing && spec && <Modal title={spec.title+(editing.id?' #'+editing.id:'')} close={()=>setEditing(null)} submit={canEdit?save:null}
      save={editing.id?'Save changes':ticket?'Submit ticket':kind==='messages'?'Post message':'Create'}
      actions={<>{admin && editing.id && <button type="button" onClick={archive}>{archived?'Restore':'Archive'}</button>}
        {editing.id && <button type="button" onClick={()=>window.print()}>Print</button>}</>}>
      {spec.fields.filter(f=>!(ticket&&!editing.id&&f.name==='Reply')).map(f=><Field key={f.name} field={f} disabled={!canEdit||f.name in preset}
        value={editing.fields[f.name]} services={services}/>)}
      {spec.stages.length>1 && <label>Status<select name="status" defaultValue={editing.status} disabled={!canEdit||ticket}>
        {spec.stages.map(s=><option key={s}>{s}</option>)}</select></label>}
      {error&&<p role="alert" className="fl-error">{error}</p>}
    </Modal>}
  </Page>;
}
