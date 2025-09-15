import React, { useState, useEffect } from 'react'
import Header from '../component/Header'
import Footer from '../component/Footer'
import axios from 'axios'
import { CHANGE_PASSWORD } from '../utility/Constant'
import { useNavigate } from 'react-router-dom'

const AdminChangePassword = () => {
    const navigate = useNavigate()
    const [oldPass, setoldPass] = useState("")
    const [newPass, setnewPass] = useState("")
    const [conPass, setconPass] = useState("")

    const handleChangePassword = (e) => {
        e.preventDefault()

        let params = {
            "oldPass": oldPass,
            "newPass": newPass,
            "conPass": conPass
        }
        console.log(params)
        var c_id = localStorage.getItem("_id")
        axios.post(CHANGE_PASSWORD + c_id, params)
            .then((response) => {
                console.log(response.data)
                alert(response.data.msg)
            })
            .catch((err) => {
                console.log(err)
                alert(err.response.data.msg)
            })
    }
    return (
        <div>
            <Header />
            <section className="main-content" >
                <div className="row">
                    <div align="center">
                    &nbsp;&nbsp;
                        <h4 className="title">
                            <span className="text"><strong>Change</strong> Password</span></h4>
                        <form onSubmit={handleChangePassword} method="post" >
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >Old Password:</label>
                                <div className="controls">
                                    <input type="password" placeholder="Enter your old Password" id="oldPass"
                                        required
                                        onChange={(event) => setoldPass(event.target.value)}
                                        name="oldPass"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >New Password:</label>
                                <div className="controls">
                                    <input type="password" placeholder="Enter your new Password" id="newPass"
                                        onChange={(event) => setnewPass(event.target.value)}
                                        required
                                        name="newPass"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, fontWeight: 'bold' }}
                                >Confirm Password:</label>
                                <div className="controls">
                                    <input type="password" placeholder="Enter your confirm Password" id="conPass"
                                        onChange={(event) => setconPass(event.target.value)}
                                        required
                                        name="conPass"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge" />
                                </div>
                            </div>
                            <div>
                                <input
                                    className="btn btn-inverse " type="submit"
                                    value="ChangePassword" />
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

export default AdminChangePassword