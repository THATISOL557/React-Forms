import React from 'react'

function Card({name, email, image}) {
  return (
    <div className='bg-neutral-200 h-50 w-50 rounded-lg p-3 '>
        <div className='flex justify-center'>
            <img className='w-16 h-16 rounded-full inline object-cover'  src={image} alt="" />
        </div>
        <h1 className='mt-2 text-center'>{name}</h1>
        <p className='text-sm text-neutral-800 text-center'>{email}</p>
        <p className='text-xs mt-2 text-neutral-600 overflow-hidden text-center text-ellipsis'>Lorem ipsum dolor sit amet iuwegF idfuhbgodhf kjhgytfyg jiouytyrdtfyg ohuiytdhiot tyesdfg ierogiho iwefvnow</p>
    </div>
  )
}

export default Card