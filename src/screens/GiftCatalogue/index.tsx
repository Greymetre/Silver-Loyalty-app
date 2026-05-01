import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
  Platform,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
  ActivityIndicator,
  RefreshControl,
  FlatList,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {strings} from '../../utils/strings';
import Header from '../../component/header/Header';
import {styles} from './styles';
import FastImage from 'react-native-fast-image';

import LinearGradient from 'react-native-linear-gradient';
import {
  CancelIcon,
  CloseIcon,
  EditIcon,
  FilterIcon,
  GreyArrowIcon,
  SearchIcon,
} from '../../component/svgImg';
import {
  requestAddRedeem,
  requestGetPoint,
  requestGiftCatalogue,
  requestGiftCategories,
  requestUpdateProfile,
} from '../../services/backend_helper';
import {AuthContext} from '../../component/auth/AuthContext';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {Dropdown} from 'react-native-element-dropdown';
import {fonts} from '../../utils/misc';
import {COLORS, ms} from '../../style';
import Loader from '../../component/loader/Loader';
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer';
import emitter from '../../component/emitter/emitter';
import ActionSheet, {ActionSheetRef} from 'react-native-actions-sheet';
import {shadowStyle} from '../../style/typography';
import {setUserData} from '../../services/auth_helper';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import RangeSliderView from '../../component/RangeSlider/RangeSlider';
import LottieView from 'lottie-react-native';

type GiftCatalogueScreenProps = {
  navigation: any;
  route: any;
};
const windowHeight = Dimensions.get('window').height;

