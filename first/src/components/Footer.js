import React from 'react'
 import './Stylesnavbar.css'; 

const Footer = () => {
  return (
    <div class="bg-dark py-3">
        <section class="container py-5 mt-5 text-dark bg-dark-subtle border border-right">
            <div class="row">
                <div class="col border-end border-dark">
                    <h1 class="fs-6">CONTACT</h1>
                    <div class="d-flex">
                        <i class="bi bi-telephone pe-3"></i>
                        <u>1800-258-7555</u>
                    </div>
                </div>

                <div class="col border-end border-dark">
                    <h1 class="fs-6">EMAIL</h1>
                    <div class="d-flex">
                    <i class="bi bi-envelope pe-3"></i>
                    <u>customercare@tvsmotor.com</u>
                    </div>
                </div>

                <div class="col border-end border-dark">
                    <h1 class="fs-6">QUERIES ABOUT TVS CONNECT APP</h1>
                    <div class="d-flex">
                    <i class="bi bi-envelope pe-3"></i>
                    <u>tvsconnectsupport@tvsmotor.com</u>
                    </div>
                </div>    
                    
                <div class="col">
                    <h1 class="fs-6">NEED ROADSIDE ASSISTANCE?</h1>
                    <div class="d-flex">
                    <u>Dail 1800-258-7111 and Press "1"</u>
                    </div>
                </div>
            </div>
            <div class="footer-icons d-flex">
                <h4 class="pe-3 pt-3">FOLLOW US</h4>
                <i class="bi bi-twitter-x p-3 m-1"></i>
                <i class="bi bi-linkedin p-3 m-1" ></i>
                <i class="bi bi-facebook p-3 m-1"></i>
                <i class="bi bi-instagram p-3 m-1"></i>
                <i class="bi bi-youtube p-3 m-1"></i>
            </div>
        </section>

    </div>
  )
}

export default Footer