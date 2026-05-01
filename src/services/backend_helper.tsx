
/*========== Auth Module ===============*/

import { API_URL, get, post, postparam, put } from "./api_helper";
import * as url from './url_helper';

// Login Method
// export const requestLoginOTP = (data: any) =>
// postparam(url.POST_AUTH_LOGIN_OTP, data);

const makeApiRequest = async (endpoint: any, method: any, body = null, token = null) => {
  const options = {
    method,
    headers: {
      'Accept': "application/json",
      'Content-Type': "application/json",
      'Authorization': token ? `Bearer ${token}` : null
    },
    body: body ? JSON.stringify(body) : null,
  };

  const response = await fetch(`${API_URL}${endpoint}`, options);
  const data = await response.json();

  return data;
};
const makeApiRequest1 = async (
  endpoint: string,
  method: string,
  body: object | null = null,
  token: string | null = null
) => {
  const options = {
    method,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : null,
    },
    body: body ? JSON.stringify(body) : null,
  };

  const response = await fetch(`${API_URL}${endpoint}`, options);
  const data = await response.json();

  return data;
};


export const requestLoginOTP = async (data: any) => {
  const endpoint = `${url.POST_AUTH_LOGIN_OTP}`;
  return await makeApiRequest(endpoint, "POST", data);
};

export const requestLogout = async (userToken: any) => {
  const endpoint = `${url.LOGOUT}`;
  return await makeApiRequest(endpoint, "POST", null, userToken);
};
// export const requestLoginOTP = (data: any) =>
//   post(url.POST_AUTH_LOGIN_OTP, data);
export const requestVerifyOTP = async (id, otp) => {
  const endpoint = `${url.VERIFY_OTP}?id=${id}&otp=${otp}`;
  return await makeApiRequest(endpoint, "POST");
};
export const requestGetPincode = () =>
  get(url.GET_PIN_CODE);

export const requestState = () =>
  get(url.STATE_LIST);

export const requestgetRetailerList = () =>
  get(url.GETRETAILER_LIST);

export const requestPincode = (data?: any) =>
  get(url.PIN_CODE + data);
export const requestCustomerType = () =>
  get(url.CUSTOMERTYPE_LIST);
export const requestDistrict = (data?: any) =>
  get(url.DISTRICT_LIST + data);

export const requestTehsil = (data?: any) =>
  get(url.TEHSIL_LISt + data);

