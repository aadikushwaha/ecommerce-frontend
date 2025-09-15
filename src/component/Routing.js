import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Index from '../pages/Index'
import Login from '../pages/Login'
import SignUp from '../pages/SignUp'
import Customer from '../pages/Customer'
import Admin from '../pages/Admin'
import Logout from '../pages/Logout'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import UploadDoc from '../pages/UploadDoc'
import Email from '../pages/Email'
import ForgotPassword from '../pages/ForgotPassword'
import ChangePassword from '../pages/ChangePassword'
import EditProfile from '../pages/EditProfile'
import CustomerDetails from '../pages/CustomerDetails'
import MakePayment from '../pages/MakePayment'
import PaymentSuccess from '../pages/PaymentSuccess'
import ManageCustomer from '../pages/ManageCustomer'
import AdminUploadDoc from '../pages/AdminUploadDoc'
import AddProduct from '../pages/AddProduct'
import ProductList from '../pages/ProductList'
import MyOrders from '../pages/MyOrders'
import AdminEditProfile from '../pages/AdminEditProfile'
import AdminChangePassword from '../pages/AdminChangePassword'
import ViewOrders from '../pages/ViewOrders'
import MyProfile from '../pages/MyProfile'
const Routing = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Index />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/signup' element={<SignUp />}></Route>
          <Route path='/customer' element={<Customer />}></Route>
          <Route path='customer/orders/' element={<MyOrders />}></Route>


          <Route path='/customer/cart' element={<Cart />}></Route>
          <Route path='/customer/makepayment' element={<MakePayment />}></Route>
          <Route path='/customer/paymentsuccess' element={<PaymentSuccess />}></Route>


          <Route path='/customer/details' element={<CustomerDetails />}></Route>
          <Route path='/email' element={<Email />}></Route>
          <Route path='/forgotpassword' element={<ForgotPassword />}></Route>
          <Route path='/customer/changepassword' element={<ChangePassword />}></Route>
          <Route path='/customer/editprofile' element={<EditProfile />}></Route>
          <Route path='/customer/myprofile' element={<MyProfile />}></Route>

          <Route path='/customer/uploaddocument' element={<UploadDoc />}></Route>
          <Route path='/productdetails/:id' element={<ProductDetails />}></Route>
          <Route path='/logout' element={<Logout />}></Route>

          <Route path='/admin' element={<Admin />}></Route>
          <Route path='/admin/managecustomer' element={<ManageCustomer />}></Route>
          <Route path='/admin/uploaddocument/' element={<AdminUploadDoc />}></Route>
          <Route path='/admin/addproduct/' element={<AddProduct />}></Route>
          <Route path='/admin/viewproduct/' element={<ProductList />}></Route>
          <Route path='/admin/editprofile/' element={<AdminEditProfile />}></Route>
          <Route path='/admin/changepassword/' element={<AdminChangePassword />}></Route>
          <Route path='/admin/vieworders/' element={<ViewOrders />}></Route>



        </Routes>
      </Router>
    </div>
  )
}

export default Routing
