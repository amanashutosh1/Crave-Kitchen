import React from 'react'

const MovieEx = (movie) =>{
    return(
        <div className='movie'>
            <figure>
                <img src={movie.path} alt=''/>
                <figcaption>
                    <h3>{movie.tittle}</h3>
                    <p>{movie.cat}</p>
                </figcaption>
            </figure>
     </div>
    )
}

export default MovieEx