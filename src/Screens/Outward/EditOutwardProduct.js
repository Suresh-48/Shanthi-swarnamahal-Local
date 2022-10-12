import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import Api from '../../Api';

export default function EditOutwardProduct(props) {
  const [outwardData, setOutwardData] = useState(props?.route?.params?.product);

  const [productId, setProductId] = useState(
    props.route.params.product.productId._id,
  );

  const [selectedDate, setSelectData] = useState(
    props?.route?.params?.product?.date,
  );
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const [productInwardData, setProductInwardData] = useState([]);

  const productInwardSchema = yup.object().shape({
    productName: yup
      .string()
      .typeError('Product is required')
      .required('Product is required'),
    quantity: yup.string().required('Product Quantity Is Required'),
    selectedDate: yup.string().required('Product Billing Date is required'),
  });

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };
  const submit = async values => {
    const userId = await AsyncStorage.getItem('userId');

    Api.put(`/api/v1/outward/product/${outwardData.id}`, {
      productName: values.productName,
      quantity: values.quantity,
      date: values.selectedDate,
      createdBy: userId,
    }).then(res => {
      if (res?.data?.status == 'Created') {
        navigation.navigate('inward_product_billing_list');
        alert(res.data.message);
      } else {
        alert(res.data.message);
      }
    });
  };

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Formik
          initialValues={{
            productName: outwardData?.productId?.productName
              ? outwardData?.productId?.productName
              : '',
            quantity: outwardData?.quantity,
            selectedDate: outwardData?.date,
          }}
          validationSchema={productInwardSchema}
          onSubmit={(values, {resetForm}) => {
            submit(values, {resetForm});
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            setFieldValue,
          }) => (
            <View>
              <View>
                <View style={{height: 663}}>
                  <KeyboardAvoidingView enabled>
                    <View style={styles.productSection}>
                      <Text style={styles.label}>Select Product</Text>
                      <View style={styles.pickerSelectView}>
                        <RNPickerSelect
                          placeholder={{
                            label: values.productName,
                            value: productId,
                          }}
                          style={{placeholder: {color: 'black'}}}
                          items={productInwardData.map(list => ({
                            label: list?.productName,
                            value: list?.id,
                          }))}
                          onValueChange={(itemValue, itemIndex) => {
                            setFieldValue('productName', itemValue);
                          }}
                          disabled={true}
                          name="productName"
                          value={values.productName}
                          useNativeAndroidPickerStyle={true}
                        />
                      </View>
                      <Text
                        type="error"
                        style={styles.errorText}
                        visible={errors.productName}>
                        {touched.productName && errors.productName}
                      </Text>
                    </View>

                    <Text style={styles.label}>Products Quantity</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.textInputBoxStyle}
                        placeholder="Number of Product Quantity"
                        name="quantity"
                        value={values.quantity}
                        onChangeText={handleChange('quantity')}
                        onBlur={handleBlur('quantity')}></TextInput>
                    </View>
                    <Text
                      type="error"
                      style={styles.errorText}
                      visible={errors.quantity}>
                      {touched.quantity && errors.quantity}
                    </Text>

                    <Text style={styles.label}>Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            !selectedDate
                              ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            selectedDate
                              ? moment(selectedDate).format('DD MMM YYYY')
                              : 'Select date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={(values.selectedDate = selectedDate)}
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!selectedDate ? errors.selectedDate : null}
                      style={styles.errorText}>
                      {touched.selectedDate && errors.selectedDate}
                    </HelperText>

                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>Create</Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginTop: '4%',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  pickerSelectView: {
    width: '89%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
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
  textInputBoxStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },

  productSection: {
    marginTop: '10%',
    width: '100%',
  },
  createSectionStyle: {
    width: '100%',
    marginTop: '50%',
    borderRadius: 15,
    padding: 20,
  },

  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
});
