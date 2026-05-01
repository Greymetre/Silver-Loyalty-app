import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, RefreshControl, Platform, FlatList, Keyboard, ImageBackground, StatusBar, ToastAndroid, Alert } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { styles } from './styles'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import { shadowStyle } from '../../style/typography'
import LinearGradient from 'react-native-linear-gradient'
import { ArrowDown, AttactmentIcon, BlackCalendarIcon, CalendarIcon, CameraIcon, CancelIcon, CloseIcon, FilterIcon, PhotosIcon, SearchIcon, SmallCouponIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestCreateServiceBill, requestJobTypeInfoOptions, requestJobTypeOptions, requestServiceBillDetail, requestServiceBillDetailOptions, requestServiceReasonOptions } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'
import Header1 from '../../component/header/Header1'
import { fonts, height, width } from '../../utils/misc'
import Modal from 'react-native-modal';
import { Dropdown } from 'react-native-element-dropdown'
import { Formik } from 'formik'
import InputField from '../../component/customInput/InputField'
import { serviceBillValidationSchemaEmp } from '../../utils/Schema'
import InputFieldService from '../../component/customInput/InputFieldService'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import Complaint from './Complaint'
import emitter from '../../component/emitter/emitter'
import ImagePicker from 'react-native-image-crop-picker';
import RNFS from 'react-native-fs';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import AddServiceCard from '../../component/employee/AddService'

const MAX_FILE_SIZE = 5 * 1024 * 1024;

type ComplaintProps = {
  navigation: any
  route: any
}



