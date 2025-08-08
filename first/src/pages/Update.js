 import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { FiEdit } from "react-icons/fi";
import bgImage3 from '../images/bgImage3.webp';

const Update = () => {
     const[userDetails,setUserDetails] = useState([]);

  useEffect(()=>{
      fetch(`http://localhost:7100/getdata`)
      .then((res)=>res.json())
      .then((data)=>
          setUserDetails(data))
  },[])
  
   const deleteUserDetail=(id)=>{
    fetch(`http://localhost:7100/deleteentry/${id}`,{
      method:"DELETE"})
      .then((res)=>res.json())
      .then((data)=>{
        toast.error('deleted successfully');
        setUserDetails((prevUserDetails)=>prevUserDetails.filter((user)=> user._id !== id))
   })}

   return (
    <div>
      <h2 className='m-3 userUpdate'>Test Ride customer details</h2>
      {/* <div className='card table2 ms-4'> */}
      <div className='container row d-flex'>
        <img src={bgImage3} className='col-5' height="350px" width="350px"></img>
        <table className='table table-bordered border-dark col'>
          <div className='table1 ps-3'>
            <tr>
                <th className='pe-3'>Name</th>
                <th className='pe-3'>Phone Number</th>
                <th className='pe-3'>Pincode</th>
                <th className='pe-3'>Dealer</th>
                <th className='pe-3 text-center'>Actions</th>
            </tr>
                {userDetails?.map((customer) =>(
                        <tr key={customer._id}>
                        <td className='pe-3'>{customer.name}</td>
                        <td  className='pe-3'>{customer.phone}</td>
                        <td  className='pe-3'>{customer.pincode}</td>
                        <td  className='pe-3'>{customer.dealer}</td>
                        <td> 
                          <button className='btn btn-danger me-3 ' onClick={()=>deleteUserDetail(customer._id)}>Delete</button>
                          <Link to={`/edit/${customer._id}`}><button className='btn btn-warning pe-3'><FiEdit /> Edit</button></Link> 
                        </td>
                        </tr>  
                ))}
          </div>
        {/* <div className='table2'>
        <button  placeholder='submit'>submit</button>
        </div> */}
  </table>
  </div>
  </div>
  //   </div>
  )
}

export default Update
