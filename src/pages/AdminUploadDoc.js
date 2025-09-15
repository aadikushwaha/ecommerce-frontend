import React, { useState } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import Slider from './Slider'
import { UPLOAD_DOC } from '../utility/Constant'
const AdminUploadDoc = () => {

  const [upload_doc, setupload_doc] = useState("")

  const saveFile = (e) => {
    console.log(e.target.files.length)
    console.log(e.target.files[0])
    setupload_doc(e.target.files[0])
  }
  const handleSubmit = (e) => {

    e.preventDefault()
    var _id = localStorage.getItem("_id")
    console.log(_id)
    console.log("this is uploaddoc", upload_doc)

    const formdata = new FormData()
    formdata.append("customer_id", _id)
    formdata.append("upload_doc", upload_doc)
    axios.post(UPLOAD_DOC, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
      .then((response) => {
        console.log(response)
        alert("Profile Pic Uploaded Successfully!!!")
        setupload_doc([])
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <div>
      <Header />
      <div id="wrapper" className="container">
        <section className="main-content" >
          <section className="main-content">
            <div className="row">
              <div className="span12">
                <div align="center">
                  <h4 className="title">
                    <span className="text"><strong>Upload</strong> Profile Pic</span></h4>
                  <form action="#" method="post" onSubmit={handleSubmit}>

                    <div className="control-group">
                      <div className="controls">
                        <input type="file" className="form-control border-0 p-6"
                          id="postimg"
                          required="required"
                          onChange={saveFile}
                          name='upload_doc'
                        />
                      </div>
                    </div>
                    <div>
                      <button className="btn btn-info" type="submit"
                      >Add Profile Pic</button>
                    </div>
                    <hr></hr>
                  </form>
                </div>
              </div>
            </div>
          </section>

        </section>
      </div>
      <Footer />
    </div>
  )
}

export default AdminUploadDoc
