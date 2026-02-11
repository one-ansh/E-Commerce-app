import React, { useState } from 'react'

const Login = () => {
 
  const [currentState, setCurrentState] = useState('Login');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='borderr-none h-[1.5px] w-8 bg-gray-800'/>
      </div>
      {currentState === 'Login' ? '' : <input type="text" placeholder='Name' className='border border-gray-800 rounded py-1.5 px-3.5 w-full'  required/>}
      <input type="email" placeholder='Email-Address' className='border border-gray-800 rounded py-1.5 px-3.5 w-full' required />
      <input type="password" placeholder='Password' className='border border-gray-800 rounded py-1.5 px-3.5 w-full'  required/>
      <div className='flex w-full justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot your password?</p>
        {
          currentState === 'Login' 
          ? <p className='cursor-pointer' onClick={()=> setCurrentState('Sign Up')}>Create Account</p>
          : <p className='cursor-pointer' onClick={()=> setCurrentState('Login')}>Already have an account?</p>
        }
      </div>
      
      <button className='bg-black text-white px-16 py-3 text-sm'>{currentState}</button> 
        
    </form>
  )
}

export default Login