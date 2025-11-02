import axios from 'axios';
import React, { Component } from 'react'

export default class BookaTable extends Component {
    constructor() {
        super()

        this.state = {
            name: '',
            mobile: '',
            email: '',
            datetime: ''
        }
    }
    changeData = (e) => {
       console.log(e.target.value);
        this.setState ({
            [e.target.name]: e.target.value
        })
        
    }
    submitHandler = (e) => {
        e.preventDefault()
        console.log(this.state);
        axios.post (`http://localhost:5000/enquiry` , this.state)
        .then (() => {
            alert('Enquiry Sent')
            this.setState({
                name:'',
                mobile:'',
                email:'',
                datetime: ''
            })
        })
        .catch((err) => console.log(err));
        
        
        
    }
  render() {
    return (
        <form onSubmit={this.submitHandler}>
            <input type='text' value={this.state.name} onChange={this.changeData} name='name' placeholder='Enter Name' className='form-control mb-3' />
            <p id='nameError'></p>
             <input type='text' value={this.state.mobile} onChange={this.changeData} name='mobile'  placeholder='Mobile Number' className='form-control mb-3' />
            <input type='text' value={this.state.email} onChange={this.changeData} name='email' placeholder='Email Address'  className='form-control mb-3' />
            <input type='dateTime-local' value={this.state.datetime} onChange={this.changeData} name='datetime' className='form-control mb-3' />
             <input type='Submit' className=' text-bg-success form-control mb-3'/>

        </form>
    )
  }
}
