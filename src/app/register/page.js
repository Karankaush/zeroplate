'use client'
import axios from "axios";

import { useState } from "react"

export default function RegisterUser(){
    const[form, setForm] = useState({
        name : "",
        email : "",
        password : "",
        role : "",
        address : "",
    })


    async function handleRegister(e){
        e.preventDefault();
        try{
            const res = await axios.post('/api/register', form)
            if(res.data.success){
                console.log("User Registerd Successfully")
            }
            else{
                console.log(res.data.message)
            }
        } catch(err){
            console.log(err);
            
        }
    }




    return(
        <>
        <div className="m-10 w-full flex flex-col items-center">
            <form onSubmit={handleRegister} className="border-2">
                <div className="m-3">
                    <label htmlFor="">Name</label>
                    <div className="w-full max-w-sm ">
                    <input type="text"
                    className="w-full text-sm border border-black rounded-md px-3 py-2   "
                    value={form.name}
                    onChange={(e) => setForm({...form, name : e.target.value})}
                     />
                     </div>

                </div>
                <div className="m-3">
                    <label htmlFor="">Email</label>
                    <div className="w-full max-w-sm ">
                    <input type="text"
                    className ="w-full text-sm border border-black rounded-md px-3 py-2   "
                    value={form.email}
                    onChange={(e) => setForm({...form, email : e.target.value})}
                     />
                     </div>

                </div>


                <div className="m-3">
                    <label htmlFor="">Role</label>
                    <div className="w-full max-w-sm ">
                    <select name="" id=""
                    value={form.role}
                    className="w-full border border-gray-300 rounded-xl px-5 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                   
                    >
                        
                        <option value="">Select option</option>
                        <option value="donor">Donor</option>
                        <option value="ngo">NGO</option>
                        <option value="volunteer">Volunteer</option>
                    </select>
                     </div>

                </div>


                <div className="m-3">
                    <label htmlFor="">Password</label>
                    <div className="w-full max-w-sm ">
                    <input type="text"
                    className="w-full text-sm border border-black rounded-md px-3 py-2   "
                    value={form.password}
                    onChange={(e) => setForm({...form, password : e.target.value})}
                     />
                     </div>
                    

                </div>


                <div className="m-3">
                    <label htmlFor="">Address</label>
                    <div className="w-full max-w-sm ">
                    <input type="text"
                    className="w-full text-sm border border-black rounded-md px-3 py-2   "
                    value={form.address}
                    onChange={(e) => setForm({...form, address : e.target.value})}
                     />
                     </div>
                     <div className=" text-center mt-2 ">
                        <button type="submit" className="bg-blue-500 hover:bg-blue-600 p-2 rounded-md" > Submit</button>
                     </div>

                </div>
            </form>
        </div>
        
        </>
    )
}