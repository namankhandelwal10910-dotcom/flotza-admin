import { useState, useEffect, useCallback } from 'react';

export const currency = value => Number(value || 0).toLocaleString('en-IN',{style:'currency',currency:'INR'});
export const dateTime = value => value ? new Date(value).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}) : '—';
export const titleCase = key => key.replaceAll('_',' ').replace(/^\w/,s=>s.toUpperCase());

export function download(blob, name) {
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.download=name;
  a.href=url;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export async function request(path, method='GET', data, signal) {
  const response=await fetch(import.meta.env.VITE_BASE_URL+'/api/workspace/'+path,{
    method,signal,headers:{Authorization:'Bearer '+localStorage.getItem('token'),'Content-Type':'application/json'},
    body:data===undefined ? undefined : JSON.stringify(data)
  });
  if (response.ok && path.endsWith('/resume')) return response.blob();
  const result=await response.json().catch(()=>null);
  if (!response.ok || !result?.success) throw new Error(result?.message ||
    (response.status===401 ? 'Session expired. Sign in again.' : response.status===403 ? 'Access denied.' : 'Could not load this page.'));
  return result.data;
}

export function useData(path,interval=0) {
  const [state,setState]=useState({});
  const [version,setVersion]=useState(0);
  const reload=useCallback(()=>setVersion(v=>v+1),[]);
  useEffect(()=>{
    if(!path)return;
    const controller=new AbortController();
    const load=()=>request(path,'GET',undefined,controller.signal)
      .then(data=>setState({path,data}))
      .catch(e=>{if(!controller.signal.aborted)setState({path,error:e.message})});
    load();
    const timer=interval && setInterval(()=>{if(!document.hidden)load()},interval);
    return ()=>{controller.abort();clearInterval(timer);};
  },[path,version,interval]);
  return {...(state.path===path ? state : {}),reload};
}