// export const requestSignup = async (data: any) => {
//   const endpoint = `${url.SIGNUP}`;
//   return await makeApiRequest(endpoint, "POST", data);
// }
export const requestSignup = async (data: any) => {
  console.log(data, '444')
  let formdata = new FormData()
  if (data?.name) {
    formdata.append('name', data?.name)
  }
  if (data?.mobile) {
    formdata.append('mobile', data?.mobile)
  }
  if (data?.shop_name) {
    formdata.append('shop_name', data?.shop_name)
  }
  if (data?.address1) {
    formdata.append('address1', data?.address1)
  }
  if (data?.zipcode) {
    formdata.append('zipcode', data?.zipcode)
  }
  if (data?.state_id) {
    formdata.append('state_id', data?.state_id)
  }
  if (data?.district_id) {
    formdata.append('district_id', data?.district_id)
  }
  if (data?.city_id) {
    formdata.append('city_id', data?.city_id)
  }
  if (data?.customertype) {
    formdata.append('customertype', data?.customertype)
  }
  if (data?.fcm_token) {
    formdata.append('fcm_token', data?.fcm_token)
  }
  if (data?.app_version) {
    formdata.append('app_version', data?.app_version)
  }
  if (data?.device_type) {
    formdata.append('device_type', data?.device_type)
  }
  if (data?.device_name) {
    formdata.append('device_name', data?.device_name)
  }
  {
    data?.parent_id.map((item, index) => {
      formdata.append(`parent_id[${index}]`, data?.parent_id[index])
    })
  }
  console.log(JSON.stringify(formdata), 'formdata')
  return await fetch(`${API_URL}${url.SIGNUP}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};


export const requestCustomergetKYC = (id: any) =>
  post(url.CUSTOMER_GETKYC, id);

export const requestGiftCatalogue = async (categoryid, userToken, min_range, max_range, pageSize, page) => {
  console.log(categoryid, userToken, min_range, max_range, '54554')
  const endpoint = `${url.GIFT_CATALOGUE}?search=&category_id=${categoryid}&min_range=${min_range}&max_range=${max_range}&pageSize=${pageSize}&page=${page}`;
  return await makeApiRequest(endpoint, "GET", null, userToken);
};

export const requestGiftCategories = () =>
  get(url.GIFT_CATEGORIES);

export const requestCouponHistory = (data: any) =>
  get(`${API_URL}${url.COUPON_HISTORY}?id=${data?.id}&status=${data?.status != 3 ? data?.status : ''}&start_date=${data?.start_date ? data?.start_date : ''}&end_date=${data?.end_date ? data?.end_date : ''}`);


export const requestRedemptionHistory = (data: any) =>
  get(`${API_URL}${url.REDEMPTION_HISTORY}?id=${data?.id}&redeem_mode=${data?.redeem_mode != 3 ? data?.redeem_mode : ''}&start_date=${data?.start_date ? data?.start_date : ''}&end_date=${data?.end_date ? data?.end_date : ''}`);


export const requestWarrantyHistory = (id: any) =>
  post(url.WARRANTY_HISTORY, id);

export const requestComplaintStatus = (id: any) =>
  post(url.COMPLAINT_STATUS, id);
export const requestGetProductByCoupon = (data: any) =>
  post(url.GET_PRODUCTS_BY_COUPON, data);

export const requestBankDetail = (id: any) =>
  post(url.BANK_DETAILS, id);
export const requestComplaintType = () =>
  get(url.COMPLAINTTYPE_LIST);
export const requestComplaintCount = (id: any) =>
  post(url.COMPLAINTCOUNT, id);
export const requestGetEndUserData = async (data: any, userToken: any) => {
  const endpoint = `${url.GET_END_USERS}`;
  return await makeApiRequest(endpoint, "POST", data, userToken);
};
export const requestUpdateProfile = async (data: any) => {
  let formdata = new FormData()
  if (data?.name) {
    formdata.append('name', data?.name)
  }
  if (data?.first_name) {
    formdata.append('first_name', data?.first_name)
  }
  if (data?.address1) {
    formdata.append('address1', data?.address1)
  }
  formdata.append('id', data?.id)
  if (data?.zipcode) {
    formdata.append('zipcode', data?.zipcode)
  }
  if (data?.state_id) {
    console.log(data?.state_id, 'data?.state_id----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------');

    formdata.append('state_id', data?.state_id)
  }
  if (data?.district_id) {
    formdata.append('district_id', parseInt(data?.district_id))
  }
  if (data?.city_id) {
    formdata.append('city_id', parseInt(data?.city_id))
  }
  if (data?.image) {
    formdata.append(`image`, {
      uri: data?.image,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.profileImage) {
    formdata.append(`profileImage`, {
      uri: data?.profileImage,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  {
    if (data?.parent_id) {
      data?.parent_id?.map((item, index) => {
        formdata.append(`parent_id[${index}]`, data?.parent_id[index])
      })
    }
  }
  return await fetch(`${API_URL}${url.UPDATE_PROFILE}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};

export const requestAddNeftRedemption = (data: any) =>
  post(url.NEFT_REDEMPTION, data);


export const requestGiftDescription = (id: any) =>
  post(url.GIFT_DESCRIPTION, id);

export const requestUpdateKYC = async (data: any) => {
  console.log(data, '44')
  let formdata = new FormData()
  if (data?.aadhar_no) {
    formdata.append('aadhar_no', data?.aadhar_no)
  }
  if (data?.pan_no) {
    formdata.append('pan_no', data?.pan_no)
  }
  formdata.append('id', data?.id)
  if (data?.gstin_no) {
    formdata.append('gstin_no', data?.gstin_no)
  }
  if (data?.account_holder) {
    formdata.append('account_holder', data?.account_holder)
  }
  if (data?.account_number) {
    formdata.append('account_number', data?.account_number)
  }
  if (data?.bank_name) {
    formdata.append('bank_name', data?.bank_name)
  }
  if (data?.ifsc_code) {
    formdata.append('ifsc_code', data?.ifsc_code)
  }
  if (data?.imgaadhar) {
    formdata.append(`imgaadhar`, {
      uri: data?.imgaadhar,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.imgaadharback) {
    formdata.append(`imgaadharback`, {
      uri: data?.imgaadharback,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.imgpan) {
    formdata.append(`imgpan`, {
      uri: data?.imgpan,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.imgbankpass) {
    formdata.append(`imgbankpass`, {
      uri: data?.imgbankpass,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.imggstin) {
    formdata.append(`imggstin`, {
      uri: data?.imggstin,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }

  return await fetch(`${API_URL}${url.UPDATE_KYC}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};
export const requestQRCODE = async (data: any) => {
  let formdata = new FormData()
  if (data?.coupen_code) {
    formdata.append('coupon_code[]', data?.coupen_code)
  }
  formdata.append('customer_id', data?.customer_id)
  return await fetch(`${API_URL}${url.QRCODE_SCAN}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      console.log(resData)
      return resData
    })
};

export const requestGetSettings = () =>
  get(url.GET_SETTINGS);


export const requestGetSliderImages = () =>
  get(url.GET_SLIDERIMAGE);

export const requestDamangeQrcode = async (data: any) => {
  console.log(data, '44')
  let formdata = new FormData()
  if (data?.coupon_code) {
    formdata.append('coupon_code', data?.coupon_code)
  }
  formdata.append('customer_id', data?.customer_id)
  if (data?.damageattach1) {
    formdata.append(`damageattach1`, {
      uri: data?.damageattach1,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  // if (data?.damageattach2) {
  //   formdata.append(`damageattach2`, {
  //     uri: data?.damageattach2,
  //     type: "image/jpeg",
  //     name: "image.jpg",
  //   })
  // }
  // if (data?.damageattach3) {
  //   formdata.append(`damageattach3`, {
  //     uri: data?.damageattach3,
  //     type: "image/jpeg",
  //     name: "image.jpg",
  //   })
  // }

  return await fetch(`${API_URL}${url.DAMAGE_QRCODE}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};

export const requestGetPoint = (id: any) =>
  get(url.GET_POINTS + id);

export const requestAddRedeem = async (data: any) => {
  let formdata = new FormData()
  if (data?.gift_id) {
    formdata.append('gift_id[]', data?.gift_id)
  }
  formdata.append('customer_id', data?.customer_id)
  return await fetch(`${API_URL}${url.ADD_REDEEM}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};

export const requestWarrantyactivitation = async (data: any) => {
  console.log(data, '54')
  const fileToUpload = data?.warranty_activation_attach;
  let formdata = new FormData()
  formdata.append('customer_id', data?.customer_id)
  if (data?.end_user_id) {
    formdata.append('end_user_id', data?.end_user_id);
  } else {
    formdata.append('customer_name', data?.customer_name);
    formdata.append('customer_number', data?.customer_number);
    formdata.append('customer_email', data?.customer_email);
    formdata.append('customer_address', data?.customer_address);
    formdata.append('customer_pindcode', data?.customer_pindcode);
  }
  if (data?.product_id) {
    formdata.append('product_id', data?.product_id)
  }
  if (data?.product_serail_number) {
    formdata.append('product_serail_number', data?.product_serail_number)
  }
  if (data?.sale_bill_date) {
    formdata.append('sale_bill_date', data?.sale_bill_date)
  }
  if (data?.sale_bill_no) {
    formdata.append('sale_bill_no', data?.sale_bill_no)
  }
  if (data?.warranty_date) {
    formdata.append('warranty_date', data?.warranty_date)
  }
  if (data?.attactment_status == 'files') {
    if (data?.warranty_activation_attach) {
      fileToUpload.forEach((file, index) => {
        formdata.append(`warranty_activation_attach`, file);
      });
    }
  } else {
    console.log('camera')
    if (data?.warranty_activation_attach) {
      formdata.append(`warranty_activation_attach`, {
        uri: data?.warranty_activation_attach,
        type: "image/jpeg",
        name: "image.jpg",
      })
    }
  }

  return await fetch(`${API_URL}${url.WARRANTY}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};
export const requestAddComplaint = async (data: any) => {
  console.log(data?.images, '54')
  const fileToUpload = data?.images;
  let formdata = new FormData()
  formdata.append('customer_id', data?.customer_id)
  if (data?.end_user_id) {
    formdata.append('end_user_id', data?.end_user_id);
  }
  if (data?.product_id) {
    formdata.append('product_id', data?.product_id)
  }
  if (data?.product_serail_number) {
    formdata.append('product_serail_number', data?.product_serail_number)
  }
  if (data?.customer_bill_date) {
    formdata.append('customer_bill_date', data?.customer_bill_date)
  }
  if (data?.customer_bill_no) {
    formdata.append('customer_bill_no', data?.customer_bill_no)
  }
  if (data?.complaint_type) {
    formdata.append('complaint_type', data?.complaint_type)
  }
  if (data?.remark) {
    formdata.append('remark', data?.remark)
  }
  if (data?.images) {
    fileToUpload.forEach((file, index) => {
      console.log(file, 'dd')
      formdata.append(`images[${index}]`, file);
    });
  }
  return await fetch(`${API_URL}${url.ADDCOMPLAINT}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};

export const requestDeleteAcdount = async (data: any) => {
  let formdata = new FormData()
  formdata.append('id', data?.id)
  if (data?.active) {
    formdata.append('active', data?.active)
  }
  return await fetch(`${API_URL}${url.DELETE_API}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${data?.token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      console.log(resData)
      return resData
    })
};

export const requestDamamgeCouponHistory = (data: any) =>
  get(`${API_URL}${url.DAMAGE_COUPON_HISTORY}?id=${data?.id}&status=${data?.status != 3 ? data?.status : ''}&start_date=${data?.start_date ? data?.start_date : ''}&end_date=${data?.end_date ? data?.end_date : ''}`);


export const requestLoginEmp = async (data: any) => {
  const endpoint = `${url.POST_AUTH_LOGIN_EMP}`;
  return await makeApiRequest(endpoint, "POST", data);
};

export const requestLoginSvc = async (data: any) => {
  const endpoint = `${url.POST_AUTH_LOGIN_SVC}`;
  return await makeApiRequest(endpoint, "POST", data);
};


export const requestComplaintList1 = (queryParams: any) =>
  get(`${API_URL}${url.COMPLAINT_LIST}?from_date=${queryParams?.from_date || ''}&to_date=${queryParams?.to_date || ''}`);
// export const requestComplaintList = (queryParams: any) =>
//   get(
//     `${API_URL}${url.COMPLAINT_LIST}?from_date=${queryParams?.from_date || ''}` +
//     `&to_date=${queryParams?.to_date || ''}` +
//     `&complaint_type=${queryParams?.complaint_type || ''}` +
//     `&complaint_status=${queryParams?.complaint_status || ''}` +
//     `&under_warranty=${queryParams?.under_warranty || ''}` +
//     `&purchased_branch=${queryParams?.purchased_branch || ''}` +
//     `&service_type=${queryParams?.service_type || ''}` +
//     `&warranty_bill=${queryParams?.warranty_bill || ''}` +
//     `&register_by=${queryParams?.register_by || ''}` +
//     `&complaint_recieve_via=${queryParams?.complaint_recieve_via || ''}` +
//     `&category=${queryParams?.category || ''}`+
//     `&complaint_number=${queryParams?.complaint_number||''}`
//   );

export const requestComplaintList = async (queryParams: QueryParams, userType:string) => {
  try {
    const params = new URLSearchParams();

    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        console.log("key",key)
        if (key === 'under_warranty' || key === 'warranty_bill') {
          params.append(key, value === true || value === "Yes" ? 'Yes' : 'No');
        } else {
          params.append(key, String(value));
        }
      }
    });

    const fullUrl = `${API_URL}${userType=='customer'?url.COMPLAINT_LIST_CUST:url.COMPLAINT_LIST}?${params.toString()}`;
    console.log("Constructed URL:", fullUrl);
    const response = await get(fullUrl);
    return response;
  } catch (error) {
    if (error.response) {
      // console.error('Server Response:', error.response.data);
      // console.error('Status Code:', error.response.status);
    } else {
      // console.error('Error Message:', error.message);
    }
    throw error;
  }
};




export const requestCompaintDetail = (data: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.COMPLAINT_DETAIL_CUST:url.COMPLAINT_DETAIL}${data}`);

export const requestCompaintOptionsList = (userType:any) =>
  get(`${API_URL}${userType=='customer'?url.COMPLAINT_OPTIONS_CUST:url.COMPLAINT_OPTIONS}`);

export const requestFilterList = (userType:string) =>
  get(`${API_URL}${userType=='customer'?url.FILTER_CUST:url.FILTER}`);


export const requestDetailStatusChange = async (data: any, token: string,userType:string) => {
  let formdata = new FormData()

  if (data?.done_by) {
    formdata.append('done_by', data?.done_by)
  }

  if (data?.remark) {
    formdata.append('remark', data?.remark)
  }
  if (data?.work_done_attach) {
    formdata.append(`work_done_attach[]`, {
      uri: data?.work_done_attach,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }

  const urlType = userType === 'customer' 
  ? url.COMPLAINT_DETAIL_STATUS_CHANGE_CUST 
  : url.COMPLAINT_DETAIL_STATUS_CHANGE;

// const response = await fetch(`${API_URL}${urlType}${data?.complaintId}`, {
  return await fetch(`${API_URL}${urlType}${data?.complaintId}`, {
    method: "POST",
    headers: {
      'Accept': "application/json",
      'Content-Type': "multipart/form-data",
      'Authorization': `Bearer ${token}`
    },
    body: formdata
  }).then(res => res.json())
    .then(async (resData) => {
      return resData
    })
};



export const requestComplaintStatusUpdate = async (complaintId: number, status: any, remark: any,serviceCenterId:any, token: string,userType:string) => {
  try {
    console.log(`Status: ${status}`);
    console.log(`Updating Complaint ID: ${complaintId}`);
    console.log(`API URL: https://silver.fieldkonnect.io/api/complaints/${complaintId}`);
    console.log('User Token:', token);

    const body = { complaint_status: status };

    if (remark) {
      body.remark = remark;
    }
    if(serviceCenterId){
      body.service_center = serviceCenterId;
    }

    // const response = await fetch(`https://silver.fieldkonnect.io/api/complaints/${complaintId}`, {
    //   method: 'PUT',
    //   headers: {
    //     'Accept': 'application/json',
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${token}`,
    //   },
    //   body: JSON.stringify(body),
    // });
    const apiUrl = userType === 'customer' 
    ? `https://silver.fieldkonnect.io/api/customer/complaints/${complaintId}` 
    : `https://silver.fieldkonnect.io/api/complaints/${complaintId}`;

  const response = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

    const resData = await response.json();
    return resData;
  } catch (error) {
    console.error('API Error:', error);
    return { error: true };
  }
};



export const requestServiceBillDetail = (complaintId: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_DETAIL_CUST:url.SERVICE_BILL_DETAIL}${complaintId}/service-bill`);
export const requestServiceBillDetailOptions = (complaintId: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_DETAIL_CUST:url.SERVICE_BILL_DETAIL}${complaintId}/service-bill/select-option`);

export const requestJobTypeOptions = (complaintId: any,ServiceTypeId:any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_DETAIL_CUST:url.SERVICE_BILL_DETAIL}${complaintId}/service-charge-product?charge_type_id=${ServiceTypeId}`);
// export const requestJobTypeInfoOptions = (ServiceTypeId:any,userType:string) =>
//   get(`${API_URL}/api/service-charge-product/${ServiceTypeId}`);


export const requestJobTypeInfoOptions = async (
  ServiceTypeId: any, 
  userType: string 
) => {
  try {
    let url = `${API_URL}/api/service-charge-product/${ServiceTypeId}`;
    if (userType === 'customer') {
      url = `${API_URL}/api/customer/service-charge-product/${ServiceTypeId}`;
    }
    const response = await get(url);
    return response;
  } catch (error) {
    console.error('Error fetching job type info options:', error);
    return { error: true };
  }
};


export const requestServiceReasonOptions = (complaintId: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_REASON_OPTIONS_CUST:url.SERVICE_BILL_REASON_OPTIONS}?complaintId=${complaintId}`);


export const requestCreateServiceBill = async (data: any, complaintId: any, token: any,userType:string) => {
  let formdata = new FormData();
  if (data?.serviceBillNo) {
    formdata.append('serviceBillNo', data?.serviceBillNo);
  }
  if (data?.category_of_complaint) {
    formdata.append('category_of_complaint', data?.category_of_complaint);
  }
  if (data?.complaint_type) {
    formdata.append('complaint_type', data?.complaint_type);
  }
  if (data?.complaint_reason) {
    formdata.append('complaint_reason', data?.complaint_reason);
  }
  if (data?.condition_of_service) {
    formdata.append('condition_of_service', data?.condition_of_service);
  }
  if (data?.received_product) {
    formdata.append('received_product', data?.received_product);
  }
  if (data?.nature_of_fault) {
    formdata.append('nature_of_fault', data?.nature_of_fault);
  }
  if (data?.service_location) {
    formdata.append('service_location', data?.service_location);
  }
  if (data?.repaired_replacement) {
    formdata.append('repaired_replacement', data?.repaired_replacement);
  }
  if (data?.replacement_tag_number) {
    formdata.append('replacement_tag_number', data?.replacement_tag_number);
  }
  
  if (data?.line_voltage) {
    formdata.append('line_voltage', data?.line_voltage);
  }
  if (data?.load_voltage) {
    formdata.append('load_voltage', data?.load_voltage);
  }
  if (data?.current) {
    formdata.append('current', data?.current);
  }
  if (data?.water_source) {
    formdata.append('water_source', data?.water_source);
  }
  if (data?.panel_rating_running) {
    formdata.append('panel_rating_running', data?.panel_rating_running);
  }
  if (data?.panel_rating_starting) {
    formdata.append('panel_rating_starting', data?.panel_rating_starting);
  }


  if (data?.product_sr_no) {
    formdata.append(`product_sr_no`, {
      uri: data?.product_sr_no,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.scr_job_card) {
    formdata.append(`scr_job_card`, {
      uri: data?.scr_job_card,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.photo_3) {
    formdata.append(`photo_3`, {
      uri: data?.photo_3,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.photo_4) {
    formdata.append(`photo_4`, {
      uri: data?.photo_4,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.photo_5) {
    formdata.append(`photo_5`, {
      uri: data?.photo_5,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.voltage_image) {
    formdata.append(`voltage_image`, {
      uri: data?.voltage_image,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }
  if (data?.current_image) {
    formdata.append(`current_image`, {
      uri: data?.current_image,
      type: "image/jpeg",
      name: "image.jpg",
    })
  }



  data?.service_type.forEach((item: any, index: any) => {
    console.log(`service[${index}][service_type]`, item);
    formdata.append(`service[${index}][service_type]`, item);
  });
  data?.jobTypeId.forEach((item: any, index: any) => {
    console.log(`service[${index}][product_id]`, item);
    formdata.append(`service[${index}][product_id]`, item);
  });
  data?.quantity.forEach((item: any, index: any) => {
    console.log(`service[${index}][quantity]`, item);
    formdata.append(`service[${index}][quantity]`, item);
  });
  data?.distance.forEach((item: any, index: any) => {
    console.log(`service[${index}][distance]`, item);
    formdata.append(`service[${index}][distance]`, item);
  });
  data?.appreciation.forEach((item: any, index: any) => {
    console.log(`service[${index}][appreciation]`, item);
    formdata.append(`service[${index}][appreciation]`, item);
  });
  data?.chargeValue.forEach((item: any, index: any) => {
    console.log(`service[${index}][price]`, item);
    formdata.append(`service[${index}][price]`, item);
  });
  data?.subTotal.forEach((item: any, index: any) => {
    console.log(`service[${index}][subtotal]`, item);
    formdata.append(`service[${index}][subtotal]`, item);
  });
  

  const apiUrl = userType === 'customer' 
    ? `https://silver.fieldkonnect.io/api/customer/complaint/${complaintId}/service-bill/create` 
    : `https://silver.fieldkonnect.io/api/complaint/${complaintId}/service-bill/create`;

  return await fetch(apiUrl, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
    body: formdata,
  }).then(res => res.json());
};

export const requestComplaintCountEmp = async (data: any, userToken: any,userType:string) => {
  const endpoint = `${userType=='customer'?url.COMPLAINT_EMP_COUNT_CUST:url.COMPLAINT_EMP_COUNT}?from_date=${data?.from_date}&to_date=${data?.to_date}`;
  return await makeApiRequest(endpoint, "GET", null, userToken);
};


export const requestComplaintNotes = (complaintId: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_DETAIL_CUST:url.SERVICE_BILL_DETAIL}${complaintId}/get-notes`);


export const requestServiceBillListOld = (userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_LIST_CUST:url.SERVICE_BILL_LIST}`);

export const requestServiceBillList = async (queryParams: QueryParams, userType: string) => {
  console.log("Received queryParams:", queryParams);

  try {
    const statusKey = queryParams?.service_bill?.key;
    let fullUrl = `${API_URL}${userType === 'customer' ? url.SERVICE_BILL_LIST_CUST : url.SERVICE_BILL_LIST}`;
  
    if (statusKey !== undefined && statusKey !== null) {
      fullUrl += `?status=${statusKey}`;
    }
    

    console.log("Constructed URL:", fullUrl);
    const response = await get(fullUrl);
    return response;
  } catch (error) {
    if (error.response) {
      console.error('Server Response:', error.response.data);
    }
    throw error;
  }
};



export const requestServiceBillEmpDetail = (id: any,userType:string) =>
  get(`${API_URL}${userType=='customer'?url.SERVICE_BILL_DETAIL_EMP_CUST:url.SERVICE_BILL_DETAIL_EMP}${id}/details`);



export const requestServiceBillStatusUpdate = async (complaintId: number, status: any,  token: string,userType:string) => {
  try {

    const body = { status: status };
    const apiUrl = userType === 'customer' 
    ? `https://silver.fieldkonnect.io/api/customer/service-bill/${complaintId}/update-status` 
    : `https://silver.fieldkonnect.io/api/service-bill/${complaintId}/update-status`;

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const resData = await response.json();
    return resData;
  } catch (error) {
    console.error('API Error:', error);
    return { error: true };
  }
};