import { useEffect, useState } from "react";
import { WardenAPI } from "../../api/api";

export default function Supplies() {
  const [items, setItems] = useState([]);
  const [name,setName] = useState(""); 
  const [qty,setQty] = useState(0);

  const fetchSupplies = async () => {
    const { data } = await WardenAPI.supplies();
    setItems(data);
  };

  const add = async (e) => {
    e.preventDefault();
    await WardenAPI.addSupply({ name, qty });
    setName(""); setQty(0);
    fetchSupplies();
  };

  const useItem = async (id) => {
    await WardenAPI.useSupply(id, { qty:1 });
    fetchSupplies();
  };

  useEffect(()=>{ fetchSupplies(); }, []);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={add} className="card space-y-4">
        <h2 className="text-xl font-semibold">Add Supply</h2>
        <input className="form-input w-full" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input type="number" className="form-input w-full" placeholder="Qty" value={qty} onChange={e=>setQty(e.target.value)} required />
        <button className="btn w-full">Add</button>
      </form>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Inventory</h2>
        <ul className="space-y-3">
          {items.map(i=>(
            <li key={i.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span>{i.name}</span>
              <div className="flex items-center gap-3">
                <span>Qty: {i.qty}</span>
                <button className="btn" onClick={()=>useItem(i.id)}>Use 1</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
