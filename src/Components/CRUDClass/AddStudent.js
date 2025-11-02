import axios from 'axios';
import React, { Component } from 'react'

export default class AddStudent extends Component {
    constructor(){
        super();
        this.state = {
            name: '',
            course: '',
            status: '',
        }
    }
    changeData = (e) => {
        this.setState ({
            [e.target.name]: e.target.value
        })
    }
submitHandler = (e) =>{
    e.preventDefault()
    console.log(this.state);

   axios.post(`http://localhost:5000/student`,this.state)
   .then((res) =>{
    console.log(res);
    alert('Student Added Successfully')
    this.setState({
        name: '',
        course: '',
        status: ''
        
    })
    
   })
   .catch((err) =>{
    console.log(err);
    
   }) 
    
}
 render() {
 const {name , course , status } = this.state 
    return (
      <div className='col-lg-6 p-5 shadow mx-auto my-5 text-center'>
        <h2 className='mb-3'>Add Student</h2>
        <form onSubmit={this.submitHandler}>

         <input type='text'value={name} onChange={this.changeData} name='name' placeholder='Student Name' className='form-control mb-3' />
        <input type='text' value={course} onChange={this.changeData} name='course' placeholder='Course Name' className='form-control mb-3' />
        <input type='text'value={status}  onChange={this.changeData} name='status' placeholder='Course Status' className='form-control mb-3' />
        <input type='submit' className='form-control mb-3 text-bg-success' />


        </form>
      </div>
    )
  }
}
