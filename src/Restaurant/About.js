import React from 'react'
import aboutImg from "./assets/solve.banner.jpeg"

const About = () => {
  return (
      <section className="container-fluid my-5" id="about">
        <div className='row align-items-center'>
            <div className='col-md-6'>
                <img src={aboutImg} alt='About Crave Kitchen' className='container rounded-5 '></img>
            
            </div>
            <div className='col-md-6'>
                <h2 className='mb-4'>About Crave <em className='text-danger'>Kitchen</em></h2>
                <p>
                 At Crave Kitchen we're passionate about delivering unfoergettable dining experiences. From carefully sourced ingredients to handcraffted dishes, every plate we serve is a celebration of flavour, tradition, and creativity.
                </p>

                <p>
                    Our chefs blend timeless recipes with modern twists to creat meals that satisfy  every craving. Weather you're hero for a casual lunch, a faimly dinner, or a special celebration, Crave Kitchen offers a warm atmosphere, exceptional service, and dishes that you'll fall in love with.
                </p>
            </div>
        </div>
      </section>
  )
}

export default About