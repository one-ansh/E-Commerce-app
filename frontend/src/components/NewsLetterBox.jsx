import React from 'react'

const NewsLetterBox = () => {

  const onSubmitHandler = (event) => {
    event.preventDefault();
  }

  return (
    <div className='text-center py-10'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now to get Exclusive offers and discounts</p>
        <p className='text-gray-500'>
            Join our community and be the first to know about new arrivals, special offers, and styling tips.
        </p>
        <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto mt-10 my-6 border pl-3'>
            <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' required/>
            <button className='bg-black text-white text-xs px-10 py-4' type='submit'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox