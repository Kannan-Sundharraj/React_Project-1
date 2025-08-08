import axios from 'axios';
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useState, useEffect } from 'react';
import { FiEdit } from "react-icons/fi";
import { Modal, ModalHeader, ModalFooter, ModalBody } from 'reactstrap';

const CRUD = () => {
    const [users, setUsers] = useState([])
    const [username, setUserame] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [email, setEmail] = useState('');
    const [education, setEducation] = useState('')
    const [gender, setGender] = useState('');
    const [phone, setPhone] = useState('');
    const [editUserId, setEditUserId] = useState(null)
    const [modalOpen, setModalOpen] = useState(false);

    const toggleModal = () => setModalOpen(!modalOpen);
    
    
    useEffect(()=>{
      fetch('http://localhost:7100/get')
      .then(res=>res.json())
      .then(data=> setUsers(data))
    }, [])

    const userSubmit = (event) =>{
    
    event.preventDefault();
    // const gender = document.getElementById('female').value;
    const form = event.target;
    const name = form.name.value
    const fatherName = form.fatherName.value
    const email = form.email.value    
    const dropdown = document.getElementById('education');
    const education = dropdown.value;
    const phone = form.phone.value;
    // const password = form.password.value;
    // console.log(gender)

    if (!name || !email || !phone){
      toast.warn("Please fill all fields")
    }else{
      const userDetails = {name, fatherName, email, gender, education, phone}

      axios.post('http://localhost:7100/upload', userDetails)
      //  fetch('http://localhost:7100/upload', {
      //   method: "POST",
      //   headers:{
      //     'Content-Type':'application/json'
      //   },
      //   body:JSON.stringify(userDetails),
      // })
      .then((res)=>{
        toast.success("User details added successfully");
        form.reset();
        window.location.href='/crud'
      })
    }
}

const handleEditUser = (userId) =>{
  
  const selectedUser = users.find(user=> user._id === userId)
    if(selectedUser){
      setUserame(selectedUser.name);
      setFatherName(selectedUser.fatherName);
      setEmail(selectedUser.email);
      setEducation(selectedUser.education)
      setPhone(selectedUser.phone);
      setEditUserId(userId)
      toggleModal();
  }
  }

  const updateUser = () =>{
    axios.patch(`http://localhost:7100/update/${editUserId}`, {name: username, fatherName: fatherName, email: email, phone: phone })
      .then(res =>{
          const updatedUsers = users.map(user=>(user.id === editUserId ? res.data : user));
          setUsers(updatedUsers);
          console.log(updatedUsers)
      })
      .catch(err => console.error(err));
      toggleModal();
  }

  const handleDeleteUser = (userId) =>{
    axios.delete(`http://localhost:7100/delete/${userId}`)
    .then(()=>{
      const updatedUsers = users.filter((user=>user._id !== userId))
      setUsers(updatedUsers);
    })
    .catch((err)=>console.error(err))
  }

  return (
    <div>
      <form onSubmit={userSubmit}>
        <ToastContainer/>
        <h2 className='m-3'>Please fill the following details to Apply</h2>
        <div>
          <label className='col-2 fw-bold'>Name:</label>
          <input type='text' name='name' className='col-4'/>
        </div>
        <div>
          <label className='col-2 fw-bold'>Father's Name:</label>
          <input type='text' name='fatherName' className='col-4'/>
        </div>
        <div>
          <label className='col-2 fw-bold'>Email:</label>
          <input type='email' name='email' className='col-4'/>  
        </div>
        <div>
        <label className='col-2 fw-bold'>Gender:</label>
        <input type='radio' id='male' name='gender' value="Male" className='me-2' onChange={(e)=>setGender(e.target.value)}/> <span className='pe-3'>Male</span>
        <input type='radio' id='female' name='gender' value="Female"className='me-2' onChange={(e)=>setGender(e.target.value)}/> <span className='pe-3'>Female</span>
        <input type='radio' id='others' name='gender' value="Others"className='pe-2' onChange={(e)=>setGender(e.target.value)}/> <span className='pe-3'>Others</span>
        </div>
        <div>
          <label className='col-2 fw-bold'>Education:</label>
          <select id='education' onChange={e=>setEducation(e.target.value)} >
            <option>Select One</option>
            <option>UG</option>
            <option>PG</option>
            <option>Diploma</option>
            <option>Others</option>
          </select>
        </div>
        <div>
          <label className='col-2 fw-bold'>Phone Number:</label>
          <input type='text' name='phone'/>
        </div>
        {/* <div>
          <label className='col-2 fw-bold'>Password:</label>
          <input type='password' name='password'/>
        </div> */}
        <div className='col-6 text-center py-3'>
          <button type='reset' className='btn btn-primary me-3'>Reset</button>
          <button type='submit' className='btn btn-primary'>Submit</button>
        </div>    
      </form>

      <div className='py-3 ms-3'>
        <table className='table table-bordered border-dark text-center'>
          <tr>
            <th >Name</th>
            <th >Father Name</th>
            <th >Email</th>
            <th >Gender</th>
            <th >Education</th>
            <th >Phone Number</th>
            <th>Actions</th>
          </tr>
          {users?.map((user)=>(
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.fatherName}</td>
              <td>{user.email}</td>
              <td>{user.gender}</td>
              <td>{user.education}</td>
              <td>{user.phone}</td>
              <td> 
                <button className='btn btn-danger me-3 ' onClick={()=>handleDeleteUser(user._id)}>Delete</button>
                <button className='btn btn-warning pe-3' onClick={()=>handleEditUser(user._id)}><FiEdit /> Edit</button> 
              </td>
            </tr>           
          ))}
        </table>
      </div>
      
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}></ModalHeader>
        <ModalBody>
          <div>
            <input type='text' value={username} onChange={(e)=>setUserame(e.target.value)} placeholder='Name'/><br/>
            <input type='text' value={fatherName} onChange={(a)=>setFatherName(a.target.value)} placeholder='Father Name'/><br/>
            <input type='email' value={email} onChange={(a=>setEmail(a.target.value))} placeholder='Email'/><br/>
            <input type='number' value={phone} onChange={(a)=>setPhone(a.target.value)} placeholder='Phone Number'/>
          </div>
        </ModalBody>
        <ModalFooter>
          <button className='btn btn-primary' onClick={updateUser}>Update</button>
        </ModalFooter>
      </Modal>
    </div>
  )
}

export default CRUD