import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import Slider from './Slider'
import { CART_DETAILS } from '../utility/Constant'
import axios from 'axios'
import { CART_DELETE } from '../utility/Constant'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
    let grandTotal = 0
    const navigate = useNavigate()
    const [_id, set_id] = useState("")
    const [cartList, setcartList] = useState([])

    useEffect(() => {
        getCartDetails()
    }, [])

    const getCartDetails = () => {
        var c_id = localStorage.getItem("_id")
        axios.get(CART_DETAILS + c_id)
            .then((response) => {
                console.log(response.data.cartdetails._id)
                let data = response.data.cartdetails.products
                setcartList(data)
                set_id(response.data.cartdetails._id)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const deleteCart = (p_id) => {
        //
        let url = CART_DELETE + _id + "&product_id=" + p_id
        console.log(url)
        axios.put(url)
            .then((response) => {
                console.log(response)
                getCartDetails()
            })
            .catch((err) => {
                alert(err)
            })
    }

    const handleContinue = () => {
        navigate("/customer/details", { state: grandTotal })
    }
    const handleHome = () => {
        navigate("/customer/")
    }


    return (
        <div>
            <Header />

            <Slider />
            <div id="wrapper" className="container">
                <section className="main-content">
                    <div className="row">
                        <div className="span12">
                            <h4 className="title"><span className="text"><strong>CART</strong> DETAILS</span></h4>
                            {cartList.length > 0 ?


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
                                        {cartList.map((cart, index) =>








                                            <tr key={cart.product_id}>
                                                <td>{cart.product_brand}</td>
                                                <td>{cart.product_variant_name}</td>
                                                <td>{cart.product_description}</td>
                                                <td>
                                                    <img alt='product-image' src={cart.product_imageurl}
                                                        style={{ width: 100, height: 100 }}
                                                    />
                                                </td>
                                                <td>
                                                    &#8377;{cart.product_price}
                                                </td>
                                                <td>
                                                    {cart.product_quantity}
                                                </td>
                                                <td>&#8377;{cart.product_price * cart.product_quantity}
                                                    <p style={{ display: 'none' }}>{grandTotal += cart.product_price * cart.product_quantity}</p>

                                                </td>
                                                <td><button className="btn btn-danger" type="button" id="checkout"
                                                    onClick={() => deleteCart(cart.product_id)}
                                                >DELETE</button></td>
                                            </tr>
                                        )}
                                        <tr>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td>&nbsp;</td>
                                            <td><strong>Total Price:&#8377;&nbsp;{grandTotal}</strong></td>
                                            <td>&nbsp;</td>
                                        </tr>
                                    </tbody>
                                </table> : <h3>Your Card is Empty</h3>}
                            {/* <h4>What would you like to do next?</h4>
                            <p>Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.</p> */}





                            <p className="buttons center">
                                {cartList.length > 0 ? <button className="btn" type="button"
                                    onClick={handleContinue}
                                >Continue</button> : <button className="btn" type="button"
                                    onClick={handleHome}
                                >Shop Now</button>}

                                {/* <button className="btn btn-inverse" type="submit" id="checkout">Checkout</button> */}
                            </p>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default Cart
