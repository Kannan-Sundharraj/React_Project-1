import React from 'react'
import './Homestyles.css';
import bgImage3 from '../images/bgImage3.webp';
import { ToastContainer, toast } from 'react-toastify';

const TestRide = () => {

    const userSubmit = (event) =>{
      event.preventDefault();
      const form = event.target;
      const name = form.name.value;
      const phone = form.phone.value;
      const pincode = form.pincode.value;
      const dropdown = document.getElementById("dealer");
      const dealer = dropdown.value
      
      if(name ==="" || phone==="" || pincode===""){
        toast.warn("Please fill all details")
      }else{
        const userDetail = {name, phone, pincode, dealer};
        // console.log(userDetail)

        fetch('http://localhost:7100/k', {
          method: "POST",
          headers:{
            'Content-Type':'application/json'
          },
          body:JSON.stringify(userDetail),
        })
        .then((data)=>{
          toast.success("User details added successfully");
          form.reset();
          window.location.href='/testride'
        })
        
      }
    }


  return (
    <div>
        <ToastContainer/>
        <form className='user-data container' onSubmit={userSubmit}>
          <div className='row'>
            <img src={bgImage3} className='col-6'/>
            <div className='col-6'>
              <h1>Book A Test Ride</h1>
              <p>To book your test ride now, kindly fill in your information below</p>
              <input type="text" name="name" id="name" placeholder="Name*"></input>
              <div>
                  <input type="number" name="phone" id="phone" placeholder="Phone*"></input>
                  {/* <input type="number" name="otp" id="otp" placeholder="Enter OTP"></input> */}
              </div>
              <input type="number" name="pincode" id="pincode" placeholder="Pincode/Location*"></input><br/>
              <label>Select a Dealer:</label>
              <select id="dealer">
                <option>Dealer-1</option>
                <option>Dealer-2</option>
                <option>Dealer-3</option>
              </select><br/>
              <input type="checkbox" required/>  I agree to <i>Privacy Polices</i> and <i>Terms & Conditions</i>
              <div className='text-center'>
              <button type="reset" className='btn btn-outline-primary me-4'>Reset</button>
              <button type="submit" className='btn btn-primary'>Submit</button>
              </div>
            </div>
          </div>  
        </form>
    </div>
  )
}

export default TestRide