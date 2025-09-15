import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import { PRODUCTLIST,DELETE_PRODUCT } from '../utility/Constant'

const ProductList = () => {
    const [productList, setproductList] = useState([])

    useEffect(() => {
        allProduct()
    }, [])

    const allProduct = () => {
        axios.get(PRODUCTLIST)
            .then((response) => {
                console.log(response.data.products)
                let data = response.data.products
                setproductList(data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const deleteProduct = (id) => {
        console.log(id)

        if (window.confirm('Are you sure you want to delete product')) {
            var url = DELETE_PRODUCT + id
            axios.delete(url)
                .then((response) => {
                    console.log(response)
                    allProduct()
                })
                .catch((err) => {
                    alert(err)
                })
        } else {
            // Do nothing!
        }

    }


    return (
        <div>
            <Header />
            <div id="wrapper" className="container">
                <section className="main-content">
                    <div className="row">
                        <div className="span12">
                            <h4 className="title"><span className="text"><strong>VIEW</strong> PRODUCT</span></h4>
                            <table className="table table-striped" style={{ fontSize: 20 }}>
                                <thead>
                                    <tr>
                                        <th> Brand</th>
                                         <th> Variant</th>
                                        <th> Description</th>
                                        <th> Image</th>
                                        <th> Price</th>
                                        <th> Quantity</th>

                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {productList.map((prod, index) =>
                                       
                                       
                                       <tr key={prod._id}>
                                            <td>{prod.product_brand}</td>
                                            <td>{prod.product_variant_name}</td>
                                            <td>{prod.product_description}</td>
                                            <td>
                                                <img alt='product-image' src={prod.product_imageurl[0].path}
                                                    style={{ width: 100, height: 100 }}
                                                />
                                            </td>
                                            <td>
                                                &#8377;{prod.product_sellingprice}
                                            </td>
                                            <td>
                                                {prod.product_quantity}
                                            </td>

                                            <td><button className="btn btn-danger" type="button" id="checkout"
                                                onClick={() => deleteProduct(prod._id)}
                                            >DELETE</button></td>
                                        </tr>
                                    )}
                                    <tr>
                                        {/* <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td><strong>Total Price:&#8377;&nbsp;{grandTotal}</strong></td>
                                        <td>&nbsp;</td> */}
                                    </tr>
                                </tbody>
                            </table>



                            <hr></hr>

                            <hr />
                            <p className="buttons center">

                                {/* <button className="btn" type="button"
                                onClick={handleContinue}
                                >Continue</button> */}

                            </p>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default ProductList
