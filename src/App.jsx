import Card from './Card'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

function App() {
  let[users, setUsers] = useState([])
  let { register, handleSubmit, reset} = useForm()

  function submitHandler(data) {
    setUsers([...users, data])
    reset()
  }
  return (
  <>
    <form action="" className='w-full m-2 flex justify-center' onSubmit={handleSubmit(submitHandler)}>
      <input type="text"  {...register("name")} placeholder='Name' className='p-2 outline-none border border-neutral-200'/>
      <input type="email" {...register("email")} placeholder='Email' className='p-2 outline-none border border-neutral-200'/>
      <input type="text" {...register("image")} placeholder='Image' className='p-2 outline-none border border-neutral-200'/>
      <input type="submit" value="Add User" className='p-2 bg-blue-500 text-white border border-blue-500 hover:bg-blue-600'/>
    </form>

    <div className='mx-auto flex h-screen w-full items-center justify-center gap-3 flex-wrap'>
        {
          users.length >0 ? users.map(user => <Card name={user.name} email={user.email} image={user.image} />): <h1>No users found</h1>
        }
        
      </div>
  </>
    
  )
}

export default App