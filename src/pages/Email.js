import React,{useState,useEffect} from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import {SEND_EMAIL} from '../utility/Constant'

const Email = () => {
  const [email, setemail] = useState("")  

  const handleSendEmail=(e)=>{
     e.preventDefault()
     console.log(email)
     let params = {
        "email":email
     }
     axios.post(SEND_EMAIL,params)
     .then((response)=>{
        console.log(response.data)
        alert(response.data.msg)
        const {token,id} = response.data
        localStorage.setItem("forgottoken",token)
        localStorage.setItem("forgotid",id)
     })
     .catch((err)=>{
        console.log(err)
     })
  }
  return (
    <div>
        <Header />
        <section className="main-content" >
                <div className="row">
                    <div align="center">
                        <h4 className="title">
                            <span className="text"><strong>Send</strong> Email</span></h4>
                        <form onSubmit={handleSendEmail} method="post" >
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >Email</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Email" id="email"
                                        onChange={(event) => setemail(event.target.value)}
                                        name="email"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                            </div>
                           
                            <div>
                                <input
                                    className="btn btn-inverse " type="submit"
                                    value="SendEmail" />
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

export default Email
