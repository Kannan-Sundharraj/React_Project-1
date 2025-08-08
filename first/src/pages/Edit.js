
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast,ToastContainer } from 'react-toastify';
import './Homestyles.css';


const Edit = () => {
  
    const{id}=useParams();
    const [dealer, setDealer] = useState('');
    const [userDetails,setUserDetails] = useState ({})

    useEffect(()=>{
     fetch(`http://localhost:7100/getdatabyid/${id}`)
       .then((res)=>res.json())
       .then((data)=>setUserDetails(data))
      },[])

    const handleUpdate=(event)=>{

        event.preventDefault();
        const form=event.target;
        const name= form.name.value;
        const phone=form.phone.value;
        const pincode=form.pincode.value;
        const update={name, phone, pincode, dealer};
        // console.log(update);

    fetch(`http://localhost:7100/updatedata/${id}`,{
        method:"PATCH",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(update),
        })
        .then((res)=>res.json())
        .then((data)=>{
        toast.warn("successfully updated");
        window.location.href="/update";
        })
        console.log(id)
    } 
 
 return (
    <div className='userDetail'>
      <ToastContainer />
    {/* <div class="card update6">
    <div class="card-body update5"> */}
         <form className='userData container' onSubmit={handleUpdate}>
            <div>
                <h1>Book A Test Ride</h1>
                <p>To book your test ride now, kindly update your information below</p>
                <div className='d-flex'>
                    <label className='fs-5 fw-bold col-4'>Name</label>
                    <input type="text" name="name" defaultValue={userDetails.name} id="name" placeholder="Name*" className='ps-3'></input><br/>
                </div>
                <div className='d-flex'>                    
                    <label className='fs-5 fw-bold col-4' >Phone Number</label>
                    <input type="number" name="phone"  defaultValue={userDetails.phone} id="phone" placeholder="Phone*" className='ps-3'></input><br/>
                </div>
                <div className='d-flex'>
                    <label className='fs-5 fw-bold col-4'>Pincode</label>
                    <input type="number" name="pincode" id="pincode" defaultValue={userDetails.pincode} placeholder="Pincode/Location*" className='ps-3'></input><br/>  
                </div>
                <div className='d-flex'>
                    <label className='fs-5 fw-bold col-4'>Select a Dealer:</label>
                    <select id="dealer" onChange={e=>setDealer(e.target.value)}>
                        <option>Dealer-1</option>
                        <option>Dealer-2</option>
                        <option>Dealer-3</option>
                    </select><br/>
                </div>
                <div className='text-center pt-2'>
                    {/* <button type="reset" className='btn btn-outline-primary me-4'>Reset</button> */}
                    <button type="submit" className='btn btn-primary'>UPDATE</button>
                </div>
            </div>  
        </form>

   </div>
//    </div>
//    </div>
  )
}


export default Edit