const CreateServiceBill = ({ navigation, route }: ComplaintProps) => {

  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false)
  const { userToken, userDetails, userType }: any = useContext(AuthContext)
  const [data, setData] = useState<any>()

  const [categoryData, setCategoryData] = useState<any>([]);
  const [category, setCategory] = useState('');
  const [typeData, setTypeData] = useState<any>([]);
  const [type, setType] = useState('');
  const [conditionData, setConditionData] = useState<any>([]);
  const [condition, setCondition] = useState('');
  const [recievedData, setRecievedData] = useState<any>([]);
  const [recieved, setRecieved] = useState('');
  const [locationData, setLocationData] = useState<any>([]);
  const [location, setLocation] = useState('');
  const [faultData, setFaultData] = useState<any>([]);
  const [fault, setFault] = useState('');
  const [reasonData, setReasonData] = useState<any>([]);
  const [reason, setReason] = useState('');
  const [waterSourceData, setWaterSourceData] = useState<any>([]);
  const [waterSource, setWaterSource] = useState('');
  const [repairedData, setRepairedData] = useState<any>([]);
  const [repaired, setRepaired] = useState('');
  const [replacementData, setRelacementData] = useState<any>([{ key: 'YES', value: 'YES' }, { key: 'NO', value: 'NO' },]);
  const [replacement, setReplacement] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [firstAttact, setFirstAttact] = useState<any>();
  const [secondAttact, setSecondAttact] = useState<any>();
  const [thirdAttact, setThirdAttact] = useState<any>();
  const [fourAttact, setFourAttact] = useState<any>();
  const [fiveAttact, setFiveAttact] = useState<any>();
  const [sixAttact, setSixAttact] = useState<any>();
  const [sevenAttact, setSevenAttact] = useState<any>();
  const [photoStatus, setPhotoStatus] = useState<any>();
  const [validationStatus, setValidationStatus] = useState(false)
  const [products, setProducts] = useState<any[]>([]);
  const [serviceTypeData, setServiceTypeData] = useState<any>([]);
  const [allServiceTypes, setAllServiceTypes] = useState<any[]>([]);
  const [serviceType, setServiceType] = useState<any>();
  const [serviceTypeId, setServiceTypeId] = useState<any>();
  const [jobTypeData, setJobTypeData] = useState<any>();
  const [jobTypeText, setJobTypeText] = useState<any>('');
  const [jobType, setJobType] = useState<any>();
  const [jobTypeId, setJobTypeId] = useState<any>();
  const [jobTypeItemData, setJobTypeItemData] = useState<any>();
  const [chargeValue, setChargeValue] = useState<any>('');
  const [charges, setCharges] = useState<any>();
  const [subTotal, setSubTotal] = useState<any>();
  const [quantity, setQuantity] = useState<any>();
  const [distance, setDistance] = useState<any>('0');

  const [itemQty, setItemQty] = useState<any>(0);

  const [addServiceModal, setAddServiceModal] = useState(false);
  const [replacementNumber, setReplacementNumber] = useState<any>('');


  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetchComplaintData();
        await fetchOptions();
        await fetchReasonOptions();
      } catch (error) {
        console.error("Error during initial data fetching: ", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const parsedQuantity = Number(quantity) || 0;
    const parsedChargeValue = Number(chargeValue) || 0;
    const parsedDistance = Number(distance) || 0;
    const parsedCharges = Number(charges) || 0;
    const subtotal = (parsedQuantity * parsedChargeValue) + parsedDistance + parsedCharges;
    console.log('subtotal:', subtotal, parsedQuantity);
    setSubTotal(subtotal.toString());
  }, [quantity, chargeValue, distance, charges]);

  const fetchComplaintData = async () => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true);
      const res = await requestServiceBillDetail(complaintId, userType);
      if (res?.data) {
        setData(res.data)
        console.log("res.datares.datares.data", res.data)
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching complaint data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOptions = async () => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true)
      const res = await requestServiceBillDetailOptions(complaintId, userType);
      setCategoryData(res?.data?.category_of_complaint)
      setTypeData(res?.data?.complaint_type)
      setConditionData(res?.data?.condition_of_service)
      setRecievedData(res?.data?.received_product)
      setLocationData(res?.data?.service_locations)
      setFaultData(res?.data?.nature_of_faults)
      setWaterSourceData(res?.data?.water_sources)
      setRepairedData(res?.data?.repaired_replacement)
      setServiceTypeData(res?.data?.charge_type)
      setAllServiceTypes(res?.data?.charge_type)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Option >>>>  ', error);
    }
  };
  const fetchReasonOptions = async () => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true)
      const res = await requestServiceReasonOptions(complaintId, userType);
      // console.log("REASON RESPONSE-", res?.data)
      setReasonData(res?.data?.complaint_reasons)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('reason >>>>  ', error);
    }
  };

  // useEffect(() => {
  //   if (serviceTypeId) {
  //     fetchJobType(serviceTypeId)
  //   }
  // }, [serviceTypeId])
  const fetchJobType = async (id: any) => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true);
      const res = await requestJobTypeOptions(complaintId, id, userType);
      if (res?.data) {
        setJobTypeData(res?.data);
        if (res?.data != 'custom') {
          setQuantity(1)
        }
      } else {
        setJobTypeData([]);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log('Error fetching job type:', error);
    }
  };

  // useEffect(() => {
  //   if (jobTypeId) {
  //     fetchJobTypeInfo(jobTypeId)
  //   }
  // }, [jobTypeId])
  const fetchJobTypeInfo = async (id: any) => {
    try {
      setLoading(true);
      const res = await requestJobTypeInfoOptions(id, userType);
      if (res?.data) {
        setChargeValue(res?.data?.price);
        if (res?.data?.other_charge) {
          setDistance(res?.data?.other_charge)
          if (res?.data?.other_charge >= 120) {
            setCharges((res?.data?.other_charge * 3).toString())
          } else {
            setCharges(360 + ((res?.data?.other_charge - 120) * 1.75).toString())
          }
        }
      } else {
        setJobTypeData([]);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log('Error fetching job type:', error);
    }
  };



  const validateFileSize = async (filePath: string) => {
    try {
      const stats = await RNFS.stat(filePath);
      const fileSize = stats.size;
      console.log("fileSize", fileSize, MAX_FILE_SIZE)
      return fileSize <= MAX_FILE_SIZE;
    } catch (error) {
      console.log("Error checking file size:", error);
      return false;
    }
  };

  const onSubmitData = async (values: any) => {
    const filesToValidate = [
      { file: thirdAttact, name: 'photo_3' },
      { file: fourAttact, name: 'photo_4' },
      { file: fiveAttact, name: 'photo_5' },
      { file: firstAttact, name: 'product_sr_no' },
      { file: secondAttact, name: 'scr_job_card' },
      { file: sixAttact, name: 'voltage_image' }
    ];

    for (let i = 0; i < filesToValidate.length; i++) {
      const { file, name } = filesToValidate[i];
      if (file && !(await validateFileSize(file))) {
        const data = { heading: "failed", message: `${name} is too large, please upload a file smaller than 5MB.` };
        emitter.emit("alert", data);
        return;
      }
    }
    const complaintId = Number(route?.params?.id);
    const dataPara = {
      serviceBillNo: data?.serviceBillNo,
      category_of_complaint: category,
      complaint_type: type,
      complaint_reason: reason,
      condition_of_service: condition,
      received_product: recieved,
      nature_of_fault: fault,
      service_location: location,
      repaired_replacement: repaired,
      replacement_tag_number:replacementNumber,
      line_voltage: values?.lineVoltage,
      load_voltage: values?.loadVoltage,
      current: values?.current,
      water_source: waterSource,
      panel_rating_running: values?.panelRating,
      panel_rating_starting: values?.panelStarting,
      product_sr_no: firstAttact,
      scr_job_card: secondAttact,
      photo_3: thirdAttact,
      photo_4: fourAttact,
      photo_5: fiveAttact,
      voltage_image: sixAttact,
      current_image: sevenAttact,
      service_type: serviceTypeSelected,
      jobTypeId: jobTypeSelected,
      quantity: quantySelected,
      distance: distanceSelected,
      appreciation: apChargesSelected,
      chargeValue: chargesValueSelected,
      subTotal: subTotalSelected
    };

    setLoader(true);
    await requestCreateServiceBill(dataPara, complaintId, userToken, userType)
      .then(res => {
        if (res?.status === 'success') {
          const data = { heading: "login", message: `${res?.message}` };
          emitter.emit("alert", data);
          navigation.goBack();
        } else if (res?.status === 'error') {
          Object.keys(res.errors).forEach(errorKey => {
            const errorMessage = res.errors[errorKey][0];
            const data = { heading: "failed", message: errorMessage };
            emitter.emit("alert", data);
          });
        }
        setLoader(false);
      })
      .catch(error => {
        console.log('Create service bill error: ', error);
        setLoader(false);
      });
  };

  const compressImage = async (uri: string) => {
    const resizedImage = await ImageResizer.createResizedImage(uri, 800, 600, 'JPEG', 80);
    return resizedImage.uri;
  };

  const onSelectCamera = (status: number) => {
    setModalVisible(false);
    openCamera(status);
  };
  const onSelectGallery = (status: number) => {
    setModalVisible(false);
    takePhotoFromLibrary(status);
  };

  const takePhotoFromLibrary = (status: number) => {
    setTimeout(() => {
      ImagePicker.openPicker({ cropping: false }).then((image) => {
        handleImagePick(status, image.path);
      });
    }, 500);
  };
  const openCamera = (status: number) => {
    setTimeout(() => {
      ImagePicker.openCamera({ cropping: false }).then((image) => {
        handleImagePick(status, image.path);
      });
    }, 500);
  };
  const handleImagePick = async (status: number, path: string) => {
    const compressedImagePath = await compressImage(path);
    switch (status) {
      case 1: setFirstAttact(compressedImagePath); break;
      case 2: setSecondAttact(compressedImagePath); break;
      case 3: setThirdAttact(compressedImagePath); break;
      case 4: setFourAttact(compressedImagePath); break;
      case 5: setFiveAttact(compressedImagePath); break;
      case 6: setSixAttact(compressedImagePath); break;
      case 7: setSevenAttact(compressedImagePath); break;
      default: break;
    }
  };

  const rightHeaderIcon = () => {
    return (
      <View style={{ width: 20 }} />
    )
  }
  const DetailRow = ({ label, value }: any) => (
    <View style={styles.cDeatilBox}>
      <Text style={styles.dateText}>{label}</Text>
      <Text style={styles.dateText1}>{value || '-'}</Text>
    </View>
  );

  const renderItem = (item: any, selected: any) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyles, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.value}</Text>
      </View>
    );
  };
  const renderItemJobType = (item: any, selected: any) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyles, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.product_name}</Text>
      </View>
    );
  };

  const handlemonthData = (item: any, t: any) => {
    if (t == 'category') {
      if (item.value !== category) {
        setCategory(item.value);
      }
    } else if (t == 'type') {
      setType(item?.value)
    } else if (t == 'reason') {
      setReason(item?.value)
    } else if (t == 'condition') {
      setCondition(item?.value)
    } else if (t == 'recieved') {
      setRecieved(item?.value)
    } else if (t == 'fault') {
      setFault(item?.value)
    } else if (t == 'location') {
      setLocation(item?.value)
    } else if (t == 'waterSource') {
      setWaterSource(item?.value)
    } else if (t == 'repaired') {
      setRepaired(item?.value)
      console.log("item?.valueitem?.value", item?.value)
      if (item?.value == 'Repaired') {
        setReplacementNumber('')
      }
    } else if (t == 'replacement') {
      setReplacement(item?.value)
    } else if (t == 'serviceType') {
      setServiceType(item)
      setServiceTypeId(item?.key)
      fetchJobType(item?.key)
    } else if (t == 'jobType') {
      setJobType(item)
      setJobTypeId(item?.id)
      setJobTypeItemData(item)
      fetchJobTypeInfo(item?.id)
    }
  };

  const handlePanelStartingChange = (text: any, handleChange: any) => {
    let formattedText = text.replace(/\D/g, '');
    if (formattedText.length > 3) {
      formattedText = formattedText.slice(0, 3) + '/' + formattedText.slice(3, 6);
    }
    handleChange('panelStarting')(formattedText);
  };



  // ----------ADD REMOVE PRODUCT----------
  const handleAddProduct = () => {
    console.log("jobTypeDatajobTypeData", jobTypeData, jobTypeText, quantity, chargeValue)
    if (!serviceType && !jobType) {
      ToastAndroid.show('Service Type and Job Type are required', ToastAndroid.SHORT);
      console.log('Service Type and Job Type are required');
      return;
    }
    if (!jobType && jobTypeData != 'custom') {
      ToastAndroid.show('Service Type and Job Type are required', ToastAndroid.SHORT);
      console.log('Job Type is required');
      return;
    }
    if (jobTypeData === 'custom') {
      if (jobTypeText === '') {
        ToastAndroid.show('Enter Description for Custom Job Type', ToastAndroid.SHORT);
        console.log('Enter Description for Custom Job Type');
        return;
      }
      if (!quantity) {
        ToastAndroid.show('Enter Quantity', ToastAndroid.SHORT);
        console.log('Enter Quantity');
        return;
      }
      if (!chargeValue) {
        ToastAndroid.show('Enter Charge Value', ToastAndroid.SHORT);
        console.log('Enter Charge Value');
        return;
      }
    }

    const newProduct = {
      serviceType,
      jobType: jobTypeData == 'custom' ? jobTypeText : jobType,
      chargeValue,
      distance: Number(distance),
      charges,
      quantity: quantity,
      subTotal: subTotal
    }
    setProducts((prevProducts) => [...prevProducts, newProduct])
    setModalVisible(false)
    setServiceType('')
    setJobType('')
    setChargeValue('')
    setCharges('')
    setQuantity('')
    setSubTotal('')
    setDistance('')
    setJobTypeText('')
    setAddServiceModal(false)
  }

  const handleRemoveProduct = (index: number) => {
    const productToRemove = products[index];
    if (productToRemove) {
      setItemQty((prevItemQty: any) => prevItemQty + productToRemove.quantity);
    }
    setProducts((prevProducts) => prevProducts.filter((_, i) => i !== index));
  };
  // const handleRemoveProduct = (index: number) => {
  //   const productToRemove = products[index];

  //   if (productToRemove) {
  //     // Restore quantity if needed
  //     setItemQty((prevItemQty: any) => prevItemQty + productToRemove.quantity);

  //     // If the removed item has one of the specific service types
  //     const valueToRestore = productToRemove?.serviceType?.value;
  //     if (["Service Charges", "Rewinding charge"].includes(valueToRestore)) {
  //       // Check if it's not already in the dropdown
  //       const isAlreadyPresent = serviceTypeData.some(item => item.value === valueToRestore);
  //       if (!isAlreadyPresent) {
  //         // Find the original item from all available service types (you should have this somewhere)
  //         const originalItem = allServiceTypes.find(item => item.value === valueToRestore);
  //         if (originalItem) {
  //           setServiceTypeData(prev => [...prev, originalItem]);
  //         }
  //       }
  //     }
  //   }

  //   // Remove the product from list
  //   setProducts((prevProducts) => prevProducts.filter((_, i) => i !== index));
  // };

  const serviceTypeSelected = products.map(product => product?.serviceType?.key);
  const jobTypeSelected = products.map(product =>
    product?.jobType?.id !== undefined ? product.jobType.id : jobTypeText
  );

  const quantySelected = products.map(product => product.quantity);
  const distanceSelected = products.map(product => product.distance);
  const apChargesSelected = products.map(product => product?.charges);
  const chargesValueSelected = products.map(product => product?.chargeValue);
  const subTotalSelected = products.map(product => product?.subTotal);
  const renderItemAdd = ({ item, index }: { item: any, index: number }) => {
    return (
      <AddServiceCard item={item}
        crossPress={() => { handleRemoveProduct(index) }} />
    )
  }


  // useEffect(() => {
  //   // Step 1: Get all used serviceType values from products
  //   const usedServiceTypes = products.map(item => item.serviceType?.value);

  //   // Step 2: Filter out the used serviceType values from serviceTypeData
  //   const filteredServiceTypes = serviceTypeData.filter(
  //     item => !usedServiceTypes.includes(item.value)
  //   );

  //   // Step 3: Update the dropdown list
  //   setServiceTypeData(filteredServiceTypes);
  // }, [products]);

  useEffect(() => {
    // Define only the values you want to remove conditionally
    const valuesToRemove = ["Service Charges", "Rewinding charge"];

    // Get serviceType values that are present in products
    const usedServiceTypes = products.map(item => item.serviceType?.value);

    // Only remove from serviceTypeData if used in products and match specific values
    const filteredServiceTypes = serviceTypeData.filter(
      item => !(valuesToRemove.includes(item.value) && usedServiceTypes.includes(item.value))
    );

    setServiceTypeData(filteredServiceTypes);
  }, [products]);



  console.log("***replacementNumber***", replacementNumber)
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header1
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('CREATE_SERVICE_BILL')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />


      <ScrollView
        contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite, paddingBottom: 30 }}
        keyboardDismissMode='on-drag'
        nestedScrollEnabled
      >
        <View style={{ width: '92%', alignSelf: 'center' }}>

          <Text style={[styles.titleText, styles.marginTop6]}>Details</Text>
          <View style={styles.cardContainer}>
            <DetailRow label="Service Bill Number-" value={data?.serviceBillNo} />
            <DetailRow label="Complaint Number-" value={data?.complaint_number} />
            <DetailRow label="Division-" value={data?.division} />
            <DetailRow label="Product Group-" value={data?.group_name} />
          </View>

          {/* Complaint Details Section */}
          <Text style={[styles.titleText, styles.marginTop6]}>Complaint Details</Text>
          <View style={styles.cardContainer}>
            <DetailRow label="Complaint Number-" value={data?.complaint_number} />
            <DetailRow label="Received From-" value={data?.recived_from} />
            <DetailRow label="Date-" value={data?.complaint_date} />
            <DetailRow label="Item-" value={data?.item} />
            <DetailRow label="Comments-" value={data?.comments} />
          </View>

          {/* Warranty Details Section */}
          <Text style={[styles.titleText, styles.marginTop6]}>Warranty Details</Text>
          <View style={styles.cardContainer}>
            <DetailRow label="Product Serial Number-" value={data?.product_serail_number} />
            <DetailRow label="Item-" value={data?.item} />
            <DetailRow label="Warranty Start Date-" value={data?.warranty_start_date} />
            <DetailRow label="Warranty Upto-" value={data?.warranty_upto} />
            <DetailRow label="Warranty Status-" value={data?.under_warranty} />
          </View>


          <Text style={[styles.titleText, styles.marginTop6]}>Complaint Category</Text>
          <View style={styles.cardContainer}>
            <Text style={[styles.dropdownLabel]}>{'Category of Complaint'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!category && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={categoryData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={category}
                onChange={(i) => handlemonthData(i, 'category')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!category && validationStatus) && (
              <Text style={styles.errorText}>
                {"Category is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Complaint Type'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!type && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={typeData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={type}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'type')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!type && validationStatus) && (
              <Text style={styles.errorText}>
                {"Complaint Type is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Complaint Reason'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!reason && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={reasonData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={reason}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'reason')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!reason && validationStatus) && (
              <Text style={styles.errorText}>
                {"Complaint Reason is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Condition of Service'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!condition && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={conditionData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={condition}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'condition')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!condition && validationStatus) && (
              <Text style={styles.errorText}>
                {"Condition of Service is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Recieved Product'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!recieved && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={recievedData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={recieved}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'recieved')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!recieved && validationStatus) && (
              <Text style={styles.errorText}>
                {"Recieved Product is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Nature of Fault'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!fault && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={faultData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={fault}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'fault')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!fault && validationStatus) && (
              <Text style={styles.errorText}>
                {"Nature of Fault is Required"}*
              </Text>
            )}

            <Text style={[styles.dropdownLabel]}>{'Service Location'}</Text>
            <View style={[styles.dropdownContainer, { borderWidth: (!location && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
              <Dropdown
                data={locationData}
                search
                maxHeight={300}
                labelField="key"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={location}
                // onChange={handlemonthData}
                onChange={(i) => handlemonthData(i, 'location')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>
            {(!location && validationStatus) && (
              <Text style={styles.errorText}>
                {"Service Location is Required"}*
              </Text>
            )}


          </View>



          <Formik
            validationSchema={serviceBillValidationSchemaEmp}
            initialValues={{ lineVoltage: '', loadVoltage: '', current: '', panelRating: '', panelStarting: '' }}
            onSubmit={async values => {
              const valueData = {
                lineVoltage: values?.lineVoltage,
                loadVoltage: values?.loadVoltage,
                current: values?.current,
                panelRating: values?.panelRating,
                panelStarting: values?.panelStarting,
              };

              setTimeout(() => {
                onSubmitData(valueData);
              }, 2000);
            }}

          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              isValid,
              touched,
            }) => {
              return (
                <>
                  <>
                    <Text style={[styles.titleText, styles.marginTop6]}>Field Data</Text>
                    <View style={styles.cardContainer}>
                      <InputFieldService
                        value={values.lineVoltage}
                        name={t('LINE_VOLTAGE')}
                        setValue={handleChange('lineVoltage')}
                        secure={false}
                        keyboard="numeric"
                        maxLength={3}
                        placeHolder={t('LINE_VOLTAGE')}
                        formikValue={touched.lineVoltage}
                        formikError={errors.lineVoltage}
                      />
                      {errors.lineVoltage && touched.lineVoltage && (
                        <Text style={styles.errorText}>
                          {errors.lineVoltage}*
                        </Text>
                      )}

                      <InputFieldService
                        value={values.loadVoltage}
                        name={t('LOAD_VOLTAGE')}
                        setValue={handleChange('loadVoltage')}
                        secure={false}
                        keyboard="numeric"
                        maxLength={3}
                        placeHolder={t('LOAD_VOLTAGE')}
                        formikValue={touched.loadVoltage}
                        formikError={errors.loadVoltage}
                      />
                      {errors.loadVoltage && touched.loadVoltage && (
                        <Text style={styles.errorText}>
                          {errors.loadVoltage}*
                        </Text>
                      )}

                      <InputFieldService
                        value={values.current}
                        name={t('CURRENT')}
                        setValue={handleChange('current')}
                        secure={false}
                        keyboard="numeric"
                        maxLength={2}
                        placeHolder={t('CURRENT')}
                        formikValue={touched.current}
                        formikError={errors.current}
                      />
                      {errors.current && touched.current && (
                        <Text style={styles.errorText}>
                          {errors.current}*
                        </Text>
                      )}

                      <Text style={[styles.dropdownLabel]}>{t('WATER_SOURCE')}</Text>
                      <View style={[styles.dropdownContainer, { borderWidth: (!waterSource && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
                        <Dropdown
                          data={waterSourceData}
                          search
                          maxHeight={300}
                          labelField="key"
                          valueField="value"
                          style={styles.dropdown}
                          placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                          selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          inputSearchStyle={styles.inputSearchStyle}
                          placeholder={'Select an Option'}
                          searchPlaceholder="Search..."
                          iconStyle={styles.iconStyle}
                          renderItem={renderItem}
                          itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          value={type}
                          onChange={(i) => handlemonthData(i, 'waterSource')}
                          renderRightIcon={() => <ArrowDown height={12} width={12} />}
                        />
                      </View>
                      {(!waterSource && validationStatus) && (
                        <Text style={styles.errorText}>
                          {"Water Source is Required"}*
                        </Text>
                      )}

                      <InputFieldService
                        value={values.panelRating}
                        name={t('PANEL_RATING_RUNNING')}
                        setValue={handleChange('panelRating')}
                        secure={false}
                        keyboard="numeric"
                        maxLength={3}
                        placeHolder={t('PANEL_RATING_RUNNING')}
                        formikValue={touched.panelRating}
                        formikError={errors.panelRating}
                      />
                      {errors.panelRating && touched.panelRating && (
                        <Text style={styles.errorText}>
                          {errors.panelRating}*
                        </Text>
                      )}

                      <InputFieldService
                        value={values.panelStarting}
                        name={t('PANEL_RATING_STARTING')}
                        // setValue={handleChange('panelStarting')}
                        setValue={(text: any) => handlePanelStartingChange(text, handleChange)}
                        secure={false}
                        keyboard="numeric"
                        maxLength={7}
                        placeHolder={t('PANEL_RATING_STARTING')}
                        formikValue={touched.panelStarting}
                        formikError={errors.panelStarting}
                      />
                      {errors.panelStarting && touched.panelStarting && (
                        <Text style={styles.errorText}>
                          {errors.panelStarting}*
                        </Text>
                      )}



                    </View>
                  </>
                  <>
                    <Text style={[styles.titleText, styles.marginTop6]}>Service Type</Text>
                    <View style={styles.cardContainer}>
                      <Text style={[styles.dropdownLabel]}>{'Repaired/Replacement'}</Text>
                      <View style={[styles.dropdownContainer, { borderWidth: (!repaired && validationStatus) ? 1 : 0, borderColor: COLORS.fadeRrrorRed }]}>
                        <Dropdown
                          data={repairedData}
                          search
                          maxHeight={300}
                          labelField="key"
                          valueField="value"
                          style={styles.dropdown}
                          placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                          selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          inputSearchStyle={styles.inputSearchStyle}
                          placeholder={'Select an Option'}
                          searchPlaceholder="Search..."
                          iconStyle={styles.iconStyle}
                          renderItem={renderItem}
                          itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          value={location}
                          // onChange={handlemonthData}
                          onChange={(i) => handlemonthData(i, 'repaired')}
                          renderRightIcon={() => <ArrowDown height={12} width={12} />}
                        />
                      </View>
                      {(!repaired && validationStatus) && (
                        <Text style={styles.errorText}>
                          {"Service Location is Required"}*
                        </Text>
                      )}

                      {/* <Text style={[styles.dropdownLabel]}>{'Replacement Tag'}</Text> */}
                      {/* <View style={[styles.dropdownContainer, {}]}>
                        <Dropdown
                          data={replacementData}
                          search
                          maxHeight={300}
                          labelField="key"
                          valueField="value"
                          style={styles.dropdown}
                          placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                          selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          inputSearchStyle={styles.inputSearchStyle}
                          placeholder={'Select an Option'}
                          searchPlaceholder="Search..."
                          iconStyle={styles.iconStyle}
                          renderItem={renderItem}
                          itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                          value={location}
                          // onChange={handlemonthData}
                          onChange={(i) => handlemonthData(i, 'replacement')}
                          renderRightIcon={() => <ArrowDown height={12} width={12} />}
                        />
                      </View> */}
                      <InputFieldService
                        value={repaired == 'Replacement' ? 'Yes' : 'No'}
                        name={t('REPLACEMENT_NUMBER')}
                        setValue={(text: any) => setReplacementNumber(text)}
                        secure={false}
                        keyboard="numeric"
                        maxLength={12}
                        placeHolder={t('Yes')}
                        editable={false}
                      // formikValue={touched.loadVoltage}
                      // formikError={errors.loadVoltage}
                      />

                      {repaired == 'Replacement' &&
                        <InputFieldService
                          value={replacementNumber}
                          name={t('REPLACEMENT_NUMBER')}
                          setValue={(text: any) => setReplacementNumber(text)}
                          secure={false}
                          keyboard="numeric"
                          maxLength={12}
                          placeHolder={t('REPLACEMENT_NUMBER')}
                        // formikValue={touched.loadVoltage}
                        // formikError={errors.loadVoltage}
                        />
                        // {errors.loadVoltage && touched.loadVoltage && (
                        //   <Text style={styles.errorText}>
                        //     {errors.loadVoltage}*
                        //   </Text>
                        // )} 
                      }
                    </View>
                  </>


                  <>
                    <Text style={[styles.titleText, styles.marginTop6]}>Photos:</Text>
                    <View style={styles.cardContainer}>
                      <Text style={[styles.dropdownLabel]}>{'Product Sr. No.'}</Text>
                      {!firstAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(1)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: firstAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setFirstAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                      <Text style={[styles.dropdownLabel]}>{'SCR.Job Card'}</Text>
                      {!secondAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(2)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: secondAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setSecondAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                      <Text style={[styles.dropdownLabel]}>{'Complaint Photo 1'}</Text>
                      {!thirdAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(3)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: thirdAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setThirdAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                      <Text style={[styles.dropdownLabel]}>{'Complaint Photo 2'}</Text>
                      {!fourAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(4)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: fourAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setThirdAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                      <Text style={[styles.dropdownLabel]}>{'Complaint/Spare Photo'}</Text>
                      {!fiveAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(5)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: fiveAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setFirstAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                      <Text style={[styles.dropdownLabel]}>{'Voltage'}</Text>
                      {!sixAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(6)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: sixAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setSixAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }


                      <Text style={[styles.dropdownLabel]}>{'Current'}</Text>
                      {!sevenAttact ?
                        <TouchableOpacity style={[styles.dragContainer2, {
                          marginVertical: 3
                        }]} onPress={() => {
                          setPhotoStatus(7)
                          setModalVisible(true)
                          Keyboard.dismiss();
                        }}>
                          <AttactmentIcon height={30} width={30} />
                          <Text style={styles.dragText}>{t('UPLOAD_IMAGE')}</Text>
                        </TouchableOpacity>
                        :
                        <ImageBackground
                          source={{
                            uri: sevenAttact
                          }}
                          style={[styles.imageView2, { marginVertical: 3 }]}
                          imageStyle={{ borderRadius: 12 }}
                        >
                          <TouchableOpacity onPress={() => { setSevenAttact('') }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: COLORS.redColour,
                              padding: 1,
                              borderRadius: 20
                            }}>
                            <CloseIcon />
                          </TouchableOpacity>
                        </ImageBackground>
                      }

                    </View>
                  </>


                  <>
                    {route?.params?.serviceCenterStatus &&
                      <>
                        <View style={{
                          flexDirection: 'row', alignItems: 'center',
                          justifyContent: 'space-between', paddingTop: 10
                        }}>
                          <Text style={[styles.titleText, styles.marginTop6]}>Service:</Text>

                          <TouchableOpacity onPress={() => { setAddServiceModal(true) }}
                            style={{
                              marginRight: 10,
                              borderRadius: 20,
                              padding: 5,
                              backgroundColor: COLORS.blue
                            }}>
                            <Image
                              source={require('../../../assets/image/plus.png')}
                              style={{
                                width: 12,
                                height: 12,
                                tintColor: COLORS.white
                              }}
                              resizeMode="contain"
                            />
                          </TouchableOpacity>
                        </View>
                        <View style={styles.cardContainer}>
                          {products.length > 0 ?
                            <View>
                              <FlatList
                                data={products}
                                renderItem={renderItemAdd}
                                keyExtractor={(item, index) => index.toString()}
                                contentContainerStyle={{ paddingBottom: height * 0.001, }}
                              />
                            </View>
                            :
                            <Text style={{ fontSize: 14, paddingLeft: 6, textAlign: 'center', paddingVertical: 10 }}>Add Services</Text>
                          }
                        </View>
                      </>
                    }
                  </>

                  <View style={{ paddingTop: 18 }}>
                    <SubmitButton
                      title={t('SUBMIT')}
                      pressing={() => {
                        handleSubmit(),
                          setValidationStatus(true)
                      }}
                      width={width * 0.86}
                      loaderWidthh={50}
                      loader={loader}
                    />
                  </View>

                </>
              );
            }}
          </Formik>
        </View>
      </ScrollView>


      <Modal
        isVisible={modalVisible}
        backdropColor="transparent"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity onPress={() => {
              onSelectCamera(photoStatus!)
            }} style={{ flexDirection: 'row', marginVertical: 10 }}>
              <CameraIcon />
              <Text style={styles.optionText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              onSelectGallery(photoStatus!)
            }} style={{ flexDirection: 'row', marginVertical: 10 }}>
              <PhotosIcon />
              <Text style={styles.optionText}>Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}
              style={{ alignItems: 'flex-end' }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        isVisible={addServiceModal}
        backdropOpacity={0.4}
        onBackdropPress={() => setAddServiceModal(false)}
      >
        <View style={styles.modalContainer}>

          <View style={[styles.modalContent, { width: '90%' }]}>
            <TouchableOpacity onPress={() => { setAddServiceModal(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
              }}>
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>
            <Text style={[styles.addLabelText]}>Service Type</Text>
            <View style={[styles.dropdownContainer, {}]}>
              <Dropdown
                data={serviceTypeData}
                search
                maxHeight={300}
                labelField="value"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={'Select an Option'}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                value={serviceType?.value}
                onChange={(i) => handlemonthData(i, 'serviceType')}
                renderRightIcon={() => <ArrowDown height={12} width={12} />}
              />
            </View>

            <Text style={[styles.addLabelText]}>Job Type/Description/HP</Text>
            {jobTypeData == 'custom' ?
              <InputFieldService
                value={jobTypeText}
                setValue={setJobTypeText}
                secure={false}
                editable={true}
                keyboard="deault"
                maxLength={30}
                placeHolder={t('Enter ob Type/Description/HP')}
              />
              :
              <View style={[styles.dropdownContainer, {}]}>
                <Dropdown
                  data={Array.isArray(jobTypeData) ? jobTypeData : []}
                  search
                  maxHeight={300}
                  labelField="product_name"
                  valueField="product_name"
                  style={styles.dropdown}
                  placeholderStyle={[styles.placeholderStyle, { fontSize: 14 }]}
                  selectedTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                  inputSearchStyle={styles.inputSearchStyle}
                  placeholder={'Select an Option'}
                  searchPlaceholder="Search..."
                  iconStyle={styles.iconStyle}
                  renderItem={renderItemJobType}
                  itemTextStyle={[styles.selectedTextStyle, { fontSize: 14 }]}
                  value={jobType?.product_name}
                  onChange={(i) => handlemonthData(i, 'jobType')}
                  renderRightIcon={() => <ArrowDown height={12} width={12} />}
                />
              </View>
            }

            <Text style={[styles.addLabelText]}>Quantity</Text>
            <InputFieldService
              value={jobTypeData == 'custom' ? quantity : '1'}
              setValue={setQuantity}
              secure={false}
              editable={jobTypeData == 'custom' ? true : false}
              // keyboard="numeric"
              maxLength={7}
              placeHolder={t('Quantity')}
            />
            <Text style={[styles.addLabelText]}>Distance(KM)</Text>
            <InputFieldService
              value={distance}
              setValue={setDistance}
              secure={false}
              editable={false}
              keyboard="numeric"
              maxLength={7}
              placeHolder={t('Distance')}
            />
            <Text style={[styles.addLabelText]}>Appreciation Charges</Text>
            <InputFieldService
              value={charges}
              editable={false}
              setValue={setCharges}
              secure={false}
              keyboard="numeric"
              maxLength={7}
              placeHolder={t('Appreciation Charges')}
            />
            <Text style={[styles.addLabelText]}>Charge Value</Text>
            <InputFieldService
              value={chargeValue}
              editable={jobTypeData == 'custom' ? true : false}
              setValue={setChargeValue}
              secure={false}
              keyboard="numeric"
              maxLength={7}
              placeHolder={t('Charge Value')}
            />
            <Text style={[styles.addLabelText]}>Sub Total</Text>
            <InputFieldService
              value={subTotal}
              editable={false}
              setValue={setSubTotal}
              secure={false}
              keyboard="numeric"
              maxLength={7}
              placeHolder={t('Total')}
            />

            <View style={{ paddingTop: 18 }}>
              <TouchableOpacity style={{
                backgroundColor: COLORS.blue,
                borderRadius: 30,
                width: '40%',
                alignSelf: 'center',
                paddingVertical: 10,
                alignItems: 'center'
              }}
                onPress={() => {
                  handleAddProduct()
                }}>
                <Text style={{
                  color: COLORS.white,
                  fontSize: 14,
                  fontFamily: fonts.PoppinsMedium,
                }}>{t('SUBMIT')}</Text>
              </TouchableOpacity>
              {/* <SubmitButton
                title={t('SUBMIT')}
                pressing={() => {
                  handleAddProduct()
                  setAddServiceModal(false)
                }}
                width={width * 0.86}
                loaderWidthh={50}
                loader={loader}
              /> */}
            </View>
          </View>
        </View>
      </Modal>

    </View>
  )
}

export default CreateServiceBill