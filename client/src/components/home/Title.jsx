import React from 'react'

const Title = ({title,description}) => {
  return (
    <div className='text-center mt-6 text-slate-700'>
      <h2 className='text-3xl font-medium sm:text-4xl '>{title}</h2>
      <p className='mx-auto max-w-2xl mt-4 text-center text-slate-500'>{description}</p>
    </div>
  )
}

export default Title
