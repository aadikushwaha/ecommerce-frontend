import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import { CUSTOMER_LIST, MANAGE_CUSTOMER } from '../utility/Constant'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ManageCustomer = () => {
    const navigate = useNavigate()
    const [customers, setcustomers] = useState([])

    useEffect(() => {
        getCustomerList()
    }, [])

    const getCustomerList = () => {
        axios.get(CUSTOMER_LIST)
            .then((response) => {
                console.log(response)
                setcustomers(response.data.list)
            })
            .catch((err) => {
                alert(err)
            })
    }

    const manageCustomer = (id, s) => {
        console.log(id, s)
        if (s === 0) {
            var url = MANAGE_CUSTOMER + id + "&s=verify"
            axios.put(url)
                .then((response) => {
                    console.log(response)
                    getCustomerList()
                })
                .catch((err) => {
                    alert(err)
                })
        } else if (s === 1) {
            url = MANAGE_CUSTOMER + id + "&s=block"
            axios.put(url)
                .then((response) => {
                    console.log(response)
                    getCustomerList()
                })
                .catch((err) => {
                    alert(err)
                })
        }
    }

    const deleteCustomer = (id) => {
        if (window.confirm('Are you sure you want to delete customer')) {
            var url = MANAGE_CUSTOMER + id
            axios.put(url)
                .then((response) => {
                    console.log(response)
                    getCustomerList()
                })
                .catch((err) => {
                    alert(err)
                })
        } else {
            // Do nothing!
        }
    }

    const viewOrders = (c_id) => {
        console.log(c_id)
        navigate("/admin/vieworders", { state: { c_id: c_id } })
    }

    return (
        <div>
            <Header />
            <div id="wrapper" className="container ">
            <h4 className="title"><span className="text"><strong>VIEW & MANAGE</strong> CUSTOMERS</span></h4>
               
                <section className="main-content   overflow-x-auto" >
                        
                    <div className="row">
                        <div className="min-w-full ">
                            <table className=" table justify-center text-center table-striped" style={{ fontSize: 20 }}>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Mobile</th>
                                        <th>Gender</th>
                                        <th>Address</th>
                                        <th>Status</th>
                                        <th>Info</th>
                                        <th colSpan={2} style={{ textAlign: 'center' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.map((customer, index) =>
                                        customer.role === "customer" ?
                                            <tr key={customer._id}>
                                                <td>{customer.name}</td>
                                                <td>{customer.email}</td>
                                                <td>{customer.mobile}</td>
                                                <td>
                                                    {customer.gender}
                                                </td>
                                                <td>
                                                    {customer.state}&nbsp;&nbsp;{customer.city}&nbsp;&nbsp;{customer.pincode}
                                                </td>
                                                <td>

                                                    {customer.status ? <button className="btn btn-info" type="button" id="checkout"
                                                        onClick={() => manageCustomer(customer._id, customer.status)}

                                                    >BLOCK</button> : <button className="btn btn-success" type="button" id="checkout"
                                                        onClick={() => manageCustomer(customer._id, customer.status)}
                                                    >VERIFY</button>
                                                    }

                                                </td>
                                                <td>
                                                    {customer.info}

                                                </td>
                                                <td><button className="btn btn-danger" type="button" id="checkout"
                                                    onClick={() => deleteCustomer(customer._id)}
                                                >DELETE</button></td>
                                                <td><button className="btn btn-warning" type="button" id="checkout"
                                                    onClick={() => viewOrders(customer._id)}
                                                >VIEW ORDERS</button></td>
                                            </tr> : null
                                    )}

                                </tbody>
                            </table>


                            <hr></hr>

                            <hr />

                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default ManageCustomer
