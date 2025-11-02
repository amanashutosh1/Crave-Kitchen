import React, { Component } from 'react'

export default classname MobilesEx extends Component {
    render() {
        return (
            <div className='mobile'>
                <figure>
                    <img src={this.props.path} alt='' />
                    <figcaption>
                        <h4>{this.props.tittle}</h4>
                        <p>{this.props.price}/-only</p>
                    </figcaption>
                </figure>
            </div>
        )
    }
}