import React from 'react'
import BookTransformationForm from '../Components/BookTransformationForm'

const BookTransformation = () => {
  return (
    <div className='flex flex-col justify-center items-center pt-50'>
      <p className="sm:text-[2.5rem] text-[2.1em] font-bold gradient-bg text-white">
        Book Your Transformation
      </p>
      <p className="text-[1.1rem] text-[#ffffffb3] mb-9 py-5">
        Schedule your consultation with our AI booking assistant
      </p>
      <BookTransformationForm/>
    </div>
  )
}

export default BookTransformation
