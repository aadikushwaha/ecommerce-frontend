import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import { ORDER_LIST } from '../utility/Constant'
import Slider from './Slider'
import {  Link } from 'react-router-dom'

const MyOrders = () => {
    const [orderList, setorderList] = useState([])
    
    useEffect(() => {
        var c_id = localStorage.getItem('_id')
        console.log(c_id);
        
        
        axios.get(ORDER_LIST + c_id)
            .then((response) => {
                console.log(response)
                setorderList(response.data.orderlist[0].orders)
                console.log(orderList);
    
            })
            .catch((err) => {
                console.log(err)
                // alert(err)
               

            })
    }, [])
    return (
        <div>
            <Header />
            <Slider />
            <div id="wrapper" className="container">
                <section className="main-content">
                    <div className="row">
                        <div className="span12">
                            <h4 className="title"><span className="text"><strong>MY</strong> ORDERS</span></h4>
                            {orderList.length > 0 ?
                                <table className="table table-striped" style={{ fontSize: 20 }}>
                                    <thead>
                                        <tr>
                                            <th> Brand</th>
                                            <th> Variant</th>
                                            <th> Description</th>
                                            <th> Image</th>
                                            <th> Price</th>
                                            <th> Quantity</th>
                                            <th>Total</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderList.map((order, index) =>
                                            <tr key={order.product_id}>
                                                <td>{order.product_brand}</td>
                                                <td>{order.product_variant_name}</td>
                                                <td>{order.product_description}</td>
                                                <td>
                                                    <img alt='product-image' src={order.product_imageurl}
                                                        style={{ width: 100, height: 100 }}
                                                    />
                                                </td>
                                                <td>
                                                    &#8377;{order.product_price}
                                                </td>
                                                <td>
                                                    {order.product_quantity}
                                                </td>
                                                <td>&#8377;{order.product_price * order.product_quantity}
                                                    {/* <p style={{ display: 'none' }}>{grandTotal += order.product_price * order.product_quantity}</p> */}

                                                </td>
                                                <td><Link to={`/productdetails/${order.product_id}`}>DETAILS</Link></td>
                                            </tr>
                                        )}
                                        {/* <tr>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td><strong>Total Price:&#8377;&nbsp;{grandTotal}</strong></td>
                                            <td>&nbsp;</td>
                                        </tr> */}
                                    </tbody>
                                </table> : <h3>Your Order List is Empty</h3>}
                            {/* <h4>What would you like to do next?</h4>
                                    <p>Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.</p> */}





                            {/* <p className="buttons center">
                                {orderList.length > 0 ? <button className="btn" type="button"
                                    onClick={handleContinue}
                                >Continue</button> : <button className="btn" type="button"
                                    onClick={handleHome}
                                >Shop Now</button>}
                            </p> */}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default MyOrders
