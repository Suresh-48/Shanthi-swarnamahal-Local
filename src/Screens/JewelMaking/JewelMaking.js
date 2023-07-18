import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  ActivityIndicator,
  Modal,
} from 'react-native';
import {HelperText, TextInput as Input} from 'react-native-paper';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import * as yup from 'yup';
import Api from '../../Api';
import {AACHARI} from '../../Constants/role';

export default function JewelMaking(props) {
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState('');
  const [isDeliveryDatePickerVisible, setDeliveryDatePickerVisibility] =
    useState(false);
  const [selectedAssignDate, setSelectedAssignDate] = useState('');
  const [isAssignDatePickerVisible, setAssignDatePickerVisibility] =
    useState(false);
  const [aachariData, setAachariData] = useState([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const role = AACHARI;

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
      .typeError('Type is required')
      .required('Type is required'),
    item: yup.string().required('Item is required'),
    referenceNumber: yup
      .string()
      .typeError('Reference Number is required')
      .required('Reference Number is required'),
    aachari: yup
      .string()
      .typeError('Aachari is required')
      .required('Aachari is required'),
    // netRate: yup.string().required('Net Rate is required'),
    selectedDeliveryDate: yup.string().required('Delivery Date is required'),
    selectedAssignDate: yup.string().required('Work Assign Date is required'),
    // advancePurity: yup.string().required('Type of Purity is required'),
    status: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
    grossWeight: yup.string().required('Gross Weight is required'),
    // netWeight: yup.string().required('Net Weight is required'),
  });

  const submit = (values, {resetForm}) => {
    setOpenCreateModal(true);
    Api.post('api/v1/jewel/create', {
      type: values.type,
      referenceNumber: values.referenceNumber,
      item: values.item,
      aachariId: values.aachari,
      netRate: values.netRate,
      advancePurity: values.advancePurity,
      deliveryDate: values.selectedDeliveryDate,
      workAssignDate: values.selectedAssignDate,
      status: values.status,
      grossWeight: values.grossWeight,
      netWeight: values.netWeight,
      lessWeight: values.lessWeight,
      remarks: values.remarks,
    }).then(res => {
      setOpenCreateModal(false);
      alert('Jewel Making Created Successfully...!!!');
      props.navigation.navigate('jewel_makings_list');
      resetForm({values: ''});
      setSelectedDeliveryDate('');
      setSelectedAssignDate('');
    });
  };

  const getAachariData = values => {
    Api.get(`api/v1/user/aachari/data`, {
      params: {
        role: role,
      },
    }).then(res => {
      const aachariData = res?.data?.userData;
      setAachariData(aachariData);
    });
  };

  useEffect(() => {
    getAachariData();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          type: '',
          referenceNumber: '',
          item: '',
          aachari: '',
          netRate: '',
          selectedDeliveryDate: '',
          selectedAssignDate: '',
          advancePurity: '',
          status: 'Open',
          grossWeight: '',
          netWeight: '',
          lessWeight: '',
          remarks: '',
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
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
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
                      style={styles.inputStyle}
                      placeholder="Reference Number"
                      name="referenceNumber"
                      onChangeText={handleChange('referenceNumber')}
                      onBlur={handleBlur('referenceNumber')}
                      value={values.referenceNumber}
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
                  <View style={styles.sectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showAssignDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedAssignDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedAssignDate
                            ? moment(selectedAssignDate).format('DD MMM YYYY')
                            : 'Select Work Assign Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isAssignDatePickerVisible}
                        mode="date"
                        onConfirm={handleAssignDateConfirm}
                        onCancel={hideAssignDatePicker}
                        value={(values.selectedAssignDate = selectedAssignDate)}
                        maximumDate={Date.now()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={
                      !selectedAssignDate ? errors.selectedAssignDate : null
                    }
                    style={styles.errorText}>
                    {touched.selectedAssignDate && errors.selectedAssignDate}
                  </HelperText>

                  <Text style={styles.label}>Delivery Date</Text>
                  <View style={styles.sectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showDeliveryDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedDeliveryDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedDeliveryDate
                            ? moment(selectedDeliveryDate).format('DD MMM YYYY')
                            : 'Select Delivery Date'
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
                        maximumDate={Date.now()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={
                      !selectedDeliveryDate ? errors.selectedDeliveryDate : null
                    }
                    style={styles.errorText}>
                    {touched.selectedDeliveryDate &&
                      errors.selectedDeliveryDate}
                  </HelperText>

                  <Text style={styles.label}>Status</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Open',
                        value: 'Open',
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'black'}}}
                      items={[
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

                  <View style={styles.sectionStyleBtn}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
          </View>
        )}
      </Formik>

      <Modal
        animationType="fade"
        transparent={true}
        visible={openCreateModal}
        onRequestClose={() => setOpenCreateModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ActivityIndicator size={30} color={'#0D59A9'} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {flex: 1},
  mainViewSec: {paddingTop: 10},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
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
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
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
  sectionStyleBtn: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 20,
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
  createButtonText: {
    color: 'white',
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
  addressTextInput: {
    width: '90%',
  },
  createSectionStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -5,
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.8,
  },
  modalView: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
