import { useState, useRef, useEffect } from 'react';
import { Download, RefreshCw, Search, X, Inbox } from 'lucide-react';
import { download } from './api';
import './workspace.css';

export function Page({group,title,actions,children,state}) {
  return <section className="fl-work">
    <div className="fl-heading"><div><small>{group}</small><h1>{title}</h1></div>
      <div className="fl-actions">{actions}{state && <button onClick={state.reload} title="Refresh" aria-label="Refresh"><RefreshCw size={16}/></button>}</div>
    </div>
    {state?.error ? <p className="fl-error" role="alert">{state.error}</p> :
      state && !state.data ? <p role="status">Loading…</p> : children}
  </section>;
}

export function Badge({children}) {
  const tone=/^(Active|Delivered|Approved|Paid|Resolved|Received|Won|Available|Hired|Present)$/.test(children) ? 'good' :
    /Exception|Cancel|Declined|Expired|Lost|Suspend|Escalat|Absent|Return/.test(children) ? 'bad' : '';
  return <span className={'fl-badge '+tone}>{children}</span>;
}

export function Cards({items}){
  return <div className="fl-cards">{items.map(([label,value,href])=>{
    const Tag=href?'a':'div';
    return <Tag key={label} href={href}><span>{label}</span><strong>{value}</strong></Tag>;
  })}</div>;
}

export function Modal({title,children,close,submit,save='Save changes',actions}){
  const ref=useRef(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{const el=ref.current; el.showModal();return ()=>el.close();},[]);
  async function commit(e){
    e.preventDefault();
    if(busy || !submit)return;
    setBusy(true); setError('');
    try {await submit(Object.fromEntries(new FormData(e.currentTarget)));close();}
    catch(err){setError(err.message);setBusy(false);}
  }
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();if(!busy)close();}}>
    <form onSubmit={commit}>
      <div className="fl-heading"><h2>{title}</h2><button type="button" disabled={busy} aria-label="Close" onClick={close}><X size={17}/></button></div>
      <div className="fl-form">{children}</div>
      {error && <p className="fl-error" role="alert">{error}</p>}
      <footer>{actions}<button type="button" disabled={busy} onClick={close}>{submit?'Cancel':'Close'}</button>
        {submit && <button disabled={busy} className="fl-primary">{busy?'Saving…':save}</button>}</footer>
    </form>
  </dialog>;
}

export function Grid({rows,columns,open,tools,empty='No records yet.',name='records',initialSearch=''}) {
  const [query,setQuery]=useState(initialSearch);
  const [page,setPage]=useState(0);
  const [sort,setSort]=useState({});
  const filtered=rows.filter(row=>Object.values(row).join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if(sort.key)filtered.sort((a,b)=>String(a[sort.key]??'').localeCompare(String(b[sort.key]??''),undefined,{numeric:true})*sort.direction);
  const last=Math.max(0,Math.ceil(filtered.length/12)-1);
  const current=Math.min(page,last);
  function csv(){
    const quote=v=>{
      const s=String(v??'');
      return '"'+(/^\s*[+=@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
    };
    const content=[columns.map(c=>c[1]),...filtered.map(row=>columns.map(c=>row[c[0]]))];
    download(new Blob(['\uFEFF'+content.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),name+'.csv');
  }
  return <div className="fl-panel">
    <div className="fl-toolbar"><label><Search size={17}/><input type="search" placeholder="Search records" aria-label="Search records" value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>{tools}
      <button onClick={csv} disabled={!filtered.length}><Download size={16}/>Export CSV</button></div>
    <div className="fl-scroll"><table><thead><tr>{columns.map(([key,label])=><th key={key}><button onClick={()=>setSort({key,direction:sort.key===key?-sort.direction:1})}>{label} {sort.key===key?(sort.direction>0?'↑':'↓'):''}</button></th>)}{open&&<th>Details</th>}</tr></thead>
      <tbody>{filtered.slice(current*12,current*12+12).map((row,i)=><tr key={row.id||row.order_id||i}>
        {columns.map(([key,,render])=><td key={key}>{render?render(row[key],row):row[key]??'—'}</td>)}
        {open&&<td><button onClick={()=>open(row)}>Open</button></td>}
      </tr>)}</tbody></table></div>
    {!filtered.length && <div className="fl-empty"><Inbox size={30}/>{query?'No matching records.':empty}</div>}
    <footer><span>{filtered.length} records</span><button disabled={!current} onClick={()=>setPage(current-1)}>Previous</button>
      {current+1} / {last+1}<button disabled={current>=last} onClick={()=>setPage(current+1)}>Next</button></footer>
  </div>;
}
