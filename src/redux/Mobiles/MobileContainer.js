import React from 'react'
import { connect } from 'react-redux'
import { buyMobile } from './MobileActions'

const MobileContainer = (props) => {
  return (
    <section className='container p-5'>
        <h1>No Of Mobiles : {props.mobiles}</h1> 
        <p>{props.mobiles > 15 ? 'Available': props.mobiles === 0 ? 'Out of Stock' : 'Limited Stock'}</p>
        <button disabled={props.mobiles === 0 ? true: false}  onClick={props.buyMobile}>Buy Mobile</button>

    </section>
  )
}

const mapStateToProps = (state) => {
  return{
    mobiles: state.mobiles 
  }
}

const mapDispatchToProps = (dispatch) => {
  return{
    buyMobile: () => dispatch(buyMobile())
  }
}

export default connect (mapStateToProps , mapDispatchToProps) ( MobileContainer)