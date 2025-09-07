'use client'
import axios from "axios";
import{ signIn } from 'next-auth/react'

import { useState } from "react"

export default function RegisterUser(){
    const[form, setForm] = useState({
        name : "",
        email : "",
        password : "",
    })


    async function handleLogin(e){
        e.preventDefault();
        const email = form.email
        const password = form.password
        try{
            const res = await signIn("credentials",{
                email,
                password
            })
           if (res?.error) {
      setError(res.error);
    } else {
      window.location.href = "/";
    }
        } catch(err){
            console.log(err);
            
        }
    }




    return(
        <>
        <div className="m-10 w-full flex flex-col items-center">
            <form onSubmit={handleLogin} className="border-2">
                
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
                    <label htmlFor="">Password</label>
                    <div className="w-full max-w-sm ">
                    <input type="text"
                    className="w-full text-sm border border-black rounded-md px-3 py-2   "
                    value={form.password}
                    onChange={(e) => setForm({...form, password : e.target.value})}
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