import { useState } from "react";
import { AuthAPI } from "../../api/api";

export default function ForgotPassword(){
  const [email,setEmail]=useState("");

  const submit=async(e)=>{ 
    e.preventDefault(); 
    await AuthAPI.forgot({email});
    alert("Reset link sent"); 
  };
  
  return (
    <div className="page max-w-md">
      <form onSubmit={submit} className="card space-y-4">
        <h2 className="text-xl font-semibold">Forgot Password</h2>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="form-input w-full" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <button className="btn w-full">Send reset link</button>
      </form>
    </div>
  );
}
