import React from 'react'

const NewsletterBox = () => {

    const onSubmitHandler = (event)=> {

        event.preventDefault();
    }

  return (
    <div className="text-center">
      <p className="text-2xl font-medium text-gray-800">
        subscribe now get 20% off
      </p>
      <p className="text-gray-400 mt-3">
        Lorem Ipsum is the simple text of the printing and typesetting industry.Lorem Ipsum has been the.
      </p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-2 mx-auto my-6 border pl-3'>
        <input className='w-full sm:flex-1 outline-none' type="email" placeholder='enter ur email' required/>
        <button type='submit' className='bg-black text-white text-xs px-10 py-4'>subscribe</button>
      </form>
    </div>
  );
}

export default NewsletterBox
