import React, { useCallback, useEffect, useRef, useState } from 'react'
import { generatePassword } from './Generate';
import { calculateStrength } from '../utils/PasswordStrength';
const PasswordGenerator = () => {
    const [password,setPassword]=useState("");
    const [length,setLength]=useState(12);
    const[uppercase,setUppercase]=useState(true);
    const[lowercase,setLowercase]=useState(true);
    const[symbols,setSymbols]=useState(true);
    const[numbers,setNumbers]=useState(true);
    const[copied,setCopied]=useState(false);
    const[excludeSimilar,setExcludeSimilar]=useState(false);
    const passwordRef=useRef(null);
    const strength=calculateStrength(password);

    const handlePassword=useCallback(()=>{
         const newPassword=generatePassword({
        length,
        uppercase,
        lowercase,
        numbers,
        symbols,
        excludeSimilar

    });
    return newPassword;
    },[  length,uppercase,lowercase, numbers,symbols,excludeSimilar])
    const copyPassword=async()=>{
        try{
      await navigator.clipboard.writeText(password);
      passwordRef.current?.select();
      setCopied(true);
      setTimeout(()=>{
      setCopied(false);
      },2000);
        }catch(err){
            console.log(err);
        }
    };
  useEffect(()=>{
    setPassword(handlePassword());
  },[handlePassword])
   
  return (
   
    <div className="min-h-screen bg-gray-900 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-xl p-8 w-[450px]">
      <h1 className="text-3xl font-bold text-center mb-6">
    Password Generator
</h1>
   <div className="relative w-full">
  <input
    ref={passwordRef}
    type="text"
    value={password}
    readOnly
    placeholder="Generate Password"
    className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-14 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <button
   className="absolute right-3 top-1/2 -translate-y-1/2 text-xl hover:scale-110 transition"
   onClick={copyPassword}
  >
    📋
  </button>
  {
    copied && (<p className="text-green-500 text-sm mt-2">
        Password Copied!
    </p>)
  }
</div>
 <div className='mt-4'>
        <div className='flex justify-between mb-1'>
            <span>Password Strength</span>
            <span>{strength.label}</span>
             <span>{strength.score}</span>
        </div>
        <div className='w-full h-3 bg-gray-300 rounded-full'>
            <div className={`${strength.color} h-3 rounded-full transition-all duration-300`}
            style={{width:`${(strength.score/6)*100}%`}}
            />

            
        </div>
    </div>

<div className="mt-6">

    <div className="mb-5">
        <div className="flex justify-between mb-2">
            <h4 className="font-semibold">
                Password Length
            </h4>

            <span className="font-bold text-blue-600">
                {length}
            </span>
        </div>

        <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e)=>setLength(Number(e.target.value))}
            className="w-full cursor-pointer"
        />
    </div>
   

    <div className="space-y-3">

        <label className="flex items-center gap-3 cursor-pointer">
            <input
                type="checkbox"
                checked={uppercase}
                onChange={()=>setUppercase(prev=>!prev)}
            />
            <span>Uppercase</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
            <input
                type="checkbox"
                checked={lowercase}
                onChange={()=>setLowercase(prev=>!prev)}
            />
            <span>Lowercase</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
            <input
                type="checkbox"
                checked={numbers}
                onChange={()=>setNumbers(prev=>!prev)}
            />
            <span>Numbers</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
            <input
                type="checkbox"
                checked={symbols}
                onChange={()=>setSymbols(prev=>!prev)}
            />
            <span>Symbols</span>
        </label>
         <label className="flex items-center gap-3 cursor-pointer">
            <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={()=>setExcludeSimilar(prev=>!prev)}
            />
            <span>Exclude Similar</span>
        </label>

    </div>

</div>
    

    <button
className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
onClick={handlePassword}
>
Generate Password
</button>
    </div>
    </div>
  
  )
}

export default PasswordGenerator