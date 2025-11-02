import React, { Component } from 'react'

export default class MethodsExample extends Component {
    constructor() {
         console.log('constructor');
         
        super();
        this.state ={
            count: 0
        }
    }
   static getDerivedStateFromProps() {
    console.log('getDerivedStateFromProps');
    return null
    
   }
   componentDidMount(){
    console.log('componentDidMount');
    }

    updateState =()=>{
        console.log('Update Phase Start Here');
        
        this.setState({
            count: this.state.count +1  
        })

    }
    shouldComponentUpdate(){
        console.log('shouldComponentUpdate');
        return true;
        
    }
    getSnapshotBeforeUpdate(preProop , prevState){
        console.log('getSnapshotBeforeUpdate : ', prevState.count);
        return null
        
    }
    componentDidUpdate(){
        console.log('componentDidUpdate :', this.state.count);
        
    }

  render() { 
    console.log('render');

   return (
      <div className='container p-5'>
        <h1>Counter : {this.state.count}</h1>
        <button onClick={this.updateState}>Update</button>
      </div>
    )
  }
}
