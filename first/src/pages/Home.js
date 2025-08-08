import React from 'react'
import './Homestyles.css';
import bgImage1 from '../images/bgImage1.webp';
import bgImage2 from '../images/bgImage2.webp';
import bgImage3 from '../images/bgImage3.webp';
import RR310name from '../images/RR310name.svg';
import vehicle1 from '../images/vehicle1.webp';
import RTR310name from '../images/RTR310name.svg';
import vehicle2 from '../images/vehicle2.webp';
import Roninname from '../images/Roninname.svg';
import vehicle3 from '../images/vehicle3.webp';
import achieveImage1 from '../images/achieveImage1.svg';
import commutor from '../images/commutor.webp';
import { Link } from 'react-router-dom'



const Home = () => {
  return (
    <div>
        {/* <!-- Carousel --> */}
    <section>
        <div id="carouselindicator" class="carousel slide" data-bs-ride="carousel">
            <div class="carousel-indicators">
                <button type="button" data-bs-target="#carouselindicator" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselindicator" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselindicator" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div class="carousel-inner">
                <div class="carousel-item active" data-bs-interval="2000">
                <img src={bgImage1} class="d-block w-100"/>
                </div>
                <div class="carousel-item" data-bs-interval="2000">
                <img src={bgImage2} class="d-block w-100"/>
                </div>
                <div class="carousel-item" data-bs-interval="2000">
                <img src={bgImage3} class="d-block w-100"/>
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselindicator" data-bs-slide="prev">
                <span class="carousel-control-prev-icon left-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselindicator" data-bs-slide="next">
                <span class="carousel-control-next-icon right-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
        <hr class="underline"/>
    </section>

    {/* <!-- Vehicles --> */}
    <section>
        <div class="vehicles">
            <h5>DISCOVER YOUR RIDE</h5>
            <h1>Vehicles</h1>
            <div class="vehicle-types">
                <nav class="nav">
                    <Link to='/motor'><p className="nav-link">Motor Vehicles</p></Link>
                    <Link to='/scooter'><p class="nav-link">Scooters</p></Link>
                    <Link to='/electric'><p className="nav-link">Electric</p></Link>
                    <Link to='/'><p className="nav-link">Mopeds</p></Link>
                    <Link to='/'><p className="nav-link">Three Wheelers</p></Link>
                </nav>
                <hr class="underline2"/>
            </div>

            <div class="vehicles-card">
                <div class="container ms-0 me-0">
                    <div class="row mt-4 text-center">
                        <div class="col-lg-4 col-md-6">
                            <div class="card pb-3 border border-primary bg-primary-subtle">
                                <img src={RR310name}/>
                                <img src={vehicle1} class="card-img-top" alt="RR 310"/>
                                <div class="card-body">
                                    <h5 class="card-title">Apache RR 310</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 312.12 cc</p>
                                    <p class="card-text">Power: 38 PS</p>
                                    <p class="card-text">Weight: 174 kgs</p>
                                    <p class="card-text">Starting at ₹2,77,999 /-</p>
                                </div>
                                <div>
                                    <button class="btn btn-outline-primary me-1">Know More</button>
                                    <Link to='/testride'><button class="btn btn-primary me-1">Test Ride</button></Link>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-4 col-md-6">
                            <div class="card pb-3 border border-warning bg-warning-subtle">
                                <img src={RTR310name}/>
                                <img src={vehicle2} class="card-img-top" alt="RR 310-2"/>
                                <div class="card-body">
                                    <h5 class="card-title">Apache RTR 310</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 312.12 cc</p>
                                    <p class="card-text">Power: 35.6 PS</p>
                                    <p class="card-text">Weight: 169 kgs</p>
                                    <p class="card-text">Starting at ₹2,49,999 /-</p>
                                </div>
                                <div>
                                    <button class="btn btn-outline-primary me-1">Know More</button>
                                    <Link to='/testride'><button class="btn btn-primary me-1">Test Ride</button></Link>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-4 col-md-6 pt-lg-0 pt-md-3">
                            <div class="card pb-3 border border-dark bg-dark-subtle">
                                <img src={Roninname}/>
                                <img src={vehicle3} class="card-img-top" alt="Ronin"/>
                                <div class="card-body">
                                    <h5 class="card-title">TVS Ronin</h5>
                                    <hr/>
                                    <p class="card-text">Engine Capacity: 225.9 cc</p>
                                    <p class="card-text">Power: 20.4 PS</p>
                                    <p class="card-text">Weight: 160 kgs</p>
                                    <p class="card-text">Starting at ₹1,35,000 /-</p>
                                </div>
                                <div>
                                    <button class="btn btn-outline-primary me-1">Know More</button>
                                    <Link to='/testride'><button class="btn btn-primary me-1">Test Ride</button></Link>
                                </div>      
                            </div>
                        </div>
                    </div>    
                </div>
            </div>
            <Link to='/motor'><p class="text1 text-primary text-center pt-4 pb-4">View All Motorcycles</p></Link>
        </div>
    </section>
    <hr class="underline"/>
    
    { /* <!-- Achivements --> */ }
    <section class="container pt-3">
        <h5 class="text-secondary">OUR PRIDE</h5>
        <h1>Achievements</h1>
        <div class="cards d-flex">
            <div class="card p-3 m-3 w-50">
                <div class="row">
                    <div class="col-lg-6">
                        <div class="card-title fs-3 fw-bold">Great Place to <br/> Work</div>
                        <hr/>
                        <div class="card-text">TVS Motor Company has been certified as a Great Place to Work by the Great Place to Work Institute (India) for the period Jan 2025 – Jan 2026.</div>
                    </div>
                    <div class="col text-center pt-5">
                        <img src={achieveImage1} height="150px" class="images"/>
                    </div>
                </div>
            </div>

             <div class="card p-3 m-3 w-50">
                <div class="row">
                    <div class="col-lg-6">
                        <div class="card-title fs-3 fw-bold">Commuter of <br/>the year</div>
                        <hr/>
                        <div class="card-text">Commuter of the year <br/>- TVS Raider 125 </div>
                    </div>
                    <div class="col text-center pt-5">
                        <img src={commutor} height="150px" class="images"/>
                    </div>
                </div>
            </div>
        </div>
    </section>

        {/* <!-- About Us --> */}
    <section class="bg-dark px-5 py-5 text-light">
        <h4>WHAT GUIDES US</h4>
        <h1>About Us</h1>
        <p>We are committed to being a highly profitable, socially responsible, and leading manufacturer of high value for money, environmentally friendly, lifetime personal transportation products under the TVSM brand, for customers predominantly in Asian markets and to provide fulfillment and prosperity for employees, dealers, and suppliers.</p>

        <div class="card-group">
            <div class="card col-3 bg-secondary text-light px-5 py-5">
                <div class="card-title fs-4">Over 50 million <br/> vehicles on road</div>
                <hr class="underline2"/>
                <div class="card-text">With more than 50 millon vehicles on road, TVSM celebrates mobility and progress for countless number of people.</div>
            </div>
        
            <div class="card col-3 bg-secondary text-light px-5 py-5">
                    <div class="card-title fs-4">A vehicle for <br/> everyone</div>
                    <hr class="underline2"/>
                    <div class="card-text">With the largest portfolio of products, ranging from mopeds to premium performance bikes, TVSM has a vehicle that is perfectly fit for you.</div>
            </div>

            <div class="card col-3 bg-secondary text-light px-5 py-5">
                    <div class="card-title fs-4">Presence in <br/> 80+ countries</div>
                    <hr class="underline2"/>
                    <div class="card-text">TVSM vehicles are providing joy to customers across more than 80 countries, and this footprint is only growing.</div>
            </div>

            <div class="card col-3 bg-secondary text-light px-5 py-5">
                    <div class="card-title fs-4">Industry <br/>Leader</div>
                    <hr class="underline2"/>
                    <div class="card-text">TVSM has always been the frontrunner in innovation, giving many industry-firsts to customers, like connected scooters and more.</div>
            </div>
        </div>        
    </section>

    </div>
  )
}

export default Home