import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Slider from '../pages/Slider'
import { PROFILE_DETAILS } from '../utility/Constant'
import axios from 'axios'
import { useNavigate, useParams,useLocation } from 'react-router-dom';
import Footer from '../component/Footer'

export default function CustomerDetails() {
    const navigate = useNavigate()
    // const { payment } = useParams();
    const location = useLocation();
    console.log(location.state)
    const [customer, setcustomer] = useState({})
    

    useEffect(() => {
        customerDetails()
      }, [])
    
      const customerDetails = () => {
        var _id = localStorage.getItem("_id")
        axios.get(PROFILE_DETAILS + _id)
          .then((response) => {
            console.log(response.data)
            var custobj = response.data.record
            setcustomer(custobj)
          })
          .catch((err) => {
            console.log(err)
          })
      }
    return (
        <div>
             <Header />
             <Slider />
             {/* <h1>Payment:{location.state}</h1> */}
            <div className="accordion-group">
                <h4 className="title"><span className="text"><strong>Accounts &amp; Billing Details</strong></span></h4>
                <div className="accordion-inner">
                        <div className="row-fluid">
                            <div className="span6">
                                <h4>Your Personal Details</h4>
                                <div className="control-group">
                                    <label className="control-label">Full Name</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" 
                                        disabled
                                        className="input-xlarge"
                                        value={customer.name}
                                        />
                                    </div>
                                </div>
                                
                                <div className="control-group">
                                    <label className="control-label">Email Address</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"
                                        disabled
                                        value={customer.email}
                                        />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label">Mobile</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" 
                                         disabled
                                         value={customer.mobile}
                                        className="input-xlarge"/>
                                    </div>
                                </div>
                                
                            </div>
                            <div className="span6">
                                <h4>Your Address</h4>
                                {/* <div className="control-group">
                                    <label className="control-label">Company</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"/>
                                    </div>
                                </div> */}
                                {/* <div className="control-group">
                                    <label className="control-label">Company ID:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"/>
                                    </div>
                                </div> */}
                                <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> Address 1:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"
                                        disabled
                                value={`${customer.state} ${customer.city} ${customer.pincode}`}
                                        />
                                    </div>
                                </div>
                                {/* <div className="control-group">
                                    <label className="control-label">Address 2:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"/>
                                    </div>
                                </div> */}
                                <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> City:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"
                                        disabled
                                        value={customer.city}
                                        />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> Post Code:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"
                                        disabled
                                        value={customer.pincode}
                                        />
                                    </div>
                                </div>
                                {/* <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> Country:</label>
                                    <div className="controls">
                                        <select className="input-xlarge">
                                            <option value="1">Afghanistan</option>
                                            <option value="2">Albania</option>
                                            <option value="3">Algeria</option>
                                            <option value="4">American Samoa</option>
                                            <option value="5">Andorra</option>
                                            <option value="6">Angola</option>
                                        </select>
                                    </div>
                                </div> */}
                                <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> Region / State:</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge"
                                        disabled
                                        value={customer.state}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
                <p className="buttons center">
          <button className="btn btn-inverse" type="button"
          onClick={()=> navigate('/customer/makepayment',{state:location.state})}
          >Make Payment</button>
          {/* <button className="btn" type="button">Continue</button>
          <button className="btn btn-inverse" type="submit" id="checkout">Checkout</button> */}
        </p>
            </div>
            <Footer />
        </div>
    )
}
