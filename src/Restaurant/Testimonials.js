import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah j.",
      Location: "Food Lover from New York",
      testimonial: "Crave Kitchen is hand down the best restaurant I've visited in a long time. The atmosphare is cozy, and the fool is out of this world!"

    },

    {
      name: "Michael L.",
      Location: "Busnessman from San Francisco",
      testimonial: "I've been here for lunch meeting a couple of time, and im always blown away by thr quality of the food. The staff is incredibly friendly and knowledgeable."

    },

    {
      name: "Rachel M.",
      Location: "Food Blooger from LargestContentfulPaint",
      testimonial: "As a food blogger, i'm always on the lookout for new exciting spots. Crave Kitchen exceeded in every way."

    },

  ];
  return (

    <section className='container my-5'>
      <h2 className='text-center mb-5 menu p-5'>What Our Customer Say</h2>
      <div className='carousel slide' id='testimonials' data-bs-ride='carousel'>
        <div className='carousel-inner text-center'>
          {testimonials.map((testimonial, index) => (
            <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>

              <p>{testimonial.testimonial}</p>
              <strong>{testimonial.name}</strong>
              <p>{testimonial.Location}</p>
            </div>

          ))}
        </div>

        <button className='carousel-control-prev' type='button' data-bs-target='#testimonials' data-bs-slide='prev'>
          <span className='carousel-control-prev-icon' aria-hidden='true'></span>
          <span className='visually-hidden'>Previous</span>

        </button>

        <button className='carousel-control-next' type='button' data-bs-target='#testimonials' data-bs-slide='next'>
          <span className='carousel-control-prev-next-icon' aria-hidden='true'></span>
          <span className='visually-hidden'>next</span>

        </button>
      </div>

    </section>

  )
}

export default Testimonials