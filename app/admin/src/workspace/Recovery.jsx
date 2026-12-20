import {useState} from 'react';
import {Link} from 'react-router-dom';
import {request,useData,dateTime} from './api';
import {Page,Grid} from './UI';

export default function Recovery({admin=false}){
  const state=useData(admin?'recovery':null);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [code,setCode]=useState('');
  async function send(path,data){
    if(busy)return;
    setBusy(true);setMessage('');setCode('');
    try{
      const result=await request('recovery/'+path,'POST',data);
      if(admin){setCode(result);state.reload();}
      else setMessage(result);
    }catch(e){setMessage(e.message);}
    finally{setBusy(false);}
  }
  function submit(e){
    e.preventDefault();
    send(e.currentTarget.name,Object.fromEntries(new FormData(e.currentTarget)));
    e.currentTarget.reset();
  }
  if(admin)return <Page group="People" title="Account recovery" state={state}>
    <p>Verify the account holder independently before issuing a one-time code. Send it privately to the verified owner. It expires after 15 minutes.</p>
    {code&&<div className="fl-panel p-5 break-all">One-time code <strong>{code}</strong> <button onClick={()=>setCode('')}>Hide</button></div>}
    <p role="status">{message}</p>
    <Grid rows={state.data||[]} columns={[['email','Account'],['account_type','Type'],['requested_at','Requested',dateTime],['state','State'],
      ['id','Action',(id,row)=><button disabled={busy} onClick={()=>{if(confirm('I verified the owner of '+row.email+'. Issue a new code?'))send(id+'/issue',{verified:true})}}>Issue code</button>]]}/>
  </Page>;
  return <div className="max-w-xl mx-auto mt-10"><Page group="Flotza" title="Recover your account">
    <p>Request a code from your administrator. After they verify your identity, enter the code below.</p>
    <form className="fl-panel p-5 fl-form" name="request" onSubmit={submit}>
      <label>Account<select name="type">{['customer','vendor','driver','employee'].map(t=><option key={t}>{t}</option>)}</select></label>
      <label>Email<input type="email" name="email" required/></label><button disabled={busy}>Request review</button>
    </form>
    <p role="status">{message}</p>
    <form className="fl-panel p-5 fl-form" name="complete" onSubmit={submit}>
      <label>One-time code<input name="code" required/></label><label>New password<input name="password" autoComplete="new-password" type="password" minLength={8} maxLength={72} required/></label>
      <button className="fl-primary" disabled={busy}>Reset password</button>
    </form>
    <Link to="/login" className="fl-link">Back to login</Link>
  </Page></div>;
}
