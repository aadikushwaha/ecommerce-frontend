import React, { useState, useEffect } from 'react'
import { SINGLE_PRODUCT, ADD_TO_CART } from '../utility/Constant'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Header from '../component/Header'
import Footer from '../component/Footer'
import { useNavigate } from 'react-router-dom'

const ProductDetails = () => {
    const navigate = useNavigate()
    const { id } = useParams();
    const [p_simg, setp_simg] = useState("")
    const [prodimg, setprodimg] = useState([])
    const [pdesc, setpdesc] = useState("")
    const [p_sprice, setp_sprice] = useState(0.0)
    const [p_mprice, setp_mprice] = useState()
    const [p_brand, setp_brand] = useState("")
    const [p_variant, setp_variant] = useState("")
    const [p_category, setp_category] = useState("")
    const [p_availability, setp_availability] = useState("")
    // const [p_details, setp_details] = useState()
    const [p_discount_percentage, setp_discount_percentage] = useState()
    const [p_size, setp_size] = useState([])
    const [size, setsize] = useState()
    const [p_quantity, setp_quantity] = useState(1)

    useEffect(() => {
        console.log(id)
        axios.get(SINGLE_PRODUCT + id)
            .then((response) => {
                console.log(response.data.product)
                var product = response.data.product
                console.log(product.product_imageurl[0].path)
                setp_simg(product.product_imageurl[0].path)
                setprodimg(product.product_imageurl)
                setpdesc(product.product_description)
                setp_sprice(product.product_sellingprice)
                setp_mprice(product.product_max_retailprice)
                setp_brand(product.product_brand)
                setp_variant(product.product_variant_name)
                setp_category(product.product_category)
                setp_availability(product.product_availability)
                // setp_details(product.product_details)
                setp_discount_percentage(product.product_discount_percentage)
                var arrsize = product.product_size.split(",");
                setp_size(arrsize)
                setp_quantity(0)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    const handleAddtoCart = () => {
        console.log("handleAddtoCart")
        console.log("Size:", size)
        console.log("Quantity:", p_quantity)
        console.log("Selling Price:", p_sprice)
        console.log("Variant:", p_variant)
        console.log("Brand:", p_brand)
        console.log("Category:", p_category)
        console.log("Single Image:", p_simg)


        var token = localStorage.getItem("token")
        var role = localStorage.getItem("role")
        var c_id = localStorage.getItem("_id")
        if (role === "customer" && token != null) {
            let params = {
                product_id: id,
                product_quantity: p_quantity,
                product_brand: p_brand,
                product_variant_name: p_variant,
                product_description: pdesc,
                product_price: p_sprice,
                product_imageurl: p_simg
            }
            console.log(params)
            axios.post(ADD_TO_CART + c_id, params)
                .then((response) => {
                    console.log(response)
                    navigate('/customer/cart')
                })
                .catch((err) => {
                    alert(err)
                })
        } else {
            navigate('/login')
        }
    }

    const handleIncre = () => {
        setp_quantity(p_quantity + 1)
    }
    const handleDecre = () => {
        if (p_quantity > 1) {
            setp_quantity(p_quantity - 1)
        }
    }

    return (
        <div>
            <Header />
            <div id="wrapper" class="container">
                <section class="header_text sub">
                    <img class="pageBanner" src="../themes/images/pageBanner.png" alt="New products" />
                    <h4><span>Product Detail</span></h4>
                </section>
                <section class="main-content">
                    <div class="row">
                        <div class="span9">
                            <div class="row">
                                <div class="span4">
                                    <a href={p_simg} class="thumbnail" data-fancybox-group="group1" title="Description">
                                        <img alt="" src={p_simg}></img></a>
                                    <ul class="thumbnails small">
                                        {
                                            prodimg.map((img, index) =>
                                                <li class="span1"
                                                    key={index}
                                                >
                                                    <a href={img.path} class="thumbnail" data-fancybox-group="group1" title={img.name}>
                                                        <img src={img.path} alt=""></img></a>
                                                </li>
                                            )}
                                    </ul>
                                </div>
                                <div class="span5">
                                    <address>
                                        <h4 style={{ color: 'brown' }}>
                                            <strong>Brand:</strong> <span>{p_brand}</span><br></br>
                                            <strong>Variant:</strong> <span>{p_variant}</span><br></br>
                                            <strong>Category:</strong> <span>{p_category}</span><br></br>
                                            <strong>Description:</strong> <span>{pdesc}</span><br></br><strong>Availability:</strong> <span style={{ color: 'green' }}>{p_availability}</span><br></br></h4>
                                    </address>
                                    <h4><strong>Price:&#8377;{p_sprice}</strong><small style={{ color: 'black' }}>
                                        <del>   &#8377;{p_mprice}</del></small>
                                        <span style={{ color: 'darkgoldenrod' }}>  {p_discount_percentage}% Off</span>
                                    </h4>
                                </div>
                            </div>

                            <div className="span5">
                                <div style={{ display: 'flex', justifyContent: 'center' }}>
                                    <label style={{ fontSize: 18, fontWeight: 'bold' }}
                                    >Qty:</label>

                                    <button className="btn 
                                        btn-inverse"
                                        type="submit"
                                        onClick={handleIncre}
                                        style={{ fontSize: 24, textAlign: 'center' }}
                                    >+</button>
                                    &nbsp;&nbsp;
                                    <input type="text" className="span1"
                                        style={{ textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: 'brown' }}
                                        placeholder="1"
                                        value={p_quantity}
                                    />&nbsp;&nbsp;

                                    <button className="btn btn-inverse"
                                        type="submit"
                                        onClick={handleDecre}
                                        style={{ fontSize: 32, textAlign: 'center' }}
                                    >-</button>

                                </div>
                            </div>

                        </div>
                    </div>
                    <label style={{ fontSize: 18, fontWeight: 'bold' }}>Select a Size:</label>
                    {p_size.map((data, index) =>
                        <div style={{ display: "inline", fontSize: 30 }}>
                            <input type="radio" required
                                onChange={(event) => setsize(event.target.value)}
                                checked={size === data}
                                value={data}
                                name="size"
                                key={index}
                            />
                            &nbsp;&nbsp;
                            <span
                                style={{ fontSize: 18, verticalAlign: "middle", fontWeight: "bold" }}>{data}</span>
                            &nbsp;&nbsp;
                        </div>
                    )}
                    <h3>Size:{size}</h3>
                    <button className="btn btn-inverse" type="button"
                        style={{ fontSize: 20, fontWeight: 'bold', padding: 10 }}
                        onClick={handleAddtoCart}
                    >
                        Add to cart</button>


                    <div class="row">
                        <div class="span9">
                            <ul class="nav nav-tabs" id="myTab">
                                <li class="active"><a href="#home">Description</a></li>
                                <li class=""><a href="#profile">Additional Information</a></li>
                            </ul>
                            <div class="tab-content">
                                <div class="tab-pane active" id="home">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem</div>
                                <div class="tab-pane" id="profile">
                                    <table class="table table-striped shop_attributes">
                                        <tbody>
                                            <tr class="">
                                                <th>Size</th>
                                                <td>Large, Medium, Small, X-Large</td>
                                            </tr>
                                            <tr class="alt">
                                                <th>Colour</th>
                                                <td>Orange, Yellow</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                        {/* <div class="span9">	
								<br></br>
								<h4 class="title">
									<span class="pull-left"><span class="text"><strong>Related</strong> Products</span></span>
									<span class="pull-right">
										<a class="left button" href="#myCarousel-1" data-slide="prev"></a><a class="right button" href="#myCarousel-1" data-slide="next"></a>
									</span>
								</h4>
								<div id="myCarousel-1" class="carousel slide">
									<div class="carousel-inner">
										<div class="active item">
											<ul class="thumbnails listing-products">
												<li class="span3">
													<div class="product-box">
														<span class="sale_tag"></span>	
					<a href="product_detail.html"><img alt="" src="../themes/images/ladies/6.jpg"></img></a><br/>
					<a href="product_detail.html" class="title">Wuam ultrices rutrum</a><br/>
					<a href="#" class="category">Suspendisse aliquet</a>
					<p class="price">$341</p>
													</div>
												</li>
												<li class="span3">
													<div class="product-box">
														<span class="sale_tag"></span>												
														<a href="product_detail.html"><img alt="" src="themes/images/ladies/5.jpg"></img></a><br/>
														<a href="product_detail.html" class="title">Fusce id molestie massa</a><br/>
														<a href="#" class="category">Phasellus consequat</a>
														<p class="price">$341</p>
													</div>
												</li>       
												<li class="span3">
													<div class="product-box">												
														<a href="product_detail.html"><img alt="" src="themes/images/ladies/4.jpg"></img></a><br/>
														<a href="product_detail.html" class="title">Praesent tempor sem</a><br/>
														<a href="#" class="category">Erat gravida</a>
														<p class="price">$28</p>
													</div>
												</li>												
											</ul>
										</div>
										<div class="item">
											<ul class="thumbnails listing-products">
												<li class="span3">
													<div class="product-box">
														<span class="sale_tag"></span>												
														<a href="product_detail.html"><img alt="" src="themes/images/ladies/1.jpg"/></a><br/>
														<a href="product_detail.html" class="title">Fusce id molestie massa</a><br/>
														<a href="#" class="category">Phasellus consequat</a>
														<p class="price">$341</p>
													</div>
												</li>       
												<li class="span3">
													<div class="product-box">												
														<a href="product_detail.html"><img alt="" src="themes/images/ladies/2.jpg"/></a><br/>
														<a href="product_detail.html">Praesent tempor sem</a><br/>
														<a href="#" class="category">Erat gravida</a>
														<p class="price">$28</p>
													</div>
												</li>
												<li class="span3">
													<div class="product-box">
														<span class="sale_tag"></span>												
														<a href="product_detail.html"><img alt="" src="themes/images/ladies/3.jpg"/></a><br/>
														<a href="product_detail.html" class="title">Wuam ultrices rutrum</a><br/>
														<a href="#" class="category">Suspendisse aliquet</a>
														<p class="price">$341</p>
													</div>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div> */}
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default ProductDetails
