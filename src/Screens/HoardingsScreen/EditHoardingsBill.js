import React, {useState} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {TextInput as Input, HelperText, Modal} from 'react-native-paper';
import {Formik} from 'formik';
import * as Yup from 'yup';
import Api from '../../Api';

function EditHoardingsBill(props) {
  const [hoardingData, setHoardingData] = useState(props?.route?.params?.list);
  const [dealerName, setDealerName] = useState(
    props?.route?.params?.dealerName,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [flexWidth, setFlexWidth] = useState(
    props?.route?.params?.list?.flexWidth,
  );
  const [flexHeight, setFlexHeight] = useState(
    props?.route?.params?.list?.flexHeight,
  );
  const [rateValue, setRateValue] = useState(
    props?.route?.params?.list?.rate_sqft,
  );

  const [contractPeriodValue, setContractPeriodValue] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  const widthValue = parseFloat(flexWidth);
  const heightValue = parseFloat(flexHeight);

  const totalFlexValue = widthValue * heightValue;

  const convertRate = parseFloat(rateValue);
  const totalRate = convertRate * totalFlexValue;

  const validateSchema = Yup.object().shape({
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

  const submit = values => {
    const isConvert = parseInt(isData?.value);
    setIsLoading(true);
    Api.put(`/api/v1/hoardings/update/dealers/hoarding/${hoardingData?.id}`, {
      headerId: hoardingData?.headerId?._id,
      dealerId: hoardingData?.dealerId,
      place: values.place,
      flexWidth: values.size.flexWidth,
      flexHeight: values.size.flexHeight,
      rate_sqft: values.rate_sqft,
      propertyOwnerName: values.propertyOwnerName,
      phoneNumber: values.phoneNumber,
      remarks: values.remarks,
      totalRate: totalRate,
      contractPeriod: isConvert,
    }).then(res => {
      setIsLoading(false);
      if (res?.status === 200) {
        alert('Updated Successfully!');
        props.navigation.navigate('hoardings_screen', {
          isDealerId: hoardingData?.dealerId,
          isHeaderId: hoardingData?.headerId?._id,
          isDealerName: values.dealerName,
        });
      }
    });
  };

  const increamentCounter = () => {
    setContractPeriodValue(contractPeriodValue + 1);
  };

  const decrementCounter = () => {
    if (contractPeriodValue !== 0) {
      setContractPeriodValue(contractPeriodValue - 1);
    }
  };

  const isContract = [
    {label: '0 months', value: '0'},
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
  const isData = isContract[contractPeriodValue];

  const isDataConvert = isData?.value ? parseInt(isData?.value) : 0;

  const add = isDataConvert + hoardingData?.contractPeriod;

  const convString = add.toString();

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <KeyboardAvoidingView enabled>
            <Formik
              enableReinitialize={true}
              initialValues={{
                dealer: dealerName ? dealerName : '',
                header: hoardingData?.headerId?.hoardingsHeaderName
                  ? hoardingData?.headerId?.hoardingsHeaderName
                  : '',
                place: hoardingData?.place ? hoardingData?.place : '',
                size: {
                  flexWidth: hoardingData?.flexWidth
                    ? hoardingData?.flexWidth
                    : '',
                  flexHeight: hoardingData?.flexHeight
                    ? hoardingData?.flexHeight
                    : '',
                },
                rate_sqft: hoardingData?.rate_sqft
                  ? hoardingData?.rate_sqft
                  : '',
                propertyOwnerName: hoardingData?.propertyOwnerName
                  ? hoardingData?.propertyOwnerName
                  : '',
                phoneNumber: hoardingData?.phoneNumber
                  ? hoardingData?.phoneNumber
                  : '',
                remarks: hoardingData?.remarks ? hoardingData?.remarks : '',
                contractPeriod: hoardingData?.contractPeriodName
                  ? hoardingData?.contractPeriodName
                  : '',
              }}
              validationSchema={validateSchema}
              onSubmit={values => submit(values)}>
              {({
                handleChange,
                handleSubmit,
                errors,
                touched,
                handleBlur,
                values,
              }) => (
                <View>
                  <View style={styles.sectionView}>
                    <Text style={styles.label}>Dealer</Text>
                    <View style={styles.pickerSelectView}>
                      <TextInput
                        editable={false}
                        style={[
                          styles.inputStyle,
                          {backgroundColor: '#dddddd'},
                        ]}
                        placeholder="Dealer"
                        name="dealer"
                        onChangeText={handleChange('dealer')}
                        onBlur={handleBlur('dealer')}
                        value={values.dealer}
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
                      <TextInput
                        editable={false}
                        style={[
                          styles.inputStyle,
                          {backgroundColor: '#dddddd'},
                        ]}
                        placeholder="Header"
                        name="header"
                        onChangeText={handleChange('header')}
                        onBlur={handleBlur('header')}
                        value={values.header}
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
                        value={values.size.flexWidth.toString()}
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
                        value={values.size.flexHeight.toString()}
                      />
                      <View style={styles.calcDir}>
                        <Text style={styles.symbol}>=</Text>
                      </View>
                      <TextInput
                        value={totalFlexValue ? totalFlexValue.toString() : '-'}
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
                        value={values.rate_sqft.toString()}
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
                        value={totalRate ? totalRate.toString() : '-'}
                        editable={false}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.totalAmount}
                      style={styles.errorText}>
                      {touched.totalAmount && errors.totalAmount}
                    </HelperText>

                    <View style={{flexDirection: 'row', width: '100%'}}>
                      <View style={{width: '45%'}}>
                        <Text style={styles.label}>Contracting Period</Text>
                        <View style={styles.pickerSelectView}>
                          <TextInput
                            style={styles.inputStyleDis}
                            placeholder="Contracting Period"
                            name="totalAmount"
                            value={values.contractPeriod}
                            editable={false}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.contractPeriod}
                          style={styles.errorText}>
                          {touched.contractPeriod && errors.contractPeriod}
                        </HelperText>
                      </View>
                      <View
                        style={{
                          width: '55%',
                          flexDirection: 'row',
                          justifyContent: 'space-evenly',
                          alignItems: 'center',
                          padding: 10,
                        }}>
                        <View style={{backgroundColor: '#fff', width: '33%'}}>
                          <TouchableOpacity
                            style={styles.btn}
                            onPress={() =>
                              decrementCounter(contractPeriodValue)
                            }>
                            <Text style={{fontSize: 20}}> - </Text>
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            width: '33%',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <Text style={{fontSize: 12}}>
                            {isData?.value === '0' ? '0' : isData?.label}
                          </Text>
                        </View>
                        <View style={{backgroundColor: '#fff', width: '33%'}}>
                          <TouchableOpacity
                            style={styles.btn}
                            onPress={() => {
                              if (contractPeriodValue <= 9) {
                                increamentCounter(contractPeriodValue);
                              } else {
                                alert('Maximum 3 Years');
                              }
                            }}>
                            <Text style={{fontSize: 20}}> + </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>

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
                        value={values?.phoneNumber.toString()}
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
                        onPress={() => {
                          contractPeriodValue > 0
                            ? setOpenModal(true)
                            : handleSubmit();
                        }}>
                        <Text style={styles.createButtonText}>
                          Save Changes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Modal
                    animationType="slide"
                    transparent={true}
                    visible={openModal}
                    onRequestClose={() => {
                      setOpenModal(false);
                    }}>
                    <View style={styles.centeredViewAudio}>
                      <View style={styles.modalViewAudio}>
                        <View>
                          <Text style={{padding: 10, fontSize: 16}}>
                            Your Existing contract period is{' '}
                            <Text style={{fontWeight: 'bold'}}>
                              {hoardingData?.contractPeriodName}
                            </Text>{' '}
                          </Text>
                          <Text style={{fontSize: 16}}>
                            Currently Added contract period is{' '}
                            <Text style={{fontWeight: 'bold'}}>
                              {' '}
                              {isData?.label}{' '}
                            </Text>
                          </Text>
                          <Text style={{padding: 10, fontSize: 16}}>
                            Totally ={' '}
                            <Text style={{fontWeight: 'bold'}}>
                              {convString} months
                            </Text>
                          </Text>
                        </View>
                        <View style={{flexDirection: 'row'}}>
                          <TouchableOpacity
                            style={{
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 100,
                              height: 40,
                              borderRadius: 5,
                              backgroundColor: 'gray',
                              margin: 5,
                            }}
                            onPress={() => {
                              setOpenModal(false);
                            }}>
                            <Text style={{color: '#fff', fontWeight: 'bold'}}>
                              Cancel
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={{
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 100,
                              height: 40,
                              borderRadius: 5,
                              backgroundColor: '#D22B2B',
                              margin: 5,
                            }}
                            onPress={handleSubmit}>
                            <Text style={{color: '#fff', fontWeight: 'bold'}}>
                              Ok
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </Modal>
                </View>
              )}
            </Formik>
          </KeyboardAvoidingView>
        </ScrollView>
      )}
    </View>
  );
}

export default EditHoardingsBill;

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
  btn: {
    backgroundColor: 'white',
    borderRadius: 10,
    height: 45,
    width: 55,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  modalViewAudio: {
    width: 400,
    height: 300,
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
