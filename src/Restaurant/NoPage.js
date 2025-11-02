import React from 'react'
import errorImg from './assets/404-error-page-svg-animation.gif'

const NoPage = () => {
  return (
    <div className='container p-5 text-center'>
        <img src={errorImg} className='w-50' alt='' />
    </div>
  )
}

export default NoPage