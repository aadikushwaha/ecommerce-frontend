import React, { useEffect, useState, useRef } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import Slider from './Slider'
import axios from 'axios'
import { PRODUCTLIST } from '../utility/Constant'
import { Link } from 'react-router-dom'
const Index = () => {
    const searchdata = useRef();
    const [productList, setproductList] = useState([])
    const [categorylist, setcategorylist] = useState([])

    useEffect(() => {
        axios.get(PRODUCTLIST)
            .then((response) => {
                // console.log(response.data.products)
                let data = response.data.products
                setproductList(data)
                setcategorylist(data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    const handleSearch = (e) => {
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
            <Slider />
            <div id="wrapper" className="container">

                <section className="main-content">

                    <div className='row'>
                        <div className="span12">
                            <form method="POST" className="search_form">
                                <input type="text" className="input-block-level search-query"
                                    style={{ color: 'black' }}
                                    placeholder="Search by product brand name"
                                    ref={searchdata}
                                    onChange={handleSearch}
                                />
                            </form>
                        </div>
                    </div>
                    <div className="row">
                        <div className="span12">
                            <div className="row">
                                <div className="span12">
                                    <h4 className="title">
                                        <span className="pull-left"><span className="text"><span className="line">Feature <strong>Products</strong></span></span></span>
                                    </h4>
                                    <div id="myCarousel" className="myCarousel carousel slide">
                                        <div className="carousel-inner">
                                            <div className="active item">
                                                <ul className="thumbnails">
                                                    {
                                                        productList.map((product, index) =>
                                                            <li className="span3" key={product._id}>
                                                                <div className="product-box">
                                                                    <span className="sale_tag"></span>
                                                                    <p>


                                                                        <Link to={`/productdetails/${product._id}`}><img className='w-full object-cover' src={product.product_imageurl[0].path} alt="" /></Link>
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
                                                            <p><a href="product_detail.html"><img src="../themes/images/ladies/5.jpg" alt="product" /></a></p>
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

                            <section className="our_client">
                                <h4 className="title"><span className="text">Manufactures</span></h4>
                                <div className="row">
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/14.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/35.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/1.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/2.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/3.png"></img></a>
                                    </div>
                                    <div className="span2">
                                        <a href="#"><img alt="" src="themes/images/clients/4.png"></img></a>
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

export default Index
