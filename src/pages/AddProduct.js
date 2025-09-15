import React, { useState } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import { ADD_PRODUCT } from '../utility/Constant'
import axios from 'axios'

const AddProduct = () => {
  let imgarr = []
  let imgarrdata = []
  const [prodimg, setprodimg] = useState([])
  const [pdesc, setpdesc] = useState("")
  const [p_sprice, setp_sprice] = useState(0)
  const [p_mprice, setp_mprice] = useState()
  const [p_brand, setp_brand] = useState("")
  const [p_variant, setp_variant] = useState("")
  const [p_category, setp_category] = useState("")
  const [p_availability, setp_availability] = useState("")
  const [p_details, setp_details] = useState()
  const [p_discount_percentage, setp_discount_percentage] = useState()
  const [p_size, setp_size] = useState("")
  const [p_quantity, setp_quantity] = useState(0)

  const saveFile = (e) => {
    console.log(e.target.files.length, e.target.files[0])
    for (var a = 0; a < e.target.files.length; a++) {
      imgarr.push(e.target.files[a])
    }
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    // let params = {
    //   product_brand: p_brand,
    //   product_variant_name: p_variant,
    //   product_description: pdesc,
    //   product_category: p_category,
    //   product_max_retailprice: p_mprice,
    //   product_sellingprice: p_sprice,
    //   product_discount_percentage: p_discount_percentage,
    //   product_size: p_size,
    //   product_quantity: p_quantity,
    //   product_availability: p_availability,
    // }
    // console.log(imgarr)
    // console.log(params)

    const formdata = new FormData()
    formdata.append("product_brand", p_brand)
    formdata.append("product_variant_name", p_variant)
    formdata.append("product_max_retailprice", p_mprice)
    formdata.append("product_sellingprice", p_sprice)
    formdata.append("product_category", p_category)
    formdata.append("product_discount_percentage", p_discount_percentage)
    formdata.append("product_size", p_size)
    formdata.append("product_description", pdesc)
    formdata.append("product_quantity", p_quantity)
    formdata.append("product_availability", p_availability)
    imgarr.forEach(image => {
      formdata.append("product_imageurl", image)
    });
    axios.post(ADD_PRODUCT, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then((response) => {
        console.log(response)
        alert("Add Product Successfully!!!")

        setp_brand("")
        setp_variant("")
        setp_category("")
        setp_availability("")
        setpdesc("")
        setp_discount_percentage("")
        setp_mprice("")
        setp_quantity("")
        setp_sprice("")
        setp_size("")
      })
      .catch((err) => {
        console.log(err)
      })

  }

  return (
    <div>
      <Header />
      <section className="main-content" >
        <div id='wrapper' className='container'>
          <div align="center">
            <h4 className="title">
              <span className="text"><strong>Add</strong> Product</span></h4>
            <form method="post" onSubmit={handleAddProduct}>
              <div className=' flex justify-center flex-wrap gap-10'>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Brand:</label>
                  <div className="controls">
                    <input type="text" required placeholder="Enter product brand" id="name"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_brand'
                      value={p_brand}
                      onChange={(e) => setp_brand(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Variant:</label>
                  <div className="controls">
                    <input type="text" required placeholder="Enter product variant" id="p_variant"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_variant'
                      value={p_variant}
                      onChange={(e) => setp_variant(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Description:</label>
                  <div className="controls">
                    <input required type="text" placeholder="Enter your Description" id="pdesc"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='pdesc'
                      value={pdesc}
                      onChange={(e) => setpdesc(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Category:</label>
                  <div className="controls">
                    <input required type="text" placeholder="Enter product Category" id="p_category"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_category'
                      value={p_category}
                      onChange={(e) => setp_category(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Product Max Price:</label>
                  <div className="controls">
                    <input type="text"
                      placeholder="Enter product Max Price" id="p_mprice"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_mprice'
                      value={p_mprice}
                      onChange={(e) => setp_mprice(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Product Selling Price:</label>
                  <div className="controls">
                    <input type="text" placeholder="Enter Product Selling Price" id="p_sprice"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_sprice'
                      value={p_sprice}
                      onChange={(e) => setp_sprice(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Discount in %:</label>
                  <div className="controls">
                    <input type="text" placeholder="Enter Product Discount Percentage" id="p_sprice"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_discount_percentage'
                      value={p_discount_percentage}
                      onChange={(e) => setp_discount_percentage(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Size:</label>
                  <div className="controls">
                    <input type="text" placeholder="Enter Product Size" id="p_sprice"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_size'
                      value={p_size}
                      onChange={(e) => setp_size(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Quantity:</label>
                  <div className="controls">
                    <input type="text" placeholder="Enter Product Quantity" id="p_quantity"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_quantity'
                      value={p_quantity}
                      onChange={(e) => setp_quantity(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Availability:</label>
                  <div className="controls">
                    <input type="text" placeholder="Enter Product Availability" id="p_availability"
                      style={{ fontSize: 18 }}
                      className="input-xlarge"
                      name='p_availability'
                      value={p_availability}
                      onChange={(e) => setp_availability(e.target.value)}
                    />
                  </div>
                </div>
                <div className="control-group">
                  <label className="control-label"
                    style={{ fontSize: 20, }}
                  >Upload Images:</label>
                  <div className="border-1">
                    <input type="file" className=" border-0 p-6" id="postimg"
                      multiple
                      required="required"
                      onChange={saveFile}
                      name='upload_doc'
                    />
                  </div>
                </div>
              </div>


              <div>
                <button className="btn btn-info" type="submit"

                >Add Product</button>
              </div>
              <hr></hr>
            </form>
          </div>

        </div>
      </section>
      <Footer />
    </div>
  )
}

export default AddProduct
