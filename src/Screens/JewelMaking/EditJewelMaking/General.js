import {Formik} from 'formik';
import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import {HelperText, Modal, TextInput as Input} from 'react-native-paper';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import * as yup from 'yup';
import Api from '../../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused} from '@react-navigation/native';
import {AACHARI} from '../../../Constants/role';

export default function General(props) {
  const [jewelDetails, setJewelDetails] = useState(
    props?.route?.params?.jewelDetails,
  );

  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState('');
  const [isDeliveryDatePickerVisible, setDeliveryDatePickerVisibility] =
    useState(false);
  const [selectedAssignDate, setSelectedAssignDate] = useState('');
  const [isAssignDatePickerVisible, setAssignDatePickerVisibility] =
    useState(false);
  const [role, setRole] = useState();
  const [status, setStatus] = useState(
    imageData ? (status ? status : 'Open') : 'Open',
  );
  const [imageData, setImageData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [aachariData, setAachariData] = useState([]);

  const userRole = AACHARI;

  const isFocused = useIsFocused();

  //Delivery Date
  const showDeliveryDatePicker = () => {
    setDeliveryDatePickerVisibility(true);
  };

  const hideDeliveryDatePicker = () => {
    setDeliveryDatePickerVisibility(false);
  };

  const handleDeliveryDateConfirm = date => {
    setSelectedDeliveryDate(date);
    hideDeliveryDatePicker();
  };

  //Assign Date
  const showAssignDatePicker = () => {
    setAssignDatePickerVisibility(true);
  };

  const hideAssignDatePicker = () => {
    setAssignDatePickerVisibility(false);
  };

  const handleAssignDateConfirm = date => {
    setSelectedAssignDate(date);
    hideAssignDatePicker();
  };

  const errorHandlingSchema = yup.object().shape({
    type: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
    item: yup.string().required('Item Modal is required'),
    referenceNumber: yup
      .number()
      .typeError('Reference Number is required')
      .required('Reference Number is required'),
    aachari: yup
      .string()
      .typeError('Aachari is required')
      .required('Aachari is required'),
    netRate: yup.string().required('Net Rate is required'),
    advancePurity: yup.string().required('Type Of Gold is required'),
    status: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
    grossWeight: yup.string().required('Gross Weight is required'),
    netWeight: yup.string().required('Net Weight is required'),
  });

  const submit = (values, {resetForm}) => {
    const jewelMakingId = jewelDetails?.id;
    Api.put('api/v1/jewel/update', {
      type: values.type,
      referenceNumber: values.referenceNumber,
      item: values.item,
      userId: values.aachari,
      netRate: values.netRate,
      advancePurity: values.advancePurity,
      deliveryDate: values.selectedDeliveryDate
        ? values.selectedDeliveryDate
        : jewelDetails?.deliveryDate,
      workAssignDate: values.selectedAssignDate
        ? values.selectedAssignDate
        : jewelDetails?.workAssignDate,
      status: status ? status : values.status,
      jewelMakingId: jewelMakingId,
      grossWeight: values.grossWeight,
      netWeight: values.netWeight,
      lessWeight: values.lessWeight,
      remarks: values.remarks,
    }).then(res => {
      alert('Jewel Making Updated Successfully');
    });
  };

  const getImageUrl = () => {
    const jewelId = jewelDetails.id;
    Api.get('api/v1/jewel/complete/design/image/get', {
      params: {
        jewelMakingId: jewelId,
      },
    }).then(res => {
      const imageData = res?.data?.imageData?.imageUrl;
      setImageData(imageData);
    });
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: userRole,
      },
    }).then(res => {
      const aachariData = res?.data?.userData;
      setAachariData(aachariData);
    });
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
  };

  const onChangeStatus = e => {
    if (e === 'Review') {
      if (imageData) {
        setStatus(e);
      } else {
        setOpenModal(true);
      }
    } else {
      setStatus(e);
    }
  };

  useEffect(() => {
    if (isFocused) {
      getUserRole();
      getImageUrl();
      getUserEmployee();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          type: jewelDetails?.type,
          referenceNumber: jewelDetails?.referenceNumber,
          item: jewelDetails?.item,
          aachari: jewelDetails?.aachariId?._id,
          netRate: jewelDetails?.netRate,
          selectedDeliveryDate: jewelDetails?.deliveryDate,
          selectedAssignDate: jewelDetails?.workAssignDate,
          advancePurity: jewelDetails?.advancePurity,
          status: jewelDetails?.status,
          netWeight: jewelDetails?.netWeight,
          grossWeight: jewelDetails?.grossWeight,
          lessWeight: jewelDetails?.lessWeight,
          remarks: jewelDetails?.remarks,
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={(values, {resetForm}) => {
          submit(values, {resetForm});
        }}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          isValid,
          setFieldValue,
          touched,
        }) => (
          <View style={styles.mainViewSec}>
            <ScrollView keyboardShouldPersistTaps="handled">
              {role === 'aachari' ? (
                <View>
                  <View style={styles.topEditSectionStyle}>
                    <Text style={styles.statusLabel}>Status</Text>
                    {/* <TouchableOpacity style={styles.editButton}> */}
                    <View style={styles.statusEditButton}>
                      <Text style={styles.statusCreateButtonText}>
                        {status}
                      </Text>
                    </View>
                    {/* </TouchableOpacity> */}
                  </View>
                  <View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Name</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.aachariId.name}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Item</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>{jewelDetails.item}</Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Reference Number</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.referenceNumber}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Type Of Gold</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.advancePurity}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Gross Weight</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.grossWeight}{' '}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Net Weight</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.netWeight}{' '}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Less Weight</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {jewelDetails.lessWeight}{' '}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Net Rate</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>{jewelDetails.netRate} </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Work Assign Date</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {moment(jewelDetails.workAssignDate).format(
                          'DD MMM YYYY',
                        )}
                      </Text>
                    </View>
                    <View style={styles.contentMainView}>
                      <Text style={styles.products}>Delivery Date</Text>
                      <Text style={styles.contentLabel}>:</Text>
                      <Text style={styles.labels}>
                        {moment(jewelDetails.deliveryDate).format(
                          'DD MMM YYYY',
                        )}
                      </Text>
                    </View>
                  </View>
                  <View style={{paddingTop: 20}}>
                    <Text style={styles.label}>Status Change</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: 'Open',
                          value: 'Open',
                        }}
                        style={{placeholder: {color: 'black'}}}
                        items={[
                          {label: 'Inprogress', value: 'Inprogress'},
                          {label: 'Review', value: 'Review'},
                        ]}
                        onValueChange={(itemValue, itemIndex) => {
                          onChangeStatus(itemValue);
                        }}
                        name="gender"
                        value={status}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                  </View>
                  <View style={styles.editSectionStyle}>
                    <TouchableOpacity
                      style={
                        status === 'Open'
                          ? styles.editButtonDis
                          : styles.editButton
                      }
                      disabled={status === 'Open' ? true : false}
                      onPress={handleSubmit}>
                      <Text
                        style={
                          status === 'Open'
                            ? styles.createButtonTextDis
                            : styles.createButtonText
                        }>
                        Done
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <View>
                  <KeyboardAvoidingView enabled>
                    <Text style={styles.label}>Aachari Name</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: 'Select Aachari',
                          value: null,
                        }}
                        style={{placeholder: {color: 'gray'}}}
                        items={aachariData?.map(list => ({
                          label: list?.name,
                          value: list?.id,
                        }))}
                        onValueChange={(itemValue, itemIndex) => {
                          setFieldValue('aachari', itemValue);
                        }}
                        name="aachari"
                        value={values.aachari}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.aachari}
                      style={styles.errorText}>
                      {touched.aachari && errors.aachari}
                    </HelperText>

                    <Text style={styles.label}>Item</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Item"
                        name="item"
                        onChangeText={handleChange('item')}
                        onBlur={handleBlur('item')}
                        value={values.item}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.item}
                      style={styles.errorText}>
                      {touched.item && errors.item}
                    </HelperText>

                    <Text style={styles.label}>Reference Number</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyleRef}
                        placeholder="Reference Number"
                        name="referenceNumber"
                        onChangeText={handleChange('referenceNumber')}
                        onBlur={handleBlur('referenceNumber')}
                        value={values.referenceNumber}
                        editable={false}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.referenceNumber}
                      style={styles.errorText}>
                      {touched.referenceNumber && errors.referenceNumber}
                    </HelperText>

                    <Text style={styles.label}>Type</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: 'Select Type',
                          value: null,
                          color: 'gray',
                        }}
                        style={{placeholder: {color: 'gray'}}}
                        items={[
                          {label: 'Jewel Making', value: 'Jewel Making'},
                          {label: 'Repair', value: 'Repair'},
                        ]}
                        onValueChange={(itemValue, itemIndex) => {
                          setFieldValue('type', itemValue);
                        }}
                        name="type"
                        value={values.type}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.type}
                      style={styles.errorText}>
                      {touched.type && errors.type}
                    </HelperText>

                    <Text style={styles.label}>Advance Purity</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: 'Select Advance Purity',
                          value: null,
                          color: 'gray',
                        }}
                        style={{placeholder: {color: 'gray'}}}
                        items={[
                          {label: 'Gold Bar', value: 'Gold Bar'},
                          {label: 'Old Gold', value: 'Old Gold'},
                          {label: 'Gold Ornament', value: 'Gold Ornament'},
                          {label: 'Silver Bar', value: 'Silver Bar'},
                          {label: 'Old Silver', value: 'Old Silver'},
                          {label: 'Silver Ornament', value: 'Silver Ornament'},
                          {label: 'Gold Bar 1', value: 'Gold Bar 1'},
                          {label: 'Customer Stock', value: 'Customer Stock'},
                        ]}
                        onValueChange={(itemValue, itemIndex) => {
                          setFieldValue('advancePurity', itemValue);
                        }}
                        name="advancePurity"
                        value={values.advancePurity}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.advancePurity}
                      style={styles.errorText}>
                      {touched.advancePurity && errors.advancePurity}
                    </HelperText>

                    <Text style={styles.label}>Gross Weight</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Gross Weight"
                        name="grossWeight"
                        onChangeText={handleChange('grossWeight')}
                        onBlur={handleBlur('grossWeight')}
                        value={values.grossWeight}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.grossWeight}
                      style={styles.errorText}>
                      {touched.grossWeight && errors.grossWeight}
                    </HelperText>

                    <Text style={styles.label}>Net Weight</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Net Weight"
                        name="netWeight"
                        onChangeText={handleChange('netWeight')}
                        onBlur={handleBlur('netWeight')}
                        value={values.netWeight}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.netWeight}
                      style={styles.errorText}>
                      {touched.netWeight && errors.netWeight}
                    </HelperText>

                    <Text style={styles.label}>Less Weight</Text>
                    <View style={styles.lessSectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Less Weight"
                        name="lessWeight"
                        onChangeText={handleChange('lessWeight')}
                        onBlur={handleBlur('lessWeight')}
                        value={values.lessWeight}
                      />
                    </View>

                    <Text style={styles.label}>Net Rate</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Net Rate"
                        name="netRate"
                        onChangeText={handleChange('netRate')}
                        onBlur={handleBlur('netRate')}
                        value={values.netRate}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.netRate}
                      style={styles.errorText}>
                      {touched.netRate && errors.netRate}
                    </HelperText>

                    <Text style={styles.label}>Work Assign Date</Text>
                    <View style={styles.panSectionStyle}>
                      <TouchableOpacity
                        style={styles.dateInputStyle}
                        onPress={showAssignDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            !selectedAssignDate
                              ? {paddingLeft: 10, color: 'black', fontSize: 15}
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            selectedAssignDate
                              ? moment(selectedAssignDate).format('DD MMM YYYY')
                              : jewelDetails?.workAssignDate
                              ? moment(jewelDetails?.workAssignDate).format(
                                  'DD MMM YYYY',
                                )
                              : 'Select Work Assign date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isAssignDatePickerVisible}
                          mode="date"
                          onConfirm={handleAssignDateConfirm}
                          onCancel={hideAssignDatePicker}
                          value={
                            (values.selectedAssignDate = selectedAssignDate)
                          }
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Delivery Date</Text>
                    <View style={styles.panSectionStyle}>
                      <TouchableOpacity
                        style={styles.dateInputStyle}
                        onPress={showDeliveryDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            !selectedDeliveryDate
                              ? {paddingLeft: 10, color: 'black', fontSize: 15}
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            selectedDeliveryDate
                              ? moment(selectedDeliveryDate).format(
                                  'DD MMM YYYY',
                                )
                              : jewelDetails?.deliveryDate
                              ? moment(jewelDetails?.deliveryDate).format(
                                  'DD MMM YYYY',
                                )
                              : 'Select Delivery date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDeliveryDatePickerVisible}
                          mode="date"
                          onConfirm={handleDeliveryDateConfirm}
                          onCancel={hideDeliveryDatePicker}
                          value={
                            (values.selectedDeliveryDate = selectedDeliveryDate)
                          }
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Status</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: 'Select Status',
                          value: null,
                          color: 'gray',
                        }}
                        style={{placeholder: {color: 'gray'}}}
                        items={[
                          {label: 'Open', value: 'Open'},
                          {label: 'Inprogress', value: 'Inprogress'},
                          {label: 'Review', value: 'Review'},
                        ]}
                        onValueChange={(itemValue, itemIndex) => {
                          setFieldValue('status', itemValue);
                        }}
                        name="status"
                        value={values.status}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.status}
                      style={styles.errorText}>
                      {touched.status && errors.status}
                    </HelperText>

                    <Text style={styles.label}>Remarks</Text>
                    <View style={styles.createSectionStyle}>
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

                    <View style={styles.sectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>
                          Save Changes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
                </View>
              )}
            </ScrollView>
          </View>
        )}
      </Formik>
      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={{color: 'black', fontSize: 18}}>
              Please Upload completed Documents...!
            </Text>
            <TouchableOpacity
              style={{
                width: 80,
                height: 40,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0D59A9',
                borderRadius: 10,
              }}
              onPress={() => {
                setOpenModal(false);
                setStatus('Open');
              }}>
              <Text style={{color: 'white', fontSize: 18}}>Ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: 'white'},
  mainViewSec: {paddingTop: 10, paddingBottom: 5},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  statusLabel: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
    width: 150,
    padding: 10,
    paddingLeft: 0,
    paddingTop: 0,
    paddingBottom: 0,
  },
  panSectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 20,
  },
  pickerSelectView: {
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  lessSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 20,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    color: 'black',
  },
  inputStyleRef: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    color: 'black',
    backgroundColor: '#dddddd',
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  statusCreateButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  contentMainView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 5,
  },
  editSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom: 2,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  topEditSectionStyle: {
    width: '70%',
    borderRadius: 10,
    padding: 19,
    paddingBottom: 2,
    paddingTop: 0,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0D59A9',
  },
  editButtonDis: {
    backgroundColor: '#dddddd',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0D59A9',
  },
  statusEditButton: {
    // backgroundColor: '#0D59A9',
    width: 150,
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0D59A9',
    borderWidth: 1,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  createButtonTextDis: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15,
  },
  labels: {
    width: '60%',
  },
  products: {
    fontWeight: '800',
    width: '30%',
    color: '#0D59A9',
  },
  contentLabel: {width: '10%', fontWeight: '800'},
  modalView: {
    width: 300,
    height: 200,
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
    // paddingBottom:20
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  addressTextInput: {
    width: '90%',
  },
  createSectionStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -5,
  },
});
