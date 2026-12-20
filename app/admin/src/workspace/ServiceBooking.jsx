import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { apiSlice } from '../lib/api/apiSlice';
import { Page } from './UI';
import { request, useData, currency } from './api';

export default function ServiceBooking({rental}){
  const state=useData('booking');
  const dispatch=useDispatch();
  const [quote,setQuote]=useState(null);
  const [error,setError]=useState('');
  const [order,setOrder]=useState('');
  const [busy,setBusy]=useState(false);
  const options=Object.entries(state.data?.services||{}).filter(([id])=>!rental||id==='intracity-rental');
  async function submit(event){
    event.preventDefault();
    if(busy)return;
    const form=event.currentTarget;
    const fields=Object.fromEntries(new FormData(form));
    setError('');setBusy(true);
    try{
      if (!quote){
        setQuote(await request('booking/quote','POST',fields));
      }else{
        const saved=await request('booking','POST',{...fields,total:quote.total});
        setOrder(saved.order_id);
        setQuote(null);
        form.reset();
        state.reload();
        dispatch(apiSlice.util.invalidateTags(['Order','Profile']));
      }
    }catch(e){setError(e.message);setQuote(null);}
    finally{setBusy(false);}
  }
  return <Page group="Wallet booking" title={rental?'Rent a carrier':'Book by service'} state={state}>
    {order&&<p role="status">Order {order} booked. <Link className="fl-link" to="/customer-dashboard/tracking-status">Track delivery</Link></p>}
    {!options.length?<p>No active rates for this service yet. <Link className="fl-link" to="/customer-dashboard/support">Ask support for a quote</Link></p>:
      <form className="fl-form" onSubmit={submit} onChange={()=>{setQuote(null);setOrder('');setError('')}}>
        <label>Service<select name="service" required>{options.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
        <label>Pickup date<input type="date" name="date" required/></label>
        <label>Pickup address<input name="pickup" required maxLength={250}/></label>
        <label>Delivery address<input name="destination" required maxLength={250}/></label>
        <label>Packages<input type="number" min="1" defaultValue="1" name="units" required/></label>
        <label>Total kg<input type="number" min="0.01" step="0.01" name="weight" required/></label>
        <label>Goods<input name="commodity" required maxLength={250}/></label>
        <label>Discount code<input name="code" maxLength={200}/></label>
        <label className="wide">Pickup instructions<textarea name="note" maxLength={500}/></label>
        {error&&<p role="alert" className="fl-error">{error}</p>}
        {quote&&<dl><dt>Charge</dt><dd>{currency(quote.subtotal)}</dd><dt>Discount</dt><dd>{currency(quote.discount)}</dd>
          <dt>Wallet debit</dt><dd><b>{currency(quote.total)}</b></dd></dl>}
        <button disabled={busy} className="fl-primary wide">{busy?'Please wait…':quote?'Pay '+currency(quote.total)+' and book':'Get quote'}</button>
      </form>}
  </Page>;
}
