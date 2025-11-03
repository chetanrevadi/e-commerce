import React from 'react'
import { assets } from "../assets/assets";
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>54709 willms station <br />suite 350, wishington,USA </p>
          <p className='text-gray-500'>Tel: (415) 555-0132 <br />Email: admin@forever.com</p>
          <p className='text-gray-500'>Learn more about our terms and job openings.</p>
          <p className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</p>

        </div>

      </div>

      <NewsletterBox />
      
    </div>
  )
}

export default Contact