const GiftCatalogueScreen = ({navigation, route}: GiftCatalogueScreenProps) => {
  const rightHeaderIcon = () => {
    return <View style={{paddingLeft: 40}} />;
  };
  const [popUpStatus, setPopUpStatus] = useState<any>();
  const [loadingMore, setLoadingMore] = useState(false);

  const userCheckData = route?.params?.userCheckData;
  const [cardData, setCardData] = useState(new Array(3).fill(0));
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const [compulsaryModal, setcompulsaryModal] = useState(false);
  const [compulsaryModalAlert, setcompulsaryModalAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [editable, setEditable] = useState(false);
  const {userToken, userDetails, setUserDetails}: any = useContext(AuthContext);
  const [getPoints, setGetPoints] = useState<any>('');
  const [address, setAddress] = useState<any>(
    userDetails?.customeraddress?.address1,
  );
  const [searchingText, setSearchingText] = useState<any>('');
  const [redeemData, setRedeemData] = useState<any>(null);
  const [giftCatalogueData, setGiftCatalogueData] = useState<any>('');
  const [giftCatalogueImage, setGiftCatalogueImage] = useState<any>('');
  const [categoriesData, SetCategoriesData] = useState<any>([]);
  const [selectedCategoriesData, setSelectedCategoriesData] = useState<any>([]);
  const windowWidth = Dimensions.get('window').width;
  const [refreshing, setRefreshing] = useState(false);
  const [dateData, setDateData] = useState<any>('');
  const [miniMum, setMiniMum] = useState<any>(0);
  const [maximum, setMaximum] = useState<any>(150000);
  const [filterData, setFilterData] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5); // Increase page size
  const [allDataLoaded, setAllDataLoaded] = useState(false);

  const onclose = () => {
    setcompulsaryModalAlert(false);
    navigation.goBack();
  };

  useEffect(() => {
    GetPointsData();
    GiftCatalogue(1);
    HandleCategoriesData();
  }, []);

  const GetPointsData = async () => {
    const apiId = userDetails?.id;
    try {
      const res = await requestGetPoint(apiId);
      console.log(res, '44');
      setGetPoints(res?.data);
    } catch (error) {
      console.log('Get Points Data Response >>>>  ', error);
    }
  };

  const GiftCatalogue = async (pages?: any) => {
    if (loadingMore) return; // Prevent additional requests while data is loading
    setLoadingMore(true); // Set loadingMore to true when starting a new request
    try {
      const categoryId = selectedCategoriesData || '';
      const min_range = miniMum ? miniMum : 1;
      const max_range = maximum ? maximum : '';
      const page_ = pages ? pages : page;

      const res = await requestGiftCatalogue(
        categoryId,
        userToken,
        min_range,
        max_range,
        pageSize,
        pages,
      );
      console.log(res, page_, 'ddkdk');

      if (res?.status === 'success') {
        if (page_ === 1) {
          setGiftCatalogueData(res?.data);
        } else {
          setGiftCatalogueData([...giftCatalogueData, ...res?.data]);
        }
        setGiftCatalogueImage(res?.image_base_url);
      } else {
        console.log('jcjjj');
        setAllDataLoaded(true);
        // setGiftCatalogueData([]);
        setLoadingMore(false); // Set loadingMore to false if request fails
      }
    } catch (error) {
      console.log('Gift Catalogue Response >>>>  ', error);
      setLoadingMore(false); // Set loadingMore to false if request fails
    } finally {
      setLoadingMore(false); // Set loadingMore to false after data is loaded or request fails
    }
  };

  const HandleCategoriesData = async () => {
    try {
      const res = await requestGiftCategories();
      SetCategoriesData(res.data);
    } catch (error) {
      console.log('Categories Data Response >>>>  ', error);
    }
  };
  const handleRedeem = async (id: any) => {
    const apidata = {
      customer_id: userDetails?.id,
      gift_id: id,
      token: userToken,
    };
    console.log(apidata,'apidataapidata')
    try {
      setLoader(true);
      const res = await requestAddRedeem(apidata);
      console.log(res, '111');
      const dateString = res?.data?.updated_at;
      const dateObject = new Date(dateString);
      
      // Get the current date in milliseconds
      const currentDateInMs = dateObject.getTime();
      
      // Get the timezone offset in minutes and convert it to milliseconds
      const timezoneOffsetInMs = dateObject.getTimezoneOffset() * 60 * 1000;
      
      // Calculate the total offset for IST (Indian Standard Time) in milliseconds
      const ISTOffset = 5.5 * 60 * 60 * 1000; // Offset for IST in milliseconds (5 hours 30 minutes)
      
      // Adjust the current date and time to IST by adding the total offset
      const ISTDateTimeInMs = currentDateInMs + timezoneOffsetInMs + ISTOffset;
      
      // Create a new Date object using the adjusted timestamp
      const ISTDateTime = new Date(ISTDateTimeInMs);
      
      // Format the IST date and time as desired
      const ISTDateTimeString = `${ISTDateTime.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })} ${ISTDateTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
      
      console.log(ISTDateTimeString);
      if (res?.status == 'success') {
        setDateData(ISTDateTimeString);
        setcompulsaryModal(true);
      } else {
        const data = {heading: 'failed', message: res?.message};
        emitter.emit('alert', data);
      }
      setLoader(false);
      actionSheetRef.current?.hide();
    } catch (error) {
      setLoader(false);
      console.log('Add Redeem Data Response >>>>  ', error);
    }
  };
  const submitProfile = async () => {
   
    const data: any = {
      id: userDetails?.id,
      first_name: userDetails?.first_name,
      name: userDetails?.name,
      zipcode: userDetails?.customeraddress?.zipcode,
      address1: address,
      state_id: userDetails?.customeraddress?.state_id,
      district_id: userDetails?.customeraddress?.district_id,
      city_id: userDetails?.customeraddress?.city_id,
      token: userToken,
    };
    try {
      await requestUpdateProfile(data).then(async (res: any) => {
        console.log(res, 'res');
        if (res?.status == 'success') {
          handleRedeem(redeemData?.id);
          await setUserData(res?.data);
          setUserDetails(res?.data);
        }
      });
    } catch (error: any) {
      setLoading(false);
      const data = {heading: 'failed', message: error?.message};
      emitter.emit('alert', data);
      console.log('Login response: ', error);
    }
  };
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        title={strings.GIFT_CATALOGUE}
        rightHeaderButton={rightHeaderIcon}
        rightView={true}
        onBackPress={() => {
          navigation.goBack();
        }}
        leftView={true}
      />
      <FlatList
        data={[1]}
        // keyExtractor={(item) => item.id.toString()}
        renderItem={(itemm, index) => {
          return (
            <View style={styles.container}>
              {!giftCatalogueData ? (
                <View style={{marginVertical: 20, marginHorizontal: 20}}>
                  <View
                    style={{
                      height: 165,
                      borderRadius: 20,
                      width: '100%',
                    }}>
                    <Loader width={'100%'} height={165} />
                  </View>
                  <View style={{marginVertical: 10}}>
                    <Loader width={'100%'} height={50} />
                  </View>
                  <Loader width={'100%'} height={87} />
                  {cardData.map(() => {
                    return (
                      <View
                        style={{
                          width: '100%',
                          height: 150,
                          borderRadius: 4,
                          overflow: 'hidden',
                          marginVertical: 10,
                        }}>
                        <Loader width={'100%'} height={150} />
                      </View>
                    );
                  })}
                </View>
              ) : (
                <View style={styles.mainContainer}>
                  <ImageBackground
                    source={require('../../../assets/image/bgImage.png')}
                    style={styles.bgImg}
                    resizeMode="stretch">
                    <View style={styles.viewBox}>
                      <View style={styles.width}>
                        <Text style={styles.activeText}>
                          Available Balance Point
                        </Text>
                        <Text style={styles.activepoint}>
                          {getPoints?.total_balance}
                        </Text>
                      </View>
                      <Image
                        source={require('../../../assets/image/twomoneybag.png')}
                        style={styles.money}
                      />
                    </View>
                  </ImageBackground>
                  <View style={styles.productView}>
                    <Text style={styles.productText}>Product Search</Text>
                    <View style={[styles.SearchBox]}>
                      <SearchIcon />
                      <View style={styles.inputBox}>
                        <TextInput
                          value={searchingText}
                          style={styles.input}
                          placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
                          placeholder="Product Search"
                          onChangeText={text => setSearchingText(text)}
                          keyboardType="default"
                        />
                      </View>
                    </View>
                    <TouchableOpacity
                      style={{
                        backgroundColor: COLORS.white,
                        borderRadius: 4,
                        alignItems: 'center',
                        paddingVertical: 8,
                        marginBottom: 8,
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                        paddingHorizontal: 15,
                      }}
                      onPress={() => setFilterData(true)}>
                      <View style={{flexDirection: 'row'}}>
                        <FilterIcon style={{alignSelf: 'center'}} />
                        <Text style={styles.filterText}>Filter</Text>
                      </View>
                      {filterData == true && (
                        <TouchableOpacity onPress={() => setFilterData(false)}>
                          <CloseIcon />
                        </TouchableOpacity>
                      )}
                    </TouchableOpacity>
                    {filterData && (
                      <View
                        style={{
                          backgroundColor: COLORS.white,
                          borderRadius: 4,
                          paddingVertical: 8,
                          paddingHorizontal: 15,
                        }}>
                        <Text style={styles.productText}>Point Range</Text>
                        <View style={styles.rangeContainer}>
                          <RangeSliderView
                            miniMum={miniMum}
                            maximum={maximum}
                            setMiniMum={setMiniMum}
                            setMaximum={setMaximum}
                          />
                        </View>
                        <Text style={styles.productText}>Category & Sub</Text>
                        <View style={[styles.inputBox1]}>
                          <View style={[styles.inputView]}>
                            <Dropdown
                              style={[styles.dropdown]}
                              placeholderStyle={styles.placeholderStyle}
                              selectedTextStyle={styles.selectedTextStyle}
                              inputSearchStyle={styles.inputSearchStyle}
                              itemTextStyle={styles.selectedTextStyle}
                              data={
                                categoriesData && [
                                  {value: '', label: 'All Categories'},
                                  ...categoriesData.map((item: any) => ({
                                    value: item.id,
                                    label: item.category_name,
                                  })),
                                ]
                              }
                              value={selectedCategoriesData}
                              onChange={item => {
                                setSelectedCategoriesData(item.value);
                              }}
                              search
                              maxHeight={300}
                              labelField="label"
                              valueField="value"
                              placeholder={'Select item'}
                              searchPlaceholder="Search..."
                              renderRightIcon={() => <GreyArrowIcon />}
                            />
                          </View>
                        </View>
                        <View style={styles.submitContainer}>
                          <LinearGradient
                            colors={['#15417E', '#195BB6']}
                            style={[styles.submitButton]}>
                            <TouchableOpacity
                              style={[styles.submitButton]}
                              onPress={() => {
                                if (miniMum !== null && maximum !== null) {
                                  setGiftCatalogueData([]);
                                  GiftCatalogue(1);
                                  setFilterData(false);
                                }
                              }}>
                              <Text style={styles.text}>{'Submit'}</Text>
                            </TouchableOpacity>
                          </LinearGradient>
                        </View>
                      </View>
                    )}
                  </View>
                  <View style={{marginVertical: 20}}>
                    {giftCatalogueData && (
                      <>
                        {giftCatalogueData.map((item: any, index: number) => {
                          if (
                            item?.brand
                              ?.toLowerCase()
                              ?.includes(searchingText?.toLowerCase()) ||
                            item?.display_name
                              ?.toLowerCase()
                              ?.includes(searchingText?.toLowerCase())
                          ) {
                            return (
                              <TouchableOpacity
                                key={index}
                                onPress={() => {
                                  navigation.navigate(
                                    strings.GIFT_PRODUCT_DETAILS,
                                    {
                                      id: item?.id,
                                      total: getPoints?.total_balance,
                                      userCheckData: userCheckData,
                                    },
                                  );
                                }}
                                style={[styles.mainView]}>
                                <View style={styles.imageContainer}>
                                  <FastImage
                                    source={{
                                      uri: `${giftCatalogueImage}/${item.product_image}`,
                                    }}
                                    style={styles.image}
                                    resizeMode={FastImage.resizeMode.contain}
                                  />
                                </View>
                                <View
                                  style={{width: '75%', paddingHorizontal: 15}}>
                                  <Text
                                    style={styles.titleText}
                                    numberOfLines={3}>
                                    {item?.display_name}
                                  </Text>
                                  <Text style={styles.brandText}>
                                    Brand :- {item?.brand}
                                  </Text>
                                  <View style={styles.redeemView}>
                                    <Text style={styles.point}>
                                      Point - {item?.points}
                                    </Text>

                                    <LinearGradient
                                      colors={['#15417E', '#195BB6']}
                                      style={[
                                        styles.buttonContainer,
                                        item?.points >
                                          getPoints?.total_balance && {
                                          opacity: 0.5,
                                        },
                                      ]}>
                                      <TouchableOpacity
                                        style={[styles.buttonContainer]}
                                        onPress={() => {
                                          if (
                                            userCheckData?.aadhar?.status == 1
                                          ) {
                                            if (
                                              userDetails?.profile_image &&
                                              userDetails?.shop_image
                                            ) {
                                              if (
                                                item.points >
                                                getPoints?.total_balance
                                              ) {
                                                console.log('mkkj');
                                                const data = {
                                                  heading: 'failed',
                                                  message:
                                                    'The redeem amount not be greater than to total point.',
                                                };
                                                emitter.emit('alert', data);
                                              } else {
                                                actionSheetRef.current?.show();
                                                setRedeemData(item);
                                              }
                                            } else {
                                              setPopUpStatus(2);
                                              setcompulsaryModalAlert(true);
                                            }
                                          } else {
                                            setPopUpStatus(1);
                                            setcompulsaryModalAlert(true);
                                          }
                                        }}>
                                        {loader ? (
                                          <ActivityIndicator
                                            color={COLORS.white}
                                            size={25}
                                          />
                                        ) : (
                                          <Text style={styles.text}>
                                            {'Redeem'}
                                          </Text>
                                        )}
                                      </TouchableOpacity>
                                    </LinearGradient>
                                  </View>
                                </View>
                              </TouchableOpacity>
                            );
                          }
                          return null;
                        })}
                      </>
                    )}
                  </View>
                  {allDataLoaded == true ? null : loadingMore == true ? (
                    <ActivityIndicator
                      style={{marginVertical: 20}}
                      size={50}
                      color="#15417E"
                    />
                  ) : (
                    <>
                      <LinearGradient
                        colors={['#15417E', '#195BB6']}
                        style={[styles.buttonContainer2]}>
                        <TouchableOpacity
                          style={[styles.buttonContainer2]}
                          onPress={() => {
                            setLoadingMore(true);
                            let dpage = page + 1;
                            setPage(prevPage => prevPage + 1);
                            GiftCatalogue(dpage);
                          }}>
                          <Text style={styles.text}>Load more</Text>
                        </TouchableOpacity>
                      </LinearGradient>
                    </>
                  )}

                  <PrivacyContainer number={'+919990828928'} />
                </View>
              )}
            </View>
          );
        }}
      />

      <View style={{height: 50}} />
      {/* </ScrollView> */}
      <Modal animationType="slide" transparent={true} visible={compulsaryModal}>
        <View style={[styles.centeredView]}>
          <View style={styles.modalView}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                alignSelf: 'flex-end',
                top: -15,
                right: -10,
                position: 'absolute',
                borderRadius: 50,
              }}
              onPress={() => setcompulsaryModal(false)}>
              <CancelIcon />
            </TouchableOpacity>
            <Text style={styles.modalText}>Successful!</Text>

            <View style={{marginVertical: 10}}>
              <Image
                source={
                  Platform.OS == 'ios'
                    ? require('../../../assets/image/right.gif')
                    : {
                        uri: redeemData?.product_image
                          ? `${giftCatalogueImage}/${redeemData.product_image}`
                          : '',
                      }
                }
                style={{width: 95, height: 95, borderRadius: 50}}
              />
            </View>
            <Text style={styles.pointText}>{redeemData?.points} Point</Text>
            <Text style={styles.productName}>
              {redeemData?.display_name} is
              <Text style={styles.modalText2}> Redeem Successfully</Text>
            </Text>
            <Text style={styles.dateText}>{dateData}</Text>
          </View>
        </View>
      </Modal>
      <ActionSheet
        ref={actionSheetRef}
        containerStyle={{
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          marginBottom: ms(0),
          backgroundColor: COLORS.offwhite,
        }}>
        {/* <TouchableWithoutFeedback onPress={() => actionSheetRef.current?.hide()}> */}
        <KeyboardAwareScrollView
          onKeyboardWillShow={(frames: Object) => {
            console.log('Keyboard event', frames);
          }}>
          <View style={{marginVertical: ms(2)}}>
            <View style={styles.actionView}>
              <Text style={styles.modalText}>Gift Redeem</Text>
              <View style={styles.giftContainer}>
                <View style={[styles.imageContainer1, shadowStyle]}>
                  <Image
                    source={{
                      uri: redeemData?.product_image
                        ? `${giftCatalogueImage}/${redeemData.product_image}`
                        : '',
                    }}
                    style={styles.image1}
                  />
                </View>
                <Text
                  style={[
                    styles.titleText,
                    {width: '80%', marginHorizontal: 20},
                  ]}
                  numberOfLines={2}>
                  {redeemData?.display_name || 'Default Name'}
                </Text>
              </View>

              <View
                style={[
                  {
                    backgroundColor: 'white',
                    borderRadius: 25,
                    paddingHorizontal: 18,
                    paddingVertical: 12,
                    borderWidth: 1,
                    borderColor: '#15417E',
                  },
                  shadowStyle,
                ]}>
                <Text style={styles.brandText}>Shipping Address</Text>
                <TextInput
                  style={styles.innerBox}
                  placeholder={strings.ADDRESS_PLACEHOLDER}
                  value={address}
                  multiline
                  editable={editable == true ? true : false}
                  onChangeText={text => setAddress(text)}
                />

                <TouchableOpacity
                  style={styles.editContainer}
                  onPress={() => {
                    setEditable(true);
                  }}>
                  <EditIcon textColor={COLORS.lightBlue} />
                </TouchableOpacity>
              </View>

              <View style={styles.redeemContainer}>
                <LinearGradient
                  colors={['#15417E', '#195BB6']}
                  style={[styles.redeemButton]}>
                  <TouchableOpacity
                    style={[styles.redeemButton]}
                    onPress={() => {
                      actionSheetRef.current?.hide();
                      
                      submitProfile();
                    }}>
                    {loader ? (
                      <ActivityIndicator color={COLORS.white} size={25} />
                    ) : (
                      <Text style={styles.text}>{'Redeeem'}</Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </View>
        </KeyboardAwareScrollView>
        {/* </TouchableWithoutFeedback> */}
      </ActionSheet>
      <Modal
        animationType="slide"
        transparent={true}
        visible={compulsaryModalAlert}
        onRequestClose={onclose}>
        <View style={styles.centeredViewAlert}>
          <View style={styles.modalView}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.modelTouch}
              onPress={() => {
                setcompulsaryModalAlert(false);
              }}>
              <CancelIcon />
            </TouchableOpacity>
            <LottieView
              style={{
                height: 200,
                width: 200,
              }}
              source={require('../../../assets/image/alert.json')}
              autoPlay
              loop
            />
            <Text style={styles.modalTextAlert}>
              {popUpStatus == 1
                ? 'Upload KYC details'
                : 'Update profile details'}
            </Text>
            <Text style={styles.modalText2Alert}>
              {' '}
              {popUpStatus == 1
                ? 'Please upload your KYC Information on the KYC Page'
                : 'Please upload your Profile Information on the Profile Page'}
            </Text>
            {/* <Text style={styles.alert}>
              {' '}

              {popUpStatus == 1 ? 'Please upload your aadhar details' : 'Please upload your profile image and shop image'}
            </Text> */}
            <LinearGradient
              colors={['#15417E', '#195BB6']}
              style={[styles.buttonContainerAlert, {width: '49%'}]}>
              <TouchableOpacity
                style={[styles.buttonContainerAlert, {width: '49%'}]}
                onPress={() => {
                  if (popUpStatus == 1) {
                    navigation.navigate(strings.KYC_SCREEN);
                  } else {
                    navigation.navigate(strings.PROFILE_SCREEN);
                  }
                  setcompulsaryModalAlert(false);
                }}>
                <Text style={styles.text}>
                  {popUpStatus == 1 ? 'KYC' : 'PROFILE'}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default GiftCatalogueScreen;
