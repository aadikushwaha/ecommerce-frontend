import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import { PASSWORD_RESET } from '../utility/Constant'
import {useNavigate} from 'react-router-dom'
const ForgotPassword = () => {
    const navigate = useNavigate()
    const [password, setpassword] = useState("")
    const [confirm_password, setconfirm_password] = useState("")

    const handleChangePassword = (e) => {
        e.preventDefault()

        let params = {
            "password": password,
            "confirm_password": confirm_password
        }
        console.log(params)
        var token = localStorage.getItem("forgottoken", token)
        var id = localStorage.getItem("forgotid", id)
        var url = PASSWORD_RESET + id + "&token=" + token
        console.log(url)
        axios.post(url, params)
            .then((response) => {
                console.log(response.data)
                alert(response.data.msg)
                navigate("/login")
            })
            .catch((err) => {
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
                            <span className="text"><strong>Create</strong> Password</span></h4>
                        <form onSubmit={handleChangePassword} method="post" >
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >Password</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Password" id="password"
                                        onChange={(event) => setpassword(event.target.value)}
                                        name="password"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >Confirm Password</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Confirm Password" id="confirm_password"
                                        onChange={(event) => setconfirm_password(event.target.value)}
                                        name="confirm_password"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                            </div>

                            <div>
                                <input
                                    className="btn btn-inverse " type="submit"
                                    value="Change Password" />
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

export default ForgotPassword
