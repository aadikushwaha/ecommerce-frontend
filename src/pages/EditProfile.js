import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { EDIT_PROFILE, PROFILE_DETAILS } from '../utility/Constant'
import Header from '../component/Header'
import Footer from '../component/Footer'

const EditProfile = () => {
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [mobile, setmobile] = useState("")
    const [state, setstate] = useState("")
    const [city, setcity] = useState("")
    const [pincode, setpincode] = useState("")
    const [gender, setgender] = useState("")

    useEffect(() => {
        getProfileDetails()
    }, [])

    const handleEditProfile = (e) => {
        e.preventDefault()
        let params = {
            "name": name,
            "mobile": mobile,
            "state": state,
            "city": city,
            "pincode": pincode,
            "gender": gender
        }

        console.log(params)
        var c_id = localStorage.getItem("_id")
        var token = localStorage.getItem("token")

        axios.put(EDIT_PROFILE + c_id, params, {
            'headers': {
                'Authorization': 'Bearer ' + token
            }
        })
        .then((response) => {
                console.log(response.data)
                alert(response.data.msg)
                // setname("")
                // setemail("")
                // setpassword("")
                // setmobile("")
                // setstate("")
                // setcity("")
                // setpincode("")
                // setgender("Male")
            })
        .catch((error) => {
                console.log(error)
                alert(error.response.data.msg)
            })
    }

    const getProfileDetails = () => {
        var c_id = localStorage.getItem("_id")
        axios.get(PROFILE_DETAILS + c_id)
            .then((response) => {
                console.log(response.data)
                const { email, gender, mobile, name,city, pincode, state } = response.data.record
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

    return (
        <div>
            <Header />
            <section className="main-content" >
                <div className="row">
                    <div align="center ">
                        <h4 className="title">
                            <span className="text"><strong>Edit</strong> Profile</span></h4>
                        <form method="post" onSubmit={handleEditProfile}>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, }}
                                >Name</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Name" id="name"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge"
                                        name='name'
                                        value={name}
                                        onChange={(e) => setname(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, }}
                                >Email</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Email" id="email"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge"
                                        name='email'
                                        disabled
                                        value={email}
                                        onChange={(e) => setemail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, }}
                                >Mobile</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Mobile" id="mobile"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge"
                                        name='mobile'
                                        value={mobile}
                                        onChange={(e) => setmobile(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, }}
                                >Gender</label>
                                <div style={{ display: 'flex', justifyContent: 'center' }}>
                                    <div style={{ display: "flex" }}>
                                        <input type="radio"
                                            onChange={(event) => setgender(event.target.value)}
                                            checked={gender === "Male"}
                                            value="Male"
                                            name="gender"
                                        />
                                        &nbsp;&nbsp;
                                        <label className="control-label"
                                            style={{ fontSize: 20 }}
                                        >Male</label>
                                    </div>
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                    <div style={{ display: "flex" }}>
                                        <input type="radio"
                                            onChange={(event) => setgender(event.target.value)}
                                            checked={gender === "Female"}
                                            value="Female"
                                            name="gender"
                                        />
                                        &nbsp;&nbsp;
                                        <label className="control-label"
                                            style={{ fontSize: 20 }}
                                        >Female</label>
                                    </div>
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                    <div style={{ display: "flex" }}>
                                        <input type="radio"
                                            onChange={(event) => setgender(event.target.value)}
                                            checked={gender === "Other"}
                                            value="Other"
                                            name="gender"
                                        />
                                        &nbsp;&nbsp;
                                        <label className="control-label"
                                            style={{ fontSize: 20 }}
                                        >Other</label>
                                    </div>
                                </div>
                            </div>


                            <div className="control-group">
                                <label className="control-label" style={{ fontSize: 20, }}><span
                                ></span> State</label>
                                <div >
                                    <select className="input-xlarge" style={{ fontSize: 18, }}
                                        name='state'
                                        value={state}
                                        onChange={(e) => setstate(e.target.value)}
                                    >
                                        <option value="">Select a State</option>
                                        <option value="M.P">M.P</option>
                                        <option value="U.P">U.P</option>
                                        <option value="Maharastra">Maharastra</option>
                                        <option value="Gujarat">Gujarat</option>
                                    </select>
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label" style={{ fontSize: 20, }}><span
                                ></span> City</label>
                                <div >
                                    <select className="input-xlarge" style={{ fontSize: 18, }}
                                        name='city'
                                        value={city}
                                        onChange={(e) => setcity(e.target.value)}
                                    >
                                        <option value="">Select a City</option>
                                        <option value="Indore">Indore</option>
                                        <option value="Ujjain">Ujjain</option>
                                        <option value="Mumbai">Mumbai</option>
                                        <option value="Pune">Pune</option>
                                    </select>
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label"
                                    style={{ fontSize: 20, }}
                                >Pincode</label>
                                <div className="controls">
                                    <input type="text" placeholder="Enter your Pincode" id="pincode"
                                    required
                                    style={{ fontSize: 18 }}
                                        className="input-xlarge"
                                        name='pincode'
                                        value={pincode}
                                        onChange={(e) => setpincode(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <button className="btn btn-info" type="submit"
                                
                                >EditProfile</button>
                            </div>
                            <hr></hr>
                        </form>
                        {/* <form method="post" onSubmit={handleEditProfile}> */}
                        {/* <div className="accordion-inner ">
                        <div className="row-fluid "style={{fontSize:20,}} >
                            <div className='span5'>
                               
                            </div>
                            <div className="span3 ">

                                <div className="control-group ">

                                    <label className="control-label">Name</label>
                                    <div className="controls">
                                        <input type="text" placeholder="Enter your Name" id="name"
                                        style={{ fontSize: 18 }}
                                        className="input-xlarge"
                                        name='name'
                                        value={name}
                                        onChange={(e) => setname(e.target.value)}
                                    />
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
                                    <label className="control-label"><span className="required">Pincode</span> </label>
                                    <div className="controls">
                                        <input type="text" value={pincode} className="input-xlarge" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                     */}
                            {/* <div>
                                <button className="btn btn-info" type="submit"

                                >EditProfile</button>
                            </div>
                    </form> */}

                    </div>

                </div>
            </section>
            <Footer />
        </div>
    )
}

export default EditProfile
