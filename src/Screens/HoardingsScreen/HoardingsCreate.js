import React, {useEffect, useState} from 'react';
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {Dropdown} from 'react-native-element-dropdown';
import {TextInput as Input, HelperText} from 'react-native-paper';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';

function HoardingsCreate(props) {
  const [flexWidth, setFlexWidth] = useState();
  const [flexHeight, setFlexHeight] = useState();
  const [dealerData, setDealerData] = useState([]);
  const [dealerId, setDealerId] = useState();
  const [headerId, setHeaderId] = useState();
  const [openModal, setOpenModal] = useState(false);
  const [headerData, setHeaderData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [rateValue, setRateValue] = useState();

  const widthValue = parseFloat(flexWidth);
  const heightValue = parseFloat(flexHeight);

  const totalFlexValue = widthValue * heightValue;

  const convertRate = parseFloat(rateValue);

  const totalRate = convertRate * totalFlexValue;
  const validateSchema = Yup.object().shape({
    dealer: Yup.string().required('Dealer is required'),
    header: Yup.string().required('Header is required'),
    place: Yup.string().required('Place is required'),
    size: Yup.object().shape({
      flexWidth: Yup.string()
        .required('Width is required')
        .min(0, 'Width must be greater than or equal to 0'),
      flexHeight: Yup.string()
        .required('Height is required')
        .min(0, 'Height must be greater than or equal to 0'),
    }),
    rate_sqft: Yup.string()
      .typeError('Enter valid number')
      .required('Rate is Required'),
    phoneNumber: Yup.string()
      .nullable()
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
  });

  const dealearsList = dealerData?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
    id: item.id,
  }));

  const staticHeaderData = [
    {hoardingsHeaderName: 'Create New Header', value: null},
  ];

  const concatHeaderData = staticHeaderData.concat(headerData);

  const categoryHeaderData = concatHeaderData?.map(item => {
    return {
      label: item?.hoardingsHeaderName,
      value: item.hoardingsHeaderName,
      id: item.id,
      bold: item.hoardingsHeaderName === 'Create New Header',
    };
  });

  const renderDropdownItem = item => {
    return (
      <View
        style={{
          backgroundColor: item.bold ? '#dddddd' : '#fff',
          justifyContent: item.bold ? 'center' : 'flex-start',
          alignItems: item.bold ? 'center' : 'flex-start',
        }}>
        <Text
          style={{
            fontWeight: item.bold ? 'bold' : 'normal',
            padding: item.bold ? 15 : 20,
            paddingBottom: 10,
            fontSize: 14,
          }}>
          {item.label}
        </Text>
      </View>
    );
  };

  const contractingData = [
    {label: '2 months', value: '2'},
    {label: '3 months', value: '3'},
    {label: '4 months', value: '4'},
    {label: '6 months', value: '6'},
    {label: '9 months', value: '9'},
    {label: '1 Year', value: '12'},
    {label: '1.5 Years', value: '18'},
    {label: '2 Years', value: '24'},
    {label: '2.5 Years', value: '30'},
    {label: '3 Years', value: '36'},
  ];

  const getAllMasterData = () => {
    setIsLoading(true);
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      const hoardingDealer = data.filter(
        item => item.category === 'Hoarding Dealer',
      );
      setDealerData(hoardingDealer);
      setIsLoading(false);
    });
  };

  const postHeaderName = values => {
    Api.post('/api/v1/hoardings/create', {
      hoardingsHeaderName: values.headerName,
      dealerId: dealerId,
    })
      .then(res => {
        setOpenModal(false);
        getHeaderData(dealerId);
        alert('Created Successfully');
      })
      .catch(error => {
        getHeaderData(dealerId);
        if (error.response && error.response.status >= 400) {
          let errorMessage;
          const errorRequest = error.response.request;
          if (errorRequest && errorRequest.response) {
            errorMessage = JSON.parse(errorRequest.response).message;
          }
          alert('Already Exist!!');
        }
      });
  };

  const getHeaderData = value => {
    Api.get('/api/v1/hoardings/dealers/header/list', {
      params: {
        dealerId: value,
        hoardingsCreate: true,
      },
    }).then(res => {
      const data = res.data.getHoardingDatas;
      setHeaderData(data);
      setOpenModal(false);
    });
  };

  const submit = values => {
    const isConvertINT =
      values.contractPeriod === '2 months'
        ? 2
        : parseInt(values.contractPeriod.value);
    setIsLoading(true);
    Api.post('/api/v1/hoardings/data', {
      headerId: headerId,
      dealerId: dealerId,
      place: values.place,
      flexWidth: values.size.flexWidth,
      flexHeight: values.size.flexHeight,
      rate_sqft: values.rate_sqft,
      contractPeriod: isConvertINT,
      contractPeriodName: values.contractPeriod.label
        ? values.contractPeriod.label
        : '2 months',
      propertyOwnerName: values.propertyOwnerName,
      phoneNumber: values.phoneNumber,
      remarks: values.remarks,
      totalRate: totalRate,
      paymentStatus: 'Pending',
    })
      .then(res => {
        setIsLoading(false);
        if (res?.status === 201) {
          alert('Created Successfully!');
          props.navigation.navigate('hoardings_screen', {
            getDealerId: dealerId,
            dealerName: values?.dealer,
          });
        } else if (res?.status === 400) {
          setIsLoading(false);
          alert('Dealer and Header Name Already Exist!!');
        }
      })
      .catch(err => {
        setIsLoading(false);
        alert('Dealer and Header Name Already Exist!!');
      });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          // The value previously saved in AsyncStorage as a string
          const dataAccess = JSON.parse(value);
          // Do something with the retrieved dataAccess object
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    getAllMasterData();
  }, []);
  return (
    <View style={styles.mainView}>
      {userRole === 'super_admin' || dataAccess[0]?.hoardingsCreate ? (
        isLoading ? (
          <ActivityIndicator size={38} color={'#0D59A9'} />
        ) : (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <KeyboardAvoidingView enabled>
              <Formik
                initialValues={{
                  dealer: '',
                  header: '',
                  place: '',
                  size: {flexWidth: '', flexHeight: ''},
                  rate_sqft: '',
                  propertyOwnerName: '',
                  phoneNumber: '',
                  remarks: '',
                  contractPeriod: '2 months',
                }}
                validationSchema={validateSchema}
                onSubmit={values => submit(values)}>
                {({
                  handleChange,
                  handleSubmit,
                  errors,
                  setFieldValue,
                  touched,
                  handleBlur,
                  values,
                }) => (
                  <View>
                    <View style={styles.sectionView}>
                      <Text style={styles.label}>Dealer</Text>
                      <View style={styles.pickerSelectView}>
                        <Dropdown
                          style={styles.button1}
                          dropdownPosition="vertical"
                          placeholderStyle={styles.placeholderStyle1}
                          selectedTextStyle={styles.selectedTextStyle1}
                          itemTextStyle={styles.styleText}
                          inputSearchStyle={styles.inputSearchStyle}
                          iconStyle={styles.iconStyle1}
                          data={dealearsList ? dealearsList : null}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="value"
                          placeholder="Select Dealer"
                          searchPlaceholder="Search..."
                          value={values.dealer}
                          onChange={e => {
                            setFieldValue('dealer', e.value);
                            setDealerId(e.id);
                            getHeaderData(e?.id);
                          }}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.dealer}
                        style={styles.errorText}>
                        {touched.dealer && errors.dealer}
                      </HelperText>

                      <Text style={styles.label}>Header</Text>
                      <View style={styles.pickerSelectView}>
                        <Dropdown
                          style={dealerId ? styles.button1 : styles.button1Dis}
                          dropdownPosition="vertical"
                          placeholderStyle={styles.placeholderStyle1}
                          selectedTextStyle={styles.selectedTextStyle1}
                          itemTextStyle={styles.styleText}
                          inputSearchStyle={styles.inputSearchStyle}
                          iconStyle={styles.iconStyle1}
                          data={categoryHeaderData ? categoryHeaderData : null}
                          renderItem={renderDropdownItem}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="value"
                          placeholder="Select Header"
                          searchPlaceholder="Search..."
                          value={values.header}
                          onChange={e => {
                            if (e.label === 'Create New Header') {
                              setOpenModal(true);
                            } else {
                              setFieldValue('header', e.value);
                              setHeaderId(e.id);
                            }
                          }}
                          disable={dealerId ? false : true}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.header}
                        style={styles.errorText}>
                        {touched.header && errors.header}
                      </HelperText>

                      <Text style={styles.label}>Place</Text>
                      <View style={styles.pickerSelectView}>
                        <TextInput
                          style={styles.inputStyle}
                          placeholder="Enter Place Name"
                          name="place"
                          onChangeText={handleChange('place')}
                          onBlur={handleBlur('place')}
                          value={values.place}
                        />
                      </View>

                      <HelperText
                        type="error"
                        visible={errors.place}
                        style={styles.errorText}>
                        {touched.place && errors.place}
                      </HelperText>

                      <Text style={styles.label}>size</Text>
                      <View style={styles.sizeCal}>
                        <TextInput
                          style={styles.sizeTextInp}
                          placeholder="width"
                          keyboardType="numeric"
                          name="size.flexWidth"
                          onChangeText={e => {
                            handleChange('size.flexWidth')(e);
                            setFlexWidth(e);
                          }}
                          onBlur={handleBlur('size.flexWidth')}
                          value={values.size.flexWidth}
                        />
                        <View style={styles.calcDir}>
                          <Text style={styles.symbol}>x</Text>
                        </View>
                        <TextInput
                          style={styles.sizeTextInp}
                          placeholder="height"
                          keyboardType="numeric"
                          name="size.flexHeight"
                          onChangeText={e => {
                            handleChange('size.flexHeight')(e);
                            setFlexHeight(e);
                          }}
                          onBlur={handleBlur('size.flexHeight')}
                          value={values.size.flexHeight}
                        />
                        <View style={styles.calcDir}>
                          <Text style={styles.symbol}>=</Text>
                        </View>
                        <TextInput
                          value={
                            values.size.flexHeight && values.size.flexWidth
                              ? totalFlexValue
                                ? totalFlexValue.toString()
                                : '-'
                              : '-'
                          }
                          editable={false}
                          style={styles.sizeTextInpDis}
                        />
                        <View style={styles.sqft}>
                          <Text style={styles.sq}>sq.ft</Text>
                        </View>
                      </View>
                      <HelperText
                        type="error"
                        visible={
                          touched.size &&
                          (touched.size.flexWidth || touched.size.flexHeight) &&
                          (errors.size?.flexWidth || errors.size?.flexHeight)
                        }
                        style={styles.errorText}>
                        {touched.size &&
                          (errors.size?.flexWidth || errors.size?.flexHeight)}
                      </HelperText>

                      <Text style={styles.label}>Rate/sq.ft</Text>
                      <View style={styles.pickerSelectView}>
                        <TextInput
                          style={styles.inputStyle}
                          placeholder="Enter Rate per sq.ft"
                          name="rate_sqft"
                          keyboardType="numeric"
                          onChangeText={e => {
                            handleChange('rate_sqft')(e);
                            setRateValue(e);
                          }}
                          onBlur={handleBlur('rate_sqft')}
                          value={values.rate_sqft}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.rate_sqft}
                        style={styles.errorText}>
                        {touched.rate_sqft && errors.rate_sqft}
                      </HelperText>

                      <Text style={styles.label}>Total Amount</Text>
                      <View style={styles.pickerSelectView}>
                        <TextInput
                          style={styles.inputStyleDis}
                          placeholder="Total Amount"
                          name="totalAmount"
                          value={
                            values.size.flexHeight &&
                            values.size.flexWidth &&
                            values.rate_sqft
                              ? totalRate
                                ? totalRate.toString()
                                : '-'
                              : '-'
                          }
                          editable={false}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.totalAmount}
                        style={styles.errorText}>
                        {touched.totalAmount && errors.totalAmount}
                      </HelperText>

                      <Text style={styles.label}>Contracting Period</Text>
                      <View style={styles.pickerSelectView}>
                        <Dropdown
                          style={styles.button1}
                          dropdownPosition="vertical"
                          placeholderStyle={styles.placeholderStyle1}
                          selectedTextStyle={styles.selectedTextStyle1}
                          itemTextStyle={styles.styleText}
                          inputSearchStyle={styles.inputSearchStyle}
                          iconStyle={styles.iconStyle1}
                          data={contractingData ? contractingData : null}
                          search
                          maxHeight={300}
                          labelField="label"
                          valueField="label"
                          placeholder="Select Contract Period"
                          searchPlaceholder="Search..."
                          value={values.contractPeriod}
                          onChange={e => {
                            setFieldValue('contractPeriod', e);
                          }}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.contractPeriod}
                        style={styles.errorText}>
                        {touched.contractPeriod && errors.contractPeriod}
                      </HelperText>

                      <Text style={styles.label}>Property Owner Name</Text>
                      <View style={styles.pickerSelectView}>
                        <TextInput
                          style={styles.inputStyle}
                          placeholder="Enter property owner name"
                          name="propertyOwnerName"
                          onChangeText={handleChange('propertyOwnerName')}
                          onBlur={handleBlur('propertyOwnerName')}
                          value={values.propertyOwnerName}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.propertyOwnerName}
                        style={styles.errorText}>
                        {touched.propertyOwnerName && errors.propertyOwnerName}
                      </HelperText>

                      <Text style={styles.label}>Phone Number</Text>
                      <View style={styles.pickerSelectView}>
                        <TextInput
                          style={styles.inputStyle}
                          placeholder="Enter Phone Number"
                          name="phoneNumber"
                          keyboardType="numeric"
                          maxLength={10}
                          onChangeText={handleChange('phoneNumber')}
                          onBlur={handleBlur('phoneNumber')}
                          value={values.phoneNumber}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.phoneNumber}
                        style={styles.errorText}>
                        {touched.phoneNumber && errors.phoneNumber}
                      </HelperText>

                      <Text style={styles.label}>Remarks</Text>
                      <View style={styles.SectionStyle}>
                        <Input
                          name="remarks"
                          onChangeText={handleChange('remarks')}
                          onBlur={handleBlur('remarks')}
                          value={values.remarks}
                          mode="outlined"
                          multiline
                          numberOfLines={5}
                          underlineColor="transparent"
                          style={styles.addressTextInput}
                          placeholder="Remarks"
                          placeholderTextColor="gray"
                          theme={{
                            roundness: 5,
                            colors: 'black',
                          }}
                        />
                      </View>
                      <HelperText
                        type="error"
                        visible={errors.remarks}
                        style={styles.errorText}>
                        {touched.remarks && errors.remarks}
                      </HelperText>

                      <View>
                        <TouchableOpacity
                          style={styles.createButton}
                          onPress={handleSubmit}>
                          <Text style={styles.createButtonText}>Create</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                )}
              </Formik>
            </KeyboardAvoidingView>
          </ScrollView>
        )
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>No Permission!</Text>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal}
        onRequestClose={() => {
          setOpenModal(false);
        }}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Formik
              initialValues={{
                headerName: '',
              }}
              onSubmit={values => {
                postHeaderName(values);
              }}>
              {({handleChange, handleBlur, values, errors, handleSubmit}) => (
                <KeyboardAvoidingView enabled>
                  <View>
                    <Text style={styles.txtLabel}>Header Name</Text>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="Enter Header Name"
                      name="headerName"
                      value={values.headerName}
                      onChangeText={handleChange('headerName')}
                      onBlur={handleBlur('headerName')}
                    />
                    <View style={styles.modView}>
                      <TouchableOpacity
                        style={styles.modBtn1}
                        onPress={() => {
                          setOpenModal(false);
                        }}>
                        <Text style={{color: '#fff', fontWeight: 'bold'}}>
                          Cancel
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={
                          values.headerName ? styles.modBtn2 : styles.modBtn2Dis
                        }
                        onPress={handleSubmit}
                        disabled={values.headerName === '' ? true : false}>
                        <Text style={styles.modTxt}>Create</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </KeyboardAvoidingView>
              )}
            </Formik>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default HoardingsCreate;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  sectionView: {padding: 20},
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingTop: 0,
    paddingBottom: 5,
    paddingLeft: 0,
  },
  SectionStyle: {
    width: '100%',
    paddingBottom: 0,
  },
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    width: '100%',
    height: '100%',
  },
  button1Dis: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    width: '100%',
    height: '100%',
    backgroundColor: '#dddddd',
  },
  placeholderStyle1: {
    fontSize: 14,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 14,
    color: 'black',
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
  styleText: {fontSize: 15},
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  inputStyle: {
    borderRadius: 5,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
  },
  sizeCal: {
    flexDirection: 'row',
  },
  sizeTextInp: {
    borderRadius: 5,
    borderWidth: 1,
    width: '20%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
  },
  sizeTextInpDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '25%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
    backgroundColor: '#dddddd',
  },
  calcDir: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    width: '10%',
  },
  symbol: {
    fontWeight: 'bold',
  },
  sq: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sqft: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 5,
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 45,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
  },
  modView: {
    width: '100%',
    height: 40,
    marginTop: 20,
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modBtn1: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
    marginRight: 10,
  },
  modBtn2: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0D59A9',
    borderRadius: 5,
  },
  modBtn2Dis: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
  },
  modTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
});
