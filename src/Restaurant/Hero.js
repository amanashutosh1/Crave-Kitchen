import { Link } from "react-router-dom"


const Hero = () => {
    return (
        <section className='container-fluid banner'>
            <h1>Taste the Extraordinary at <em className='text-white'>Crave Kitchen</em></h1>
            <p>Delicious Meals. Crafted with Passion</p>
            <div>
        <Link to={'/menu'}>
                <button className='btn btn-danger me-3'>Explore Our Menu</button>
        </Link>

        <Link to={'/contact'}>
                <button className='btn btn-success me-3'>Book a Table</button>
        </Link>


            </div>

        </section>
    )
}

export default Hero