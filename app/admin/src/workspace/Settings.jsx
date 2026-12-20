import { useState } from 'react';
import { Page } from './UI';
import { request } from './api';

export default function Settings(){
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault();
    const form=e.currentTarget;
    const {current,password,repeat}=Object.fromEntries(new FormData(form));
    if(password!==repeat)return setMessage('New passwords must match.');
    setBusy(true);
    try{await request('password','POST',{current,password}); form.reset();setMessage('Password changed.');}
    catch(err){setMessage(err.message);}
    finally{setBusy(false);}
  }
  return <Page group="Account" title="Change password">
    <form className="fl-panel" style={{padding:22,maxWidth:620}} onSubmit={submit}>
      <div className="fl-form">
        <label className="wide">Current password<input name="current" type="password" autoComplete="current-password" required/></label>
        <label>New password<input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" required/></label>
        <label>Confirm password<input name="repeat" type="password" minLength={8} autoComplete="new-password" required/></label>
        <p role="status">{message}</p><button className="fl-primary" disabled={busy}>Update password</button>
      </div>
    </form>
  </Page>;
}
