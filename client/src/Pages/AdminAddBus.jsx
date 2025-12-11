import React, { useState } from "react";

import { useBus } from "../context/BusContext";
import "./css/AdminAddBus.css";


export default function AdminAddBus(){
  const { buses, addBus, editBus, deleteBus } = useBus();
  const [form, setForm] = useState({ operator:"", from:"", to:"", departure:"", seats:30, fare:499, type:"AC Seater" });
  const [edit, setEdit] = useState(null);

  function onAdd(e){
    e.preventDefault();
    addBus(form);
    setForm({ operator:"", from:"", to:"", departure:"", seats:30, fare:499, type:"AC Seater" })
  }

  function onEditSubmit(){
    editBus(edit.id, edit);
    setEdit(null);
  }

  return (
    <div className="container" style={{padding:20}}>
      <div className="card" style={{padding:16}}>
        <h2>Add Bus</h2>
        <form className="stack-sm" onSubmit={onAdd}>
          <input placeholder="Operator" value={form.operator} onChange={e=>setForm({...form,operator:e.target.value})}/>
          <input placeholder="From" value={form.from} onChange={e=>setForm({...form,from:e.target.value})}/>
          <input placeholder="To" value={form.to} onChange={e=>setForm({...form,to:e.target.value})}/>
          <input type="datetime-local" value={form.departure} onChange={e=>setForm({...form,departure:e.target.value})}/>
          <input type="number" value={form.seats} onChange={e=>setForm({...form,seats:+e.target.value})}/>
          <input type="number" value={form.fare} onChange={e=>setForm({...form,fare:+e.target.value})}/>
          <button className="btn" type="submit">Add</button>
        </form>
      </div>

      <h3 style={{marginTop:20}}>Buses</h3>
      <div style={{display:"grid",gap:12}}>
        {buses.map(b => (
          <div key={b.id} className="card" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontWeight:700}}>{b.operator} • {b.from}→{b.to}</div>
              <div className="small">Fare: ₹{b.fare} • Seats left: {b.seats}</div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn" onClick={()=>setEdit(b)}>Edit</button>
              <button className="btn" onClick={()=>{ if(confirm("Delete?")) deleteBus(b.id) }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!edit} onClose={()=>setEdit(null)}>
        {edit && <>
          <h3>Edit bus</h3>
          <input value={edit.operator} onChange={e=>setEdit({...edit,operator:e.target.value})}/>
          <input value={edit.from} onChange={e=>setEdit({...edit,from:e.target.value})}/>
          <input value={edit.to} onChange={e=>setEdit({...edit,to:e.target.value})}/>
          <input type="datetime-local" value={edit.departure} onChange={e=>setEdit({...edit,departure:e.target.value})}/>
          <input value={edit.fare} onChange={e=>setEdit({...edit,fare:+e.target.value})}/>
          <div style={{marginTop:10}}>
            <button className="btn" onClick={onEditSubmit}>Save</button>
            <button style={{marginLeft:8}} onClick={()=>setEdit(null)}>Cancel</button>
          </div>
        </>}
      </Modal>
    </div>
  )
}
