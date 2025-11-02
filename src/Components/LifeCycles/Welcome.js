import React, { Component } from 'react'

export default class Welcome extends Component {
    componentWillUnmount(){
        alert('are you sure')
    }
  render() {
    return (
      <>welcome to the applicaton</>
    )
  }
}
