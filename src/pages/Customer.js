import React, { useState, useEffect, useRef } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import { PRODUCTLIST, PROFILE_DETAILS, PROFILE_PIC } from '../utility/Constant'
import axios from 'axios'
import { Link } from 'react-router-dom'
const Customer = () => {
    const searchdata = useRef();
    const [productList, setproductList] = useState([])
    const [email, setemail] = useState("")
    const [gender, setgender] = useState("")
    const [mobile, setmobile] = useState("")
    const [name, setname] = useState("")
    const [city, setcity] = useState("")
    const [state, setstate] = useState("")
    const [pincode, setpincode] = useState("")
    const [profilepic, setprofilepic] = useState("")
    const [categorylist, setcategorylist] = useState([])

    useEffect(() => {
        getProfilePic()
        getProductList()
        getProfileDetails()
    }, [])

    const getProductList = () => {
        axios.get(PRODUCTLIST)
            .then((response) => {
                console.log(response.data.products)
                let data = response.data.products
                setproductList(data)
                setcategorylist(data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const getProfileDetails = () => {
        var c_id = localStorage.getItem("_id")
        axios.get(PROFILE_DETAILS + c_id)
            .then((response) => {
                console.log(response.data)
                const { email, gender, mobile, name, city, pincode, state } = response.data.record
                setemail(email)
                setgender(gender)
                setmobile(mobile)
                setname(name)
                setcity(city)
                setpincode(pincode)
                setstate(state)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const getProfilePic = () => {
        var c_id = localStorage.getItem("_id")
        axios.get(PROFILE_PIC + c_id)
            .then((response) => {
                console.log(response.data.record)
                setprofilepic(response.data.record[0].upload_doc)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const handleSearch = () => {
        var value = searchdata.current.value
        console.log(value.toLowerCase())
        if (value != "") {
            var newData = productList.filter((prod) => {
                // console.log(Object.values(prod).join(" "))
                // return Object.values(prod).join(" ").toLowerCase().includes(value.toLowerCase())
                var arr = Object.values(prod)
                var str = arr[1] + " " + arr[4]
                console.log(str)
                // console.log(arr[1].toLowerCase().includes(value.toLowerCase()))
                return str.toLowerCase().includes(value.toLowerCase())
            })
            console.log("NewData:", newData)
            setproductList(newData)
        } else {
            setproductList(categorylist)
        }
    }

    return (



        <div>
            <Header />

            <div id="wrapper" className="container">

            </div><div className="title">
                <input type="text" className=" input-xlarge  span12 search-query"
                    // style={{ color: 'black' }}

                    placeholder="Search by product brand name"
                    ref={searchdata}
                    onChange={handleSearch}
                /> </div>

            <div id="" className="container ">
                {/* <h4 className="title"><span className="text"><strong>PROFILE</strong> DETAILS</span></h4> */}

                {/* <div>
                    <div className="accordion-inner">
                        <div className="row-fluid " >
                            <div className='span5'>
                                <img alt='profile-pic' src={profilepic}
                                    style={{ borderRadius: 40, width: 300, height: 300 }} />

                            </div>
                            <div className="span3">

                                <div className="control-group">

                                    <label className="control-label">Name</label>
                                    <div className="controls">
                                        <input type="text" className="input-xlarge" value={name} />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label">Email</label>
                                    <div className="controls">
                                        <input type="text" placeholder="" className="input-xlarge" value={email} disabled />
                                    </div>
                                </div>

                                <div className="control-group">
                                    <label className="control-label">Gender</label>
                                    <div className="controls">
                                        <input type="text" value={gender} className="input-xlarge" />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label">Mobile</label>
                                    <div className="controls">
                                        <input type="number" value={mobile} className="input-xlarge" />
                                    </div>
                                </div>
                            </div>
                            <div className="span3">
                                <div className="control-group">
                                    <label className="control-label">City</label>
                                    <div className="controls">
                                        <input type="text" value={city} className="input-xlarge" />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label">State</label>
                                    <div className="controls">
                                        <input type="text" value={state} className="input-xlarge" />
                                    </div>
                                </div>
                                <div className="control-group">
                                    <label className="control-label"><span className="required">*</span> </label>
                                    <div className="controls">
                                        <input type="text" value={pincode} className="input-xlarge" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>







                </div> */}
                <section className="main-content">
                    <div className='row'>

                    </div>
                    <div className="row">

                        <div className="span12">
                            <div className="row">
                                <div className="span12">
                                    <h4 className="title">
                                        <span className="pull-left"><span className="text"><span className="line">Feature <strong>Products</strong></span></span></span>
                                    </h4>
                                    <div id="myCarousel" className="myCarousel carousel slide">
                                        <div className="carousel-inner ">
                                            <div className="active item ">
                                                <ul className="thumbnails">
                                                    {
                                                        productList.map((product, index) =>
                                                            <li className="span3" key={product._id}>
                                                                <div className="product-box ">
                                                                    <span className="sale_tag"><strong>Sale</strong></span>
                                                                    <p>

                                                                        <Link to={`/productdetails/${product._id}`}><img className='h-64 w-screen object-cover' src={product.product_imageurl[0].path} alt="" /></Link>
                                                                    </p>
                                                                    <a href="product_detail.html" className="title">{product.product_brand}</a><br />
                                                                    <a href="products.html" className="category">{product.product_description}</a>
                                                                    <p className="price">&#8377;{product.product_sellingprice}</p>
                                                                </div>
                                                            </li>
                                                        )}
                                                </ul>
                                            </div>
                                            <div className="item">
                                                <ul className="thumbnails">
                                                    <li className="span3">
                                                        <div className="product-box">
                                                            <p><a href="product_detail.html"><img src="themes/images/ladies/5.jpg" alt="" /></a></p>
                                                            <a href="product_detail.html" className="title">Know exactly</a><br />
                                                            <a href="products.html" className="category">Quis nostrud</a>
                                                            <p className="price">$22.30</p>
                                                        </div>
                                                    </li>
                                                    <li className="span3">
                                                        <div className="product-box">
                                                            <p><a href="product_detail.html"><img src="themes/images/ladies/6.jpg" alt="" /></a></p>
                                                            <a href="product_detail.html" className="title">Ut wisi enim ad</a><br />
                                                            <a href="products.html" className="category">Commodo consequat</a>
                                                            <p className="price">$40.25</p>
                                                        </div>
                                                    </li>
                                                    <li className="span3">
                                                        <div className="product-box">
                                                            <p><a href="product_detail.html"><img src="themes/images/ladies/7.jpg" alt="" /></a></p>
                                                            <a href="product_detail.html" className="title">You think water</a><br />
                                                            <a href="products.html" className="category">World once</a>
                                                            <p className="price">$10.45</p>
                                                        </div>
                                                    </li>
                                                    <li className="span3">
                                                        <div className="product-box">
                                                            <p><a href="product_detail.html"><img src="themes/images/ladies/8.jpg" alt="" /></a></p>
                                                            <a href="product_detail.html" className="title">Quis nostrud exerci</a><br />
                                                            <a href="products.html" className="category">Quis nostrud</a>
                                                            <p className="price">$35.50</p>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br />

                            {/* ====================================================== */}
                            {/* <div className="features-container">
                                <div className="feature">
                                    <div className="feature-content">
                                        <img src="/FrontEnd/public/themes/images/feature_img_1.png" alt="Modern Design" className="feature-icon" />
                                        <h3 className="feature-title">MODERN <strong>DESIGN</strong></h3>
                                        <p className="feature-description">Lorem Ipsum is simply dummy text of the printing and printing industry unknown printer.</p>
                                    </div>
                                </div>

                                <div className="feature">
                                    <div className="feature-content">
                                        <img src="/themes/images/feature_img_1.png" alt="Free Shipping" className="feature-icon" />
                                        <h3 className="feature-title">FREE <strong>SHIPPING</strong></h3>
                                        <p className="feature-description">Lorem Ipsum is simply dummy text of the printing and printing industry unknown printer.</p>
                                    </div>
                                </div>

                                <div className="feature">
                                    <div className="feature-content">
                                        <img src="themes/images/feature_img_3.png" alt="24/7 Support" className="feature-icon" />
                                        <h3 className="feature-title">24/7 LIVE <strong>SUPPORT</strong></h3>
                                        <p className="feature-description">Lorem Ipsum is simply dummy text of the printing and printing industry unknown printer.</p>
                                    </div>
                                </div>
                            </div> */}
                            <section className="our_client">
                                <h4 className="title"><span className="text">Manufactures</span></h4>
                                <div className="row">
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/14.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/35.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/1.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/2.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/3.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="brand" src="/themes/images/clients/4.png"></img></a>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default Customer
