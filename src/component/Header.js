import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CURL } from '../utility/Constant'
const Header = () => {
    const [Header, setHeader] = useState()
    useEffect(() => {
        const token = localStorage.getItem('token')
        const role = localStorage.getItem('role')
        const email = localStorage.getItem('email')
        if (role === "admin" && token != null) {
            setHeader(<div>
                <div id="wrapper" className="container">
                    <section className="navbar main-menu">
                        <div className="navbar-inner  main-menu">
                            <a className="logo pull-left text-center">
                                <img src='/themes/images/logo.png' className="site_logo relativve" alt="logo"></img></a>
                            <nav id="menu" className="pull-right">
                            </nav>
                        </div>
                    </section>
                </div>
                <div id="top-bar" className="container">
                    <div className="row">
                        <div className="span2">
                            <h5><span><strong>Email:</strong> {email}</span></h5>
                        </div>
                        <div className="span10">

                            <div className="account pull-right">
                                <ul className="user-menu">
                                    <li>

                                    </li>
                                    <li><Link to={CURL + "admin/"}>Home</Link></li>
                                    <li><Link to={CURL + "admin/uploaddocument/"}>Upload Profile Pic</Link></li>

                                    <li><Link to={CURL + "admin/managecustomer/"}>ManageCustomer</Link></li>

                                    <li><Link to={CURL + "admin/addproduct"}>AddProduct</Link></li>

                                    <li><Link to={CURL + "admin/editprofile/"}>EditProfile</Link></li>
                                    <li><Link to={CURL + "admin/viewproduct"}>ViewProducts</Link></li>

                                    <li><Link to={CURL + "admin/changepassword/"}>ChangePassword</Link></li>
                                    <li>
                                        <Link to={CURL + "logout/"}>Logout</Link></li>

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>)
        }
        else if (role === "customer" && token != null) {
            setHeader(<div>
                <div id="wrapper" className="container">
                    <section className="navbar main-menu">
                        <div className="navbar-inner main-menu">
                            <a href="index.html" className="logo pull-left">
                                <img src="/themes/images/logo.png" className="site_logo" alt="logo"></img></a>
                            <nav id="menu" className="pull-right">
                            </nav>
                        </div>
                    </section>
                </div>
                <div id="top-bar" className="container">
                    <div className="row">
                        <div className="span4">
                            {/* <form method="POST" className="search_form">
                                <input type="text" className="input-block-level search-query" placeholder="eg. T-sirt" ></input>
                            </form> */}
                            <h5><span><strong>Email:</strong> {email}</span></h5>
                        </div>
                        <div className="span12">
                            <div className="account pull-right">
                                <ul className="user-menu">
                                    <li><   Link to={CURL + "customer/"}>Home</Link>
                                    </li>
                                    <li><Link to={CURL + "customer/changepassword/"}>Change Password</Link></li>

                                    <li><Link to={CURL + "customer/editprofile/"}>Edit Profile</Link></li>
                                    <li>
                                        <Link to={CURL + "customer/cart"}>Cart</Link>
                                    </li>
                                    <li>
                                        <Link to={CURL + "customer/uploaddocument/"}>Upload Doc</Link>
                                    </li>
                                    <li><Link to={CURL + "customer/myprofile/"}>My Profile</Link></li>

                                    <li>
                                        <Link to={CURL + "customer/orders/"}>My Orders</Link></li>
                                    <li>

                                        <Link to={CURL + "logout/"}>Logout</Link>


                                    </li>

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>)
        }
        else {
            setHeader(<div>

                <div id="top-bar" className="container">
                    <div className="row">
                        <div className="span4">
                            {/* <form method="POST" className="search_form">
                                <input type="text" className="input-block-level search-query" Placeholder="eg. T-sirt" />
                            </form> */}
                        </div>
                        <div className="span12 px-5">
                            <a href="index.html" className="logo  px-5 flex justify-center">
                                <img src="../themes/images/logo.png" className="site_logo" alt="logo" />
                            </a>                    <div className="account pull-right">
                                <ul className="user-menu">
                                    <NavLink
                                        to="/"
                                        style={({ isActive }) => ({
                                            color: isActive
                                                ? "orange"
                                                : "black",
                                        })}
                                    >
                                        Home
                                    </NavLink>&nbsp;&nbsp;
                                    <NavLink
                                        to="/login"
                                        style={({ isActive }) => ({
                                            color: isActive
                                                ? "orange"
                                                : "black",
                                        })}
                                    >
                                        Login
                                    </NavLink>

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>)
        }
    }, [])
    return Header
}

export default Header
