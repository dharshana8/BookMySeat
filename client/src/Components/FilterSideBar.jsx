import React, { useState } from "react";

export default function FilterSidebar({ filters, setFilters, sortBy, setSortBy }) {
  const [local,setLocal] = useState(filters);

  function apply(){ setFilters(local) }

  return (
    <aside style={{width:260}}>
      <div className="card">
        <h4>Filters</h4>

        <div>
          <label>Bus Type</label>
          <select value={local.type||""} onChange={e=>setLocal({...local,type:e.target.value})}>
            <option value="">All</option>
            <option value="AC Seater">AC Seater</option>
            <option value="AC Sleeper">AC Sleeper</option>
            <option value="Non-AC">Non-AC</option>
          </select>
        </div>

        <div>
          <label>Fare range</label>
          <input type="number" placeholder="Min" onChange={e=>setLocal({...local,minFare:+e.target.value||0})} />
          <input type="number" placeholder="Max" onChange={e=>setLocal({...local,maxFare:+e.target.value||9999})} />
        </div>

        <div>
          <label>Sort</label>
          <select value={sortBy||""} onChange={e=>setSortBy(e.target.value)}>
            <option value="">Relevance</option>
            <option value="price_asc">Price — Low to High</option>
            <option value="price_desc">Price — High to Low</option>
          </select>
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" onClick={apply}>Apply</button>
        </div>
      </div>
    </aside>
  );
}
