import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const Contact = () => {
    return (
        <div>
            <div className='text-2xl text-center pt-8 border-t text-gray-700'>
                <Title text1={'Get in'} text2={'Touch'} />
            </div>
            
            <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
                <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt='' />
                <div className='flex flex-col justify-center items-start gap-6'>
                    <p className='font-semibold'>Email: [EMAIL_ADDRESS]</p>
                    <p className='font-semibold'>Phone: +1234567890</p>
                    <p className='font-semibold'>Address: 123 Main St, Anytown, USA</p>
                    <p className='font-semibold'>Hours: Monday-Friday, 9am-5pm</p>
                    <p className='font-semibold'>Follow us on social media: @forever</p>
                </div>
                  

            </div>
        </div>
    )
}

export default Contact
