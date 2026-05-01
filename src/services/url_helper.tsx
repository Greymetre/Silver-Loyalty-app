

export const POST_AUTH_LOGIN_OTP = '/api/customerLogin';
export const VERIFY_OTP = '/api/verifyotp';
export const GET_PIN_CODE = '/api/getPincodeList';
export const PIN_CODE = '/api/getPincodeInfo?pincode=';
export const STATE_LIST = '/api/getStateList';
export const CUSTOMERTYPE_LIST = '/api/getCustomerTypeList';
export const COMPLAINTTYPE_LIST = '/api/customer/getComplaintType';
export const COMPLAINTCOUNT = '/api/customer/getComplaintCounts';
export const GETRETAILER_LIST = '/api/getRetailerList';
export const DISTRICT_LIST = '/api/getDistrictList?state_id=';
export const TEHSIL_LISt = '/api/getCityList?district_id=';
export const SIGNUP = '/api/customerSignup';
export const CUSTOMER_GETKYC = '/api/customer/getKyc';
export const GIFT_CATALOGUE = '/api/customer/getgiftcatalogue';
export const GIFT_CATEGORIES = '/api/customer/getgiftcategories';
export const COUPON_HISTORY = '/api/customer/getcouponhistory';
export const REDEMPTION_HISTORY = '/api/customer/getredemptionhistory';
export const BANK_DETAILS = '/api/customer/getBankDetails';
export const WARRANTY_HISTORY = '/api/customer/getwarranty';
export const COMPLAINT_STATUS = '/api/customer/getComplaints';
export const UPDATE_PROFILE = '/api/customer/updateprofile'
export const NEFT_REDEMPTION = '/api/customer/addNeftRedemption'
export const GIFT_DESCRIPTION = '/api/customer/getgiftdetails'
export const UPDATE_KYC = '/api/customer/addKyc'
export const QRCODE_SCAN = '/api/customer/addSerialNumber'
export const ADD_REDEEM = '/api/customer/addGiftRedemption'
export const LOGOUT ='/api/customer/logout'
export const GET_SETTINGS = '/api/getsettings'
export const GET_SLIDERIMAGE = '/api/getslider'
export const DAMAGE_QRCODE = '/api/customer/addDamageEntry'
export const GET_POINTS = '/api/customer/getpoints?id='
export const GET_PRODUCTS_BY_COUPON = '/api/customer/getProductByCoupon'
export const GET_END_USERS = '/api/customer/getEndUserData';
export const WARRANTY = '/api/customer/warrantyActivation';
export const ADDCOMPLAINT = '/api/customer/addComplaint';
export const DELETE_API = '/api/customers-active'
export const DAMAGE_COUPON_HISTORY = '/api/customer/getDamageEntry';

export const POST_AUTH_LOGIN_EMP = '/api/login';
export const POST_AUTH_LOGIN_SVC = '/api/customerLogin';


export const COMPLAINT_LIST = '/api/complaints';
export const COMPLAINT_LIST_CUST = '/api/customer/complaints';

export const COMPLAINT_DETAIL = '/api/complaints/';
export const COMPLAINT_DETAIL_CUST = '/api/customer/complaints/';
export const COMPLAINT_OPTIONS = '/api/complaint/select-option';
export const COMPLAINT_OPTIONS_CUST = '/api/customer/complaint/select-option';
export const FILTER = '/api/complaint/filter-option';
export const FILTER_CUST = '/api/customer/complaint/filter-option';
export const COMPLAINT_DETAIL_STATUS_CHANGE = '/api/complaint/work-done/';
export const COMPLAINT_DETAIL_STATUS_CHANGE_CUST = '/api/customer/complaint/work-done/';

export const SERVICE_BILL_DETAIL = '/api/complaint/';
export const SERVICE_BILL_DETAIL_CUST = '/api/customer/complaint/';

export const SERVICE_BILL_REASON_OPTIONS = '/api/service-bill/reasons';
export const SERVICE_BILL_REASON_OPTIONS_CUST = '/api/customer/service-bill/reasons';
export const COMPLAINT_EMP_COUNT = '/api/complaint/complaint-type-count';
export const COMPLAINT_EMP_COUNT_CUST = '/api/customer/complaint/complaint-type-count';
export const SERVICE_BILL_LIST = '/api/service-bill-list';
export const SERVICE_BILL_LIST_CUST = '/api/customer/service-bill-list';
export const SERVICE_BILL_DETAIL_EMP = '/api/service-bill/';
export const SERVICE_BILL_DETAIL_EMP_CUST = '/api/customer/service-bill/';