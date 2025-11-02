import React, { Component } from 'react'

export default class StateEx extends Component {
    constructor (){
        super()
        this.state = {
            count: 0
        }
    }
    sub = () => {
        this.setState({
            count: this.state.count -1
        })
    }

    add = () => {
        this.setState({
            count: this.state.count +1
        })
    }

    reset = () => {
         this.setState({
            count: 0
         })
    }

  render() {
    return (
      <div className='container p-5'>
        <h1>Counter: {this.state.count}</h1>
        <button onClick={this.add}>Add</button>
        <button onClick={this.sub}>Sub</button>
        <button onClick={this.reset}>Reset</button>
      </div>
    )
  }
}
