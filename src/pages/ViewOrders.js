import React, { useEffect,useState } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import { useLocation } from 'react-router-dom'
import {ORDER_LIST,PROFILE_DETAILS} from '../utility/Constant'
import axios from 'axios'

const ViewOrders = () => {
    const location = useLocation()
    const [orderList, setorderList] = useState([])
    const [name, setname] = useState("")
    useEffect(() => {
        console.log("Customer Id:", location.state.c_id)
        var c_id = location.state.c_id
        getProfileDetails(c_id)
        axios.get(ORDER_LIST + c_id)
            .then((response) => {
                console.log(response)
                setorderList(response.data.orderlist[0].orders)
            })
            .catch((err) => {
                console.log(err)
                // alert(err)
            })
    }, [])

    const getProfileDetails = (c_id) => {
        axios.get(PROFILE_DETAILS + c_id)
            .then((response) => {
                console.log(response.data)
                const {name } = response.data.record
                setname(name)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <div>
            <Header />
             <div id="wrapper" className="container">
                <section className="main-content">
                    <div className="row">
                        <div className="span12">
                            <h4 className="title"><span className="text"><strong>{name}</strong>'s ORDERS</span></h4>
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
                                                </td>
                                                
                                            </tr>
                                        )}
                                        
                                    </tbody>
                                </table> : <h3>Order List is Empty</h3>}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default ViewOrders
