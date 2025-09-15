export const CURL = "http://localhost:3000/"

const BASE_URL = "http://localhost:5000/"
export const REGISTER = BASE_URL + "register"
export const LOGIN = BASE_URL + "login"
export const PRODUCTLIST = BASE_URL + "productList"
export const SINGLE_PRODUCT = BASE_URL + "product?id="
export const ADD_TO_CART = BASE_URL + "customer/cart?customer_id="
export const CART_DETAILS = BASE_URL + "customer/cartdetails?customer_id="
export const CART_DELETE = BASE_URL + "customer/deletecart?_id="
export const UPLOAD_DOC = BASE_URL + "customer/uploaddocument"
export const PROFILE_DETAILS = BASE_URL + "customer/profile?id="
export const PROFILE_PIC = BASE_URL + "customer/profilepic?id="
export const SEND_EMAIL = BASE_URL + "senduserpasswordresetemail"
export const PASSWORD_RESET = BASE_URL + "userpasswordreset?id="

export const CHANGE_PASSWORD = BASE_URL + "customer/changepassword?id="
export const EDIT_PROFILE = BASE_URL + "customer/editprofile?id="

export const CUSTOMER_LIST = BASE_URL + "admin/customerlist"

export const MANAGE_CUSTOMER = BASE_URL + "admin/managecustomer?id="

export const ADD_PRODUCT = BASE_URL + "admin/addproduct"

export const DELETE_PRODUCT = BASE_URL + "admin/deleteproduct?product_id="

export const EMPTY_CARD = BASE_URL + "customer/emptycart?customer_id="

export const CREATE_ORDER = BASE_URL + "customer/orders?customer_id="

export const ORDER_LIST = BASE_URL + "customer/orderlist?customer_id="
