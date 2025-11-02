import axios from 'axios';
import React, { Component } from 'react'

export default class SampleRead extends Component {
    constructor (){
        super();


        this.state = {
            user: []
        }
    }
    componentDidMount(){
        axios.get(`https://jsonplaceholder.typicode.com/users`)
        .then((res)=>{
            this.setState({
                user:res.data
            })
            
        })
        .catch((err)=>{
            console.log(err);
            
        })
    }
  render() {
    return (
      <div className='container p-5'>
        <h1>User: {this.state.user.length}</h1>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>company</th>
                </tr>
            </thead>
            <tbody>
                {
                    this.state.user.map((user ,index)=>{
                        return (
                            <tr key={index}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.address.city}</td>
                                <td>{user.company.name}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
      </div>
    )
  }
}
