import React, { Component } from 'react'
import Welcome from './Welcome';

export default class UnMountingEx extends Component {
    constructor (){
        super();

        this.state ={
            login: true
        }
    }
     logout = ()=> {
        this.setState({
            login: false
        })
    }
  render() {
    let msg =''
    if (this.state.login) {
      msg =  <Welcome />

    }
    else{
        msg = 'Please login to access the applicatin'
    }

    return (
      <div className='container p-5'>
        <h1>{msg}</h1>
        <button onClick={this.logout}>logout</button>
      </div>
    )
  }
}
