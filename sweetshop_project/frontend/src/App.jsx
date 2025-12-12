import React, {useState, useEffect} from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function App(){
  const [sweets,setSweets] = useState([]);
  useEffect(()=> {
    fetchSweets();
  },[]);
  async function fetchSweets(){
    try{
      const res = await axios.get(API + '/api/sweets');
      setSweets(res.data);
    }catch(e){ console.error(e) }
  }
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h2>Sweet Shop</h2>
      <ul>
        {sweets.map(s=> (
          <li key={s.id}>{s.name} - {s.category} - ₹{s.price} - Qty: {s.quantity}
            <button disabled={s.quantity<=0} style={{marginLeft:10}}>Purchase</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;