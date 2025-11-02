import axios from 'axios';
import React, { Component } from 'react'

export default class StudentsData extends Component {
  constructor(){
    super();
    this.state= {
      students: [],
      name: '',
      course: '',
      status:'',
      id: ''
    }
  }
  componentDidMount (){
    axios.get(`http://localhost:5000/student`)
    .then((res) =>{
      console.log(res.data);
      this.setState({
        students:res.data
      })
      
    })
    .catch((err) =>{
      console.log(err);

       })
  }
  deleteStudent =(sid) =>{
    axios.delete(`http://localhost:5000/student/${sid}`)
    .then((res) => {
      alert('Student Deleted')
        const latestData = this.state.students.filter((Student) => {
            return Student.id  = sid

        })
        this.setState({
          students: latestData
        })
      
    })

    .catch((err) => console.log(err))
  }
  getOneRecord = (sid) =>{
    axios.get(`http://localhost:5000/student/${sid}`)
   .then((res) => {
    console.log(res.data);

    this.setState ({
      name: res.data.name,
      course: res.data.course,
      status: res.data.status,
      id: res.data.id
    })
    
   })
      .catch((err) => {
        console.log(err);
        
      })
  }
  changeData = (e) =>{
    this.setState({ [e.target.name]: e.target.value})
  }
  submitHandler =(e) => {
    e.preventDefault()
    const {id, name, course, status} =this.state
    
    axios.put (`http://localhost:5000/student/${id}` , {id, name, course, status})
    .then((res) => alert(`Student Updated`))
    .catch((err) => console.log(err))
    
  }
 render() {
  const {name, status, course}= this.state
    return (
      <div className='container p-5'>
        <h1>Students</h1>
        <table className='table table-bordered'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Course</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              this.state.students.map((students, index) => {
                return(
                  <tr key={index}>
                    <td>{students.name}</td>
                    <td>{students.course}</td> 
                    <td>{students.status}</td>
                    <td>
                      <button onClick={() => this.getOneRecord(students.id)} data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3'>Edit</button>
                      <button onClick={() => this.deleteStudent(students.id)} className='btn btn-danger '>Delete</button>
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
        <div className='modal fade' id='update'>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h3 className='modal-tittle'>Update Student</h3>
              </div>
              <div className='modal-body'>
                <form onSubmit={this.submitHandler}>
                  <input value={name}  onChange={this.changeData} name='name' placeholder='Student Name' className='form-control mb-3'/>
                  <input value={course} onChange={this.changeData} name='course'  placeholder='Course Name' className='form-control mb-3' />
                  <input value={status} onChange={this.changeData} name='status'  placeholder='Course Status' className='form-control mb-3' />
                  <input type='submit'className='form-control mb-3' value={`Update Student`}/>

                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    )
  }
  
}
