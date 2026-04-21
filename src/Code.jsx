//useRef Hook

import App from "./App"

// let nameInput = useRef()
  // let emailInput = useRef()

  // function submitHandler(e) {
  //   e.preventDefault()
  //   console.log(nameInput.current.value, emailInput.current.value)
  //   nameInput.current.value = ''
  //   emailInput.current.value = ''
  // }

/* <form className='w-100 shadow-lg p-4 rounded-lg' action="" onSubmit={submitHandler}>
        <h1 className='text-xl font-bold'>This is a useRef Input</h1>
        <p>In useRef, we target the input field using the ref attribiute, then we can access the value using ref.current.value</p>
        <input ref={nameInput} className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' type="text" placeholder='Enter name' />
        <input ref={emailInput} className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' type="email" placeholder='Enter email' />
        <input className='bg-violet-100 text-violet-600 p-3 rounded' type="submit" />
      </form> */

      //Controlled Component
      //import React, { useRef,useState } from 'react'

//   let[value, setValue] = useState({name: '', email: ''})
//   function submitHandler(e) {
//     e.preventDefault()
//     console.log(value.name, value.email)
//     setValue({name: '', email: ''})}


    //   <form action="" onSubmit={submitHandler}>
    //     <input type="text" onChange={event => setValue({...value, name: event.target.value})}  placeholder='Name' className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' />
    //     <input type="email" onChange={event => setValue({...value, email: event.target.value})}  placeholder='Email' className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' />
    //     <input className='' type="submit" value="Submit" />

    //   </form>

    //React Hook Form
    // import { useForm } from "react-hook-form"
    // let {register, handleSubmit, reset} = useForm()
    // function submitHandler(data) {
    //     console.log(data)
    //     reset()
    // }

    //  <form action="" onSubmit={handleSubmit(submitHandler)}>
    //     <input {...register("name")} type="text" placeholder='Name' className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' />
    //     <input {...register("email")} type="email" placeholder='Email' className='w-full border outline-none p-3 rounded-lg mb-2 border-neutral-100' />
    //     <input className='' type="submit" value="Submit" />
    //   </form>


    // Bill Split App
//     import { useState } from 'react'
//     import { useForm } from 'react-hook-form'

//     let [bill, setBill] = useState('🚘⛱️')
//     let{ register, handleSubmit, reset} = useForm()
//     function submitHandler(data) {  
//     let totalBill = Number(data.totalBill)
//     let numFriends = Number(data.numFriends)
//     let splitAmount = totalBill / numFriends
//     setBill(`Each person should pay ₹${splitAmount.toFixed(2)}`)
//     reset()
// }

//     <form action="" className="w-100  text-center" onSubmit={handleSubmit(submitHandler)}>
//       <h1 className="text-4xl">{bill}</h1>
//       <h1 className="text-xl font-bold">Split the bill among your friends!</h1>
//       <p className="text-sm text-neutral-400">Enter total bill amount and the number of friends to calculate how much each person should pay</p>
//      <div className="flex gap-2 mt-4">
//        <input type="text" {...register("totalBill")} className="w-1/2 border p-3 outline-none rounded-xl" placeholder="Total Bill Amount" />
//        <input type="text" {...register("numFriends")} className="border p-3 outline-none rounded-xl" placeholder="Number of Friends" />
//      </div>
//      <input type="submit" className="mt-2 w-full bg-black p-2 text-white rounded-lg hover:cursor-pointer" value="Split Bill" />
//      </form>