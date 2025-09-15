import React, { useEffect, useRef, useState } from "react";
import Header from '../component/Header'
import axios from "axios";
import { EDIT_PROFILE, PROFILE_DETAILS, PROFILE_PIC } from "../utility/Constant";
import Footer from "../component/Footer";
import Slider from "./Slider";
const MyProfile = () => {
    // const Customer = () => {
    const [email, setemail] = useState("")
    const [gender, setgender] = useState("")
    const [mobile, setmobile] = useState("")
    const [name, setname] = useState("")
    const [city, setcity] = useState("")
    const [state, setstate] = useState("")
    const [pincode, setpincode] = useState("")
    const [profilepic, setprofilepic] = useState("")
    const [isEditing, setisEditing] = useState(false);

    useEffect(() => {
        getProfilePic()
        getProfileDetails()
    }, []);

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
                setisEditing(false)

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

    return (
        <div>
            <Header />
            {/* <Slider/> */}&nbsp;

            <div>  <div id="" className="container">
                <h4 className="title"><span className="text"><strong>PROFILE</strong> DETAILS</span></h4>

                <div className="accordion-inner">
                    <div className="row-fluid " >
                        <div className='span4'>
                            <img alt='profile-pic' src={profilepic}
                                style={{ borderRadius: 40, width: 300, height: 300 }} />

                        </div>
                        <div className="span4">

                            <div className="control-group">

                                <label className="control-label">Name</label>
                                <div className="controls">
                                    <input type="text"
                                        className="input-xlarge"
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)}
                                        value={name} />
                                </div>
                            </div>
                            <div className="control-group">
                                <label className="control-label">Email</label>
                                <div className="controls">
                                    <input type="text" placeholder="" class="input-xlarge" value={email} disabled />
                                </div>
                            </div>

                            <div class="control-group">
                                <label class="control-label">Gender</label>
                                <div class="controls">
                                    <input type="text"
                                        value={gender}
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)}
                                        class="input-xlarge" />
                                </div>
                            </div>
                            <div class="control-group">
                                <label class="control-label">Mobile</label>
                                <div class="controls">
                                    <input type="number"
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)}
                                        value={mobile}
                                        class="input-xlarge" />
                                </div>
                            </div>
                        </div>
                        <div class="span4">
                            <div class="control-group">
                                <label class="control-label">City</label>
                                <div class="controls">
                                    <input type="text"
                                        value={city}
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)}
                                        class="input-xlarge" />
                                </div>
                            </div>
                            <div class="control-group">
                                <label class="control-label">State</label>
                                <div class="controls">
                                    <input type="text"
                                        value={state}
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)}
                                        class="input-xlarge" />
                                </div>
                            </div>
                            <div class="control-group">
                                <label class="control-label"><span class="required">*</span> </label>
                                <div class="controls">
                                    <input type="text" value={pincode}
                                        class="input-xlarge"
                                        disabled={!isEditing}
                                        onChange={(e) => setstate(e.target.value)} />
                                </div>
                            </div>     </div>

                    </div>
                </div>
            </div>







            </div>
            <Footer />        </div>
    )
}

export default MyProfile;
