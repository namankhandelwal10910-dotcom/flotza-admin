import { useState } from 'react';
import { Page, Grid, Modal, Badge } from './UI';
import { useData, request, download, dateTime, titleCase } from './api';

const titles={applications:'Job applications',staff:'Staff access',drivers:'Fleet assignments',activity:'Activity log',ledger:'Wallet ledger',fleet:'My drivers'};
function Resume({row}){
  const [error,setError]=useState('');
  async function get(){
    try {download(await request('applications/'+row.id+'/resume'),row.resume_name);}
    catch(e){setError(e.message);}
  }
  return <div className="wide"><button type="button" onClick={get}>Download resume</button>{error}</div>;
}
export default function Directory({list}){
  const state=useData(list==='fleet'?'fleet':'list/'+list);
  const vendors=useData(list==='drivers'?'list/vendors':null);
  const [row,setRow]=useState(null);
  const keys=Object.keys(state.data?.[0]||{}).filter(k=>!['id','review_note','resume_name'].includes(k));
  async function submit(form){
    await request(list+'/'+row.id,'PATCH',form);
    state.reload();
  }
  const editable=['applications','staff','drivers'].includes(list);
  const statuses={applications:['Received','Shortlisted','Interview','Hired','Declined'],drivers:['New','Approved','Hold','Suspended','Blacklisted'],staff:['Active','Suspended','Terminated']};
  return <Page group="Directory" title={titles[list]} state={state}>
    <Grid rows={state.data||[]} columns={keys.map(key=>[key,titleCase(key),v=>key==='created_at'?dateTime(v):['stage','status'].includes(key)?<Badge>{v}</Badge>:v??'—'])}
      name={list} open={setRow}/>
    {row && <Modal title={titles[list]} submit={editable?submit:null} close={()=>setRow(null)}>
      <dl>{keys.map(k=><div key={k} style={{display:'contents'}}><dt>{titleCase(k)}</dt><dd>{k==='created_at'?dateTime(row[k]):row[k]||'—'}</dd></div>)}</dl>
      {list==='applications'&&<><Resume row={row}/><label className="wide">Review notes<textarea name="note" defaultValue={row.review_note}/></label></>}
      {list==='drivers'&&<label>Vendor<select name="vendor" defaultValue={row.vendor_code||''} disabled={!vendors.data}>
        <option value="">Independent</option>{vendors.data?.map(v=><option key={v.vendor_id} value={v.vendor_id}>{v.business_name||v.full_name} · {v.vendor_id}</option>)}</select></label>}
      {list==='staff'&&<label>Access role<select name="role" defaultValue={row.app_roles}>
        {['staff','executive','manager','admin'].map(v=><option key={v}>{v}</option>)}</select></label>}
      {editable&&<label>Status<select name={list==='applications'?'stage':'status'} defaultValue={row.stage||row.status}>
        {statuses[list].map(s=><option key={s}>{s}</option>)}</select></label>}
    </Modal>}
  </Page>;
}
