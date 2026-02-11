import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t text-gray-700'>
        <Title text1={'About'} text2={'Us'} />
      </div>

      <div className='flex flex-col md:flex-row gap-16 my-10'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt='' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Forever was founded with a simple idea: to create high-quality, timeless clothing that makes you feel confident and comfortable.</p>
        <p>We believe that fashion should be effortless, versatile, and kind to the planet. That's why we focus on creating pieces that you'll love and wear for years to come.</p>
        <p>From our fabrics to our fits, every detail is designed with intention and care. We're committed to sustainable practices, ethical production, and creating a brand that you can trust and feel good about supporting.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>To create timeless, high-quality clothing that makes you feel confident and comfortable, while being kind to the planet.</p>
        <b className='text-gray-800'>Our Vision</b>
        <p>To be a brand that you can trust and feel good about supporting, while helping you express your unique style with pieces that are made to last.</p>
        </div>  

      </div>
      <div className='text-xl py-4'>
        <Title text1={'Why'} text2={'Choose Us'} />
        <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Materials:</b>
            <p className='text-gray-600'>We use only the highest quality materials and construction methods to create clothing that is built to last.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Comfortable Fit:</b>
            <p className='text-gray-600'>Every piece is designed to fit beautifully and feel amazing, blending style with everyday comfort.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Sustainable Practices:</b>
            <p className='text-gray-600'>Our commitment to the planet is reflected in our choice of materials and ethical production methods.</p>
          </div>

          
        </div>
        <NewsLetterBox />

      </div>
      
    </div>
  )
}

export default About